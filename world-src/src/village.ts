/**
 * Layout of the hanok village on the southern island: houses, stone walls, the gate, the pavilion,
 * lanterns and trees. Plain data and math (no three.js) so colliders and missions can be unit-tested.
 * The village is fictional: an original arrangement, not a copy of a real place.
 */
import { tr } from './lang';
import { mulberry32 } from './sampleData';
import { BACK_HILL, BRIDGE, DEPOT, HANOK, LANDMARKS, hanokHeightAt, insideHanok, pondInside, walkWay, type Box, type Island, type Tree } from './island';

export interface House extends Box {
  /** +1: the door (and the yard wall's gap) faces south (+z); -1: north. */
  facing: 1 | -1;
  /** 0..2: small variations in wall and roof colour. */
  tint: number;
}
export interface Lane {
  a: [number, number];
  b: [number, number];
  width: number;
}
export interface Spot {
  x: number;
  z: number;
}

export interface Village {
  houses: House[];
  walls: Box[];
  gate: { x: number; z: number; opening: number; width: number };
  pavilion: Box;
  lanterns: Spot[];
  jars: Box[];
  sotdae: Spot[];
  bigTree: Spot;
  yard: { x: number; z: number; r: number };
  lanes: Lane[];
  pines: Tree[];
  cherries: Tree[];
  /** Everything the walker bumps into. */
  colliders: Box[];
}

export const HOUSE_HX = 8;
export const HOUSE_HZ = 5.5;
const WALL_T = 0.35;
export const GATE_Z = 535;

function segDist(x: number, z: number, a: [number, number], b: [number, number]): number {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - (a[0] + t * dx), z - (a[1] + t * dz));
}

export function buildVillage(seed = 20261218): Village {
  const houses: House[] = [];
  const add = (x: number, z: number, facing: 1 | -1) => houses.push({ x, z, hx: HOUSE_HX, hz: HOUSE_HZ, facing, tint: houses.length % 3 });
  // Two short streets crossing the main lane, houses on both sides with their gates on the street.
  for (const x of [-78, -52, -26, 26, 52, 78]) add(x, 592, 1);
  for (const x of [-78, -52, -26, 26, 52, 78]) add(x, 618, -1);
  for (const x of [26, 52, 78]) add(x, 667, 1);
  for (const x of [-52, -26, 26, 52, 78]) add(x, 693, -1);
  add(-30, 560, -1);
  add(30, 560, -1);

  const walls: Box[] = [];
  const wallX = (x0: number, x1: number, z: number) => walls.push({ x: (x0 + x1) / 2, z, hx: (x1 - x0) / 2, hz: WALL_T });
  for (const h of houses) {
    // Front stone wall with a gap at the door, and a back wall.
    const fz = h.z + h.facing * (h.hz + 2.2);
    wallX(h.x - h.hx - 1, h.x - 2, fz);
    wallX(h.x + 2, h.x + h.hx + 1, fz);
    wallX(h.x - h.hx - 1, h.x + h.hx + 1, h.z - h.facing * (h.hz + 1.5));
  }
  // Village wall either side of the gate.
  const gate = { x: 0, z: GATE_Z, opening: 3.2, width: 9 };
  wallX(gate.width, 50, GATE_Z);
  wallX(-50, -gate.width, GATE_Z);
  const gateBlocks: Box[] = [
    { x: (gate.opening + gate.width) / 2, z: GATE_Z, hx: (gate.width - gate.opening) / 2, hz: 1.2 },
    { x: -(gate.opening + gate.width) / 2, z: GATE_Z, hx: (gate.width - gate.opening) / 2, hz: 1.2 },
  ];

  const pavilion: Box = { x: -36, z: 664, hx: 4.5, hz: 4.5 };
  const lanterns: Spot[] = [
    { x: 4.8, z: 552 },
    { x: -4.8, z: 578 },
    { x: 39, z: 608.5 },
    { x: -39, z: 601.5 },
    { x: 4.8, z: 640 },
    { x: -4.8, z: 700 },
    { x: 39, z: 676.5 },
    { x: -4.8, z: 735 },
  ];
  const jars: Box[] = [
    { x: 65, z: 620, hx: 2, hz: 1.5 },
    { x: -65, z: 620, hx: 2, hz: 1.5 },
    { x: 65, z: 594, hx: 2, hz: 1.5 },
  ];
  const sotdae: Spot[] = [
    { x: -13, z: 526 },
    { x: 13, z: 526 },
    { x: BACK_HILL.x - 3, z: BACK_HILL.z + 2 },
    { x: BACK_HILL.x + 3, z: BACK_HILL.z - 1 },
    { x: BACK_HILL.x, z: BACK_HILL.z + 4 },
  ];
  const bigTree: Spot = { x: 13, z: 590 };
  const yard = { x: 0, z: 590, r: 14 };
  const lanes: Lane[] = [
    { a: [0, 528], b: [0, 748], width: 7 },
    { a: [-96, 605], b: [96, 605], width: 7 },
    { a: [-40, 680], b: [100, 680], width: 7 },
    { a: [0, 748], b: [BACK_HILL.x, BACK_HILL.z], width: 4 },
  ];

  const colliders: Box[] = [
    ...houses.map((h) => ({ x: h.x, z: h.z, hx: h.hx + 0.5, hz: h.hz + 0.5 })),
    ...walls,
    ...gateBlocks,
    pavilion,
    ...jars,
    ...lanterns.map((l) => ({ x: l.x, z: l.z, hx: 0.25, hz: 0.25 })),
    ...sotdae.map((s) => ({ x: s.x, z: s.z, hx: 0.2, hz: 0.2 })),
    { x: bigTree.x, z: bigTree.z, hx: 1, hz: 1 },
  ];

  // Pines on the back hill and along the shore, cherry trees by the pond and the street ends.
  const rnd = mulberry32(seed + 31);
  const taken = (x: number, z: number, pad: number) =>
    insideHanok(x, z) < 4 ||
    pondInside(x, z) > -3 ||
    lanes.some((l) => segDist(x, z, l.a, l.b) < l.width / 2 + pad) ||
    Math.hypot(x - yard.x, z - yard.z) < yard.r + pad ||
    colliders.some((b) => Math.abs(x - b.x) < b.hx + pad + 1 && Math.abs(z - b.z) < b.hz + pad + 1) ||
    (Math.abs(x) < 12 && z < GATE_Z + 4);
  const pines: Tree[] = [];
  const cherries: Tree[] = [];
  for (let i = 0; i < 700 && pines.length < 150; i++) {
    const nearHill = i % 2 === 0;
    const a = rnd() * Math.PI * 2;
    const r = nearHill ? Math.sqrt(rnd()) * 52 : 95 + rnd() * 55;
    const x = nearHill ? BACK_HILL.x + Math.cos(a) * r : HANOK.x + Math.cos(a) * r;
    const z = nearHill ? BACK_HILL.z + Math.sin(a) * r : HANOK.z + Math.sin(a) * r;
    if (taken(x, z, 1.5)) continue;
    pines.push({ x, z, y: hanokHeightAt(x, z), scale: 0.8 + rnd() * 0.6, kind: 0 });
  }
  const cherrySpots: [number, number][] = [
    [-80, 645], [-45, 648], [-82, 684], [-62, 686], [-30, 648],
    [92, 600], [-92, 612], [96, 686], [18, 742], [-18, 742], [44, 640], [-44, 632],
  ];
  for (const [x, z] of cherrySpots) if (!taken(x, z, 0.8)) cherries.push({ x, z, y: hanokHeightAt(x, z), scale: 0.9 + rnd() * 0.3, kind: 1 });
  colliders.push(...[...pines, ...cherries].map((t) => ({ x: t.x, z: t.z, hx: 0.35 * t.scale, hz: 0.35 * t.scale })));
  return { houses, walls, gate, pavilion, lanterns, jars, sotdae, bigTree, yard, lanes, pines, cherries, colliders };
}

/** Distance to the nearest village lane, for painting and for keeping things off the lanes. */
export function laneDistance(v: Village, x: number, z: number): number {
  return Math.min(...v.lanes.map((l) => segDist(x, z, l.a, l.b) - l.width / 2));
}

export interface Npc {
  id: string;
  name: string;
  x: number;
  z: number;
  /** Direction the villager faces (radians, walker convention). */
  heading: number;
  /** Index into VILLAGER_PALETTES (characters.ts). */
  look: number;
  lines: string[];
}

/** Villagers who chat and drop hints. Original characters with plain, friendly lines. */
export const NPCS: Npc[] = [
  { id: 'guide', name: tr('안내 로봇 또롱'), x: 9, z: 22, heading: Math.PI, look: 6, lines: [tr('어서 와요! 이 길을 걸으면 성경 이야기가 순서대로 이어져요.'), tr('이야기 사이사이에 프로젝트 건물 5곳도 있어요. 꼭 들러 봐요!'), tr('길바닥에 반짝이는 엽전 30개가 숨어 있어요. 🪙'), tr('스쿠터 옆에서 E 를 누르면 탈 수 있어요. 🛴'), tr('남쪽 산책로 끝 돌다리를 건너면 한옥 마을이에요.')] },
  { id: 'tile', name: tr('배달 반장'), x: -36, z: 31, heading: Math.PI / 2, look: 5, lines: [tr('바닷가 타일 공장에서 상자가 잔뜩 올라왔어요. 📦'), tr('옆의 노란 표시에서 E 를 누르면 배달 미션이 시작돼요.'), tr('언덕 위 전망대까지 90초! 스쿠터를 타면 금방이에요.')] },
  { id: 'qa', name: tr('검수 고양이 냥검'), x: 67, z: -31, heading: -Math.PI / 2, look: 3, lines: [tr('큰일이에요, 도형이 꼬였어요! 🧩'), tr('주황색으로 빙글빙글 도는 도형 5개를 찾아 주세요.'), tr('미니맵의 노란 길을 따라가면 가장 가까운 곳이 보여요.')] },
  { id: 'fisher', name: tr('낚시 할아버지'), x: 11, z: 388, heading: Math.PI / 2, look: 2, lines: [tr('허허, 이 돌다리를 건너면 한옥 마을이라네.'), tr('마을 뒷산에는 솟대가 있지. 새가 마을을 지켜 준다네.')] },
  { id: 'gate', name: tr('문지기 달이'), x: -8, z: 550, heading: Math.PI, look: 0, lines: [tr('한옥 마을에 온 걸 환영해요! 🏯'), tr('해가 지면 청사초롱을 켜 줄래요? 옆의 표시에서 E 를 눌러요.'), tr('밤에는 등불 덕분에 길이 환하답니다. 🏮')] },
  { id: 'poet', name: tr('정자 선비'), x: -36, z: 674, heading: 0, look: 1, lines: [tr('연못에 연꽃이 피었구려. 🪷'), tr('정자에 앉아 바람을 맞으면 시가 절로 나온다오.')] },
  { id: 'kid', name: tr('마을 꼬마 별이'), x: -9, z: 597, heading: Math.PI / 2, look: 4, lines: [tr('느티나무 아래에서 춤춰 볼래? 2번 키를 눌러 봐! 💃'), tr('1번 키를 누르면 손을 흔들 수 있어. 👋')] },
];
export const NPC_REACH = 3.4;

/** The villager close enough to talk to, if any. */
export function npcInReach(x: number, z: number): Npc | null {
  let best: Npc | null = null;
  let bestD = NPC_REACH;
  for (const n of NPCS) {
    const d = Math.hypot(n.x - x, n.z - z);
    if (d < bestD) {
      best = n;
      bestD = d;
    }
  }
  return best;
}

/** Every box the walker and the scooter bump into, on both islands. */
export function worldColliders(island: Island, village: Village, withNpcs = true): Box[] {
  const trunks = island.trees.map((t) => ({ x: t.x, z: t.z, hx: 0.3 * t.scale, hz: 0.3 * t.scale }));
  const people = withNpcs ? NPCS.map((n) => ({ x: n.x, z: n.z, hx: 0.55, hz: 0.55 })) : [];
  return [...island.buildings, ...LANDMARKS, DEPOT, ...trunks, ...village.colliders, ...people];
}

/**
 * Waypoints from (x, z) to a target: along the footpaths on the city island, over the stone bridge
 * when the two are on different islands. The yellow route line and auto-walking follow them.
 */
export function routeAcross(x: number, z: number, tx: number, tz: number): [number, number][] {
  const here = insideHanok(x, z) > 0 || z > BRIDGE.z1;
  const there = insideHanok(tx, tz) > 0 || tz > BRIDGE.z1;
  const onBridge = Math.abs(x - BRIDGE.x) < BRIDGE.half && z >= BRIDGE.z0 && z <= BRIDGE.z1;
  if (onBridge) return [[BRIDGE.x, there ? GATE_Z + 8 : BRIDGE.z0 - 8], [tx, tz]];
  if (here && there) return [[tx, tz]];
  if (!here && !there) return walkWay(x, z, tx, tz);
  const [city, gate]: [number, number][] = [[BRIDGE.x, BRIDGE.z0 - 8], [BRIDGE.x, GATE_Z + 8]];
  return here ? [gate, city, ...walkWay(...city, tx, tz)] : [...walkWay(x, z, ...city), gate, [tx, tz]];
}
