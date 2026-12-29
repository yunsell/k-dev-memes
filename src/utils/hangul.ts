import type { Meme } from '../types';

const CHOSEONG = [
  'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ',
  'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
];

const HANGUL_START = 0xac00;
const HANGUL_END = 0xd7a3;

/** 문자열에서 한글 음절을 초성으로 변환한다. (예: "금요일 배포" -> "ㄱㅇㅇ ㅂㅍ") */
export function toChoseong(text: string): string {
  let result = '';
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code >= HANGUL_START && code <= HANGUL_END) {
      const idx = Math.floor((code - HANGUL_START) / 588);
      result += CHOSEONG[idx];
    } else {
      result += ch.toLowerCase();
    }
  }
  return result;
}

/** 쿼리가 순수 초성(+공백)으로만 이루어져 있는지 확인한다. */
export function isChoseongQuery(query: string): boolean {
  const trimmed = query.trim();
  if (!trimmed) return false;
  return /^[ㄱ-ㅎ\s]+$/.test(trimmed);
}

/** 일반 부분 문자열 매칭 + 한글 초성 검색을 함께 수행한다. */
export function matchesKoreanSearch(target: string, rawQuery: string): boolean {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return true;

  const normalizedTarget = target.toLowerCase();
  if (normalizedTarget.includes(query)) {
    return true;
  }

  // 공백 제거 비교
  const compactTarget = normalizedTarget.replace(/\s+/g, '');
  const compactQuery = query.replace(/\s+/g, '');
  if (compactTarget.includes(compactQuery)) {
    return true;
  }

  // 초성 매칭 (예: "ㄱㅇㅇ" -> "금요일", "ㄹㄱㅅ" -> "레거시", "ㅍㄱ" -> "판교")
  const targetChoseong = toChoseong(target).replace(/\s+/g, '');
  if (isChoseongQuery(query)) {
    return targetChoseong.includes(compactQuery);
  }

  const queryChoseong = toChoseong(query).replace(/\s+/g, '');
  return queryChoseong.length >= 2 && targetChoseong.includes(queryChoseong) && isChoseongQuery(query);
}

export function searchMemes(memes: Meme[], query: string): Meme[] {
  const trimmed = query.trim();
  if (!trimmed) return memes;

  // 여러 단어 공백 검색 지원 (AND 매칭)
  const tokens = trimmed.split(/\s+/).filter(Boolean);

  return memes.filter((meme) => {
    const searchableFields = [
      meme.title,
      meme.filename,
      meme.caption,
      meme.usage,
      meme.category,
      meme.contributor,
      ...meme.tags,
      meme.code ?? '',
    ];

    return tokens.every((token) =>
      searchableFields.some((field) => matchesKoreanSearch(field, token)),
    );
  });
}
