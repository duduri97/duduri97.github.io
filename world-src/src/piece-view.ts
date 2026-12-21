/** Draws the piece of map from journey.ts as SVG: layer by layer, and tilted from 2D to 3D. */
import type { BuildingUse } from './sampleData';
import { PIECE, tiltPoint, type LayerKey, type Piece, type PieceBuilding } from './journey';

const SVG = 'http://www.w3.org/2000/svg';
/** Roof, front and side of a building by what it is used for. */
const COLORS: Record<BuildingUse, [string, string, string]> = {
  주거: ['#fcd9a5', '#e3b475', '#cf9d5c'],
  상업: ['#fca5a5', '#e07f7f', '#c96a6a'],
  업무: ['#a5b4fc', '#7f8fe0', '#6b7bcb'],
  공공: ['#86efac', '#5fcc87', '#4db574'],
};
const PLAIN: [string, string, string] = ['#e7e5e4', '#d6d3d1', '#c4c0bc'];
const K = 3.2;

export interface PieceView {
  svg: SVGSVGElement;
  /** Which layers are on the piece; the map around it is always whole. */
  setLayers(on: readonly LayerKey[]): void;
  setTilt(tilt: number): void;
  readonly tilt: number;
  /** The drawn shape of each building, in the order of the piece. */
  shapes: SVGGElement[];
  mark(index: number | null, good?: boolean): void;
  /** The building of the piece nearest to a point of the screen, if one is close. */
  pick(clientX: number, clientY: number): number | null;
}

export function pieceView(piece: Piece, narrow: boolean, label: string): PieceView {
  const [W, H] = narrow ? [364, 372] : [640, 372];
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', `${-W / 2} ${-H / 2} ${W} ${H}`);
  svg.setAttribute('class', 'piece');
  svg.setAttribute('role', 'group');
  svg.setAttribute('aria-label', label);
  const add = <K2 extends keyof SVGElementTagNameMap>(tag: K2, cls: string, parent: Element = svg): SVGElementTagNameMap[K2] => {
    const e = document.createElementNS(SVG, tag);
    e.setAttribute('class', cls);
    parent.append(e);
    return e;
  };
  let tilt = 0;
  const pts = (list: [number, number, number][]) =>
    list
      .map(([x, z, h]) => {
        const [a, b] = tiltPoint(x, z, h, tilt);
        return `${(a * K).toFixed(1)},${(b * K).toFixed(1)}`;
      })
      .join(' ');
  const quad = (x0: number, z0: number, x1: number, z1: number, h = 0): [number, number, number][] => [[x0, z0, h], [x1, z0, h], [x1, z1, h], [x0, z1, h]];

  /* The ground: land and roads around, then the blank piece, then its own ground. */
  const E = 160;
  const { x: X, z: Z, size: S } = PIECE;
  const flat: { el: SVGPolygonElement | SVGPolylineElement; at: [number, number, number][] }[] = [];
  const ground = (cls: string, at: [number, number, number][], tag: 'polygon' | 'polyline' = 'polygon') => flat.push({ el: add(tag, cls), at });
  ground('land', quad(X - E, Z - E, X + S + E, Z + S + E));
  const road = (r: Piece['roads'][number], a: number, b: number, cls: string) => {
    const w = r.width / 2;
    ground(cls, r.horizontal ? quad(a, r.at - w, b, r.at + w) : quad(r.at - w, a, r.at + w, b));
  };
  for (const r of piece.roads) road(r, (r.horizontal ? X : Z) - E, (r.horizontal ? X : Z) + S + E, 'way');
  ground('blank', quad(X, Z, X + S, Z + S));
  ground('land own', quad(X, Z, X + S, Z + S));
  for (const r of piece.roads) {
    const lo = r.horizontal ? X : Z;
    if (r.at > (r.horizontal ? Z : X) - 4 && r.at < (r.horizontal ? Z : X) + S + 4) road(r, lo, lo + S, 'way own');
  }
  // An imagined pipe under the streets: along two sides, with a branch through the middle.
  ground('pipe-line', [[X + 3, Z + S, 0], [X + 3, Z + 3, 0], [X + S, Z + 3, 0]], 'polyline');
  ground('pipe-line', [[X + 3, Z + S * 0.52, 0], [X + S * 0.98, Z + S * 0.52, 0]], 'polyline');
  const hole = add('text', 'hole');
  hole.setAttribute('text-anchor', 'middle');
  hole.setAttribute('dy', '22');
  hole.textContent = '?';

  const city = add('g', 'city');
  const shapes = piece.buildings.map((b) => {
    const g = add('g', b.inside ? 'b own' : 'b', city);
    for (const c of ['side', 'front', 'roof']) add('polygon', c, g);
    return g;
  });
  const edge = { el: add('polygon', 'edge'), at: quad(X, Z, X + S, Z + S) };
  let on: ReadonlySet<LayerKey> = new Set();

  const paint = (b: PieceBuilding, g: SVGGElement) => {
    const [roof, front, side] = !b.inside || on.has('record') ? COLORS[b.use] : PLAIN;
    const [s, f, r] = [...g.children] as SVGPolygonElement[];
    r.setAttribute('fill', roof);
    f.setAttribute('fill', front);
    s.setAttribute('fill', side);
  };
  function draw(): void {
    for (const f of [...flat, edge]) f.el.setAttribute('points', pts(f.at));
    piece.buildings.forEach((b, i) => {
      const [x0, x1, z0, z1, h] = [b.x - b.hx, b.x + b.hx, b.z - b.hz, b.z + b.hz, b.height];
      const [s, f, r] = [...shapes[i].children];
      // The view turns less than a quarter, so the two sides that show never change.
      s.setAttribute('points', pts([[x1, z0, 0], [x1, z1, 0], [x1, z1, h], [x1, z0, h]]));
      f.setAttribute('points', pts([[x0, z1, 0], [x1, z1, 0], [x1, z1, h], [x0, z1, h]]));
      r.setAttribute('points', pts(quad(x0, z0, x1, z1, h)));
    });
  }
  // Far ones first for the tilted view; from above nothing overlaps, so one order does for both.
  const depth = (b: PieceBuilding) => b.z * Math.cos(0.42) + b.x * Math.sin(0.42);
  city.append(...piece.buildings.map((_, i) => i).sort((a, b) => depth(piece.buildings[a]) - depth(piece.buildings[b])).map((i) => shapes[i]));

  const view: PieceView = {
    svg,
    shapes,
    setLayers(list) {
      on = new Set(list);
      for (const l of ['shape', 'record', 'tile', 'pipe'] as const) svg.classList.toggle(`has-${l}`, on.has(l));
      svg.classList.toggle('whole', on.has('tile'));
      piece.buildings.forEach((b, i) => paint(b, shapes[i]));
    },
    setTilt(v) {
      tilt = v;
      draw();
    },
    get tilt() {
      return tilt;
    },
    mark(index, good = false) {
      shapes.forEach((g, i) => {
        g.classList.toggle('picked', i === index);
        g.classList.toggle('good', i === index && good);
      });
    },
    pick(cx, cy) {
      const m = svg.getScreenCTM();
      if (!m) return null;
      const p = new DOMPoint(cx, cy).matrixTransform(m.inverse());
      let best: number | null = null;
      let bestD = 26;
      piece.buildings.forEach((b, i) => {
        if (!b.inside) return;
        // Distance to the upright line through the building, from the ground to the roof.
        const [x, y0] = tiltPoint(b.x, b.z, 0, tilt).map((v) => v * K);
        const y1 = tiltPoint(b.x, b.z, b.height, tilt)[1] * K;
        const d = Math.hypot(p.x - x, p.y - Math.max(y1, Math.min(y0, p.y)));
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      return best;
    },
  };
  view.setLayers([]);
  draw();
  return view;
}
