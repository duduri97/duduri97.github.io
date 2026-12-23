/** The dialogs of the delivery depot: two short troubles, each ending with a number that was measured. */
import {
  BIG_LIGHT, BIG_SLOW, CALLS, DELIVERIES, EXAMPLE, FLEET, MORE_SCOOTERS, POOL_REPORT, POST, ROUND, SCOOTERS, morning, sendOrders, type DeliveryKey, type Garage,
} from './delivery';
import { T, tr } from './lang';
import { node, type RoomAct, type RoomKit, type TrialRoom } from './trial-view';

export interface DeliveryHooks {
  /** Trouble `i` is put right: answers what to do next. */
  solved(i: number): RoomAct[];
  project(): void;
}
interface Ending {
  title: string;
  stamp: string;
  real: string;
  links: [label: string, href: string][];
  facts?: [string, string][];
}
const TICK_MS = 90;

const ENDINGS: Record<DeliveryKey, () => Ending> = {
  leak: () => ({
    title: T`주문 ${CALLS}건을 모두 배달했어요!`,
    stamp: `${CALLS}\n/ ${CALLS}`,
    real: T`📏 재현 실험에서 잰 값이에요. 게이트웨이가 ‘바뀐 것 없음(304)’으로 답할 때 연결을 돌려주지 않아, 연결 ${FLEET}개가 33번째 요청에서 바닥났어요. 고친 뒤에는 ${CALLS}번 모두 성공했고 붙잡힌 연결은 0개였어요.`,
    links: [[tr('과정 읽기 ↗'), POST], [tr('예제 코드 ↗'), EXAMPLE]],
  }),
  block: () => ({
    title: tr('큰 짐을 가볍게 하니 줄이 사라졌어요!'),
    stamp: tr('0.9초\n→ 0.005'),
    real: tr('📏 점 100만 건을 넣은 지도 API에서 네 번 잰 가운데값이에요. 작은 지도 요청 100건 중 95건이 이 시간 안에 끝났어요. 첫 값은 잴 때마다 0.3~1.1초로 달랐어요.'),
    facts: [[tr('연결 10개'), tr('0.9초')], [tr('연결 30개로 늘림'), tr('0.18초')], [tr('10개, 조회를 고침'), tr('0.005초')]],
    links: [[tr('측정 기록 ↗'), POOL_REPORT]],
  }),
};

/** Opens trouble `i` in the room. */
export function playDelivery(room: TrialRoom, i: number, calm: boolean, hooks: DeliveryHooks): void {
  const key = DELIVERIES[i];
  const title = { leak: tr('스쿠터가 안 돌아와요'), block: tr('큰 짐이 모두를 막아요') }[key];
  room.play({ emoji: '🛵', label: T`배달 본부 ${i + 1}/${DELIVERIES.length}`, title }, (kit) => {
    const finish = () => {
      const e = ENDINGS[key]();
      kit.clear('');
      kit.say('');
      const box = node('div', 'room-end', '', kit.stage);
      node('span', 'stamp fixed', e.stamp, box).setAttribute('aria-hidden', 'true');
      const text = node('div', '', '', box);
      node('strong', '', e.title, text);
      node('p', '', e.real, text);
      if (e.facts) {
        const list = node('dl', 'facts', '', kit.stage);
        for (const [k, v] of e.facts) {
          const d = node('div', '', '', list);
          node('dt', '', k, d);
          node('dd', '', v, d);
        }
      }
      const next = hooks.solved(i).map(kit.act);
      for (const [label, href] of e.links) {
        const a = node('a', 'btn-ghost', label, kit.acts);
        Object.assign(a, { href, target: '_blank', rel: 'noreferrer' });
        a.addEventListener('click', hooks.project);
      }
      next[0]?.focus();
    };
    ({ leak, block })[key](kit, calm, finish);
  });
}

/** Cards to choose from. A wrong one says why and stays off; the right one takes the cards away. */
function cards(kit: RoomKit, label: string, list: { title: string; note: string; run(wrong: (text: string) => void, right: () => void): void }[]): void {
  const row = node('div', 'cards', '', kit.stage);
  row.setAttribute('role', 'group');
  row.setAttribute('aria-label', label);
  for (const c of list) {
    const b = kit.button('', () => {
      const wrong = (text: string) => {
        b.classList.add('wrong');
        b.disabled = true;
        kit.say(text, 'bad');
        (row.querySelector('button:not(:disabled)') as HTMLElement | null)?.focus();
      };
      c.run(wrong, () => row.remove());
    }, 'index-card', row);
    b.append(node('b', '', c.title), node('span', '', c.note));
  }
  (row.firstElementChild as HTMLElement).focus();
}

/* ------------------------------------------------ 1. scooters that never come back */
function leak(kit: RoomKit, _calm: boolean, finish: () => void): void {
  kit.clear(T`스쿠터 ${FLEET}대로 지도를 날라요. 요즘 손님은 “지도 바뀌었나요?” 하고 묻기만 해요. 주문을 보내 보세요.`);
  const count = node('p', 'fleet-count', '', kit.stage);
  const yard = node('div', 'fleet', '', kit.stage);
  yard.setAttribute('aria-hidden', 'true');
  let g: Garage = { free: FLEET, served: 0, failed: 0 };
  const draw = () => {
    yard.replaceChildren();
    for (let i = 0; i < FLEET; i++) node('span', i < g.free ? '' : 'gone', i < g.free ? '🛵' : '', yard);
    count.textContent = T`남은 스쿠터 ${g.free}대 · 배달 ${g.served}건 · 실패 ${g.failed}건`;
  };
  draw();
  kit.say('');
  const send = kit.button(T`📦 주문 ${ROUND}건 보내기`, () => {
    g = sendOrders(g, ROUND, false);
    draw();
    if (!g.failed) return kit.say(g.free ? tr('“그대로예요” 하고 전했는데… 스쿠터가 안 돌아오네요?') : tr('배달은 다 했는데 스쿠터가 한 대도 없어요. 다음 주문은 어떡하죠?'), g.free ? '' : 'bad');
    send.remove();
    kit.say(T`${FLEET + 1}번째 주문부터 보낼 스쿠터가 없어요! 어떻게 고칠까요?`, 'bad');
    cards(kit, tr('고치는 방법 고르기'), [
      { title: tr('🛵 스쿠터 더 사기'), note: T`${FLEET * 2}대로 늘려요`, run: (wrong) => wrong(T`${FLEET * 2 + 1}번째 주문에서 또 멈춰요. 멈추는 때를 늦췄을 뿐이에요.`) },
      { title: tr('🔌 본부 껐다 켜기'), note: tr('모두 새로 시작해요'), run: (wrong) => wrong(T`${FLEET}대가 돌아왔지만 ${FLEET + 1}번째 주문에서 똑같이 멈춰요.`) },
      {
        title: tr('↩️ 빈손이어도 반납하기'),
        note: tr('전할 지도가 없어도 돌려놔요'),
        run: (_, right) => {
          right();
          g = sendOrders({ free: FLEET, served: 0, failed: 0 }, CALLS, true);
          draw();
          kit.say(T`${CALLS}건을 보냈는데 ${g.free}대가 그대로 있어요. 반납을 잊은 것이 까닭이었어요!`, 'ok');
          kit.button(tr('결과 보기'), finish).focus();
        },
      },
    ]);
  });
}

/* ------------------------------------------------ 2. big loads in front of everybody */
function block(kit: RoomKit, calm: boolean, finish: () => void): void {
  kit.clear(T`스쿠터 ${SCOOTERS}대. 온 섬이 담긴 큰 지도(🗺️)는 오래 걸리고, 동네 지도(✉️)는 금방이에요. 누가 줄을 만드는지 보세요.`);
  const count = node('p', 'fleet-count', '', kit.stage);
  const yard = node('div', 'fleet day', '', kit.stage);
  const line = node('div', 'waiting', '', kit.stage);
  for (const e of [yard, line]) e.setAttribute('aria-hidden', 'true');
  let timer = 0;
  /** Plays one morning, then says what came of it. */
  const play = (scooters: number, bigTicks: number, then: (waiting: number) => void) => {
    clearInterval(timer);
    const frames = morning(scooters, bigTicks);
    let t = calm ? frames.length - 1 : 0;
    const draw = () => {
      const f = frames[t];
      yard.replaceChildren();
      for (let i = 0; i < scooters; i++) node('span', i < f.big ? 'big' : i < f.big + f.small ? 'small' : '', i < f.big ? '🗺️' : i < f.big + f.small ? '✉️' : '🛵', yard);
      line.textContent = '🙋'.repeat(f.waiting);
      count.textContent = T`큰 지도 나르는 중 ${f.big}대 · 기다리는 사람 ${f.waiting}명`;
    };
    draw();
    const end = () => {
      clearInterval(timer);
      then(frames.at(-1)!.waiting);
    };
    if (calm) return end();
    timer = window.setInterval(() => {
      if (!yard.isConnected) return clearInterval(timer);
      t++;
      draw();
      if (t === frames.length - 1) end();
    }, TICK_MS);
  };
  yard.append(...Array.from({ length: SCOOTERS }, () => node('span', '', '🛵')));
  count.textContent = T`큰 지도 나르는 중 ${0}대 · 기다리는 사람 ${0}명`;
  kit.say('');
  const start = kit.button(tr('▶ 문 열기'), () => {
    start.remove();
    play(SCOOTERS, BIG_SLOW, (waiting) => {
      kit.say(T`큰 지도가 스쿠터를 모두 차지했어요. 금방 끝날 동네 지도 손님까지 ${waiting}명이 기다려요!`, 'bad');
      const wait = (go: () => void) => {
        kit.say('');
        kit.stage.querySelectorAll<HTMLButtonElement>('.index-card').forEach((b) => (b.style.visibility = 'hidden'));
        go();
      };
      const show = () => kit.stage.querySelectorAll<HTMLButtonElement>('.index-card').forEach((b) => (b.style.visibility = ''));
      cards(kit, tr('고치는 방법 고르기'), [
        {
          title: tr('🛵 스쿠터 더 사기'),
          note: T`${MORE_SCOOTERS}대로 늘려요`,
          run: (wrong) =>
            wait(() =>
              play(MORE_SCOOTERS, BIG_SLOW, () => {
                show();
                wrong(tr('줄은 없어졌지만 큰 지도는 여전히 느려요. 일이 줄지 않아서 동네 지도도 덩달아 늦어져요.'));
              }),
            ),
        },
        { title: tr('⏱️ 오래 기다리면 돌려보내기'), note: tr('줄은 짧아져요'), run: (wrong) => wrong(tr('줄은 짧아졌지만 손님이 빈손으로 돌아갔어요. 큰 짐은 그대로예요.')) },
        {
          title: tr('📦 큰 짐 미리 줄여 두기'),
          note: tr('점을 묶은 요약본을 만들어 둬요'),
          run: (_, right) =>
            wait(() =>
              play(SCOOTERS, BIG_LIGHT, () => {
                right();
                kit.say(T`똑같이 ${SCOOTERS}대인데 아무도 안 기다려요. 스쿠터가 아니라 짐이 문제였어요!`, 'ok');
                kit.button(tr('결과 보기'), finish).focus();
              }),
            ),
        },
      ]);
    });
  });
}
