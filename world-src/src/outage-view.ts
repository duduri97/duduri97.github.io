/** The dialogs of "불 꺼진 밤": five things to put right, and the one-page report at the end. */
import { T, tr } from './lang';
import { LANDMARKS, type LandmarkKey } from './island';
import {
  DOOR_LIMIT, FIXES, FRESH_MIN, GRACE_MIN, HEARD, LATEST, MACHINES, MISSED, NEWS_FROM, NIGHT_ORDERS, ORIGIN, OUTAGE_STOPS, PLANS, STOP_FLOOR, STOP_RATIO, SYNCS, TICKS,
  WINDOW, countRows, fits, goDark, judgeSync, judgeTile, judgeTrace, litAt, machineSpots, replaySince, resumeFrom, shelfState, splitPiece, temperature, tooBig, type Fix,
  type FixKey, type OutageState, type Piece, type TileAnswer,
} from './outage';
import { el, type RoomAct, type RoomKit, type TrialRoom } from './trial-view';

export interface OutageHooks {
  started(fix: FixKey): void;
  /** Put right after `goes` tries: answers what to do next. */
  solved(fix: FixKey, goes: number): RoomAct[];
  project(key: LandmarkKey): void;
}
const placeOf = (key: LandmarkKey) => LANDMARKS.find((l) => l.key === key)!;
const percent = (x: number) => Math.round(x * 100);
function node<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text = '', parent?: HTMLElement): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  e.textContent = text;
  parent?.append(e);
  return e;
}
/** The five neighbourhoods, dark or lit. */
function lights(step: number): HTMLElement {
  const lit = litAt(step);
  const row = node('ul', 'town');
  FIXES.forEach((f, i) => {
    const l = placeOf(f.at);
    const on = lit.includes(f.at);
    const li = node('li', on ? (i === step - 1 ? 'on new' : 'on') : '', '', row);
    li.innerHTML = `<i aria-hidden="true">${l.emoji}</i>`;
    node('b', '', l.place, li);
    node('small', '', on ? tr('💡 켜짐') : tr('꺼짐'), li);
  });
  return row;
}
function link(fix: Fix, hooks: OutageHooks, cls = ''): HTMLAnchorElement {
  const a = node('a', cls, `${fix.repo} ↗`);
  a.href = fix.href;
  a.target = '_blank';
  a.rel = 'noreferrer';
  a.addEventListener('click', () => hooks.project(fix.project));
  return a;
}

/** Opens fix `i` in the room. */
export function playFix(room: TrialRoom, i: number, hooks: OutageHooks): void {
  const fix = FIXES[i];
  hooks.started(fix.key);
  room.play({ emoji: fix.emoji, label: T`${placeOf(fix.at).place} · 불 꺼진 밤 ${i + 1}/${OUTAGE_STOPS.length}`, title: fix.title }, (kit) => {
    let goes = 1;
    TRIES[fix.key](kit, {
      miss: (text) => {
        goes++;
        kit.say(text, 'bad');
      },
      finish: (line) => {
        kit.clear('');
        kit.say('');
        const box = node('div', 'room-end', '', kit.stage);
        node('span', 'stamp fixed', tr('복구\n완료'), box).setAttribute('aria-hidden', 'true');
        const text = node('div', '', '', box);
        node('strong', '', line, text);
        node('p', '', fix.real, text);
        kit.stage.append(lights(i + 1));
        const next = hooks.solved(fix.key, goes).map(kit.act);
        kit.acts.append(link(fix, hooks, 'btn-ghost'));
        next[0]?.focus();
      },
    });
  });
}

interface Run {
  /** A wrong answer: shows what came of it and counts one more go. */
  miss(text: string): void;
  finish(line: string): void;
}
const TRIES: Record<FixKey, (kit: RoomKit, run: Run) => void> = { rewind, stale, resume, halt, split };

/* ------------------------------------------------ 1. winding back the minute */
function rewind(kit: RoomKit, run: Run): void {
  kit.clear(tr('경보가 울렸을 때는 이미 모두 뜨거웠어요. 시간을 되감아 가장 먼저 84℃를 넘은 설비를 찾아 눌러 주세요.'));
  let tick = TICKS;
  let done = false;
  const tall = innerWidth < 620;
  const { size, at } = machineSpots(tall);
  const svg = el('svg', { viewBox: `0 0 ${size[0]} ${size[1]}`, class: 'machines', role: 'group', 'aria-label': tr('냉각 설비 15대. 설비를 누르면 골라요') }, kit.stage);
  const views = MACHINES.map((_, i) => {
    const g = el('g', { class: 'machine', tabindex: 0, role: 'button', transform: `translate(${at[i].map(Math.round).join(' ')})` }, svg);
    el('circle', { r: 28, class: 'hit' }, g);
    el('circle', { r: 24 }, g);
    const text = el('text', { 'text-anchor': 'middle', dy: 6 }, g);
    const choose = () => {
      if (done) return;
      const v = judgeTrace(i, tick);
      if (v === 'cold') return kit.say(tr('이 설비는 이때 멀쩡했어요. 빨간 설비를 골라 주세요.'));
      if (v === 'unsure') return run.miss(tr('뜨거운 설비가 많아서 무엇이 먼저였는지 알 수 없어요. 시간을 더 되감아 보세요.'));
      if (v === 'wrong') return run.miss(tr('이 설비는 옆에서 열이 번져 온 거예요. 조금 더 앞으로 되감아 보세요.'));
      done = true;
      stop();
      g.classList.add('found');
      kit.acts.replaceChildren();
      kit.say(tr('찾았어요! 이 냉각 펌프가 가장 먼저 뜨거워졌고, 열이 옆으로 번졌어요.'), 'ok');
      kit.button(tr('🔧 펌프 밸브 잠그기'), () => run.finish(tr('시작된 곳을 찾아 막았어요. 관제센터 둘레에 불이 들어와요!'))).focus();
    };
    g.addEventListener('click', choose);
    g.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      choose();
    });
    return { g, text };
  });
  // Beside the buttons, which stay in reach on a phone held sideways.
  const row = node('label', 'minute', '', kit.acts);
  const when = node('b', '', '', row);
  const bar = node('input', '', '', row);
  Object.assign(bar, { type: 'range', min: '0', max: String(TICKS), step: '1' });
  bar.setAttribute('aria-label', tr('사고 전 1분을 되감는 막대'));
  bar.addEventListener('input', () => {
    stop();
    tick = Number(bar.value);
    draw();
  });
  let timer = 0;
  const stop = () => clearInterval(timer);
  kit.button(tr('▶ 처음부터 돌려 보기'), () => {
    stop();
    tick = 0;
    draw();
    timer = window.setInterval(() => {
      if (tick >= TICKS || !svg.isConnected) return stop();
      tick++;
      draw();
    }, 110);
  }, 'btn-ghost');
  function draw(): void {
    bar.value = String(tick);
    when.textContent = tick === TICKS ? tr('경보 순간') : T`경보 ${TICKS - tick}초 전`;
    bar.setAttribute('aria-valuetext', when.textContent);
    views.forEach(({ g, text }, i) => {
      const t = temperature(i, tick);
      g.classList.toggle('hot', t >= 84);
      g.classList.toggle('warm', t >= 66 && t < 84);
      text.textContent = `${t}°`;
      g.setAttribute('aria-label', T`설비 ${i + 1}, ${t}도`);
    });
  }
  draw();
  kit.say(tr('아래 막대를 왼쪽으로 끌면 시간이 되감겨요.'));
}

/* ------------------------------------------------ 2. the shelf when the oven is out */
function stale(kit: RoomKit, run: Run, round = 0): void {
  const o = NIGHT_ORDERS[round];
  kit.clear(T`손님 ${round + 1}/${NIGHT_ORDERS.length} · 화덕이 꺼져 새로 구울 수 없어요. 선반의 타일은 구운 지 ${FRESH_MIN}분까지 새것, ${FRESH_MIN + GRACE_MIN}분까지는 ‘조금 전 것’이에요.`);
  const shelf = node('div', 'shelf-tile', '', kit.stage);
  shelf.innerHTML = `<i aria-hidden="true">${o.emoji}</i>`;
  const info = node('div', '', '', shelf);
  node('b', '', o.tile, info);
  node('span', '', T`구운 지 ${o.age}분`, info);
  const age = node('div', 'age', '', info);
  age.setAttribute('aria-hidden', 'true');
  for (const [cls, w] of [['fresh', FRESH_MIN], ['stale', GRACE_MIN], ['gone', 20]] as const) node('span', cls, '', age).style.flexGrow = String(w);
  node('i', 'now', '', age).style.left = `${(o.age / (FRESH_MIN + GRACE_MIN + 20)) * 100}%`;
  const row = node('div', 'cards', '', kit.stage);
  row.setAttribute('role', 'group');
  row.setAttribute('aria-label', tr('손님에게 할 일 고르기'));
  const choice = (answer: TileAnswer, title: string, note: string) => {
    const b = kit.button('', () => {
      const v = judgeTile(o.age, answer);
      if (v !== 'ok') {
        b.classList.add('wrong');
        b.disabled = true;
        run.miss(
          { blank: tr('손님 지도에 하얀 구멍이 났어요. 왜 비었는지도 알 수 없대요.'), tooOld: tr('25분 전 바닷가예요. 물때가 바뀌어서 손님이 길을 잘못 들 뻔했어요.'), tooShy: tr('손님이 빈손으로 돌아섰어요. 아직 쓸 만한 타일이 선반에 있었는데요.') }[v],
        );
        return (row.querySelector('button:not(:disabled)') as HTMLElement | null)?.focus();
      }
      row.remove();
      kit.say({ fresh: tr('방금 구운 것과 다름없어요. 그대로 드렸어요.'), stale: tr('‘조금 전 타일이에요’라고 알리고 드렸어요. 손님은 가던 길을 계속 가요.'), gone: tr('너무 오래된 것은 드리지 않고, 솔직하게 말했어요.') }[shelfState(o.age)], 'ok');
      if (round + 1 < NIGHT_ORDERS.length) kit.button(tr('다음 손님 →'), () => { kit.say(''); stale(kit, run, round + 1); }).focus();
      else kit.button(tr('결과 보기'), () => run.finish(tr('화덕이 꺼진 동안에도 지도가 끊기지 않았어요!'))).focus();
    }, 'index-card', row);
    b.append(node('b', '', title), node('span', '', note));
  };
  choice('shelf', tr('📦 선반 타일 주기'), tr('오래된 것이면 그렇다고 알려요'));
  choice('blank', tr('⬜ 빈 타일 주기'), tr('일단 아무거나 드려요'));
  choice('sorry', tr('🙏 지금은 없다고 말하기'), tr('줄 수 없는 까닭을 알려요'));
}

/* ------------------------------------------------ 3. the news where it stopped */
function resume(kit: RoomKit, run: Run): void {
  kit.clear(tr('섬 소식에는 번호가 붙어 와요. 소식 줄이 끊긴 사이에 몇 건을 놓쳤어요.'));
  const list = node('ol', 'news', '', kit.stage);
  const rows = Array.from({ length: LATEST - NEWS_FROM + 1 }, (_, i) => {
    const n = NEWS_FROM + i;
    const li = node('li', n <= HEARD ? 'got' : 'lost', '', list);
    node('b', '', String(n), li);
    node('span', '', n <= HEARD ? tr('받음') : tr('놓침'), li);
    return li;
  });
  const line = node('p', 'news-line', T`✂️ ${HEARD}번 다음에 줄이 끊겼고, 지금 소식은 ${LATEST}번까지 나갔어요.`, kit.stage);
  kit.button(tr('🔌 줄 다시 잇기'), () => {
    kit.acts.replaceChildren();
    line.textContent = tr('줄을 이었어요. 전망대가 물어요. “마지막으로 받은 번호가 몇 번이에요?”');
    kit.say(tr('번호를 하나 골라 대답해 주세요.'));
    const row = node('div', 'numbers', '', kit.stage);
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', tr('대답할 번호 고르기'));
    for (const n of [HEARD - 3, HEARD, HEARD + 1, LATEST]) {
      const b = kit.button(T`${n}번`, () => {
        const { verdict, off } = resumeFrom(n);
        if (verdict !== 'ok') {
          b.disabled = true;
          run.miss(verdict === 'again' ? T`${n}번 다음부터 다시 왔어요. 이미 받은 소식 ${off}건이 또 왔네요. 알림이 두 번 울리면 헷갈려요.` : T`${n}번 다음부터만 와요. 그 앞의 ${off}건은 놓친 줄도 모르고 지나가요.`);
          return (row.querySelector('button:not(:disabled)') as HTMLElement | null)?.focus();
        }
        row.remove();
        const back = replaySince(n, LATEST);
        back.forEach((k, i) => {
          const li = rows[k - NEWS_FROM];
          li.className = 'back';
          li.style.animationDelay = `${i * 120}ms`;
          li.querySelector('span')!.textContent = MISSED[i];
        });
        list.classList.add('told');
        line.textContent = T`${n}번 다음 소식 ${back.length}건만 차례로 왔어요. 겹친 것도 빠진 것도 없어요.`;
        kit.say(tr('놓친 소식을 모두 받았어요. 검수소가 급해 보여요!'), 'ok');
        kit.button(tr('결과 보기'), () => run.finish(tr('놓친 소식만 골라 이어받았어요!'))).focus();
      }, 'btn-ghost', row);
    }
    (row.firstElementChild as HTMLElement).focus();
  });
}

/* ------------------------------------------------ 4. orders to switch places off */
function halt(kit: RoomKit, run: Run, round = 0): void {
  const o = SYNCS[round];
  const share = percent(o.stop / o.active);
  kit.clear(T`명령 ${round + 1}/${SYNCS.length} · 장부에 없는 곳의 불을 끄라는 명령이에요. 미리 보기를 살펴보고 실행할지 멈출지 정해 주세요.`);
  const dark = new Set(goDark(o));
  const grid = node('div', 'places', '', kit.stage);
  grid.setAttribute('role', 'img');
  grid.setAttribute('aria-label', T`시설 ${o.active}곳 중 ${o.stop}곳에 끄기 표시`);
  for (let i = 0; i < o.active; i++) node('span', dark.has(i) ? 'off' : '', dark.has(i) ? '✕' : '', grid);
  const facts = node('dl', 'facts', '', kit.stage);
  for (const [k, v] of [[tr('켜져 있는 곳'), T`${o.active}곳`], [tr('끄려는 곳'), T`${o.stop}곳 (${share}%)`], [tr('방금 받은 장부'), T`${o.listed}곳`]]) {
    const d = node('div', '', '', facts);
    node('dt', '', k, d);
    node('dd', '', v, d);
  }
  node('p', 'rule', T`📏 섬의 약속: 한 번에 ${STOP_FLOOR}곳 이상이면서 ${percent(STOP_RATIO)}%를 넘게 끄려 하거나, 받은 장부가 비어 있으면 멈추고 사람에게 물어요.`, kit.stage);
  kit.say('');
  const verdict = judgeSync(o);
  const answer = (go: boolean) => {
    if (go !== (verdict === 'run'))
      return run.miss(
        verdict === 'run'
          ? T`멈출 까닭이 없어요. ${o.stop}곳은 정말 문을 닫은 곳이고, 약속한 기준보다도 적어요.`
          : verdict === 'mass'
            ? T`잠깐! 정말 실행했다면 ${o.stop}곳이 한꺼번에 꺼져요. 미리 보기라서 다행이에요.`
            : tr('잠깐! 장부가 비어서 온 것뿐인데 섬 전체가 꺼질 뻔했어요. 미리 보기라서 다행이에요.'),
      );
    kit.acts.replaceChildren();
    grid.classList.add(go ? 'ran' : 'kept');
    kit.say(
      verdict === 'run'
        ? T`문 닫은 ${o.stop}곳만 껐어요. 늘 있는 정리예요.`
        : verdict === 'mass'
          ? T`멈췄어요. 알고 보니 장부가 ${o.listed}곳까지만 오다가 끊긴 거였어요.`
          : tr('멈췄어요. 장부가 비어서 온 것이지, 시설이 사라진 게 아니에요.'),
      'ok',
    );
    if (round + 1 < SYNCS.length) kit.button(tr('다음 명령 →'), () => halt(kit, run, round + 1)).focus();
    else kit.button(tr('결과 보기'), () => run.finish(tr('할 것은 하고, 수상한 명령은 멈췄어요!'))).focus();
  };
  kit.button(tr('✋ 멈추고 확인하기'), () => answer(false));
  kit.button(tr('✅ 실행하기'), () => answer(true), 'btn-ghost');
}

/* ------------------------------------------------ 5. the flood of records */
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const num = (n: number) => n.toLocaleString('en-US');
function split(kit: RoomKit, run: Run): void {
  const all = countRows(0, WINDOW);
  kit.clear(T`10분 동안 기록 ${num(all)}건이 쌓였어요. 도서관 문은 한 번에 ${num(DOOR_LIMIT)}건이 안 되어야 지나가요. 너무 큰 묶음을 눌러 시간을 반으로 나눠 주세요.`);
  let pieces: Piece[] = [[0, WINDOW]];
  let cuts = 0;
  const strip = node('div', 'strip', '', kit.stage);
  strip.setAttribute('aria-hidden', 'true');
  const row = node('div', 'bundles', '', kit.stage);
  row.setAttribute('role', 'group');
  row.setAttribute('aria-label', tr('기록 묶음'));
  const go = kit.button(tr('📦 도서관으로 옮기기'), () => {
    if (!fits(pieces)) return run.miss(T`${num(DOOR_LIMIT)}건에서 문이 막혔어요. 뒤에 남은 기록은 잃어버릴 뻔했어요. 빨간 묶음부터 나눠 주세요.`);
    kit.acts.replaceChildren();
    strip.classList.add('moved');
    row.classList.add('moved');
    kit.say(T`${num(all)}건이 한 건도 빠짐없이 들어갔어요. 한가한 시간은 크게, 몰린 1분만 잘게 나눴어요.`, 'ok');
    kit.button(tr('결과 보기'), () => run.finish(T`${cuts}번 나눠서 밀린 기록을 모두 옮겼어요!`)).focus();
  });
  function draw(focus?: number): void {
    strip.replaceChildren();
    row.replaceChildren();
    pieces.forEach((p, i) => {
      const big = tooBig(p);
      node('span', big ? 'big' : '', '', strip).style.flexGrow = String(p[1] - p[0]);
      const b = kit.button('', () => {
        pieces = splitPiece(pieces, i);
        cuts++;
        const next = pieces.findIndex(tooBig);
        kit.say(next < 0 ? tr('모두 문을 지나갈 크기가 됐어요. 이제 옮겨요!') : tr('반으로 나눴어요. 아직 큰 묶음이 있어요. 1분 사이에 기록이 몰려 있네요.'), next < 0 ? 'ok' : '');
        draw(next);
      }, big ? 'bundle big' : 'bundle', row);
      b.disabled = !big;
      b.append(node('small', '', `${clock(p[0])}–${clock(p[1])}`), node('b', '', T`${num(countRows(...p))}건`), node('span', '', big ? tr('✂️ 나누기') : tr('✓ 통과')));
    });
    if (focus === undefined) return;
    (focus < 0 ? go : (row.children[focus] as HTMLElement)).focus();
  }
  draw();
  kit.say(tr('빨간 묶음은 문을 지나갈 수 없어요.'));
}

/* ------------------------------------------------ the end */
/** Before the report: what to change so that it does not happen again. Any of them is fine. */
export function planScreen(room: TrialRoom, chosen: (plan: string) => void): void {
  room.play({ emoji: '📝', label: T`${placeOf('twin').place} · 불 꺼진 밤 ${OUTAGE_STOPS.length}/${OUTAGE_STOPS.length}`, title: tr('사고 기록 남기기') }, (kit) => {
    kit.clear(tr('불이 다 돌아왔어요. 다시 이런 밤을 맞지 않으려면 무엇부터 바꿀까요? 정답은 없어요. 하나를 고르면 기록에 적어요.'));
    kit.stage.append(lights(FIXES.length));
    const row = node('div', 'cards', '', kit.stage);
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', tr('다음을 위해 바꿀 것 고르기'));
    for (const p of PLANS) kit.button('', () => chosen(p), 'index-card', row).append(node('b', '', p));
  });
}
/** One page: when, why, how it was held, and what changes now. */
export function reportScreen(room: TrialRoom, s: OutageState, plan: string, hooks: OutageHooks, back: () => void): void {
  room.play({ emoji: '🌅', label: tr('불 꺼진 밤 · 끝'), title: tr('오늘 밤의 사고 기록') }, (kit) => {
    kit.clear('');
    const page = node('dl', 'report', '', kit.stage);
    const part = (k: string, v: string | HTMLElement) => {
      node('dt', '', k, page);
      node('dd', '', typeof v === 'string' ? v : '', page).append(...(typeof v === 'string' ? [] : [v]));
    };
    part(tr('언제'), T`한밤중. 경보가 울리기 ${TICKS - MACHINES[ORIGIN].heat}초 전에 시작됐어요.`);
    part(tr('왜'), tr('냉각 펌프 한 대가 뜨거워졌고, 열이 옆 설비로 번져 섬의 불이 꺼졌어요.'));
    const list = node('ul', 'deeds');
    FIXES.forEach((f, i) => {
      const li = node('li', '', '', list);
      const say = node('span', '', '', li);
      say.innerHTML = `<i aria-hidden="true">${placeOf(f.at).emoji}</i>`;
      say.append(f.done, ' ');
      node('small', '', s.goes[i] > 1 ? T`${s.goes[i]}번 만에` : tr('한 번에'), say);
      li.append(link(f, hooks));
    });
    part(tr('어떻게 막았나'), list);
    part(tr('다시 안 나게'), plan);
    node('p', 'deeds-note', tr('지어낸 이야기이고 숫자도 이야기용이에요. 다만 다섯 가지 방법은 위 저장소 세 곳에 실제로 만들어 둔 기능이에요. 세 곳은 각각 따로 실행돼요. 검수소에서 한 일은 spatial-openapi-sdk의 기능이에요.'), kit.stage);
    kit.button(tr('🌅 아침 맞으러 가기'), back).focus({ preventScroll: true });
  });
}
