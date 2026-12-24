/**
 * Talks to the ranking server (../ranking) and keeps the visitor's own best in the browser. Without
 * the server the race still runs; only the boards are missing.
 */
import { MAX_STEPS } from './race';

const SERVER = (import.meta.env.VITE_RANKING_URL as string | undefined) || 'https://world-ranking.duduri97-portfolio.workers.dev';

export interface Place {
  rank: number;
  total: number;
}
export interface Row {
  name: string;
  steps: number;
  device: 'pc' | 'phone';
  tag: string;
}
export interface Boards {
  week: Row[];
  all: Row[];
  /** The best run of the person who made the world, shown apart. */
  maker: number | null;
}
export type Placed = { week: Place; all: Place };
type Answer<T> = { ok: true; data: T } | { ok: false; status: number };

async function ask<T>(route: string, body?: object, wait = 6000): Promise<Answer<T>> {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), wait);
  try {
    // Plain text needs no extra question to the server first.
    const res = await fetch(`${SERVER}/${route}`, {
      method: body ? 'POST' : 'GET',
      ...(body ? { body: JSON.stringify(body), headers: { 'Content-Type': 'text/plain' } } : {}),
      credentials: 'omit',
      signal: stop.signal,
    });
    return res.ok ? { ok: true, data: (await res.json()) as T } : { ok: false, status: res.status };
  } catch {
    return { ok: false, status: 0 };
  } finally {
    clearTimeout(timer);
  }
}

export const startRun = async (): Promise<string | null> => {
  const a = await ask<{ ticket: string }>('start', {}, 5000);
  return a.ok ? a.data.ticket : null;
};
export const finishRun = (run: { ticket: string; steps: number; path: number[]; device: 'pc' | 'phone'; again: boolean; dared: boolean }) => ask<Placed>('finish', run);
export const nameRun = (ticket: string, name: string, key: string) => ask<Placed & { name: string; tag: string }>('name', { ticket, name, key });
export const forgetMe = (key: string) => ask<{ removed: number }>('forget', { key });
export const boards = () => ask<Boards>('board');

/* --------------------------------------------- what this browser remembers */

export interface Mine {
  /** Finished runs and the best of them. */
  runs: number;
  best: number | null;
  /** A random number that says "the same browser" to the server; made with the first name. */
  key: string | null;
  name: string;
  /** Marks the visitor's own line on the boards. */
  tag: string | null;
  /** The best run on the board of that week. */
  posted: { week: string; steps: number } | null;
}
const time = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v > 0 && v <= MAX_STEPS;
export function readMine(raw: unknown): Mine {
  const m = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const p = m.posted as { week?: unknown; steps?: unknown } | null | undefined;
  return {
    runs: typeof m.runs === 'number' && m.runs > 0 ? Math.floor(m.runs) : 0,
    best: time(m.best) ? m.best : null,
    key: typeof m.key === 'string' && /^[0-9a-f]{32}$/.test(m.key) ? m.key : null,
    name: typeof m.name === 'string' ? m.name.slice(0, 10) : '',
    tag: typeof m.tag === 'string' && /^[0-9a-f]{8}$/.test(m.tag) ? m.tag : null,
    posted: p && typeof p.week === 'string' && time(p.steps) ? { week: p.week, steps: p.steps } : null,
  };
}
export const newKey = () => [...crypto.getRandomValues(new Uint8Array(16))].map((v) => v.toString(16).padStart(2, '0')).join('');
