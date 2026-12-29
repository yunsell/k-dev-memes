import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Code2,
  Copy,
  Download,
  Flame,
  GitPullRequest,
  Link2,
  Sparkles,
  Type,
  User,
} from 'lucide-react';
import type { Meme } from '../types';
import {
  buildMarkdownSnippet,
  copyTextToClipboard,
  downloadMemeAsPng,
  getAbsoluteAssetUrl,
} from '../utils/clipboard';
import { CodeBlock } from './CodeBlock';

interface MemeDetailViewProps {
  meme: Meme;
  allMemes: Meme[];
  isLiked: boolean;
  onBackToFolder: () => void;
  onOpenMeme: (meme: Meme) => void;
  onSelectTag: (tag: string) => void;
  onCopyMarkdown: (meme: Meme) => Promise<void>;
  onCopyAsset: (meme: Meme, customTop?: string, customBottom?: string) => Promise<void>;
  onToggleLike: (memeId: string) => void;
  onNotify: (msg: string, level?: 'INFO' | 'SUCCESS' | 'WARN') => void;
}

export const MemeDetailView: React.FC<MemeDetailViewProps> = ({
  meme,
  allMemes,
  isLiked,
  onBackToFolder,
  onOpenMeme,
  onSelectTag,
  onCopyMarkdown,
  onCopyAsset,
  onToggleLike,
  onNotify,
}) => {
  const [showCustomEditor, setShowCustomEditor] = useState(false);
  const [customTop, setCustomTop] = useState('');
  const [customBottom, setCustomBottom] = useState('');
  const [copiedBtn, setCopiedBtn] = useState<string | null>(null);

  const markdownSnippet = useMemo(() => buildMarkdownSnippet(meme), [meme]);

  const relatedMemes = useMemo(() => {
    return allMemes
      .filter((m) => m.id !== meme.id)
      .sort((a, b) => {
        const aScore =
          (a.category === meme.category ? 3 : 0) +
          a.tags.filter((t) => meme.tags.includes(t)).length;
        const bScore =
          (b.category === meme.category ? 3 : 0) +
          b.tags.filter((t) => meme.tags.includes(t)).length;
        return bScore - aScore;
      })
      .slice(0, 3);
  }, [allMemes, meme]);

  const flashCopied = (key: string) => {
    setCopiedBtn(key);
    setTimeout(() => setCopiedBtn((prev) => (prev === key ? null : prev)), 1500);
  };

  const handleCopyUrl = async () => {
    const url = meme.imagePath ? getAbsoluteAssetUrl(meme.imagePath) : window.location.href;
    await copyTextToClipboard(url);
    flashCopied('url');
    onNotify(`URL 복사됨: ${meme.filename}`, 'SUCCESS');
  };

  const handleDownloadPng = async () => {
    if (!meme.imagePath) return;
    try {
      await downloadMemeAsPng(meme.imagePath, meme.filename, customTop, customBottom);
      onNotify(`고해상도 PNG 저장 완료: ${meme.filename.replace(/\.[^.]+$/, '.png')}`, 'SUCCESS');
    } catch {
      onNotify('PNG 변환 중 오류가 발생했습니다.', 'WARN');
    }
  };

  return (
    <div className="h-full overflow-y-auto px-5 py-5 md:px-8">
      {/* Top breadcrumb bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBackToFolder}
          className="inline-flex items-center gap-1.5 rounded border border-[var(--vsc-border)] bg-[var(--vsc-card)] px-2.5 py-1 text-xs text-[var(--vsc-fg)] hover:border-[var(--vsc-accent)] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          목록으로
        </button>

        <div className="flex items-center gap-2 font-mono-code text-xs text-[var(--vsc-muted)]">
          <span className="inline-flex items-center gap-1">
            <User className="h-3.5 w-3.5" />@{meme.contributor}
          </span>
          <span>·</span>
          <span>{meme.createdAt}</span>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left: Preview & Customizer */}
        <div className="xl:col-span-7">
          <div className="overflow-hidden rounded-xl border border-[var(--vsc-border)] bg-[var(--vsc-card)]">
            <div className="flex items-center justify-between border-b border-[var(--vsc-border)] bg-[var(--vsc-tab-inactive)] px-4 py-2">
              <span className="font-mono-code text-xs font-semibold text-[var(--vsc-fg-bright)]">
                {meme.filename}
              </span>
              <div className="flex items-center gap-2">
                {meme.type === 'image' && (
                  <button
                    type="button"
                    onClick={() => setShowCustomEditor((v) => !v)}
                    className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium transition cursor-pointer ${
                      showCustomEditor
                        ? 'bg-[var(--vsc-accent)] text-white'
                        : 'border border-[var(--vsc-border)] text-[var(--vsc-fg)] hover:border-[var(--vsc-accent)]'
                    }`}
                  >
                    <Type className="h-3 w-3" />
                    문구 커스텀
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onToggleLike(meme.id)}
                  className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono-code text-xs transition cursor-pointer ${
                    isLiked
                      ? 'bg-orange-500/20 text-orange-400'
                      : 'border border-[var(--vsc-border)] text-[var(--vsc-muted)] hover:text-orange-300'
                  }`}
                >
                  <Flame className={`h-3.5 w-3.5 ${isLiked ? 'fill-orange-400' : ''}`} />
                  현업 고증 {meme.likes + (isLiked ? 1 : 0)}
                </button>
              </div>
            </div>

            {meme.type === 'image' ? (
              <div className="relative bg-[#09090b]">
                <img
                  src={`./${meme.imagePath}`}
                  alt={meme.title}
                  className="block w-full h-auto"
                />
                {customTop.trim() && (
                  <div className="pointer-events-none absolute inset-x-0 top-2 bg-black/80 px-4 py-1.5 text-center text-lg font-black text-yellow-300 md:text-xl">
                    {customTop}
                  </div>
                )}
                {customBottom.trim() && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-2 bg-black/80 px-4 py-1.5 text-center text-lg font-black text-yellow-300 md:text-xl">
                    {customBottom}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-[var(--vsc-bg)] py-4">
                <CodeBlock code={meme.code ?? ''} language={meme.language} />
              </div>
            )}

            {/* Inline Custom Meme Text Drawer */}
            {meme.type === 'image' && showCustomEditor && (
              <div className="border-t border-[var(--vsc-border)] bg-[var(--vsc-panel)] p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--vsc-fg-bright)]">
                    ✏️ 짤방 커스텀 자막 얹기 (복사/PNG 저장 시 자동 합성!)
                  </span>
                  {(customTop || customBottom) && (
                    <button
                      type="button"
                      onClick={() => {
                        setCustomTop('');
                        setCustomBottom('');
                      }}
                      className="text-[11px] text-[var(--vsc-muted)] hover:text-[var(--vsc-fg)] cursor-pointer"
                    >
                      초기화
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    value={customTop}
                    onChange={(e) => setCustomTop(e.target.value)}
                    placeholder="상단 자막 (예: @팀장님 배포 끝났습니다)"
                    className="rounded border border-[var(--vsc-border)] bg-[var(--vsc-input)] px-3 py-1.5 text-xs text-[var(--vsc-fg-bright)] focus:border-[var(--vsc-accent)] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={customBottom}
                    onChange={(e) => setCustomBottom(e.target.value)}
                    placeholder="하단 자막 (예: 롤백 준비 완료 🙏)"
                    className="rounded border border-[var(--vsc-border)] bg-[var(--vsc-input)] px-3 py-1.5 text-xs text-[var(--vsc-fg-bright)] focus:border-[var(--vsc-accent)] focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Actions & GitHub PR Live Preview */}
        <div className="flex flex-col gap-4 xl:col-span-5">
          {/* Meta Card */}
          <div className="rounded-xl border border-[var(--vsc-border)] bg-[var(--vsc-card)] p-4">
            <h1 className="text-lg font-bold text-[var(--vsc-fg-bright)]">{meme.title}</h1>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--vsc-fg)]">{meme.caption}</p>

            <div className="mt-3 rounded-lg border border-[var(--vsc-border)] bg-[var(--vsc-bg)] px-3 py-2 text-xs">
              <span className="font-semibold text-[var(--vsc-accent)]">💡 추천 사용 타이밍: </span>
              <span className="text-[var(--vsc-fg)]">{meme.usage}</span>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {meme.tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onSelectTag(tag)}
                  className="rounded bg-[var(--vsc-bg)] px-2 py-0.5 font-mono-code text-xs text-[var(--vsc-muted)] hover:text-[var(--vsc-accent)] cursor-pointer"
                >
                  #{tag}
                </button>
              ))}
            </div>

            {/* Action Grid */}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={async () => {
                  await onCopyMarkdown(meme);
                  flashCopied('md');
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--vsc-accent)] px-3 py-2 text-xs font-bold text-white transition hover:brightness-110 cursor-pointer"
              >
                {copiedBtn === 'md' ? <Check className="h-4 w-4" /> : <Code2 className="h-4 w-4" />}
                {copiedBtn === 'md' ? 'Markdown 복사됨!' : 'PR용 Markdown 복사'}
              </button>

              <button
                type="button"
                onClick={async () => {
                  await onCopyAsset(meme, customTop, customBottom);
                  flashCopied('asset');
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--vsc-accent)] bg-[var(--vsc-accent-soft)] px-3 py-2 text-xs font-bold text-[var(--vsc-fg-bright)] transition hover:brightness-110 cursor-pointer"
              >
                {copiedBtn === 'asset' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copiedBtn === 'asset'
                  ? '클립보드 복사됨!'
                  : meme.type === 'image'
                    ? '이미지 복사 (슬랙/카톡)'
                    : '원본 코드 복사'}
              </button>

              {meme.type === 'image' && (
                <>
                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--vsc-border)] bg-[var(--vsc-bg)] px-3 py-2 text-xs font-medium text-[var(--vsc-fg)] hover:border-[var(--vsc-accent)] cursor-pointer"
                  >
                    {copiedBtn === 'url' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Link2 className="h-3.5 w-3.5" />
                    )}
                    이미지 URL 복사
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadPng}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--vsc-border)] bg-[var(--vsc-bg)] px-3 py-2 text-xs font-medium text-[var(--vsc-fg)] hover:border-[var(--vsc-accent)] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    PNG 다운로드
                  </button>
                </>
              )}
            </div>
          </div>

          {/* GitHub PR Comment Preview */}
          <div className="overflow-hidden rounded-xl border border-[#30363d] bg-[#0d1117] text-[#e6edf3]">
            <div className="flex items-center justify-between border-b border-[#30363d] bg-[#161b22] px-3.5 py-2 text-xs">
              <div className="flex items-center gap-2">
                <GitPullRequest className="h-3.5 w-3.5 text-[#3fb950]" />
                <span className="font-semibold">GitHub PR 코멘트 미리보기</span>
              </div>
              <span className="rounded-full border border-[#30363d] px-2 py-0.5 font-mono-code text-[10px] text-[#8b949e]">
                Markdown
              </span>
            </div>
            <div className="p-3.5">
              <pre className="overflow-x-auto rounded-md border border-[#30363d] bg-[#161b22] p-2.5 font-mono-code text-[11px] leading-relaxed text-[#a5d6ff]">
                {markdownSnippet}
              </pre>
              <p className="mt-2 text-[11px] text-[#8b949e]">
                👆 위 스니펫을 GitHub PR 리뷰나 Issue 댓글에 그대로 <kbd className="rounded bg-[#21262d] px-1">Ctrl+V</kbd> 하세요.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Memes */}
      <div className="mt-8 border-t border-[var(--vsc-border)] pt-5">
        <h2 className="mb-3 flex items-center gap-1.5 text-sm font-bold text-[var(--vsc-fg-bright)]">
          <Sparkles className="h-4 w-4 text-[var(--vsc-accent)]" />
          이 상황에 같이 쓰면 좋은 밈
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {relatedMemes.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenMeme(item)}
              className="flex items-center gap-3 rounded-lg border border-[var(--vsc-border)] bg-[var(--vsc-card)] p-2.5 text-left transition hover:border-[var(--vsc-accent)] cursor-pointer"
            >
              {item.type === 'image' ? (
                <img
                  src={`./${item.imagePath}`}
                  alt={item.title}
                  className="h-12 w-18 shrink-0 rounded object-cover"
                />
              ) : (
                <div className="flex h-12 w-18 shrink-0 items-center justify-center rounded bg-[var(--vsc-bg)] font-mono-code text-xs text-sky-400">
                  {'</>'}
                </div>
              )}
              <div className="min-w-0">
                <div className="truncate text-xs font-bold text-[var(--vsc-fg-bright)]">
                  {item.title}
                </div>
                <div className="truncate font-mono-code text-[11px] text-[var(--vsc-muted)]">
                  {item.filename}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
