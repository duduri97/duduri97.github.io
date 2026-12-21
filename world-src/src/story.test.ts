import { afterEach, describe, expect, it } from 'vitest';
import { SEA_LEVEL, buildIsland, heightAt, regionAt } from './island';
import { BoxIndex, blocked, createPlayer, step, steerTo, wet } from './player';
import { NPCS, buildVillage, worldColliders } from './village';
import { MISSIONS } from './missions';
import {
  ARK, ARK_DOOR, BREAD_MATS, CANA_JARS, CANA_STEWARD, CANA_WELL, CHAPTERS, CREATION_SPOT, FOLD, INN, LOST_SHEEP, NOAH_ANIMALS,
  SEA_PATH, STORY_KID, TRAVELLER, chapterAt, chapterDef, chapterLabel, followChain, isUnlocked, nextChapter, nextPhase,
  seaPathInside, setSeaPathOpen, startStory, storyActAt, storyTarget, updateFather, updateStory, warmth, type ChapterKey,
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
  it('has eight chapters in order, each with a motif and a start on open ground', () => {
    expect(CHAPTERS.map((c) => c.key)).toEqual(['creation', 'noah', 'sea', 'cana', 'bread', 'samaritan', 'sheep', 'home']);
    expect(CHAPTERS.map((c) => chapterLabel(c))).toEqual(['여는 장', '1장', '2장', '3장', '4장', '5장', '6장', '7장']);
    for (const a of CHAPTERS) for (const b of CHAPTERS) if (a !== b) expect(Math.hypot(a.start[0] - b.start[0], a.start[1] - b.start[1])).toBeGreaterThan(8);
    for (const c of CHAPTERS) {
      expect(c.motif).toMatch(/\d+장$/);
      expect(free(...c.start)).toBe(true);
      for (const n of NPCS) expect(Math.hypot(n.x - c.start[0], n.z - c.start[1])).toBeGreaterThan(5);
      for (const m of MISSIONS) expect(Math.hypot(m.start[0] - c.start[0], m.start[1] - c.start[1])).toBeGreaterThan(8);
    }
  });

  it('unlocks one chapter at a time', () => {
    const all = CHAPTERS.map((c) => c.key);
    expect(isUnlocked('creation', [])).toBe(true);
    expect(isUnlocked('noah', [])).toBe(false);
    expect(isUnlocked('noah', ['creation'])).toBe(true);
    expect(isUnlocked('sea', ['creation'])).toBe(false);
    expect(nextChapter([])).toBe('creation');
    expect(nextChapter(['creation', 'noah', 'sea'])).toBe('cana');
    expect(nextChapter(all)).toBeNull();
    expect(chapterAt(CHAPTERS[0].start[0], CHAPTERS[0].start[1], [])?.key).toBe('creation');
    expect(chapterAt(CHAPTERS[1].start[0], CHAPTERS[1].start[1], [])).toBeNull();
    // Progress saved before the new chapters existed still counts, and the next open one is the first gap.
    expect(nextChapter(['sea', 'bread', 'sheep', 'home'])).toBe('creation');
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
    expect(updateStory(run, chapterDef('sea').start[0], chapterDef('sea').start[1], 1, { act: false })).toBeNull();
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

describe('처음 이레', () => {
  it('fills one day per E press by the fountain, and rests on the seventh', () => {
    const run = startStory('creation', 0);
    const [x, z] = CREATION_SPOT;
    expect(storyActAt(run, x, z)).toBe('✨ 다음 날');
    expect(updateStory(run, x, z, 1, {})).toBeNull();
    for (let day = 1; day <= 6; day++) expect(updateStory(run, x, z, day, { act: true })).toMatchObject({ kind: 'step', effect: 'create', done: day, total: 7 });
    expect(updateStory(run, x + 10, z, 7, { act: true })).toBeNull();
    expect(updateStory(run, x, z, 7, { act: true })).toMatchObject({ kind: 'done', key: 'creation', effect: 'rest' });
  });
});

describe('노아의 방주', () => {
  it('hides seven pairs on open ground around the city and moors the ark at sea, its door on the shore', () => {
    expect(NOAH_ANIMALS).toHaveLength(7);
    for (const p of NOAH_ANIMALS) {
      expect(free(...p)).toBe(true);
      expect(regionAt(...p)).not.toBe('한옥 마을');
    }
    expect(wet(...ARK)).toBe(true);
    expect(free(...ARK_DOOR)).toBe(true);
    expect(wet(...ARK_DOOR)).toBe(false);
  });

  it('gathers the pairs in any order, then boards them for the rainbow', () => {
    const run = startStory('noah', 0);
    [6, 2, 0, 5, 1, 3, 4].forEach((i, k) => {
      const ev = updateStory(run, ...NOAH_ANIMALS[i], k, {});
      expect(ev).toMatchObject({ effect: 'gather', at: NOAH_ANIMALS[i] });
    });
    expect(storyTarget(run)).toEqual(ARK_DOOR);
    expect(updateStory(run, ...ARK_DOOR, 60, {})).toBeNull();
    expect(updateStory(run, ...ARK_DOOR, 60, { act: true })).toMatchObject({ kind: 'done', key: 'noah', effect: 'rainbow' });
  });

  it('keeps the animals trailing behind in a line', () => {
    let chain: [number, number][] = [[0, 0], [0, 0], [0, 0]];
    for (let x = 0; x <= 30; x += 0.5) chain = followChain(chain, [x, 0]);
    expect(chain[0][0]).toBeCloseTo(27.6);
    expect(chain[2][0]).toBeCloseTo(22.8);
    let prev: [number, number] = [30, 0];
    for (const p of chain) {
      expect(Math.hypot(p[0] - prev[0], p[1] - prev[1])).toBeLessThanOrEqual(2.4 + 1e-9);
      prev = p;
    }
  });
});

describe('가나의 혼인잔치', () => {
  it('sets six jars and the well on open ground by the pond', () => {
    expect(CANA_JARS).toHaveLength(6);
    for (const p of [...CANA_JARS, CANA_WELL, CANA_STEWARD]) expect(free(...p)).toBe(true);
  });

  it('carries water two jars at a time, turns it into wine, then the steward tastes it', () => {
    const run = startStory('cana', 0);
    const pours: number[] = [];
    for (let trip = 0; trip < 3; trip++) {
      expect(updateStory(run, ...CANA_JARS[trip * 2], 1, { act: true })).toBeNull(); // no water yet
      expect(updateStory(run, ...CANA_WELL, 1, { act: true })).toMatchObject({ effect: 'draw' });
      for (const j of [trip * 2 + 1, trip * 2]) {
        const ev = updateStory(run, ...CANA_JARS[j], 2, { act: true })!;
        pours.push(CANA_JARS.findIndex((p) => 'at' in ev && p === ev.at));
        expect('effect' in ev && ev.effect).toBe(trip === 2 && j === trip * 2 ? 'wine' : 'pour');
      }
    }
    expect(pours.sort()).toEqual([0, 1, 2, 3, 4, 5]);
    expect(updateStory(run, ...CANA_STEWARD, 30, { act: true })).toMatchObject({ kind: 'done', key: 'cana', effect: 'wedding' });
  });
});

describe('선한 사마리아인', () => {
  it('finds the traveller on the bridge deck and the inn inside the gate', () => {
    expect(regionAt(...TRAVELLER)).toBe('돌다리');
    expect(free(...TRAVELLER)).toBe(true);
    expect(regionAt(...INN)).toBe('한옥 마을');
    expect(free(...INN)).toBe(true);
    expect(chapterDef('samaritan').time).toBe('dusk');
  });

  it('bandages, lifts onto the donkey, and leaves him at the inn', () => {
    const run = startStory('samaritan', 0);
    expect(updateStory(run, ...TRAVELLER, 1, { act: true })).toMatchObject({ effect: 'bandage' });
    expect(updateStory(run, ...TRAVELLER, 2, { act: true })).toMatchObject({ effect: 'mount' });
    expect(storyTarget(run)).toEqual(INN);
    // Along the bridge, through the gate, then over to the inn.
    const g1 = walkTo(TRAVELLER, [0, 528], 40);
    const g2 = walkTo([g1.x, g1.z], [0, 542], 20);
    const p = walkTo([g2.x, g2.z], INN, 20);
    expect(updateStory(run, p.x, p.z, 40, { act: true })).toMatchObject({ kind: 'done', key: 'samaritan', effect: 'inn' });
  });
});

it('keeps every chapter step reachable on foot', () => {
  setSeaPathOpen(true);
  const keys: ChapterKey[] = CHAPTERS.map((c) => c.key);
  for (const key of keys) {
    const run = startStory(key, 0);
    const c = CHAPTERS.find((d) => d.key === key)!;
    for (const s of c.steps) for (const t of s.targets) if (t !== 'father') expect(free(...t), `${key} ${t}`).toBe(true);
    expect(run.key).toBe(key);
  }
});
