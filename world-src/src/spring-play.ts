/**
 * The new ways to play in the three spring stories, as plain functions: walking beside a light
 * that has its own pace, hauling in a net that must not tear, and gleaning behind the reapers.
 * Nothing here can be lost; whoever is too fast, too strong or too near is only waited for.
 */
type Point = [number, number];

/* ------------------------------------------------ along a line of points */
export function lengthOf(road: Point[]): number {
  return road.slice(1).reduce((n, [x, z], i) => n + Math.hypot(x - road[i][0], z - road[i][1]), 0);
}
/** The place so many units along the road, and the way it goes there. */
export function pointAt(road: Point[], s: number): { at: Point; dir: Point } {
  let left = Math.max(0, s);
  for (let i = 1; ; i++) {
    const [ax, az] = road[i - 1];
    const [bx, bz] = road[i];
    const len = Math.hypot(bx - ax, bz - az);
    const dir: Point = [(bx - ax) / len, (bz - az) / len];
    if (left <= len || i === road.length - 1) {
      const k = Math.min(left, len);
      return { at: [ax + dir[0] * k, az + dir[1] * k], dir };
    }
    left -= len;
  }
}

/* ------------------------------------------------ side by side */
/** Further than this from the light is not beside it any more. */
export const APART = 6;
/** It never goes further ahead than this: it stops and waits. */
const WAITS_AT = 13;
/** Things told on the way, and the seconds side by side each of them takes. */
export const TALKS = 4;
const TALK_TIME = 4.5;
/** Halfway over the bridge the light stops to look at the sea. */
const REST = { at: 88, seconds: 2.6 } as const;

export interface Walk {
  /** How far along the road the light is. */
  s: number;
  /** Seconds spent beside it. */
  beside: number;
  told: number;
  rested: number;
  near: boolean;
  /** How far the walker is ahead of the light (behind: negative), along the road. */
  gap: number;
}
export const newWalk = (): Walk => ({ s: 0, beside: 0, told: 0, rested: 0, near: true, gap: 0 });

/** Units a second: brisk in the village, slow uphill, resting once, brisk again. */
export function pace(s: number, rested: number): number {
  if (s >= REST.at && rested < REST.seconds) return 0.001 + (rested > 0 ? 0 : 4);
  if (s < 24) return 7.6;
  if (s < REST.at) return 5.4;
  if (s < 142) return 8.6;
  return 6.4;
}

export function walkStep(w: Walk, road: Point[], me: Point, dt: number): Walk {
  const { at, dir } = pointAt(road, w.s);
  const dx = me[0] - at[0];
  const dz = me[1] - at[1];
  const far = Math.hypot(dx, dz);
  const gap = dx * dir[0] + dz * dir[1];
  const near = far < APART;
  const resting = w.s >= REST.at && w.rested < REST.seconds;
  // Someone ahead is caught up with; for someone behind the light slows down and then waits.
  const speed = near || gap > 0 ? pace(w.s, w.rested) : far < WAITS_AT ? 2.5 : 0;
  const beside = near ? w.beside + dt : w.beside;
  return {
    s: Math.min(lengthOf(road), w.s + (resting ? 0 : speed * dt)),
    beside,
    told: Math.min(TALKS, Math.max(w.told, Math.floor(beside / TALK_TIME))),
    rested: resting && (near || gap > 0) ? w.rested + dt : w.rested,
    near,
    gap,
  };
}
/** At the end of the road, side by side, with everything told. */
export const arrived = (w: Walk, road: Point[]) => w.near && w.told >= TALKS && w.s >= lengthOf(road) - 0.01;

/* ------------------------------------------------ a full net */
export const HEAVES = 7;
const PULL = 0.4;
const EASE = 0.36;
/** Above this one more pull would tear it. */
export const TIGHT = 0.55;
export interface Net {
  /** 0 slack … 1 about to tear. */
  tight: number;
}
export const newNet = (): Net => ({ tight: 0 });
export const tooTight = (n: Net) => n.tight > TIGHT;
export const restNet = (n: Net, dt: number): Net => ({ tight: Math.max(0, n.tight - EASE * dt) });
/** One pull. On a net already tight it only strains more, and nothing comes in. */
export function heave(n: Net): { next: Net; result: 'heave' | 'slip' } {
  return { next: { tight: Math.min(1, n.tight + PULL) }, result: tooTight(n) ? 'slip' : 'heave' };
}

/* ------------------------------------------------ behind the reapers */
/** Nearer than this they stop and turn around; further away than TIRED they stop and wait. */
export const TOO_NEAR = 3.5;
export const TIRED = 22;
const REAP_SPEED = 3.4;
const EVERY = 6;
/** The reapers have come this far along the first row when she asks. */
export const REAPED = 13;
/** From here on somebody lets whole handfuls fall. */
export const PLENTY_FROM = 48;
export const FULL_BASKET = 20;
export const EARS_KEPT = 24;
const PICK = 1.7;
export interface Ear {
  id: number;
  at: Point;
  n: number;
}
export interface Glean {
  /** How far the reapers have come, counting on when they start over. */
  s: number;
  dropped: number;
  laid: Ear[];
  basket: number;
  gap: number;
}
export const newGlean = (): Glean => ({ s: REAPED, dropped: 0, laid: [], basket: 0, gap: TIRED });
const around = (field: Point[], s: number) => pointAt(field, s % lengthOf(field));

export function gleanStep(g: Glean, field: Point[], me: Point, dt: number): { next: Glean; got: number } {
  const [x, z] = around(field, g.s).at;
  const gap = Math.hypot(me[0] - x, me[1] - z);
  // Too near she is only in their way: they work on, so standing still is enough to put it right.
  const s = gap > TIRED ? g.s : g.s + REAP_SPEED * dt;
  let { dropped } = g;
  let laid = g.laid;
  while ((dropped + 1) * EVERY <= s) {
    dropped += 1;
    const { at, dir } = around(field, dropped * EVERY);
    // A little to either side in turn, so they do not lie in one line.
    const side = dropped % 2 ? 0.9 : -0.9;
    laid = [...laid, { id: dropped, at: [at[0] - dir[1] * side, at[1] + dir[0] * side] as Point, n: dropped * EVERY > PLENTY_FROM ? 3 : 1 }].slice(-EARS_KEPT);
  }
  const picked = gap < TOO_NEAR ? [] : laid.filter((e) => Math.hypot(e.at[0] - me[0], e.at[1] - me[1]) < PICK);
  const got = picked.reduce((n, e) => n + e.n, 0);
  return { next: { s, dropped, laid: got ? laid.filter((e) => !picked.includes(e)) : laid, basket: g.basket + got, gap }, got };
}
/** The nearest ear the walker can fetch without coming too near the reapers. */
export function nextEar(g: Glean, field: Point[], me: Point): Point | null {
  const [x, z] = around(field, g.s).at;
  let best: Point | null = null;
  let bestD = Infinity;
  for (const { at } of g.laid) {
    if (Math.hypot(at[0] - x, at[1] - z) < TOO_NEAR + 0.6) continue;
    const d = Math.hypot(at[0] - me[0], at[1] - me[1]);
    if (d < bestD) {
      bestD = d;
      best = at;
    }
  }
  return best;
}
