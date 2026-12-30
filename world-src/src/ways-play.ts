/**
 * The new ways to play in ways.ts, as plain functions: letting out four ropes evenly, walking toward
 * a voice, and holding a ship into the waves. Nothing here can be lost; it only takes a little longer.
 */
type Point = [number, number];

/* ------------------------------------------------ four ropes */
/** This much rope brings the mat to the floor. */
export const ROPE = 4.5;
/** Hanging further askew than this would tip him out. */
export const TILT = 1.5;
/** A handful of rope is not always the same length. */
const HANDFULS = [0.9, 1.25, 0.7, 1.1, 0.8, 1.2, 1];
export interface Ropes {
  /** How much each of the four has let out. */
  out: number[];
  pulls: number;
  /** Refused in a row: after two the right rope is shown. */
  misses: number;
}
export const newRopes = (): Ropes => ({ out: [0, 0, 0, 0], pulls: 0, misses: 0 });
/** The corner that hangs highest: letting out here is always safe. */
export const highest = (r: Ropes): number => r.out.indexOf(Math.min(...r.out));
export const askew = (r: Ropes): number => Math.max(...r.out) - Math.min(...r.out);
export const isDown = (r: Ropes): boolean => r.out.every((o) => o >= ROPE);
export function letOut(r: Ropes, i: number): { next: Ropes; result: 'more' | 'tilt' | 'end' | 'down' } {
  if (r.out[i] >= ROPE) return { next: r, result: 'end' };
  const long = Math.min(ROPE, r.out[i] + HANDFULS[r.pulls % HANDFULS.length]);
  const others = Math.min(...r.out.filter((_, k) => k !== i));
  if (long - others > TILT) return { next: { ...r, misses: r.misses + 1 }, result: 'tilt' };
  const next = { out: r.out.map((o, k) => (k === i ? long : o)), pulls: r.pulls + 1, misses: 0 };
  return { next, result: isDown(next) ? 'down' : 'more' };
}

/* ------------------------------------------------ by ear */
/** This near the one who calls takes the hand and goes on to the next place. */
export const HEAR = 3.4;
export type Side = 'ahead' | 'left' | 'right' | 'behind';
/** From which side of the picture a voice comes. */
export function sideOf(yaw: number, me: Point, to: Point): Side {
  const [dx, dz] = [to[0] - me[0], to[1] - me[1]];
  const ahead = -dx * Math.sin(yaw) - dz * Math.cos(yaw);
  const right = dx * Math.cos(yaw) - dz * Math.sin(yaw);
  if (Math.abs(right) > Math.abs(ahead)) return right > 0 ? 'right' : 'left';
  return ahead > 0 ? 'ahead' : 'behind';
}
/** How many of the calling places have been reached. */
export function ledStep(n: number, calls: Point[], me: Point): number {
  const at = calls[n];
  return at && Math.hypot(at[0] - me[0], at[1] - me[1]) < HEAR ? n + 1 : n;
}

/* ------------------------------------------------ into the waves */
/** Seconds of holding the bow into the waves until the storm is ridden out. */
export const HOLD = 14;
/** Turned further than this the waves come over the side. */
export const SAFE = 0.45;
const RUDDER = 1.7;
export interface Helm {
  /** Time on the storm's own clock. */
  t: number;
  /** The bow: -1 swung to the left … 0 into the waves … 1 to the right. */
  turn: number;
  held: number;
  /** How often a wave came over the side. */
  soaked: number;
}
export const newHelm = (): Helm => ({ t: 0, turn: 0, held: 0, soaked: 0 });
/** The waves push now to one side, now to the other. */
export const swellPush = (t: number): number => 0.5 * Math.sin(t * 0.9) + 0.3 * Math.sin(t * 0.53 + 1);
export const steady = (h: Helm): boolean => Math.abs(h.turn) < SAFE;
export function helmStep(h: Helm, rudder: number, dt: number): Helm {
  // Once it has begun to swing round, the wind helps it along.
  const speed = swellPush(h.t) + 0.55 * h.turn + RUDDER * Math.max(-1, Math.min(1, rudder));
  const next = { ...h, t: h.t + dt, turn: Math.max(-1, Math.min(1, h.turn + speed * dt)) };
  if (steady(next)) next.held = h.held + dt;
  else if (steady(h)) next.soaked = h.soaked + 1;
  return next;
}
export const rodeOut = (h: Helm): boolean => h.held >= HOLD && steady(h);
