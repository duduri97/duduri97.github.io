import { describe, expect, it } from 'vitest';
import { LANDMARKS } from './island';
import {
  BURST, DOOR_LIMIT, FIXES, HEARD, LATEST, MACHINES, NIGHT_ORDERS, ORIGIN, OUTAGE_STOPS, PLANS, RING, SYNCS, TICKS, cutAll, countRows, fits, goDark, hotAt, judgeSync,
  judgeTile, judgeTrace, litAt, machineSpots, newOutage, outageDone, readOutage, replaySince, resumeFrom, shelfState, temperature, splitPiece, tooBig, warmestTick, windowsNear,
} from './outage';

describe('the night without lights', () => {
  it('starts and ends at the control centre and passes every building', () => {
    expect(OUTAGE_STOPS.map((s) => s.key)).toEqual(['twin', 'api', 'map', 'qa', 'sql', 'twin']);
    expect(new Set(OUTAGE_STOPS.map((s) => s.key)).size).toBe(LANDMARKS.length);
    expect(FIXES.map((f) => f.at)).toEqual(OUTAGE_STOPS.slice(0, 5).map((s) => s.key));
  });
  it('turns the lights of a building on when its trouble is fixed, all of them at the end', () => {
    expect(litAt(0)).toEqual([]);
    expect(litAt(2)).toEqual(['twin', 'api']);
    expect(litAt(5)).toHaveLength(5);
    expect(litAt(6)).toHaveLength(5);
  });
  it('moves on only at the building it waits for, and remembers how many goes it took', () => {
    const s = newOutage();
    expect(outageDone(s, 'api', 1)).toBe(s);
    const one = outageDone(s, 'twin', 3);
    expect(one).toEqual({ step: 1, finished: false, goes: [3] });
    let t = one;
    for (const k of ['api', 'map', 'qa', 'sql', 'twin'] as const) t = outageDone(t, k, 1);
    expect(t.finished).toBe(true);
    expect(t.goes).toEqual([3, 1, 1, 1, 1]);
  });
  it('reads back what the browser kept, and starts over from anything odd', () => {
    expect(readOutage({ step: 2, finished: true, goes: [1, 4] })).toEqual({ step: 2, finished: true, goes: [1, 4] });
    for (const v of [null, 3, { step: 9 }, { step: 1.5 }, { step: 2, goes: 'x' }, { step: 2, goes: [1] }, { step: 1, goes: [-1] }]) expect(readOutage(v)).toEqual(newOutage());
    expect(readOutage({ step: 8, finished: true })).toEqual({ step: 0, finished: true, goes: [] });
  });
  it('sends each fix to a repository of the portfolio', () => {
    for (const f of FIXES) expect(f.href).toMatch(/^https:\/\/(duduri97\.github\.io|github\.com\/duduri97)\/(realtime-3d-twin|spatial-openapi-sdk|sql-tuning-lab)/);
    expect(PLANS).toHaveLength(3);
  });
});

describe('winding back the minute', () => {
  it('heats up from one machine outward, and everything is hot at the end', () => {
    expect(hotAt(0)).toEqual([]);
    const t0 = MACHINES[ORIGIN].heat;
    expect(hotAt(t0)).toEqual([ORIGIN]);
    expect(hotAt(t0 - 1)).toEqual([]);
    expect(hotAt(TICKS)).toHaveLength(MACHINES.length);
    for (let t = 1; t <= TICKS; t++) expect(hotAt(t).length).toBeGreaterThanOrEqual(hotAt(t - 1).length);
  });
  it('wants proof: the right machine counts only after winding back far enough', () => {
    expect(judgeTrace(ORIGIN, TICKS)).toBe('unsure');
    expect(judgeTrace(ORIGIN, MACHINES[ORIGIN].heat)).toBe('found');
    expect(judgeTrace(ORIGIN, 0)).toBe('cold');
    const second = MACHINES.map((m, i) => [m.heat, i]).sort((a, b) => a[0] - b[0])[1];
    expect(judgeTrace(second[1], second[0])).toBe('wrong');
  });
  it('leaves room to stop: at least four seconds show only the first machine', () => {
    const alone = Array.from({ length: TICKS + 1 }, (_, t) => t).filter((t) => hotAt(t).length === 1);
    expect(alone.length).toBeGreaterThanOrEqual(4);
    expect(warmestTick(1)).toBe(alone.at(-1));
  });
  it('shows 84 degrees and more exactly on the hot machines, and never cools', () => {
    for (let t = 0; t <= TICKS; t++) {
      const hot = hotAt(t);
      MACHINES.forEach((_, i) => {
        expect(temperature(i, t) >= 84, `${i} at ${t}`).toBe(hot.includes(i));
        if (t) expect(temperature(i, t)).toBeGreaterThanOrEqual(temperature(i, t - 1));
      });
    }
    expect(temperature(ORIGIN, 0)).toBeLessThan(48);
  });
  it('keeps the machines apart on a wide and on a narrow screen', () => {
    for (const tall of [false, true]) {
      const { size, at } = machineSpots(tall);
      at.forEach(([x, y], i) => {
        expect(x).toBeGreaterThan(24);
        expect(x).toBeLessThan(size[0] - 24);
        expect(y).toBeGreaterThan(24);
        expect(y).toBeLessThan(size[1] - 24);
        at.slice(i + 1).forEach(([a, b]) => expect(Math.hypot(a - x, b - y)).toBeGreaterThan(50));
      });
    }
  });
});

describe('the shelf when the oven is out', () => {
  it('knows fresh, a little old and too old, as in the repository (5 minutes and 5 more)', () => {
    expect([0, 5, 5.1, 10, 10.1].map(shelfState)).toEqual(['fresh', 'fresh', 'stale', 'stale', 'gone']);
    expect(NIGHT_ORDERS.map((o) => shelfState(o.age))).toEqual(['fresh', 'stale', 'gone']);
  });
  it('has one good answer for each order, and never a blank tile', () => {
    for (const o of NIGHT_ORDERS) {
      const right = (['shelf', 'blank', 'sorry'] as const).filter((a) => judgeTile(o.age, a) === 'ok');
      expect(right).toEqual([shelfState(o.age) === 'gone' ? 'sorry' : 'shelf']);
    }
  });
});

describe('picking up the news where it stopped', () => {
  it('sends only what came after the number given, and no more than it keeps', () => {
    expect(replaySince(HEARD, LATEST)).toEqual([44, 45, 46, 47]);
    expect(replaySince(LATEST, LATEST)).toEqual([]);
    expect(replaySince(0, 1000)).toHaveLength(RING);
    expect(replaySince(0, 1000)[0]).toBe(1000 - RING + 1);
  });
  it('tells a repeat from a gap', () => {
    expect(resumeFrom(HEARD)).toEqual({ verdict: 'ok', off: 0 });
    expect(resumeFrom(HEARD - 3)).toEqual({ verdict: 'again', off: 3 });
    expect(resumeFrom(LATEST)).toEqual({ verdict: 'missed', off: 4 });
  });
});

describe('the order to switch places off', () => {
  it('stops at five or more that are over a fifth, or at an empty book', () => {
    expect(judgeSync({ active: 40, stop: 2, listed: 38 })).toBe('run');
    expect(judgeSync({ active: 40, stop: 12, listed: 28 })).toBe('mass');
    expect(judgeSync({ active: 40, stop: 40, listed: 0 })).toBe('empty');
    // Both limits have to be passed.
    expect(judgeSync({ active: 10, stop: 4, listed: 6 })).toBe('run');
    expect(judgeSync({ active: 40, stop: 8, listed: 32 })).toBe('run');
    expect(judgeSync({ active: 40, stop: 9, listed: 31 })).toBe('mass');
  });
  it('asks for one to run and two to stop, and shows which places would go dark', () => {
    expect(SYNCS.map(judgeSync)).toEqual(['run', 'mass', 'empty']);
    for (const s of SYNCS) {
      const dark = goDark(s);
      expect(dark).toHaveLength(s.stop);
      expect(new Set(dark).size).toBe(s.stop);
      expect(Math.max(...dark)).toBeLessThan(s.active);
    }
  });
});

describe('the flood of records at the door', () => {
  it('has one busy minute of six thousand in ten minutes', () => {
    expect(countRows(BURST[0], BURST[1])).toBeGreaterThanOrEqual(6000);
    expect(countRows(0, 600)).toBe(countRows(0, 217) + countRows(217, 600));
    expect(tooBig([0, 600])).toBe(true);
    expect(fits([[0, 600]])).toBe(false);
  });
  it('fits after halving only what is too big, and loses nothing', () => {
    const { pieces, cuts } = cutAll();
    expect(fits(pieces)).toBe(true);
    expect(pieces.every(([a, b]) => countRows(a, b) < DOOR_LIMIT)).toBe(true);
    expect(pieces.reduce((n, [a, b]) => n + countRows(a, b), 0)).toBe(countRows(0, 600));
    pieces.forEach(([a], i) => expect(a).toBe(i ? pieces[i - 1][1] : 0));
    expect(cuts).toBeGreaterThanOrEqual(4);
    expect(cuts).toBeLessThanOrEqual(8);
  });
  it('leaves a piece that already fits as it is', () => {
    expect(splitPiece([[0, 300], [300, 600]], 1)).toEqual([[0, 300], [300, 600]]);
    expect(splitPiece([[0, 600]], 0)).toEqual([[0, 300], [300, 600]]);
  });
});

describe('lights in the windows', () => {
  it('gives each building to its nearest project, on the walls, above the ground', () => {
    const b = { x: 40, z: -80, hx: 5, hz: 4, height: 12, base: 3, use: 'office' as never };
    const w = windowsNear([b], 1);
    expect(w.qa.length).toBeGreaterThan(8);
    expect(w.twin).toHaveLength(0);
    for (const q of w.qa) {
      expect(Math.max(Math.abs(q.x - b.x) - b.hx, Math.abs(q.z - b.z) - b.hz)).toBeCloseTo(0.06, 5);
      expect(q.y).toBeGreaterThan(b.base);
      expect(q.y).toBeLessThan(b.base + b.height);
    }
    expect(windowsNear([{ ...b, x: 900, z: 900 }], 1).map).toHaveLength(0);
  });
});
