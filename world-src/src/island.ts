/**
 * The walkable island, built from the same seeded sample data as the 2D·3D map viewer
 * (sampleData.ts is a verbatim copy). Everything here is plain math so it can be unit-tested.
 *
 * World units: 1 unit = SCALE metres. x = east, z = south (three.js: -z is north),
 * origin = centre of the 3 x 3 district grid.
 */
import { tr } from './lang';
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

/** Beach shelf over the last few units of land, then a drop to the sea floor. */
function shore(land: number, inside: number): number {
  const beach = Math.min(1, Math.max(0, inside / 14));
  const shelf = 0.25 + beach * 0.35;
  const ground = Math.max(land, shelf) * beach + (1 - beach) * shelf;
  if (inside >= 0) return ground;
  return Math.max(-4, SEA_LEVEL - 0.1 + inside * 0.35);
}

/** Ground height of the main (city) island alone. The sample terrain is in metres. */
export function mainHeightAt(x: number, z: number): number {
  const [e, n] = worldToMetres(x, z);
  const [lon, lat] = toLonLat(e, n);
  return shore(sampleTerrainHeight(lon, lat) / SCALE, insideCoast(x, z));
}

/* ------------------------------------------------------ hanok village island */

/** Centre of the small island south of the city, home of the hanok village. */
export const HANOK = { x: 0, z: 668 } as const;
export function hanokCoast(theta: number): number {
  return 152 + 16 * Math.sin(3 * theta + 1.1) + 9 * Math.sin(5 * theta + 0.4);
}
/** Positive inside the village island, negative over the sea (world units). */
export function insideHanok(x: number, z: number): number {
  const dx = x - HANOK.x;
  const dz = z - HANOK.z;
  return hanokCoast(Math.atan2(-dz, dx)) - Math.hypot(dx, dz);
}
/** A low wooded hill behind the village (south), like a village sheltered by its back hill. */
export const BACK_HILL = { x: 30, z: 770, h: 13, r: 38 } as const;
/** Lotus pond on the west side of the village. */
export const POND = { x: -60, z: 665, rx: 17, rz: 12 } as const;
/** Positive inside the pond, by roughly that many units. */
export function pondInside(x: number, z: number): number {
  const k = Math.hypot((x - POND.x) / POND.rx, (z - POND.z) / POND.rz);
  return (1 - k) * Math.min(POND.rx, POND.rz);
}
export function hanokHeightAt(x: number, z: number): number {
  const d2 = (x - BACK_HILL.x) ** 2 + (z - BACK_HILL.z) ** 2;
  const land = 1 + BACK_HILL.h * Math.exp(-d2 / (2 * BACK_HILL.r * BACK_HILL.r));
  const pond = pondInside(x, z);
  const dip = pond > -1 ? Math.min(1, (pond + 1) / 3) * 0.9 : 0;
  return shore(land, insideHanok(x, z)) - dip;
}

/** Stone bridge from the city's south shore to the village gate. */
export const BRIDGE = { x: 0, z0: 398, z1: 532, half: 6.5 } as const;
/** Positive on the bridge deck by how far from its edge; -Infinity off its span. */
export function bridgeInside(x: number, z: number): number {
  if (z < BRIDGE.z0 || z > BRIDGE.z1) return -Infinity;
  return BRIDGE.half - Math.abs(x - BRIDGE.x);
}
const DECK_START = mainHeightAt(BRIDGE.x, BRIDGE.z0);
const DECK_END = hanokHeightAt(BRIDGE.x, BRIDGE.z1);
export function deckHeight(z: number): number {
  const t = Math.min(1, Math.max(0, (z - BRIDGE.z0) / (BRIDGE.z1 - BRIDGE.z0)));
  return DECK_START + (DECK_END - DECK_START) * t + 2.4 * Math.sin(Math.PI * t);
}

/** How far inside walkable land (either island or the bridge) a point is; negative over water. */
/**
 * A path through the sea east of the bridge (story chapter "홍해를 건너다"). It is plain sea
 * until the story opens it; then it counts as land with a sandy floor just above the water.
 */
export const SEA_PATH = { x: 72, z0: 404, z1: 570, half: 4.5 } as const;
let seaPathOpen = false;
export function setSeaPathOpen(open: boolean): void {
  seaPathOpen = open;
}
export function isSeaPathOpen(): boolean {
  return seaPathOpen;
}
/** Positive on the open sea path by how far from its edge; -Infinity when closed or off its span. */
export function seaPathInside(x: number, z: number): number {
  if (!seaPathOpen || z < SEA_PATH.z0 || z > SEA_PATH.z1) return -Infinity;
  return SEA_PATH.half - Math.abs(x - SEA_PATH.x);
}
/** The parted sea floor sits a little above the water so the walker stays dry. */
export const SEA_FLOOR = SEA_LEVEL + 0.3;

/**
 * Places out at sea that exist only while a story is played there: the water the walker crosses
 * toward the light, the deck of the ship, the inside of the great fish and the fishing boat. At most one is open,
 * and none touches the land, so nobody can stroll out to sea or drift ashore. The outer 2.5 units
 * of each rectangle are out of reach (the same shore margin as on land).
 */
export type ZoneKey = 'water' | 'ship' | 'belly' | 'lake';
export interface StoryZone {
  name: '물 위' | '배 위' | '물고기 뱃속' | '고기잡이배';
  x: number;
  z: number;
  hx: number;
  hz: number;
  /** Height of the flat floor. */
  y: number;
  /** Where the walker is put when the place opens. */
  spawn: [number, number];
}
export const ZONES: Record<ZoneKey, StoryZone> = {
  water: { name: '물 위', x: -206, z: 668, hx: 42, hz: 26, y: SEA_LEVEL + 0.05, spawn: [-171, 668] },
  ship: { name: '배 위', x: 230, z: 668, hx: 8.5, hz: 4.6, y: SEA_LEVEL + 2, spawn: [226, 668] },
  belly: { name: '물고기 뱃속', x: 420, z: 668, hx: 21, hz: 7.5, y: SEA_LEVEL + 0.6, spawn: [404, 668] },
  lake: { name: '고기잡이배', x: 152, z: 742, hx: 8.5, hz: 5, y: SEA_LEVEL + 1.2, spawn: [154.5, 742] },
};
let openZone: ZoneKey | null = null;
export function setStoryZone(key: ZoneKey | null): void {
  openZone = key;
}
export function storyZone(): ZoneKey | null {
  return openZone;
}
/** Positive inside the open story place by how far from its edge; -Infinity when none is open. */
export function zoneInside(x: number, z: number): number {
  if (!openZone) return -Infinity;
  const o = ZONES[openZone];
  return Math.min(o.hx - Math.abs(x - o.x), o.hz - Math.abs(z - o.z));
}

export function landMargin(x: number, z: number): number {
  return Math.max(insideCoast(x, z), insideHanok(x, z), bridgeInside(x, z), seaPathInside(x, z), zoneInside(x, z));
}

/** Ground height in world units: the bridge deck, the village island or the city island. */
export function heightAt(x: number, z: number): number {
  if (bridgeInside(x, z) > -1.5) return deckHeight(z);
  const land = insideHanok(x, z) > insideCoast(x, z) ? hanokHeightAt(x, z) : mainHeightAt(x, z);
  if (seaPathInside(x, z) > -1.5) return Math.max(land, SEA_FLOOR);
  if (openZone && zoneInside(x, z) > 0) return ZONES[openZone].y;
  return land;
}

export type Region = '프로젝트 캠퍼스' | '샘플시 도심' | '전망 언덕' | '바닷가' | '돌다리' | '바닷길' | '한옥 마을' | '바다' | StoryZone['name'];
export function regionAt(x: number, z: number): Region {
  if (bridgeInside(x, z) > 0) return '돌다리';
  if (seaPathInside(x, z) > 0 && insideCoast(x, z) <= 0 && insideHanok(x, z) <= 0) return '바닷길';
  if (insideHanok(x, z) > 0) return '한옥 마을';
  if (openZone && zoneInside(x, z) > 0) return ZONES[openZone].name;
  if (insideCoast(x, z) <= 0) return '바다';
  if (Math.abs(x) < 100 && Math.abs(z) < 100) return '프로젝트 캠퍼스';
  const hill = metresToWorld(3000, 3000);
  if (Math.hypot(x - hill[0], z - hill[1]) < 85) return '전망 언덕';
  if (Math.abs(x) < 300 && Math.abs(z) < 300) return '샘플시 도심';
  return '바닷가';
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
    key: 'twin', no: 1, emoji: '🏙️', name: tr('3D 디지털 트윈'), place: tr('관제센터'),
    line: tr('설비 1만 대와 땅속 관로를 2D 지도와 3D로 함께 봐요.'), stat: tr('설비 10,000대 · Draw Call 1회'),
    href: `${HOME}realtime-3d-twin/?from=world#preset=subsurface`, repo: 'realtime-3d-twin',
    x: -52, z: -50, hx: 11, hz: 8, door: [-52, -36],
  },
  {
    key: 'qa', no: 2, emoji: '✅', name: tr('공간데이터 QA'), place: tr('검수소'),
    line: tr('꼬인 도형을 찾아 고치고, 검사를 통과한 버전만 배포해요.'), stat: tr('면적 왜곡 +59.1% 보정'),
    href: `${HOME}spatial-data-qa/?from=world`, repo: 'spatial-data-qa',
    x: 52, z: -50, hx: 9, hz: 7, door: [52, -37],
  },
  {
    key: 'api', no: 3, emoji: '⚡', name: tr('공간 OpenAPI'), place: tr('타일 공장'),
    line: tr('지도 타일과 공간분석을 API로 내주는 게이트웨이예요.'), stat: tr('점 100만 건 · 넓은 화면 515 → 2.7ms'),
    href: 'https://github.com/duduri97/spatial-openapi-sdk', repo: 'spatial-openapi-sdk',
    x: -52, z: 52, hx: 10, hz: 8, door: [-52, 38],
  },
  {
    key: 'sql', no: 4, emoji: '🐘', name: tr('SQL 튜닝 실험실'), place: tr('도서관'),
    line: tr('느린 조회를 실행계획으로 찾아 인덱스로 줄여요.'), stat: tr('읽은 버퍼 281 → 23'),
    href: 'https://github.com/duduri97/sql-tuning-lab', repo: 'sql-tuning-lab',
    x: 52, z: 52, hx: 10, hz: 7, door: [52, 39],
  },
  {
    key: 'map', no: 5, emoji: '🗺️', name: tr('2D·3D 지도 뷰어'), place: tr('언덕 위 전망대'),
    line: tr('이 섬을 2D 지도와 3D 지형으로 오가며 봐요. 같은 섬이에요!'), stat: tr('2D ↔ 3D 전환 · 위치 그대로'),
    href: `${HOME}spatial-map-viewer/?from=world`, repo: 'spatial-map-viewer',
    x: HILL_TOP[0], z: HILL_TOP[1], hx: 3.2, hz: 3.2, door: [HILL_TOP[0] - 7, HILL_TOP[1] + 7],
  },
];

/** The delivery depot: a garage north of the plaza, its open front to the south. */
export const DEPOT = { x: 0, z: -34, hx: 8, hz: 4.5, door: [0, -25] as [number, number] };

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
  // Keep the promenade to the bridge clear (filtered afterwards so the seeded layout is unchanged).
  const promenade = (x: number, z: number, pad: number) => Math.abs(x - BRIDGE.x) < 7 + pad && z > 40 && z < BRIDGE.z0 + 6;
  // One tree would stand right in front of the small house of the Emmaus story, a few around the depot.
  const yard = (x: number, z: number) => Math.hypot(x + 32, z - 387) < 6 || (Math.abs(x - DEPOT.x) < DEPOT.hx + 4 && z > DEPOT.z - DEPOT.hz - 3 && z < DEPOT.door[1] + 4);
  return {
    buildings: buildings.filter((b) => !promenade(b.x, b.z, b.hx + 1)),
    trees: trees.filter((t) => !promenade(t.x, t.z, 1) && !yard(t.x, t.z)),
    roads,
    parks,
  };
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
