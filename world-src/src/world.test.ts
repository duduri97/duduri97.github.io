import { describe, expect, it } from 'vitest';
import { LANDMARKS, SPAWN, buildIsland, heightAt, insideCoast, metresToWorld, nearbyLandmark, routeTo, worldToMetres } from './island';
import { BoxIndex, RUN_SPEED, WALK_SPEED, blocked, createPlayer, inputVelocity, step, steerTo } from './player';

const island = buildIsland();
const trunks = island.trees.map((t) => ({ x: t.x, z: t.z, hx: 0.3 * t.scale, hz: 0.3 * t.scale }));
const index = new BoxIndex([...island.buildings, ...LANDMARKS, ...trunks]);

describe('island', () => {
  it('round-trips metres and world units', () => {
    const [x, z] = metresToWorld(2500, 900);
    const [e, n] = worldToMetres(x, z);
    expect(e).toBeCloseTo(2500, 6);
    expect(n).toBeCloseTo(900, 6);
  });

  it('is the same seeded island every time', () => {
    const again = buildIsland();
    expect(again.buildings.length).toBe(island.buildings.length);
    expect(again.trees.length).toBe(island.trees.length);
    expect(island.buildings.length).toBeGreaterThan(200);
    expect(island.trees.length).toBeGreaterThan(500);
  });

  it('keeps the middle district free for the project campus', () => {
    expect(island.buildings.some((b) => Math.abs(b.x) < 95 && Math.abs(b.z) < 95)).toBe(false);
  });

  it('has land at the centre, a hill in the north-east and sea far out', () => {
    expect(insideCoast(0, 0)).toBeGreaterThan(200);
    const hill = LANDMARKS.find((l) => l.key === 'map')!;
    expect(heightAt(hill.x, hill.z)).toBeGreaterThan(heightAt(0, 0) + 15);
    expect(heightAt(600, 0)).toBeLessThan(0);
  });

  it('never puts trees on roads or in the sea', () => {
    for (const t of island.trees) expect(insideCoast(t.x, t.z)).toBeGreaterThan(0);
    expect(island.trees.every((t) => Math.hypot(t.x, t.z) > 16)).toBe(true);
  });

  it('opens a card only next to a landmark', () => {
    expect(nearbyLandmark(...SPAWN)).toBeNull();
    for (const l of LANDMARKS) expect(nearbyLandmark(...l.door)?.key).toBe(l.key);
  });

  it('places every landmark door on walkable ground', () => {
    for (const l of LANDMARKS) expect(blocked(l.door[0], l.door[1], index)).toBe(false);
    expect(blocked(...SPAWN, index)).toBe(false);
  });
});

describe('walking', () => {
  it('maps keys to camera-relative velocity', () => {
    const [vx, vz] = inputVelocity({ forward: 1, right: 0, run: false, jump: false, yaw: 0 });
    expect(vx).toBeCloseTo(0, 6);
    expect(vz).toBeCloseTo(-WALK_SPEED, 6);
    const [rx, rz] = inputVelocity({ forward: 0, right: 1, run: true, jump: false, yaw: 0 });
    expect(rx).toBeCloseTo(RUN_SPEED, 6);
    expect(rz).toBeCloseTo(0, 6);
    const [dx, dz] = inputVelocity({ forward: 1, right: 1, run: false, jump: false, yaw: 0 });
    expect(Math.hypot(dx, dz)).toBeCloseTo(WALK_SPEED, 6);
  });

  it('moves forward and follows the ground', () => {
    let p = createPlayer(...SPAWN);
    for (let i = 0; i < 30; i++) p = step(p, 0, -WALK_SPEED, false, 1 / 30, index);
    expect(p.z).toBeLessThan(SPAWN[1] - 8);
    expect(p.y).toBeCloseTo(heightAt(p.x, p.z), 6);
    expect(p.moving).toBe(true);
  });

  it('does not walk through a building, but slides along it', () => {
    const l = LANDMARKS.find((m) => m.key === 'twin')!;
    let p = createPlayer(l.x + 3, l.z + l.hz + 2);
    for (let i = 0; i < 60; i++) p = step(p, 4, -WALK_SPEED, false, 1 / 30, index);
    expect(p.z).toBeGreaterThan(l.z + l.hz);
    expect(p.x).toBeGreaterThan(l.x + 3);
  });

  it('stops at the shore', () => {
    let p = createPlayer(0, 0);
    for (let i = 0; i < 900; i++) p = step(p, RUN_SPEED, 0, false, 1 / 30, index);
    expect(insideCoast(p.x, p.z)).toBeGreaterThan(0);
  });

  it('jumps and lands', () => {
    let p = createPlayer(...SPAWN);
    p = step(p, 0, 0, true, 1 / 60, index);
    expect(p.grounded).toBe(false);
    let peak = p.y;
    for (let i = 0; i < 120; i++) {
      p = step(p, 0, 0, false, 1 / 60, index);
      peak = Math.max(peak, p.y);
    }
    expect(peak).toBeGreaterThan(heightAt(...SPAWN) + 1);
    expect(p.grounded).toBe(true);
  });

  it('walks to a clicked point and stops there', () => {
    let p = createPlayer(...SPAWN);
    const target: [number, number] = [10, -10];
    for (let i = 0; i < 200; i++) {
      const v = steerTo(p, target, false);
      if (!v) break;
      p = step(p, v[0], v[1], false, 1 / 30, index);
    }
    expect(Math.hypot(p.x - target[0], p.z - target[1])).toBeLessThan(1);
  });

  it('auto-walks from the plaza to every landmark along the footpaths', () => {
    for (const l of LANDMARKS) {
      let p = createPlayer(...SPAWN);
      const route = routeTo(p.x, p.z, l.key);
      let target = route.shift() ?? null;
      for (let i = 0; i < 60 * 40 && target; i++) {
        const v = steerTo(p, target, true);
        if (!v) {
          target = route.shift() ?? null;
          continue;
        }
        p = step(p, v[0], v[1], false, 1 / 60, index);
      }
      expect(target, `${l.key} route finished`).toBeNull();
      expect(nearbyLandmark(p.x, p.z)?.key).toBe(l.key);
    }
  });
});
