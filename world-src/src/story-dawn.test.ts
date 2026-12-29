import { describe, expect, it } from 'vitest';
import { SEA_LEVEL, SEA_PATH, buildIsland, heightAt } from './island';
import { DAY_LENGTH, MISSIONS, daylight } from './missions';
import { BoxIndex, blocked } from './player';
import { DAWN, DAWN_DOOR, DAWN_SEAT, SCENES, STORY_BOXES, TOMB, chapterAt, startStory, storyActAt, updateStory } from './story';
import { footprints, gardenFlowers } from './story-after';
import { NPCS, buildVillage, worldColliders } from './village';

const gap = (a: readonly number[], b: readonly number[]) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const act = { act: true };

describe('고요한 새벽', () => {
  const solid = new BoxIndex([...worldColliders(buildIsland(), buildVillage()), ...STORY_BOXES]);

  it('stands on free ground of its own, away from other starts and people', () => {
    expect(chapterAt(...DAWN.start)?.key).toBe('dawn');
    for (const p of [DAWN.start, DAWN_SEAT, DAWN_DOOR]) expect(blocked(p[0], p[1], solid), `${p}`).toBe(false);
    // Straight from the start to the door without a detour.
    for (let x = DAWN.start[0]; x <= DAWN_DOOR[0]; x += 0.5) expect(blocked(x, 643, solid)).toBe(false);
    expect(blocked(...TOMB, solid)).toBe(true);
    for (const c of SCENES) if (c !== DAWN) expect(gap(c.start, DAWN.start), c.key).toBeGreaterThan(20);
    for (const n of NPCS) expect(gap([n.x, n.z], DAWN.start)).toBeGreaterThan(5);
    for (const m of MISSIONS) expect(gap(m.start, DAWN.start)).toBeGreaterThan(8);
  });

  it('waits through the night, then for the stone, and ends at the open door', () => {
    const run = startStory('dawn', 0);
    expect(storyActAt(run, ...DAWN_SEAT)).toBe('🤫 가만히 기다리기');
    expect(updateStory(run, ...DAWN_SEAT, 1, {})).toBeNull();
    expect(updateStory(run, ...DAWN_SEAT, 1, act)).toMatchObject({ effect: 'vigil' });
    expect(updateStory(run, ...DAWN_SEAT, 5, { ok: false })).toBeNull();
    // Whoever waits right at the door sees the same.
    expect(updateStory(run, ...DAWN_DOOR, 12, { ok: true })).toMatchObject({ effect: 'daybreak' });
    expect(updateStory(run, ...DAWN_DOOR, 13, { ok: false })).toBeNull();
    expect(updateStory(run, ...DAWN_SEAT, 17, { ok: true })).toBeNull();
    expect(updateStory(run, ...DAWN_DOOR, 18, { ok: true })).toMatchObject({ kind: 'done', effect: 'empty' });
  });

  it('names its Bible chapters and draws nobody and nothing cruel in its words', () => {
    expect(DAWN.motif).toMatch(/\d+장$/);
    const words = [DAWN.intro, DAWN.outro, ...DAWN.steps.map((s) => s.hint)].join(' ');
    expect(words).not.toMatch(/예수|십자가|무덤|죽|피가|못/);
  });

  it('keeps the flowers off the path and the door', () => {
    const at = gardenFlowers(240);
    expect(at).toHaveLength(240);
    for (const [x, z] of at) {
      expect(Math.abs(z - TOMB[1]) >= 1.7 || x >= TOMB[0]).toBe(true);
      expect(blocked(x, z, solid, 0.1), `${x},${z}`).toBe(false);
      expect(x).toBeGreaterThan(6);
    }
  });

  it('ends in the first light, neither night nor day', () => {
    const d = daylight(0.25 * DAY_LENGTH);
    expect(d.dusk).toBeGreaterThan(0.7);
    expect(d.night).toBeLessThan(0.4);
  });
});

describe('what the stories leave behind', () => {
  it('prints the feet on both shores, never in the water', () => {
    const at = footprints();
    expect(at.length).toBeGreaterThan(100);
    expect(at.some(([, z]) => z < SEA_PATH.z0)).toBe(true);
    expect(at.some(([, z]) => z > SEA_PATH.z1)).toBe(true);
    for (const [x, z] of at) expect(heightAt(x, z)).toBeGreaterThan(SEA_LEVEL);
  });
});
