/**
 * Three more ways to walk: four friends who go in by the roof, a road walked by ear, and a ship held
 * against the waves. Only places and steps; the rules are in ways-play.ts, the scenes in ways-view.ts.
 */
import { insideCoast } from './island';
import { tr } from './lang';
import type { ChapterDef, ChapterKey } from './story';

type Point = [number, number];

/** 지붕을 연 친구들: a flat-roofed house west of the pond, its door to the east, steps on its south side. */
export const FULL_HOUSE = { x: -98, z: 690, hx: 4.5, hz: 3.8, high: 3.3 } as const;
export const SICK_MAT: Point = [-83, 701];
export const CROWD_EDGE: Point = [-86, 690];
export const ROOF_STEPS: Point = [-91.4, 696.4];
export const ROOF_HOLE: Point = [-98.4, 689.8];
/** Where the four stand around the hole; the walker is the first. */
export const ROOF_CORNERS: Point[] = [[2.2, 1.9], [2.2, -1.9], [-2.2, -1.9], [-2.2, 1.9]].map(([x, z]) => [ROOF_HOLE[0] + x, ROOF_HOLE[1] + z] as Point);
export const HOUSE_DOOR: Point = [-87.6, 690];

/** 눈부신 길: the road east of the village, where the voice stops to call, and a house at its end. */
export const BRIGHT_SPOT: Point = [96, 651];
export const CALLS: Point[] = [
  [102, 657],
  [109, 648],
  [117, 656],
  [125, 648],
  [133, 647],
];
export const STRAIGHT_HOUSE = { x: 141, z: 647, hx: 3.4, hz: 3.2 } as const;
export const REST_MAT: Point = [134.4, 647];
export const WARY: Point[] = [
  [121, 660],
  [121, 649],
  [129, 656],
];

/** 바울의 배: from the village's east shore, over the open sea, to the south shore of the city island. */
export const VOYAGE_PIER: Point = [151, 627];
export const HELM: Point = [244.4, 545];
export const DECK_TABLE: Point = [250, 545.6];
export const BEACH: Point = [268, 401];
/** The spot on the south shore, so far inside the water line. */
export function brink(x: number, inside: number): Point {
  let z = 380;
  while (insideCoast(x, z) > inside) z += 0.25;
  return [x, z];
}
export const SWIMMERS: Point[] = [254, 263, 274, 283].map((x) => brink(x, 4));
export const BONFIRE: Point = [268, 391];
/** Where the walker kneels to add wood: beside the fire, not in it. */
export const FIRESIDE: Point = [BONFIRE[0] - 3, BONFIRE[1]];
export const WOOD = 3;

export const WAYS: ChapterDef[] = [
  {
    key: 'roof', emoji: '🪢', title: tr('지붕을 연 친구들'), motif: tr('마가복음 2장'), time: 'day', extra: true,
    start: [-78, 706],
    intro: tr('걷지 못하는 친구를 꼭 데려가고 싶은 집이 있어요. 셋이 자리를 들고 한 사람을 더 기다려요.'),
    outro: tr('친구는 누워 온 자리를 제 손으로 들고 걸어 나왔어요. 지붕은 다 함께 고쳤답니다.'),
    steps: [
      { targets: [SICK_MAT], reach: 3, act: tr('🤝 함께 들기'), hint: tr('친구가 누운 자리로 가요'), effect: 'lift-mat' },
      { targets: [CROWD_EDGE], reach: 3, hint: tr('자리를 들고 집 앞으로 가요'), effect: 'packed' },
      { targets: [ROOF_STEPS], reach: 3, act: tr('🪜 지붕에 오르기'), hint: tr('집 옆 계단으로 가요'), effect: 'up-roof' },
      { targets: [ROOF_HOLE, ROOF_HOLE, ROOF_HOLE], reach: 6, act: tr('🧱 지붕 걷어내기'), wait: 1.2, hint: tr('지붕을 조심조심 걷어 내요'), each: 'tile', effect: 'hole' },
      { targets: [ROOF_HOLE], reach: 6, held: true, hint: tr('줄 네 개를 고르게 풀어 친구를 내려요'), effect: 'let-down' },
      { targets: [HOUSE_DOOR], reach: 3.4, act: tr('🙌 함께 기뻐하기'), wait: 4.5, hint: tr('문 앞에서 친구를 맞아요'), effect: 'walks-out' },
    ],
  },
  {
    key: 'damascus', emoji: '☀️', title: tr('눈부신 길'), motif: tr('사도행전 9장'), time: 'day', extra: true,
    start: [84, 651],
    intro: tr('사울은 마음이 단단히 굳은 사람이에요. 이웃들은 그가 온다는 말만 들어도 겁을 내요. 길을 따라 걸어 봐요.'),
    outro: tr('모두가 피하던 사람을 먼저 "형제"라고 부른 이웃이 있었어요. 그날부터 사울의 길이 바뀌었어요.'),
    steps: [
      { targets: [BRIGHT_SPOT], reach: 3.4, hint: tr('길을 따라 동쪽으로 걸어요'), effect: 'blinded' },
      { targets: ['father'], reach: 7, held: true, hint: tr('목소리가 들리는 쪽으로 걸어요'), effect: 'led' },
      { targets: [REST_MAT], reach: 3.6, act: tr('🤲 조용히 기다리기'), hint: tr('손에 닿는 자리에 앉아요'), effect: 'three-nights' },
      { targets: [REST_MAT], reach: 3.6, act: tr('🤝 손 잡기'), wait: 6.5, hint: tr('누군가 찾아와 손을 내밀어요'), effect: 'sees' },
      { targets: WARY, reach: 2.8, act: tr('👋 인사하기'), wait: 3, hint: tr('겁내던 이웃들에게 먼저 인사해요'), each: 'meet-again', effect: 'new-name' },
    ],
  },
  {
    key: 'voyage', emoji: '⛵', title: tr('바울의 배'), motif: tr('사도행전 27~28장'), time: 'dusk', extra: true,
    start: [139, 630], ashore: BEACH,
    intro: tr('먼 바다를 건너는 배가 떠나요. 바울은 날씨가 걱정이에요. 바닷가로 가 함께 배를 타 봐요.'),
    outro: tr('배는 부서졌지만 한 사람도 잃지 않았어요. 처음 보는 섬 사람들이 불을 피워 맞아 주었어요.'),
    steps: [
      { targets: [VOYAGE_PIER], reach: 3, act: tr('⛵ 배에 타기'), hint: tr('동쪽 바닷가의 큰 배로 가요'), effect: 'aboard' },
      { targets: [HELM], reach: 2.8, act: tr('☸️ 키 잡기'), wait: 2.5, hint: tr('배 뒤쪽에서 키를 잡아요'), effect: 'gale', zone: 'gale' },
      { targets: [HELM], reach: 40, held: true, hidden: true, hint: tr('뱃머리를 파도 쪽으로 지켜요'), effect: 'rode-out', zone: 'gale' },
      { targets: [DECK_TABLE], reach: 2.8, act: tr('🍞 빵 나누기'), wait: 2, hint: tr('지친 사람들과 빵을 나눠요'), effect: 'courage', zone: 'gale' },
      { targets: SWIMMERS, reach: 3, act: tr('🤝 손 잡아 주기'), wait: 2, hint: tr('물가로 헤엄쳐 온 사람들을 도와요'), each: 'ashore-one', effect: 'all-ashore' },
      { targets: Array.from({ length: WOOD }, () => FIRESIDE), reach: 3.4, act: tr('🪵 장작 넣기'), hint: tr('추위에 떠는 사람들을 위해 불을 피워요'), each: 'log', effect: 'islanders' },
    ],
  },
];
export const WAY_KEYS: readonly ChapterKey[] = WAYS.map((c) => c.key);
export const WAY_BOXES = [FULL_HOUSE, STRAIGHT_HOUSE].map(({ x, z, hx, hz }) => ({ x, z, hx, hz }));
