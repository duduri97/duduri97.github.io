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
