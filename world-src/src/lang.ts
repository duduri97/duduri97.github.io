/**
 * Korean or English. The Korean sentence stays in the code and is also the key of the English one
 * (en.ts), so the code reads as before and the English text is only downloaded when it is needed.
 */
export type Lang = 'ko' | 'en';
export const LANG_KEY = 'duduri97-world-lang';

/** ?lang= wins, then what the visitor chose before, then the languages of the browser. */
export function pickLang(query: string, saved: string | null, browser: readonly string[]): Lang {
  const asked = new URLSearchParams(query).get('lang');
  if (asked === 'ko' || asked === 'en') return asked;
  if (saved === 'ko' || saved === 'en') return saved;
  return !browser.length || browser.some((l) => l.toLowerCase().startsWith('ko')) ? 'ko' : 'en';
}

export function saveLang(lang: Lang): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* private mode */
  }
}
function current(): Lang {
  if (typeof document === 'undefined') return 'ko';
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(LANG_KEY);
  } catch {
    /* private mode */
  }
  return pickLang(location.search, saved, navigator.languages ?? [navigator.language]);
}

export const LANG: Lang = current();
const EN: Record<string, string> | null = LANG === 'en' ? (await import('./en')).EN : null;

/** Puts the values of a sentence into its {0}, {1}… */
export const fill = (text: string, values: unknown[]) => text.replace(/\{(\d+)\}/g, (_, i) => String(values[Number(i)]));

/** One phrase in the visitor's language. */
export const tr = (ko: string): string => EN?.[ko] ?? ko;

/** The same for a sentence with values: T`엽전 ${n}개`. */
export function T(parts: TemplateStringsArray, ...values: unknown[]): string {
  const key = parts.reduce((s, p, i) => (i ? `${s}{${i - 1}}${p}` : p), '');
  return fill(tr(key), values);
}

/** Puts the page itself (index.html, written in Korean) into English. */
export function translatePage(root: Element): void {
  document.documentElement.lang = LANG;
  if (!EN) return;
  document.title = `${tr('포트폴리오 월드')} — duduri97`;
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const n = walk.currentNode;
    const ko = n.nodeValue!.trim();
    if (ko && EN[ko]) n.nodeValue = n.nodeValue!.replace(ko, EN[ko]);
  }
  for (const el of root.querySelectorAll('[aria-label], [title]'))
    for (const a of ['aria-label', 'title']) {
      const ko = el.getAttribute(a);
      if (ko && EN[ko]) el.setAttribute(a, EN[ko]);
    }
}
