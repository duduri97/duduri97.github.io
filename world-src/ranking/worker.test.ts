import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { buildIsland } from '../src/island';
import { BoxIndex } from '../src/player';
import { drive } from '../src/race-driver';
import { buildVillage, worldColliders } from '../src/village';
import { boardName } from './names';
import worker, { makeTicket, type Env } from './worker';

const index = new BoxIndex(worldColliders(buildIsland(), buildVillage()));
const SITE = 'https://duduri97.github.io';
const SECRET = 'only for the tests';
const KEY = (n: number) => n.toString(16).padStart(32, '0');
/** Three real runs, the fastest first. */
const runs = [3, 7, 12, 20, 31].map((s) => drive(index, s, 60)).filter((r) => r.state === 'done').sort((a, b) => a.steps - b.steps).slice(0, 3);

/** The part of D1 the server uses, over a real SQLite with the real schema. */
function database() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'));
  type Value = string | number | null;
  const statement = (sql: string, values: Value[] = []) => ({
    bind: (...v: Value[]) => statement(sql, v),
    first: async () => db.prepare(sql).get(...values) ?? null,
    all: async () => ({ results: db.prepare(sql).all(...values) }),
    run: () => {
      const results = db.prepare(sql).all(...values);
      return { results, meta: { changes: Number(db.prepare('SELECT changes() AS n').get()!.n) } };
    },
  });
  const batch = async (list: ReturnType<typeof statement>[]) => {
    db.exec('BEGIN');
    try {
      const out = list.map((s) => s.run());
      db.exec('COMMIT');
      return out;
    } catch (e) {
      db.exec('ROLLBACK');
      throw e;
    }
  };
  return { db, api: { prepare: (sql: string) => statement(sql), batch } as unknown as Env['DB'] };
}

let db: DatabaseSync;
let env: Env;
beforeEach(() => {
  vi.useFakeTimers({ now: Date.UTC(2026, 11, 23, 3) });
  const d = database();
  db = d.db;
  env = { DB: d.api, ORIGIN: SITE, TICKET_KEY: SECRET };
});
afterEach(() => vi.useRealTimers());

async function ask(route: string, body?: unknown, init: RequestInit = {}) {
  const res = await worker.fetch(
    new Request(`https://ranking.test/${route}`, {
      method: body === undefined ? 'GET' : 'POST',
      headers: { origin: SITE, 'content-type': 'text/plain' },
      ...(body === undefined ? {} : { body: typeof body === 'string' ? body : JSON.stringify(body) }),
      ...init,
    }),
    env,
  );
  const text = await res.text();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return { status: res.status, headers: res.headers, data: (text ? JSON.parse(text) : null) as any };
}
const pass = (ms: number) => vi.setSystemTime(Date.now() + ms);
/** A whole race: ticket, countdown, driving, arrival. */
async function race(run = runs[0], extra: object = {}, late = 200) {
  const { ticket } = (await ask('start', {})).data;
  pass(3000 + run.steps * 10 + late);
  return { ticket: ticket as string, ...(await ask('finish', { ticket, steps: run.steps, path: run.path, device: 'pc', ...extra })) };
}
const publish = async (run: (typeof runs)[0], key: number, name: string) => {
  const { ticket } = await race(run);
  return ask('name', { ticket, name, key: KEY(key) });
};

describe('the ranking server', () => {
  it('takes a run, then a name, and shows both boards', async () => {
    expect(runs.length).toBe(3);
    const done = await race(runs[1]);
    expect([done.status, done.data]).toEqual([200, { week: { rank: 1, total: 0 }, all: { rank: 1, total: 0 } }]);
    expect((await ask('board')).data).toEqual({ from: '2026-12-21', week: [], all: [], maker: null });
    const named = await ask('name', { ticket: done.ticket, name: ' 달리는  고양이', key: KEY(1) });
    expect(named.data).toMatchObject({ name: '달리는 고양이', week: { rank: 1, total: 1 }, all: { rank: 1, total: 1 } });
    await publish(runs[0], 2, 'Rider');
    const { week, all } = (await ask('board')).data;
    expect(week.map((r: { name: string }) => r.name)).toEqual(['Rider', '달리는 고양이']);
    expect(all).toEqual(week);
    expect(week[1]).toEqual({ name: '달리는 고양이', steps: runs[1].steps, device: 'pc', tag: named.data.tag });
    expect((await race(runs[2])).data.week.rank).toBe(3);
  });
  it('keeps one line per person: only a faster time counts, the newest name shows', async () => {
    await publish(runs[1], 1, '첫 이름');
    const slower = await publish(runs[2], 1, '새 이름');
    expect(slower.data.week).toEqual({ rank: 1, total: 1 });
    expect((await ask('board')).data.all).toMatchObject([{ name: '새 이름', steps: runs[1].steps }]);
    await publish(runs[0], 1, '새 이름');
    expect((await ask('board')).data.all).toMatchObject([{ steps: runs[0].steps }]);
  });
  it('starts the week again on Monday and keeps all time', async () => {
    await publish(runs[0], 1, 'Rider');
    pass(5 * 86400000);
    expect((await ask('board')).data).toMatchObject({ from: '2026-12-28', week: [], all: [{ name: 'Rider' }] });
    await publish(runs[2], 1, 'Rider');
    expect((await ask('board')).data).toMatchObject({ week: [{ steps: runs[2].steps }], all: [{ steps: runs[0].steps }] });
    pass(70 * 86400000);
    await race();
    expect(db.prepare('SELECT DISTINCT board FROM entry').all()).toEqual([{ board: 'all' }]);
  });
  it('uses a ticket once, for the run and for the name', async () => {
    const { ticket } = await race();
    expect((await ask('finish', { ticket, steps: runs[0].steps, path: runs[0].path })).data).toEqual({ error: 'used' });
    const both = await Promise.all([1, 2].map((k) => ask('name', { ticket, name: 'Rider', key: KEY(k) })));
    expect(both.map((r) => r.status).sort()).toEqual([200, 409]);
    expect(db.prepare("SELECT COUNT(*) AS n FROM entry WHERE board = 'all'").get()).toEqual({ n: 1 });
  });
  it('refuses forged tickets and unfinished runs', async () => {
    const forged = await makeTicket('another secret', Date.now());
    pass(3000 + runs[0].steps * 10);
    const body = { steps: runs[0].steps, path: runs[0].path };
    expect((await ask('finish', { ...body, ticket: forged })).status).toBe(403);
    expect((await ask('finish', { ...body, ticket: 'x' })).status).toBe(403);
    const { ticket } = (await ask('start', {})).data;
    const [id, at, sig] = ticket.split('.');
    expect((await ask('finish', { ...body, ticket: `${id}.${Number(at) - 60000}.${sig}` })).status).toBe(403);
    expect((await ask('name', { ticket, name: 'Rider', key: KEY(1) })).status).toBe(404);
  });
  it('compares the clock with the ticket', async () => {
    expect((await race(runs[0], {}, 3900)).status).toBe(200);
    // A slowed-down game: the clock in the browser shows less than what passed.
    expect((await race(runs[0], {}, 4100)).data).toEqual({ error: 'clock' });
    expect((await race(runs[0], {}, -500)).data).toEqual({ error: 'clock' });
  });
  it('drives the way itself instead of believing the number', async () => {
    const cheat = [...runs[0].path];
    cheat[60] += 900;
    expect((await race(runs[0], { path: cheat })).data).toEqual({ error: 'speed' });
    expect((await race(runs[0], { steps: 900 })).data).toEqual({ error: 'shape' });
    expect((await race(runs[0], { steps: '900' })).status).toBe(400);
    expect(db.prepare('SELECT COUNT(*) AS n FROM run').get()).toEqual({ n: 0 });
  });
  it('takes no contact details, swear words or names of the owner', async () => {
    const { ticket } = await race();
    for (const name of ['', 'a@b.co', '01012345678', '운영자', 'Admin 1', '씨 발', '씨1발', '<b>x</b>', 7, null]) expect((await ask('name', { ticket, name, key: KEY(1) })).data, String(name)).toEqual({ error: 'name' });
    expect(boardName('봄 바람 7')).toBe('봄 바람 7');
    expect((await ask('name', { ticket, name: 'Rider', key: 'short' })).status).toBe(400);
    expect((await ask('name', { ticket, name: 'Rider', key: KEY(1) })).status).toBe(200);
  });
  it('shows the maker apart and never a hidden name, also in a new week', async () => {
    await publish(runs[0], 1, 'Rider');
    await publish(runs[1], 2, 'Rude');
    db.exec(`UPDATE entry SET kind = 'maker' WHERE steps = ${runs[0].steps}; UPDATE entry SET kind = 'hidden' WHERE name = 'Rude'`);
    expect((await ask('board')).data).toEqual({ from: '2026-12-21', week: [], all: [], maker: runs[0].steps });
    pass(7 * 86400000);
    await publish(runs[2], 2, 'Rude');
    expect((await ask('board')).data.week).toEqual([]);
  });
  it('forgets a browser when asked, and unnamed runs after a day', async () => {
    await publish(runs[0], 1, 'Rider');
    await publish(runs[1], 2, 'Other');
    expect((await ask('forget', { key: KEY(1) })).data).toEqual({ removed: 2 });
    expect((await ask('board')).data.all).toMatchObject([{ name: 'Other' }]);
    pass(86400000 + 1000);
    await race();
    expect(db.prepare('SELECT COUNT(*) AS n FROM run').get()).toEqual({ n: 1 });
  });
  it('counts runs a day without saying who, and stores no key or address', async () => {
    await race(runs[0], { dared: true });
    await race(runs[1], { again: true });
    await publish(runs[2], 5, 'Rider');
    expect(db.prepare('SELECT * FROM tally').all()).toEqual([{ day: '2026-12-23', runs: 3, again: 1, dared: 1, named: 1 }]);
    expect(JSON.stringify(db.prepare('SELECT * FROM entry').all())).not.toContain(KEY(5));
  });
  it('answers only its own site, in the right way', async () => {
    const other = { headers: { origin: 'https://example.com', 'content-type': 'text/plain' } };
    expect((await ask('board', undefined, other)).status).toBe(403);
    expect((await ask('start', {}, other)).status).toBe(403);
    expect((await ask('nothing')).status).toBe(404);
    expect((await ask('start')).status).toBe(405);
    expect((await ask('finish', 'not json')).status).toBe(400);
    expect((await ask('finish', '[]')).status).toBe(400);
    expect((await ask('finish', JSON.stringify({ x: 'y'.repeat(11000) }))).status).toBe(400);
    expect((await ask('board')).headers.get('access-control-allow-origin')).toBe(SITE);
  });
  it('says so when it is busy, not set up, or the database is out', async () => {
    env.LIMIT = { limit: async () => ({ success: false }) };
    expect((await ask('board')).status).toBe(429);
    delete env.LIMIT;
    env.DB = { prepare: () => { throw new Error('limit'); }, batch: () => { throw new Error('limit'); } } as unknown as Env['DB'];
    expect([(await ask('board')).status, (await ask('start', {})).status, (await race()).status]).toEqual([503, 200, 503]);
    delete env.TICKET_KEY;
    expect((await ask('board')).status).toBe(503);
  });
});
