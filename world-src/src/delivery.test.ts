import { describe, expect, it } from 'vitest';
import {
  BIG_LIGHT, BIG_PEOPLE, BIG_SLOW, CALLS, DAY_LIMIT, DAY_ORDERS, DEPOTS, DEPOT_BAYS, FLEET, MORE_SCOOTERS, ORDER_STEP, RIDERS, ROUND, SCOOTERS, bikesHome, carryNewest,
  morning, newDay, readDelivery, retryWait, riderAt, sendOrders, takeOrders, type Note,
} from './delivery';
import { DEPOT, LANDMARKS, buildIsland, pathDistance } from './island';
import { BoxIndex, blocked } from './player';
import { buildVillage, worldColliders } from './village';

const island = buildIsland();
const solid = new BoxIndex(worldColliders(island, buildVillage()));

describe('scooters that never come back', () => {
  it('fails from order 33 on, as measured: 32 answers, then 8 failures', () => {
    let g = { free: FLEET, served: 0, failed: 0 };
    for (let i = 0; i < FLEET / ROUND; i++) g = sendOrders(g, ROUND, false);
    expect(g).toEqual({ free: 0, served: 32, failed: 0 });
    expect(sendOrders(g, CALLS - FLEET, false)).toEqual({ free: 0, served: 32, failed: 8 });
  });
  it('serves all 40 when each scooter is handed back; a bigger garage only fails later', () => {
    expect(sendOrders({ free: FLEET, served: 0, failed: 0 }, CALLS, true)).toEqual({ free: FLEET, served: CALLS, failed: 0 });
    expect(sendOrders({ free: FLEET * 2, served: 0, failed: 0 }, FLEET * 2 + 1, false).failed).toBe(1);
  });
});

describe('big loads in front of everybody', () => {
  it('fills every scooter with big maps, and the line grows', () => {
    const last = morning(SCOOTERS, BIG_SLOW).at(-1)!;
    expect(last).toMatchObject({ big: SCOOTERS, small: 0, bigDone: 0 });
    expect(last.waiting).toBeGreaterThan(15);
  });
  it('has no line with more scooters, but the big maps are as slow as before', () => {
    const day = morning(MORE_SCOOTERS, BIG_SLOW);
    expect(Math.max(...day.map((f) => f.waiting))).toBe(0);
    expect(day.at(-1)).toMatchObject({ big: BIG_PEOPLE, bigDone: 0 });
  });
  it('has no line with the same ten scooters once the load is light', () => {
    const day = morning(SCOOTERS, BIG_LIGHT);
    expect(Math.max(...day.map((f) => f.waiting))).toBe(0);
    expect(day.at(-1)!.bigDone).toBeGreaterThan(15);
  });
});

describe('two depots, one promise', () => {
  it('lets through twice the limit when each depot has its own ledger', () => {
    let day = newDay(DEPOTS);
    for (let i = 0; i < DAY_ORDERS / ORDER_STEP; i++) day = takeOrders(day, ORDER_STEP);
    expect(day).toEqual({ ledgers: [DAY_LIMIT, DAY_LIMIT], asked: DAY_ORDERS, refused: 0 });
    expect(takeOrders(day, 2).refused).toBe(2);
  });
  it('keeps the promise with one ledger for both', () => {
    expect(takeOrders(newDay(1), DAY_ORDERS)).toEqual({ ledgers: [DAY_LIMIT], asked: DAY_ORDERS, refused: DAY_ORDERS - DAY_LIMIT });
  });
});

describe('nobody opens the door', () => {
  const notes: Note[] = [{ edition: 2, state: 'waiting', tries: 1 }, { edition: 3, state: 'waiting', tries: 1 }];
  it('keeps both notes and tries only the newest while the door is shut', () => {
    expect(carryNewest(notes, false)).toEqual([notes[0], { edition: 3, state: 'waiting', tries: 2 }]);
  });
  it('hands over the newest and skips the older, once', () => {
    const done = carryNewest(notes, true);
    expect(done.map((n) => n.state)).toEqual(['skipped', 'sent']);
    expect(carryNewest(done, true)).toEqual(done);
  });
  it('waits 5 seconds longer after each failure, at most 5 minutes', () => {
    expect([1, 2, 3, 60, 500].map(retryWait)).toEqual([5, 10, 15, 300, 300]);
  });
});

describe('the garage on the island', () => {
  it('can be walked to, and nothing stands in front of it', () => {
    expect(blocked(...DEPOT.door, solid)).toBe(false);
    for (let z = 0; z > DEPOT.door[1]; z -= 1) if (z < -6) expect(blocked(0, z, solid), `z ${z}`).toBe(false);
    expect(blocked(DEPOT.x, DEPOT.z, solid)).toBe(true);
    expect(pathDistance(DEPOT.x, DEPOT.z)).toBeGreaterThan(DEPOT.hz + 4);
    expect(DEPOT_BAYS).toHaveLength(SCOOTERS);
    for (const [x] of DEPOT_BAYS) expect(Math.abs(x - DEPOT.x)).toBeLessThan(DEPOT.hx - 0.5);
  });
  it('sends riders to four buildings and back without a jump, clear of trees and walls', () => {
    expect(RIDERS).toHaveLength(4);
    RIDERS.forEach((_, i) => {
      let near = Infinity;
      let before = riderAt(i, 0);
      // The two for the shore need over a minute for one way.
      for (let t = 0; t < 90; t += 0.05) {
        const r = riderAt(i, t);
        const jump = Math.hypot(r.x - before.x, r.z - before.z);
        // At the far ends it turns round and changes lanes.
        expect(jump, `rider ${i} at ${t}`).toBeLessThan(2.2);
        expect(blocked(r.x, r.z, solid, 0.4), `rider ${i} at ${r.x},${r.z}`).toBe(false);
        near = Math.min(near, ...LANDMARKS.map((l) => Math.hypot(l.door[0] - r.x, l.door[1] - r.z)));
        before = r;
      }
      expect(near).toBeLessThan(6);
    });
  });
  it('keeps nearly empty bays until the first trouble is solved', () => {
    expect([bikesHome(0, false), bikesHome(1, false), bikesHome(2, true), bikesHome(2, false)]).toEqual([1, 10, 6, 10]);
  });
  it('reads back what the browser kept, and starts over from anything odd', () => {
    expect([0, 1, 2, 4].map(readDelivery)).toEqual([0, 1, 2, 4]);
    for (const v of [null, 5, -1, 1.5, '2', {}]) expect(readDelivery(v)).toBe(0);
  });
});
