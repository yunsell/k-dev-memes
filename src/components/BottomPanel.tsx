import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, AlertTriangle, Terminal, Trash2, X } from 'lucide-react';
import type { Meme, OutputLog } from '../types';
import { DEV_FORTUNES, FAKE_PROBLEMS, PANGYO_PHRASES } from '../data/extras';

interface TerminalLine {
  id: string;
  kind: 'cmd' | 'info' | 'warn' | 'success' | 'meme-link';
  text: string;
  memeId?: string;
}

interface BottomPanelProps {
  activeTab: 'terminal' | 'output' | 'problems';
  onChangeTab: (tab: 'terminal' | 'output' | 'problems') => void;
  onClose: () => void;
  memes: Meme[];
  outputLogs: OutputLog[];
  onClearOutput: () => void;
  onOpenMemeById: (memeId: string) => void;
  onToggleBossMode: () => void;
}

export const BottomPanel: React.FC<BottomPanelProps> = ({
  activeTab,
  onChangeTab,
  onClose,
  memes,
  outputLogs,
  onClearOutput,
  onOpenMemeById,
  onToggleBossMode,
}) => {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 'init-1',
      kind: 'info',
      text: 'MemeCode Interactive Shell v1.0.0 — 한국 개발자 생존 터미널',
    },
    {
      id: 'init-2',
      kind: 'info',
      text: '명령어 입력: help | meme | deploy --friday | fortune | pangyo | git blame | boss',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, outputLogs, activeTab]);

  const pushLines = (...newLines: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((l, idx) => ({ ...l, id: `${Date.now()}-${idx}-${Math.random()}` })),
    ]);
  };

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;

    const lower = cmd.toLowerCase();
    pushLines({ kind: 'cmd', text: `dev@pangyo:~/k-dev-memes $ ${cmd}` });

    if (lower === 'clear' || lower === 'cls') {
      setLines([]);
      return;
    }

    if (lower === 'help') {
      pushLines(
        { kind: 'info', text: '사용 가능한 명령어:' },
        { kind: 'info', text: '  meme / meme --random   → 랜덤 개발밈 1개 소환' },
        { kind: 'info', text: '  deploy --friday        → 금요일 프로덕션 배포 시도 (위험)' },
        { kind: 'info', text: '  fortune                → 오늘의 개발 운세 뽑기' },
        { kind: 'info', text: '  pangyo                 → 랜덤 판교 사투리 번역' },
        { kind: 'info', text: '  git blame              → 레거시 코드 범인 추적' },
        { kind: 'info', text: '  boss                   → 🕵️ 일하는 척(Boss Mode) 즉시 발동' },
        { kind: 'info', text: '  ls                     → 전체 카테고리 폴더 목록 보기' },
      );
      return;
    }

    if (lower === 'ls' || lower === 'ls -la') {
      pushLines({
        kind: 'info',
        text: '01-pr-review/  02-deploy-ops/  03-legacy-bug/  04-communication/  05-work-life/  06-ai-vibe/  07-code-comments/  README.md',
      });
      return;
    }

    if (lower === 'meme' || lower === 'meme --random' || lower === 'random') {
      const picked = memes[Math.floor(Math.random() * memes.length)];
      pushLines(
        { kind: 'success', text: `🎲 소환 완료: [${picked.title}] — ${picked.caption}` },
        {
          kind: 'meme-link',
          text: `👉 클릭해서 에디터 탭으로 열기 (${picked.filename})`,
          memeId: picked.id,
        },
      );
      return;
    }

    if (lower.startsWith('deploy')) {
      pushLines(
        {
          kind: 'warn',
          text: '🚨 WARNING: 금요일 오후 프로덕션 배포가 감지되었습니다! PagerDuty 대기 중...',
        },
        {
          kind: 'meme-link',
          text: '🔥 [friday_deploy.svg] 열어서 팀 채널에 투척하기',
          memeId: 'friday-deploy',
        },
      );
      onOpenMemeById('friday-deploy');
      return;
    }

    if (lower === 'fortune') {
      const f = DEV_FORTUNES[Math.floor(Math.random() * DEV_FORTUNES.length)];
      pushLines(
        { kind: 'success', text: `🔮 [${f.grade}] ${f.title}` },
        { kind: 'info', text: `   ${f.message} (주의: ${f.warning})` },
      );
      return;
    }

    if (lower === 'pangyo') {
      const p = PANGYO_PHRASES[Math.floor(Math.random() * PANGYO_PHRASES.length)];
      pushLines(
        { kind: 'info', text: `🗣️ 판교어: "${p.pangyo}"` },
        { kind: 'warn', text: `🎯 직역:   "${p.korean}"` },
      );
      return;
    }

    if (lower.startsWith('git blame')) {
      pushLines(
        { kind: 'warn', text: 'a7f3c91 (나 자신 2025-06-14 02:41:19 +0900) // 임시 처리 (나중에 고침)' },
        {
          kind: 'meme-link',
          text: '🤡 [git_blame_me.svg] 열기',
          memeId: 'git-blame-me',
        },
      );
      return;
    }

    if (lower === 'boss') {
      pushLines({ kind: 'success', text: '🕵️ 일하는 척 모드를 활성화합니다...' });
      onToggleBossMode();
      return;
    }

    pushLines({
      kind: 'warn',
      text: `zsh: command not found: ${cmd} (도움말은 'help'를 입력하세요)`,
    });
  };

  return (
    <div className="flex h-48 shrink-0 flex-col border-t border-[var(--vsc-border)] bg-[var(--vsc-panel)]">
      {/* Panel Header */}
      <div className="flex items-center justify-between border-b border-[var(--vsc-border)] px-3 py-1">
        <div className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-wide">
          <button
            type="button"
            onClick={() => onChangeTab('terminal')}
            className={`border-b-2 py-1 transition cursor-pointer ${
              activeTab === 'terminal'
                ? 'border-[var(--vsc-accent)] text-[var(--vsc-fg-bright)]'
                : 'border-transparent text-[var(--vsc-muted)] hover:text-[var(--vsc-fg)]'
            }`}
          >
            Terminal
          </button>
          <button
            type="button"
            onClick={() => onChangeTab('output')}
            className={`border-b-2 py-1 transition cursor-pointer ${
              activeTab === 'output'
                ? 'border-[var(--vsc-accent)] text-[var(--vsc-fg-bright)]'
                : 'border-transparent text-[var(--vsc-muted)] hover:text-[var(--vsc-fg)]'
            }`}
          >
            Output ({outputLogs.length})
          </button>
          <button
            type="button"
            onClick={() => onChangeTab('problems')}
            className={`inline-flex items-center gap-1 border-b-2 py-1 transition cursor-pointer ${
              activeTab === 'problems'
                ? 'border-[var(--vsc-accent)] text-[var(--vsc-fg-bright)]'
                : 'border-transparent text-[var(--vsc-muted)] hover:text-[var(--vsc-fg)]'
            }`}
          >
            Problems
            <span className="rounded-full bg-amber-500/20 px-1.5 text-[10px] text-amber-300">
              {FAKE_PROBLEMS.length}
            </span>
          </button>
        </div>

        {/* Quick Command Chips */}
        <div className="flex items-center gap-1.5">
          {activeTab === 'terminal' && (
            <div className="hidden items-center gap-1 md:flex">
              {['meme', 'deploy --friday', 'fortune', 'pangyo', 'git blame'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => runCommand(preset)}
                  className="rounded border border-[var(--vsc-border)] bg-[var(--vsc-bg)] px-2 py-0.5 font-mono-code text-[10.5px] text-[var(--vsc-muted)] hover:border-[var(--vsc-accent)] hover:text-[var(--vsc-fg-bright)] cursor-pointer"
                >
                  $ {preset}
                </button>
              ))}
            </div>
          )}
          {activeTab === 'output' && (
            <button
              type="button"
              onClick={onClearOutput}
              title="로그 비우기"
              className="rounded p-1 text-[var(--vsc-muted)] hover:bg-[var(--vsc-hover)] hover:text-[var(--vsc-fg)] cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            title="패널 닫기 (Ctrl+`)"
            className="rounded p-1 text-[var(--vsc-muted)] hover:bg-[var(--vsc-hover)] hover:text-[var(--vsc-fg)] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Panel Body */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-3.5 py-2 font-mono-code text-xs">
        {activeTab === 'terminal' && (
          <div className="space-y-1">
            {lines.map((line) => (
              <div key={line.id} className="leading-relaxed">
                {line.kind === 'meme-link' && line.memeId ? (
                  <button
                    type="button"
                    onClick={() => onOpenMemeById(line.memeId!)}
                    className="text-sky-400 underline decoration-sky-400/50 underline-offset-2 hover:text-sky-300 cursor-pointer"
                  >
                    {line.text}
                  </button>
                ) : (
                  <span
                    className={
                      line.kind === 'cmd'
                        ? 'text-emerald-400'
                        : line.kind === 'warn'
                          ? 'text-amber-300'
                          : line.kind === 'success'
                            ? 'text-sky-300'
                            : 'text-[var(--vsc-fg)]'
                    }
                  >
                    {line.text}
                  </span>
                )}
              </div>
            ))}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
                setInput('');
              }}
              className="flex items-center gap-2 pt-1"
            >
              <span className="inline-flex shrink-0 items-center gap-1 text-emerald-400">
                <Terminal className="h-3 w-3" />
                dev@pangyo:~/k-dev-memes $
              </span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="help, meme, fortune, pangyo, deploy --friday ..."
                className="w-full bg-transparent text-[var(--vsc-fg-bright)] placeholder:text-[var(--vsc-muted)]/60 focus:outline-none"
              />
            </form>
          </div>
        )}

        {activeTab === 'output' && (
          <div className="space-y-1">
            {outputLogs.length === 0 ? (
              <div className="text-[var(--vsc-muted)]">
                // 아직 기록된 작업 로그가 없습니다. 밈을 복사해 보세요!
              </div>
            ) : (
              outputLogs.map((log) => (
                <div key={log.id} className="flex gap-2">
                  <span className="shrink-0 text-[var(--vsc-muted)]">[{log.timestamp}]</span>
                  <span
                    className={
                      log.level === 'SUCCESS'
                        ? 'text-emerald-400'
                        : log.level === 'WARN'
                          ? 'text-amber-400'
                          : 'text-sky-400'
                    }
                  >
                    [{log.level}]
                  </span>
                  <span className="text-[var(--vsc-fg)]">{log.message}</span>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'problems' && (
          <div className="space-y-1">
            {FAKE_PROBLEMS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onOpenMemeById(p.memeId)}
                className="flex w-full items-center gap-2 rounded px-2 py-1 text-left hover:bg-[var(--vsc-hover)] cursor-pointer"
              >
                {p.severity === 'error' ? (
                  <AlertCircle className="h-3.5 w-3.5 shrink-0 text-rose-400" />
                ) : (
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                )}
                <span className="flex-1 truncate text-[var(--vsc-fg-bright)]">{p.message}</span>
                <span className="shrink-0 text-[11px] text-[var(--vsc-muted)]">
                  {p.file}:{p.line}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
