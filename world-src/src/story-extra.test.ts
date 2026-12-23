import { afterEach, describe, expect, it } from 'vitest';
import { SEA_LEVEL, ZONES, buildIsland, heightAt, insideHanok, regionAt, setStoryZone, storyZone, zoneInside, type ZoneKey } from './island';
import { BoxIndex, blocked, createPlayer, step, steerTo, wet } from './player';
import { NPCS, buildVillage, worldColliders } from './village';
import { MISSIONS } from './missions';
import {
  ALL_CHAPTERS, BELLY_LAMPS, CHAPTERS, EXTRAS, JONAH_FISH, NEIGHBOURS, SEA_LIGHT, TREE_FOOT, chapterAt, chapterDef, chapterLabel,
  gazeAngle, gustPush, isUnlocked, nextChapter, openChapters, sinkStep, startStory, storyTarget, updateStory, yawToward, type ChapterKey,
} from './story';

const index = new BoxIndex(worldColliders(buildIsland(), buildVillage()));
const free = (x: number, z: number) => !blocked(x, z, index);
const MAIN = CHAPTERS.map((c) => c.key);

function walkTo(from: [number, number], to: [number, number], seconds = 60) {
  let p = createPlayer(...from);
  for (let i = 0; i < 60 * seconds; i++) {
    const v = steerTo(p, to, true);
    if (!v) break;
    p = step(p, v[0], v[1], false, 1 / 60, index);
  }
  return p;
}
const gap = (p: { x: number; z: number }, t: readonly number[]) => Math.hypot(p.x - t[0], p.z - t[1]);

afterEach(() => setStoryZone(null));

describe('덧붙인 이야기', () => {
  it('adds thirteen stories without touching the eight chapters', () => {
    expect(CHAPTERS).toHaveLength(8);
    expect(EXTRAS.map((c) => c.key)).toEqual(['zacchaeus', 'water', 'jonah', 'sower', 'babel', 'joseph', 'star', 'elijah', 'nehemiah', 'david', 'emmaus', 'shore', 'ruth']);
    expect(ALL_CHAPTERS).toHaveLength(21);
    for (const c of EXTRAS) {
      expect(chapterLabel(c)).toBe('덧붙인 이야기');
      expect(c.motif).toMatch(/\d+장$/);
      expect(chapterDef(c.key)).toBe(c);
      expect(free(...c.start), c.key).toBe(true);
      for (const o of ALL_CHAPTERS) if (o !== c) expect(gap({ x: c.start[0], z: c.start[1] }, o.start)).toBeGreaterThan(8);
      for (const n of NPCS) expect(gap(n, c.start)).toBeGreaterThan(5);
      for (const m of MISSIONS) expect(gap({ x: m.start[0], z: m.start[1] }, c.start)).toBeGreaterThan(8);
    }
  });

  it('is open from the start and leaves the order and the end of the journey alone', () => {
    for (const c of EXTRAS) {
      expect(isUnlocked(c.key, [])).toBe(true);
      expect(chapterAt(c.start[0], c.start[1], [])?.key).toBe(c.key);
    }
    expect(nextChapter(['zacchaeus', 'water', 'jonah'])).toBe('creation');
    expect(nextChapter(MAIN)).toBeNull();
    expect(isUnlocked('noah', ['jonah'])).toBe(false);
  });

  it('shows the open markers: the next chapter plus the extras left, and finished ones once all are done', () => {
    expect([...openChapters([])].sort()).toEqual(['babel', 'creation', 'david', 'elijah', 'emmaus', 'jonah', 'joseph', 'nehemiah', 'ruth', 'shore', 'sower', 'star', 'water', 'zacchaeus']);
    expect([...openChapters(['creation', 'water'])].sort()).toEqual(['babel', 'david', 'elijah', 'emmaus', 'jonah', 'joseph', 'nehemiah', 'noah', 'ruth', 'shore', 'sower', 'star', 'zacchaeus']);
    const over = openChapters([...MAIN, 'water']);
    for (const k of MAIN) expect(over.has(k)).toBe(true);
    expect(over.has('water')).toBe(false);
    expect(openChapters([...MAIN, ...EXTRAS.map((c) => c.key)]).size).toBe(21);
  });

  it('keeps every step reachable in the place it is played', () => {
    for (const c of EXTRAS) {
      for (const s of c.steps) {
        setStoryZone(s.zone ?? null);
        for (const t of s.targets) if (t !== 'father') expect(free(...t), `${c.key} ${t}`).toBe(true);
        const from = s.zone ? ZONES[s.zone].spawn : c.start;
        expect(free(...from)).toBe(true);
      }
    }
  });
});

describe('places that only exist during a story', () => {
  const keys = Object.keys(ZONES) as ZoneKey[];

  it('are sea until opened, one at a time', () => {
    for (const k of keys) {
      const [x, z] = ZONES[k].spawn;
      expect(wet(x, z)).toBe(true);
      expect(regionAt(x, z)).toBe('바다');
      setStoryZone(k);
      expect(storyZone()).toBe(k);
      expect(zoneInside(x, z)).toBeGreaterThan(0);
      expect(wet(x, z)).toBe(false);
      expect(heightAt(x, z)).toBe(ZONES[k].y);
      expect(heightAt(x, z)).toBeGreaterThan(SEA_LEVEL);
      expect(regionAt(x, z)).toBe(ZONES[k].name);
      setStoryZone(null);
      expect(wet(x, z)).toBe(true);
    }
  });

  it('never join the land, so nobody walks out to sea or ashore', () => {
    for (const k of keys) {
      setStoryZone(k);
      const home: [number, number] = [0, 668];
      const p = walkTo([...ZONES[k].spawn], home, 40);
      expect(insideHanok(p.x, p.z), k).toBeLessThan(0);
      expect(zoneInside(p.x, p.z), k).toBeGreaterThan(0);
    }
  });
});

describe('삭개오', () => {
  it('is blocked by the crowd, climbs three boughs, comes down and pays back four neighbours', () => {
    const run = startStory('zacchaeus', 0);
    expect(updateStory(run, ...storyTarget(run)!, 1, {})).toMatchObject({ effect: 'blocked' });
    for (const n of [1, 2]) expect(updateStory(run, ...TREE_FOOT, 2, { act: true })).toMatchObject({ effect: 'climb', done: n });
    expect(updateStory(run, ...TREE_FOOT, 3, { act: true })).toMatchObject({ effect: 'see', done: 3 });
    expect(updateStory(run, ...TREE_FOOT, 4, { act: true })).toMatchObject({ effect: 'down' });
    expect(updateStory(run, ...storyTarget(run)!, 5, { act: true })).toMatchObject({ effect: 'welcome' });
    NEIGHBOURS.forEach((p, i) => {
      const ev = updateStory(run, ...p, 6, { act: true });
      expect(ev).toMatchObject(i < 3 ? { effect: 'repay', at: p } : { kind: 'done', effect: 'fourfold' });
    });
  });
});

describe('물 위를 걷다', () => {
  it('measures how far the view is from the light, either way round', () => {
    const me: [number, number] = [0, 0];
    const yaw = yawToward(me, [-10, 0]);
    expect(gazeAngle(yaw, me, [-10, 0])).toBeCloseTo(0);
    expect(gazeAngle(yaw + 0.5, me, [-10, 0])).toBeCloseTo(0.5);
    expect(gazeAngle(yaw - 0.5 + Math.PI * 4, me, [-10, 0])).toBeCloseTo(0.5);
    expect(gazeAngle(yaw + Math.PI, me, [-10, 0])).toBeCloseTo(Math.PI);
  });

  it('sinks slowly when looking away and rises faster when looking back', () => {
    let d = 0;
    for (let i = 0; i < 60; i++) d = sinkStep(d, 1.2, 1 / 60);
    expect(d).toBeGreaterThan(0.2);
    expect(d).toBeLessThan(0.5);
    const before = d;
    for (let i = 0; i < 30; i++) d = sinkStep(d, 0.1, 1 / 60);
    expect(d).toBeLessThan(before);
    for (let i = 0; i < 600; i++) d = sinkStep(d, 3, 1 / 60);
    expect(d).toBe(1);
    // A phone gets a wider view of "toward the light".
    expect(sinkStep(0, 0.9, 0.1, 1.05)).toBe(0);
    expect(sinkStep(0, 0.9, 0.1)).toBeGreaterThan(0);
  });

  it('has gusts that turn the view now and then, both ways, but calm to begin with', () => {
    for (let t = 0; t < 3.5; t += 0.1) expect(gustPush(t)).toBe(0);
    const all = Array.from({ length: 400 }, (_, i) => gustPush(i / 10));
    expect(Math.max(...all)).toBeGreaterThan(0.3);
    expect(Math.min(...all)).toBeLessThan(-0.3);
    // One gust alone turns the view by less than a right angle.
    let sum = 0;
    for (let t = 0; t < 8; t += 0.01) sum += gustPush(t) * 0.01;
    expect(Math.abs(sum)).toBeLessThan(Math.PI / 2);
  });

  it('walks from the boat to the light and back, then ashore', () => {
    const run = startStory('water', 0);
    expect(updateStory(run, ...storyTarget(run)!, 1, { act: true })).toMatchObject({ effect: 'sail' });
    setStoryZone('water');
    const p = walkTo([...ZONES.water.spawn], SEA_LIGHT);
    expect(gap(p, SEA_LIGHT)).toBeLessThan(1.5);
    expect(updateStory(run, p.x, p.z, 2, {})).toMatchObject({ effect: 'calm' });
    const back = walkTo([p.x, p.z], storyTarget(run)!);
    expect(updateStory(run, back.x, back.z, 3, { act: true })).toMatchObject({ kind: 'done', effect: 'ashore' });
  });
});

describe('요나와 큰 물고기', () => {
  it('goes from the ship into the fish, lights three lamps and walks into the city', () => {
    const run = startStory('jonah', 0);
    expect(updateStory(run, ...storyTarget(run)!, 1, { act: true })).toMatchObject({ effect: 'storm' });
    expect(updateStory(run, ...JONAH_FISH, 2, { act: true })).toMatchObject({ effect: 'swallow' });
    BELLY_LAMPS.forEach((p, i) => expect(updateStory(run, ...p, 3, { act: true })).toMatchObject({ effect: i < 2 ? 'lamp' : 'three-days' }));
    expect(updateStory(run, ...storyTarget(run)!, 4, { act: true })).toMatchObject({ effect: 'spit' });
    const city = storyTarget(run)!;
    const p = walkTo(chapterDef('jonah').start, city);
    expect(gap(p, city)).toBeLessThan(1.5);
    expect(updateStory(run, p.x, p.z, 5, {})).toMatchObject({ kind: 'done', key: 'jonah', effect: 'city' });
  });

  it('plays each part in its own place', () => {
    const zones = chapterDef('jonah' as ChapterKey).steps.map((s) => s.zone ?? null);
    expect(zones).toEqual([null, 'ship', 'belly', 'belly', null]);
  });
});
