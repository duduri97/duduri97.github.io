import { describe, expect, it } from 'vitest';
import { GUIDE_STEPS, WALK_ENOUGH, guideText, newGuide, updateGuide } from './guide';
import { LANDMARKS, SPAWN } from './island';

const at = (x: number, z: number, more = {}) => ({ x, z, yaw: 0, nearBuilding: false, riding: false, inStory: false, ...more });

describe('the first minute', () => {
  it('goes walk → building → scooter → done', () => {
    const g = newGuide(...SPAWN);
    let [x, z] = SPAWN;
    expect(updateGuide(g, 'tour', at(x, z))).toBe('walk');
    for (let i = 0; i <= WALK_ENOUGH * 2; i++) updateGuide(g, 'tour', at(x, (z -= 0.5)));
    expect(updateGuide(g, 'tour', at(x, z))).toBe('building');
    expect(updateGuide(g, 'tour', at(x, z, { nearBuilding: true }))).toBe('scooter');
    expect(updateGuide(g, 'tour', at(x, z, { riding: true }))).toBeNull();
  });

  it('points at a building in sight and keeps pointing at it', () => {
    const pick = (x: number, z: number, yaw: number) => {
      const g = newGuide(x, z);
      g.walked = WALK_ENOUGH;
      updateGuide(g, 'tour', at(x, z, { yaw }));
      return g;
    };
    // Just after the first steps north from the start; then looking south, east and west.
    expect(pick(0, 14, 0).building!.key).toBe('qa');
    expect(pick(0, 14, Math.PI).building!.key).toBe('api');
    expect(pick(0, 14, -Math.PI / 2).building!.key).toBe('sql');
    expect(pick(0, 14, Math.PI / 2).building!.key).toBe('api');
    const g = pick(0, 14, 0);
    const chosen = g.building;
    g.last = [-40, 30];
    updateGuide(g, 'tour', at(-40, 30));
    expect(g.building).toBe(chosen);
  });

  it('does not count being moved as walking, and lets steps be done in any order', () => {
    const g = newGuide(0, 0);
    expect(updateGuide(g, 'tour', at(100, 100))).toBe('walk');
    updateGuide(g, 'tour', at(100, 100, { riding: true, nearBuilding: true }));
    expect(updateGuide(g, 'tour', at(100, 100))).toBe('walk');
    g.walked = WALK_ENOUGH;
    expect(updateGuide(g, 'tour', at(100, 100))).toBeNull();
  });

  it('sends someone on the story journey to the first chapter instead', () => {
    const g = newGuide(0, 0);
    g.walked = WALK_ENOUGH;
    expect(updateGuide(g, 'story', at(0, 0))).toBe('chapter');
    expect(updateGuide(g, 'story', at(0, 0, { inStory: true }))).toBeNull();
  });

  it('has a short line for every step, with no key names on a phone', () => {
    for (const s of [...GUIDE_STEPS.tour, ...GUIDE_STEPS.story]) {
      for (const l of LANDMARKS) expect(guideText(s, false, l).length).toBeLessThan(32);
      expect(guideText(s, true)).not.toMatch(/[A-Z]/);
    }
  });
});
