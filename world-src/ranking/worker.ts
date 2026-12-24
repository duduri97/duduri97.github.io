/**
 * The ranking of the scooter race, as a Cloudflare Worker with a small SQL database (D1).
 *
 *   POST /start   a signed ticket with the time on it
 *   POST /finish  ticket + time + way driven → the place it would take
 *   POST /name    ticket + nickname → on the boards
 *   POST /forget  removes everything of this browser
 *   GET  /board   this week and all time
 *
 * The browser is not believed: the way is checked with the world's own walls and speeds, and the
 * clock against the ticket. No address of a visitor is written down.
 */
import { buildIsland } from '../src/island';
import { BoxIndex } from '../src/player';
import { MAX_STEPS, RATE, faultOf, weekOf } from '../src/race';
import { drive } from '../src/race-driver';
import { buildVillage, worldColliders } from '../src/village';
import { boardName } from './names';

interface Statement {
  bind(...values: unknown[]): Statement;
  first<T>(): Promise<T | null>;
}
interface Result {
  results: unknown[];
  meta: { changes: number };
}
export interface Env {
  DB: { prepare(sql: string): Statement; batch(list: Statement[]): Promise<Result[]> };
  LIMIT?: { limit(o: { key: string }): Promise<{ success: boolean }> };
  /** The one site that may ask. */
  ORIGIN: string;
  /** Signs the tickets; a secret, never in the repository. */
  TICKET_KEY?: string;
}

const COUNTDOWN = 3000;
/** For the two trips over the network and a slow last picture. Also the most a slowed-down clock can gain. */
const SLACK = 4000;
const DAY = 86400000;
const MAX_BYTES = 10000;
const TOP = 10;
const WEEKS_KEPT = 8;

// The same island as in the browser: it is built from a fixed seed.
const walls = new BoxIndex(worldColliders(buildIsland(), buildVillage()));
// One run is driven and checked while the server starts, so the first visitor does not wait for cold code
// and the check stays inside the short time a free Worker has.
const warm = drive(walls, 3, 60);
for (let i = 0; i < 8; i++) faultOf(warm.steps, warm.path, walls);

const hex = (b: ArrayBuffer | Uint8Array) => [...new Uint8Array(b)].map((v) => v.toString(16).padStart(2, '0')).join('');
const utf8 = (s: string) => new TextEncoder().encode(s);
const sha = async (s: string) => hex(await crypto.subtle.digest('SHA-256', utf8(s)));
const signer = (secret: string) => crypto.subtle.importKey('raw', utf8(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);

export async function makeTicket(secret: string, now: number): Promise<string> {
  const body = `${hex(crypto.getRandomValues(new Uint8Array(16)))}.${now}`;
  return `${body}.${hex(await crypto.subtle.sign('HMAC', await signer(secret), utf8(body)))}`;
}
async function readTicket(secret: string, ticket: unknown): Promise<{ id: string; at: number } | null> {
  const m = typeof ticket === 'string' ? /^([0-9a-f]{32})\.(\d{13})\.([0-9a-f]{64})$/.exec(ticket) : null;
  if (!m) return null;
  const sig = Uint8Array.from(m[3].match(/../g)!, (h) => parseInt(h, 16));
  const ok = await crypto.subtle.verify('HMAC', await signer(secret), sig, utf8(`${m[1]}.${m[2]}`));
  return ok ? { id: m[1], at: Number(m[2]) } : null;
}

async function readBody(request: Request): Promise<Record<string, unknown> | null> {
  if (Number(request.headers.get('content-length')) > MAX_BYTES || !request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let text = '';
  for (let size = 0; ; ) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
  try {
    const data: unknown = JSON.parse(text + decoder.decode());
    return data && typeof data === 'object' && !Array.isArray(data) ? (data as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

type Place = { rank: number; total: number };
/** The place a time takes on a board, and how many are on it. Asked together with other work: every trip to the database costs time. */
const placeOf = (env: Env, board: string, steps: number) =>
  env.DB.prepare("SELECT COUNT(*) AS total, COALESCE(SUM(steps < ?), 0) + 1 AS rank FROM entry WHERE board = ? AND kind = 'guest'").bind(steps, board);
/** The same for the best run of a player, which may be an earlier one. */
const placeOfPlayer = (env: Env, board: string, player: string) =>
  env.DB.prepare(
    "SELECT COUNT(*) AS total, COALESCE(SUM(steps < (SELECT steps FROM entry WHERE board = ?1 AND player = ?2)), 0) + 1 AS rank FROM entry WHERE board = ?1 AND kind = 'guest'",
  ).bind(board, player);
const rows = <T>(r: Result) => r.results as T[];

type Reply = (status: number, body?: unknown) => Response;

async function finish(env: Env, secret: string, d: Record<string, unknown>, now: number, reply: Reply): Promise<Response> {
  const ticket = await readTicket(secret, d.ticket);
  if (!ticket) return reply(403, { error: 'ticket' });
  const { steps, path } = d;
  if (typeof steps !== 'number' || !Array.isArray(path)) return reply(400, { error: 'shape' });
  const fault = faultOf(steps, path as number[], walls);
  if (fault) return reply(422, { error: fault });
  // The run cannot be shorter than the time that really passed, nor much longer.
  const passed = now - ticket.at - COUNTDOWN - (steps * 1000) / RATE;
  if (passed < -100 || passed > SLACK) return reply(422, { error: 'clock' });
  const week = weekOf(now);
  const [, , saved] = await env.DB.batch([
    env.DB.prepare('DELETE FROM run WHERE at < ?').bind(now - DAY),
    env.DB.prepare('DELETE FROM entry WHERE board < ?').bind(weekOf(now - WEEKS_KEPT * 7 * DAY)),
    env.DB.prepare('INSERT INTO run (id, steps, path, device, week, at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (id) DO NOTHING')
      .bind(ticket.id, steps, JSON.stringify(path), d.device === 'phone' ? 'phone' : 'pc', week, now),
  ]);
  if (!saved.meta.changes) return reply(409, { error: 'used' });
  const day = new Date(now + 9 * 3600000).toISOString().slice(0, 10);
  const [again, dared] = [Number(d.again === true), Number(d.dared === true)];
  const [, inWeek, inAll] = await env.DB.batch([
    env.DB.prepare(
      'INSERT INTO tally (day, runs, again, dared) VALUES (?, 1, ?, ?) ON CONFLICT (day) DO UPDATE SET runs = runs + 1, again = again + excluded.again, dared = dared + excluded.dared',
    ).bind(day, again, dared),
    placeOf(env, week, steps),
    placeOf(env, 'all', steps),
  ]);
  return reply(200, { week: rows<Place>(inWeek)[0], all: rows<Place>(inAll)[0] });
}

async function name(env: Env, secret: string, d: Record<string, unknown>, now: number, reply: Reply): Promise<Response> {
  const ticket = await readTicket(secret, d.ticket);
  if (!ticket) return reply(403, { error: 'ticket' });
  const called = boardName(d.name);
  if (!called) return reply(422, { error: 'name' });
  if (typeof d.key !== 'string' || !/^[0-9a-f]{32}$/.test(d.key)) return reply(400, { error: 'shape' });
  const player = await sha(d.key);
  const run = await env.DB.prepare('SELECT week FROM run WHERE id = ? AND at >= ?').bind(ticket.id, now - DAY).first<{ week: string }>();
  if (!run) return reply(404, { error: 'run' });
  // One transaction: a run goes on the boards once, and a line only changes for a faster time.
  const put = (board: string) =>
    env.DB.prepare(
      `INSERT INTO entry (board, player, name, steps, path, device, at, kind)
       SELECT ?1, ?2, ?3, steps, path, device, at, COALESCE((SELECT kind FROM entry WHERE board = 'all' AND player = ?2), 'guest') FROM run WHERE id = ?4 AND named = 0
       ON CONFLICT (board, player) DO UPDATE SET steps = excluded.steps, path = excluded.path, device = excluded.device, at = excluded.at WHERE excluded.steps < entry.steps`,
    ).bind(board, player, called, ticket.id);
  const done = await env.DB.batch([
    put('all'),
    put(run.week),
    env.DB.prepare('UPDATE entry SET name = ? WHERE player = ? AND EXISTS (SELECT 1 FROM run WHERE id = ? AND named = 0)').bind(called, player, ticket.id),
    env.DB.prepare('UPDATE tally SET named = named + 1 WHERE day = ? AND EXISTS (SELECT 1 FROM run WHERE id = ? AND named = 0)')
      .bind(new Date(now + 9 * 3600000).toISOString().slice(0, 10), ticket.id),
    env.DB.prepare("UPDATE run SET named = 1, path = '' WHERE id = ? AND named = 0").bind(ticket.id),
    placeOfPlayer(env, run.week, player),
    placeOfPlayer(env, 'all', player),
  ]);
  if (!done[4].meta.changes) return reply(409, { error: 'used' });
  return reply(200, { name: called, tag: player.slice(0, 8), week: rows<Place>(done[5])[0], all: rows<Place>(done[6])[0] });
}

async function board(env: Env, now: number, reply: Reply): Promise<Response> {
  const week = weekOf(now);
  const top = (b: string) =>
    env.DB.prepare("SELECT name, steps, device, substr(player, 1, 8) AS tag FROM entry WHERE board = ? AND kind = 'guest' ORDER BY steps, at LIMIT ?").bind(b, TOP);
  const [w, all, maker] = await env.DB.batch([
    top(week),
    top('all'),
    env.DB.prepare("SELECT steps FROM entry WHERE board = 'all' AND kind = 'maker' ORDER BY steps LIMIT 1"),
  ]);
  return reply(200, { from: week, week: w.results, all: all.results, maker: rows<{ steps: number }>(maker)[0]?.steps ?? null });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const route = new URL(request.url).pathname.slice(1);
    if (!['start', 'finish', 'name', 'forget', 'board'].includes(route)) return new Response(null, { status: 404 });
    if (request.headers.get('origin') !== env.ORIGIN) return new Response(null, { status: 403 });
    const reply: Reply = (status, body) =>
      new Response(body === undefined ? null : JSON.stringify(body), {
        status,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': env.ORIGIN, 'Cache-Control': 'no-store', Vary: 'Origin' },
      });
    if (request.method !== (route === 'board' ? 'GET' : 'POST')) return reply(405);
    if (!env.TICKET_KEY) return reply(503, { error: 'setup' });
    // Only counted for a minute, never stored.
    const from = request.headers.get('cf-connecting-ip') ?? 'local';
    if (env.LIMIT && !(await env.LIMIT.limit({ key: from })).success) return reply(429, { error: 'busy' });
    const now = Date.now();
    try {
      if (route === 'board') return await board(env, now, reply);
      if (route === 'start') return reply(200, { ticket: await makeTicket(env.TICKET_KEY, now), limit: MAX_STEPS });
      if (!request.headers.get('content-type')?.toLowerCase().startsWith('text/plain')) return reply(415);
      const data = await readBody(request);
      if (!data) return reply(400, { error: 'shape' });
      if (route === 'finish') return await finish(env, env.TICKET_KEY, data, now, reply);
      if (route === 'name') return await name(env, env.TICKET_KEY, data, now, reply);
      if (typeof data.key !== 'string' || !/^[0-9a-f]{32}$/.test(data.key)) return reply(400, { error: 'shape' });
      const [gone] = await env.DB.batch([env.DB.prepare('DELETE FROM entry WHERE player = ?').bind(await sha(data.key))]);
      return reply(200, { removed: gone.meta.changes });
    } catch {
      // The daily limit of the free database, or the database itself: the race goes on without a board.
      return reply(503, { error: 'database' });
    }
  },
};
