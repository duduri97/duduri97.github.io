/**
 * The four ropes on the screen for "지붕을 연 친구들", laid out as the corners are seen from above.
 * Keys 1 to 4, a click or a tap let one out a handful; the rules are in ways-play.ts.
 */
import { T, tr } from './lang';
import { ROPE, highest, letOut, newRopes, type Ropes } from './ways-play';

/** The corner (see ROOF_CORNERS) behind each key: far left, far right, near left, near right. */
export const ROPE_KEYS = [2, 1, 3, 0] as const;
export const ROPE_COLORS = ['#dc2626', '#b45309', '#15803d', '#2563eb'] as const;

export interface RopePanel {
  open(on: (result: 'more' | 'tilt' | 'down', ropes: Ropes) => void): void;
  close(): void;
  readonly shown: boolean;
  press(key: number): void;
  /** The key that is safe to press next (for tests), or null when closed. */
  next(): number | null;
}

export function createRopePanel(root: HTMLElement): RopePanel {
  let ropes: Ropes = newRopes();
  let tell: ((result: 'more' | 'tilt' | 'down', ropes: Ropes) => void) | null = null;
  root.innerHTML = `<p id="rope-say" role="status"></p><div class="rope-keys">${ROPE_KEYS.map(
    (_, i) => `<button type="button" class="s${i + 1}" data-rope="${i}" aria-label="${T`${i + 1}번 줄 풀기`}"><b>${i + 1}</b><i aria-hidden="true"><u></u></i></button>`,
  ).join('')}</div>`;
  const say = root.querySelector('#rope-say')!;
  const keys = [...root.querySelectorAll<HTMLButtonElement>('[data-rope]')];
  const draw = () =>
    keys.forEach((b, i) => {
      const out = ropes.out[ROPE_KEYS[i]];
      (b.querySelector('u') as HTMLElement).style.width = `${(out / ROPE) * 100}%`;
      b.classList.toggle('done', out >= ROPE);
      b.classList.toggle('help', ropes.misses >= 2 && ROPE_KEYS[i] === highest(ropes));
    });

  const panel: RopePanel = {
    get shown() {
      return !!tell;
    },
    open(on) {
      ropes = newRopes();
      tell = on;
      root.hidden = false;
      say.textContent = tr('🪢 덜 풀린 줄부터 1~4로 풀어요');
      draw();
    },
    close() {
      tell = null;
      root.hidden = true;
    },
    press(key) {
      if (!tell || key < 0 || key >= ROPE_KEYS.length) return;
      const { next, result } = letOut(ropes, ROPE_KEYS[key]);
      ropes = next;
      draw();
      if (result === 'end') say.textContent = tr('👍 이 줄은 다 풀었어요');
      else {
        say.textContent = result === 'tilt' ? tr('😮 기울어요! 덜 풀린 줄부터 풀어요') : tr('🪢 좋아요, 고르게 내려가요');
        tell(result, ropes);
      }
    },
    next: () => (tell ? ROPE_KEYS.findIndex((c) => c === highest(ropes)) : null),
  };
  root.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-rope]');
    if (b) panel.press(Number(b.dataset.rope));
  });
  return panel;
}
