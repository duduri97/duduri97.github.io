/**
 * A postcard of where the walker stands: one frame of the world on a white card with the place, the
 * date and a stamp. It is drawn in the browser, and saved or shared only when the visitor asks.
 */
import { LANG, T, tr } from './lang';

/** Size of the picture on the card: wide on a desktop, tall on a phone held upright. */
export const photoSize = (aspect: number): [number, number] => (aspect < 0.8 ? [1080, 1350] : [1600, 1000]);
const two = (n: number) => String(n).padStart(2, '0');
export const photoFile = (d: Date) => `portfolio-world-${d.getFullYear()}${two(d.getMonth() + 1)}${two(d.getDate())}-${two(d.getHours())}${two(d.getMinutes())}.png`;
export const photoDate = (d: Date) => `${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}.`;

const EDGE = 44;
const FOOT = 150;
const FONT = '"Pretendard Variable", Pretendard, sans-serif';

function draw(picture: HTMLCanvasElement, place: string, when: Date): HTMLCanvasElement {
  const { width, height } = picture;
  const card = document.createElement('canvas');
  card.width = width + EDGE * 2;
  card.height = height + EDGE + FOOT;
  const g = card.getContext('2d')!;
  g.fillStyle = '#fffdf7';
  g.fillRect(0, 0, card.width, card.height);
  g.drawImage(picture, EDGE, EDGE);
  const line = EDGE + height;
  g.textBaseline = 'middle';
  g.fillStyle = '#18181b';
  g.font = `800 50px ${FONT}`;
  g.fillText(place, EDGE + 4, line + 56);
  g.fillStyle = '#71717a';
  g.font = `500 27px ${FONT}`;
  g.fillText(`${photoDate(when)}  ·  duduri97.github.io/world`, EDGE + 4, line + 106);
  // The stamp overlaps the lower edge of the picture, like a real one.
  g.save();
  g.translate(card.width - EDGE - 104, line + 32);
  g.rotate(-0.16);
  g.globalAlpha = 0.9;
  g.strokeStyle = g.fillStyle = '#4f46e5';
  g.lineWidth = 6;
  g.beginPath();
  g.arc(0, 0, 84, 0, Math.PI * 2);
  g.fillStyle = 'rgba(255, 253, 247, 0.88)';
  g.fill();
  g.stroke();
  g.lineWidth = 2;
  g.beginPath();
  g.arc(0, 0, 73, 0, Math.PI * 2);
  g.stroke();
  g.fillStyle = '#4f46e5';
  g.textAlign = 'center';
  g.font = `800 32px ${FONT}`;
  g.fillText('WORLD', 0, -8);
  g.font = `700 19px ${FONT}`;
  g.fillText('duduri97', 0, 24);
  g.restore();
  return card;
}

export interface PhotoRoom {
  readonly open: boolean;
  show(picture: HTMLCanvasElement, place: string): Promise<void>;
}
export interface PhotoHooks {
  kept(how: 'save' | 'share'): void;
  retake(): void;
  closed(): void;
  failed(): void;
}
export function createPhotoRoom(dialog: HTMLDialogElement, hooks: PhotoHooks): PhotoRoom {
  let url = '';
  let again = false;
  dialog.addEventListener('close', () => {
    URL.revokeObjectURL(url);
    dialog.replaceChildren();
    if (again) hooks.retake();
    else hooks.closed();
    again = false;
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  return {
    get open() {
      return dialog.open;
    },
    async show(picture, place) {
      const when = new Date();
      // The card uses the page's font; without it the text would jump to another one.
      await document.fonts?.load(`800 50px ${FONT}`, place).catch(() => undefined);
      const blob = await new Promise<Blob | null>((done) => draw(picture, place, when).toBlob(done, 'image/png'));
      if (!blob) return hooks.failed();
      url = URL.createObjectURL(blob);
      const name = photoFile(when);
      dialog.innerHTML = `
        <div class="room-head"><div><span class="d-label">duduri97 · Portfolio World</span><h2 id="photo-title" tabindex="-1">${tr('📷 기념사진')}</h2></div>
          <button type="button" class="room-close" data-close aria-label="${tr('사진 닫기')}">✕</button></div>
        <img class="photo" src="${url}" alt="">
        <p class="photo-note">${tr('사진은 이 브라우저 안에서만 만들어지고, 어디에도 보내지 않아요.')}</p>
        <div class="room-acts"><a class="btn-primary" download="${name}" href="${url}">${tr('사진 저장')}</a><button type="button" class="btn-ghost" data-share hidden>${tr('공유하기')}</button><button type="button" class="btn-ghost" data-again>${tr('다시 찍기')}</button></div>`;
      dialog.querySelector('img')!.alt = T`포트폴리오 월드에서 찍은 기념사진. 장소는 ${place}`;
      dialog.querySelector('[data-close]')!.addEventListener('click', () => dialog.close());
      dialog.querySelector('[data-again]')!.addEventListener('click', () => {
        again = true;
        dialog.close();
      });
      dialog.querySelector('[download]')!.addEventListener('click', () => hooks.kept('save'));
      const share = dialog.querySelector<HTMLButtonElement>('[data-share]')!;
      const what = { files: [new File([blob], name, { type: 'image/png' })], title: 'Portfolio World', url: `https://duduri97.github.io/world/${LANG === 'en' ? '?lang=en' : ''}` };
      share.hidden = !navigator.canShare?.(what);
      share.addEventListener('click', () => {
        // Closing the share sheet is not an error.
        navigator.share(what).then(
          () => hooks.kept('share'),
          () => undefined,
        );
      });
      dialog.showModal();
      dialog.querySelector<HTMLElement>('h2')!.focus();
    },
  };
}
