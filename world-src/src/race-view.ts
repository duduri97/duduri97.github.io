/** The window of the race: the boards before it, and the time, place and nickname after it. */
import { LANG, T, tr } from './lang';
import { clockText, dareLink, nickname, weekOf } from './race';
import { boards, forgetMe, nameRun, newKey, type Boards, type Mine, type Placed, type Row } from './race-api';

export interface RaceRoomHooks {
  mine(): Mine;
  keep(m: Mine): void;
  start(): void;
  closed(): void;
}
/** What the server said about a run: still asking, its place, or not on the board. */
export type Verdict = Promise<Placed | null>;
export interface RaceRoom {
  readonly open: boolean;
  board(dare: number | null): void;
  result(run: { steps: number; ticket: string | null; dare: number | null; record: boolean }, verdict: Verdict): void;
}

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = ''): HTMLElementTagNameMap[K] => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};
const button = (cls: string, text: string, run: () => void) => {
  const b = el('button', cls, text);
  b.type = 'button';
  b.addEventListener('click', run);
  return b;
};
const seconds = (steps: number) => T`${clockText(steps)}초`;
const MEDALS = ['🥇', '🥈', '🥉'];

export function createRaceRoom(dialog: HTMLDialogElement, hooks: RaceRoomHooks): RaceRoom {
  let go = false;
  let shownBoard: 'week' | 'all' = 'week';
  /** Goes up with every new window, so a late answer does not write into the next one. */
  let turn = 0;
  dialog.addEventListener('close', () => {
    turn++;
    dialog.replaceChildren();
    if (go) hooks.start();
    else hooks.closed();
    go = false;
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  const start = () => {
    go = true;
    dialog.close();
  };

  function head(title: string): HTMLElement {
    const h = el('div', 'room-head');
    const box = el('div');
    const t = el('h2', '', title);
    t.id = 'race-title';
    t.tabIndex = -1;
    box.append(el('span', 'd-label', tr('타일 공장 → 언덕 전망대')), t);
    const x = button('room-close', '✕', () => dialog.close());
    x.setAttribute('aria-label', tr('대회 창 닫기'));
    h.append(box, x);
    return h;
  }
  function open(...parts: HTMLElement[]): number {
    dialog.replaceChildren(...parts);
    if (!dialog.open) dialog.showModal();
    return ++turn;
  }

  function line(r: Row, i: number, tag: string | null): HTMLElement {
    const li = el('li', r.tag === tag ? 'me' : '');
    const n = el('span', 'n', MEDALS[i] ?? String(i + 1));
    const who = el('span', 'who', r.name);
    if (r.tag === tag) who.append(el('small', '', tr('나')));
    const on = el('span', 'on', r.device === 'phone' ? '📱' : '⌨️');
    on.title = r.device === 'phone' ? tr('휴대폰으로 달림') : tr('PC로 달림');
    li.append(n, who, on, el('b', '', clockText(r.steps)));
    return li;
  }
  /** Two boards behind one pair of buttons. */
  function boardBox(): { box: HTMLElement; fill(b: Boards | null): void } {
    const box = el('div', 'race-board');
    const tabs = el('div', 'race-tabs');
    const list = el('ol');
    const note = el('p', 'race-note', tr('순위를 불러오는 중…'));
    let data: Boards | null = null;
    const pick = (which: 'week' | 'all') => {
      shownBoard = which;
      for (const b of tabs.children) b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.board === which));
      if (!data) return;
      const rows = data[which];
      list.replaceChildren(...rows.map((r, i) => line(r, i, hooks.mine().tag)));
      list.hidden = !rows.length;
      const week = which === 'week' ? tr('이번 주 순위는 월요일마다 새로 시작해요.') : '';
      note.textContent = rows.length ? week : tr('아직 아무도 없어요. 첫 번째로 이름을 올려 보세요!');
      note.hidden = !note.textContent;
    };
    for (const [which, text] of [['week', tr('이번 주')], ['all', tr('전체')]] as const) {
      const b = button('', text, () => pick(which));
      b.dataset.board = which;
      tabs.append(b);
    }
    list.hidden = true;
    box.append(tabs, list, note);
    pick(shownBoard);
    return {
      box,
      fill(b) {
        data = b;
        if (b) pick(shownBoard);
        else note.textContent = tr('순위를 불러오지 못했어요. 달리기는 할 수 있어요.');
      },
    };
  }
  async function loadBoards(into: ReturnType<typeof boardBox>, mark: number, marks?: HTMLElement): Promise<void> {
    const a = await boards();
    if (mark !== turn) return;
    into.fill(a.ok ? a.data : null);
    if (marks && a.ok && a.data.maker !== null) marks.append(el('span', '', T`만든 사람 ${seconds(a.data.maker)}`));
  }

  function share(steps: number): HTMLButtonElement {
    const link = dareLink(steps, LANG);
    const b = button('btn-ghost', tr('🔗 도전 링크 보내기'), async () => {
      const text = T`스쿠터 배달 대회 ${seconds(steps)}! 깰 수 있어요?`;
      try {
        if (navigator.share && matchMedia('(pointer: coarse)').matches) return await navigator.share({ title: 'Portfolio World', text, url: link });
      } catch (e) {
        if ((e as Error).name === 'AbortError') return;
      }
      try {
        await navigator.clipboard.writeText(`${text} ${link}`);
        b.textContent = tr('✓ 링크를 복사했어요');
      } catch {
        // No clipboard: show the link to copy by hand.
        const box = el('input', 'race-link');
        box.readOnly = true;
        box.value = link;
        box.setAttribute('aria-label', tr('도전 링크'));
        b.replaceWith(box);
        box.select();
      }
    });
    return b;
  }

  function board(dare: number | null): void {
    const mine = hooks.mine();
    const into = boardBox();
    const brief = el('p', 'room-brief', dare ? T`${seconds(dare)}에 도전장이 왔어요. 더 빨리 배달해 보세요!` : tr('타일 상자를 싣고 언덕 전망대까지, 누가 가장 빠를까요?'));
    if (dare) brief.classList.add('race-dare');
    const marks = el('p', 'race-marks');
    if (mine.best !== null) marks.append(el('span', '', T`내 최고 ${seconds(mine.best)}`));
    const acts = el('div', 'room-acts');
    const first = button('btn-primary', tr('🏁 출발하기'), start);
    acts.append(first);
    if (mine.best !== null) acts.append(share(mine.best));
    if (mine.key && mine.tag) {
      let sure = false;
      const drop = button('race-drop', tr('순위에서 내 기록 지우기'), async () => {
        if (!sure) {
          sure = true;
          drop.textContent = tr('한 번 더 누르면 지워요');
          return;
        }
        drop.disabled = true;
        const a = await forgetMe(mine.key!);
        if (a.ok) hooks.keep({ ...hooks.mine(), key: null, tag: null, posted: null, name: '' });
        if (mark !== turn) return;
        drop.textContent = a.ok ? tr('✓ 지웠어요') : tr('지우지 못했어요. 잠시 뒤에 다시 해 주세요.');
        drop.disabled = a.ok;
        sure = false;
        if (a.ok) void loadBoards(into, mark);
      });
      acts.append(drop);
    }
    const mark = open(head(tr('🏁 스쿠터 배달 대회')), brief, into.box, marks, acts);
    first.focus();
    void loadBoards(into, mark, marks);
  }

  function result(run: { steps: number; ticket: string | null; dare: number | null; record: boolean }, verdict: Verdict): void {
    const big = el('p', 'race-time', clockText(run.steps));
    const say = el('p', 'room-say');
    say.setAttribute('role', 'status');
    const beat = run.dare === null ? 0 : run.dare - run.steps;
    const words: string[] = [];
    if (beat === 0 && run.dare !== null) words.push(tr('똑같은 기록이에요! 한 번 더!'));
    else if (run.dare !== null) words.push(beat > 0 ? T`🎉 도전 성공! ${clockText(beat)}초 빨랐어요.` : T`${clockText(-beat)}초 모자라요. 한 번 더!`);
    else if (run.record) words.push(tr('🎉 내 최고 기록이에요!'));
    const tell = (more = '') => {
      say.textContent = [...words, more].filter(Boolean).join(' ');
    };
    tell(run.ticket ? tr('순위를 확인하는 중…') : '');
    const form = el('form', 'race-name');
    form.hidden = true;
    const again = button('btn-primary', tr('↺ 다시 달리기'), start);
    const acts = el('div', 'room-acts');
    acts.append(again, share(run.steps), button('btn-ghost', tr('🏆 순위 보기'), () => board(run.dare)));
    const mark = open(head(beat > 0 ? tr('도전 성공!') : tr('배달 완료!')), big, say, form, acts);
    again.focus();

    void verdict.then((placed) => {
      if (mark !== turn) return;
      if (!placed) return tell(tr('이번 기록은 순위에 올리지 못했어요. 이 브라우저에는 남아 있어요.'));
      const mine = hooks.mine();
      const week = weekOf(Date.now());
      if (mine.posted?.week === week && mine.posted.steps <= run.steps) return tell(T`이번 주 내 기록은 ${seconds(mine.posted.steps)}예요.`);
      tell(T`이번 주 ${placed.week.rank}등 기록이에요!`);
      askName(form, mine, run, (named) => {
        if (mark !== turn) return;
        tell(T`이번 주 ${named.week.rank}등, 전체 ${named.all.rank}등으로 올렸어요!`);
        const into = boardBox();
        form.replaceWith(into.box);
        again.focus();
        void loadBoards(into, mark);
      });
    });
  }

  function askName(form: HTMLFormElement, mine: Mine, run: { steps: number; ticket: string | null }, done: (p: Placed) => void): void {
    const label = el('label', '', tr('순위에 올릴 별명'));
    const input = el('input');
    input.maxLength = 10;
    input.value = mine.name;
    input.autocomplete = 'off';
    input.spellcheck = false;
    label.append(input);
    const send = el('button', 'btn-primary', tr('올리기'));
    const hint = el('small', '', tr('모두에게 보여요. 실명은 쓰지 마세요. 별명, 기록, 달린 길만 저장해요.'));
    hint.id = 'race-hint';
    hint.setAttribute('role', 'status');
    input.setAttribute('aria-describedby', hint.id);
    const wrong = (text: string) => {
      hint.textContent = text;
      hint.className = 'bad';
      send.disabled = false;
      input.focus();
    };
    form.append(label, send, hint);
    form.hidden = false;
    // On a phone the keyboard would cover the time just driven.
    if (!matchMedia('(pointer: coarse)').matches) input.select();
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (send.disabled) return;
      const name = nickname(input.value);
      if (!name) return wrong(tr('한글·영문·숫자로 2~10자를 적어 주세요. 연락처는 안 돼요.'));
      send.disabled = true;
      const key = hooks.mine().key ?? newKey();
      const a = await nameRun(run.ticket!, name, key);
      if (!a.ok) {
        if (a.status === 422) return wrong(tr('이 별명은 쓸 수 없어요. 다른 별명을 적어 주세요.'));
        return wrong(a.status === 404 || a.status === 409 ? tr('이 기록은 이미 올렸거나 시간이 지났어요.') : tr('올리지 못했어요. 잠시 뒤에 다시 눌러 주세요.'));
      }
      hooks.keep({ ...hooks.mine(), key, name: a.data.name, tag: a.data.tag, posted: { week: weekOf(Date.now()), steps: run.steps } });
      done(a.data);
    });
  }

  return {
    get open() {
      return dialog.open;
    },
    board,
    result,
  };
}
