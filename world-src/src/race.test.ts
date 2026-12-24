import { describe, expect, it } from 'vitest';
import { buildIsland } from './island';
import { BoxIndex, blocked } from './player';
import {
  EVERY, GOAL_REACH, MAX_STEPS, RACE_GOAL, RACE_START, RATE, atGoal, clockText, dareLink, dareOf, faultOf, newRace, nickname, raceOn,
  reachIn, shown, weekOf,
} from './race';
import { drive } from './race-driver';
import { SCOOTER } from './vehicle';
import { buildVillage, worldColliders } from './village';

const index = new BoxIndex(worldColliders(buildIsland(), buildVillage()));

const runs = Array.from({ length: 120 }, (_, i) => drive(index, i + 1, [8, 15, 30, 60, 144][i % 5], [1, 0.9, 0.7][i % 3])).filter((r) => r.state === 'done');

describe('the delivery race', () => {
  it('starts on open ground and can be finished', () => {
    expect(blocked(RACE_START[0], RACE_START[1], index, SCOOTER.radius + 1)).toBe(false);
    expect(runs.length).toBeGreaterThan(80);
    const best = Math.min(...runs.map((r) => r.steps));
    expect(best).toBeGreaterThan(1000);
    expect(best).toBeLessThan(3000);
  });
  it('takes the same time on slow and fast devices', () => {
    // The same handlebar at the same moments, drawn 10 and 100 times a second.
    const at = (t: number) => ({ throttle: 1, steer: t < 0.6 ? 0.4 : t < 1.4 ? -0.7 : 0 });
    const ride = (fps: number) => {
      const r = newRace();
      for (let i = 0; i < 3 * fps; i++) raceOn(r, at(Math.floor((i / fps) * 5 + 1e-9) / 5), 1 / fps, index);
      return r;
    };
    const [slow, fast] = [ride(10), ride(100)];
    expect(slow.steps).toBe(300);
    expect(fast.steps).toBe(300);
    expect(slow.scooter.x).toBeCloseTo(fast.scooter.x, 6);
    expect(slow.scooter.z).toBeCloseTo(fast.scooter.z, 6);
  });
  it('ends without a time when the picture stood still for long or 90 seconds are over', () => {
    const r = newRace();
    raceOn(r, { throttle: 1, steer: 0 }, 3.5, index);
    expect([r.state, r.steps]).toEqual(['lost', 0]);
    const idle = newRace();
    while (idle.state === 'run') raceOn(idle, { throttle: 0, steer: 0 }, 0.5, index);
    expect([idle.state, idle.steps]).toEqual(['late', MAX_STEPS]);
  });
  it('draws between two steps', () => {
    const r = raceOn(newRace(), { throttle: 1, steer: 0 }, 0.305, index);
    expect(r.steps).toBe(30);
    const s = shown(r);
    expect(s.x).toBeGreaterThan(r.before.x);
    expect(s.x).toBeLessThan(r.scooter.x);
  });
  it('knows how far a scooter gets', () => {
    let s = newRace().scooter;
    const open = new BoxIndex([]);
    const r = { ...newRace(), scooter: s };
    raceOn(r, { throttle: 1, steer: 0 }, 1, open);
    s = r.scooter;
    expect(Math.hypot(s.x - RACE_START[0], s.z - RACE_START[1])).toBeCloseTo(reachIn(RATE), 6);
    expect(reachIn(400) - reachIn(300)).toBeCloseTo(SCOOTER.max, 6);
  });
});

describe('checking a run', () => {
  const good = runs.reduce((a, b) => (a.steps < b.steps ? a : b));
  it('accepts every run that was really driven', () => {
    expect(runs.map((r) => faultOf(r.steps, r.path, index)).filter(Boolean)).toEqual([]);
  });
  it('refuses a better number for the same way', () => {
    expect(faultOf(good.steps - 100, good.path, index)).toBe('shape');
    expect(faultOf(good.steps - 100, [...good.path.slice(0, -12), ...good.path.slice(-2)], index)).toBe('speed');
    expect(faultOf(good.steps + 0.5, good.path, index)).toBe('shape');
    expect(faultOf(0, [], index)).toBe('shape');
  });
  it('refuses jumps, walls and other starts and goals', () => {
    const line = (steps: number, from: number[], to: number[]) => {
      const n = Math.ceil(steps / EVERY);
      return Array.from({ length: n + 1 }, (_, i) => {
        // The same share of the way as a scooter that speeds up as fast as it can.
        const k = Math.min(1, reachIn(Math.min(steps, i * EVERY)) / reachIn(steps));
        return [0, 1].map((a) => Math.round((from[a] + (to[a] - from[a]) * k) * 100));
      }).flat();
    };
    const d = Math.hypot(RACE_GOAL[0] - RACE_START[0], RACE_GOAL[1] - RACE_START[1]);
    const steps = Math.ceil(75 + (d / SCOOTER.max) * RATE) + 5;
    expect(faultOf(steps, line(steps, RACE_START, RACE_GOAL), index)).toBe('wall');
    expect(faultOf(steps, line(steps, [0, 0], RACE_GOAL), index)).toBe('start');
    const there = [...good.path];
    there[there.length - 2] += Math.round((GOAL_REACH * 2 + 1) * 100);
    expect(faultOf(good.steps, there, index)).toBe('goal');
    const jump = [...good.path];
    jump[40] += 500;
    expect(faultOf(good.steps, jump, index)).toBe('speed');
    const odd = [...good.path] as unknown[];
    odd[10] = '12';
    expect(faultOf(good.steps, odd as number[], index)).toBe('shape');
    odd[10] = Number.NaN;
    expect(faultOf(good.steps, odd as number[], index)).toBe('shape');
  });
  it('sees the goal only from close by', () => {
    expect(atGoal(RACE_GOAL[0] + GOAL_REACH - 0.1, RACE_GOAL[1])).toBe(true);
    expect(atGoal(RACE_GOAL[0] + GOAL_REACH + 0.1, RACE_GOAL[1])).toBe(false);
  });
});

describe('weeks, links and names', () => {
  it('starts a week on Monday at midnight in Korea', () => {
    expect(weekOf(Date.UTC(2026, 11, 20, 14, 59))).toBe('2026-12-14');
    expect(weekOf(Date.UTC(2026, 11, 20, 15, 0))).toBe('2026-12-21');
    expect(weekOf(Date.UTC(2026, 11, 27, 14, 59))).toBe('2026-12-21');
    expect(weekOf(Date.UTC(2027, 0, 1, 3))).toBe('2026-12-28');
  });
  it('reads a dare link and nothing else', () => {
    expect(dareOf(new URL(dareLink(2150, 'ko')).search)).toBe(2150);
    expect(dareOf(new URL(dareLink(987, 'en')).search)).toBe(987);
    for (const q of ['', '?race=delivery', '?race=delivery&beat=-5', '?race=delivery&beat=99999', '?race=delivery&beat=<b>', '?race=other&beat=2150', '?race=delivery&beat=9999'])
      expect(dareOf(q), q).toBeNull();
    expect(clockText(2150)).toBe('21.50');
    expect(clockText(905)).toBe('9.05');
  });
  it('takes short nicknames and no contact details', () => {
    expect(nickname('  달리는   고양이 ')).toBe('달리는 고양이');
    expect(nickname('Rider 7')).toBe('Rider 7');
    for (const n of ['', '가', '열 글자가 넘는 긴 이름', 'a@b.co', 'www.x.y', '01012345678', '010 1234 56', '<b>hi</b>', 'ㅋㅋㅋ', '👑왕'])
      expect(nickname(n), n).toBeNull();
  });
});
