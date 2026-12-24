import { nickname } from '../src/race';

/** Swear words, and names that would pass for the owner of the site. Compared without spaces and digits. */
const NOT_ON_THE_BOARD = [
  '시발', '씨발', '씨팔', '병신', '새끼', '지랄', '좆', '보지', '자지', '섹스', '창녀', '걸레', '느금', '니애미', '니엄마', '한남충', '김치녀', '자살',
  'fuck', 'shit', 'bitch', 'cunt', 'dick', 'penis', 'sex', 'nigg', 'fag', 'rape', 'nazi', 'hitler',
  '운영자', '관리자', '만든사람', 'admin', 'duduri', 'maker',
];

/** The nickname as it goes on the board, or null. */
export function boardName(raw: unknown): string | null {
  const name = typeof raw === 'string' && raw.length <= 40 ? nickname(raw) : null;
  if (!name) return null;
  const plain = name.toLowerCase().replace(/[\s\d]/g, '');
  return NOT_ON_THE_BOARD.some((w) => plain.includes(w)) ? null : name;
}
