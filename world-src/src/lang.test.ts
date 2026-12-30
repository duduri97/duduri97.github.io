/// <reference types="vite/client" />
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import html from '../index.html?raw';
import { EN } from './en';
import { fill, pickLang, tr, T } from './lang';
import { photoDate, photoFile, photoSize } from './photo';
import { ALL_CHAPTERS } from './story';
import { babble } from './story-play';

const HANGUL = /[가-힣]/;
const FILES = import.meta.glob<string>(['./*.ts', '!./*.test.ts', '!./en.ts', '!./sampleData.ts'], { query: '?raw', import: 'default', eager: true });

/** Every Korean phrase in the code: `used` goes through tr() or T, `bare` does not. */
function phrases(): { used: Set<string>; bare: Set<string> } {
  const used = new Set<string>();
  const bare = new Set<string>();
  for (const [f, text] of Object.entries(FILES)) {
    const file = ts.createSourceFile(f, text, ts.ScriptTarget.Latest, true);
    const visit = (n: ts.Node): void => {
      if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) {
        const p = n.parent;
        const wrapped = (ts.isCallExpression(p) && p.expression.getText() === 'tr') || (ts.isTaggedTemplateExpression(p) && p.tag.getText() === 'T');
        if (HANGUL.test(n.text)) (wrapped ? used : bare).add(n.text);
      } else if (ts.isTemplateExpression(n)) {
        const key = n.head.text + n.templateSpans.map((s, i) => `{${i}}${s.literal.text}`).join('');
        if (HANGUL.test(key)) (ts.isTaggedTemplateExpression(n.parent) && n.parent.tag.getText() === 'T' ? used : bare).add(key);
      }
      ts.forEachChild(n, visit);
    };
    visit(file);
  }
  return { used, bare };
}
/** Korean in index.html: the texts and the two attributes translatePage() changes. */
function pagePhrases(): string[] {
  const body = html.split('<body>')[1].replace(/<!--.*?-->/gs, '');
  const texts = [...body.matchAll(/>([^<]+)</g)].map((m) => m[1].trim());
  const attrs = [...body.matchAll(/(?:aria-label|title)="([^"]+)"/g)].map((m) => m[1]);
  return [...texts, ...attrs].filter((t) => HANGUL.test(t));
}

describe('English', () => {
  const { used, bare } = phrases();
  const page = pagePhrases();

  it('has every phrase of the code and the page, and nothing left over', () => {
    expect(used.size).toBeGreaterThan(400);
    const need = new Set([...used, ...page]);
    expect([...need].filter((k) => !EN[k])).toEqual([]);
    // Region names are compared as they are and translated when shown.
    expect(Object.keys(EN).filter((k) => !need.has(k) && !bare.has(k))).toEqual([]);
  });
  it('leaves only names the code compares, and the signs in the village, outside tr()', () => {
    expect([...bare].sort()).toEqual(
      ['물 위', '배 위', '물고기 뱃속', '고기잡이배', '폭풍 속의 배', '프로젝트 캠퍼스', '샘플시 도심', '전망 언덕', '바닷가', '돌다리', '바닷길', '한옥 마을', '바다', '한국어', '안녕!'].sort(),
    );
    for (const k of bare) if (!['한국어'].includes(k)) expect(EN[k], k).toBeTruthy();
  });
  it('keeps the values of each sentence and holds no Korean', () => {
    for (const [ko, en] of Object.entries(EN)) {
      const slots = (s: string) => [...new Set(s.match(/\{\d+\}/g) ?? [])].sort();
      expect(slots(en), ko).toEqual(slots(ko));
      expect(HANGUL.test(en), en).toBe(false);
    }
  });
  it('keeps the round phone button readable: short words, few of them', () => {
    for (const c of ALL_CHAPTERS)
      for (const s of c.steps)
        for (const label of [s.act, ...(s.acts ?? []), ...(s.others ?? []).map((o) => o.act)]) {
          if (!label) continue;
          const words = EN[label].replace(/^\S+\s/, '');
          expect(words.length, words).toBeLessThanOrEqual(16);
          for (const w of words.split(' ')) expect(w.length, words).toBeLessThanOrEqual(8);
          // In Korean four letters fill the button; three lines are the most it holds.
          const ko = label.replace(/^\S+\s/, '').split(' ');
          expect(ko.length, label).toBeLessThanOrEqual(3);
          for (const w of ko) expect(w.length, label).toBeLessThanOrEqual(4);
        }
  });
});

describe('language choice', () => {
  it('goes by the address, then the last choice, then the browser', () => {
    expect(pickLang('?lang=en', 'ko', ['ko-KR'])).toBe('en');
    expect(pickLang('', 'ko', ['en-US'])).toBe('ko');
    expect(pickLang('?lang=xx', null, ['en-US', 'ko'])).toBe('ko');
    expect(pickLang('', 'junk', ['de-DE', 'en'])).toBe('en');
    expect(pickLang('', null, [])).toBe('ko');
  });
  it('is Korean without a browser, and fills the values in any order', () => {
    expect(tr('시작')).toBe('시작');
    expect(T`🪙 엽전 ${3}/${30}`).toBe('🪙 엽전 3/30');
    expect(fill('Keep {1} of {0}', [10, 3])).toBe('Keep 3 of 10');
  });
  it('mixes up English words too, still letters and always the same', () => {
    const line = 'Pass me a brick!';
    expect(babble(line, 0)).toBe(line);
    expect(babble(line, 0.5)).not.toBe(line);
    expect(babble(line, 1)).toMatch(/^[A-Za-z! ]+$/);
    expect(babble(line, 1)).toBe(babble(line, 1));
  });
});

describe('postcard', () => {
  it('is wide on a desktop and tall on a phone, with a dated name', () => {
    expect(photoSize(1.6)).toEqual([1600, 1000]);
    expect(photoSize(0.46)).toEqual([1080, 1350]);
    expect(photoFile(new Date(2026, 11, 5, 9, 7))).toBe('portfolio-world-20261205-0907.png');
    expect(photoDate(new Date(2026, 11, 5))).toBe('2026. 12. 5.');
  });
});
