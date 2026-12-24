/** Somebody at the handlebar, for the tests and to warm up the ranking server: heads for the plaza, then the lookout, and goes around what is in the way. */
import type { BoxIndex } from './player';
import { RACE_GOAL, newRace, raceOn, type Race } from './race';
import { mulberry32 } from './sampleData';

export function drive(index: BoxIndex, seed: number, fps: number, skill = 1): Race {
  const rnd = mulberry32(seed);
  const r = newRace();
  const way: [number, number][] = [[(rnd() - 0.5) * 12, (rnd() - 0.5) * 12], RACE_GOAL];
  let back = 0;
  let round = 0;
  let side = 1;
  let wobble = 0;
  let steer = 0;
  while (r.state === 'run') {
    const s = r.scooter;
    if (way.length > 1 && Math.hypot(way[0][0] - s.x, way[0][1] - s.z) < 8) way.shift();
    const want = Math.atan2(way[0][0] - s.x, way[0][1] - s.z);
    const aim = want + (back <= 0 && round > 0 ? side * 0.9 : 0);
    const off = Math.atan2(Math.sin(aim - s.heading), Math.cos(aim - s.heading));
    const dt = (1 / fps) * (0.7 + rnd() * 0.6);
    wobble += (rnd() - 0.5) * (1 - skill) * 2 - wobble * 0.05;
    if (s.bumped && back > 0) back = 0;
    else if (s.bumped || (back <= 0 && Math.abs(s.speed) < 1 && round <= 0 && r.steps > 60)) {
      back = 0.5 + rnd() * 0.5;
      round = back + 0.4 + rnd() * 1.2;
      side = rnd() < 0.5 ? -1 : 1;
    }
    back -= dt;
    round -= dt;
    // A turn to the right (positive) lowers the heading.
    steer = Math.max(-1, Math.min(1, -off * 3 + wobble));
    raceOn(r, back > 0 ? { throttle: -1, steer: side } : { throttle: Math.abs(off) > 0.5 && s.speed > 10 ? -1 : 1, steer }, dt, index);
  }
  return r;
}
