/**
 * The first minute for someone new: one short line at a time (walk, start the first story, hop on
 * a scooter for the way to the next). Pure rules only; doing something early simply ticks it off.
 */
import { tr } from './lang';

export type GuideStep = 'walk' | 'chapter' | 'scooter';

export const GUIDE_STEPS: GuideStep[] = ['walk', 'chapter', 'scooter'];
/** Metres on foot that count as "can walk". */
export const WALK_ENOUGH = 6;

export interface Guide {
  done: Set<GuideStep>;
  walked: number;
  last: [number, number];
}
export interface GuideFacts {
  x: number;
  z: number;
  riding: boolean;
  inStory: boolean;
}

export function newGuide(x: number, z: number): Guide {
  return { done: new Set(), walked: 0, last: [x, z] };
}

/** Ticks off what was just done and returns the step to show now, or null once all are done. */
export function updateGuide(g: Guide, f: GuideFacts): GuideStep | null {
  const moved = Math.hypot(f.x - g.last[0], f.z - g.last[1]);
  g.last = [f.x, f.z];
  // A jump this long in one frame is being moved, not walking.
  if (moved < 3) g.walked += moved;
  if (g.walked >= WALK_ENOUGH) g.done.add('walk');
  if (f.riding) g.done.add('scooter');
  if (f.inStory) g.done.add('chapter');
  return GUIDE_STEPS.find((s) => !g.done.has(s)) ?? null;
}

export function guideText(step: GuideStep, touch: boolean): string {
  if (step === 'walk') return touch ? tr('왼쪽 원을 밀어서 걸어 보세요') : tr('W를 눌러 앞으로 걸어 보세요');
  if (step === 'scooter') return touch ? tr('스쿠터 옆에서 타기를 눌러 보세요') : tr('스쿠터 옆에서 E를 눌러 타 보세요');
  return touch ? tr('보라색 표시에서 시작 버튼을 눌러요') : tr('보라색 표시로 가서 E로 시작해요');
}
