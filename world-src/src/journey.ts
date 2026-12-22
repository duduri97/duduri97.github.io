/**
 * "빈 지도를 채워라": one story through the five project buildings. A piece of the island map is
 * blank; each building's thirty-second try puts one layer of it back, and the lookout shows the
 * result in 2D and 3D. Pure rules only: the picture is in piece-view.ts, the dialogs in
 * journey-view.ts. The five repositories really run on their own; the story only ties them together
 * and says so at the end.
 */
import { tr } from './lang';
import { SCALE, type Building, type Island, type LandmarkKey, type Road } from './island';

export type LayerKey = 'shape' | 'record' | 'tile' | 'pipe' | 'height';
/** One building of a project story: this one, or the night of outage.ts. */
export interface TaleStop {
  key: LandmarkKey;
  /** What there is to do, for the bar at the top. */
  hint: string;
  /** Why the story needs this building. */
  why: string;
}
export interface JourneyStop extends TaleStop {
  /** What the walker gets for the map here (nothing at the first look). */
  layer?: { key: LayerKey; name: string };
}

export const STOPS: JourneyStop[] = [
  { key: 'map', hint: tr('섬 지도를 살펴봐요'), why: tr('전망대에서 보니 섬 지도 한 조각이 비어 있어요.') },
  { key: 'qa', hint: tr('꼬인 땅 모양을 풀어요'), why: tr('조각에 넣을 땅 모양이 꼬여 있어요. 먼저 바로잡아요.'), layer: { key: 'shape', name: tr('건물 모양') } },
  { key: 'sql', hint: tr('필요한 기록을 빨리 찾아요'), why: tr('모양마다 기록을 붙여야 해요. 빨리 찾는 방법을 배워요.'), layer: { key: 'record', name: tr('건물 기록') } },
  { key: 'api', hint: tr('지도 타일을 구워요'), why: tr('이제 누구나 볼 수 있게 지도 타일로 구워요.'), layer: { key: 'tile', name: tr('바탕 타일') } },
  { key: 'twin', hint: tr('땅속 관로를 살펴요'), why: tr('땅 위는 다 됐어요. 땅속 관로도 확인해요.'), layer: { key: 'pipe', name: tr('땅속 관로') } },
  { key: 'map', hint: tr('완성된 조각을 3D로 봐요'), why: tr('이제 조각을 2D와 3D로 바꿔 봐요.'), layer: { key: 'height', name: tr('3D 높이') } },
];
export const LAYERS: LayerKey[] = STOPS.flatMap((s) => (s.layer ? [s.layer.key] : []));

/** What was done at each building, in plain words, for the last page. */
export const DEEDS: { key: LandmarkKey; line: string }[] = [
  { key: 'qa', line: tr('잘못된 공간데이터를 찾아 고쳤어요') },
  { key: 'sql', line: tr('느린 조회를 색인으로 줄였어요') },
  { key: 'api', line: tr('지도 타일을 한 번만 구워 가볍게 보냈어요') },
  { key: 'twin', line: tr('터진 관을 찾아 알맞은 밸브만 잠갔어요') },
  { key: 'map', line: tr('같은 자리를 2D와 3D로 바꿔 봤어요') },
];

/** How far the visitor got; `step` is the stop to do next, STOPS.length when the map is whole. */
export interface JourneyState {
  step: number;
  finished: boolean;
}
/** From whatever the browser kept: anything odd starts over. */
export function readJourney(v: unknown): JourneyState {
  const o = (typeof v === 'object' && v !== null ? v : {}) as Partial<JourneyState>;
  const step = Number.isInteger(o.step) && o.step! >= 0 && o.step! < STOPS.length ? o.step! : 0;
  return { step, finished: o.finished === true };
}
/** Something was done at a building: moves on only when it is the one the map waits for. */
export function journeyDone(s: JourneyState, key: LandmarkKey): JourneyState {
  if (STOPS[s.step]?.key !== key) return s;
  const step = s.step + 1;
  return { step, finished: s.finished || step === STOPS.length };
}
/** The layers back on the map before the stop `step` is done. */
export const layersAt = (step: number): LayerKey[] => STOPS.slice(0, step).flatMap((s) => (s.layer ? [s.layer.key] : []));

/* ------------------------------------------------ the blank piece of the map */
/** One neighbourhood of the island below the lookout (world units): its corner and side. */
export const PIECE = { x: 100, z: -100, size: 100 } as const;
export const inPiece = (x: number, z: number) => x > PIECE.x && x < PIECE.x + PIECE.size && z > PIECE.z && z < PIECE.z + PIECE.size;

export interface PieceBuilding extends Building {
  floors: number;
  /** Part of the blank piece, not of the map around it. */
  inside: boolean;
}
export interface Piece {
  buildings: PieceBuilding[];
  roads: Road[];
}
/** The piece and the strip of map around it, `margin` units wide. */
export function cutPiece(island: Pick<Island, 'buildings' | 'roads'>, margin = 55): Piece {
  const near = (x: number, z: number) => x > PIECE.x - margin && x < PIECE.x + PIECE.size + margin && z > PIECE.z - margin && z < PIECE.z + PIECE.size + margin;
  return {
    buildings: island.buildings.filter((b) => near(b.x, b.z)).map((b) => ({ ...b, floors: Math.max(1, Math.round((b.height * SCALE) / 3.3)), inside: inPiece(b.x, b.z) })),
    roads: island.roads.filter((r) => (r.horizontal ? near(PIECE.x + 1, r.at) : near(r.at, PIECE.z + 1))),
  };
}
/** Index of the tallest building of the piece. */
export function tallest(p: Piece): number {
  let best = -1;
  p.buildings.forEach((b, i) => {
    if (b.inside && (best < 0 || b.height > p.buildings[best].height)) best = i;
  });
  return best;
}

/** Heights are drawn taller than they are, or a house would be a few pixels. */
const LIFT = 1.7;
const TURN = 0.42;
/**
 * Where a point of the piece lands in the picture (units from its middle, y down). tilt 0 looks
 * straight down like a 2D map: height does not show at all. tilt 1 is the 3D view. The middle of
 * the piece stays in the middle, so the place is kept when switching.
 */
export function tiltPoint(x: number, z: number, height: number, tilt: number): [number, number] {
  const dx = x - (PIECE.x + PIECE.size / 2);
  const dz = z - (PIECE.z + PIECE.size / 2);
  const a = TURN * tilt;
  const depth = dx * Math.sin(a) + dz * Math.cos(a);
  return [dx * Math.cos(a) - dz * Math.sin(a), depth * (1 - 0.42 * tilt) - height * LIFT * tilt * 0.82];
}
