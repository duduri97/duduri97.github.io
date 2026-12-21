/**
 * The inside of a building: one dialog, three small tries. It owns its own markup and knows
 * nothing about the 3D world; main.ts opens it and hears when it starts, is solved and closes.
 */
import { T, tr } from './lang';
import { LANDMARKS } from './island';
import {
  CARDS, FLOOR, INDEX_READS, NODES, PIPES, RUPTURES, SCAN_READS, SHAPES, TRIALS, checkShape, judgeValves, moveVertex, supply, turnPages,
  type Pt, type Trial, type TrialKey,
} from './trials';

export interface TrialHooks {
  started(key: TrialKey): void;
  solved(key: TrialKey): void;
  /** The visitor followed the link to the real project. */
  project(key: TrialKey): void;
  closed(): void;
}
export interface TrialRoom {
  open(key: TrialKey): void;
  readonly current: TrialKey | null;
}

const SVG = 'http://www.w3.org/2000/svg';
type Attrs = Record<string, string | number>;
function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Attrs, parent?: Element, text?: string): SVGElementTagNameMap[K] {
  const e = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  if (text !== undefined) e.textContent = text;
  parent?.append(e);
  return e;
}

export function createTrialRoom(dialog: HTMLDialogElement, hooks: TrialHooks): TrialRoom {
  let current: Trial | null = null;
  dialog.innerHTML = `
    <div class="room-head"><span class="emoji" aria-hidden="true"></span><div><span class="d-label"></span><h2 id="room-title" tabindex="-1"></h2></div>
      <button type="button" class="room-close" data-close aria-label="${tr('체험 닫기')}">✕</button></div>
    <p class="room-brief"></p>
    <div class="room-stage"></div>
    <p class="room-say" role="status"></p>
    <div class="room-acts"></div>`;
  const q = <T extends Element>(s: string) => dialog.querySelector(s) as T;
  const stage = q<HTMLElement>('.room-stage');
  const acts = q<HTMLElement>('.room-acts');
  const say = (text: string, tone: '' | 'ok' | 'bad' = '') => {
    q<HTMLElement>('.room-say').textContent = text;
    q<HTMLElement>('.room-say').className = `room-say ${tone}`;
  };
  function button(label: string, run: () => void, cls = 'btn-primary', parent: HTMLElement = acts): HTMLButtonElement {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.textContent = label;
    b.addEventListener('click', run);
    parent.append(b);
    return b;
  }
  function clear(brief: string): void {
    q<HTMLElement>('.room-brief').textContent = brief;
    stage.replaceChildren();
    acts.replaceChildren();
    // The button just pressed is gone: keep the keyboard inside the room, not on the page behind.
    // The close button is skipped, or a stray Space would shut the room.
    q<HTMLElement>('h2').focus();
  }

  /* ------------------------------------------------ inspection hall */
  function qa(round = 0): void {
    const shape = SHAPES[round];
    clear(T`${round + 1}/${SHAPES.length} · ${shape.name} — 꼭짓점을 끌어서 꼬인 선을 풀어 주세요.`);
    let pts: Pt[] = shape.points;
    const svg = el('svg', { viewBox: `0 0 ${FLOOR[0]} ${FLOOR[1]}`, class: 'floor', role: 'group', 'aria-label': T`꼬인 도형: ${shape.name}` });
    const grid = el('g', { class: 'grid' }, svg);
    for (let x = 40; x < FLOOR[0]; x += 40) el('line', { x1: x, y1: 0, x2: x, y2: FLOOR[1] }, grid);
    for (let y = 40; y < FLOOR[1]; y += 40) el('line', { x1: 0, y1: y, x2: FLOOR[0], y2: y }, grid);
    const body = el('polygon', { 'fill-rule': 'evenodd' }, svg);
    const mark = el('g', { class: 'mark' }, svg);
    el('circle', { r: 20 }, mark);
    el('path', { d: 'M-7 -7L7 7M7 -7L-7 7' }, mark);
    const dots = pts.map((_, i) => {
      const g = el('g', { class: 'dot', tabindex: 0, role: 'button', 'aria-label': T`꼭짓점 ${i + 1}. 방향키로 옮겨요` }, svg);
      el('circle', { r: 15 }, g);
      el('text', { 'text-anchor': 'middle', dy: 6 }, g, String(i + 1));
      g.addEventListener('keydown', (e) => {
        const d: Record<string, Pt> = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] };
        if (!d[e.key]) return;
        e.preventDefault();
        pts = moveVertex(pts, i, [pts[i][0] + d[e.key][0], pts[i][1] + d[e.key][1]]);
        draw();
      });
      return g;
    });
    const stamp = button(tr('도장 받기'), () => {
      const r = checkShape(pts);
      if (!r.ok) return;
      if (round + 1 < SHAPES.length) return qa(round + 1);
      finish(tr('두 도형 모두 검수를 통과했어요!'));
    });
    function draw(): void {
      const r = checkShape(pts);
      body.setAttribute('points', pts.map((p) => p.join(',')).join(' '));
      svg.classList.toggle('good', r.ok);
      dots.forEach((g, i) => g.setAttribute('transform', `translate(${pts[i].join(' ')})`));
      mark.style.display = r.ok ? 'none' : '';
      if (!r.ok) mark.setAttribute('transform', `translate(${r.at.map(Math.round).join(' ')})`);
      stamp.disabled = !r.ok;
      stamp.textContent = !r.ok ? tr('선을 풀면 통과') : round + 1 < SHAPES.length ? tr('통과! 다음 도형 →') : tr('검수 도장 받기');
      if (r.ok) say(tr('선이 풀렸어요. 이제 면적을 제대로 잴 수 있어요.'), 'ok');
      else
        say(
          { cross: tr('빨간 표시에서 선이 서로 지나가요. 이대로는 면적도 틀리게 나와요.'), touch: tr('꼭짓점이 다른 선에 붙어 있어요. 조금 더 떼어 주세요.'), flat: tr('너무 납작해요. 조금 더 펼쳐 주세요.') }[r.reason],
          'bad',
        );
    }
    // The nearest corner follows the finger, so small screens need no careful aim.
    let held: number | null = null;
    const at = (e: PointerEvent): Pt => {
      const r = svg.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width) * FLOOR[0], ((e.clientY - r.top) / r.height) * FLOOR[1]];
    };
    const far = (p: Pt, i: number) => Math.hypot(pts[i][0] - p[0], pts[i][1] - p[1]);
    svg.addEventListener('pointerdown', (e) => {
      const p = at(e);
      const i = pts.map((_, k) => k).sort((a, b) => far(p, a) - far(p, b))[0];
      if (far(p, i) > 60) return;
      held = i;
      svg.setPointerCapture(e.pointerId);
      dots[i].classList.add('held');
    });
    svg.addEventListener('pointermove', (e) => {
      if (held === null) return;
      pts = moveVertex(pts, held, at(e));
      draw();
    });
    const drop = () => {
      held = null;
      dots.forEach((g) => g.classList.remove('held'));
    };
    svg.addEventListener('pointerup', drop);
    svg.addEventListener('pointercancel', drop);
    stage.append(svg);
    draw();
  }

  /* ------------------------------------------------ library */
  const COLS = 40;
  function shelf(total: number): { svg: SVGSVGElement; fill(n: number): void } {
    const rows = Math.ceil(total / COLS);
    const svg = el('svg', { viewBox: `0 0 ${COLS * 16} ${rows * 16}`, class: 'shelf', 'aria-hidden': 'true' });
    const cells = Array.from({ length: total }, (_, i) => el('rect', { x: (i % COLS) * 16 + 1.5, y: Math.floor(i / COLS) * 16 + 1.5, width: 13, height: 13, rx: 2.5 }, svg));
    return { svg, fill: (n) => cells.forEach((c, i) => c.classList.toggle('read', i < n)) };
  }
  function lane(title: string, total: number): { fill(n: number): void } {
    const box = document.createElement('div');
    box.className = 'lane';
    box.innerHTML = `<div class="lane-top"><b>${title}</b><span class="n"></span></div>`;
    const s = shelf(total);
    box.append(s.svg);
    stage.append(box);
    return {
      fill(n) {
        s.fill(n);
        box.querySelector('.n')!.textContent = T`${n}칸 읽음`;
      },
    };
  }
  function sql(): void {
    clear(tr('도서관에 이력 3만 건이 있어요. ACC-00001 계정의 ‘발송 완료’ 중 가장 최근 20건을 찾아 주세요. (한 칸 = 읽은 버퍼 1개)'));
    let read = 0;
    const whole = lane(tr('① 책장을 처음부터 넘기기'), SCAN_READS);
    whole.fill(0);
    say(tr('먼저 색인 없이 찾아 봐요. 버튼을 눌러 책장을 넘기세요.'));
    const turn = button(tr('📖 넘기기'), () => {
      read = turnPages(read);
      whole.fill(read);
      if (read < SCAN_READS) {
        say(read > SCAN_READS / 2 ? tr('20건쯤은 이미 봤지만 멈출 수 없어요. 더 최근 것이 뒤에 있을지도 몰라요.') : tr('아직이에요. 다른 계정 이력이 잔뜩 섞여 있어요.'));
        return;
      }
      turn.remove();
      say(T`${SCAN_READS}칸을 다 읽고, 모은 것을 최신순으로 정렬하고서야 20건을 골랐어요. 이번엔 색인 카드를 골라 보세요.`, 'bad');
      pickCard();
    });
    function pickCard(): void {
      const row = document.createElement('div');
      row.className = 'cards';
      row.setAttribute('role', 'group');
      row.setAttribute('aria-label', tr('색인 카드 고르기'));
      for (const c of CARDS) {
        const b = button('', () => {
          say(c.note, c.right ? 'ok' : 'bad');
          if (!c.right) return b.classList.add('wrong');
          row.remove();
          const short = lane(tr('② 색인 카드로 찾기'), INDEX_READS);
          short.fill(INDEX_READS);
          button(tr('결과 보기'), () => finish(T`같은 20건인데 읽은 양이 ${SCAN_READS}칸에서 ${INDEX_READS}칸으로 줄었어요!`)).focus();
        }, 'index-card', row);
        b.innerHTML = `<small>${tr('색인')}</small><b>${c.title}</b><code>${c.columns}</code>`;
      }
      stage.append(row);
      (row.firstElementChild as HTMLElement).focus();
    }
  }

  /* ------------------------------------------------ control centre */
  // Left to right on a wide screen, top to bottom on a narrow one so the names stay readable.
  const WIDE: Record<string, Pt> = {
    'W-SRC': [52, 140], 'V-W1': [160, 140], 'W-J1': [262, 140], 'V-W2': [370, 72], 'V-W3': [370, 208], 'W-B1': [560, 36], 'W-B2': [560, 106], 'W-B3': [560, 176], 'W-B4': [560, 246],
  };
  const TALL: Record<string, Pt> = {
    'W-SRC': [180, 30], 'V-W1': [180, 98], 'W-J1': [180, 164], 'V-W2': [92, 224], 'V-W3': [268, 224], 'W-B1': [47, 316], 'W-B2': [136, 316], 'W-B3': [224, 316], 'W-B4': [313, 316],
  };
  function twin(round = 0): void {
    const { pipe: broken, brief } = RUPTURES[round];
    clear(`${round + 1}/${RUPTURES.length} · ${brief}`);
    const tall = innerWidth < 620;
    const pos = tall ? TALL : WIDE;
    const closed = new Set<string>();
    const svg = el('svg', { viewBox: tall ? '0 0 360 350' : '0 0 640 282', class: 'pipes', role: 'group', 'aria-label': tr('상수관 그림. 밸브를 누르면 잠기고 열려요') });
    const lines = PIPES.map((p) => el('line', { x1: pos[p.from][0], y1: pos[p.from][1], x2: pos[p.to][0], y2: pos[p.to][1], class: p.id === broken ? 'pipe broken' : 'pipe' }, svg));
    const bp = PIPES.find((p) => p.id === broken)!;
    const burst = el('g', { class: 'burst', transform: `translate(${(pos[bp.from][0] + pos[bp.to][0]) / 2} ${(pos[bp.from][1] + pos[bp.to][1]) / 2})` }, svg);
    el('circle', { r: 15 }, burst);
    el('text', { 'text-anchor': 'middle', dy: 6 }, burst, '💥');
    const draws: (() => void)[] = [];
    for (const n of NODES) {
      const [x, y] = pos[n.id];
      const g = el('g', { class: `node ${n.kind}`, transform: `translate(${x} ${y})` }, svg);
      if (n.kind === 'building') {
        const w = tall ? 82 : 124;
        el('rect', { x: -w / 2, y: -26, width: w, height: 52, rx: 9 }, g);
        el('text', { 'text-anchor': 'middle', dy: -4, class: 'name' }, g, n.label);
        const state = el('text', { 'text-anchor': 'middle', dy: 15, class: 'state' }, g);
        draws.push(() => {
          const dry = supply(broken, closed).dry.includes(n.id);
          g.classList.toggle('dry', dry);
          state.textContent = dry ? T`단수 ${n.homes}세대` : T`${n.homes}세대`;
        });
      } else if (n.kind === 'valve') {
        g.setAttribute('tabindex', '0');
        g.setAttribute('role', 'switch');
        g.setAttribute('aria-label', T`${n.label} 잠그기`);
        el('circle', { r: 30, class: 'hit' }, g);
        el('circle', { r: 19 }, g);
        const wheel = el('path', { d: 'M-9 0H9M0 -9V9', class: 'wheel' }, g);
        const side = tall && n.id !== 'V-W1' ? (x < 180 ? -26 : 26) : 0;
        const name = tall
          ? el('text', { class: 'name', 'text-anchor': side < 0 ? 'end' : 'start', x: side || 26, dy: 5 }, g)
          : el('text', { class: 'name', 'text-anchor': 'middle', dy: n.id === 'V-W3' ? 38 : -28 }, g);
        const toggle = () => {
          if (!closed.delete(n.id)) closed.add(n.id);
          draw();
        };
        g.addEventListener('click', toggle);
        g.addEventListener('keydown', (e) => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          toggle();
        });
        draws.push(() => {
          const shut = closed.has(n.id);
          g.classList.toggle('shut', shut);
          g.setAttribute('aria-checked', String(shut));
          wheel.setAttribute('transform', shut ? 'rotate(45)' : '');
          name.textContent = shut ? T`${n.label} 잠금` : n.label;
        });
      } else {
        el('circle', { r: n.kind === 'source' ? 22 : 9 }, g);
        if (n.kind === 'source') {
          el('text', { 'text-anchor': 'middle', dy: 7, class: 'pic' }, g, '💧');
          el('text', { class: 'name', 'text-anchor': tall ? 'start' : 'middle', x: tall ? 30 : 0, dy: tall ? 5 : -30 }, g, n.label);
        }
      }
    }
    function draw(): void {
      const { wet, homes } = supply(broken, closed);
      PIPES.forEach((p, i) => lines[i].classList.toggle('wet', wet.has(p.id)));
      burst.classList.toggle('leaking', wet.has(broken));
      for (const d of draws) d();
      say(closed.size ? T`지금 ${homes ? T`${homes}세대가 단수예요` : tr('단수된 집은 없어요')}. ${wet.has(broken) ? tr('물은 아직 새고 있어요.') : tr('새던 물은 멈췄어요.')}` : tr('밸브를 눌러 잠가 보세요.'));
    }
    const check = button(tr('이대로 수리 시작'), () => {
      const r = judgeValves(broken, closed);
      if (r.verdict === 'leak') return say(tr('아직 물이 새고 있어요. 배수지에서 터진 곳까지 오는 길을 막아야 해요.'), 'bad');
      if (r.verdict === 'wide') return say(T`물은 멈췄지만 ${r.homes}세대가 단수예요. 터진 곳에 더 가까운 밸브만 잠그면 ${r.best}세대로 줄어요.`, 'bad');
      if (r.verdict === 'back') return say(tr('위쪽 물은 멈췄지만, 아래쪽 관에 남은 물이 거꾸로 흘러나와요. 양쪽을 모두 막아 주세요.'), 'bad');
      if (round + 1 < RUPTURES.length) {
        say(T`딱 맞아요! 단수를 ${r.best}세대로 막았어요.`, 'ok');
        svg.classList.add('done');
        check.remove();
        button(tr('다음 관 →'), () => twin(round + 1)).focus();
        return;
      }
      finish(tr('두 곳 모두 막았어요! 굵은 관은 네 건물이 다 단수라 우회 급수가 필요해요.'));
    });
    stage.append(svg);
    draw();
  }

  /* ------------------------------------------------ the end: stamp and the real thing */
  function finish(line: string): void {
    const t = current!;
    const l = LANDMARKS.find((m) => m.key === t.key)!;
    clear('');
    const box = document.createElement('div');
    box.className = 'room-end';
    box.innerHTML = `<span class="stamp" aria-hidden="true"></span><div><strong></strong><p></p></div>`;
    box.querySelector('.stamp')!.textContent = t.stamp;
    box.querySelector('strong')!.textContent = line;
    box.querySelector('p')!.textContent = t.real;
    stage.append(box);
    say('');
    const a = document.createElement('a');
    a.className = 'btn-primary';
    a.href = l.href;
    a.target = '_blank';
    a.rel = 'noreferrer';
    a.textContent = l.href.includes('duduri97.github.io') ? tr('진짜 데모 열기 ↗') : tr('진짜 저장소 열기 ↗');
    a.addEventListener('click', () => hooks.project(t.key));
    acts.append(a);
    button(tr('다시 해 보기'), () => begin(t), 'btn-ghost');
    button(tr('섬으로 돌아가기'), () => dialog.close(), 'btn-ghost');
    a.focus();
    hooks.solved(t.key);
  }

  function begin(t: Trial): void {
    ({ qa, sql, twin })[t.key]();
  }
  q('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    current = null;
    stage.replaceChildren();
    acts.replaceChildren();
    hooks.closed();
  });

  return {
    open(key) {
      if (current) return;
      current = TRIALS.find((t) => t.key === key)!;
      q<HTMLElement>('.emoji').textContent = current.emoji;
      q<HTMLElement>('.d-label').textContent = T`${current.place} · 30초 체험`;
      q<HTMLElement>('h2').textContent = current.title;
      begin(current);
      dialog.showModal();
      q<HTMLElement>('h2').focus();
      hooks.started(key);
    },
    get current() {
      return current?.key ?? null;
    },
  };
}
