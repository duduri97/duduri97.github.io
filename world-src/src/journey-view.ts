/** The dialogs of "빈 지도를 채워라": the blank piece, a layer put back, and the last page. */
import { T, tr } from './lang';
import { LANDMARKS, type LandmarkKey } from './island';
import { DEEDS, STOPS, layersAt, type Piece } from './journey';
import { pieceView } from './piece-view';
import type { RoomAct, Screen } from './trial-view';

export interface JourneyTravel {
  ride(): void;
  walk(): void;
}
const placeOf = (key: LandmarkKey) => LANDMARKS.find((l) => l.key === key)!;
const narrow = () => innerWidth < 620;

/** A small picture of the map as it is before the stop `step`, with the names of its layers. */
function progress(piece: Piece, step: number): HTMLElement {
  const box = document.createElement('div');
  box.className = 'piece-box';
  const v = pieceView(piece, narrow(), tr('섬 지도의 한 조각'));
  v.setLayers(layersAt(step));
  if (step >= STOPS.length) v.setTilt(1);
  const list = document.createElement('ul');
  list.className = 'piece-layers';
  STOPS.forEach((s, i) => {
    if (!s.layer) return;
    const li = document.createElement('li');
    li.className = i < step ? (i === step - 1 ? 'on new' : 'on') : '';
    li.textContent = `${i < step ? '✓' : '·'} ${s.layer.name}`;
    list.append(li);
  });
  box.append(v.svg, list);
  return box;
}
function travelActs(step: number, travel: JourneyTravel): RoomAct[] {
  const l = placeOf(STOPS[step].key);
  return [
    { label: T`${l.emoji} ${l.place}까지 바로 가기`, run: travel.ride },
    { label: tr('🚶 걸어가기'), run: travel.walk, ghost: true },
  ];
}

/** The first look from the lookout. */
export function noticeScreen(piece: Piece, travel: JourneyTravel): Screen {
  return {
    emoji: '🧩', label: tr('언덕 위 전망대 · 이야기'), title: tr('지도 한 조각이 비었어요'),
    brief: tr('전망대에서 섬 지도를 펴 보니 한 동네가 통째로 비어 있어요. 건물을 돌며 한 겹씩 채워 봐요.'),
    body: [progress(piece, 1)], acts: travelActs(1, travel),
  };
}
/** After a try: the layer just won goes onto the map. `step` is the stop to do next. */
export function layerPart(piece: Piece, step: number, travel: JourneyTravel, end: () => void): { body: HTMLElement; acts: RoomAct[] } {
  const box = progress(piece, step);
  const p = document.createElement('p');
  p.className = 'piece-line';
  p.textContent = T`🧩 지도에 ‘${STOPS[step - 1].layer!.name}’ 한 겹을 채웠어요.`;
  box.prepend(p);
  return { body: box, acts: step < STOPS.length ? travelActs(step, travel) : [{ label: tr('🎉 완성된 지도 보기'), run: end }] };
}
/** A place solved before the story came by: no need to do it twice. */
export function againScreen(key: LandmarkKey, line: string, acts: RoomAct[]): Screen {
  const l = placeOf(key);
  return { emoji: l.emoji, label: `${l.place} · ${l.name}`, title: tr('전에 풀어 둔 곳이에요'), brief: line, body: [], acts };
}
/** Everything done, building by building, with the way to each real project. */
export function endScreen(piece: Piece, project: (key: LandmarkKey) => void, back: () => void): Screen {
  const list = document.createElement('ul');
  list.className = 'deeds';
  for (const d of DEEDS) {
    const l = placeOf(d.key);
    const li = document.createElement('li');
    const say = document.createElement('span');
    say.innerHTML = `<i aria-hidden="true">${l.emoji}</i>`;
    say.append(d.line);
    const a = document.createElement('a');
    a.href = l.href;
    a.target = '_blank';
    a.rel = 'noreferrer';
    a.textContent = `${l.name} ↗`;
    a.addEventListener('click', () => project(l.key));
    li.append(say, a);
    list.append(li);
  }
  const note = document.createElement('p');
  note.className = 'deeds-note';
  note.textContent = tr('다섯 저장소는 각각 따로 실행돼요. 이 이야기는 섬에서 하나로 엮어 본 것이고, 지도 조각은 가상 데이터예요.');
  return { emoji: '🎉', label: tr('빈 지도를 채워라 · 끝'), title: tr('지도가 완성됐어요'), brief: tr('다섯 건물에서 한 일이에요. 실제 프로젝트는 여기서 바로 열 수 있어요.'), body: [progress(piece, STOPS.length), list, note], acts: [{ label: tr('섬으로 돌아가기'), run: back }] };
}
