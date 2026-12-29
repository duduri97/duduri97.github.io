/**
 * Side missions, coins and the day/night clock. Plain state machines so they are unit-tested
 * without WebGL; main.ts draws them and feeds in the walker position and the time.
 */
import { tr } from './lang';
import { BACK_HILL, BRIDGE, HANOK, LANDMARKS, PLAZA_RADIUS, insideHanok, landMargin } from './island';
import { mulberry32 } from './sampleData';
import type { Spot, Village } from './village';

/* ------------------------------------------------------------------ coins */

export const COIN_COUNT = 30;
export const COIN_REACH = 1.7;

/**
 * Places the coins (엽전) along the walks people actually take: the plaza, the footpaths, the
 * promenade and bridge, the village lanes, the hill tops. `free` says whether a spot is walkable.
 */
export function placeCoins(village: Village, free: (x: number, z: number) => boolean, seed = 20261218): Spot[] {
  const rnd = mulberry32(seed + 101);
  const wanted: [number, number][] = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    wanted.push([Math.cos(a) * (PLAZA_RADIUS - 3), Math.sin(a) * (PLAZA_RADIUS - 3)]);
  }
  // On the paths that leave the plaza, and halfway up the hill.
  for (const [dx, dz] of [[-52, -36], [52, -37], [-52, 38], [52, 39], LANDMARKS.find((l) => l.key === 'map')!.door]) wanted.push([dx * 0.55, dz * 0.55]);
  for (const z of [120, 220, 330]) wanted.push([2.5, z]);
  for (const t of [0.3, 0.55, 0.8]) wanted.push([0, BRIDGE.z0 + (BRIDGE.z1 - BRIDGE.z0) * t]);
  const hill = LANDMARKS.find((l) => l.key === 'map')!;
  wanted.push([hill.door[0] - 6, hill.door[1] + 6]);
  for (const lane of village.lanes) {
    for (const t of [0.2, 0.5, 0.85]) wanted.push([lane.a[0] + (lane.b[0] - lane.a[0]) * t + 1.5, lane.a[1] + (lane.b[1] - lane.a[1]) * t + 1.5]);
  }
  wanted.push([BACK_HILL.x - 6, BACK_HILL.z - 2]);
  wanted.push([village.yard.x - 6, village.yard.z + 6]);

  const coins: Spot[] = [];
  const far = (x: number, z: number) => coins.every((c) => Math.hypot(c.x - x, c.z - z) > 6);
  for (const [x, z] of wanted) {
    if (coins.length >= COIN_COUNT) break;
    // Nudge a little around the wanted spot until it is walkable.
    for (let k = 0; k < 24; k++) {
      const r = k === 0 ? 0 : 1 + k * 0.4;
      const a = rnd() * Math.PI * 2;
      const px = x + Math.cos(a) * r;
      const pz = z + Math.sin(a) * r;
      if (free(px, pz) && far(px, pz)) {
        coins.push({ x: px, z: pz });
        break;
      }
    }
  }
  // Top up with spots on the beaches of either island.
  for (let k = 0; coins.length < COIN_COUNT && k < 4000; k++) {
    const onVillage = k % 3 === 0;
    const a = rnd() * Math.PI * 2;
    const r = onVillage ? 40 + rnd() * 100 : 150 + rnd() * 260;
    const x = (onVillage ? HANOK.x : 0) + Math.cos(a) * r;
    const z = (onVillage ? HANOK.z : 0) + Math.sin(a) * r;
    if (landMargin(x, z) > 6 && free(x, z) && far(x, z)) coins.push({ x, z });
  }
  return coins;
}

/** Indices of coins within reach of the walker that are not taken yet. */
export function coinsInReach(coins: Spot[], taken: Set<number>, x: number, z: number): number[] {
  const out: number[] = [];
  coins.forEach((c, i) => {
    if (!taken.has(i) && Math.hypot(c.x - x, c.z - z) < COIN_REACH) out.push(i);
  });
  return out;
}

/* --------------------------------------------------------------- missions */

export type MissionKey = 'delivery' | 'errors' | 'lanterns';

export interface MissionDef {
  key: MissionKey;
  emoji: string;
  title: string;
  /** Where the glowing start marker stands. */
  start: [number, number];
  brief: string;
  /** Seconds for 3 and 2 stars; slower finishes get 1 star. */
  stars: [number, number];
  /** Seconds before the mission fails, if it can. */
  limit?: number;
}

const qa = LANDMARKS.find((l) => l.key === 'qa')!;
const lookout = LANDMARKS.find((l) => l.key === 'map')!;

/** Where the boxes from the shore are loaded onto scooters: on the path west of the plaza. */
export const DELIVERY_START: [number, number] = [-43, 36];
export const DELIVERY_DROP: [number, number] = lookout.door;
/** Twisted shapes ("꼬인 도형") hidden around both islands. */
export const ERROR_SPOTS: [number, number][] = [
  [-120, 20],
  [140, 110],
  [-56, 384],
  [88, 640],
  [-70, 718],
];

export const MISSIONS: MissionDef[] = [
  {
    key: 'delivery', emoji: '📦', title: tr('타일 배달'),
    start: DELIVERY_START,
    brief: tr('바닷가 공장에서 구운 지도 타일 상자를 광장 옆에서 싣고 언덕 위 전망대까지 배달해요. 스쿠터를 타면 빨라요!'),
    stars: [40, 60], limit: 90,
  },
  {
    key: 'errors', emoji: '🧩', title: tr('꼬인 도형 찾기'),
    start: [qa.door[0] + 9, qa.door[1] + 1],
    brief: tr('섬 곳곳에 숨은 주황색 꼬인 도형 5개를 찾아 고쳐 주세요. 미니맵에 가장 가까운 곳이 보여요.'),
    stars: [150, 260],
  },
  {
    key: 'lanterns', emoji: '🏮', title: tr('청사초롱 켜기'),
    start: [6, 546],
    brief: tr('해가 지면 한옥 마을에 청사초롱 8개를 켜 주세요. 등 가까이 가면 켜져요.'),
    stars: [60, 100],
  },
];

export interface MissionRun {
  key: MissionKey;
  startedAt: number;
  /** Delivery: 0 = carrying the box. Others: indices of targets done. */
  done: Set<number>;
}

export type MissionEvent =
  | { kind: 'progress'; key: MissionKey; done: number; total: number }
  | { kind: 'success'; key: MissionKey; seconds: number; stars: 1 | 2 | 3 }
  | { kind: 'fail'; key: MissionKey; reason: string };

export const MARKER_REACH = 3;
const TARGET_REACH = 2.6;

export function startMission(key: MissionKey, now: number): MissionRun {
  return { key, startedAt: now, done: new Set() };
}

export function missionTargets(key: MissionKey, village: Village): [number, number][] {
  if (key === 'delivery') return [DELIVERY_DROP];
  if (key === 'errors') return ERROR_SPOTS;
  return village.lanterns.map((l) => [l.x, l.z]);
}

export function starsFor(def: MissionDef, seconds: number): 1 | 2 | 3 {
  return seconds <= def.stars[0] ? 3 : seconds <= def.stars[1] ? 2 : 1;
}

/** Advances a running mission; returns what happened this step (if anything). */
export function updateMission(run: MissionRun, village: Village, x: number, z: number, now: number): MissionEvent | null {
  const def = MISSIONS.find((m) => m.key === run.key)!;
  const seconds = now - run.startedAt;
  if (def.limit && seconds > def.limit) return { kind: 'fail', key: run.key, reason: tr('시간이 다 됐어요') };
  const targets = missionTargets(run.key, village);
  let progressed = false;
  targets.forEach(([tx, tz], i) => {
    if (!run.done.has(i) && Math.hypot(tx - x, tz - z) < (run.key === 'delivery' ? 5 : TARGET_REACH)) {
      run.done.add(i);
      progressed = true;
    }
  });
  if (run.done.size >= targets.length) return { kind: 'success', key: run.key, seconds, stars: starsFor(def, seconds) };
  if (progressed) return { kind: 'progress', key: run.key, done: run.done.size, total: targets.length };
  return null;
}

/** The target the walker should head for next: the nearest one not done yet. */
export function nextTarget(run: MissionRun, village: Village, x: number, z: number): [number, number] | null {
  let best: [number, number] | null = null;
  let bestD = Infinity;
  missionTargets(run.key, village).forEach((t, i) => {
    if (run.done.has(i)) return;
    const d = Math.hypot(t[0] - x, t[1] - z);
    if (d < bestD) {
      best = t;
      bestD = d;
    }
  });
  return best;
}

/** Mission whose start marker the walker stands on, if any. */
export function markerAt(x: number, z: number): MissionDef | null {
  return MISSIONS.find((m) => Math.hypot(m.start[0] - x, m.start[1] - z) < MARKER_REACH) ?? null;
}

/* ---------------------------------------------------------- day and night */

/** One full day in seconds of play. */
export const DAY_LENGTH = 360;

export interface Daylight {
  /** 0 at midnight, 0.5 at noon. */
  phase: number;
  /** 0..1 strength of the sun. */
  sun: number;
  /** 0..1, 1 = full night (lanterns and windows glow). */
  night: number;
  /** Sunset / sunrise warmth 0..1. */
  dusk: number;
}

export function daylight(clock: number): Daylight {
  const phase = (((clock / DAY_LENGTH) % 1) + 1) % 1;
  // Sun height: -1 at midnight, 1 at noon.
  const h = -Math.cos(phase * Math.PI * 2);
  const sun = Math.min(1, Math.max(0, (h + 0.15) / 0.75));
  const night = Math.min(1, Math.max(0, (0.1 - h) / 0.35));
  const dusk = Math.max(0, 1 - Math.abs(h - 0.05) / 0.3);
  return { phase, sun, night, dusk };
}

/** Clock value that starts the day at mid-morning. */
export const MORNING = DAY_LENGTH * 0.36;
/** Clock value for early evening, used when the lantern mission begins. */
export function nextDusk(clock: number): number {
  const target = DAY_LENGTH * 0.8;
  const base = Math.floor(clock / DAY_LENGTH) * DAY_LENGTH;
  const at = base + target;
  return at > clock ? at : at + DAY_LENGTH;
}

export function onVillage(x: number, z: number): boolean {
  return insideHanok(x, z) > 0;
}
