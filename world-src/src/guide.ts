/**
 * The first minute for someone new: one short line at a time (walk, step up to a building, hop
 * on a scooter; in the story journey: walk, start the first chapter). Pure rules only; doing
 * something early simply ticks it off.
 */
import { T, tr } from './lang';
import { LANDMARKS, type Landmark } from './island';

export type GuideMode = 'tour' | 'story';
export type GuideStep = 'walk' | 'building' | 'scooter' | 'chapter';

export const GUIDE_STEPS: Record<GuideMode, GuideStep[]> = { tour: ['walk', 'building', 'scooter'], story: ['walk', 'chapter'] };
/** Metres on foot that count as "can walk". */
export const WALK_ENOUGH = 6;

export interface Guide {
  done: Set<GuideStep>;
  walked: number;
  last: [number, number];
  /** The building the pin points at: chosen once, so it does not jump about on the way. */
  building: Landmark | null;
}
export interface GuideFacts {
  x: number;
  z: number;
  /** The way the view looks (camera yaw), so the guide picks a building in sight. */
  yaw: number;
  nearBuilding: boolean;
  riding: boolean;
  inStory: boolean;
}

export function newGuide(x: number, z: number): Guide {
  return { done: new Set(), walked: 0, last: [x, z], building: null };
}

/** Ticks off what was just done and returns the step to show now, or null once all are done. */
export function updateGuide(g: Guide, mode: GuideMode, f: GuideFacts): GuideStep | null {
  const moved = Math.hypot(f.x - g.last[0], f.z - g.last[1]);
  g.last = [f.x, f.z];
  // A jump this long in one frame is being moved, not walking.
  if (moved < 3) g.walked += moved;
  if (g.walked >= WALK_ENOUGH) g.done.add('walk');
  if (f.nearBuilding) g.done.add('building');
  if (f.riding) g.done.add('scooter');
  if (f.inStory) g.done.add('chapter');
  const now = GUIDE_STEPS[mode].find((s) => !g.done.has(s)) ?? null;
  if (now === 'building' && !g.building) {
    // Closest one ahead; between two alike, the one on the right (the list covers the left side).
    const cost = (l: Landmark) => {
      const dx = l.door[0] - f.x;
      const dz = l.door[1] - f.z;
      const ahead = -dx * Math.sin(f.yaw) - dz * Math.cos(f.yaw);
      const right = dx * Math.cos(f.yaw) - dz * Math.sin(f.yaw);
      return Math.hypot(dx, dz) - 0.1 * right + (ahead > 0 ? 0 : 1000);
    };
    g.building = [...LANDMARKS].sort((a, b) => cost(a) - cost(b))[0];
  }
  return now;
}

export function guideText(step: GuideStep, touch: boolean, building?: Landmark | null): string {
  if (step === 'walk') return touch ? tr('왼쪽 원을 밀어서 걸어 보세요') : tr('W를 눌러 앞으로 걸어 보세요');
  if (step === 'building') return T`노란 표시를 따라 ${building?.place ?? tr('건물')} 앞으로 가 보세요`;
  if (step === 'scooter') return touch ? tr('스쿠터 옆에서 타기를 눌러 보세요') : tr('스쿠터 옆에서 E를 눌러 타 보세요');
  return touch ? tr('보라색 표시에서 시작 버튼을 눌러요') : tr('보라색 표시로 가서 E로 시작해요');
}
