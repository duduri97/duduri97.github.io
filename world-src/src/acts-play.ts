/**
 * The ways to play in the three stories after the lake, as plain functions: finding the word that
 * matches a neighbour's, stepping past sleepers only while they snore, and a scale played by running
 * through twelve gates. Nothing here can be lost.
 */
type Point = [number, number];

/* ------------------------------------------------ the right word */
/** Seconds each greeting stays on the walker's lips. */
export const WORD_TIME = 1.25;
/** The neighbours whose words are still tried: the ones not greeted yet, and always one to tell apart. */
export function wordsLeft(count: number, done: ReadonlySet<number>): number[] {
  const open = Array.from({ length: count }, (_, i) => i).filter((i) => !done.has(i));
  if (open.length === 1) open.push(...Array.from({ length: count }, (_, i) => i).filter((i) => done.has(i)).slice(0, 1));
  return open;
}
/** Whose greeting is said right now. */
export function wordAt(t: number, left: readonly number[]): number {
  return left[Math.floor(Math.max(0, t) / WORD_TIME) % left.length];
}
/** The neighbour within reach who has not been greeted yet. */
export function neighbourNear(at: readonly Point[], done: ReadonlySet<number>, me: Point, reach: number): number | null {
  let best: number | null = null;
  let bestD = reach;
  at.forEach(([x, z], i) => {
    const d = Math.hypot(x - me[0], z - me[1]);
    if (!done.has(i) && d < bestD) {
      best = i;
      bestD = d;
    }
  });
  return best;
}

/* ------------------------------------------------ past the sleepers */
/** They snore, then lie still and listen. */
export const SNORE = { loud: 3.4, still: 2.2 } as const;
/** The snoring fades this long before it stops, so nobody is surprised. */
export const FADE = 0.9;
/** Somebody mid-step may still finish it. */
export const GRACE = 0.45;
/** On tiptoe, units a second. */
export const TIPTOE = 4.2;
export interface Sneak {
  /** Seconds since the first snore. */
  t: number;
  /** Seconds walked since it went quiet. */
  steps: number;
  heard: number;
}
export const newSneak = (): Sneak => ({ t: 0, steps: 0, heard: 0 });
/** 1 loud, falling to 0 as it fades; 0 while they listen. */
export function snoring(t: number): number {
  const at = t % (SNORE.loud + SNORE.still);
  return at >= SNORE.loud ? 0 : Math.min(1, (SNORE.loud - at) / FADE);
}
/** `heard` goes up by one when somebody walks on in the quiet; then they snore from the start again. */
export function sneakStep(s: Sneak, moving: boolean, dt: number): Sneak {
  const t = s.t + dt;
  if (snoring(t) > 0) return { ...s, t, steps: 0 };
  const steps = moving ? s.steps + dt : s.steps;
  return steps > GRACE ? { t: 0, steps: 0, heard: s.heard + 1 } : { ...s, t, steps };
}
/** Where the light sets the walker down again: a few steps back, never behind the door of the cell. */
export const stepBack = (x: number, cell: number, by = 3.5): number => Math.min(cell - 1.2, x + by);

/* ------------------------------------------------ twelve gates */
/** Two octaves of a scale without a wrong note, one for each gate in the order they are passed. */
const SCALE = [0, 2, 4, 7, 9];
export const gateNote = (n: number): number => 261.63 * 2 ** ((SCALE[n % SCALE.length] + 12 * Math.floor(n / SCALE.length)) / 12);
/** Twelve stones, twelve colours. */
export const GEMS = ['#ef4444', '#f97316', '#f59e0b', '#facc15', '#a3e635', '#4ade80', '#2dd4bf', '#38bdf8', '#60a5fa', '#818cf8', '#c084fc', '#f472b6'];
/** The nearest gate ahead along the ring, so the line does not send anyone back and forth. */
export function nextGate(gates: readonly Point[], done: ReadonlySet<number>, me: Point): number | null {
  const n = gates.length;
  const open = gates.map((_, i) => i).filter((i) => !done.has(i));
  if (!open.length) return null;
  const away = (i: number) => Math.hypot(gates[i][0] - me[0], gates[i][1] - me[1]);
  const near = open.reduce((a, b) => (away(b) < away(a) ? b : a));
  if (!done.size) return near;
  // Next to one already passed: go on round the ring rather than across it.
  const edge = open.filter((i) => done.has((i + 1) % n) || done.has((i + n - 1) % n));
  return edge.reduce((a, b) => (away(b) < away(a) ? b : a));
}
