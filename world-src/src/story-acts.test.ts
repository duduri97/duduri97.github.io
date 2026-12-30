import { describe, expect, it } from 'vitest';
import { WALKS, buildIsland } from './island';
import { MISSIONS, placeCoins } from './missions';
import { BoxIndex, blocked, createPlayer, step, steerTo } from './player';
import { buildVillage, worldColliders } from './village';
import { ORDER, SCENES, STORY_BOXES, chapterDef, startStory, updateStory } from './story';
import {
  ACTS, ACT_KEYS, CELL_SPOT, CITY_GATES, FAR_FRIENDS, FRIENDS_DOOR, GATE_COUNT, GATE_NEAR, RING, RING_SEAT, RIVER_SPOT, SAD, STREET, YARD,
} from './story-acts';
import { GEMS, GRACE, SNORE, TIPTOE, WORD_TIME, gateNote, neighbourNear, newSneak, nextGate, sneakStep, snoring, stepBack, wordAt, wordsLeft } from './acts-play';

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

describe('사도행전에서 요한계시록까지', () => {
  it('goes on after the lake and ends the road where it began', () => {
    expect(ACT_KEYS).toEqual(['pentecost', 'freed', 'newcity']);
    expect(ORDER.slice(-6).filter((k) => k === 'shore' || ACT_KEYS.includes(k))).toEqual(['shore', ...ACT_KEYS]);
    expect(gap(chapterDef('newcity').start, chapterDef('creation').start)).toBeLessThan(24);
  });

  it('starts on free ground, away from other starts and missions', () => {
    for (const c of ACTS) {
      expect(blocked(...c.start, solid), c.key).toBe(false);
      for (const o of SCENES) if (o !== c) expect(gap(c.start, o.start), `${c.key} ${o.key}`).toBeGreaterThan(15);
      for (const m of MISSIONS) expect(gap(c.start, m.start)).toBeGreaterThan(15);
      for (const s of c.steps) for (const t of s.targets) expect(blocked(...(t as Point), solid), `${c.key} ${t}`).toBe(false);
    }
  });

  it('is walked from place to place without going around anything', () => {
    walk(chapterDef('pentecost').start, RING_SEAT, 2.8);
    for (const f of FAR_FRIENDS) walk(RING_SEAT, f.at, 3.2);
    walk(CELL_SPOT, GATE_NEAR, 2);
    walk(GATE_NEAR, STREET, 5);
    walk(STREET, FRIENDS_DOOR, 2.8);
    // Whoever walks past later can go in and out: the gate stands open.
    walk(chapterDef('freed').start, CELL_SPOT, 2);
    CITY_GATES.forEach((g, i) => walk(g, CITY_GATES[(i + 1) % GATE_COUNT], 2.6));
    for (const p of [RIVER_SPOT, ...SAD]) walk(chapterDef('newcity').start, p, 2.8);
  });

  it('closes the yard all round but for the cell and the gate', () => {
    for (let z = YARD.z0; z <= YARD.z1; z += 0.5) {
      const off = Math.abs(z - YARD.z);
      for (const x of [YARD.x0, YARD.cell]) {
        if (off > YARD.open) expect(blocked(x, z, solid), `${x},${z}`).toBe(true);
        if (off < YARD.open - 0.8) expect(blocked(x, z, solid), `${x},${z}`).toBe(false);
      }
      expect(blocked(YARD.x1, z, solid)).toBe(true);
    }
    // Nothing that was there before stands inside its walls.
    for (let x = YARD.x0 + 1; x < YARD.x1; x++) for (let z = YARD.z0 + 1; z < YARD.z1; z++) expect(blocked(x, z, walls), `${x},${z}`).toBe(false);
  });

  it('shuts no coin in behind a wall', () => {
    for (const { x, z } of placeCoins(village, (a, b) => !blocked(a, b, walls))) expect(blocked(x, z, solid), `${x},${z}`).toBe(false);
  });

  it('puts no gate post on a footpath to a project', () => {
    for (const { pts } of WALKS.filter((w) => w.pts[0][0] === 0 && w.pts[0][1] === 0)) {
      const a = Math.atan2(pts[1][1], pts[1][0]);
      const on: Point = [Math.cos(a) * 19, Math.sin(a) * 19];
      expect(blocked(...on, solid)).toBe(false);
    }
  });

  it('tells it plainly: the chapters at the end, nobody preached at, nothing cruel', () => {
    for (const c of ACTS) {
      expect(c.motif).toMatch(/\d+장$/);
      const words = [c.intro, c.outro, ...c.steps.map((s) => s.hint)].join(' ');
      expect(words, c.key).not.toMatch(/예수|십자가|죽|칼|심판|지옥|믿으|구원|회개/);
    }
  });
});

describe('오순절 아침', () => {
  const at = FAR_FRIENDS.map((f) => f.at);
  it('gives each neighbour a greeting of their own, and a place outside the ring', () => {
    expect(new Set(FAR_FRIENDS.map((f) => f.hello)).size).toBe(FAR_FRIENDS.length);
    for (const p of at) expect(gap(p, RING)).toBeGreaterThan(9);
  });
  it('says every greeting still open in turn, fewer each time, never only one', () => {
    const none = new Set<number>();
    const all = wordsLeft(5, none);
    expect([0, 1, 2, 3, 4, 5].map((k) => wordAt(k * WORD_TIME + 0.01, all))).toEqual([0, 1, 2, 3, 4, 0]);
    expect(wordsLeft(5, new Set([0, 3]))).toEqual([1, 2, 4]);
    const last = wordsLeft(5, new Set([0, 1, 2, 4]));
    expect(last).toHaveLength(2);
    expect(last).toContain(3);
  });
  it('finds the neighbour in front of the walker, not one already greeted', () => {
    expect(neighbourNear(at, new Set(), [62.5, 711], 3.2)).toBe(0);
    expect(neighbourNear(at, new Set([0]), [62.5, 711], 3.2)).toBeNull();
  });
  it('takes a greeting only when the words match, once the little lights have come', () => {
    const run = startStory('pentecost', 0);
    expect(updateStory(run, ...RING_SEAT, 1, act)).toMatchObject({ effect: 'flames' });
    expect(updateStory(run, ...at[0], 2, { act: true, ok: true })).toBeNull();
    expect(updateStory(run, ...at[0], 8, { act: true, ok: false })).toMatchObject({ kind: 'miss' });
    at.forEach((p, i) => expect(updateStory(run, ...p, 9 + i, { act: true, ok: true })).toMatchObject({ effect: i < 4 ? 'greet' : 'all-hear' }));
    expect(updateStory(run, ...RING_SEAT, 20, act)).toMatchObject({ kind: 'done', effect: 'one-table' });
  });
});

describe('저절로 열린 문', () => {
  it('lets the walker go on while they snore, and hears steps in the quiet', () => {
    let s = newSneak();
    for (let i = 0; i < 30; i++) s = sneakStep(s, true, 0.1);
    expect(s.heard).toBe(0);
    while (snoring(s.t) > 0) s = sneakStep(s, true, 0.05);
    // Finishing a step is forgiven, walking on is not.
    s = sneakStep(s, true, GRACE - 0.1);
    expect(s.heard).toBe(0);
    s = sneakStep(s, true, 0.2);
    expect(s).toEqual({ t: 0, steps: 0, heard: 1 });
  });
  it('hears nothing from someone who stands still, however long', () => {
    let s = newSneak();
    for (let i = 0; i < 600; i++) s = sneakStep(s, false, 0.1);
    expect(s.heard).toBe(0);
  });
  it('fades before it stops, so there is time to stand still', () => {
    expect(snoring(0)).toBe(1);
    expect(snoring(SNORE.loud - 0.45)).toBeCloseTo(0.5, 1);
    expect(snoring(SNORE.loud + 0.1)).toBe(0);
    expect(snoring(SNORE.loud + SNORE.still + 0.1)).toBe(1);
  });
  it('takes more than one snore to cross the yard, and loses only a few steps', () => {
    expect((CELL_SPOT[0] - GATE_NEAR[0]) / TIPTOE).toBeGreaterThan(SNORE.loud);
    expect((CELL_SPOT[0] - GATE_NEAR[0]) / TIPTOE).toBeLessThan(SNORE.loud * 2);
    expect(stepBack(138, YARD.cell)).toBe(141.5);
    expect(stepBack(146.5, YARD.cell)).toBeLessThan(YARD.cell);
  });
  it('is told in four steps, with three knocks at the end', () => {
    const run = startStory('freed', 0);
    expect(updateStory(run, ...CELL_SPOT, 3, act)).toMatchObject({ effect: 'unchained' });
    expect(updateStory(run, ...GATE_NEAR, 9, {})).toMatchObject({ effect: 'gate-opens' });
    expect(updateStory(run, ...STREET, 12, {})).toMatchObject({ effect: 'light-gone' });
    expect(updateStory(run, ...FRIENDS_DOOR, 13, act)).toMatchObject({ effect: 'rap', done: 1 });
    expect(updateStory(run, ...FRIENDS_DOOR, 14, act)).toMatchObject({ effect: 'rap', done: 2 });
    expect(updateStory(run, ...FRIENDS_DOOR, 15, act)).toMatchObject({ kind: 'done', effect: 'come-out' });
  });
});

describe('새 하늘과 새 땅', () => {
  it('has twelve gates of twelve colours, each with a higher note', () => {
    expect(CITY_GATES).toHaveLength(12);
    expect(new Set(GEMS).size).toBe(12);
    const notes = CITY_GATES.map((_, i) => gateNote(i));
    expect(notes.every((f, i) => !i || f > notes[i - 1])).toBe(true);
    expect(notes[5]).toBeCloseTo(notes[0] * 2, 3);
  });
  it('leads round the ring gate by gate', () => {
    const done = new Set<number>();
    let me: Point = chapterDef('newcity').start;
    let way = 0;
    for (let i = 0; i < GATE_COUNT; i++) {
      const n = nextGate(CITY_GATES, done, me)!;
      way += gap(me, CITY_GATES[n]);
      me = CITY_GATES[n];
      done.add(n);
    }
    expect(nextGate(CITY_GATES, done, me)).toBeNull();
    // Once round and no crossing back over the plaza.
    expect(way).toBeLessThan(2 * Math.PI * 19 + 12);
  });
  it('opens the water, then heals three, then there is no night', () => {
    const run = startStory('newcity', 0);
    CITY_GATES.forEach((g, i) => expect(updateStory(run, ...g, i, {})).toMatchObject({ effect: i < 11 ? 'pearl' : 'gates-open' }));
    expect(updateStory(run, ...RIVER_SPOT, 14, act)).toMatchObject({ effect: 'river' });
    SAD.forEach((p, i) => expect(updateStory(run, ...p, 20 + i, act)).toMatchObject({ effect: i < 2 ? 'leaf' : 'no-night' }));
  });
});
