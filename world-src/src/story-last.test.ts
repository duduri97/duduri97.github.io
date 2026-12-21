import { describe, expect, it } from 'vitest';
import { buildIsland, heightAt, regionAt } from './island';
import { BoxIndex, blocked, createPlayer, step, steerTo } from './player';
import { buildVillage, worldColliders } from './village';
import {
  BREAD_SPOT, CAVE_FRONT, ELISHA_FRONT, GATE_POSTS, HARP_SPOT, HARP_TREE, RAMPART, STORY_BOXES, WALL_CALL, WALL_GAPS, WATCH_FIRES, chapterDef, startStory,
  updateStory, type ChapterKey,
} from './story';
import {
  GAP_STONES, HUSH, NOISES, SONGS, WALL_DAYS, gapCells, heard, helpString, listenStep, newListening, newPlaying, pluck, stoneFits, turnCells, wallDay,
} from './story-play';

const solid = new BoxIndex([...worldColliders(buildIsland(), buildVillage()), ...STORY_BOXES]);
const act = { act: true };
const LAST: ChapterKey[] = ['elijah', 'nehemiah', 'david'];

describe('마지막 세 이야기의 자리', () => {
  it('can be stood on with the cave, the wall and the lone tree in place', () => {
    for (const key of LAST) {
      const c = chapterDef(key);
      for (const p of [c.start, ...c.steps.flatMap((s) => s.targets as [number, number][])]) expect(blocked(...p, solid), `${key} ${p}`).toBe(false);
    }
  });
  it('are walked in a straight line, and the hill really goes up', () => {
    const walk = (from: readonly [number, number], to: readonly [number, number], reach: number) => {
      let p = createPlayer(...from);
      for (let i = 0; i < 60 * 40; i++) {
        const v = steerTo(p, [...to], true);
        if (!v) break;
        p = step(p, v[0], v[1], false, 1 / 60, solid);
      }
      expect(Math.hypot(p.x - to[0], p.z - to[1]), `${from} → ${to}`).toBeLessThan(reach);
    };
    for (const key of LAST) {
      let at = chapterDef(key).start;
      for (const s of chapterDef(key).steps) {
        for (const t of s.targets as [number, number][]) {
          walk(at, t, s.reach);
          at = t;
        }
      }
    }
    expect(heightAt(...CAVE_FRONT)).toBeGreaterThan(heightAt(...BREAD_SPOT) + 6);
    expect(regionAt(...CAVE_FRONT)).toBe('전망 언덕');
  });
  it('leaves the gate in the wall open and the wall itself closed', () => {
    expect(blocked(RAMPART.x, RAMPART.gate, solid)).toBe(false);
    for (const [, z] of WALL_GAPS) expect(blocked(RAMPART.x, z, solid)).toBe(true);
  });
});

describe('엘리야와 작은 소리', () => {
  const run = (l = newListening(), moving = false, seconds = 1) => {
    for (let i = 0; i < seconds * 20; i++) l = listenStep(l, moving, 0.05);
    return l;
  };
  const noisy = NOISES.reduce((s, n) => s + n.seconds, 0);

  it('lets wind, quake and fire pass by themselves, with nothing to hear in them', () => {
    expect(NOISES.map((n) => n.key)).toEqual(['wind', 'quake', 'fire']);
    let l = run(newListening(), false, noisy - 1);
    expect(l.phase).toBe(2);
    expect(heard(l)).toBe(false);
    expect(run(newListening(), true, noisy + 1).phase).toBe(3);
    l = run(l, false, 1.5);
    expect(l.phase).toBe(3);
  });
  it('is heard only by standing still, and moving covers it again', () => {
    const quiet = { phase: NOISES.length, at: 0, still: 0 };
    expect(heard(run(quiet, true, 60))).toBe(false);
    const half = run(quiet, false, HUSH - 1);
    expect(heard(half)).toBe(false);
    expect(run(half, true, 1).still).toBeLessThan(half.still - 1.5);
    expect(heard(run(half, false, 1.2))).toBe(true);
  });
  it('eats, climbs, listens, and is not alone', () => {
    const r = startStory('elijah', 0);
    expect(updateStory(r, ...BREAD_SPOT, 1, act)).toMatchObject({ effect: 'bread-rest' });
    expect(updateStory(r, ...CAVE_FRONT, 2, {})).toMatchObject({ effect: 'cave' });
    expect(updateStory(r, ...CAVE_FRONT, 3, {})).toBeNull();
    expect(updateStory(r, ...CAVE_FRONT, 3, { act: true, ok: false })).toBeNull();
    expect(updateStory(r, ...BREAD_SPOT, 3, { ok: true })).toBeNull();
    expect(updateStory(r, ...CAVE_FRONT, 4, { ok: true })).toMatchObject({ effect: 'whisper' });
    expect(updateStory(r, ...ELISHA_FRONT, 5, act)).toMatchObject({ kind: 'done', effect: 'mantle' });
  });
});

describe('느헤미야의 성벽', () => {
  it('turns a stone clockwise, and four turns bring it back', () => {
    expect(turnCells(['xx.', '...', '...'], 1)).toEqual(['..x', '..x', '...']);
    for (const s of GAP_STONES) expect(turnCells(s.cells, 4)).toEqual(s.cells);
  });
  it('has exactly one way in for every stone, never the way it is handed over', () => {
    expect(GAP_STONES).toHaveLength(WALL_GAPS.length);
    for (const s of GAP_STONES) {
      expect([0, 1, 2, 3].filter((k) => stoneFits(s, k))).toEqual([s.need]);
      expect(s.need).toBeGreaterThan(0);
      expect(stoneFits(s, s.need + 4)).toBe(true);
      expect(gapCells(s).join('').replace(/\./g, '')).toHaveLength(s.cells.join('').replace(/\./g, '').length);
    }
  });
  it('counts 52 days over four gaps and two doors', () => {
    expect(wallDay(0)).toBe(0);
    expect(wallDay(6)).toBe(WALL_DAYS);
    for (let i = 1; i <= 6; i++) expect(wallDay(i)).toBeGreaterThan(wallDay(i - 1));
  });
  it('calls everyone, fills two gaps, keeps watch, fills the rest and hangs the gate', () => {
    const r = startStory('nehemiah', 0);
    expect(updateStory(r, ...WALL_CALL, 1, act)).toMatchObject({ effect: 'together' });
    expect(updateStory(r, ...WALL_GAPS[0], 5, { act: true, ok: false })).toMatchObject({ kind: 'miss', step: 1 });
    expect(updateStory(r, ...WALL_GAPS[0], 5, { act: true, ok: true })).toMatchObject({ effect: 'stone', at: WALL_GAPS[0] });
    expect(updateStory(r, ...WALL_GAPS[1], 6, { act: true, ok: true })).toMatchObject({ effect: 'mock', at: WALL_GAPS[1] });
    WATCH_FIRES.forEach((p, i) => expect(updateStory(r, ...p, 10, act)).toMatchObject({ effect: i ? 'watched' : 'watch', at: p }));
    [2, 3].forEach((i) => expect(updateStory(r, ...WALL_GAPS[i], 11, { act: true, ok: true })).toMatchObject({ effect: i < 3 ? 'stone' : 'rampart', at: WALL_GAPS[i] }));
    GATE_POSTS.forEach((p, i) => expect(updateStory(r, ...p, 12, act)).toMatchObject(i ? { kind: 'done', effect: 'fifty-two', at: p } : { effect: 'door', at: p }));
  });
});

describe('다윗의 수금', () => {
  it('has three tunes, each longer than the last, on four strings', () => {
    expect(SONGS.map((s) => s.length)).toEqual([3, 4, 5]);
    for (const s of SONGS) for (const n of s) expect([0, 1, 2, 3]).toContain(n);
  });
  it('follows the tune, starts it over after a wrong string and helps after two', () => {
    let p = newPlaying();
    p = pluck(p, 0).next;
    expect(p.at).toBe(1);
    expect(helpString(p)).toBeNull();
    for (const n of [1, 2]) {
      const r = pluck(p, 3);
      expect(r.result).toBe('wrong');
      p = r.next;
      expect(p).toEqual({ song: 0, at: 0, misses: n });
    }
    expect(helpString(p)).toBe(SONGS[0][0]);
    const results = SONGS[0].map((n) => {
      const r = pluck(p, n);
      p = r.next;
      return r.result;
    });
    expect(results).toEqual(['note', 'note', 'song']);
    expect(p).toEqual(newPlaying(1));
    expect(helpString(newPlaying(SONGS.length))).toBeNull();
  });
  it('takes the harp, plays three songs and bows', () => {
    const r = startStory('david', 0);
    expect(updateStory(r, ...HARP_TREE, 1, act)).toMatchObject({ effect: 'harp' });
    expect(updateStory(r, ...HARP_SPOT, 2, { act: true, ok: false })).toMatchObject({ kind: 'miss' });
    for (let i = 0; i < 3; i++) expect(updateStory(r, ...HARP_SPOT, 3, { act: true, ok: true })).toMatchObject({ effect: i < 2 ? 'song' : 'peace' });
    expect(updateStory(r, ...HARP_SPOT, 4, act)).toBeNull();
    expect(updateStory(r, ...HARP_SPOT, 7, act)).toMatchObject({ kind: 'done', effect: 'bow' });
  });
});
