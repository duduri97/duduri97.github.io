import { afterEach, describe, expect, it } from 'vitest';
import { ZONES, buildIsland, setStoryZone } from './island';
import { BoxIndex, blocked, createPlayer, step, steerTo } from './player';
import { buildVillage, worldColliders } from './village';
import {
  EMMAUS_DOOR, EMMAUS_FRIEND, EMMAUS_ROAD, EMMAUS_TABLE, FIELD, FOREMAN, GATHERED, NAOMI, NET_SPOT, SHORE_DOCK, SHORE_SEAT, SIDES, STORY_BOXES, THRESH, chapterDef, startStory,
  storyActAt, updateStory, type ChapterKey,
} from './story';
import {
  APART, EARS_KEPT, FULL_BASKET, HEAVES, PLENTY_FROM, TALKS, TIRED, TOO_NEAR, arrived, gleanStep, heave, lengthOf, newGlean, newNet, newWalk, nextEar, pace, pointAt, restNet, tooTight, walkStep,
  type Glean, type Walk,
} from './spring-play';

type Point = [number, number];
const solid = new BoxIndex([...worldColliders(buildIsland(), buildVillage()), ...STORY_BOXES]);
const act = { act: true };
const SPRING: ChapterKey[] = ['emmaus', 'shore', 'ruth'];
afterEach(() => setStoryZone(null));

describe('봄 이야기 세 편의 자리', () => {
  it('can be stood on, with the house and the table in place', () => {
    for (const key of SPRING) {
      const c = chapterDef(key);
      for (const s of c.steps) {
        setStoryZone(s.zone ?? null);
        for (const t of [...s.targets, ...(s.others ?? []).map((o) => o.at)]) if (t !== 'father') expect(blocked(...t, solid), `${key} ${t}`).toBe(false);
      }
    }
    for (let s = 0; s <= lengthOf(EMMAUS_ROAD); s += 1) expect(blocked(...pointAt(EMMAUS_ROAD, s).at, solid), `road ${s}`).toBe(false);
    for (let s = 0; s <= lengthOf(FIELD); s += 1) expect(blocked(...pointAt(FIELD, s).at, solid), `field ${s}`).toBe(false);
  });
  it('are walked from one to the next without going around anything', () => {
    const walk = (from: Point, to: Point, reach: number) => {
      let p = createPlayer(...from);
      for (let i = 0; i < 60 * 60; i++) {
        const v = steerTo(p, [...to], true);
        if (!v) break;
        p = step(p, v[0], v[1], false, 1 / 60, solid);
      }
      expect(Math.hypot(p.x - to[0], p.z - to[1]), `${from} → ${to}`).toBeLessThan(reach);
    };
    walk(chapterDef('emmaus').start, EMMAUS_FRIEND, 2.8);
    walk(EMMAUS_ROAD.at(-1)!, EMMAUS_DOOR, 2.8);
    walk(EMMAUS_DOOR, EMMAUS_TABLE, 2.6);
    // And back again in the night: to the bridge and over it.
    walk(EMMAUS_TABLE, [0, 400], 2);
    walk([0, 400], GATHERED, 6);
    walk(chapterDef('shore').start, SHORE_DOCK, 3);
    walk(chapterDef('shore').start, NET_SPOT, 2.8);
    walk(NET_SPOT, SHORE_SEAT, 2.8);
    walk(chapterDef('ruth').start, FOREMAN, 2.8);
    walk(FIELD[2], THRESH, 2.6);
    walk(THRESH, NAOMI, 2.8);
  });
  it('casts from the two sides of the boat, never both in reach', () => {
    setStoryZone('lake');
    const [l, r] = SIDES;
    expect(Math.hypot(l[0] - r[0], l[1] - r[1])).toBeGreaterThan(4);
    expect(blocked(...ZONES.lake.spawn, solid)).toBe(false);
    const run = { ...startStory('shore', 0), step: 2 };
    expect(storyActAt(run, ...l, 99)).toBe('🕸️ 왼쪽에 던지기');
    expect(storyActAt(run, ...r, 99)).toBe('🕸️ 오른쪽에 던지기');
  });
});

describe('엠마오 가는 길', () => {
  const road = EMMAUS_ROAD;
  const along = (w: Walk, ahead: number, seconds: number, dt = 0.1) => {
    for (let i = 0; i < seconds / dt; i++) w = walkStep(w, road, pointAt(road, Math.max(0, w.s + ahead)).at, dt);
    return w;
  };
  it('goes on and talks while someone walks beside the light', () => {
    let w = along(newWalk(), 0, 5);
    expect(w.s).toBeGreaterThan(20);
    expect(w.near).toBe(true);
    expect(w.told).toBe(1);
    w = along(w, 0, 60);
    expect(w.told).toBe(TALKS);
    expect(arrived(w, road)).toBe(true);
  });
  it('is not the same pace all the way, and rests once on the bridge', () => {
    const paces = Array.from({ length: 160 }, (_, s) => pace(s, 0));
    expect(Math.max(...paces)).toBeLessThanOrEqual(9);
    expect(Math.min(...paces)).toBeGreaterThan(3);
    expect(new Set(paces).size).toBeGreaterThan(2);
    let w = along(newWalk(), 0, 60);
    expect(w.rested).toBeGreaterThan(2);
  });
  it('waits for someone who falls behind, and catches up with someone who runs ahead', () => {
    const w = along(newWalk(), 0, 4);
    const me = pointAt(road, w.s).at;
    let behind = w;
    for (let i = 0; i < 300; i++) behind = walkStep(behind, road, me, 0.1);
    expect(behind.near).toBe(false);
    expect(behind.gap).toBeLessThan(-APART);
    // Never out of sight, however long it takes; what was told is kept, but nothing more is.
    expect(behind.s - w.s).toBeLessThan(16);
    expect(behind.told).toBeLessThanOrEqual(w.told + 1);
    const far = pointAt(road, w.s + 30).at;
    let ahead = walkStep(w, road, far, 0.1);
    expect(ahead.near).toBe(false);
    expect(ahead.gap).toBeGreaterThan(APART);
    let met = 0;
    for (; met < 100 && !ahead.near; met++) ahead = walkStep(ahead, road, far, 0.1);
    expect(met).toBeLessThan(60);
  });
  it('does not arrive before everything is told, even for someone waiting at the door', () => {
    const door = road.at(-1)!;
    let w: Walk = { ...newWalk(), s: lengthOf(road) - 1 };
    w = walkStep(w, road, door, 0.5);
    w = walkStep(w, road, door, 0.5);
    expect(arrived(w, road)).toBe(false);
    for (let i = 0; i < 400; i++) w = walkStep(w, road, door, 0.1);
    expect(arrived(w, road)).toBe(true);
  });
  it('sets out together, asks the light in, breaks bread and runs back', () => {
    const r = startStory('emmaus', 0);
    expect(updateStory(r, ...EMMAUS_FRIEND, 1, act)).toMatchObject({ effect: 'set-out' });
    const light = road.at(-1)!;
    expect(updateStory(r, ...light, 2, { father: light, ok: false })).toBeNull();
    expect(updateStory(r, ...light, 3, { father: light, ok: true })).toMatchObject({ effect: 'evening' });
    expect(updateStory(r, ...EMMAUS_DOOR, 8, act)).toMatchObject({ effect: 'come-in' });
    expect(updateStory(r, ...EMMAUS_TABLE, 14, act)).toMatchObject({ effect: 'known' });
    expect(updateStory(r, ...GATHERED, 30, {})).toMatchObject({ kind: 'done', effect: 'told' });
  });
});

describe('물가의 아침', () => {
  it('hauls in with short rests, and slips a little when pulled too hard', () => {
    let n = newNet();
    let slips = 0;
    for (let i = 0; i < 4; i++) {
      const r = heave(n);
      n = r.next;
      if (r.result === 'slip') slips += 1;
    }
    expect(slips).toBeGreaterThan(0);
    expect(tooTight(n)).toBe(true);
    expect(tooTight(restNet(n, 3))).toBe(false);
    // Pull whenever it is slack enough: done in a comfortable time.
    n = newNet();
    let t = 0;
    let done = 0;
    while (done < HEAVES && t < 60) {
      if (!tooTight(n)) {
        const r = heave(n);
        expect(r.result).toBe('heave');
        n = r.next;
        done += 1;
      }
      n = restNet(n, 0.1);
      t += 0.1;
    }
    expect(done).toBe(HEAVES);
    expect(t).toBeGreaterThan(5);
    expect(t).toBeLessThan(20);
    expect(n.tight).toBeLessThanOrEqual(1);
  });
  it('catches nothing on one side, is told of the other, hauls the net in and has breakfast', () => {
    const [left, right] = SIDES;
    const r = startStory('shore', 0);
    expect(updateStory(r, ...SHORE_DOCK, 1, act)).toMatchObject({ effect: 'cast-off' });
    expect(updateStory(r, ...left, 5, act)).toMatchObject({ effect: 'empty', done: 1 });
    expect(updateStory(r, ...left, 9, act)).toMatchObject({ effect: 'stranger' });
    expect(updateStory(r, ...left, 20, act)).toMatchObject({ kind: 'other', at: left });
    expect(updateStory(r, ...right, 21, act)).toMatchObject({ effect: 'catch' });
    expect(updateStory(r, ...right, 30, { act: true, ok: false })).toMatchObject({ kind: 'miss' });
    for (let i = 1; i <= HEAVES; i++) expect(updateStory(r, ...right, 30 + i, { act: true, ok: true })).toMatchObject({ effect: i < HEAVES ? 'heave' : 'landed' });
    expect(updateStory(r, ...NET_SPOT, 60, act)).toMatchObject({ effect: 'fish' });
    expect(updateStory(r, ...SHORE_SEAT, 70, act)).toMatchObject({ kind: 'done', effect: 'breakfast' });
  });
});

describe('룻의 이삭', () => {
  /** The place so many units behind the reapers; before the first row there is only the edge of the field. */
  const behindAt = (g: Glean, behind: number): Point => (g.s < behind ? [FIELD[0][0] - behind + g.s, FIELD[0][1]] : pointAt(FIELD, (g.s - behind) % lengthOf(FIELD)).at);
  /** Follows so many units behind the reapers and steps onto every ear in the way. */
  const follow = (g: Glean, behind: number, seconds: number, dt = 0.1) => {
    for (let i = 0; i < seconds / dt; i++) g = gleanStep(g, FIELD, behindAt(g, behind), dt).next;
    return g;
  };
  it('lets ears fall behind the reapers, first one at a time and later by the handful', () => {
    let g = follow(newGlean(), 7, 8);
    expect(g.basket).toBeGreaterThan(0);
    expect(g.s).toBeLessThan(PLENTY_FROM);
    expect(g.laid.every((e) => e.n === 1)).toBe(true);
    g = follow(g, 7, 60);
    expect(g.basket).toBeGreaterThanOrEqual(FULL_BASKET);
    expect(g.laid.some((e) => e.n === 3)).toBe(true);
    // Half of the basket and more came from the ears dropped on purpose.
    expect(FULL_BASKET).toBeGreaterThan(2 * (PLENTY_FROM / 6));
  });
  it('has ears lying ready as soon as she may begin, and the reapers well ahead of her', () => {
    const g = gleanStep(newGlean(), FIELD, FOREMAN, 0.1).next;
    expect(g.gap).toBeGreaterThan(TOO_NEAR * 3);
    expect(g.gap).toBeLessThan(TIRED);
    expect(nextEar(g, FIELD, FOREMAN)).not.toBeNull();
  });
  it('gives nothing at the heels of the reapers, who work on, and waits for her when she is far behind', () => {
    let g = follow(newGlean(), 7, 4);
    const { basket } = g;
    const stood = behindAt(g, TOO_NEAR - 1.5);
    g = follow(g, TOO_NEAR - 1.5, 3);
    expect(g.gap).toBeLessThan(TOO_NEAR);
    expect(g.basket).toBe(basket);
    // Whoever just stands still is soon far enough behind again.
    for (let i = 0; i < 30; i++) g = gleanStep(g, FIELD, stood, 0.1).next;
    expect(g.gap).toBeGreaterThan(TOO_NEAR);
    const { s } = g;
    for (let i = 0; i < 50; i++) g = gleanStep(g, FIELD, [FIELD[0][0], FIELD[0][1] - TIRED - 30], 0.1).next;
    expect(g.gap).toBeGreaterThan(TIRED);
    expect(g.s - s).toBeLessThan(0.5);
  });
  it('comes back to where it began, so the reapers never jump', () => {
    expect(FIELD.at(-1)).toEqual(FIELD[0]);
  });
  it('points at the nearest ear that is not at the heels of the reapers, and never runs out', () => {
    // Walking past them a little to the side, so some are left lying.
    let g = newGlean();
    for (let i = 0; i < 250; i++) g = gleanStep(g, FIELD, [behindAt(g, 14)[0], behindAt(g, 14)[1] - 3.4], 0.1).next;
    const e = nextEar(g, FIELD, behindAt(g, 14))!;
    expect(e).not.toBeNull();
    const [x, z] = pointAt(FIELD, g.s).at;
    expect(Math.hypot(e[0] - x, e[1] - z)).toBeGreaterThan(TOO_NEAR);
    // Twice around the field: still ears, and only the newest are kept.
    for (let i = 0; i < 1700; i++) {
      const [rx, rz] = pointAt(FIELD, g.s % lengthOf(FIELD)).at;
      g = gleanStep({ ...g, basket: 0 }, FIELD, [rx, rz - 10], 0.1).next;
    }
    expect(g.s).toBeGreaterThan(lengthOf(FIELD) * 2);
    expect(g.laid.length).toBeLessThanOrEqual(EARS_KEPT);
    expect(g.laid.length).toBeGreaterThan(5);
  });
  it('asks first, gleans, beats out the grain and takes it home', () => {
    const r = startStory('ruth', 0);
    expect(updateStory(r, ...FOREMAN, 1, act)).toMatchObject({ effect: 'ask' });
    const reapers = pointAt(FIELD, 0).at;
    expect(updateStory(r, ...FOREMAN, 2, { father: reapers, ok: false })).toBeNull();
    expect(updateStory(r, ...FOREMAN, 3, { father: reapers, ok: true })).toMatchObject({ effect: 'gleaned' });
    for (let i = 1; i <= 3; i++) expect(updateStory(r, ...THRESH, 10 + i, act)).toMatchObject({ effect: i < 3 ? 'beat' : 'measure' });
    expect(updateStory(r, ...NAOMI, 30, act)).toMatchObject({ kind: 'done', effect: 'home' });
  });
});
