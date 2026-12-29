/**
 * The scooter delivery race: from beside the plaza to the lookout, always from the same spot on the
 * same scooter. The clock is counted in steps of 0.01 s, so a slow device draws less but does not
 * race slower or faster. The ranking server (../ranking) uses this file too, to check a run.
 */
import { heightAt, landMargin, pondInside } from './island';
import { DELIVERY_DROP } from './missions';
import { SHORE_MARGIN, hitsBox, type BoxIndex } from './player';
import { SCOOTER, createScooter, driveStep, type Scooter } from './vehicle';

/** Steps per second: one step is one hundredth on the clock. */
export const RATE = 100;
/** A place on the way is kept every so many steps (0.2 s). */
export const EVERY = 20;
/** After this many steps the run is over without a time (90 s). */
export const MAX_STEPS = 90 * RATE;
/** x, z and heading at the start, on the path west of the plaza, beside the tile boxes. */
export const RACE_START: [number, number, number] = [-40, 27, Math.atan2(40, -27)];
export const RACE_GOAL: [number, number] = DELIVERY_DROP;
export const GOAL_REACH = 5;
/** Longest gap between two pictures that still counts. A slow device may stop for a second or two. */
export const LONGEST_GAP = 3;

export interface Race {
  scooter: Scooter;
  /** Where the scooter was one step ago, to draw in between. */
  before: Scooter;
  steps: number;
  /** Real seconds not yet turned into a step. */
  rest: number;
  /** Places every 0.2 s and at the end, in centimetres: x, z, x, z… */
  path: number[];
  state: 'run' | 'done' | 'late' | 'lost';
}

const cm = (v: number) => Math.round(v * 100);

export function newRace(): Race {
  const scooter = createScooter(0, ...RACE_START);
  return { scooter, before: scooter, steps: 0, rest: 0, path: [cm(scooter.x), cm(scooter.z)], state: 'run' };
}

export const atGoal = (x: number, z: number, slack = 0) => Math.hypot(x - RACE_GOAL[0], z - RACE_GOAL[1]) < GOAL_REACH + slack;

/** Drives on for `seconds` of real time. Changes and returns `r`. */
export function raceOn(r: Race, input: { throttle: number; steer: number }, seconds: number, index: BoxIndex): Race {
  if (r.state !== 'run') return r;
  if (seconds > LONGEST_GAP) {
    r.state = 'lost';
    return r;
  }
  r.rest += seconds;
  while (r.rest >= 1 / RATE - 1e-9 && r.state === 'run') {
    r.rest = Math.max(0, r.rest - 1 / RATE);
    r.before = r.scooter;
    r.scooter = driveStep(r.scooter, { ...input, brake: false }, 1 / RATE, index);
    r.steps++;
    if (atGoal(r.scooter.x, r.scooter.z)) r.state = 'done';
    else if (r.steps >= MAX_STEPS) r.state = 'late';
    if (r.steps % EVERY === 0 || r.state === 'done') r.path.push(cm(r.scooter.x), cm(r.scooter.z));
  }
  return r;
}

/** The scooter between its last two steps, so it glides on any screen. */
export function shown(r: Race): Scooter {
  if (r.state !== 'run') return r.scooter;
  const k = r.rest * RATE;
  const mix = (a: number, b: number) => a + (b - a) * k;
  const { before: a, scooter: b } = r;
  return { ...b, x: mix(a.x, b.x), y: mix(a.y, b.y), z: mix(a.z, b.z), heading: mix(a.heading, b.heading) };
}

/** 2150 → "21.50" */
export const clockText = (steps: number) => `${Math.floor(steps / RATE)}.${String(steps % RATE).padStart(2, '0')}`;

/* ----------------------------------------------------- checking a run */

export type Fault = 'shape' | 'start' | 'goal' | 'speed' | 'wall' | 'steep';

/** The furthest a scooter can get in `n` steps from standing still, the way driveStep() counts. */
export function reachIn(n: number): number {
  const full = Math.ceil((SCOOTER.max * RATE) / SCOOTER.accel);
  const up = Math.min(n, full);
  return (SCOOTER.accel * up * (up + 1)) / 2 / RATE ** 2 + (Math.max(0, n - full) * SCOOTER.max) / RATE;
}

/** Rounding to centimetres, at both ends. */
const ROUND = 0.03;
/** A line between two places cuts a bend by up to 0.35, so walls are checked with a slimmer scooter. */
const BEND = 0.5;
const PROBE = 0.5;

/**
 * Whether somebody could have driven this path in this time: the right start and goal, never faster
 * than the scooter, never through a wall, water or a cliff. Null when it is fine.
 */
export function faultOf(steps: number, path: readonly number[], index: BoxIndex): Fault | null {
  if (!Number.isInteger(steps) || steps < 1 || steps > MAX_STEPS) return 'shape';
  if (path.length !== (Math.ceil(steps / EVERY) + 1) * 2 || !path.every((v) => Number.isInteger(v) && Math.abs(v) < 1e6)) return 'shape';
  const at = (i: number): [number, number] => [path[i * 2] / 100, path[i * 2 + 1] / 100];
  const last = path.length / 2 - 1;
  if (path[0] !== cm(RACE_START[0]) || path[1] !== cm(RACE_START[1])) return 'start';
  if (!atGoal(...at(last), ROUND)) return 'goal';
  for (let i = 1; i <= last; i++) {
    const [ax, az] = at(i - 1);
    const [bx, bz] = at(i);
    const d = Math.hypot(bx - ax, bz - az);
    if (d > reachIn(Math.min(steps, i * EVERY)) - reachIn((i - 1) * EVERY) + ROUND) return 'speed';
    const parts = Math.max(1, Math.ceil(d / PROBE));
    // Everything the scooter could touch between the two places, looked up once.
    const walls = index.near((ax + bx) / 2, (az + bz) / 2, d / 2 + SCOOTER.radius);
    for (let k = 1; k <= parts; k++) {
      const x = ax + ((bx - ax) * k) / parts;
      const z = az + ((bz - az) * k) / parts;
      if (landMargin(x, z) < SHORE_MARGIN - BEND || pondInside(x, z) > BEND - 0.8) return 'wall';
      if (walls.some((b) => hitsBox(x, z, SCOOTER.radius - BEND, b))) return 'wall';
    }
    // A cliff between two places; short hops are left out because rounding would decide them.
    if (d > 1 && (heightAt(bx, bz) - heightAt(ax, az)) / d > SCOOTER.maxSlope + 0.1) return 'steep';
  }
  return null;
}

/* ----------------------------------------------------------- weeks, links */

/** Weeks begin on Monday at midnight in Korea; named after that Monday, like 2026-12-21. */
export function weekOf(ms: number): string {
  const day = 86400000;
  const korea = Math.floor((ms + 9 * 3600000) / day);
  // Day 0 (1970-01-01) was a Thursday.
  return new Date((korea - ((korea + 3) % 7)) * day).toISOString().slice(0, 10);
}

/** What a dare link asks to beat, or null when it is not one. */
export function dareOf(query: string): number | null {
  const q = new URLSearchParams(query);
  const n = q.get('beat');
  if (q.get('race') !== 'delivery' || !n || !/^\d{3,4}$/.test(n)) return null;
  return Number(n) <= MAX_STEPS ? Number(n) : null;
}
export const dareLink = (steps: number, lang: string) =>
  `https://duduri97.github.io/world/?race=delivery&beat=${steps}${lang === 'en' ? '&lang=en' : ''}`;

/** A nickname as it will be shown, or null: 2 to 10 letters, digits or single spaces, no phone number. */
export function nickname(raw: string): string | null {
  const name = raw.normalize('NFC').trim().replace(/\s+/g, ' ');
  if (!/^[가-힣A-Za-z0-9 ]{2,10}$/.test(name) || name.replace(/\D/g, '').length > 6) return null;
  return name;
}
