/**
 * The three stories after the morning by the lake: neighbours who suddenly understand each other, a
 * door that opens by itself, and a city without night on the plaza where the first story began.
 * Only places and steps; the rules are in acts-play.ts, the scenes in acts-view.ts.
 */
import { LANG, tr } from './lang';
import type { ChapterDef, ChapterKey } from './story';

type Point = [number, number];

/** 오순절 아침: friends sitting in a ring, a free place in it, and five neighbours from far away. */
export const RING: Point = [74, 721];
export const RING_SEAT: Point = [70.4, 721];
export interface Neighbour {
  at: Point;
  /** The greeting of the place they come from. */
  hello: string;
  /** What they say once they understand. */
  glad: string;
}
export const FAR_FRIENDS: Neighbour[] = [
  // In English the first neighbour would already be understood, so this one speaks Korean.
  { at: [62, 712], hello: LANG === 'en' ? '안녕!' : 'Hello!', glad: tr('어? 다 알아듣겠어요!') },
  { at: [60, 724], hello: '¡Hola!', glad: tr('우리 고향 말이에요!') },
  { at: [66, 733], hello: 'Bonjour!', glad: tr('제 말도 들려요?') },
  { at: [80, 733], hello: '你好!', glad: tr('이제 친구네요!') },
  { at: [87, 724], hello: 'Merhaba!', glad: tr('정말 반가워요!') },
];

/** 저절로 열린 문: a walled yard on the east shore with a cell at its far end and a gate to the west. */
export const YARD = { x0: 131, x1: 156, z0: 669.5, z1: 684.5, z: 677, cell: 148, open: 2 } as const;
export const CELL_SPOT: Point = [152, YARD.z];
/** Here the gate opens by itself. */
export const GATE_NEAR: Point = [YARD.x0 + 4.5, YARD.z];
export const STREET: Point = [112, 680];
export const FRIENDS_DOOR: Point = [78, 683.2];

/** 새 하늘과 새 땅: twelve gates around the plaza, the water from the fountain, three who are sad. */
export const GATE_COUNT = 12;
export const GATE_RING = 19;
export const CITY_GATES: Point[] = Array.from({ length: GATE_COUNT }, (_, i) => {
  const a = ((i + 0.5) / GATE_COUNT) * Math.PI * 2;
  return [Math.cos(a) * GATE_RING, Math.sin(a) * GATE_RING];
});
/** The way the river runs, between the benches and the animals of the first story. */
export const RIVER = { turn: (193 * Math.PI) / 180, from: 4.4, to: 12.6, half: 0.9 } as const;
export const RIVER_SPOT: Point = [-6.2, 1.6];
export const SAD: Point[] = [
  [8.6, 4.4],
  [2.6, -9.6],
  [-3.4, 9.2],
];

export const ACTS: ChapterDef[] = [
  {
    key: 'pentecost', emoji: '🕊️', title: tr('오순절 아침'), motif: tr('사도행전 2장'), time: 'day', extra: true,
    start: [62, 702],
    intro: tr('친구들이 한자리에 둘러앉아 무언가를 기다려요. 빈자리에 함께 앉아 볼까요?'),
    outro: tr('탑에서 흩어졌던 말들이 다시 이어졌어요. 말은 저마다 달라도 그날은 모두 알아들었어요.'),
    steps: [
      { targets: [RING_SEAT], reach: 2.8, act: tr('🤲 함께 앉기'), hint: tr('둘러앉은 친구들 사이 빈자리로 가요'), effect: 'flames' },
      {
        targets: FAR_FRIENDS.map((f) => f.at), reach: 3.2, act: tr('👋 인사하기'), wait: 5.5, each: 'greet', effect: 'all-hear',
        hint: tr('내 말이 이웃의 인사와 같아질 때 인사해요'),
      },
      { targets: [RING_SEAT], reach: 2.8, act: tr('🍞 빵 나누기'), hint: tr('모두 함께 둘러앉아 빵을 나눠요'), effect: 'one-table' },
    ],
  },
  {
    key: 'freed', emoji: '🗝️', title: tr('저절로 열린 문'), motif: tr('사도행전 12장'), time: 'night', extra: true,
    start: [124, 677],
    intro: tr('베드로가 억울하게 갇힌 밤이에요. 친구들은 한집에 모여 밤새 베드로를 걱정하고 있어요.'),
    outro: tr('단단한 쇠문은 저절로 열렸는데, 제일 늦게 열린 건 반가움에 들뜬 친구 집 문이었어요.'),
    steps: [
      { targets: [CELL_SPOT], reach: 3, act: tr('💡 일어나기'), wait: 2.5, hint: tr('깜깜한 방에 빛이 들어왔어요'), effect: 'unchained' },
      { targets: [GATE_NEAR], reach: 2, hint: tr('코 고는 동안만 살금살금 걸어요'), effect: 'gate-opens' },
      { targets: [STREET], reach: 5, hint: tr('빛을 따라 밤길로 나가요'), effect: 'light-gone' },
      { targets: [FRIENDS_DOOR, FRIENDS_DOOR, FRIENDS_DOOR], reach: 2.8, act: tr('🚪 두드리기'), hint: tr('불 켜진 친구 집 문을 두드려요'), each: 'rap', effect: 'come-out' },
    ],
  },
  {
    key: 'newcity', emoji: '🌇', title: tr('새 하늘과 새 땅'), motif: tr('요한계시록 21~22장'), time: 'night', extra: true,
    start: [-9, 11],
    intro: tr('첫 빛이 켜졌던 광장으로 돌아왔어요. 하늘에서 빛나는 도시가 내려와요. 열두 문을 달려 지나가 보세요.'),
    outro: tr('다시는 밤이 없고 눈물도 없어요. 이야기는 처음 빛이 켜졌던 그 자리에서 끝나요.'),
    steps: [
      { targets: CITY_GATES, reach: 2.6, hint: tr('빛나는 문을 하나씩 지나가요'), each: 'pearl', effect: 'gates-open' },
      { targets: [RIVER_SPOT], reach: 2.8, act: tr('💧 물길 열기'), wait: 1, hint: tr('분수에서 물길을 열어요'), effect: 'river' },
      { targets: SAD, reach: 2.8, act: tr('🍃 잎 건네기'), wait: 3, hint: tr('슬퍼하는 이웃에게 나뭇잎을 건네요'), each: 'leaf', effect: 'no-night' },
    ],
  },
];
export const ACT_KEYS: readonly ChapterKey[] = ACTS.map((c) => c.key);
/** The walls of the yard; the way through the cell and the gate stays open for whoever walks by. */
export const YARD_BOXES = [
  { x: (YARD.x0 + YARD.x1) / 2, z: YARD.z0, hx: (YARD.x1 - YARD.x0) / 2, hz: 0.4 },
  { x: (YARD.x0 + YARD.x1) / 2, z: YARD.z1, hx: (YARD.x1 - YARD.x0) / 2, hz: 0.4 },
  { x: YARD.x1, z: YARD.z, hx: 0.4, hz: (YARD.z1 - YARD.z0) / 2 },
  ...[YARD.x0, YARD.cell].flatMap((x) =>
    [-1, 1].map((s) => {
      const half = (YARD.z1 - YARD.z0) / 2;
      return { x, z: YARD.z + (s * (half + YARD.open)) / 2, hx: 0.4, hz: (half - YARD.open) / 2 };
    }),
  ),
];
