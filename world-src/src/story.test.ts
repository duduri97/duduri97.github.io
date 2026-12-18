import { afterEach, describe, expect, it } from 'vitest';
import { SEA_LEVEL, buildIsland, heightAt, regionAt } from './island';
import { BoxIndex, blocked, createPlayer, step, steerTo, wet } from './player';
import { NPCS, buildVillage, worldColliders } from './village';
import { MISSIONS } from './missions';
import {
  BREAD_MATS, CHAPTERS, FOLD, LOST_SHEEP, SEA_PATH, STORY_KID, chapterAt, isUnlocked, nextChapter, nextPhase,
  seaPathInside, setSeaPathOpen, startStory, storyTarget, updateFather, updateStory, warmth, type ChapterKey,
} from './story';

const island = buildIsland();
const village = buildVillage();
const index = new BoxIndex(worldColliders(island, village));
const free = (x: number, z: number) => !blocked(x, z, index);

function walkTo(from: [number, number], to: [number, number], seconds = 60) {
  let p = createPlayer(...from);
  for (let i = 0; i < 60 * seconds; i++) {
    const v = steerTo(p, to, true);
    if (!v) break;
    p = step(p, v[0], v[1], false, 1 / 60, index);
  }
  return p;
}

afterEach(() => setSeaPathOpen(false));

describe('story chapters', () => {
  it('has four chapters in order, each with a motif and a start on open ground', () => {
    expect(CHAPTERS.map((c) => c.key)).toEqual(['sea', 'bread', 'sheep', 'home']);
    for (const c of CHAPTERS) {
      expect(c.motif).toMatch(/\d+장$/);
      expect(free(...c.start)).toBe(true);
      for (const n of NPCS) expect(Math.hypot(n.x - c.start[0], n.z - c.start[1])).toBeGreaterThan(5);
      for (const m of MISSIONS) expect(Math.hypot(m.start[0] - c.start[0], m.start[1] - c.start[1])).toBeGreaterThan(8);
    }
  });

  it('unlocks one chapter at a time', () => {
    expect(isUnlocked('sea', [])).toBe(true);
    expect(isUnlocked('bread', [])).toBe(false);
    expect(isUnlocked('bread', ['sea'])).toBe(true);
    expect(nextChapter([])).toBe('sea');
    expect(nextChapter(['sea', 'bread'])).toBe('sheep');
    expect(nextChapter(['sea', 'bread', 'sheep', 'home'])).toBeNull();
    expect(chapterAt(CHAPTERS[0].start[0], CHAPTERS[0].start[1], [])?.key).toBe('sea');
    expect(chapterAt(CHAPTERS[1].start[0], CHAPTERS[1].start[1], [])).toBeNull();
  });

  it('fast-forwards the clock to a given time of day', () => {
    expect(nextPhase(0, 0.8, 360)).toBeCloseTo(288);
    expect(nextPhase(300, 0.8, 360)).toBeCloseTo(648);
    expect(nextPhase(100, 0.2, 360)).toBeCloseTo(432);
  });
});

describe('홍해를 건너다', () => {
  it('is sea until the staff is raised, then a dry path above the water', () => {
    const mid: [number, number] = [SEA_PATH.x, (SEA_PATH.z0 + SEA_PATH.z1) / 2];
    expect(wet(...mid)).toBe(true);
    setSeaPathOpen(true);
    expect(seaPathInside(...mid)).toBeGreaterThan(0);
    expect(wet(...mid)).toBe(false);
    expect(heightAt(...mid)).toBeGreaterThan(SEA_LEVEL);
    expect(regionAt(...mid)).toBe('바닷길');
  });

  it('walks from the city shore to the village shore only while the sea is parted', () => {
    const from: [number, number] = [SEA_PATH.x, SEA_PATH.z0 - 4];
    const to: [number, number] = [SEA_PATH.x, SEA_PATH.z1 + 4];
    expect(walkTo(from, to).z).toBeLessThan(SEA_PATH.z0 + 30);
    setSeaPathOpen(true);
    const p = walkTo(from, to);
    expect(Math.hypot(p.x - to[0], p.z - to[1])).toBeLessThan(1.5);
  });

  it('needs the staff before the crossing counts, then ends on the far shore', () => {
    const run = startStory('sea', 0);
    const far = storyTarget(run)!;
    expect(updateStory(run, CHAPTERS[0].start[0], CHAPTERS[0].start[1], 1, { act: false })).toBeNull();
    const [sx, sz] = storyTarget(run)!;
    const ev = updateStory(run, sx, sz, 2, { act: true });
    expect(ev).toMatchObject({ kind: 'step', effect: 'sea-open' });
    const [ex, ez] = storyTarget(run)!;
    expect(ez).toBeGreaterThan(SEA_PATH.z1);
    expect(updateStory(run, ex, ez, 40, {})).toMatchObject({ kind: 'done', key: 'sea', effect: 'sea-close' });
    expect(far).toEqual([sx, sz]);
  });
});

describe('오병이어', () => {
  it('lays five mats on open ground in the village yard', () => {
    expect(BREAD_MATS).toHaveLength(5);
    for (const [x, z] of BREAD_MATS) {
      expect(free(x, z)).toBe(true);
      expect(Math.hypot(x - village.yard.x, z - village.yard.z)).toBeLessThan(30);
    }
  });

  it('shares at every mat in any order, then counts twelve baskets with the kid', () => {
    const run = startStory('bread', 0);
    const order = [3, 0, 4, 1, 2];
    order.forEach((i, k) => {
      const [x, z] = BREAD_MATS[i];
      expect(updateStory(run, x, z, k + 1, { act: false })).toBeNull();
      expect(updateStory(run, x, z, k + 1, { act: true })).toMatchObject({ done: k + 1, total: 5, effect: 'share' });
    });
    expect(storyTarget(run)).toEqual(STORY_KID);
    expect(updateStory(run, STORY_KID[0], STORY_KID[1], 20, { act: true })).toMatchObject({ kind: 'done', effect: 'baskets' });
  });
});

describe('잃은 양 한 마리', () => {
  it('hides the lost sheep on dry ground away from the fold', () => {
    expect(free(...LOST_SHEEP)).toBe(true);
    expect(free(...FOLD)).toBe(true);
    expect(Math.hypot(LOST_SHEEP[0] - FOLD[0], LOST_SHEEP[1] - FOLD[1])).toBeGreaterThan(40);
  });

  it('says warmer as the walker gets closer, without showing the spot', () => {
    const run = startStory('sheep', 0);
    expect(run.step).toBe(0);
    const s = CHAPTERS.find((c) => c.key === 'sheep')!.steps[0];
    expect(s.hidden).toBe(true);
    expect(warmth(80)).toBeLessThan(warmth(30));
    expect(warmth(30)).toBeLessThan(warmth(5));
  });

  it('carries the sheep home to the fold', () => {
    const run = startStory('sheep', 0);
    expect(updateStory(run, ...LOST_SHEEP, 5, {})).toMatchObject({ kind: 'step', effect: 'carry' });
    expect(updateStory(run, ...FOLD, 30, {})).toMatchObject({ kind: 'done', key: 'sheep', effect: 'fold' });
  });
});

describe('돌아온 아들', () => {
  it('sends the father running once the walker is on the bridge, and meets there', () => {
    const run = startStory('home', 0);
    const [bx, bz] = storyTarget(run)!;
    expect(updateStory(run, bx, bz, 10, {})).toMatchObject({ kind: 'step', effect: 'father-run' });
    let f: [number, number] = [0, 545];
    const me: [number, number] = [bx, bz];
    for (let i = 0; i < 60 * 20; i++) f = updateFather(f, me, 1 / 60);
    expect(Math.hypot(f[0] - me[0], f[1] - me[1])).toBeLessThan(2.5);
    expect(updateStory(run, bx, bz, 15, { father: f })).toMatchObject({ kind: 'step', effect: 'embrace' });
    const [yx, yz] = storyTarget(run)!;
    expect(updateStory(run, yx, yz, 40, {})).toMatchObject({ kind: 'done', key: 'home', effect: 'feast' });
  });
});

it('keeps every chapter step reachable on foot', () => {
  setSeaPathOpen(true);
  const keys: ChapterKey[] = ['sea', 'bread', 'sheep', 'home'];
  for (const key of keys) {
    const run = startStory(key, 0);
    const c = CHAPTERS.find((d) => d.key === key)!;
    for (const s of c.steps) for (const t of s.targets) if (t !== 'father') expect(free(...t), `${key} ${t}`).toBe(true);
    expect(run.key).toBe(key);
  }
});
