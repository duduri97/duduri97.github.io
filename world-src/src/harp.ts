/**
 * The four strings on the screen for "다윗의 수금": the tune is played with sound and light, then the
 * visitor repeats it with the keys 1 to 4, a click or a tap. The rules are in story-play.ts.
 */
import { T, tr } from './lang';
import { SONGS, STRINGS, helpString, newPlaying, pluck, type Playing } from './story-play';

export interface Harp {
  open(song: number): void;
  close(): void;
  readonly shown: boolean;
  /** True while the visitor's turn has come. */
  readonly ready: boolean;
  /** The string to pluck next (for tests), or null while listening. */
  next(): number | null;
  press(string: number): void;
  /** `now` in seconds of real time. */
  update(now: number): void;
}

const BEAT = 0.62;
const LEAD = 0.9;
const GLOW = 0.42;

export function createHarp(root: HTMLElement, hooks: { sound(string: number): void; song(index: number): void; leave(): void }): Harp {
  let play: Playing = newPlaying();
  let shown = false;
  let ready = false;
  /** When the tune began to play, on the clock given to update(). */
  let since: number | null = null;
  let sung = 0;
  let clock = 0;
  const lit = [0, 0, 0, 0];

  root.innerHTML = `<p id="harp-say" role="status"></p><div class="harp-strings">${STRINGS.map(
    (_, i) => `<button type="button" class="s${i + 1}" data-string="${i}" aria-label="${T`${i + 1}번 줄`}"><i aria-hidden="true"></i><b>${i + 1}</b></button>`,
  ).join('')}</div><div class="harp-acts"><button type="button" id="harp-again">${tr('🔁 다시 듣기')}</button><button type="button" id="harp-leave">${tr('그만하기')}</button></div>`;
  const say = root.querySelector('#harp-say')!;
  const strings = [...root.querySelectorAll<HTMLButtonElement>('[data-string]')];
  const tell = (text: string) => {
    if (say.textContent !== text) say.textContent = text;
  };
  const listen = (text: string) => {
    ready = false;
    since = null;
    sung = 0;
    root.classList.remove('ready');
    tell(text);
  };
  const strike = (i: number) => {
    lit[i] = clock + GLOW;
    hooks.sound(i);
  };
  const intro = () => T`👂 ${play.song + 1}번째 가락을 들어 보세요`;

  const harp: Harp = {
    get shown() {
      return shown;
    },
    get ready() {
      return ready;
    },
    open(song) {
      play = newPlaying(song);
      shown = true;
      root.hidden = false;
      listen(intro());
    },
    close() {
      shown = ready = false;
      root.hidden = true;
      lit.fill(0);
    },
    next: () => (shown && ready ? SONGS[play.song][play.at] : null),
    press(i) {
      if (!shown || !ready || i < 0 || i >= STRINGS.length) return;
      strike(i);
      const { next, result } = pluck(play, i);
      const was = play.song;
      play = next;
      if (result === 'wrong') listen(play.misses >= 2 ? tr('괜찮아요. 이번에는 칠 줄이 빛나요') : tr('괜찮아요. 한 번 더 들어 볼까요?'));
      else if (result === 'note') tell(T`🎶 좋아요! (${play.at}/${SONGS[was].length})`);
      else {
        if (play.song < SONGS.length) listen(intro());
        else ready = false;
        hooks.song(was);
      }
    },
    update(now) {
      clock = now;
      if (!shown) return;
      if (!ready && play.song < SONGS.length) {
        since ??= now;
        const tune = SONGS[play.song];
        // One note a frame at most, so a slow machine still plays them one by one.
        if (sung < tune.length && now - since >= LEAD + sung * BEAT) {
          strike(tune[sung]);
          since = now - LEAD - sung * BEAT;
          sung += 1;
        } else if (sung >= tune.length && now - since >= LEAD + sung * BEAT) {
          ready = true;
          root.classList.add('ready');
          tell(tr('🎶 이제 똑같이 따라 해 보세요'));
        }
      }
      const help = ready ? helpString(play) : null;
      strings.forEach((b, i) => {
        b.classList.toggle('lit', lit[i] > now);
        b.classList.toggle('help', help === i);
      });
    },
  };
  root.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button');
    if (!b) return;
    if (b.dataset.string) harp.press(Number(b.dataset.string));
    else if (b.id === 'harp-again' && ready) {
      play = { ...play, at: 0 };
      listen(intro());
    } else if (b.id === 'harp-leave') hooks.leave();
  });
  return harp;
}
