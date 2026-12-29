import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Command,
  FileCode2,
  Image as ImageIcon,
  Palette,
  Search,
  ShieldAlert,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { Meme } from '../types';
import { searchMemes } from '../utils/hangul';

interface CommandPaletteProps {
  isOpen: boolean;
  memes: Meme[];
  onClose: () => void;
  onSelectMeme: (meme: Meme) => void;
  onRandomMeme: () => void;
  onToggleBossMode: () => void;
  onCycleTheme: () => void;
  onToggleTerminal: () => void;
  onOpenFortune: () => void;
}

interface PaletteItem {
  id: string;
  kind: 'command' | 'meme';
  label: string;
  detail: string;
  meme?: Meme;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  memes,
  onClose,
  onSelectMeme,
  onRandomMeme,
  onToggleBossMode,
  onCycleTheme,
  onToggleTerminal,
  onOpenFortune,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [isOpen]);

  const items: PaletteItem[] = useMemo(() => {
    const commandItems: PaletteItem[] = [
      {
        id: 'cmd-boss',
        kind: 'command',
        label: '> 🕵️ 일하는 척 모드 (Boss Mode) 전환',
        detail: 'Shift + Esc · 실무 TypeScript 코드 화면으로 즉시 위장',
        action: onToggleBossMode,
      },
      {
        id: 'cmd-random',
        kind: 'command',
        label: '> 🎲 랜덤 개발밈 뽑기',
        detail: 'Alt + R · 오늘 쓸 짤방 랜덤 소환',
        action: onRandomMeme,
      },
      {
        id: 'cmd-fortune',
        kind: 'command',
        label: '> 🔮 오늘의 개발 운세 & 판교 사투리 번역기 열기',
        detail: 'fortune.sh',
        action: onOpenFortune,
      },
      {
        id: 'cmd-theme',
        kind: 'command',
        label: '> 🎨 IDE 컬러 테마 변경 (Dark+ / Dracula / One Dark / Light+)',
        detail: 'Preferences: Color Theme',
        action: onCycleTheme,
      },
      {
        id: 'cmd-terminal',
        kind: 'command',
        label: '> 💻 하단 미니 터미널 토글',
        detail: 'Ctrl + `',
        action: onToggleTerminal,
      },
    ];

    const trimmed = query.trim();
    if (trimmed.startsWith('>')) {
      const sub = trimmed.slice(1).trim().toLowerCase();
      return commandItems.filter(
        (c) =>
          !sub ||
          c.label.toLowerCase().includes(sub) ||
          c.detail.toLowerCase().includes(sub),
      );
    }

    const matchedMemes = searchMemes(memes, trimmed).slice(0, 12);
    const memeItems: PaletteItem[] = matchedMemes.map((m) => ({
      id: `meme-${m.id}`,
      kind: 'meme',
      label: m.title,
      detail: `${m.filename} · ${m.tags.slice(0, 3).map((t) => `#${t}`).join(' ')}`,
      meme: m,
      action: () => onSelectMeme(m),
    }));

    return trimmed ? memeItems : [...commandItems.slice(0, 3), ...memeItems];
  }, [
    query,
    memes,
    onSelectMeme,
    onRandomMeme,
    onToggleBossMode,
    onCycleTheme,
    onToggleTerminal,
    onOpenFortune,
  ]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (items.length ? (prev - 1 + items.length) % items.length : 0));
    } else if (e.key === 'Enter' && items[selectedIndex]) {
      e.preventDefault();
      items[selectedIndex].action();
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 pt-16 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-lg border border-[var(--vsc-border)] bg-[var(--vsc-sidebar)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--vsc-border)] bg-[var(--vsc-input)] px-3.5 py-2.5">
          <Search className="h-4 w-4 text-[var(--vsc-accent)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="밈 검색 (초성 지원: ㄱㅇㅇ, ㄹㄱㅅ, ㅍㄱ) 또는 '>' 명령어 입력"
            className="w-full bg-transparent text-sm text-[var(--vsc-fg-bright)] placeholder:text-[var(--vsc-muted)] focus:outline-none"
          />
          <kbd className="rounded border border-[var(--vsc-border)] px-1.5 py-0.5 font-mono-code text-[10px] text-[var(--vsc-muted)]">
            ESC
          </kbd>
        </div>

        <div className="max-h-96 overflow-y-auto py-1.5">
          {items.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono-code text-xs text-[var(--vsc-muted)]">
              검색 결과가 없습니다. 초성(예: ㄱㅇㅇ, ㅌㄱ, ㅇㄱ)이나 태그를 입력해 보세요.
            </div>
          ) : (
            items.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  className={`flex w-full items-center gap-3 px-3.5 py-2 text-left transition cursor-pointer ${
                    active
                      ? 'bg-[var(--vsc-accent)] text-white'
                      : 'text-[var(--vsc-fg)] hover:bg-[var(--vsc-hover)]'
                  }`}
                >
                  <span className="shrink-0">
                    {item.kind === 'command' ? (
                      item.id === 'cmd-boss' ? (
                        <ShieldAlert className="h-4 w-4" />
                      ) : item.id === 'cmd-theme' ? (
                        <Palette className="h-4 w-4" />
                      ) : item.id === 'cmd-terminal' ? (
                        <Terminal className="h-4 w-4" />
                      ) : item.id === 'cmd-random' ? (
                        <Sparkles className="h-4 w-4" />
                      ) : (
                        <Command className="h-4 w-4" />
                      )
                    ) : item.meme?.type === 'image' ? (
                      <ImageIcon className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <FileCode2 className="h-4 w-4 text-sky-400" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-semibold">{item.label}</div>
                    <div
                      className={`truncate font-mono-code text-[11px] ${
                        active ? 'text-white/80' : 'text-[var(--vsc-muted)]'
                      }`}
                    >
                      {item.detail}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--vsc-border)] bg-[var(--vsc-tab-bar)] px-3.5 py-1.5 font-mono-code text-[10.5px] text-[var(--vsc-muted)]">
          <span>↑↓ 이동 · Enter 실행</span>
          <span>Tip: "ㄱㅇㅇ", "ㅍㄱ", "ㄴㄹㅋ" 초성 검색 지원</span>
        </div>
      </div>
    </div>
  );
};
