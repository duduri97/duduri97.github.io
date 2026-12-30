import { describe, expect, it } from 'vitest';
import { ZONES, buildIsland, insideCoast, insideHanok, type ZoneKey } from './island';
import { MISSIONS, placeCoins } from './missions';
import { BoxIndex, SHORE_MARGIN, blocked, createPlayer, step, steerTo } from './player';
import { buildVillage, worldColliders } from './village';
import { SCENES, STORY_BOXES, chapterDef, startStory, updateStory, yawToward } from './story';
import {
  BEACH, BONFIRE, FIRESIDE, BRIGHT_SPOT, CALLS, CROWD_EDGE, DECK_TABLE, FULL_HOUSE, HELM, HOUSE_DOOR, REST_MAT, ROOF_CORNERS, ROOF_HOLE, ROOF_STEPS, SICK_MAT, SWIMMERS, VOYAGE_PIER, WARY, WAYS,
} from './story-ways';
import { HEAR, HOLD, ROPE, TILT, askew, helmStep, highest, isDown, ledStep, letOut, newHelm, newRopes, rodeOut, sideOf, steady } from './ways-play';

type Point = [number, number];
const village = buildVillage();
const walls = new BoxIndex(worldColliders(buildIsland(), village));
const solid = new BoxIndex([...worldColliders(buildIsland(), village), ...STORY_BOXES]);
const act = { act: true };
const gap = (a: readonly number[], b: readonly number[]) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const walk = (from: Point, to: Point, reach: number) => {
  let p = createPlayer(...from);
  for (let i = 0; i < 60 * 60; i++) {
    const v = steerTo(p, [...to], true);
    if (!v) break;
    p = step(p, v[0], v[1], false, 1 / 60, solid);
  }
  expect(gap([p.x, p.z], to), `${from} → ${to}`).toBeLessThan(reach);
};

describe('the three ways', () => {
  it('starts on free ground, away from other starts and missions', () => {
    for (const c of WAYS) {
      expect(blocked(...c.start, solid), c.key).toBe(false);
      for (const o of SCENES) if (o !== c) expect(gap(c.start, o.start), `${c.key} ${o.key}`).toBeGreaterThan(15);
      for (const m of MISSIONS) expect(gap(c.start, m.start)).toBeGreaterThan(15);
    }
  });
  it('is walked from place to place without going around anything', () => {
    const [roof, road, ship] = WAYS;
    walk(roof.start, SICK_MAT, 3);
    walk(SICK_MAT, CROWD_EDGE, 3);
    walk(CROWD_EDGE, ROOF_STEPS, 3);
    walk(ROOF_STEPS, HOUSE_DOOR, 3.4);
    walk(road.start, BRIGHT_SPOT, 3.4);
    [BRIGHT_SPOT, ...CALLS, REST_MAT].reduce((a, b) => (walk(a, b, HEAR), b));
    for (const p of WARY) walk(REST_MAT, p, 2.8);
    walk(ship.start, VOYAGE_PIER, 3);
    for (const p of [...SWIMMERS, FIRESIDE]) walk(BEACH, p, 3);
    expect(gap(FIRESIDE, BONFIRE)).toBeGreaterThan(2);
  });
  it('builds its houses on empty ground and shuts no coin in', () => {
    for (let x = FULL_HOUSE.x - 5; x <= FULL_HOUSE.x + 5; x++) for (let z = FULL_HOUSE.z - 4; z <= FULL_HOUSE.z + 7; z++) expect(blocked(x, z, walls), `${x},${z}`).toBe(false);
    for (let x = 131; x <= 145; x++) for (let z = 643; z <= 651; z++) expect(blocked(x, z, walls), `${x},${z}`).toBe(false);
    for (const { x, z } of placeCoins(village, (a, b) => !blocked(a, b, walls))) expect(blocked(x, z, solid), `${x},${z}`).toBe(false);
  });
  it('keeps the ship well out at sea, away from every other place there', () => {
    const { gale } = ZONES;
    for (const x of [gale.x - gale.hx, gale.x + gale.hx])
      for (const z of [gale.z - gale.hz, gale.z + gale.hz]) expect(Math.max(insideCoast(x, z), insideHanok(x, z))).toBeLessThan(-40);
    for (const k of Object.keys(ZONES) as ZoneKey[]) if (k !== 'gale') expect(gap([gale.x, gale.z], [ZONES[k].x, ZONES[k].z])).toBeGreaterThan(80);
    for (const [x, z] of [HELM, DECK_TABLE, gale.spawn]) expect(Math.min(gale.hx - Math.abs(x - gale.x), gale.hz - Math.abs(z - gale.z))).toBeGreaterThanOrEqual(SHORE_MARGIN);
    for (const p of SWIMMERS) expect(insideCoast(...p)).toBeGreaterThan(SHORE_MARGIN + 1);
  });
  it('tells it plainly: the chapters at the end, nobody preached at, nothing cruel', () => {
    for (const c of WAYS) {
      expect(c.motif).toMatch(/\d+장$/);
      expect([c.intro, c.outro, ...c.steps.map((s) => s.hint)].join(' '), c.key).not.toMatch(/예수|십자가|죽|칼|심판|지옥|믿으|구원|회개/);
    }
  });
});

describe('지붕을 연 친구들', () => {
  it('stands the four around the hole, on the roof', () => {
    for (const p of [...ROOF_CORNERS, ROOF_HOLE]) {
      expect(Math.abs(p[0] - FULL_HOUSE.x)).toBeLessThan(FULL_HOUSE.hx);
      expect(Math.abs(p[1] - FULL_HOUSE.z)).toBeLessThan(FULL_HOUSE.hz);
    }
  });
  it('comes down level when the highest corner always goes next', () => {
    let r = newRopes();
    let n = 0;
    while (!isDown(r)) {
      const { next, result } = letOut(r, highest(r));
      expect(['more', 'down']).toContain(result);
      r = next;
      n += 1;
      expect(askew(r)).toBeLessThanOrEqual(TILT);
    }
    expect(n).toBeGreaterThan(14);
    expect(n).toBeLessThan(26);
    expect(letOut(r, 0).result).toBe('end');
  });
  it('refuses the rope that would tip him, without losing anything', () => {
    let r = letOut(newRopes(), 2).next;
    const before = r.out;
    const { next, result } = letOut(r, 2);
    expect(result).toBe('tilt');
    expect(next.out).toEqual(before);
    expect(next.misses).toBe(1);
    r = letOut(next, 0).next;
    expect(r.misses).toBe(0);
    expect(Math.max(...r.out)).toBeLessThan(ROPE);
  });
  it('is told in six steps', () => {
    const run = startStory('roof', 0);
    expect(updateStory(run, ...SICK_MAT, 1, act)).toMatchObject({ effect: 'lift-mat' });
    expect(updateStory(run, ...CROWD_EDGE, 5, {})).toMatchObject({ effect: 'packed' });
    expect(updateStory(run, ...ROOF_STEPS, 9, act)).toMatchObject({ effect: 'up-roof' });
    [0, 1, 2].forEach((i) => expect(updateStory(run, ...ROOF_CORNERS[0], 12 + i, act)).toMatchObject({ effect: i < 2 ? 'tile' : 'hole' }));
    expect(updateStory(run, ...ROOF_CORNERS[0], 20, { ok: false })).toBeNull();
    expect(updateStory(run, ...ROOF_CORNERS[0], 30, { ok: true })).toMatchObject({ effect: 'let-down' });
    expect(updateStory(run, ...HOUSE_DOOR, 36, act)).toMatchObject({ kind: 'done', effect: 'walks-out' });
  });
});

describe('눈부신 길', () => {
  it('hears from which side the voice comes, as the picture is turned', () => {
    const me: Point = [100, 650];
    const yaw = yawToward(me, [110, 650]);
    expect(sideOf(yaw, me, [120, 651])).toBe('ahead');
    expect(sideOf(yaw, me, [80, 651])).toBe('behind');
    // Looking east, south (+z) is on the right hand.
    expect(sideOf(yaw, me, [101, 660])).toBe('right');
    expect(sideOf(yaw, me, [101, 640])).toBe('left');
  });
  it('is led from call to call, never two at once', () => {
    let n = 0;
    expect(ledStep(n, CALLS, BRIGHT_SPOT)).toBe(0);
    for (const c of CALLS) n = ledStep(n, CALLS, c);
    expect(n).toBe(CALLS.length);
    expect(ledStep(n, CALLS, CALLS[0])).toBe(n);
    CALLS.slice(1).forEach((c, i) => expect(gap(c, CALLS[i])).toBeGreaterThan(HEAR * 2));
  });
  it('is told in five steps, the last with three who were afraid', () => {
    const run = startStory('damascus', 0);
    expect(updateStory(run, ...BRIGHT_SPOT, 1, {})).toMatchObject({ effect: 'blinded' });
    expect(updateStory(run, ...CALLS[2], 2, { father: CALLS[2], ok: false })).toBeNull();
    expect(updateStory(run, ...CALLS[4], 9, { father: CALLS[4], ok: true })).toMatchObject({ effect: 'led' });
    expect(updateStory(run, ...REST_MAT, 10, act)).toMatchObject({ effect: 'three-nights' });
    expect(updateStory(run, ...REST_MAT, 12, act)).toBeNull();
    expect(updateStory(run, ...REST_MAT, 17, act)).toMatchObject({ effect: 'sees' });
    WARY.forEach((p, i) => expect(updateStory(run, ...p, 21 + i, act)).toMatchObject({ effect: i < 2 ? 'meet-again' : 'new-name' }));
  });
});

describe('바울의 배', () => {
  const ride = (rudder: (turn: number) => number, dt = 0.05) => {
    let h = newHelm();
    for (let i = 0; i < 90 / dt && !rodeOut(h); i++) h = helmStep(h, rudder(h.turn), dt);
    return h;
  };
  it('is ridden out by steering against the swing, soon and dry', () => {
    const h = ride((turn) => (turn > 0.1 ? -1 : turn < -0.1 ? 1 : 0));
    expect(rodeOut(h)).toBe(true);
    expect(h.soaked).toBe(0);
    expect(h.t).toBeLessThan(HOLD + 1);
  });
  it('is not ridden out by doing nothing or by holding one side', () => {
    expect(rodeOut(ride(() => 0))).toBe(false);
    expect(rodeOut(ride(() => 1))).toBe(false);
  });
  it('can always be brought back, even from all the way round', () => {
    for (let t = 0; t < 14; t += 0.5)
      for (const s of [-1, 1]) {
        let h = { ...newHelm(), t, turn: s };
        for (let i = 0; i < 80; i++) h = helmStep(h, -s, 0.05);
        expect(h.turn * s, `${t}`).toBeLessThan(0.45);
      }
    expect(steady({ ...newHelm(), turn: 0.3 })).toBe(true);
  });
  it('goes aboard, over the sea and ashore on the city island', () => {
    const run = startStory('voyage', 0);
    expect(updateStory(run, ...VOYAGE_PIER, 1, act)).toMatchObject({ effect: 'aboard' });
    expect(updateStory(run, ...HELM, 5, act)).toMatchObject({ effect: 'gale' });
    expect(updateStory(run, ...HELM, 25, { ok: true })).toMatchObject({ effect: 'rode-out' });
    expect(updateStory(run, ...DECK_TABLE, 28, act)).toMatchObject({ effect: 'courage' });
    SWIMMERS.forEach((p, i) => expect(updateStory(run, ...p, 32 + i, act)).toMatchObject({ effect: i < 3 ? 'ashore-one' : 'all-ashore' }));
    [0, 1, 2].forEach((i) => expect(updateStory(run, ...FIRESIDE, 40 + i, act)).toMatchObject({ effect: i < 2 ? 'log' : 'islanders' }));
    expect(chapterDef('voyage').ashore).toEqual(BEACH);
  });
});
