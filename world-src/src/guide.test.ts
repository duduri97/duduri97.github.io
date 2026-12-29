import { describe, expect, it } from 'vitest';
import { GUIDE_STEPS, WALK_ENOUGH, guideText, newGuide, updateGuide } from './guide';
import { SPAWN } from './island';

const at = (x: number, z: number, more = {}) => ({ x, z, riding: false, inStory: false, ...more });

describe('the first minute', () => {
  it('goes walk → first story → scooter → done', () => {
    const g = newGuide(...SPAWN);
    let [x, z] = SPAWN;
    expect(updateGuide(g, at(x, z))).toBe('walk');
    for (let i = 0; i <= WALK_ENOUGH * 2; i++) updateGuide(g, at(x, (z -= 0.5)));
    expect(updateGuide(g, at(x, z))).toBe('chapter');
    expect(updateGuide(g, at(x, z, { inStory: true }))).toBe('scooter');
    expect(updateGuide(g, at(x, z, { riding: true }))).toBeNull();
  });

  it('does not count being moved as walking, and lets steps be done in any order', () => {
    const g = newGuide(0, 0);
    expect(updateGuide(g, at(100, 100))).toBe('walk');
    updateGuide(g, at(100, 100, { riding: true, inStory: true }));
    expect(updateGuide(g, at(100, 100))).toBe('walk');
    g.walked = WALK_ENOUGH;
    expect(updateGuide(g, at(100, 100))).toBeNull();
  });

  it('has a short line for every step, with no key names on a phone', () => {
    for (const s of GUIDE_STEPS) {
      expect(guideText(s, false).length).toBeLessThan(32);
      expect(guideText(s, true)).not.toMatch(/[A-Z]/);
    }
  });
});
