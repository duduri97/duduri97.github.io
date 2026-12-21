/**
 * "이야기 여정": eight short chapters inspired by well-known Bible stories, retold on the two
 * islands (from the creation at the campus plaza to the feast in the hanok village). Plain state machines like missions.ts, so they are unit-tested without WebGL; main.ts
 * draws the scenes and feeds in the walker position, E presses and the father's position.
 *
 * The lines are written for this world; no translation text is quoted. Each chapter ends with
 * one line naming the chapter it is based on.
 */
import { BRIDGE, SEA_PATH } from './island';
import { GATE_Z } from './village';

export { SEA_PATH, isSeaPathOpen, seaPathInside, setSeaPathOpen } from './island';

export type ChapterKey = 'creation' | 'noah' | 'sea' | 'cana' | 'bread' | 'samaritan' | 'sheep' | 'home';
export type StoryEffect =
  | 'create' | 'rest'
  | 'gather' | 'rainbow'
  | 'sea-open' | 'sea-close'
  | 'draw' | 'pour' | 'wine' | 'wedding'
  | 'share' | 'baskets'
  | 'bandage' | 'mount' | 'inn'
  | 'carry' | 'fold'
  | 'father-run' | 'embrace' | 'feast';
type Point = [number, number];

export interface StoryStep {
  /** Spots to reach (any order); 'father' follows the father's position. */
  targets: (Point | 'father')[];
  reach: number;
  /** When set, the walker presses E at the spot; the label shows on the prompt. */
  act?: string;
  /** Not shown on the minimap or as a pin (the walker searches). */
  hidden?: boolean;
  hint: string;
  /** Emitted for every target done in this step. */
  each?: StoryEffect;
  /** Emitted when the step is complete. */
  effect?: StoryEffect;
}

export interface ChapterDef {
  key: ChapterKey;
  no: number;
  emoji: string;
  title: string;
  /** The Bible chapter it is based on, shown at the end. */
  motif: string;
  /** Time of day the chapter wants; the clock fast-forwards there when it starts. */
  time: 'any' | 'night' | 'dusk' | 'before-dawn';
  start: Point;
  intro: string;
  outro: string;
  steps: StoryStep[];
}

/* ------------------------------------------------------------ places */

/** 창조: by the fountain in the middle of the campus plaza. */
export const CREATION_SPOT: Point = [0, -8];
/** 노아: the old fisherman by the bridge; seven pairs of animals around the city; the ark moored west. */
export const NOAH_START: Point = [18, 384];
export const NOAH_ANIMALS: Point[] = [
  [-120, 320],
  [-80, 260],
  [-40, 360],
  [-20, 240],
  [20, 300],
  [60, 340],
  [100, 280],
];
export const ARK: Point = [-100, 468];
export const ARK_DOOR: Point = [-100, 447];
/** 가나: six stone jars by the pond, the well-spot on the bank, the one who runs the feast. */
export const CANA_WELL: Point = [-60, 649];
export const CANA_JARS: Point[] = [0, 1, 2, 3, 4, 5].map((i) => [-76 + i * 3, 640] as Point);
export const CANA_TABLE: Point = [-68, 631.5];
export const CANA_STEWARD: Point = [-55, 634];
/** 선한 사마리아인: a traveller hurt on the bridge, the inn just inside the village gate. */
export const TRAVELLER: Point = [2.5, 450];
export const INN: Point = [30, GATE_Z + 12.5];
export const INN_HOST: Point = [30, GATE_Z + 15.5];

/** 홍해: raise the staff on the city's south-east shore, cross to the village shore. */
export const SEA_STAFF: Point = [SEA_PATH.x, 412];
export const SEA_END: Point = [SEA_PATH.x, SEA_PATH.z1 + 5];
/** 오병이어: five mats around the village yard, and the kid who brought the lunch. */
export const BREAD_MATS: Point[] = [
  [-12, 589],
  [-7, 580],
  [8, 580],
  [9, 599],
  [-2, 600],
];
export const STORY_KID: Point = [-9, 594.5];
/** 잃은 양: the fold at the foot of the back hill, and where the lost one wandered. */
export const FOLD: Point = [-22, 768];
export const LOST_SHEEP: Point = [62, 784];
/** 돌아온 아들: halfway over the bridge the father sees him; the feast is in the yard. */
export const HOMECOMING: Point = [BRIDGE.x, 470];
export const FEAST: Point = [0, 586];
export const FATHER_HOME: Point = [0, 545];

export const CHAPTERS: ChapterDef[] = [
  {
    key: 'creation', no: 0, emoji: '✨', title: '처음 이레', motif: '창세기 1장', time: 'night',
    start: CREATION_SPOT,
    intro: '아무것도 없는 깜깜한 밤. 분수 앞에서 E를 일곱 번 눌러 하루씩 채워 보세요.',
    outro: '보기에 참 좋았어요. 일곱째 날에는 모두 쉬었어요.',
    steps: [
      { targets: [0, 1, 2, 3, 4, 5, 6].map(() => CREATION_SPOT), reach: 3, act: '✨ 다음 날', hint: '분수 앞에서 하루씩 채워요', each: 'create', effect: 'rest' },
    ],
  },
  {
    key: 'noah', no: 1, emoji: '🌈', title: '노아의 방주', motif: '창세기 6~9장', time: 'any',
    start: NOAH_START,
    intro: '하늘이 어두워지고 비가 오기 시작해요. 섬 곳곳의 동물을 한 쌍씩 찾아 서쪽 바닷가의 큰 배로 데려가요.',
    outro: '비가 그치고 하늘에 무지개가 떴어요. 다시는 물로 땅을 덮지 않겠다는 약속이에요.',
    steps: [
      { targets: NOAH_ANIMALS, reach: 3.5, hint: '동물을 한 쌍씩 찾아요', each: 'gather' },
      { targets: [ARK_DOOR], reach: 4, act: '🚪 방주에 태우기', hint: '서쪽 바닷가의 방주로 데려가요', effect: 'rainbow' },
    ],
  },
  {
    key: 'sea', no: 2, emoji: '🌊', title: '홍해를 건너다', motif: '출애굽기 14장', time: 'any',
    start: [SEA_PATH.x, 394],
    intro: '앞은 바다, 뒤로는 쫓아오는 사람들. 바닷가 끝에서 지팡이를 높이 들어 보세요.',
    outro: '모두 마른 땅을 밟고 건넜어요. 뒤에서 바다가 다시 닫혀요.',
    steps: [
      { targets: [SEA_STAFF], reach: 3, act: '🪄 지팡이 들기', hint: '바닷가 끝에서 지팡이를 들어요', effect: 'sea-open' },
      { targets: [SEA_END], reach: 4, hint: '갈라진 바닷길로 건너편 마을까지', effect: 'sea-close' },
    ],
  },
  {
    key: 'cana', no: 3, emoji: '🫙', title: '가나의 혼인잔치', motif: '요한복음 2장', time: 'any',
    start: [-52, 645],
    intro: '연못가에서 혼례 잔치가 한창인데 마실 것이 떨어졌어요. 연못에서 물을 길어 돌항아리 여섯 개를 채워요.',
    outro: '잔치를 맡은 이가 놀라요. "가장 좋은 것을 이제야 내놓다니!"',
    steps: [
      { targets: [CANA_WELL], reach: 2.6, act: '🪣 물 긷기', hint: '연못에서 물을 길어요', effect: 'draw' },
      { targets: CANA_JARS.slice(0, 2), reach: 1.9, act: '🫙 물 붓기', hint: '항아리에 물을 부어요', each: 'pour' },
      { targets: [CANA_WELL], reach: 2.6, act: '🪣 물 긷기', hint: '연못에서 물을 더 길어요', effect: 'draw' },
      { targets: CANA_JARS.slice(2, 4), reach: 1.9, act: '🫙 물 붓기', hint: '항아리에 물을 부어요', each: 'pour' },
      { targets: [CANA_WELL], reach: 2.6, act: '🪣 물 긷기', hint: '마지막으로 물을 길어요', effect: 'draw' },
      { targets: CANA_JARS.slice(4, 6), reach: 1.9, act: '🫙 물 붓기', hint: '항아리를 가득 채워요', each: 'pour', effect: 'wine' },
      { targets: [CANA_STEWARD], reach: 2.8, act: '🍷 맛보게 하기', hint: '잔치를 맡은 이에게 한 잔 떠다 줘요', effect: 'wedding' },
    ],
  },
  {
    key: 'bread', no: 4, emoji: '🍞', title: '오병이어', motif: '요한복음 6장', time: 'any',
    start: [-6, 584],
    intro: '마당에 배고픈 이웃이 가득해요. 꼬마 별이가 도시락을 내밀어요. 떡 다섯 개와 물고기 두 마리.',
    outro: '모두 배불리 먹고도 열두 바구니가 남았어요.',
    steps: [
      { targets: BREAD_MATS, reach: 2.6, act: '🍞 나누기', hint: '돗자리마다 떡과 물고기를 나눠요', each: 'share' },
      { targets: [STORY_KID], reach: 3, act: '🧺 남은 것 모으기', hint: '별이에게 돌아가 남은 것을 모아요', effect: 'baskets' },
    ],
  },
  {
    key: 'samaritan', no: 5, emoji: '🫏', title: '선한 사마리아인', motif: '누가복음 10장', time: 'dusk',
    start: [-8, 386],
    intro: '해 질 녘 돌다리 위에 다친 나그네가 쓰러져 있어요. 먼저 지나간 두 사람은 못 본 척 건너갔어요. 나귀와 함께 가 볼까요?',
    outro: '주막 주인에게 엽전 두 닢을 맡겼어요. "모자라면 돌아올 때 더 갚을게요."',
    steps: [
      { targets: [TRAVELLER], reach: 2.8, act: '🩹 상처 싸매기', hint: '돌다리 위 나그네에게 가요', effect: 'bandage' },
      { targets: [TRAVELLER], reach: 2.8, act: '🫏 나귀에 태우기', hint: '나그네를 나귀에 태워요', effect: 'mount' },
      { targets: [INN], reach: 2.8, act: '🪙 주막에 맡기기', hint: '천천히 걸어 대문 안 주막까지', effect: 'inn' },
    ],
  },
  {
    key: 'sheep', no: 6, emoji: '🐑', title: '잃은 양 한 마리', motif: '누가복음 15장', time: 'night',
    start: [-7, 744],
    intro: '우리에 양이 아흔아홉 마리. 한 마리가 보이지 않아요. 등불을 들고 울음소리를 따라가 보세요.',
    outro: '한 마리를 찾았어요. 온 마을이 함께 기뻐해요.',
    steps: [
      { targets: [LOST_SHEEP], reach: 3, hidden: true, hint: '메에 소리가 커지는 쪽으로', effect: 'carry' },
      { targets: [FOLD], reach: 4.5, hint: '양을 안고 우리로 돌아가요', effect: 'fold' },
    ],
  },
  {
    key: 'home', no: 7, emoji: '🏮', title: '돌아온 아들', motif: '누가복음 15장', time: 'before-dawn',
    start: [-3, 300],
    intro: '멀리 떠났던 아들이 집으로 돌아가요. 무슨 말을 해야 할지 몰라 걸음이 무거워요.',
    outro: '아버지는 아무것도 묻지 않고 잔치를 열었어요.',
    steps: [
      { targets: [HOMECOMING], reach: 6, hint: '돌다리를 건너 집으로', effect: 'father-run' },
      { targets: ['father'], reach: 2.6, hint: '아버지가 달려와요', effect: 'embrace' },
      { targets: [FEAST], reach: 4, hint: '아버지와 함께 마당으로', effect: 'feast' },
    ],
  },
];

export const CHAPTER_REACH = 3;

/** "여는 장" for the creation, "N장" for the rest. */
export function chapterLabel(c: ChapterDef): string {
  return c.no === 0 ? '여는 장' : `${c.no}장`;
}

export function chapterDef(key: ChapterKey): ChapterDef {
  return CHAPTERS.find((c) => c.key === key)!;
}

/** A chapter opens once every chapter before it is done. */
export function isUnlocked(key: ChapterKey, done: ChapterKey[]): boolean {
  const i = CHAPTERS.findIndex((c) => c.key === key);
  return CHAPTERS.slice(0, i).every((c) => done.includes(c.key));
}

export function nextChapter(done: ChapterKey[]): ChapterKey | null {
  return CHAPTERS.find((c) => !done.includes(c.key))?.key ?? null;
}

/** The open chapter whose start the walker stands on, if any. */
export function chapterAt(x: number, z: number, done: ChapterKey[]): ChapterDef | null {
  return CHAPTERS.find((c) => isUnlocked(c.key, done) && Math.hypot(c.start[0] - x, c.start[1] - z) < CHAPTER_REACH) ?? null;
}

/* ------------------------------------------------------------- runs */

export interface StoryRun {
  key: ChapterKey;
  startedAt: number;
  step: number;
  /** Targets of the current step already done. */
  done: Set<number>;
}

export type StoryEvent =
  | { kind: 'step'; key: ChapterKey; step: number; effect?: StoryEffect; done: number; total: number; at?: Point }
  | { kind: 'done'; key: ChapterKey; seconds: number; effect?: StoryEffect; at?: Point };

export function startStory(key: ChapterKey, now: number): StoryRun {
  return { key, startedAt: now, step: 0, done: new Set() };
}

export function currentStep(run: StoryRun): StoryStep {
  return chapterDef(run.key).steps[run.step];
}

/**
 * Advances a chapter. `act` is true on the frame E was pressed; `father` is where the father
 * is (for the step that follows him).
 */
export function updateStory(run: StoryRun, x: number, z: number, now: number, opts: { act?: boolean; father?: Point }): StoryEvent | null {
  const def = chapterDef(run.key);
  const s = def.steps[run.step];
  if (s.act && !opts.act) return null;
  let hit = false;
  let at: Point | undefined;
  s.targets.forEach((t, i) => {
    if (hit && s.act) return; // one target per E press
    if (run.done.has(i)) return;
    const p = t === 'father' ? opts.father : t;
    if (p && Math.hypot(p[0] - x, p[1] - z) < s.reach) {
      run.done.add(i);
      hit = true;
      at = t === 'father' ? undefined : t;
    }
  });
  if (!hit) return null;
  const total = s.targets.length;
  if (run.done.size < total) return { kind: 'step', key: run.key, step: run.step, effect: s.each, done: run.done.size, total, at };
  if (run.step === def.steps.length - 1) return { kind: 'done', key: run.key, seconds: now - run.startedAt, effect: s.effect ?? s.each, at };
  const ev: StoryEvent = { kind: 'step', key: run.key, step: run.step, effect: s.effect ?? s.each, done: total, total, at };
  run.step += 1;
  run.done = new Set();
  return ev;
}

/** The spot to head for next (nearest not done), or null when it is hidden or follows the father. */
export function storyTarget(run: StoryRun, x?: number, z?: number): Point | null {
  const s = currentStep(run);
  let best: Point | null = null;
  let bestD = Infinity;
  s.targets.forEach((t, i) => {
    if (run.done.has(i) || t === 'father') return;
    const d = x === undefined || z === undefined ? i : Math.hypot(t[0] - x, t[1] - z);
    if (d < bestD) {
      best = t;
      bestD = d;
    }
  });
  return best;
}

/** The current step's E-press target in reach, if any (drives the E prompt). */
export function storyActAt(run: StoryRun, x: number, z: number): string | null {
  const s = currentStep(run);
  if (!s.act) return null;
  const near = s.targets.some((t, i) => !run.done.has(i) && t !== 'father' && Math.hypot(t[0] - x, t[1] - z) < s.reach);
  return near ? s.act : null;
}

/** 0 far away … 1 right there. Drives the "메에" hint while searching for the lost sheep. */
export function warmth(distance: number): number {
  return Math.min(1, Math.max(0, 1 - distance / 120));
}

export const FATHER_SPEED = 11;
/** The father runs to meet the walker and stops just in front. */
export function updateFather(f: Point, me: Point, dt: number, speed = FATHER_SPEED): Point {
  const dx = me[0] - f[0];
  const dz = me[1] - f[1];
  const d = Math.hypot(dx, dz);
  const stop = 1.6;
  if (d <= stop) return f;
  const move = Math.min(d - stop, speed * dt);
  return [f[0] + (dx / d) * move, f[1] + (dz / d) * move];
}

/**
 * Animals (or the donkey) trailing the walker like beads on a string: each keeps at most `gap`
 * behind the one in front, so the line bends along the way the walker went.
 */
export function followChain(chain: Point[], leader: Point, gap = 2.4): Point[] {
  const out: Point[] = [];
  let prev = leader;
  for (const p of chain) {
    const dx = p[0] - prev[0];
    const dz = p[1] - prev[1];
    const d = Math.hypot(dx, dz);
    const q: Point = d > gap ? [prev[0] + (dx / d) * gap, prev[1] + (dz / d) * gap] : p;
    out.push(q);
    prev = q;
  }
  return out;
}

/** Clock value of the next time the day reaches `phase` (0 midnight, 0.5 noon). */
export function nextPhase(clock: number, phase: number, dayLength: number): number {
  const base = Math.floor(clock / dayLength) * dayLength;
  const at = base + phase * dayLength;
  return at > clock ? at : at + dayLength;
}
