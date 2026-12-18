/**
 * The walkable island, built from the same seeded sample data as the 2D·3D map viewer
 * (sampleData.ts is a verbatim copy). Everything here is plain math so it can be unit-tested.
 *
 * World units: 1 unit = SCALE metres. x = east, z = south (three.js: -z is north),
 * origin = centre of the 3 x 3 district grid.
 */
import {
  AREA_SIZE_M,
  DONG_SIZE_M,
  GRID,
  GU_SIZE_M,
  HILL_GU_INDEX,
  buildSampleData,
  coastRadius,
  mulberry32,
  sampleTerrainHeight,
  toLocal,
  toLonLat,
  type BuildingUse,
  type Position,
} from './sampleData';

export const SCALE = 6;
const HALF_M = AREA_SIZE_M / 2;
/** District in the middle of the grid: kept free of sample buildings for the project campus. */
export const CAMPUS_GU_INDEX = 4;
export const SEA_LEVEL = -0.35;

export function metresToWorld(eastM: number, northM: number): [number, number] {
  return [(eastM - HALF_M) / SCALE, -(northM - HALF_M) / SCALE];
}
export function worldToMetres(x: number, z: number): [number, number] {
  return [x * SCALE + HALF_M, -z * SCALE + HALF_M];
}

/** Distance (world units) from the island centre to the coast along the direction of (x, z). */
export function coastDistance(x: number, z: number): number {
  const theta = Math.atan2(-z, x);
  return coastRadius(theta) / SCALE;
}
/** Positive inside the land, negative over the sea (world units). */
export function insideCoast(x: number, z: number): number {
  return coastDistance(x, z) - Math.hypot(x, z);
}

/** Ground height in world units. The sample terrain is in metres; land falls below the sea past the coast. */
export function heightAt(x: number, z: number): number {
  const [e, n] = worldToMetres(x, z);
  const [lon, lat] = toLonLat(e, n);
  const land = sampleTerrainHeight(lon, lat) / SCALE;
  const inside = insideCoast(x, z);
  // Beach: a soft shelf over the last few units, then a drop to the sea floor.
  const beach = Math.min(1, Math.max(0, inside / 14));
  const shelf = 0.25 + beach * 0.35;
  const ground = Math.max(land, shelf) * beach + (1 - beach) * shelf;
  if (inside >= 0) return ground;
  return Math.max(-4, SEA_LEVEL - 0.1 + inside * 0.35);
}

export interface Box {
  /** Centre and half sizes on the ground plane, world units. */
  x: number;
  z: number;
  hx: number;
  hz: number;
}
export interface Building extends Box {
  height: number;
  base: number;
  use: BuildingUse;
}
export interface Tree {
  x: number;
  z: number;
  y: number;
  scale: number;
  kind: 0 | 1;
}
export interface Road {
  /** Axis-aligned strip: along x when horizontal, along z otherwise. */
  horizontal: boolean;
  at: number;
  from: number;
  to: number;
  width: number;
  major: boolean;
}

export type LandmarkKey = 'map' | 'twin' | 'qa' | 'api' | 'sql';
export interface Landmark extends Box {
  key: LandmarkKey;
  no: number;
  emoji: string;
  name: string;
  place: string;
  line: string;
  stat: string;
  href: string;
  repo: string;
  /** Where the visitor should stand to read the card. */
  door: [number, number];
}

const HOME = 'https://duduri97.github.io/';
const HILL_TOP = metresToWorld(3000, 3000);

export const LANDMARKS: Landmark[] = [
  {
    key: 'twin', no: 1, emoji: '🏙️', name: '3D 디지털 트윈', place: '관제센터',
    line: '설비 1만 대와 땅속 관로를 2D 지도와 3D로 함께 봐요.', stat: '설비 10,000대 · Draw Call 1회',
    href: `${HOME}realtime-3d-twin/?from=world#preset=subsurface`, repo: 'realtime-3d-twin',
    x: -52, z: -50, hx: 11, hz: 8, door: [-52, -36],
  },
  {
    key: 'qa', no: 2, emoji: '✅', name: '공간데이터 QA', place: '검수소',
    line: '꼬인 도형을 찾아 고치고, 검사를 통과한 버전만 배포해요.', stat: '면적 왜곡 +59.1% 보정',
    href: `${HOME}spatial-data-qa/?from=world`, repo: 'spatial-data-qa',
    x: 52, z: -50, hx: 9, hz: 7, door: [52, -37],
  },
  {
    key: 'api', no: 3, emoji: '⚡', name: '공간 OpenAPI', place: '타일 공장',
    line: '지도 타일과 공간분석을 API로 내주는 게이트웨이예요.', stat: '벡터 타일 11,182 TPS',
    href: 'https://github.com/duduri97/spatial-openapi-sdk', repo: 'spatial-openapi-sdk',
    x: -52, z: 52, hx: 10, hz: 8, door: [-52, 38],
  },
  {
    key: 'sql', no: 4, emoji: '🐘', name: 'SQL 튜닝 실험실', place: '도서관',
    line: '느린 조회를 실행계획으로 찾아 인덱스로 줄여요.', stat: '읽은 버퍼 281 → 23',
    href: 'https://github.com/duduri97/sql-tuning-lab', repo: 'sql-tuning-lab',
    x: 52, z: 52, hx: 10, hz: 7, door: [52, 39],
  },
  {
    key: 'map', no: 5, emoji: '🗺️', name: '2D·3D 지도 뷰어', place: '언덕 위 전망대',
    line: '이 섬을 2D 지도와 3D 지형으로 오가며 봐요. 같은 섬이에요!', stat: '2D ↔ 3D 전환 · 위치 그대로',
    href: `${HOME}spatial-map-viewer/?from=world`, repo: 'spatial-map-viewer',
    x: HILL_TOP[0], z: HILL_TOP[1], hx: 3.2, hz: 3.2, door: [HILL_TOP[0] - 7, HILL_TOP[1] + 7],
  },
];

export const SPAWN: [number, number] = [0, 26];
export const PLAZA_RADIUS = 16;
const PATH_CLEAR = 4.5;

function segmentDistance(x: number, z: number, a: [number, number], b: [number, number]): number {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - (a[0] + t * dx), z - (a[1] + t * dz));
}
/** Distance to the nearest footpath (plaza centre to each landmark door). */
export function pathDistance(x: number, z: number): number {
  return Math.min(...LANDMARKS.map((l) => segmentDistance(x, z, [0, 0], l.door)));
}

/**
 * Waypoints for auto-walking to a landmark: along its footpath, through the plaza when the walker
 * is not on that path already.
 */
export function routeTo(x: number, z: number, key: LandmarkKey): [number, number][] {
  const l = LANDMARKS.find((m) => m.key === key);
  if (!l) return [];
  if (segmentDistance(x, z, [0, 0], l.door) < 3 || Math.hypot(x - l.door[0], z - l.door[1]) < 12) return [l.door];
  const onPath = LANDMARKS.find((m) => segmentDistance(x, z, [0, 0], m.door) < 3);
  const route: [number, number][] = [];
  if (!onPath && Math.hypot(x, z) > PLAZA_RADIUS) route.push(nearestPathPoint(x, z));
  route.push([0, 0], l.door);
  return route;
}
function nearestPathPoint(x: number, z: number): [number, number] {
  let best: [number, number] = [0, 0];
  let bestD = Infinity;
  for (const l of LANDMARKS) {
    const [bx, bz] = l.door;
    const t = Math.max(0, Math.min(1, (x * bx + z * bz) / (bx * bx + bz * bz)));
    const p: [number, number] = [t * bx, t * bz];
    const d = Math.hypot(x - p[0], z - p[1]);
    if (d < bestD) {
      bestD = d;
      best = p;
    }
  }
  return best;
}

export interface Island {
  buildings: Building[];
  trees: Tree[];
  roads: Road[];
  parks: Box[];
}

function inCampus(x: number, z: number, pad = 0): boolean {
  const [e, n] = worldToMetres(x, z);
  const gx = CAMPUS_GU_INDEX % GRID;
  const gy = Math.floor(CAMPUS_GU_INDEX / GRID);
  return e > gx * GU_SIZE_M - pad && e < (gx + 1) * GU_SIZE_M + pad && n > gy * GU_SIZE_M - pad && n < (gy + 1) * GU_SIZE_M + pad;
}

function ringToBox(ring: Position[]): Box {
  const pts = ring.map(([lon, lat]) => metresToWorld(...toLocal(lon, lat)));
  const xs = pts.map((p) => p[0]);
  const zs = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
  return { x: (x0 + x1) / 2, z: (z0 + z1) / 2, hx: (x1 - x0) / 2, hz: (z1 - z0) / 2 };
}

export function onRoad(x: number, z: number, roads: Road[], pad = 0): boolean {
  return roads.some((r) => {
    const across = r.horizontal ? z : x;
    const along = r.horizontal ? x : z;
    return Math.abs(across - r.at) < r.width / 2 + pad && along > r.from - pad && along < r.to + pad;
  });
}

export function buildIsland(seed = 20261218): Island {
  const data = buildSampleData(seed);
  const buildings: Building[] = [];
  for (const f of data.building.features) {
    if (f.geometry.type !== 'Polygon') continue;
    const box = ringToBox(f.geometry.coordinates[0]);
    if (inCampus(box.x, box.z, 0)) continue;
    const height = Math.max(1.2, f.properties.heightM / SCALE);
    buildings.push({ ...box, height, base: heightAt(box.x, box.z) - 0.2, use: f.properties.use });
  }

  const roads: Road[] = [];
  const span = AREA_SIZE_M / SCALE / 2;
  for (let k = 0; k <= GRID * 2; k++) {
    const at = (k * DONG_SIZE_M - HALF_M) / SCALE;
    const major = k % 2 === 0;
    const width = (major ? 30 : 15) / SCALE;
    // The minor roads through the middle district stop at its edge: the campus is for walking.
    const edge = GU_SIZE_M / 2 / SCALE;
    const parts: [number, number][] = Math.abs(at) < 1 ? [[-span, -edge], [edge, span]] : [[-span, span]];
    for (const [from, to] of parts) {
      roads.push({ horizontal: true, at: -at, from, to, width, major });
      roads.push({ horizontal: false, at, from, to, width, major });
    }
  }

  const parks: Box[] = data.park.features
    .filter((f) => f.geometry.type === 'Polygon')
    .map((f) => ringToBox((f.geometry as { coordinates: Position[][] }).coordinates[0]));

  const trees: Tree[] = [];
  const rnd = mulberry32(seed + 7);
  const blocked = (x: number, z: number) =>
    onRoad(x, z, roads, 1.2) ||
    Math.hypot(x, z) < PLAZA_RADIUS + 3 ||
    (Math.abs(x) < 7 && z > 0 && z < 48) ||
    pathDistance(x, z) < PATH_CLEAR ||
    LANDMARKS.some((l) => Math.abs(x - l.x) < l.hx + 4 && Math.abs(z - l.z) < l.hz + 4) ||
    buildings.some((b) => Math.abs(x - b.x) < b.hx + 1.2 && Math.abs(z - b.z) < b.hz + 1.2);
  const place = (x: number, z: number, scale: number) => {
    if (insideCoast(x, z) < 3 || blocked(x, z)) return;
    trees.push({ x, z, y: heightAt(x, z), scale, kind: rnd() < 0.6 ? 0 : 1 });
  };
  // Forest on the hill district.
  const hx = (HILL_GU_INDEX % GRID) * GU_SIZE_M;
  const hy = Math.floor(HILL_GU_INDEX / GRID) * GU_SIZE_M;
  for (let i = 0; i < 900; i++) {
    const [x, z] = metresToWorld(hx + 40 + rnd() * (GU_SIZE_M - 80), hy + 40 + rnd() * (GU_SIZE_M - 80));
    if (Math.hypot(x - HILL_TOP[0], z - HILL_TOP[1]) < 12) continue;
    place(x, z, 0.8 + rnd() * 0.9);
  }
  // Campus garden and the coast band outside the grid.
  for (let i = 0; i < 260; i++) {
    const x = (rnd() - 0.5) * 190;
    const z = (rnd() - 0.5) * 190;
    place(x, z, 0.7 + rnd() * 0.6);
  }
  for (let i = 0; i < 900; i++) {
    const theta = rnd() * Math.PI * 2;
    const r = (coastRadius(theta) / SCALE) * (0.62 + rnd() * 0.33);
    const x = r * Math.cos(theta);
    const z = -r * Math.sin(theta);
    if (Math.abs(x) < span + 4 && Math.abs(z) < span + 4) continue;
    place(x, z, 0.8 + rnd() * 0.8);
  }
  // Street trees along the major roads.
  for (const r of roads.filter((road) => road.major)) {
    for (let t = r.from + 6; t < r.to - 6; t += 9) {
      const off = r.width / 2 + 1.6;
      for (const side of [-1, 1]) {
        const x = r.horizontal ? t : r.at + side * off;
        const z = r.horizontal ? r.at + side * off : t;
        if (!onRoad(x, z, roads, 0.4)) place(x, z, 0.55 + rnd() * 0.25);
      }
    }
  }
  return { buildings, trees, roads, parks };
}

/** Landmark whose card should show for a visitor at (x, z), if any. */
export function nearbyLandmark(x: number, z: number, reach = 9): Landmark | null {
  let best: Landmark | null = null;
  let bestD = Infinity;
  for (const l of LANDMARKS) {
    const dx = Math.max(0, Math.abs(x - l.x) - l.hx);
    const dz = Math.max(0, Math.abs(z - l.z) - l.hz);
    const d = Math.hypot(dx, dz);
    if (d < reach && d < bestD) {
      best = l;
      bestD = d;
    }
  }
  return best;
}
