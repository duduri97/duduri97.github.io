/**
 * The new ways to play in the later extra stories, as plain functions: a brick swinging over the
 * tower, words that stop making sense, and years of harvest that fill or empty a storehouse.
 */

/* ------------------------------------------------ the crane at the tower */
import { T, tr } from './lang';
const SWING = 3.6;
/** Metres the hanging brick is off the middle of the tower; a little faster on every floor. */
export function craneSwing(seconds: number, floor: number): number {
  return SWING * Math.sin((Math.PI * 2 * seconds) / (4.4 - 0.2 * floor));
}
/** How far off still counts. Every miss makes the next try easier, so nobody gets stuck. */
export function craneSlack(misses: number, touch = false): number {
  return Math.min(2.6, (touch ? 1.5 : 1.2) + 0.3 * misses);
}

/* ------------------------------------------------ words falling apart */
const BASE = 0xac00;
const VOWELS = 'aeiou';
const CONSONANTS = 'bcdfghjklmnpqrstvwxyz';
/** Another letter of the same kind, so mixed-up English can still be said aloud. */
function swapLatin(c: string, i: number): string {
  const low = c.toLowerCase();
  const set = VOWELS.includes(low) ? VOWELS : CONSONANTS;
  if (!set.includes(low)) return c;
  const to = set[(set.indexOf(low) + (set === VOWELS ? 2 : 7 + (i % 5))) % set.length];
  return c === low ? to : to.toUpperCase();
}
/** The same words with ever more letters swapped: 0 clear … 1 nobody understands. */
export function babble(text: string, amount: number): string {
  if (amount <= 0) return text;
  const chars = [...text].map((c, i) => {
    const code = c.charCodeAt(0) - BASE;
    // Fixed per letter, so a line changes with the tower and does not flicker.
    const luck = ((i * 7 + 3) % 10) / 10;
    if (luck >= amount) return c;
    if (code < 0 || code > 11171) return swapLatin(c, i);
    const first = (Math.floor(code / 588) + 5 + i) % 19;
    const vowel = (Math.floor((code % 588) / 28) + 4 + i * 3) % 21;
    return String.fromCharCode(BASE + first * 588 + vowel * 28 + (code % 28 && amount > 0.6 ? 0 : code % 28));
  });
  return amount >= 0.8 ? chars.join('').split(' ').reverse().join(' ') : chars.join('');
}

/* ------------------------------------------------ seven good years, seven lean ones */
/** Sacks a year. A made-up village with easy sums, not figures from the story. */
export const HARVEST = { good: 10, lean: 3, eaten: 6 } as const;
export const YEARS = 7;
export const MAX_SACKS = 5;
const NEEDED = (HARVEST.eaten - HARVEST.lean) * YEARS;

export type YearsEnd = 'ok' | 'hungry' | 'short' | 'little' | 'out';
export interface YearsRun {
  /** Sacks in the storehouse after each year that passed. */
  stock: number[];
  end: YearsEnd;
  /** What to tell the visitor. */
  say: string;
}

/** Puts `keep` sacks aside every good year. */
export function goodYears(keep: number): YearsRun {
  if (HARVEST.good - keep < HARVEST.eaten)
    return { stock: [keep], end: 'hungry', say: T`한 해에 ${HARVEST.good - keep}자루만 남아 이웃이 배고파요. ${HARVEST.eaten}자루는 먹어야 해요` };
  const stock = Array.from({ length: YEARS }, (_, i) => keep * (i + 1));
  const total = keep * YEARS;
  if (total < NEEDED) return { stock, end: 'short', say: T`${total}자루로는 모자라요. 흉년에는 해마다 ${HARVEST.eaten - HARVEST.lean}자루씩, 일곱 해가 부족해요` };
  return { stock, end: 'ok', say: T`창고에 ${total}자루가 모였어요` };
}

/** Hands out `give` sacks every lean year from a store of `from`. */
export function leanYears(give: number, from: number): YearsRun {
  if (HARVEST.lean + give < HARVEST.eaten)
    return { stock: [from - give], end: 'little', say: T`거둔 ${HARVEST.lean}자루에 ${give}자루를 더해도 모자라요. ${HARVEST.eaten}자루는 있어야 해요` };
  const stock: number[] = [];
  let left = from;
  for (let y = 1; y <= YEARS; y++) {
    if (left < give) return { stock: [...stock, 0], end: 'out', say: T`${y}년째에 창고가 비었어요. 조금씩 아껴서 나눠야 해요` };
    left -= give;
    stock.push(left);
  }
  return { stock, end: 'ok', say: tr('일곱 해를 모두 넘겼어요') };
}

/* ------------------------------------------------------- following the star */
type Point = [number, number];

/** Looking for the stable by the star alone: how near the walker has come, and for how long not nearer. */
export interface Search {
  best: number;
  /** Seconds without getting nearer. */
  stuck: number;
  /** Seconds the light path on the ground still shows. */
  shown: number;
}
export const LOST_AFTER = 20;
export const PATH_SHOWN = 8;
const NEARER = 4;
export const newSearch = (distance: number): Search => ({ best: distance, stuck: 0, shown: 0 });
/** After 20 seconds without getting nearer, starlight shows the way on the ground for a while. */
export function searchStep(s: Search, distance: number, dt: number): Search {
  const shown = Math.max(0, s.shown - dt);
  if (distance < s.best - NEARER) return { best: distance, stuck: 0, shown };
  const stuck = s.stuck + dt;
  return stuck >= LOST_AFTER ? { best: distance, stuck: 0, shown: PATH_SHOWN } : { best: s.best, stuck, shown };
}

/** Which way to turn the view to have the spot in front (camera yaw as in yawToward). */
export function sideOf(yaw: number, me: Point, to: Point): 'ahead' | 'left' | 'right' | 'behind' {
  const want = Math.atan2(me[0] - to[0], me[1] - to[1]) - yaw;
  const d = Math.atan2(Math.sin(want), Math.cos(want));
  if (Math.abs(d) < 0.45) return 'ahead';
  if (Math.abs(d) > 2.5) return 'behind';
  return d > 0 ? 'left' : 'right';
}

/** Up to `n` points along a line of points, `gap` apart, starting `gap` from its beginning. */
export function along(pts: Point[], gap: number, n: number): Point[] {
  const out: Point[] = [];
  let left = gap;
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1];
    const [bx, bz] = pts[i];
    const len = Math.hypot(bx - ax, bz - az);
    let at = left;
    for (; at <= len && out.length < n; at += gap) out.push([ax + ((bx - ax) * at) / len, az + ((bz - az) * at) / len]);
    left = at - len;
  }
  return out;
}

const NORTH_LANE = 605;
/** Between the village gate or the south lane and the stable, by the lanes instead of through the houses. */
export function starRoute([x, z]: Point, to: Point): Point[] {
  const east = 98;
  if (to[0] < 50) return [...(x > east ? [[east, NORTH_LANE] as Point] : []), ...(x > 4 ? [[0, NORTH_LANE] as Point] : []), to];
  if (x > east) return [to];
  const south = z > 640;
  return [...(x < -4 && south ? [[0, 680] as Point] : x < 4 && !south ? [[0, NORTH_LANE] as Point] : []), south ? [100, 680] : [east, NORTH_LANE], to];
}

/* ------------------------------------------------ wind, quake, fire and a small voice */
/** What passes the cave by itself, and for how many seconds. Then it is quiet. */
export const NOISES = [
  { key: 'wind', seconds: 5.5 },
  { key: 'quake', seconds: 4.5 },
  { key: 'fire', seconds: 5.5 },
] as const;
/** Seconds of standing still before the small voice is heard. */
export const HUSH = 5;
export interface Listening {
  /** Index into NOISES; NOISES.length when all have passed. */
  phase: number;
  /** Seconds into the noise. */
  at: number;
  /** Seconds stood still in the quiet. */
  still: number;
}
export const newListening = (): Listening => ({ phase: 0, at: 0, still: 0 });
/** The noises pass whatever the walker does; in the quiet only standing still helps. Steps cover the voice again. */
export function listenStep(l: Listening, moving: boolean, dt: number): Listening {
  if (l.phase < NOISES.length) {
    const at = l.at + dt;
    return at >= NOISES[l.phase].seconds ? { phase: l.phase + 1, at: 0, still: 0 } : { ...l, at };
  }
  return { ...l, still: moving ? Math.max(0, l.still - dt * 2) : Math.min(HUSH, l.still + dt) };
}
export const heard = (l: Listening) => l.phase >= NOISES.length && l.still >= HUSH;

/* ------------------------------------------------ stones for the gaps in the wall */
/** A stone of small blocks in a 3 by 3 frame, seen from the village. */
export type Cells = readonly [string, string, string];
export interface GapStone {
  cells: Cells;
  /** Quarter turns clockwise until it matches the gap. */
  need: number;
}
/** Each looks different after every quarter turn, so exactly one of the four ways fits. */
export const GAP_STONES: GapStone[] = [
  { cells: ['x..', 'x..', 'xxx'], need: 2 },
  { cells: ['xxx', '.x.', '.x.'], need: 1 },
  { cells: ['xx.', 'xx.', 'x..'], need: 3 },
  { cells: ['x..', 'xx.', '.xx'], need: 2 },
];
/** The same stone after quarter turns clockwise. */
export function turnCells(cells: Cells, turns: number): Cells {
  let c = cells;
  for (let k = 0; k < ((turns % 4) + 4) % 4; k++) c = [0, 1, 2].map((r) => [0, 1, 2].map((q) => c[2 - q][r]).join('')) as unknown as Cells;
  return c;
}
export const gapCells = (s: GapStone) => turnCells(s.cells, s.need);
export const stoneFits = (s: GapStone, turns: number) => turnCells(s.cells, turns).join() === gapCells(s).join();
export const WALL_DAYS = 52;
/** Days gone by after so many of the six jobs (four gaps, two doors). */
export const wallDay = (jobs: number) => Math.round((WALL_DAYS * Math.min(6, jobs)) / 6);

/* ------------------------------------------------ songs on four strings */
/** Short tunes made up for this world, one string number per note. */
export const SONGS: readonly (readonly number[])[] = [
  [0, 1, 2],
  [2, 3, 1, 0],
  [0, 2, 3, 2, 1],
];
/** G, A, C and E: any order of them sounds friendly. */
export const STRINGS = [392, 440, 523.25, 659.25] as const;
export interface Playing {
  song: number;
  /** Notes of the song already repeated. */
  at: number;
  /** Wrong strings in this song. */
  misses: number;
}
export const newPlaying = (song = 0): Playing => ({ song, at: 0, misses: 0 });
/** One string plucked. A wrong one starts the tune again; nothing is lost. */
export function pluck(p: Playing, string: number): { next: Playing; result: 'note' | 'wrong' | 'song' } {
  const tune = SONGS[p.song];
  if (tune[p.at] !== string) return { next: { ...p, at: 0, misses: p.misses + 1 }, result: 'wrong' };
  if (p.at + 1 === tune.length) return { next: { song: p.song + 1, at: 0, misses: 0 }, result: 'song' };
  return { next: { ...p, at: p.at + 1 }, result: 'note' };
}
/** After two wrong strings the next one lights up by itself. */
export const helpString = (p: Playing) => (p.misses >= 2 && p.song < SONGS.length ? SONGS[p.song][p.at] : null);
