/**
 * The one road through the world: the 21 Bible stories in their order, with the five project
 * buildings at the stories they belong to and one quiet scene between Zacchaeus and Emmaus. It only says what comes next. Nothing is locked: a
 * visitor may start anywhere, and the road goes on from there. Pure rules, no three.js.
 */
import { tr } from './lang';
import { ORDER, type ChapterKey } from './story';
import type { LandmarkKey } from './island';

export type Part = 'old' | 'new';
export interface StoryStop {
  kind: 'story';
  key: ChapterKey;
}
export interface ProjectStop {
  kind: 'project';
  key: LandmarkKey;
  /** Why the project comes right after its story. */
  link: string;
}
export type Stop = StoryStop | ProjectStop;

/** The project met right after a story. */
export const PROJECT_AFTER: Partial<Record<ChapterKey, ProjectStop>> = {
  joseph: { kind: 'project', key: 'api', link: tr('요셉이 곡식을 모아 두었듯, 지도도 미리 구워 두었다가 꺼내 줘요.') },
  sea: { kind: 'project', key: 'twin', link: tr('바닷길이 열리고 닫혔어요. 땅속 물길은 밸브로 열고 잠가요.') },
  ruth: { kind: 'project', key: 'sql', link: tr('이삭을 다 뒤지면 오래 걸려요. 색인으로 필요한 것만 찾아요.') },
  elijah: { kind: 'project', key: 'map', link: tr('산에 올랐으니, 이번에는 섬을 한눈에 내려다봐요.') },
  nehemiah: { kind: 'project', key: 'qa', link: tr('무너진 성벽을 고쳤듯, 꼬인 땅 모양을 찾아 고쳐요.') },
};

export const ROAD: Stop[] = ORDER.flatMap((key): Stop[] => {
  const project = PROJECT_AFTER[key];
  if (key === 'zacchaeus') return [{ kind: 'story', key }, { kind: 'story', key: 'dawn' }];
  return project ? [{ kind: 'story', key }, project] : [{ kind: 'story', key }];
});

/** The Old Testament up to Nehemiah, the New from the star on. */
export const partOf = (key: ChapterKey): Part => (key !== 'dawn' && ORDER.indexOf(key) < ORDER.indexOf('star') ? 'old' : 'new');

/**
 * What comes next: the first stop not yet passed after the story finished last, going round to the
 * start of the road once its end is reached. `done` is in the order the stories were finished.
 */
export function nextStop(done: readonly ChapterKey[], seen: ReadonlySet<LandmarkKey>): Stop | null {
  const last = done[done.length - 1];
  const from = last ? ROAD.findIndex((s) => s.kind === 'story' && s.key === last) + 1 : 0;
  for (let i = 0; i < ROAD.length; i++) {
    const s = ROAD[(from + i) % ROAD.length];
    if (s.kind === 'story' ? !done.includes(s.key) : !seen.has(s.key)) return s;
  }
  return null;
}

/** From this far (world units) the road offers to take the visitor there at once. */
export const FAR = 150;
/** Stories this close show their marker even when it is not their turn. */
export const NEAR = 30;
