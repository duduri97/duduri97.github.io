import { describe, expect, it } from 'vitest';
import { BRIDGE, HANOK, LANDMARKS, POND, SPAWN, buildIsland, heightAt, insideHanok, landMargin, regionAt } from './island';
import { BoxIndex, blocked, createPlayer, step, steerTo, wet } from './player';
import { GATE_Z, NPCS, buildVillage, npcInReach, routeAcross, worldColliders } from './village';
import { SCOOTER, SCOOTER_SPOTS, createScooter, dismountSpot, driveStep, nearestScooter } from './vehicle';
import {
  COIN_COUNT, DELIVERY_DROP, ERROR_SPOTS, MISSIONS, coinsInReach, daylight, DAY_LENGTH, markerAt, nextDusk, nextTarget,
  placeCoins, startMission, starsFor, updateMission,
} from './missions';

const island = buildIsland();
const village = buildVillage();
const index = new BoxIndex(worldColliders(island, village));
const free = (x: number, z: number) => !blocked(x, z, index);

/** Walks a list of waypoints with the auto-walk steering; returns the final state. */
function walk(from: [number, number], waypoints: [number, number][], seconds = 90) {
  let p = createPlayer(...from);
  const route = [...waypoints];
  let target = route.shift() ?? null;
  for (let i = 0; i < 60 * seconds && target; i++) {
    const v = steerTo(p, target, true);
    if (!v) {
      target = route.shift() ?? null;
      continue;
    }
    p = step(p, v[0], v[1], false, 1 / 60, index);
  }
  return { p, finished: target === null };
}

describe('hanok island and bridge', () => {
  it('puts a second island south of the city with sea in between', () => {
    expect(insideHanok(HANOK.x, HANOK.z)).toBeGreaterThan(100);
    expect(heightAt(HANOK.x, HANOK.z)).toBeGreaterThan(0.5);
    expect(heightAt(60, 470)).toBeLessThan(0);
    expect(heightAt(600, 0)).toBeLessThan(0);
    expect(landMargin(60, 470)).toBeLessThan(0);
  });

  it('carries the walker across the bridge deck above the sea', () => {
    for (let z = BRIDGE.z0; z <= BRIDGE.z1; z += 4) {
      expect(heightAt(BRIDGE.x, z)).toBeGreaterThan(0);
      expect(wet(BRIDGE.x, z)).toBe(false);
    }
    // Off the edge of the deck is water.
    expect(wet(BRIDGE.x + BRIDGE.half + 1, (BRIDGE.z0 + BRIDGE.z1) / 2)).toBe(true);
  });

  it('keeps the pond wet and names the regions', () => {
    expect(wet(POND.x, POND.z)).toBe(true);
    expect(regionAt(0, 0)).toBe('프로젝트 캠퍼스');
    expect(regionAt(0, 465)).toBe('돌다리');
    expect(regionAt(HANOK.x, HANOK.z)).toBe('한옥 마을');
    expect(regionAt(60, 470)).toBe('바다');
  });

  it('walks from the plaza over the bridge, through the gate into the village', () => {
    const { p, finished } = walk(SPAWN, routeAcross(...SPAWN, 0, 600));
    expect(finished).toBe(true);
    expect(regionAt(p.x, p.z)).toBe('한옥 마을');
    expect(p.z).toBeGreaterThan(GATE_Z);
  });
});

describe('village layout', () => {
  it('places every house on the island without overlaps', () => {
    expect(village.houses.length).toBeGreaterThanOrEqual(20);
    for (const h of village.houses) {
      expect(insideHanok(h.x, h.z)).toBeGreaterThan(10);
      for (const o of village.houses) {
        if (o === h) continue;
        const apart = Math.abs(o.x - h.x) >= o.hx + h.hx || Math.abs(o.z - h.z) >= o.hz + h.hz;
        expect(apart).toBe(true);
      }
    }
  });

  it('keeps the lanes, the gate and every lantern reachable', () => {
    for (const lane of village.lanes.slice(0, 3)) {
      for (let t = 0.05; t <= 0.95; t += 0.05) {
        const x = lane.a[0] + (lane.b[0] - lane.a[0]) * t;
        const z = lane.a[1] + (lane.b[1] - lane.a[1]) * t;
        if (insideHanok(x, z) > 3) expect(free(x, z), `lane at ${x.toFixed(0)},${z.toFixed(0)}`).toBe(true);
      }
    }
    expect(free(0, GATE_Z)).toBe(true);
    expect(free(20, GATE_Z)).toBe(false);
    for (const l of village.lanterns) {
      const around = [[2, 0], [-2, 0], [0, 2], [0, -2]].some(([dx, dz]) => free(l.x + dx, l.z + dz));
      expect(around, `lantern ${l.x},${l.z}`).toBe(true);
    }
  });

  it('has pines and cherry trees but none in the pond or on the lanes', () => {
    expect(village.pines.length).toBeGreaterThan(80);
    expect(village.cherries.length).toBeGreaterThan(5);
    for (const t of [...village.pines, ...village.cherries]) expect(wet(t.x, t.z)).toBe(false);
  });
});

describe('scooter', () => {
  const road: [number, number] = [0, 120];

  it('speeds up to about three times walking pace and coasts to a stop', () => {
    let s = createScooter(1, ...road, 0);
    for (let i = 0; i < 60 * 2.5; i++) s = driveStep(s, { throttle: 1, steer: 0, brake: false }, 1 / 60, index);
    expect(s.speed).toBeCloseTo(SCOOTER.max, 0);
    expect(s.z).toBeGreaterThan(road[1] + 30);
    for (let i = 0; i < 60 * 3; i++) s = driveStep(s, { throttle: 0, steer: 0, brake: true }, 1 / 60, index);
    expect(s.speed).toBe(0);
  });

  it('turns only while rolling and reverses slowly', () => {
    let s = createScooter(1, ...road, 0);
    s = driveStep(s, { throttle: 0, steer: 1, brake: false }, 1 / 60, index);
    expect(s.heading).toBe(0);
    for (let i = 0; i < 60; i++) s = driveStep(s, { throttle: 1, steer: 1, brake: false }, 1 / 60, index);
    expect(s.heading).toBeLessThan(-0.3);
    let r = createScooter(2, ...road, 0);
    for (let i = 0; i < 60 * 3; i++) r = driveStep(r, { throttle: -1, steer: 0, brake: false }, 1 / 60, index);
    expect(r.speed).toBeCloseTo(-SCOOTER.reverse, 0);
  });

  it('bumps into buildings and never drives into the sea', () => {
    const b = island.buildings.find((x) => !blocked(x.x, x.z - x.hz - 4, index) && !blocked(x.x, x.z - x.hz - 12, index))!;
    let s = createScooter(1, b.x, b.z - b.hz - 12, 0);
    let bumped = false;
    for (let i = 0; i < 60 * 3; i++) {
      s = driveStep(s, { throttle: 1, steer: 0, brake: false }, 1 / 60, index);
      bumped ||= s.bumped;
    }
    expect(bumped).toBe(true);
    expect(s.z).toBeLessThan(b.z - b.hz);
    // Head off the bridge sideways: the deck edge stops it.
    let w = createScooter(3, BRIDGE.x, 465, Math.PI / 2);
    for (let i = 0; i < 60 * 3; i++) w = driveStep(w, { throttle: 1, steer: 0, brake: false }, 1 / 60, index);
    expect(wet(w.x, w.z)).toBe(false);
  });

  it('crosses the bridge to the village', () => {
    let s = createScooter(1, BRIDGE.x, BRIDGE.z0 - 20, 0);
    for (let i = 0; i < 60 * 8 && s.z < GATE_Z + 10; i++) s = driveStep(s, { throttle: 1, steer: 0, brake: false }, 1 / 60, index);
    expect(s.z).toBeGreaterThan(GATE_Z + 5);
  });

  it('parks the starting scooters on open ground, away from markers and villagers', () => {
    for (const [x, z] of SCOOTER_SPOTS) {
      expect(blocked(x, z, index, SCOOTER.radius), `${x},${z}`).toBe(false);
      for (const m of MISSIONS) expect(Math.hypot(m.start[0] - x, m.start[1] - z)).toBeGreaterThan(4);
      for (const n of NPCS) expect(Math.hypot(n.x - x, n.z - z)).toBeGreaterThan(4);
    }
  });

  it('finds the nearest scooter in reach and a free spot to step off', () => {
    const list = [createScooter(1, 5, 120), createScooter(2, 0, 120)];
    expect(nearestScooter(list, 0.5, 121)?.id).toBe(2);
    expect(nearestScooter(list, 40, 40)).toBeNull();
    const [x, z] = dismountSpot(list[1], index);
    expect(free(x, z)).toBe(true);
  });
});

describe('coins and missions', () => {
  const coins = placeCoins(village, free);

  it('spreads 30 coins on walkable ground across both islands', () => {
    expect(coins.length).toBe(COIN_COUNT);
    for (const c of coins) expect(free(c.x, c.z)).toBe(true);
    expect(coins.some((c) => insideHanok(c.x, c.z) > 0)).toBe(true);
    expect(coins.filter((c) => insideHanok(c.x, c.z) <= 0).length).toBeGreaterThan(10);
  });

  it('picks up only coins in reach that are not taken', () => {
    const c = coins[0];
    expect(coinsInReach(coins, new Set(), c.x, c.z)).toContain(0);
    expect(coinsInReach(coins, new Set([0]), c.x, c.z)).not.toContain(0);
  });

  it('starts missions from their markers, all on walkable ground', () => {
    for (const m of MISSIONS) {
      expect(free(...m.start), m.key).toBe(true);
      expect(markerAt(...m.start)?.key).toBe(m.key);
    }
    for (const s of ERROR_SPOTS) expect(free(...s), `${s}`).toBe(true);
    expect(free(...DELIVERY_DROP)).toBe(true);
  });

  it('delivers the tile box with stars for speed, and fails after the time limit', () => {
    const run = startMission('delivery', 100);
    expect(updateMission(run, village, 0, 0, 110)).toBeNull();
    const done = updateMission(run, village, ...DELIVERY_DROP, 130);
    expect(done).toEqual({ kind: 'success', key: 'delivery', seconds: 30, stars: 3 });
    const late = startMission('delivery', 0);
    expect(updateMission(late, village, 0, 0, 91)?.kind).toBe('fail');
    const def = MISSIONS.find((m) => m.key === 'delivery')!;
    expect(starsFor(def, 50)).toBe(2);
    expect(starsFor(def, 80)).toBe(1);
  });

  it('counts twisted shapes and lanterns one by one and points to the nearest left', () => {
    const run = startMission('errors', 0);
    const first = updateMission(run, village, ...ERROR_SPOTS[0], 5);
    expect(first).toEqual({ kind: 'progress', key: 'errors', done: 1, total: 5 });
    expect(nextTarget(run, village, ...ERROR_SPOTS[0])).not.toEqual(ERROR_SPOTS[0]);
    for (const s of ERROR_SPOTS.slice(1, 4)) updateMission(run, village, ...s, 10);
    expect(updateMission(run, village, ...ERROR_SPOTS[4], 120)?.kind).toBe('success');

    const lights = startMission('lanterns', 0);
    let last = null;
    for (const l of village.lanterns) last = updateMission(lights, village, l.x + 1, l.z, 30);
    expect(last).toMatchObject({ kind: 'success', key: 'lanterns', stars: 3 });
  });

  it('runs a day from noon to night and finds the next dusk', () => {
    expect(daylight(DAY_LENGTH * 0.5).sun).toBe(1);
    expect(daylight(DAY_LENGTH * 0.5).night).toBe(0);
    expect(daylight(0).night).toBe(1);
    expect(daylight(0).sun).toBe(0);
    const dusk = nextDusk(DAY_LENGTH * 0.4);
    expect(dusk).toBeGreaterThan(DAY_LENGTH * 0.4);
    expect(daylight(dusk + DAY_LENGTH * 0.08).night).toBeGreaterThan(0.5);
  });
});

describe('villagers', () => {
  it('stand on dry, open ground, reachable from the side, with something to say', () => {
    const open = new BoxIndex(worldColliders(island, village, false));
    for (const n of NPCS) {
      expect(blocked(n.x, n.z, open), n.id).toBe(false);
      expect(n.lines.length).toBeGreaterThan(1);
      const side = [[2, 0], [-2, 0], [0, 2], [0, -2]].some(([dx, dz]) => free(n.x + dx, n.z + dz));
      expect(side, n.id).toBe(true);
      expect(npcInReach(n.x + 2, n.z)?.id).toBe(n.id);
    }
    expect(npcInReach(300, 300)).toBeNull();
    for (const m of MISSIONS) for (const n of NPCS) expect(Math.hypot(m.start[0] - n.x, m.start[1] - n.z), `${m.key}/${n.id}`).toBeGreaterThan(5);
  });
});

it('keeps every project door reachable after adding the village', () => {
  for (const l of LANDMARKS) expect(free(...l.door)).toBe(true);
});
