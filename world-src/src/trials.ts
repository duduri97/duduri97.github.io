/**
 * Thirty-second tries inside the five project buildings. Pure rules only; the drawing is in
 * trial-view.ts. Everything here mirrors something the real repository does: the numbers and the
 * pipe network are copied from there, not invented.
 */
import { tr } from './lang';
import type { LandmarkKey } from './island';

export type TrialKey = LandmarkKey;
export interface Trial {
  key: TrialKey;
  emoji: string;
  place: string;
  title: string;
  brief: string;
  stamp: string;
  /** What the real project does with the same problem. */
  real: string;
}

export const TRIALS: Trial[] = [
  {
    key: 'qa', emoji: '🧩', place: tr('검수소'), title: tr('꼬인 도형 풀기'), brief: tr('꼭짓점을 끌어 꼬인 선을 풀고 검수 도장을 받아 보세요.'), stamp: tr('검수\n통과'),
    real: tr('실제 프로젝트는 PostGIS가 꼬인 자리를 찾아 주고(ST_IsValidDetail), 버튼 한 번으로 고쳐요(ST_MakeValid). 검사를 통과한 버전만 배포할 수 있어요.'),
  },
  {
    key: 'sql', emoji: '📚', place: tr('도서관'), title: tr('빨리 찾기'), brief: tr('한 계정의 최근 발송 이력 20건을 두 가지 방법으로 찾아 보세요.'), stamp: '281\n→ 23',
    real: tr('PostgreSQL 16에 합성 데이터 3만 건을 넣고 잰 값이에요. 조회 조건도 함께 고쳤고, 두 방법의 결과 20건은 순서까지 같았어요.'),
  },
  {
    key: 'twin', emoji: '🔧', place: tr('관제센터'), title: tr('터진 관 막기'), brief: tr('물이 새는 관을 보고 잠글 밸브를 골라 보세요. 단수되는 집은 적을수록 좋아요.'), stamp: tr('누수\n차단'),
    real: tr('실제 데모에서는 관을 고르면 잠글 밸브와 단수되는 건물을 바로 계산해 보여줘요. 상수·가스·전력 세 가지 망이 있어요.'),
  },
  {
    key: 'api', emoji: '🔥', place: tr('타일 공장'), title: tr('타일 굽기'), brief: tr('주문이 밀렸어요. 같은 타일은 묶어서 한 번만 구워 보세요.'), stamp: '24\n→ 1',
    real: tr('실제 저장소에서 확인한 값이에요. 같은 그림 타일 요청 24건이 동시에 와도 한 번만 그렸고(테스트로 횟수 확인), 벡터 타일은 512×512 PNG보다 응답 크기가 96.5% 작았어요(로컬 서버에서 측정).'),
  },
  {
    key: 'map', emoji: '🏗️', place: tr('언덕 위 전망대'), title: tr('가장 높은 건물 찾기'), brief: tr('지도를 2D와 3D로 바꿔 가며 가장 높은 건물을 찾아 보세요.'), stamp: '2D\n↔ 3D',
    real: tr('실제 뷰어도 2D(OpenLayers)와 3D(CesiumJS)를 오갈 때 보던 위치와 축척을 그대로 이어 줘요. 이 조각도 뷰어와 같은 가상 섬 데이터예요.'),
  },
];
export const isTrial = (key: string): key is TrialKey => TRIALS.some((t) => t.key === key);

/* ------------------------------------------------ inspection hall: twisted shapes */
export type Pt = [number, number];
export const FLOOR: Pt = [640, 360];
const EDGE = 24;
/** Closer than this, two edges look like one: treated as touching. */
const TOUCH = 6;
const MIN_AREA = 6000;

export const SHAPES: { name: string; points: Pt[] }[] = [
  { name: tr('창고 건물'), points: [[170, 90], [470, 270], [470, 90], [170, 270]] },
  { name: tr('길모퉁이 땅'), points: [[150, 130], [330, 60], [500, 130], [230, 300], [430, 290]] },
];

export type ShapeCheck = { ok: true; area: number } | { ok: false; reason: 'cross' | 'touch' | 'flat'; at: Pt };

function crossing(a: Pt, b: Pt, c: Pt, d: Pt): Pt | null {
  const rx = b[0] - a[0];
  const ry = b[1] - a[1];
  const sx = d[0] - c[0];
  const sy = d[1] - c[1];
  const den = rx * sy - ry * sx;
  if (Math.abs(den) < 1e-9) return null;
  const t = ((c[0] - a[0]) * sy - (c[1] - a[1]) * sx) / den;
  const u = ((c[0] - a[0]) * ry - (c[1] - a[1]) * rx) / den;
  return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? [a[0] + rx * t, a[1] + ry * t] : null;
}
function toSegment(p: Pt, a: Pt, b: Pt): number {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = dx * dx + dy * dy;
  const t = len ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len)) : 0;
  return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dy * t);
}

/** Is the ring simple? If not, where is the trouble. */
export function checkShape(pts: Pt[]): ShapeCheck {
  const n = pts.length;
  const next = (i: number) => pts[(i + 1) % n];
  for (let i = 0; i < n; i++)
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue;
      const at = crossing(pts[i], next(i), pts[j], next(j));
      if (at) return { ok: false, reason: 'cross', at };
    }
  // A corner resting on an edge it does not belong to; this also catches spikes that fold back.
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      if (j !== i && (j + 1) % n !== i && toSegment(pts[i], pts[j], next(j)) < TOUCH) return { ok: false, reason: 'touch', at: pts[i] };
  const area = Math.abs(pts.reduce((s, p, i) => s + p[0] * next(i)[1] - next(i)[0] * p[1], 0)) / 2;
  if (area < MIN_AREA) return { ok: false, reason: 'flat', at: [pts.reduce((s, p) => s + p[0], 0) / n, pts.reduce((s, p) => s + p[1], 0) / n] };
  return { ok: true, area };
}

export function moveVertex(pts: Pt[], i: number, to: Pt): Pt[] {
  const clamp = (v: number, max: number) => Math.max(EDGE, Math.min(max - EDGE, v));
  return pts.map((p, k) => (k === i ? [clamp(to[0], FLOOR[0]), clamp(to[1], FLOOR[1])] : p));
}

/* ------------------------------------------------ library: whole shelf or index card */
/** Buffers read for the same 20 rows, measured in sql-tuning-lab (README, "한눈에 보기"). */
export const SCAN_READS = 281;
export const INDEX_READS = 23;
export const READS_PER_TURN = 47;
export const turnPages = (read: number) => Math.min(SCAN_READS, read + READS_PER_TURN);

export interface IndexCard {
  title: string;
  columns: string;
  right: boolean;
  note: string;
}
export const CARDS: IndexCard[] = [
  { title: tr('상태'), columns: 'status', right: false, note: tr('‘발송 완료’만 모으면 모든 계정의 이력이 섞여 있어요. 우리 계정을 또 골라내야 해요.') },
  {
    title: tr('계정 → 상태 → 최신순'), columns: 'account_no, status, sent_at DESC, id DESC', right: true,
    note: tr('우리 계정의 ‘발송 완료’ 자리로 바로 가서, 최신순으로 20건만 읽고 멈췄어요. 따로 정렬할 일도 없어요.'),
  },
  { title: tr('최신순'), columns: 'sent_at DESC', right: false, note: tr('최신순이지만 다른 계정 이력이 사이사이 끼어 있어요. 우리 것 20건이 나올 때까지 계속 넘겨야 해요.') },
];

/* ------------------------------------------------ control centre: which valves to shut */
export interface NetNode {
  id: string;
  label: string;
  kind: 'source' | 'valve' | 'junction' | 'building';
  homes?: number;
}
export interface Pipe {
  id: string;
  from: string;
  to: string;
}
/** The water network of realtime-3d-twin (src/utilityValveGraph.ts), same ids and households. */
export const NODES: NetNode[] = [
  { id: 'W-SRC', label: tr('배수지'), kind: 'source' },
  { id: 'V-W1', label: tr('간선밸브'), kind: 'valve' },
  { id: 'W-J1', label: tr('분기 맨홀'), kind: 'junction' },
  { id: 'V-W2', label: tr('북측밸브'), kind: 'valve' },
  { id: 'V-W3', label: tr('남측밸브'), kind: 'valve' },
  { id: 'W-B1', label: tr('시청 별관'), kind: 'building', homes: 180 },
  { id: 'W-B2', label: tr('복합문화센터'), kind: 'building', homes: 120 },
  { id: 'W-B3', label: tr('중앙오피스텔'), kind: 'building', homes: 310 },
  { id: 'W-B4', label: tr('남부주상복합'), kind: 'building', homes: 240 },
];
export const PIPES: Pipe[] = [
  { id: 'PW-1', from: 'W-SRC', to: 'V-W1' },
  { id: 'PW-2', from: 'V-W1', to: 'W-J1' },
  { id: 'PW-3', from: 'W-J1', to: 'V-W2' },
  { id: 'PW-4', from: 'W-J1', to: 'V-W3' },
  { id: 'PW-5', from: 'V-W2', to: 'W-B1' },
  { id: 'PW-6', from: 'V-W2', to: 'W-B2' },
  { id: 'PW-7', from: 'V-W3', to: 'W-B3' },
  { id: 'PW-8', from: 'V-W3', to: 'W-B4' },
];
export const RUPTURES: { pipe: string; brief: string }[] = [
  { pipe: 'PW-5', brief: tr('시청 별관으로 가는 관이 터졌어요. 어느 밸브를 잠글까요?') },
  { pipe: 'PW-2', brief: tr('이번에는 가운데 굵은 관이 터졌어요. 물은 양쪽에서 새요.') },
];

const kindOf = (id: string) => NODES.find((n) => n.id === id)!.kind;
const pipeOf = (id: string) => PIPES.find((p) => p.id === id)!;

/** Spreads from the given nodes along pipes until `stop` says a node ends it; returns what was touched. */
function spread(from: string[], stop: (id: string) => boolean, skipPipe?: string): { nodes: Set<string>; pipes: Set<string> } {
  const nodes = new Set(from);
  const pipes = new Set<string>();
  const queue = from.filter((id) => !stop(id));
  while (queue.length) {
    const at = queue.shift()!;
    for (const p of PIPES) {
      if (p.id === skipPipe || (p.from !== at && p.to !== at)) continue;
      pipes.add(p.id);
      const next = p.from === at ? p.to : p.from;
      if (nodes.has(next)) continue;
      nodes.add(next);
      if (!stop(next)) queue.push(next);
    }
  }
  return { nodes, pipes };
}

/** The nearest valves around a break, on every side of it. */
export function valvesFor(pipe: string): Set<string> {
  const { from, to } = pipeOf(pipe);
  const zone = spread([from, to], (id) => kindOf(id) === 'valve').nodes;
  return new Set([...zone].filter((id) => kindOf(id) === 'valve'));
}

/** Which pipes still carry water from the source, and who is without. */
export function supply(broken: string, closed: ReadonlySet<string>): { wet: Set<string>; dry: string[]; homes: number } {
  const { from, to } = pipeOf(broken);
  const flow = spread(['W-SRC'], (id) => closed.has(id), broken);
  const wet = new Set(flow.pipes);
  if ([from, to].some((id) => flow.nodes.has(id) && !closed.has(id))) wet.add(broken);
  const out = NODES.filter((n) => n.kind === 'building' && !flow.nodes.has(n.id));
  return { wet, dry: out.map((n) => n.id), homes: out.reduce((s, n) => s + n.homes!, 0) };
}

export type Verdict = 'ok' | 'leak' | 'back' | 'wide';
/** leak: water still reaches the break; back: it drains back from the open side; wide: more homes cut off than needed. */
export function judgeValves(broken: string, closed: ReadonlySet<string>): { verdict: Verdict; homes: number; best: number } {
  const need = valvesFor(broken);
  const now = supply(broken, closed);
  const best = supply(broken, need).homes;
  const verdict = now.wet.has(broken) ? 'leak' : now.homes > best ? 'wide' : [...need].some((v) => !closed.has(v)) ? 'back' : 'ok';
  return { verdict, homes: now.homes, best };
}

/* ------------------------------------------------ tile factory: bake once, send light */
export interface TileKind {
  name: string;
  emoji: string;
}
export const TILES: TileKind[] = [
  { name: tr('광장 타일'), emoji: '⛲' },
  { name: tr('언덕 타일'), emoji: '⛰️' },
  { name: tr('바닷가 타일'), emoji: '🏖️' },
];
/** Orders on the rail (indices into TILES): six people, three different tiles. */
export const ORDERS = [0, 1, 0, 2, 0, 1];
/** As in the repository's test (WmsCacheAndStreamingIntegrationTest): 24 requests at once for one tile not in the cache. */
export const RUSH = 24;
/** Average answer sizes in the load test (docs/LOAD_TEST_REPORT.md), in bytes: a 512×512 PNG and the vector tile (MVT). */
export const PNG_BYTES = 26776;
export const MVT_BYTES = 935;
export const TIMES_LIGHTER = Math.round(PNG_BYTES / MVT_BYTES);

export interface Oven {
  /** Orders already handed over. */
  served: ReadonlySet<number>;
  /** Tiles lying on the shelf (the cache). */
  shelf: ReadonlySet<number>;
  bakes: number;
}
export const newOven = (): Oven => ({ served: new Set(), shelf: new Set(), bakes: 0 });
export type Batch = 'empty' | 'mixed' | 'baked' | 'shelf';
/** Hands over the chosen orders: one tile at a time; a tile already on the shelf is not baked again. */
export function serve(oven: Oven, chosen: Iterable<number>): { oven: Oven; result: Batch; left: number } {
  const picks = [...chosen].filter((i) => !oven.served.has(i));
  const kinds = new Set(picks.map((i) => ORDERS[i]));
  if (kinds.size !== 1) return { oven, result: kinds.size ? 'mixed' : 'empty', left: 0 };
  const [kind] = kinds;
  const ready = oven.shelf.has(kind);
  const served = new Set([...oven.served, ...picks]);
  return {
    oven: { served, shelf: new Set([...oven.shelf, kind]), bakes: oven.bakes + (ready ? 0 : 1) },
    result: ready ? 'shelf' : 'baked',
    left: ORDERS.filter((k, i) => k === kind && !served.has(i)).length,
  };
}
