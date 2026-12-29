import React, { useMemo, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  FileCode2,
  Flame,
  Image as ImageIcon,
  Search,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import type { CategoryId, Meme } from '../types';
import { CATEGORIES } from '../data/extras';
import { searchMemes } from '../utils/hangul';
import { CodeBlock } from './CodeBlock';

interface MemeGridViewProps {
  categoryId: CategoryId;
  memes: Meme[];
  likedIds: Set<string>;
  activeTagFilter: string | null;
  onClearTagFilter: () => void;
  onSelectTag: (tag: string) => void;
  onOpenMeme: (meme: Meme) => void;
  onCopyMarkdown: (meme: Meme) => Promise<void>;
  onCopyAsset: (meme: Meme) => Promise<void>;
  onToggleLike: (memeId: string) => void;
  onRandomMeme: () => void;
}

type FormatFilter = 'all' | 'image' | 'code';
type SortMode = 'popular' | 'latest' | 'shuffle';

export const MemeGridView: React.FC<MemeGridViewProps> = ({
  categoryId,
  memes,
  likedIds,
  activeTagFilter,
  onClearTagFilter,
  onSelectTag,
  onOpenMeme,
  onCopyMarkdown,
  onCopyAsset,
  onToggleLike,
  onRandomMeme,
}) => {
  const [inlineQuery, setInlineQuery] = useState('');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all');
  const [sortMode, setSortMode] = useState<SortMode>('popular');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const categoryMeta = useMemo(
    () => CATEGORIES.find((c) => c.id === categoryId) ?? CATEGORIES[0],
    [categoryId],
  );

  const filteredMemes = useMemo(() => {
    let list =
      categoryId === 'all' ? memes : memes.filter((m) => m.category === categoryId);

    if (activeTagFilter) {
      list = list.filter((m) => m.tags.includes(activeTagFilter));
    }

    if (formatFilter !== 'all') {
      list = list.filter((m) => m.type === formatFilter);
    }

    if (inlineQuery.trim()) {
      list = searchMemes(list, inlineQuery);
    }

    const copied = [...list];
    if (sortMode === 'popular') {
      copied.sort(
        (a, b) =>
          b.likes + (likedIds.has(b.id) ? 1 : 0) - (a.likes + (likedIds.has(a.id) ? 1 : 0)),
      );
    } else if (sortMode === 'latest') {
      copied.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    } else {
      // 결정론적 셔플(버튼 클릭 시 seed 증가)
      copied.sort((a, b) => {
        const ha = Math.sin(a.id.charCodeAt(0) * 9301 + shuffleSeed * 49297);
        const hb = Math.sin(b.id.charCodeAt(0) * 9301 + shuffleSeed * 49297);
        return ha - hb;
      });
    }
    return copied;
  }, [memes, categoryId, activeTagFilter, formatFilter, inlineQuery, sortMode, shuffleSeed, likedIds]);

  const handleQuickAction = async (
    e: React.MouseEvent,
    key: string,
    fn: () => Promise<void>,
  ) => {
    e.stopPropagation();
    await fn();
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1400);
  };

  return (
    <div className="h-full overflow-y-auto px-5 py-5 md:px-7">
      {/* Header Banner */}
      <div className="mb-5 flex flex-col gap-4 border-b border-[var(--vsc-border)] pb-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="mb-1.5 flex items-center gap-2 font-mono-code text-xs text-[var(--vsc-muted)]">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: categoryMeta.accentColor }}
            />
            <span>workspace / {categoryMeta.folderName}</span>
            <span>·</span>
            <span>{filteredMemes.length} files</span>
          </div>
          <h1 className="text-xl font-bold text-[var(--vsc-fg-bright)] md:text-2xl">
            {categoryMeta.label}
          </h1>
          <p className="mt-1 text-sm text-[var(--vsc-muted)]">{categoryMeta.shortDesc}</p>
        </div>

        {/* Inline search + Random button */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:w-64 sm:flex-initial">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--vsc-muted)]" />
            <input
              type="text"
              value={inlineQuery}
              onChange={(e) => setInlineQuery(e.target.value)}
              placeholder="폴더 내 검색 (초성: ㄱㅇㅇ, ㄹㄱㅅ)"
              className="w-full rounded border border-[var(--vsc-border)] bg-[var(--vsc-input)] py-1.5 pl-8 pr-3 text-xs text-[var(--vsc-fg-bright)] placeholder:text-[var(--vsc-muted)] focus:border-[var(--vsc-accent)] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={onRandomMeme}
            className="inline-flex items-center gap-1.5 rounded bg-[var(--vsc-accent)] px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            랜덤 밈 뽑기
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: '전체 포맷' },
              { id: 'image', label: '🖼️ 짤방 (SVG/이미지)' },
              { id: 'code', label: '💻 코드·주석 밈' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFormatFilter(f.id)}
              className={`rounded border px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                formatFilter === f.id
                  ? 'border-[var(--vsc-accent)] bg-[var(--vsc-accent-soft)] text-[var(--vsc-fg-bright)]'
                  : 'border-[var(--vsc-border)] bg-[var(--vsc-card)] text-[var(--vsc-muted)] hover:text-[var(--vsc-fg)]'
              }`}
            >
              {f.label}
            </button>
          ))}

          {activeTagFilter && (
            <button
              type="button"
              onClick={onClearTagFilter}
              className="ml-1 inline-flex items-center gap-1 rounded border border-amber-500/40 bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-300 hover:bg-amber-500/25 cursor-pointer"
            >
              #{activeTagFilter} ×
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-xs">
          <span className="text-[var(--vsc-muted)]">정렬:</span>
          <button
            type="button"
            onClick={() => setSortMode('popular')}
            className={`rounded px-2 py-1 transition cursor-pointer ${
              sortMode === 'popular'
                ? 'bg-[var(--vsc-active-item)] font-semibold text-[var(--vsc-fg-bright)]'
                : 'text-[var(--vsc-muted)] hover:bg-[var(--vsc-hover)]'
            }`}
          >
            🔥 고증순
          </button>
          <button
            type="button"
            onClick={() => setSortMode('latest')}
            className={`rounded px-2 py-1 transition cursor-pointer ${
              sortMode === 'latest'
                ? 'bg-[var(--vsc-active-item)] font-semibold text-[var(--vsc-fg-bright)]'
                : 'text-[var(--vsc-muted)] hover:bg-[var(--vsc-hover)]'
            }`}
          >
            최신순
          </button>
          <button
            type="button"
            onClick={() => {
              setSortMode('shuffle');
              setShuffleSeed((s) => s + 1);
            }}
            className={`inline-flex items-center gap-1 rounded px-2 py-1 transition cursor-pointer ${
              sortMode === 'shuffle'
                ? 'bg-[var(--vsc-active-item)] font-semibold text-[var(--vsc-fg-bright)]'
                : 'text-[var(--vsc-muted)] hover:bg-[var(--vsc-hover)]'
            }`}
          >
            <Shuffle className="h-3 w-3" />
            셔플
          </button>
        </div>
      </div>

      {/* Empty State */}
      {filteredMemes.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[var(--vsc-border)] py-16 text-center">
          <p className="font-mono-code text-sm text-[var(--vsc-muted)]">
            // Error 404: 조건에 맞는 밈을 찾지 못했습니다.
          </p>
          <p className="mt-1.5 text-xs text-[var(--vsc-muted)]">
            다른 초성(예: ㄱㅇㅇ, ㅍㄱ, ㄴㄹㅋ)이나 키워드로 검색해 보세요.
          </p>
          <button
            type="button"
            onClick={() => {
              setInlineQuery('');
              setFormatFilter('all');
              onClearTagFilter();
            }}
            className="mt-4 rounded border border-[var(--vsc-border)] bg-[var(--vsc-card)] px-3 py-1.5 text-xs text-[var(--vsc-fg)] hover:border-[var(--vsc-accent)] cursor-pointer"
          >
            필터 초기화
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredMemes.map((meme) => {
            const isLiked = likedIds.has(meme.id);
            const likeCount = meme.likes + (isLiked ? 1 : 0);
            const mdKey = `${meme.id}-md`;
            const assetKey = `${meme.id}-asset`;

            return (
              <article
                key={meme.id}
                onClick={() => onOpenMeme(meme)}
                className="group flex flex-col overflow-hidden rounded-lg border border-[var(--vsc-border)] bg-[var(--vsc-card)] transition duration-150 hover:border-[var(--vsc-accent)] hover:shadow-lg cursor-pointer"
              >
                {/* File Tab Header */}
                <div className="flex items-center justify-between border-b border-[var(--vsc-border)] bg-[var(--vsc-tab-inactive)] px-3 py-1.5">
                  <div className="flex min-w-0 items-center gap-1.5 font-mono-code text-[11.5px]">
                    {meme.type === 'image' ? (
                      <ImageIcon className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    ) : (
                      <FileCode2 className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                    )}
                    <span className="truncate text-[var(--vsc-fg)]">{meme.filename}</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleLike(meme.id);
                    }}
                    title="현업 고증 100% 좋아요"
                    className={`inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 font-mono-code text-[11px] transition cursor-pointer ${
                      isLiked
                        ? 'bg-orange-500/20 text-orange-400'
                        : 'text-[var(--vsc-muted)] hover:bg-[var(--vsc-hover)] hover:text-orange-300'
                    }`}
                  >
                    <Flame className={`h-3 w-3 ${isLiked ? 'fill-orange-400' : ''}`} />
                    {likeCount}
                  </button>
                </div>

                {/* Visual Preview */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0d1117]">
                  {meme.type === 'image' ? (
                    <img
                      src={`./${meme.imagePath}`}
                      alt={meme.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="h-full w-full overflow-hidden bg-[var(--vsc-bg)] py-2">
                      <CodeBlock
                        code={meme.code ?? ''}
                        language={meme.language}
                        compact
                        maxLines={8}
                      />
                    </div>
                  )}
                </div>

                {/* Info & Tags */}
                <div className="flex flex-1 flex-col justify-between p-3.5">
                  <div>
                    <h2 className="line-clamp-1 text-sm font-bold text-[var(--vsc-fg-bright)] group-hover:text-[var(--vsc-accent)]">
                      {meme.title}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--vsc-muted)]">
                      {meme.caption}
                    </p>

                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {meme.tags.slice(0, 4).map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectTag(tag);
                          }}
                          className="rounded bg-[var(--vsc-bg)] px-1.5 py-0.5 font-mono-code text-[10.5px] text-[var(--vsc-muted)] hover:text-[var(--vsc-accent)] cursor-pointer"
                        >
                          #{tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-3.5 flex items-center gap-1.5 border-t border-[var(--vsc-border)] pt-2.5">
                    <button
                      type="button"
                      onClick={(e) => handleQuickAction(e, mdKey, () => onCopyMarkdown(meme))}
                      className="flex flex-1 items-center justify-center gap-1 rounded border border-[var(--vsc-border)] bg-[var(--vsc-bg)] px-2 py-1.5 text-[11.5px] font-medium text-[var(--vsc-fg)] transition hover:border-[var(--vsc-accent)] hover:text-[var(--vsc-fg-bright)] cursor-pointer"
                    >
                      {copiedKey === mdKey ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="text-emerald-400">MD 복사됨</span>
                        </>
                      ) : (
                        <>
                          <Code2 className="h-3.5 w-3.5 text-sky-400" />
                          <span>PR용 MD 복사</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={(e) => handleQuickAction(e, assetKey, () => onCopyAsset(meme))}
                      className="flex flex-1 items-center justify-center gap-1 rounded bg-[var(--vsc-accent)] px-2 py-1.5 text-[11.5px] font-semibold text-white transition hover:brightness-110 cursor-pointer"
                    >
                      {copiedKey === assetKey ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>복사 완료!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{meme.type === 'image' ? '이미지 복사' : '코드 복사'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
