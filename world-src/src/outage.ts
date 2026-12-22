/**
 * "불 꺼진 밤": one night of trouble on the island, put right at five buildings before morning.
 * Pure rules only: the dialogs are in outage-view.ts, the lights of the city in outage-lights.ts.
 *
 * Each fix is something a repository of the portfolio really does, with its real limits (named
 * next to them). The night itself is made up, and the last page says so.
 */
import { tr } from './lang';
import { LANDMARKS, type Building, type LandmarkKey } from './island';
import type { TaleStop } from './journey';

export type FixKey = 'rewind' | 'stale' | 'resume' | 'halt' | 'split';
export interface Fix {
  key: FixKey;
  at: LandmarkKey;
  emoji: string;
  title: string;
  /** What was done, for the report. */
  done: string;
  /** What the real repository does. */
  real: string;
  repo: string;
  href: string;
  /** The project the link belongs to, for counting. */
  project: LandmarkKey;
}
const GITHUB = 'https://github.com/duduri97/';

export const FIXES: Fix[] = [
  {
    key: 'rewind', at: 'twin', emoji: '⏪', title: tr('1분 되감기'), done: tr('시간을 되감아 처음 뜨거워진 냉각 펌프를 찾았어요'),
    real: tr('실제 3D 관제 데모도 사고 1분을 60칸으로 나눠 앞뒤로 돌려 볼 수 있어요. 어디서 시작해 어떻게 번졌는지 보여요.'),
    repo: 'realtime-3d-twin', href: 'https://duduri97.github.io/realtime-3d-twin/?from=world#preset=replay', project: 'twin',
  },
  {
    key: 'stale', at: 'api', emoji: '🍽️', title: tr('화덕 없이 버티기'), done: tr('조금 전 타일로 버티고, 너무 오래된 것은 솔직히 알렸어요'),
    real: tr('실제 저장소는 지도를 그리다 오류가 나면, 만든 지 10분이 안 된 타일을 ‘조금 전 것’이라는 표시와 함께 대신 보내요.'),
    repo: 'spatial-openapi-sdk', href: `${GITHUB}spatial-openapi-sdk`, project: 'api',
  },
  {
    key: 'resume', at: 'map', emoji: '📡', title: tr('놓친 소식 이어받기'), done: tr('마지막으로 받은 번호를 대고 놓친 소식만 이어받았어요'),
    real: tr('실제 저장소도 다시 연결할 때 마지막 번호(Last-Event-ID)를 받아, 최근 256건 안에서 놓친 것만 보내요.'),
    repo: 'spatial-openapi-sdk', href: `${GITHUB}spatial-openapi-sdk`, project: 'api',
  },
  {
    key: 'halt', at: 'qa', emoji: '✋', title: tr('수상한 명령 멈추기'), done: tr('한꺼번에 끄라는 명령을 미리 보고 멈췄어요'),
    real: tr('실제 저장소도 먼저 미리 보기로 돌려요. 5곳 이상이면서 20%를 넘게 끄려 하거나 받은 장부가 비어 있으면 스스로 멈춰요.'),
    repo: 'spatial-openapi-sdk', href: `${GITHUB}spatial-openapi-sdk`, project: 'api',
  },
  {
    key: 'split', at: 'sql', emoji: '✂️', title: tr('밀린 기록 나누기'), done: tr('몰린 시간만 잘게 나눠 기록을 모두 옮겼어요'),
    real: tr('실제 저장소도 한 번에 2,000건이 넘게 나오면 시간을 절반씩 나눠 다시 물어요. 가장 짧게는 5초까지 나눠요.'),
    repo: 'sql-tuning-lab', href: `${GITHUB}sql-tuning-lab`, project: 'sql',
  },
];

export const OUTAGE_STOPS: TaleStop[] = [
  { key: 'twin', hint: tr('어디서 시작됐는지 찾아요'), why: tr('섬의 불이 모두 꺼지고 경보가 울려요. 어디서 시작됐을까요?') },
  { key: 'api', hint: tr('화덕 없이 손님을 맞아요'), why: tr('전기가 끊겨 타일 화덕이 멈췄어요. 손님은 벌써 와 있어요.') },
  { key: 'map', hint: tr('끊긴 소식을 이어받아요'), why: tr('전망대로 오던 소식 줄이 잠깐 끊겼어요. 그사이 놓친 소식이 있어요.') },
  { key: 'qa', hint: tr('들어온 명령을 살펴요'), why: tr('정신없는 틈에 이상한 명령이 섞여 들어왔어요. 그대로 해도 될까요?') },
  { key: 'sql', hint: tr('밀린 기록을 옮겨요'), why: tr('불이 꺼진 동안 기록이 한꺼번에 밀려와 문 앞에 쌓였어요.') },
  { key: 'twin', hint: tr('사고 기록을 남겨요'), why: tr('불이 모두 돌아왔어요. 마지막으로 오늘 밤을 기록으로 남겨요.') },
];
/** What to do so that it does not happen again: every one of them is a good answer. */
export const PLANS: string[] = [
  tr('펌프가 뜨거워지기 시작할 때 바로 알리도록 경보 온도를 낮춰요'),
  tr('화덕이 멈추는 상황을 한 달에 한 번 연습해요'),
  tr('밤에 온 큰 명령은 두 사람이 확인하고 실행해요'),
];

/** `goes[i]` is how many tries fix i took. */
export interface OutageState {
  step: number;
  finished: boolean;
  goes: number[];
}
export const newOutage = (finished = false): OutageState => ({ step: 0, finished, goes: [] });
/** From whatever the browser kept: anything odd starts over. */
export function readOutage(v: unknown): OutageState {
  const o = (typeof v === 'object' && v !== null ? v : {}) as Partial<OutageState>;
  const finished = o.finished === true;
  const { step, goes } = o;
  const good =
    Number.isInteger(step) && step! >= 0 && step! < OUTAGE_STOPS.length && Array.isArray(goes) && goes.length === step && goes.every((n) => Number.isInteger(n) && n > 0);
  return good ? { step: step!, finished, goes: [...goes!] } : newOutage(finished);
}
export function outageDone(s: OutageState, key: LandmarkKey, goes: number): OutageState {
  if (OUTAGE_STOPS[s.step]?.key !== key) return s;
  const step = s.step + 1;
  return { step, finished: s.finished || step === OUTAGE_STOPS.length, goes: s.step < FIXES.length ? [...s.goes, goes] : s.goes };
}
/** The buildings whose neighbourhood has its lights back before the stop `step`. */
export const litAt = (step: number): LandmarkKey[] => FIXES.slice(0, step).map((f) => f.at);

/* ------------------------------------------------ 1. winding back the minute */
export const TICKS = 60;
const COLS = 5;
/** Which machine began it: neither in the middle nor in a corner. */
export const ORIGIN = 8;
const HEAT_FROM = 14;
/** Small steps off the grid, so it looks like a room and no two machines are equally far. */
const NUDGE = [[-9, 5], [7, -8], [-4, 9], [10, 3], [-7, -6], [6, 8], [-10, -3], [4, -9], [2, 4], [-6, 7], [9, -4], [-3, -7], [8, 6], [-8, 2], [5, -5]];
const spot = (i: number): [number, number] => [70 + (i % COLS) * 125 + NUDGE[i][0], 55 + Math.floor(i / COLS) * 95 + NUDGE[i][1]];
export const MACHINES: { heat: number }[] = NUDGE.map((_, i) => {
  const [x, y] = spot(i);
  const [ox, oy] = spot(ORIGIN);
  const d = Math.hypot(x - ox, y - oy);
  return { heat: d ? Math.round(HEAT_FROM + 2 + d * 0.092) : HEAT_FROM };
});
/** Where the machines stand in the picture; turned on its side for a narrow screen. */
export function machineSpots(tall: boolean): { size: [number, number]; at: [number, number][] } {
  const at = MACHINES.map((_, i) => spot(i));
  return tall ? { size: [350, 400], at: at.map(([x, y]) => [y * 1.22 + 8, x * 0.62]) } : { size: [640, 300], at };
}
export const hotAt = (tick: number): number[] => MACHINES.flatMap((m, i) => (m.heat <= tick ? [i] : []));
/** Degrees on the machine: 37 to 47 on a good day, 84 is the alarm, as in the real demo. */
export function temperature(i: number, tick: number): number {
  const { heat } = MACHINES[i];
  const calm = 38 + ((i * 7) % 9);
  const rise = 6;
  if (tick >= heat) return Math.min(108, 84 + tick - heat);
  return tick <= heat - rise ? calm : Math.round(calm + ((83 - calm) * (tick - heat + rise)) / rise);
}
/** The last moment with at most `n` hot machines. */
export function warmestTick(n: number): number {
  let t = TICKS;
  while (t > 0 && hotAt(t).length > n) t--;
  return t;
}
/** A guess is not enough: with more than three hot machines nobody can tell where it began. */
export function judgeTrace(machine: number, tick: number): 'cold' | 'unsure' | 'wrong' | 'found' {
  const hot = hotAt(tick);
  if (!hot.includes(machine)) return 'cold';
  if (hot.length > 3) return 'unsure';
  return machine === ORIGIN ? 'found' : 'wrong';
}

/* ------------------------------------------------ 2. the shelf when the oven is out */
/** Minutes. WmsTileCacheService: FRESH_TTL_MILLIS and STALE_IF_ERROR_GRACE_MILLIS, 300 seconds each. */
export const FRESH_MIN = 5;
export const GRACE_MIN = 5;
export const shelfState = (age: number): 'fresh' | 'stale' | 'gone' => (age <= FRESH_MIN ? 'fresh' : age <= FRESH_MIN + GRACE_MIN ? 'stale' : 'gone');
export const NIGHT_ORDERS: { emoji: string; tile: string; age: number }[] = [
  { emoji: '⛲', tile: tr('광장 타일'), age: 2 },
  { emoji: '⛰️', tile: tr('언덕 타일'), age: 8 },
  { emoji: '🏖️', tile: tr('바닷가 타일'), age: 25 },
];
export type TileAnswer = 'shelf' | 'blank' | 'sorry';
export function judgeTile(age: number, answer: TileAnswer): 'ok' | 'blank' | 'tooOld' | 'tooShy' {
  if (answer === 'blank') return 'blank';
  const usable = shelfState(age) !== 'gone';
  if (answer === 'shelf') return usable ? 'ok' : 'tooOld';
  return usable ? 'tooShy' : 'ok';
}

/* ------------------------------------------------ 3. the news where it stopped */
/** RealtimeEventStreamService: RING_BUFFER_CAPACITY. */
export const RING = 256;
export const NEWS_FROM = 38;
/** The last number that arrived before the line was cut, and the newest one there is. */
export const HEARD = 43;
export const LATEST = 47;
export const MISSED: string[] = [tr('타일 공장 화덕이 멈췄어요'), tr('남쪽 가로등이 꺼졌어요'), tr('검수소에 명령 세 건이 들어왔어요'), tr('도서관 문 앞에 기록이 쌓여요')];
export function replaySince(last: number, latest: number): number[] {
  const from = Math.max(last, latest - RING) + 1;
  return Array.from({ length: Math.max(0, latest - from + 1) }, (_, i) => from + i);
}
export function resumeFrom(n: number): { verdict: 'ok' | 'again' | 'missed'; off: number } {
  return { verdict: n === HEARD ? 'ok' : n < HEARD ? 'again' : 'missed', off: Math.abs(n - HEARD) };
}

/* ------------------------------------------------ 4. orders to switch places off */
/** FacilityReconciliationPlanner: MASS_STOP_MIN_FLOOR and MASS_STOP_RATIO_CAP; both must be passed. */
export const STOP_FLOOR = 5;
export const STOP_RATIO = 0.2;
export interface SyncOrder {
  /** Places lit now, how many the order would switch off, and how many the list that came holds. */
  active: number;
  stop: number;
  listed: number;
}
export const SYNCS: SyncOrder[] = [
  { active: 40, stop: 2, listed: 38 },
  { active: 40, stop: 12, listed: 28 },
  { active: 40, stop: 40, listed: 0 },
];
export function judgeSync(o: SyncOrder): 'run' | 'mass' | 'empty' {
  if (!o.listed && o.active) return 'empty';
  return o.stop >= STOP_FLOOR && o.stop / o.active > STOP_RATIO ? 'mass' : 'run';
}
/** Which places would go dark, spread over the picture. */
export const goDark = (o: SyncOrder): number[] => Array.from({ length: o.stop }, (_, i) => (i * 7 + 3) % o.active);

/* ------------------------------------------------ 5. the flood of records */
/** AdaptiveBisectionArchiverService: SAFE_PROBE_LIMIT and MIN_WINDOW_SECONDS. */
export const DOOR_LIMIT = 2000;
export const MIN_SECONDS = 5;
export const WINDOW = 600;
/** One busy minute with a hundred records a second, two a second otherwise. */
export const BURST: [number, number] = [240, 300];
export type Piece = [from: number, to: number];
export function countRows(from: number, to: number): number {
  const busy = Math.max(0, Math.min(to, BURST[1]) - Math.max(from, BURST[0]));
  return (to - from - busy) * 2 + busy * 100;
}
export const tooBig = ([a, b]: Piece): boolean => countRows(a, b) >= DOOR_LIMIT && b - a > MIN_SECONDS;
export const fits = (pieces: Piece[]): boolean => !pieces.some(tooBig);
/** Halves piece i when it is too big; the others stay as they are. */
export function splitPiece(pieces: Piece[], i: number): Piece[] {
  const p = pieces[i];
  if (!p || !tooBig(p)) return pieces;
  const mid = p[0] + Math.floor((p[1] - p[0]) / 2);
  return [...pieces.slice(0, i), [p[0], mid], [mid, p[1]], ...pieces.slice(i + 1)];
}
/** How it ends when every piece that is too big is halved. */
export function cutAll(): { pieces: Piece[]; cuts: number } {
  let pieces: Piece[] = [[0, WINDOW]];
  let cuts = 0;
  for (let i = pieces.findIndex(tooBig); i >= 0; i = pieces.findIndex(tooBig)) {
    pieces = splitPiece(pieces, i);
    cuts++;
  }
  return { pieces, cuts };
}

/* ------------------------------------------------ the lights of the city */
export interface LitWindow {
  x: number;
  y: number;
  z: number;
  /** The wall faces along x instead of z. */
  sideways: boolean;
}
const REACH = 240;
/** Warm windows on the buildings around each project. `share` is how many of them are lit, 0..1. */
export function windowsNear(buildings: Building[], share: number): Record<LandmarkKey, LitWindow[]> {
  const out: Record<LandmarkKey, LitWindow[]> = { twin: [], api: [], map: [], qa: [], sql: [] };
  buildings.forEach((b, n) => {
    const near = LANDMARKS.map((l) => ({ key: l.key, d: Math.hypot(l.x - b.x, l.z - b.z) })).sort((p, q) => p.d - q.d)[0];
    if (near.d > REACH) return;
    const rows = Math.floor((b.height - 1) / 3);
    for (const sideways of [false, true]) {
      const half = sideways ? b.hz : b.hx;
      const cols = Math.max(1, Math.floor((half * 2 - 0.8) / 2.6));
      for (const s of [-1, 1])
        for (let r = 0; r < rows; r++)
          for (let c = 0; c < cols; c++) {
            // The same windows every night, no two walls alike.
            const dice = Math.abs(Math.sin(n * 12.9898 + r * 78.233 + c * 37.719 + (sideways ? 5 : 0) + s * 3.1) * 43758.5453) % 1;
            if (dice > share) continue;
            const along = (c - (cols - 1) / 2) * 2.6;
            const out1 = (sideways ? b.hx : b.hz) + 0.06;
            out[near.key].push({ x: b.x + (sideways ? s * out1 : along), y: b.base + 2 + r * 3, z: b.z + (sideways ? along : s * out1), sideways });
          }
    }
  });
  return out;
}
