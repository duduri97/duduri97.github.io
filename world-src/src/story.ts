/**
 * Twenty-seven short chapters inspired by well-known Bible stories, retold on the two islands and
 * numbered in the order they are told (ORDER). Any of them can be played at any time.
 * Plain state machines like missions.ts, so they are unit-tested without WebGL; main.ts
 * draws the scenes and feeds in the walker position, E presses and the father's position.
 *
 * The lines are written for this world; no translation text is quoted. Each chapter ends with
 * one line naming the chapter it is based on.
 */
import { LANG, T, tr } from './lang';
import { BRIDGE, SEA_PATH, type ZoneKey } from './island';
import { HEAVES } from './spring-play';
import { ACTS, YARD_BOXES } from './story-acts';
import { WAYS, WAY_BOXES } from './story-ways';
import { GATE_Z } from './village';

export { SEA_PATH, ZONES, isSeaPathOpen, seaPathInside, setSeaPathOpen, setStoryZone, storyZone } from './island';

export type ChapterKey = 'creation' | 'noah' | 'sea' | 'cana' | 'bread' | 'samaritan' | 'sheep' | 'home' | 'zacchaeus' | 'water' | 'jonah' | 'sower' | 'babel' | 'joseph' | 'star' | 'elijah' | 'nehemiah' | 'david' | 'emmaus' | 'shore' | 'ruth' | 'dawn' | 'pentecost' | 'freed' | 'newcity' | 'roof' | 'damascus' | 'voyage';
export type StoryEffect =
  | 'create' | 'rest'
  | 'gather' | 'rainbow'
  | 'sea-open' | 'sea-close'
  | 'draw' | 'pour' | 'wine' | 'wedding'
  | 'share' | 'baskets'
  | 'bandage' | 'mount' | 'inn'
  | 'carry' | 'fold'
  | 'father-run' | 'embrace' | 'feast'
  | 'blocked' | 'climb' | 'see' | 'down' | 'welcome' | 'repay' | 'fourfold'
  | 'sail' | 'calm' | 'ashore'
  | 'storm' | 'swallow' | 'lamp' | 'three-days' | 'spit' | 'city'
  | 'sow' | 'sown' | 'field' | 'reap' | 'harvest'
  | 'brick' | 'babble' | 'scatter'
  | 'stored' | 'shared' | 'give' | 'reunion'
  | 'wake' | 'news' | 'knock' | 'no-room' | 'star' | 'days-later' | 'follow-star' | 'gift' | 'starry'
  | 'bread-rest' | 'cave' | 'whisper' | 'mantle'
  | 'together' | 'stone' | 'mock' | 'watch' | 'watched' | 'rampart' | 'door' | 'fifty-two'
  | 'harp' | 'song' | 'peace' | 'bow'
  | 'vigil' | 'daybreak' | 'empty'
  | 'set-out' | 'evening' | 'come-in' | 'known' | 'told'
  | 'cast-off' | 'empty' | 'stranger' | 'catch' | 'heave' | 'landed' | 'fish' | 'breakfast'
  | 'ask' | 'gleaned' | 'beat' | 'measure' | 'home'
  | 'flames' | 'greet' | 'all-hear' | 'one-table'
  | 'unchained' | 'gate-opens' | 'light-gone' | 'rap' | 'come-out'
  | 'pearl' | 'gates-open' | 'river' | 'leaf' | 'no-night'
  | 'lift-mat' | 'packed' | 'up-roof' | 'tile' | 'hole' | 'let-down' | 'walks-out'
  | 'blinded' | 'led' | 'three-nights' | 'sees' | 'meet-again' | 'new-name'
  | 'aboard' | 'gale' | 'rode-out' | 'courage' | 'ashore-one' | 'all-ashore' | 'log' | 'islanders';
type Point = [number, number];

export interface StoryStep {
  /** Spots to reach (any order); 'father' follows whoever is on the move: the father, the light, the reapers. */
  targets: (Point | 'father')[];
  reach: number;
  /** When set, the walker presses E at the spot; the label shows on the prompt. */
  act?: string;
  /** A label for each target, when the places have different names. */
  acts?: string[];
  /** Other places where E does something (a wrong pick, one more sack) without finishing the step. */
  others?: { at: Point; act: string }[];
  /** Seconds after the step begins before E works, so what just happened can be seen. */
  wait?: number;
  /** Being there is not enough: the step ends when `ok` says so (standing still and listening). */
  held?: boolean;
  /** Not shown on the minimap or as a pin (the walker searches). */
  hidden?: boolean;
  hint: string;
  /** Emitted for every target done in this step. */
  each?: StoryEffect;
  /** Emitted when the step is complete. */
  effect?: StoryEffect;
  /** The place out at sea this step is played in; the walker is moved there (or back ashore). */
  zone?: ZoneKey;
}

export interface ChapterDef {
  key: ChapterKey;
  emoji: string;
  title: string;
  /** The Bible chapter it is based on, shown at the end. */
  motif: string;
  /** Time of day the chapter wants; the clock fast-forwards there when it starts. */
  time: 'any' | 'night' | 'dusk' | 'before-dawn' | 'day';
  start: Point;
  intro: string;
  outro: string;
  steps: StoryStep[];
  /** Where the walker lands when the place out at sea closes, if not at the start. */
  ashore?: Point;
  /** Its scene is put back by itself when it starts and lingers a little when it ends. */
  extra?: boolean;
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
    key: 'creation', emoji: '✨', title: tr('처음 이레'), motif: tr('창세기 1장'), time: 'night',
    start: CREATION_SPOT,
    intro: tr('아무것도 없는 깜깜한 밤. 분수 앞에서 E를 일곱 번 눌러 하루씩 채워 보세요.'),
    outro: tr('보기에 참 좋았어요. 일곱째 날에는 모두 쉬었어요.'),
    steps: [
      { targets: [0, 1, 2, 3, 4, 5, 6].map(() => CREATION_SPOT), reach: 3, act: tr('✨ 다음 날'), hint: tr('분수 앞에서 하루씩 채워요'), each: 'create', effect: 'rest' },
    ],
  },
  {
    key: 'noah', emoji: '🌈', title: tr('노아의 방주'), motif: tr('창세기 6~9장'), time: 'any',
    start: NOAH_START,
    intro: tr('하늘이 어두워지고 비가 오기 시작해요. 섬 곳곳의 동물을 한 쌍씩 찾아 서쪽 바닷가의 큰 배로 데려가요.'),
    outro: tr('비가 그치고 하늘에 무지개가 떴어요. 다시는 물로 땅을 덮지 않겠다는 약속이에요.'),
    steps: [
      { targets: NOAH_ANIMALS, reach: 3.5, hint: tr('동물을 한 쌍씩 찾아요'), each: 'gather' },
      { targets: [ARK_DOOR], reach: 4, act: tr('🚪 방주에 태우기'), hint: tr('서쪽 바닷가의 방주로 데려가요'), effect: 'rainbow' },
    ],
  },
  {
    key: 'sea', emoji: '🌊', title: tr('홍해를 건너다'), motif: tr('출애굽기 14장'), time: 'any',
    start: [SEA_PATH.x, 394],
    intro: tr('앞은 바다, 뒤로는 쫓아오는 사람들. 바닷가 끝에서 지팡이를 높이 들어 보세요.'),
    outro: tr('모두 마른 땅을 밟고 건넜어요. 뒤에서 바다가 다시 닫혀요.'),
    steps: [
      { targets: [SEA_STAFF], reach: 3, act: tr('🪄 지팡이 들기'), hint: tr('바닷가 끝에서 지팡이를 들어요'), effect: 'sea-open' },
      { targets: [SEA_END], reach: 4, hint: tr('갈라진 바닷길로 건너편 마을까지'), effect: 'sea-close' },
    ],
  },
  {
    key: 'cana', emoji: '🫙', title: tr('가나의 혼인잔치'), motif: tr('요한복음 2장'), time: 'any',
    start: [-52, 645],
    intro: tr('연못가에서 혼례 잔치가 한창인데 마실 것이 떨어졌어요. 연못에서 물을 길어 돌항아리 여섯 개를 채워요.'),
    outro: tr('잔치를 맡은 이가 놀라요. "가장 좋은 것을 이제야 내놓다니!"'),
    steps: [
      { targets: [CANA_WELL], reach: 2.6, act: tr('🪣 물 긷기'), hint: tr('연못에서 물을 길어요'), effect: 'draw' },
      { targets: CANA_JARS.slice(0, 2), reach: 1.9, act: tr('🫙 물 붓기'), hint: tr('항아리에 물을 부어요'), each: 'pour' },
      { targets: [CANA_WELL], reach: 2.6, act: tr('🪣 물 긷기'), hint: tr('연못에서 물을 더 길어요'), effect: 'draw' },
      { targets: CANA_JARS.slice(2, 4), reach: 1.9, act: tr('🫙 물 붓기'), hint: tr('항아리에 물을 부어요'), each: 'pour' },
      { targets: [CANA_WELL], reach: 2.6, act: tr('🪣 물 긷기'), hint: tr('마지막으로 물을 길어요'), effect: 'draw' },
      { targets: CANA_JARS.slice(4, 6), reach: 1.9, act: tr('🫙 물 붓기'), hint: tr('항아리를 가득 채워요'), each: 'pour', effect: 'wine' },
      { targets: [CANA_STEWARD], reach: 2.8, act: tr('🍷 맛보게 하기'), hint: tr('잔치를 맡은 이에게 한 잔 떠다 줘요'), effect: 'wedding' },
    ],
  },
  {
    key: 'bread', emoji: '🍞', title: tr('오병이어'), motif: tr('요한복음 6장'), time: 'any',
    start: [-6, 584],
    intro: tr('마당에 배고픈 이웃이 가득해요. 꼬마 별이가 도시락을 내밀어요. 떡 다섯 개와 물고기 두 마리.'),
    outro: tr('모두 배불리 먹고도 열두 바구니가 남았어요.'),
    steps: [
      { targets: BREAD_MATS, reach: 2.6, act: tr('🍞 나누기'), hint: tr('돗자리마다 떡과 물고기를 나눠요'), each: 'share' },
      { targets: [STORY_KID], reach: 3, act: tr('🧺 남은 것 모으기'), hint: tr('별이에게 돌아가 남은 것을 모아요'), effect: 'baskets' },
    ],
  },
  {
    key: 'samaritan', emoji: '🫏', title: tr('선한 사마리아인'), motif: tr('누가복음 10장'), time: 'dusk',
    start: [-8, 386],
    intro: tr('해 질 녘 돌다리 위에 다친 나그네가 쓰러져 있어요. 먼저 지나간 두 사람은 못 본 척 건너갔어요. 나귀와 함께 가 볼까요?'),
    outro: tr('주막 주인에게 엽전 두 닢을 맡겼어요. "모자라면 돌아올 때 더 갚을게요."'),
    steps: [
      { targets: [TRAVELLER], reach: 2.8, act: tr('🩹 상처 싸매기'), hint: tr('돌다리 위 나그네에게 가요'), effect: 'bandage' },
      { targets: [TRAVELLER], reach: 2.8, act: tr('🫏 나귀에 태우기'), hint: tr('나그네를 나귀에 태워요'), effect: 'mount' },
      { targets: [INN], reach: 2.8, act: tr('🪙 주막에 맡기기'), hint: tr('천천히 걸어 대문 안 주막까지'), effect: 'inn' },
    ],
  },
  {
    key: 'sheep', emoji: '🐑', title: tr('잃은 양 한 마리'), motif: tr('누가복음 15장'), time: 'night',
    start: [-7, 744],
    intro: tr('우리에 양이 아흔아홉 마리. 한 마리가 보이지 않아요. 등불을 들고 울음소리를 따라가 보세요.'),
    outro: tr('한 마리를 찾았어요. 온 마을이 함께 기뻐해요.'),
    steps: [
      { targets: [LOST_SHEEP], reach: 3, hidden: true, hint: tr('메에 소리가 커지는 쪽으로'), effect: 'carry' },
      { targets: [FOLD], reach: 4.5, hint: tr('양을 안고 우리로 돌아가요'), effect: 'fold' },
    ],
  },
  {
    key: 'home', emoji: '🏮', title: tr('돌아온 아들'), motif: tr('누가복음 15장'), time: 'before-dawn',
    start: [-3, 300],
    intro: tr('멀리 떠났던 아들이 집으로 돌아가요. 무슨 말을 해야 할지 몰라 걸음이 무거워요.'),
    outro: tr('아버지는 아무것도 묻지 않고 잔치를 열었어요.'),
    steps: [
      { targets: [HOMECOMING], reach: 6, hint: tr('돌다리를 건너 집으로'), effect: 'father-run' },
      { targets: ['father'], reach: 2.6, hint: tr('아버지가 달려와요'), effect: 'embrace' },
      { targets: [FEAST], reach: 4, hint: tr('아버지와 함께 마당으로'), effect: 'feast' },
    ],
  },
];

/* ---------------------------------------------------- extra stories */

/** 삭개오: behind the crowd on the lane, the foot of the zelkova, his gate, four neighbours. */
export const CROWD_BACK: Point = [14.6, 598];
export const TREE_FOOT: Point = [13, 592.4];
/** Where the walker stands after each bough (world x, height above the ground, z). */
export const BOUGHS: [number, number, number][] = [
  [15.1, 1.5, 590.6],
  [11.2, 3, 591.2],
  [13.2, 4.6, 593.6],
];
export const ZAC_GATE: Point = [26, 602.4];
export const NEIGHBOURS: Point[] = [
  [12.5, 602.6],
  [16, 602.9],
  [19.5, 602.6],
  [31.5, 602.8],
];
/** 물 위를 걷다: the boat on the west shore, the light far out on the water. */
export const BOAT_DOCK: Point = [-127.5, 668];
export const SEA_LIGHT: Point = [-240, 668];
export const SEA_BOAT: Point = [-172, 668];
/** 요나: the pier on the city island's east coast, the bow where the fish waits, three lamps, the edge of the city. */
export const JONAH_PIER: Point = [419, -150];
export const JONAH_FISH: Point = [491, -150];
export const BELLY_LAMPS: Point[] = [
  [410, 671.5],
  [420, 664.5],
  [430, 671.5],
];
export const BELLY_HEART: Point = [436, 668];
export const CITY: Point = [309, -105];

/** 씨 뿌리는 사람: four kinds of ground behind the village; only one lets the seed live. */
export interface Soil {
  key: 'path' | 'rock' | 'thorn' | 'good';
  at: Point;
  act: string;
  /** What becomes of the seed there. */
  fate: string;
}
export const SOILS: Soil[] = [
  { key: 'path', at: [-60, 727], act: tr('🌱 길가에 심기'), fate: tr('🐦 단단한 길이라 씨가 묻히지 않아요. 새들이 와서 먹어 버렸어요') },
  { key: 'rock', at: [-36, 727], act: tr('🌱 돌밭에 심기'), fate: tr('🪨 싹은 금방 나지만 흙이 얕아요. 해가 뜨자 말라 버려요') },
  { key: 'good', at: [-60, 744], act: tr('🌱 흙밭에 심기'), fate: tr('🌱 부드럽고 깊은 흙이에요. 천천히, 튼튼하게 자라요') },
  { key: 'thorn', at: [-36, 744], act: tr('🌱 덤불에 심기'), fate: tr('🌿 가시덤불이 함께 자라 싹을 덮어 버려요') },
];
export const GOOD_SOIL = SOILS[2];
export const SOIL_REACH = 4.5;
export const SHEAVES: Point[] = [
  [-63, 742.5],
  [-60, 746.5],
  [-57, 742.5],
];
/** 바벨탑: the tower on the south-west shore, where the crane is worked, and who says what afterwards. */
export const BABEL: Point = [-150, 402];
export const BABEL_SPOT: Point = [-150, 416];
export const BABEL_FLOORS = 6;
export const GROUPS: { at: Point; hello: string }[] = [
  { at: [-165, 411], hello: tr('안녕!') },
  // In English the first group says Hello!, so this one greets in Korean.
  { at: [-150, 422], hello: LANG === 'en' ? '안녕!' : 'Hello!' },
  { at: [-135, 409], hello: '¡Hola!' },
];
/** 별을 따라서: the shepherds' field, three gates to knock at, the stable at the east end, the village gate. */
export const SHEPHERDS: Point[] = [
  [-42, 764],
  [-49, 758],
  [-37, 772],
];
export const DOORS: Point[] = [
  [-26, 683.2],
  [26, 676.8],
  [52, 683.2],
];
export const STABLE: Point = [125, 612];
export const MANGER: Point = [120.4, 612];
export const STABLE_FRONT: Point = [116, 612];
export const CARAVAN_MEET: Point = [0, 548];
export const GIFTS: { at: Point; act: string }[] = [
  { at: [116.6, 609], act: tr('🪙 황금 놓기') },
  { at: [116, 612], act: tr('🌿 유향 놓기') },
  { at: [116.6, 615], act: tr('🏺 몰약 놓기') },
];
/** 엘리야: bread under a lone tree at the foot of the lookout hill, a cave near the top, a farmer below. */
export const BROOM_TREE: Point = [157.2, -115.4];
export const BREAD_SPOT: Point = [160, -114];
export const CAVE: Point = [173, -204];
export const CAVE_FRONT: Point = [173, -195];
export const ELISHA: Point = [212.8, -153];
export const ELISHA_FRONT: Point = [210.4, -154];
/** 느헤미야: a wall with a gate at the west end of the campus, four gaps in it, two watch fires. */
export const RAMPART = { x: -72, z0: -83, z1: -27, gate: -55, open: 3.2 } as const;
export const WALL_GAPS: Point[] = [-70.5, -63, -47, -39.5].map((z) => [RAMPART.x + 3.6, z] as Point);
export const WALL_CALL: Point = [-64, -55];
export const WATCH_FIRES: Point[] = [
  [-65.6, -58.8],
  [-65.6, -51.2],
];
export const GATE_POSTS: Point[] = [
  [-69, -57.4],
  [-69, -52.6],
];
/** 다윗: a harp under the cherry tree, and the king's pavilion east of the plaza, and the place to play in front of it. */
export const PAVILION = { x: 62, z: 6, hx: 4.5, hz: 4.5 } as const;
export const HARP_TREE: Point = [70.4, -8];
export const HARP_SPOT: Point = [70.4, 6];
export const KING: Point = [63.4, 6];
/** 고요한 새벽: a garden east of the main lane, the door in the hill facing west, a place to wait before it. */
export const TOMB: Point = [32, 643];
export const DAWN_SEAT: Point = [19, 643];
export const DAWN_DOOR: Point = [26, 643];
/** 엠마오: from the village gate over the stone bridge to a small house on the city's south shore. */
export const EMMAUS_FRIEND: Point = [0, 560];
export const EMMAUS_ROAD: Point[] = [
  [0, 556],
  [0, 400],
  [-10, 393.5],
  [-27, 391],
];
export const EMMAUS_HOUSE: Point = [-34, 382];
export const EMMAUS_DOOR: Point = [-29.5, 389.6];
export const EMMAUS_BOARD: Point = [-34, 391];
export const EMMAUS_TABLE: Point = [-34, 393.4];
/** The friends they run back to. */
export const GATHERED: Point = [0, 564];
/** 물가의 아침: the east shore; the two sides of the boat, bow toward the land (left is south). */
export const SHORE_DOCK: Point = [109, 742];
export const SIDES: [Point, Point] = [
  [151, 744.2],
  [151, 739.8],
];
export const NET_SPOT: Point = [107.5, 745];
export const SHORE_FIRE: Point = [100, 750];
export const SHORE_SEAT: Point = [98, 748.2];
/** 룻: a barley field in rows on the south-west of the campus, reaped from the north; a mat, and Naomi waiting by the path. */
export const FIELD_ROWS = { x0: -66, x1: -36, z: [59, 64, 69, 74, 79] } as const;
export const FIELD: Point[] = [
  ...FIELD_ROWS.z.flatMap((z, i): Point[] => (i % 2 ? [[FIELD_ROWS.x1, z], [FIELD_ROWS.x0, z]] : [[FIELD_ROWS.x0, z], [FIELD_ROWS.x1, z]])),
  // Back along the edge to where they began.
  [-32, 79],
  [-32, 56.5],
  [FIELD_ROWS.x0, FIELD_ROWS.z[0]],
];
export const FOREMAN: Point = [-72, 57];
export const THRESH: Point = [-39, 54];
export const NAOMI: Point = [-68, 34];
/** Solid only while the story journey is on: tower, storehouse, stable, manger, lone tree, cave, the king's pavilion, the wall, the garden's hill, a house and its table, the walled yard. */
export const STORY_BOXES = [
  { x: -150, z: 402, hx: 4.9, hz: 4.9 },
  { x: 120, z: 382, hx: 5.6, hz: 3.2 },
  { x: 124.8, z: 612, hx: 3.6, hz: 5 },
  { x: 120.4, z: 612, hx: 0.8, hz: 1.3 },
  { x: BROOM_TREE[0], z: BROOM_TREE[1], hx: 0.5, hz: 0.5 },
  { x: CAVE[0], z: CAVE[1], hx: 5.4, hz: 4 },
  { x: EMMAUS_HOUSE[0], z: EMMAUS_HOUSE[1], hx: 4.6, hz: 3.2 },
  { x: EMMAUS_BOARD[0], z: EMMAUS_BOARD[1], hx: 1.3, hz: 0.7 },
  PAVILION,
  { x: TOMB[0], z: TOMB[1], hx: 3.6, hz: 4.8 },
  { x: RAMPART.x, z: (RAMPART.z0 + RAMPART.gate - RAMPART.open) / 2, hx: 0.6, hz: (RAMPART.gate - RAMPART.open - RAMPART.z0) / 2 },
  { x: RAMPART.x, z: (RAMPART.z1 + RAMPART.gate + RAMPART.open) / 2, hx: 0.6, hz: (RAMPART.z1 - RAMPART.gate - RAMPART.open) / 2 },
  ...YARD_BOXES,
  ...WAY_BOXES,
];
/** 요셉의 창고: the storehouse on the south-east shore, the scale and the bell in front, the brothers. */
export const STOREHOUSE: Point = [120, 382];
export const GRAIN_SCALE: Point = [115, 394];
export const YEAR_BELL: Point = [125, 394];
export const BROTHERS: Point[] = [
  [106, 400],
  [109, 404],
  [113, 407],
];

export const EXTRAS: ChapterDef[] = [
  {
    key: 'zacchaeus', emoji: '🌳', title: tr('삭개오'), motif: tr('누가복음 19장'), time: 'dusk', extra: true,
    start: [15, 578],
    intro: tr('귀한 손님이 등불 행렬과 함께 마을을 지나간대요. 키 작은 삭개오도 꼭 보고 싶어요.'),
    outro: tr('가진 것을 나누고, 속여 받은 것은 네 배로 갚았어요. 온 집에 웃음이 돌아왔어요.'),
    steps: [
      { targets: [CROWD_BACK], reach: 2.4, hint: tr('구경꾼들 뒤로 가 봐요'), effect: 'blocked' },
      { targets: [TREE_FOOT, TREE_FOOT, TREE_FOOT], reach: 4, act: tr('🌳 가지 딛고 오르기'), hint: tr('느티나무에 올라가요'), each: 'climb', effect: 'see' },
      { targets: [TREE_FOOT], reach: 4, act: tr('👇 내려가기'), hint: tr('행렬이 나무 아래 멈췄어요'), effect: 'down' },
      { targets: [ZAC_GATE], reach: 2.8, act: tr('🚪 집으로 모시기'), hint: tr('손님을 집으로 모셔요'), effect: 'welcome' },
      { targets: NEIGHBOURS, reach: 2, act: tr('🪙 네 배로 갚기'), hint: tr('이웃에게 엽전을 돌려줘요'), each: 'repay', effect: 'fourfold' },
    ],
  },
  {
    key: 'water', emoji: '🌊', title: tr('물 위를 걷다'), motif: tr('마태복음 14장'), time: 'night', extra: true,
    start: [-116, 668],
    intro: tr('바람 부는 밤, 배를 타고 호수로 나가요. 저 멀리 물 위에 빛이 보여요.'),
    outro: tr('바람이 멎고 물결이 잔잔해졌어요. 모두 무사히 뭍으로 돌아왔어요.'),
    steps: [
      { targets: [BOAT_DOCK], reach: 3, act: tr('⛵ 배에 타기'), hint: tr('서쪽 바닷가의 배로 가요'), effect: 'sail' },
      { targets: [SEA_LIGHT], reach: 4, hint: tr('불빛을 바라보며 물 위를 걸어요'), effect: 'calm', zone: 'water' },
      { targets: [SEA_BOAT], reach: 5, act: tr('⛵ 배에 오르기'), hint: tr('바람이 멎었어요. 함께 배로 돌아가요'), effect: 'ashore', zone: 'water' },
    ],
  },
  {
    key: 'jonah', emoji: '🐋', title: tr('요나와 큰 물고기'), motif: tr('요나 1~3장'), time: 'any', extra: true,
    start: [406, -150],
    intro: tr('가라는 곳 말고 반대쪽으로 가는 배를 탔어요. 그런데 하늘이 심상치 않아요.'),
    outro: tr('도시 사람들이 귀를 기울이고 마음을 돌이켰어요. 멀리 돌아왔지만 늦지 않았어요.'),
    steps: [
      { targets: [JONAH_PIER], reach: 3, act: tr('⛵ 배에 타기'), hint: tr('동쪽 바닷가의 배로 가요'), effect: 'storm' },
      { targets: [JONAH_FISH], reach: 2.6, act: tr('🐋 물고기 입속으로'), hint: tr('폭풍이 몰아쳐요! 뱃머리로 가요'), effect: 'swallow', zone: 'ship' },
      { targets: BELLY_LAMPS, reach: 2.4, act: tr('🏮 등불 켜기'), hint: tr('깜깜한 뱃속, 하루에 하나씩 등불을 켜요'), each: 'lamp', effect: 'three-days', zone: 'belly' },
      { targets: [BELLY_HEART], reach: 2.8, act: tr('🙏 마음 돌이키기'), hint: tr('가장 안쪽 빛으로 가요'), effect: 'spit', zone: 'belly' },
      { targets: [CITY], reach: 4, hint: tr('이번에는 가라는 도시로 걸어가요'), effect: 'city' },
    ],
  },
  {
    key: 'sower', emoji: '🌱', title: tr('씨 뿌리는 사람'), motif: tr('마태복음 13장'), time: 'any', extra: true,
    start: [-48, 718],
    intro: tr('마을 뒤 들판에 네 가지 땅이 있어요. 씨앗을 골고루 뿌리고 어떻게 되는지 지켜보세요.'),
    outro: tr('좋은 땅에 떨어진 씨는 백 배나 되는 열매를 맺었어요. 마음도 땅과 같대요.'),
    steps: [
      { targets: SOILS.map((s) => s.at), reach: SOIL_REACH, act: tr('🌱 심기'), acts: SOILS.map((s) => s.act), hint: tr('네 땅에 씨를 뿌려요'), each: 'sow', effect: 'sown' },
      {
        targets: [GOOD_SOIL.at], reach: SOIL_REACH, act: GOOD_SOIL.act, hidden: true, wait: 6, effect: 'field',
        others: SOILS.filter((s) => s !== GOOD_SOIL).map(({ at, act }) => ({ at, act })), hint: tr('남은 씨앗 한 줌, 어느 땅에 심을까요?'),
      },
      { targets: SHEAVES, reach: 2.2, act: tr('🌾 거두기'), wait: 4.5, hint: tr('이삭이 누렇게 익으면 거둬요'), each: 'reap', effect: 'harvest' },
    ],
  },
  {
    key: 'babel', emoji: '🧱', title: tr('바벨탑'), motif: tr('창세기 11장'), time: 'any', extra: true,
    start: [-128, 412],
    intro: tr('사람들이 모여 하늘에 닿는 탑을 쌓고 있어요. 흔들리는 벽돌이 탑 위에 올 때 E를 눌러 놓아 보세요.'),
    outro: tr('탑은 멈췄고, 사람들은 온 땅으로 흩어져 저마다의 말로 살아갔어요.'),
    steps: [
      { targets: Array.from({ length: BABEL_FLOORS }, () => BABEL_SPOT), reach: 3, act: tr('🧱 벽돌 놓기'), hint: tr('벽돌이 초록빛일 때 놓아요'), each: 'brick', effect: 'babble' },
      {
        targets: [GROUPS[0].at], reach: 3.2, act: tr('👋 인사하기'), hidden: true, wait: 3.5, effect: 'scatter',
        others: GROUPS.slice(1).map((g) => ({ at: g.at, act: tr('👋 인사하기') })), hint: tr('말이 통하는 이웃을 찾아요'),
      },
    ],
  },
  {
    key: 'joseph', emoji: '🏺', title: tr('요셉의 창고'), motif: tr('창세기 41~45장'), time: 'any', extra: true,
    start: [120, 403],
    intro: tr('일곱 해는 풍년, 그다음 일곱 해는 흉년이래요. 해마다 몇 자루를 모을지 저울에서 정하고 종을 쳐 보세요.'),
    outro: tr('창고 덕분에 모두 배고픈 해를 넘겼어요. 멀어졌던 형제들도 다시 만났어요.'),
    steps: [
      { targets: [YEAR_BELL], reach: 2.6, act: tr('🔔 종 치기'), others: [{ at: GRAIN_SCALE, act: tr('⚖️ 한 자루 더') }], hint: tr('저울에서 양을 정하고 종을 쳐요'), effect: 'stored' },
      { targets: [YEAR_BELL], reach: 2.6, act: tr('🔔 종 치기'), others: [{ at: GRAIN_SCALE, act: tr('⚖️ 한 자루 더') }], hint: tr('나눌 양을 정하고 종을 쳐요'), effect: 'shared' },
      { targets: BROTHERS, reach: 2.3, act: tr('🌾 나눠 주기'), wait: 3, hint: tr('멀리서 온 형제들에게 곡식을 줘요'), each: 'give', effect: 'reunion' },
    ],
  },
  {
    key: 'star', emoji: '🌟', title: tr('별을 따라서'), motif: tr('누가복음 2장 · 마태복음 2장'), time: 'night', extra: true,
    start: [-32, 754],
    intro: tr('눈 내리는 밤, 마을 뒤 들판이 갑자기 환해졌어요. 양을 지키다 잠든 목자들을 깨워 주세요.'),
    outro: tr('들판에서 온 사람도, 먼 길을 온 사람도 작은 외양간에 모였어요. 가장 낮은 자리에 가장 따뜻한 빛이 있었어요.'),
    steps: [
      { targets: SHEPHERDS, reach: 2.6, act: tr('👋 깨우기'), hint: tr('졸고 있는 목자들을 깨워요'), each: 'wake', effect: 'news' },
      { targets: DOORS, reach: 2.6, act: tr('🚪 두드리기'), hint: tr('대문을 두드려 아기가 있는 곳을 물어요'), each: 'knock', effect: 'no-room' },
      { targets: [STABLE_FRONT], reach: 7, hidden: true, hint: tr('지도 없이, 하늘의 큰 별 쪽으로 걸어요'), effect: 'star' },
      { targets: [STABLE_FRONT], reach: 3.5, act: tr('🤫 조용히 인사하기'), wait: 1.5, hint: tr('구유 앞에서 조용히 인사해요'), effect: 'days-later' },
      { targets: [CARAVAN_MEET], reach: 5, act: tr('🐪 길 안내하기'), wait: 3, hint: tr('마을 문에서 먼 길을 온 사람들을 맞아요'), effect: 'follow-star' },
      { targets: GIFTS.map((g) => g.at), reach: 2.2, act: tr('🎁 선물 놓기'), acts: GIFTS.map((g) => g.act), hint: tr('선물을 구유 앞에 놓아요'), each: 'gift', effect: 'starry' },
    ],
  },
  {
    key: 'elijah', emoji: '🤫', title: tr('엘리야와 작은 소리'), motif: tr('열왕기상 19장'), time: 'dusk', extra: true,
    start: [163, -104],
    intro: tr('무서워서 멀리 달아난 엘리야가 지쳐 주저앉았어요. 나무 그늘에 누군가 빵과 물을 놓아두었네요.'),
    outro: tr('크고 센 것이 아니라 작고 고요한 소리였어요. 그리고 엘리야는 혼자가 아니었어요.'),
    steps: [
      { targets: [BREAD_SPOT], reach: 2.8, act: tr('🍞 쉬어 가기'), hint: tr('나무 그늘에서 빵과 물을 먹고 쉬어요'), effect: 'bread-rest' },
      { targets: [CAVE_FRONT], reach: 4, hint: tr('기운을 차리고 산 위 동굴까지 올라가요'), effect: 'cave' },
      { targets: [CAVE_FRONT], reach: 8, held: true, hint: tr('동굴 앞에서 귀를 기울여요'), effect: 'whisper' },
      { targets: [ELISHA_FRONT], reach: 2.8, act: tr('🧥 겉옷 덮기'), hint: tr('산 아래 밭을 가는 청년에게 가요'), effect: 'mantle' },
    ],
  },
  {
    key: 'nehemiah', emoji: '🪨', title: tr('느헤미야의 성벽'), motif: tr('느헤미야 2~6장'), time: 'any', extra: true,
    start: [-49, -55],
    intro: tr('오래전에 무너진 성벽이 그대로예요. 혼자서는 못 하지만, 이웃이 모두 한 칸씩 맡는다면요?'),
    outro: tr('쉰두 날 만에 성벽이 이어졌어요. 저마다 자기 앞 한 칸씩 맡은 덕분이에요.'),
    steps: [
      { targets: [WALL_CALL], reach: 3, act: tr('📣 함께 짓기'), hint: tr('무너진 성문 앞에서 이웃을 불러요'), effect: 'together' },
      { targets: WALL_GAPS.slice(0, 2), reach: 2.6, act: tr('🪨 돌 돌리기'), wait: 1.5, hint: tr('빈틈 모양에 맞게 돌을 돌려요'), each: 'stone', effect: 'mock' },
      { targets: WATCH_FIRES, reach: 2.6, act: tr('🔥 파수 세우기'), wait: 2, hint: tr('성문 양쪽에 파수꾼을 세워요'), each: 'watch', effect: 'watched' },
      { targets: WALL_GAPS.slice(2), reach: 2.6, act: tr('🪨 돌 돌리기'), hint: tr('남은 빈틈도 마저 메워요'), each: 'stone', effect: 'rampart' },
      { targets: GATE_POSTS, reach: 2.2, act: tr('🚪 문짝 달기'), hint: tr('마지막으로 성문에 문짝을 달아요'), each: 'door', effect: 'fifty-two' },
    ],
  },
  {
    key: 'david', emoji: '🎵', title: tr('다윗의 수금'), motif: tr('사무엘상 16장'), time: 'dusk', extra: true,
    start: [84, -6],
    intro: tr('마음이 어두워 잠 못 이루는 왕이 있어요. 양을 치던 다윗이 수금을 들고 찾아가요.'),
    outro: tr('왕의 마음이 가벼워졌어요. 작은 손으로 탄 노래가 어두운 방에 불을 켰어요.'),
    steps: [
      { targets: [HARP_TREE], reach: 2.6, act: tr('🎵 수금 챙기기'), hint: tr('벚나무 아래에 둔 수금을 챙겨요'), effect: 'harp' },
      { targets: [HARP_SPOT, HARP_SPOT, HARP_SPOT], reach: 2.8, act: tr('🎶 연주하기'), hint: tr('정자 앞에서 왕에게 들려줘요'), each: 'song', effect: 'peace' },
      { targets: [HARP_SPOT], reach: 4, act: tr('🙇 인사하기'), wait: 3, hint: tr('왕이 고개를 들었어요. 인사해요'), effect: 'bow' },
    ],
  },
  {
    key: 'emmaus', emoji: '🚶', title: tr('엠마오 가는 길'), motif: tr('누가복음 24장'), time: 'dusk', extra: true,
    start: [0, 571],
    intro: tr('모든 것이 끝난 줄 알고 풀이 죽어 집으로 돌아가는 길이에요. 길동무 곁으로 가 보세요.'),
    outro: tr('함께 걷는 동안 마음이 따뜻했던 까닭을 이제 알았어요. 깜깜한 길도 하나도 멀지 않았어요.'),
    steps: [
      { targets: [EMMAUS_FRIEND], reach: 2.8, act: tr('🚶 함께 걷기'), hint: tr('길동무와 함께 집으로 떠나요'), effect: 'set-out' },
      { targets: ['father'], reach: 7, held: true, hint: tr('등불과 나란히 걸어요'), effect: 'evening' },
      { targets: [EMMAUS_DOOR], reach: 2.8, act: tr('🏠 모셔 들이기'), wait: 1.5, hint: tr('날이 저물었어요. 등불을 집으로 모셔요'), effect: 'come-in' },
      { targets: [EMMAUS_TABLE], reach: 2.6, act: tr('🍞 빵 나누기'), wait: 2, hint: tr('밥상에 둘러앉아 빵을 나눠요'), effect: 'known' },
      { targets: [GATHERED], reach: 6, hint: tr('밤길을 되돌아 뛰어가 친구들에게 알려요'), effect: 'told' },
    ],
  },
  {
    key: 'shore', emoji: '🐟', title: tr('물가의 아침'), motif: tr('요한복음 21장'), time: 'before-dawn', extra: true,
    start: [94, 742],
    intro: tr('아직 깜깜한 새벽, 친구들이 고기를 잡으러 나가요. 바닷가 배에 함께 타 보세요.'),
    outro: tr('빈 그물로 지친 새벽에, 물가에는 벌써 따뜻한 아침이 차려져 있었어요.'),
    steps: [
      { targets: [SHORE_DOCK], reach: 3, act: tr('⛵ 배에 타기'), hint: tr('동쪽 바닷가의 배로 가요'), effect: 'cast-off' },
      { targets: [SIDES[0], SIDES[0]], reach: 2.6, act: tr('🕸️ 그물 던지기'), wait: 1, hint: tr('배 왼쪽에서 그물을 던져요'), each: 'empty', effect: 'stranger', zone: 'lake' },
      {
        targets: [SIDES[1]], reach: 2.6, act: tr('🕸️ 오른쪽에 던지기'), hidden: true, wait: 2.6, effect: 'catch', zone: 'lake',
        others: [{ at: SIDES[0], act: tr('🕸️ 왼쪽에 던지기') }], hint: tr('물가의 빛이 다른 쪽에 던져 보래요'),
      },
      { targets: Array.from({ length: HEAVES }, () => SIDES[1]), reach: 3.4, act: tr('💪 당기기'), wait: 1.6, hint: tr('그물이 찢어지지 않게 쉬어 가며 당겨요'), each: 'heave', effect: 'landed', zone: 'lake' },
      { targets: [NET_SPOT], reach: 2.8, act: tr('🐟 물고기 담기'), wait: 1.5, hint: tr('끌어 올린 그물에서 물고기를 담아요'), effect: 'fish' },
      { targets: [SHORE_SEAT], reach: 2.8, act: tr('🔥 둘러앉기'), hint: tr('숯불 곁에 둘러앉아요'), effect: 'breakfast' },
    ],
  },
  {
    key: 'ruth', emoji: '🌾', title: tr('룻의 이삭'), motif: tr('룻기 2장'), time: 'day', extra: true,
    start: [-79, 57.5],
    intro: tr('낯선 땅에 온 룻이 시어머니와 먹을 것을 구하러 보리밭에 왔어요. 먼저 밭 주인에게 물어봐요.'),
    outro: tr('밭 주인 보아스가 일꾼들에게 일부러 흘려 두라고 했대요. 룻이 부끄럽지 않게, 아무 말 없이요.'),
    steps: [
      { targets: [FOREMAN], reach: 2.8, act: tr('🙋 여쭤보기'), hint: tr('이삭을 주워도 되는지 물어봐요'), effect: 'ask' },
      { targets: ['father'], reach: 999, held: true, hint: tr('일꾼들 뒤를 따라가며 이삭을 주워요'), effect: 'gleaned' },
      { targets: [THRESH, THRESH, THRESH], reach: 2.6, act: tr('🌾 이삭 떨기'), hint: tr('멍석에서 이삭을 떨어 알곡을 모아요'), each: 'beat', effect: 'measure' },
      { targets: [NAOMI], reach: 2.8, act: tr('🧺 보여 드리기'), hint: tr('기다리는 나오미에게 가져가요'), effect: 'home' },
    ],
  },
  ...ACTS,
  ...WAYS,
];
/** The road: every story in the order of the Bible (Jonah by its time, the parables where Luke and Matthew tell them). */
export const ORDER: ChapterKey[] = [
  'creation', 'noah', 'babel', 'joseph', 'sea', 'ruth', 'david', 'elijah', 'jonah', 'nehemiah',
  'star', 'cana', 'roof', 'sower', 'bread', 'water', 'samaritan', 'sheep', 'home', 'zacchaeus', 'emmaus', 'shore',
  'pentecost', 'damascus', 'freed', 'voyage', 'newcity',
];
/** All 27 stories, in the order of the road. */
export const ALL_CHAPTERS: ChapterDef[] = ORDER.map((k) => [...CHAPTERS, ...EXTRAS].find((c) => c.key === k)!);

/** The quiet scene between Zacchaeus and Emmaus: played like a story, but not one of the 27 and not counted. */
export const DAWN: ChapterDef = {
  key: 'dawn', emoji: '🌅', title: tr('고요한 새벽'), motif: tr('누가복음 23~24장'), time: 'dusk', extra: true,
  start: [12, 643],
  intro: tr('등불이 모두 꺼지고 마을이 조용해졌어요. 돌로 막힌 동산에서 잠시 기다려 볼까요?'),
  outro: tr('안은 비어 있고, 동산에는 꽃이 가득 피었어요.'),
  steps: [
    { targets: [DAWN_SEAT], reach: 3, act: tr('🤫 가만히 기다리기'), hint: tr('동산 앞에 멈춰 서요'), effect: 'vigil' },
    { targets: [DAWN_SEAT], reach: 40, held: true, hint: tr('밤이 지나가기를 기다려요'), effect: 'daybreak' },
    { targets: [DAWN_DOOR], reach: 2.6, held: true, hint: tr('열린 문 안을 들여다봐요'), effect: 'empty' },
  ],
};
/** Everything that starts at a purple marker: the 27 stories and the quiet scene. */
export const SCENES: ChapterDef[] = [...ALL_CHAPTERS, DAWN];

export const CHAPTER_REACH = 3;

/** 1..27: its place on the road; 0 for the quiet scene. */
export const chapterNo = (key: ChapterKey): number => ORDER.indexOf(key) + 1;
export const chapterLabel = (c: ChapterDef): string => (c.key === 'dawn' ? tr('쉬어 가는 장면') : T`${chapterNo(c.key)}번째 이야기`);
/** How many of the 27 are finished. */
export const storyCount = (done: readonly ChapterKey[]): number => ORDER.filter((k) => done.includes(k)).length;

export function chapterDef(key: ChapterKey): ChapterDef {
  return SCENES.find((c) => c.key === key)!;
}

/** The story whose start the walker stands on, if any. */
export function chapterAt(x: number, z: number): ChapterDef | null {
  return SCENES.find((c) => Math.hypot(c.start[0] - x, c.start[1] - z) < CHAPTER_REACH) ?? null;
}

/* ------------------------------------------------------------- runs */

export interface StoryRun {
  key: ChapterKey;
  startedAt: number;
  step: number;
  /** Targets of the current step already done. */
  done: Set<number>;
  /** When the current step began. */
  since: number;
}

export type StoryEvent =
  | { kind: 'step'; key: ChapterKey; step: number; effect?: StoryEffect; done: number; total: number; at?: Point }
  | { kind: 'done'; key: ChapterKey; seconds: number; effect?: StoryEffect; at?: Point }
  /** E at one of the step's other places. */
  | { kind: 'other'; key: ChapterKey; step: number; index: number; at: Point }
  /** E at the right place, but at the wrong moment or with the wrong amount. */
  | { kind: 'miss'; key: ChapterKey; step: number };

export function startStory(key: ChapterKey, now: number): StoryRun {
  return { key, startedAt: now, step: 0, done: new Set(), since: now };
}

export function currentStep(run: StoryRun): StoryStep {
  return chapterDef(run.key).steps[run.step];
}

/**
 * Advances a chapter. `act` is true on the frame E was pressed; `father` is where the father
 * is (for the step that follows him); `ok` false turns a press at the right place into a miss.
 */
export function updateStory(run: StoryRun, x: number, z: number, now: number, opts: { act?: boolean; father?: Point; ok?: boolean }): StoryEvent | null {
  const def = chapterDef(run.key);
  const s = def.steps[run.step];
  if (s.act && !opts.act) return null;
  if (s.held && !opts.ok) return null;
  if (s.act && (s.others || opts.ok === false)) {
    const place = placeAt(run, x, z);
    if (!place || waiting(run, now)) return null;
    if (place.other !== undefined) return { kind: 'other', key: run.key, step: run.step, index: place.other, at: s.others![place.other].at };
    if (opts.ok === false) return { kind: 'miss', key: run.key, step: run.step };
  }
  if (s.act && waiting(run, now)) return null;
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
  run.since = now;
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

/** Too soon after the step began: what just happened is still playing out. */
export function waiting(run: StoryRun, now: number): boolean {
  const { wait } = currentStep(run);
  return !!wait && now - run.since < wait;
}

/** The nearest place in reach where E does something in this step: a target or one of the others. */
function placeAt(run: StoryRun, x: number, z: number): { act: string; other?: number } | null {
  const s = currentStep(run);
  if (!s.act) return null;
  let best: { act: string; other?: number } | null = null;
  let bestD = s.reach;
  const look = (p: Point, found: { act: string; other?: number }) => {
    const d = Math.hypot(p[0] - x, p[1] - z);
    if (d < bestD) {
      bestD = d;
      best = found;
    }
  };
  s.targets.forEach((t, i) => t !== 'father' && !run.done.has(i) && look(t, { act: s.acts?.[i] ?? s.act! }));
  s.others?.forEach((o, i) => look(o.at, { act: o.act, other: i }));
  return best;
}

/** What E does here in the current step, if anything (drives the E prompt). */
export function storyActAt(run: StoryRun, x: number, z: number, now = Infinity): string | null {
  return waiting(run, now) ? null : (placeAt(run, x, z)?.act ?? null);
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

/* ------------------------------------------------ walking on the water */

/** Camera yaw that looks from one spot toward another (forward = away from the camera). */
export function yawToward(from: Point, to: Point): number {
  return Math.atan2(from[0] - to[0], from[1] - to[1]);
}
/** How far (0…π) the view is turned away from a spot. */
export function gazeAngle(yaw: number, me: Point, to: Point): number {
  const d = yaw - yawToward(me, to);
  return Math.abs(Math.atan2(Math.sin(d), Math.cos(d)));
}
export const GAZE_LIMIT = 0.78;
/** Depth 0 (on the water) … 1 (caught by the hand): down in ~3 s looking away, up twice as fast. */
export function sinkStep(depth: number, angle: number, dt: number, limit = GAZE_LIMIT): number {
  const d = angle > limit ? depth + dt / 3.2 : depth - dt / 1.6;
  return Math.min(1, Math.max(0, d));
}
/** Wind that turns the view (rad/s): one gust every 8 s, left and right in turn. */
export function gustPush(t: number): number {
  const k = ((t % 8) - 4) / 2.2;
  if (k <= 0 || k >= 1) return 0;
  return (Math.floor(t / 8) % 2 ? -1 : 1) * 0.6 * Math.sin(Math.PI * k);
}
