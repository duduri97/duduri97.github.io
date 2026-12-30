import { describe, expect, it } from 'vitest';
import { buildIsland } from './island';
import { BoxIndex, blocked } from './player';
import { placeCoins } from './missions';
import { SCOOTER_SPOTS } from './vehicle';
import { buildVillage, worldColliders } from './village';
import {
  ALL_CHAPTERS, BABEL_FLOORS, BABEL_SPOT, BROTHERS, CARAVAN_MEET, DOORS, GIFTS, GOOD_SOIL, GRAIN_SCALE, GROUPS, SHEAVES, SHEPHERDS, SOILS, STABLE_FRONT, STORY_BOXES, YEAR_BELL, chapterDef, startStory, storyActAt, storyTarget,
  updateStory, yawToward, type ChapterKey,
} from './story';
import { LOST_AFTER, MAX_SACKS, YEARS, along, babble, craneSlack, craneSwing, goodYears, leanYears, newSearch, searchStep, sideOf, starRoute } from './story-play';

const village = buildVillage();
const index = new BoxIndex(worldColliders(buildIsland(), village));
const solid = new BoxIndex(STORY_BOXES);
const act = { act: true };

describe('씨 뿌리는 사람', () => {
  it('names each ground, waits for the seeds, and only the good soil takes the last handful', () => {
    const run = startStory('sower', 0);
    expect(storyActAt(run, ...SOILS[0].at)).toBe('🌱 길가에 심기');
    SOILS.forEach((s, i) => expect(updateStory(run, ...s.at, 1, act)).toMatchObject({ effect: i < 3 ? 'sow' : 'sown', at: s.at }));
    // Still growing: nothing to press yet.
    expect(storyActAt(run, ...GOOD_SOIL.at, 3)).toBeNull();
    expect(updateStory(run, ...GOOD_SOIL.at, 3, act)).toBeNull();
    for (const s of SOILS.filter((o) => o !== GOOD_SOIL)) {
      expect(storyActAt(run, ...s.at, 9)).toBe(s.act);
      expect(updateStory(run, ...s.at, 9, act)).toMatchObject({ kind: 'other', at: s.at });
    }
    expect(run.step).toBe(1);
    expect(updateStory(run, ...GOOD_SOIL.at, 10, act)).toMatchObject({ effect: 'field' });
    SHEAVES.forEach((p, i) => expect(updateStory(run, ...p, 20, act)).toMatchObject(i < 2 ? { effect: 'reap' } : { kind: 'done', effect: 'harvest' }));
  });
});

describe('바벨탑', () => {
  it('lays a brick only at the right moment, then only one group understands', () => {
    const run = startStory('babel', 0);
    expect(updateStory(run, ...BABEL_SPOT, 1, { act: true, ok: false })).toMatchObject({ kind: 'miss' });
    expect(run.done.size).toBe(0);
    for (let i = 0; i < BABEL_FLOORS; i++) expect(updateStory(run, ...BABEL_SPOT, 2, { act: true, ok: true })).toMatchObject({ effect: i < BABEL_FLOORS - 1 ? 'brick' : 'babble' });
    expect(updateStory(run, ...GROUPS[1].at, 9, act)).toMatchObject({ kind: 'other', index: 0 });
    expect(updateStory(run, ...GROUPS[2].at, 9, act)).toMatchObject({ kind: 'other', index: 1 });
    expect(updateStory(run, ...GROUPS[0].at, 9, act)).toMatchObject({ kind: 'done', effect: 'scatter' });
  });
  it('swings both ways over the middle, faster as it grows, and forgives misses', () => {
    for (let f = 0; f < BABEL_FLOORS; f++) {
      const s = Array.from({ length: 500 }, (_, i) => craneSwing(i / 100, f));
      expect(Math.max(...s)).toBeGreaterThan(3.4);
      expect(Math.min(...s)).toBeLessThan(-3.4);
      // Every pass over the middle leaves at least a third of a second to press.
      let longest = 0;
      let now = 0;
      for (const v of s) longest = Math.max(longest, (now = Math.abs(v) < craneSlack(0) ? now + 0.01 : 0));
      expect(longest).toBeGreaterThan(0.32);
    }
    expect(craneSlack(3)).toBeGreaterThan(craneSlack(0));
    expect(craneSlack(99)).toBeLessThan(3.6);
    expect(craneSlack(0, true)).toBeGreaterThan(craneSlack(0));
  });
  it('mixes up the words more and more, always the same way', () => {
    const line = '벽돌 좀 주세요!';
    expect(babble(line, 0)).toBe(line);
    const wrong = (a: number) => [...babble(line, a)].filter((c, i) => c !== line[i]).length;
    expect(wrong(0.3)).toBeGreaterThan(0);
    expect(wrong(0.6)).toBeGreaterThan(wrong(0.3));
    expect(babble(line, 1)).toBe(babble(line, 1));
    for (const c of line.replace(/[ !]/g, '')) expect(babble(line, 1)).not.toContain(c);
  });
});

describe('요셉의 창고', () => {
  it('changes the amount at the scale without moving on, and a wrong amount is a miss', () => {
    const run = startStory('joseph', 0);
    expect(updateStory(run, ...GRAIN_SCALE, 1, act)).toMatchObject({ kind: 'other', index: 0 });
    expect(updateStory(run, ...YEAR_BELL, 1, { act: true, ok: false })).toMatchObject({ kind: 'miss', step: 0 });
    expect(updateStory(run, ...YEAR_BELL, 1, { act: true, ok: true })).toMatchObject({ effect: 'stored' });
    expect(updateStory(run, ...YEAR_BELL, 1, { act: true, ok: true })).toMatchObject({ effect: 'shared' });
    BROTHERS.forEach((p, i) => expect(updateStory(run, ...p, 9, act)).toMatchObject(i < 2 ? { effect: 'give' } : { kind: 'done', effect: 'reunion' }));
  });
  it('needs enough for seven lean years without starving the good ones', () => {
    const ends = Array.from({ length: MAX_SACKS }, (_, i) => goodYears(i + 1).end);
    expect(ends).toEqual(['short', 'short', 'ok', 'ok', 'hungry']);
    expect(goodYears(3).stock).toEqual([3, 6, 9, 12, 15, 18, 21]);
  });
  it('can be shared out after either good answer, and not by giving too little or too much', () => {
    expect([1, 2, 3, 4, 5].map((g) => leanYears(g, 21).end)).toEqual(['little', 'little', 'ok', 'out', 'out']);
    expect([1, 2, 3, 4, 5].map((g) => leanYears(g, 28).end)).toEqual(['little', 'little', 'ok', 'ok', 'out']);
    expect(leanYears(4, 21).stock.at(-1)).toBe(0);
    expect(leanYears(3, 21).stock).toHaveLength(YEARS);
  });
});

describe('the three later stories', () => {
  it('hide the answer from the pin but let every place be reached', () => {
    expect(chapterDef('sower').steps[1].hidden).toBe(true);
    expect(chapterDef('babel').steps[1].hidden).toBe(true);
    for (const key of ['sower', 'babel', 'joseph'] as ChapterKey[])
      for (const s of chapterDef(key).steps) for (const o of s.others ?? []) expect(blocked(o.at[0], o.at[1], index), `${key} ${o.at}`).toBe(false);
    expect(storyTarget(startStory('joseph', 0))).toEqual(YEAR_BELL);
  });
  it('leave every coin, scooter and story place outside the tower and the storehouse', () => {
    const spots = [
      ...placeCoins(village, (x, z) => !blocked(x, z, index)).map((c) => [c.x, c.z]),
      ...SCOOTER_SPOTS.map((s) => [s[0], s[1]]),
      // The hole in the roof is over the house, not on the ground.
      ...ALL_CHAPTERS.filter((c) => c.key !== 'roof').flatMap((c) => [c.start, ...c.steps.flatMap((s) => [...s.targets.filter((t) => t !== 'father'), ...(s.others ?? []).map((o) => o.at)])] as [number, number][]),
    ];
    for (const [x, z] of spots) if (!blocked(x, z, index)) expect(blocked(x, z, solid), `${x},${z}`).toBe(false);
  });
  it('keep phone button names short enough to show whole', () => {
    for (const key of ['sower', 'babel', 'joseph', 'elijah', 'nehemiah', 'david'] as ChapterKey[])
      for (const s of chapterDef(key).steps)
        for (const label of [s.act, ...(s.acts ?? []), ...(s.others ?? []).map((o) => o.act)]) if (label) expect(label.replace(/^\S+\s/, '').length, label).toBeLessThanOrEqual(6);
  });
});

describe('별을 따라서', () => {
  it('wakes three, knocks at three gates, finds the stable without a pin, then brings three gifts', () => {
    const run = startStory('star', 0);
    SHEPHERDS.forEach((p, i) => expect(updateStory(run, ...p, 1, act)).toMatchObject({ effect: i < 2 ? 'wake' : 'news', at: p }));
    DOORS.forEach((p, i) => expect(updateStory(run, ...p, 2, act)).toMatchObject({ effect: i < 2 ? 'knock' : 'no-room', at: p }));
    expect(chapterDef('star').steps[run.step].hidden).toBe(true);
    expect(updateStory(run, ...DOORS[2], 3, {})).toBeNull();
    expect(updateStory(run, ...STABLE_FRONT, 4, {})).toMatchObject({ effect: 'star' });
    expect(updateStory(run, ...STABLE_FRONT, 5, act)).toBeNull();
    expect(updateStory(run, ...STABLE_FRONT, 6, act)).toMatchObject({ effect: 'days-later' });
    expect(updateStory(run, ...CARAVAN_MEET, 20, act)).toMatchObject({ effect: 'follow-star' });
    expect(storyActAt(run, ...GIFTS[0].at)).toBe('🪙 황금 놓기');
    GIFTS.forEach((g, i) => expect(updateStory(run, ...g.at, 30, act)).toMatchObject(i < 2 ? { effect: 'gift', at: g.at } : { kind: 'done', effect: 'starry', at: g.at }));
  });

  it('never says how many came from afar', () => {
    const c = chapterDef('star');
    for (const text of [c.intro, c.outro, ...c.steps.map((s) => s.hint)]) expect(text).not.toMatch(/세 (사람|명|박사)|동방박사/);
  });

  it('shows the light path only after 20 seconds without getting nearer', () => {
    let s = newSearch(100);
    for (let i = 0; i < (LOST_AFTER - 1) * 10; i++) s = searchStep(s, 100, 0.1);
    expect(s.shown).toBe(0);
    s = searchStep(s, 90, 0.1); // nearer: start again
    expect(s.stuck).toBe(0);
    for (let i = 0; i < LOST_AFTER * 10 + 1; i++) s = searchStep(s, 95, 0.1);
    expect(s.shown).toBeGreaterThan(7);
    for (let i = 0; i < 90; i++) s = searchStep(s, 95, 0.1);
    expect(s.shown).toBe(0);
  });

  it('tells which side the star is on', () => {
    const yaw = yawToward([0, 0], [0, -10]); // looking north
    expect(sideOf(yaw, [0, 0], [0, -50])).toBe('ahead');
    expect(sideOf(yaw, [0, 0], [50, 0])).toBe('right');
    expect(sideOf(yaw, [0, 0], [-50, 0])).toBe('left');
    expect(sideOf(yaw, [0, 0], [0, 50])).toBe('behind');
  });

  it('puts the lights of the path evenly along a bent line', () => {
    const p = along([[0, 0], [5, 0], [5, 10]], 2, 5);
    expect(p).toEqual([[2, 0], [4, 0], [5, 1], [5, 3], [5, 5]]);
    expect(along([[0, 0], [1, 0]], 2, 5)).toEqual([]);
  });

  it('leads between the gates, the stable and the village gate without crossing a wall', () => {
    const clear = (from: [number, number], pts: [number, number][]) => {
      for (const [x, z] of along([from, ...pts], 0.5, 2000)) if (blocked(x, z, index)) return `${x.toFixed(1)}, ${z.toFixed(1)}`;
      return '';
    };
    expect(clear(STABLE_FRONT, starRoute(STABLE_FRONT, CARAVAN_MEET))).toBe('');
    expect(clear(CARAVAN_MEET, starRoute(CARAVAN_MEET, STABLE_FRONT))).toBe('');
    expect(clear([52, 680], starRoute([52, 680], STABLE_FRONT))).toBe('');
    expect(clear([-20, 680], starRoute([-20, 680], STABLE_FRONT))).toBe('');
  });
});
