import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Dice5,
  GitPullRequest,
  Keyboard,
  Languages,
  RefreshCw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import type { Meme } from '../types';
import { DEV_FORTUNES, PANGYO_PHRASES } from '../data/extras';

export const ReadmeView: React.FC<{
  totalCount: number;
  onStartBrowsing: () => void;
  onToggleBossMode: () => void;
}> = ({ totalCount, onStartBrowsing, onToggleBossMode }) => {
  return (
    <div className="h-full overflow-y-auto px-6 py-6 md:px-10">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-xl border border-[var(--vsc-border)] bg-[var(--vsc-card)] p-6">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[var(--vsc-accent-soft)] px-3 py-1 font-mono-code text-xs font-semibold text-[var(--vsc-accent)]">
            <BookOpen className="h-3.5 w-3.5" />
            README.md · v1.0.0
          </div>
          <h1 className="text-2xl font-black text-[var(--vsc-fg-bright)] md:text-3xl">
            MemeCode (`k-dev-memes`)
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[var(--vsc-fg)]">
            회사 모니터에 띄워놔도 완벽하게 일하는 것처럼 보이는{' '}
            <strong className="text-[var(--vsc-fg-bright)]">
              한국 개발자 밈 아카이브 IDE
            </strong>
            입니다. 현재 <strong className="text-[var(--vsc-accent)]">{totalCount}개</strong>의
            엄선된 K-개발자 짤방과 전설의 코드 주석 밈을 PR 코멘트와 슬랙에 원클릭으로 붙여넣을 수
            있습니다.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onStartBrowsing}
              className="rounded-lg bg-[var(--vsc-accent)] px-4 py-2 text-xs font-bold text-white hover:brightness-110 cursor-pointer"
            >
              🚀 전체 밈 구경하기
            </button>
            <button
              type="button"
              onClick={onToggleBossMode}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-bold text-amber-300 hover:bg-amber-500/20 cursor-pointer"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              일하는 척 모드 체험하기 (Shift + Esc)
            </button>
          </div>
        </div>

        {/* Shortcuts */}
        <div className="rounded-xl border border-[var(--vsc-border)] bg-[var(--vsc-card)] p-5">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-[var(--vsc-fg-bright)]">
            <Keyboard className="h-4 w-4 text-[var(--vsc-accent)]" />
            개발자 전용 단축키 치트시트
          </h2>
          <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
            {[
              ['Ctrl + K  /  /', '커맨드 팔레트 열기 (한글 초성 검색 지원: ㄱㅇㅇ, ㄹㄱㅅ)'],
              ['Shift + Esc', '🕵️ 일하는 척 모드 (Boss Mode) 즉시 전환/복귀'],
              ['Alt + R', '🎲 랜덤 개발밈 즉시 뽑기'],
              ['Ctrl + `', '💻 하단 미니 터미널 열기/닫기'],
            ].map(([key, desc]) => (
              <div
                key={key}
                className="flex items-center justify-between gap-2 rounded border border-[var(--vsc-border)] bg-[var(--vsc-bg)] px-3 py-2"
              >
                <kbd className="shrink-0 rounded bg-[var(--vsc-card-elevated)] px-2 py-0.5 font-mono-code text-[11px] font-bold text-[var(--vsc-accent)]">
                  {key}
                </kbd>
                <span className="text-right text-[var(--vsc-fg)]">{desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* How to Contribute */}
        <div className="rounded-xl border border-[var(--vsc-border)] bg-[var(--vsc-card)] p-5">
          <h2 className="mb-2 flex items-center gap-2 text-sm font-bold text-[var(--vsc-fg-bright)]">
            <GitPullRequest className="h-4 w-4 text-emerald-400" />
            PR 1개로 내 개발밈 추가하는 법
          </h2>
          <ol className="list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-[var(--vsc-fg)]">
            <li>
              <code className="rounded bg-[var(--vsc-bg)] px-1.5 py-0.5 font-mono-code text-[var(--vsc-accent)]">
                public/memes/
              </code>{' '}
              폴더에 짤방 이미지(<code>.webp</code>, <code>.png</code>, <code>.gif</code>,{' '}
              <code>.svg</code>)를 추가합니다.
            </li>
            <li>
              <code className="rounded bg-[var(--vsc-bg)] px-1.5 py-0.5 font-mono-code text-[var(--vsc-accent)]">
                src/data/memes.json
              </code>
              에 항목 1개를 추가하고 <code>npm run validate:memes</code>로 검증합니다.
            </li>
            <li>
              PR을 올리면 GitHub Actions가 자동 검증 후 머지 즉시 GitHub Pages에 반영됩니다! (PR이
              귀찮다면 GitHub Issue 템플릿으로 짤만 제보해도 OK)
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export const ContributorsView: React.FC<{
  memes: Meme[];
  onOpenMeme: (meme: Meme) => void;
}> = ({ memes, onOpenMeme }) => {
  const leaderboard = useMemo(() => {
    const map = new Map<string, { handle: string; count: number; totalLikes: number; memes: Meme[] }>();
    for (const m of memes) {
      const entry = map.get(m.contributor) ?? {
        handle: m.contributor,
        count: 0,
        totalLikes: 0,
        memes: [],
      };
      entry.count += 1;
      entry.totalLikes += m.likes;
      entry.memes.push(m);
      map.set(m.contributor, entry);
    }
    return [...map.values()].sort((a, b) => b.count - a.count || b.totalLikes - a.totalLikes);
  }, [memes]);

  const getRankBadge = (count: number) => {
    if (count >= 3) return { label: 'Principal 짤방 Architect', color: 'text-amber-300 bg-amber-500/15 border-amber-500/40' };
    if (count >= 2) return { label: 'Senior 밈 Engineer', color: 'text-sky-300 bg-sky-500/15 border-sky-500/40' };
    return { label: 'Junior 드립 Developer', color: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/40' };
  };

  return (
    <div className="h-full overflow-y-auto px-6 py-6 md:px-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--vsc-border)] pb-4">
          <div>
            <div className="font-mono-code text-xs text-[var(--vsc-muted)]">
              workspace / contributors.json
            </div>
            <h1 className="mt-1 flex items-center gap-2 text-xl font-black text-[var(--vsc-fg-bright)]">
              <Award className="h-5 w-5 text-amber-400" />
              밈 기여자 명예의 전당 (Hall of Memes)
            </h1>
          </div>
          <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono-code text-xs text-emerald-300">
            PR 1건 머지 시 자동 등재 ✨
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {leaderboard.map((user, idx) => {
            const rank = getRankBadge(user.count);
            return (
              <div
                key={user.handle}
                className="rounded-xl border border-[var(--vsc-border)] bg-[var(--vsc-card)] p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--vsc-bg)] font-mono-code text-sm font-black text-[var(--vsc-accent)]">
                      #{idx + 1}
                    </div>
                    <div>
                      <div className="font-mono-code text-sm font-bold text-[var(--vsc-fg-bright)]">
                        @{user.handle}
                      </div>
                      <span
                        className={`mt-1 inline-block rounded border px-2 py-0.5 font-mono-code text-[10.5px] font-semibold ${rank.color}`}
                      >
                        {rank.label}
                      </span>
                    </div>
                  </div>
                  <div className="text-right font-mono-code text-xs">
                    <div className="font-bold text-[var(--vsc-fg-bright)]">{user.count} memes</div>
                    <div className="text-[var(--vsc-muted)]">🔥 {user.totalLikes}</div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--vsc-border)] pt-2.5">
                  {user.memes.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onOpenMeme(m)}
                      className="rounded bg-[var(--vsc-bg)] px-2 py-1 font-mono-code text-[11px] text-[var(--vsc-fg)] hover:text-[var(--vsc-accent)] cursor-pointer"
                    >
                      {m.filename}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const FortuneAndPangyoView: React.FC<{
  onRandomMeme: () => void;
}> = ({ onRandomMeme }) => {
  const [fortuneIdx, setFortuneIdx] = useState(() =>
    Math.floor(Math.random() * DEV_FORTUNES.length),
  );
  const [pangyoIdx, setPangyoIdx] = useState(() =>
    Math.floor(Math.random() * PANGYO_PHRASES.length),
  );

  const fortune = DEV_FORTUNES[fortuneIdx];
  const pangyo = PANGYO_PHRASES[pangyoIdx];

  const rollFortune = () => {
    setFortuneIdx((prev) => (prev + 1 + Math.floor(Math.random() * (DEV_FORTUNES.length - 1))) % DEV_FORTUNES.length);
  };

  const rollPangyo = () => {
    setPangyoIdx((prev) => (prev + 1) % PANGYO_PHRASES.length);
  };

  return (
    <div className="h-full overflow-y-auto px-6 py-6 md:px-10">
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Fortune Card */}
        <section className="flex flex-col justify-between rounded-xl border border-[var(--vsc-border)] bg-[var(--vsc-card)] p-5">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold text-amber-400">
                <Sparkles className="h-4 w-4" />
                ./fortune.sh — 오늘의 개발 운세
              </span>
              <span className="rounded bg-amber-500/15 px-2 py-0.5 font-mono-code text-xs font-bold text-amber-300">
                {fortune.grade}
              </span>
            </div>

            <h2 className="text-xl font-black text-[var(--vsc-fg-bright)]">{fortune.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--vsc-fg)]">{fortune.message}</p>

            <div className="mt-4 space-y-2 rounded-lg border border-[var(--vsc-border)] bg-[var(--vsc-bg)] p-3 text-xs">
              <div>
                <span className="font-mono-code text-[var(--vsc-muted)]">행운의 단축키: </span>
                <kbd className="rounded bg-[var(--vsc-card-elevated)] px-1.5 py-0.5 font-mono-code font-bold text-[var(--vsc-accent)]">
                  {fortune.luckyKey}
                </kbd>
              </div>
              <div>
                <span className="font-mono-code text-[var(--vsc-muted)]">주의 사항: </span>
                <span className="text-rose-300">{fortune.warning}</span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex gap-2">
            <button
              type="button"
              onClick={rollFortune}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--vsc-accent)] px-3 py-2 text-xs font-bold text-white hover:brightness-110 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              운세 다시 뽑기
            </button>
            <button
              type="button"
              onClick={onRandomMeme}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--vsc-border)] bg-[var(--vsc-bg)] px-3 py-2 text-xs font-semibold text-[var(--vsc-fg)] hover:border-[var(--vsc-accent)] cursor-pointer"
            >
              <Dice5 className="h-3.5 w-3.5" />
              랜덤 밈
            </button>
          </div>
        </section>

        {/* Pangyo Translator Card */}
        <section className="flex flex-col justify-between rounded-xl border border-[var(--vsc-border)] bg-[var(--vsc-card)] p-5">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold text-sky-400">
                <Languages className="h-4 w-4" />
                pangyo-decode — 판교 사투리 번역기
              </span>
              <span className="font-mono-code text-[11px] text-[var(--vsc-muted)]">
                {pangyoIdx + 1} / {PANGYO_PHRASES.length}
              </span>
            </div>

            <div className="space-y-3">
              <div className="rounded-lg border border-[var(--vsc-border)] bg-[var(--vsc-bg)] p-3.5">
                <div className="font-mono-code text-[11px] text-[var(--vsc-muted)]">
                  입력 (회의실 판교어)
                </div>
                <div className="mt-1 text-base font-bold text-[var(--vsc-fg-bright)]">
                  "{pangyo.pangyo}"
                </div>
              </div>

              <div className="text-center font-mono-code text-xs text-[var(--vsc-accent)]">
                ▼ 실시간 속마음 디코딩 ▼
              </div>

              <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-3.5">
                <div className="font-mono-code text-[11px] text-rose-300">
                  출력 (한국어 직역)
                </div>
                <div className="mt-1 text-base font-black text-rose-200">"{pangyo.korean}"</div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={rollPangyo}
            className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--vsc-accent)] bg-[var(--vsc-accent-soft)] px-3 py-2 text-xs font-bold text-[var(--vsc-fg-bright)] hover:brightness-110 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            다음 판교 사투리 번역하기
          </button>
        </section>
      </div>
    </div>
  );
};
