import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Dice5,
  FileCode2,
  Files,
  Folder,
  FolderOpen,
  GitBranch,
  Image as ImageIcon,
  Menu,
  Palette,
  PanelBottom,
  Search,
  ShieldAlert,
  Sparkles,
  Tag,
  Terminal,
  X,
} from 'lucide-react';
import rawMemes from './data/memes.json';
import { CATEGORIES, FAKE_PROBLEMS, THEMES } from './data/extras';
import type { CategoryId, EditorTab, Meme, OutputLog, ThemeId } from './types';
import { searchMemes } from './utils/hangul';
import {
  buildMarkdownSnippet,
  copyMemeImageToClipboard,
  copyTextToClipboard,
} from './utils/clipboard';
import { MemeGridView } from './components/MemeGridView';
import { MemeDetailView } from './components/MemeDetailView';
import {
  ContributorsView,
  FortuneAndPangyoView,
  ReadmeView,
} from './components/SpecialViews';
import { BottomPanel } from './components/BottomPanel';
import { CommandPalette } from './components/CommandPalette';
import { BossModeOverlay } from './components/BossModeOverlay';

const MEMES = rawMemes as Meme[];

type SideView = 'explorer' | 'search' | 'tags';

function getDynamicWorkStatus(): { text: string; tone: string } {
  const now = new Date();
  const day = now.getDay(); // 0: Sun, 5: Fri
  const hour = now.getHours();

  if (day === 5 && hour >= 13) {
    return { text: '🔴 금요일 배포 위험도: 99% (배포 금지)', tone: 'text-rose-200' };
  }
  if (day === 1 && hour < 12) {
    return { text: '☕ 월요병 주의보: 아이스 아메리카노 2샷 권장', tone: 'text-amber-200' };
  }
  if (hour >= 17 && hour <= 19) {
    return { text: '🎒 퇴근 임박: 17:59 슬랙 @channel 주의', tone: 'text-amber-200' };
  }
  if (day === 0 || day === 6) {
    return { text: '🛌 주말 감지: 당장 노트북 덮고 쉬세요', tone: 'text-emerald-200' };
  }
  return { text: '🟢 배포 상태: 내 로컬에선 완벽함 (일단 믿음)', tone: 'text-white' };
}

function nowTimeStr(): string {
  const d = new Date();
  return d.toTimeString().slice(0, 8);
}

export function App() {
  const [theme, setTheme] = useState<ThemeId>(() => {
    const saved = localStorage.getItem('memecode-theme') as ThemeId | null;
    return saved && THEMES.some((t) => t.id === saved) ? saved : 'dark-plus';
  });

  const [likedIds, setLikedIds] = useState<Set<string>>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('memecode-likes') ?? '[]') as string[];
      return new Set(saved);
    } catch {
      return new Set();
    }
  });

  const [tabs, setTabs] = useState<EditorTab[]>([
    { id: 'cat-all', kind: 'category', categoryId: 'all', title: 'ALL_MEMES' },
  ]);
  const [activeTabId, setActiveTabId] = useState<string>('cat-all');

  const [sideView, setSideView] = useState<SideView>('explorer');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 900 : true,
  );
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    () => new Set(['pr-review', 'deploy-ops']),
  );

  const [panelOpen, setPanelOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false,
  );
  const [panelTab, setPanelTab] = useState<'terminal' | 'output' | 'problems'>('terminal');
  const [outputLogs, setOutputLogs] = useState<OutputLog[]>([
    {
      id: 'boot-1',
      timestamp: nowTimeStr(),
      level: 'INFO',
      message: `MemeCode 워크스페이스 로드 완료 (${MEMES.length} memes ready)`,
    },
  ]);

  const [sidebarSearchQuery, setSidebarSearchQuery] = useState('');
  const [activeTagFilter, setActiveTagFilter] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [bossMode, setBossMode] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [toast, setToast] = useState<{ text: string; level: 'INFO' | 'SUCCESS' | 'WARN' } | null>(
    null,
  );

  const workStatus = useMemo(() => getDynamicWorkStatus(), []);

  // F12 개발자 도구 콘솔 이스터에그
  useEffect(() => {
    console.log(
      '%c MemeCode (k-dev-memes) ',
      'background: #007acc; color: #ffffff; font-size: 16px; font-weight: bold; padding: 4px 10px; border-radius: 4px;',
    );
    console.log(
      '%c일하다가 몰래 F12 개발자 도구 열어보셨군요? 😎\nShift + Esc 를 누르면 즉시 실무 TypeScript 코드로 위장됩니다!\n새로운 K-개발밈 제보(PR/Issue)는 언제나 환영합니다.',
      'color: #4ec9b0; font-size: 12px; line-height: 1.6;',
    );
  }, []);

  useEffect(() => {
    localStorage.setItem('memecode-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('memecode-likes', JSON.stringify([...likedIds]));
  }, [likedIds]);

  const notify = useCallback(
    (message: string, level: 'INFO' | 'SUCCESS' | 'WARN' = 'INFO') => {
      setToast({ text: message, level });
      setOutputLogs((prev) => [
        ...prev.slice(-49),
        { id: `${Date.now()}-${Math.random()}`, timestamp: nowTimeStr(), level, message },
      ]);
    },
    [],
  );

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const openTab = useCallback((tab: EditorTab) => {
    setTabs((prev) => (prev.some((t) => t.id === tab.id) ? prev : [...prev, tab]));
    setActiveTabId(tab.id);
    if (window.innerWidth < 900) {
      setSidebarOpen(false);
    }
  }, []);

  const openCategory = useCallback(
    (categoryId: CategoryId) => {
      const meta = CATEGORIES.find((c) => c.id === categoryId) ?? CATEGORIES[0];
      openTab({
        id: `cat-${categoryId}`,
        kind: 'category',
        categoryId,
        title: meta.folderName,
      });
    },
    [openTab],
  );

  const openMeme = useCallback(
    (meme: Meme) => {
      openTab({
        id: `meme-${meme.id}`,
        kind: 'meme',
        memeId: meme.id,
        title: meme.filename,
      });
    },
    [openTab],
  );

  const openMemeById = useCallback(
    (memeId: string) => {
      const found = MEMES.find((m) => m.id === memeId);
      if (found) openMeme(found);
    },
    [openMeme],
  );

  const openRandomMeme = useCallback(() => {
    const picked = MEMES[Math.floor(Math.random() * MEMES.length)];
    openMeme(picked);
    notify(`🎲 랜덤 밈 소환: ${picked.title}`, 'INFO');
  }, [openMeme, notify]);

  const closeTab = useCallback(
    (tabId: string, e: React.MouseEvent) => {
      e.stopPropagation();
      setTabs((prev) => {
        const next = prev.filter((t) => t.id !== tabId);
        if (next.length === 0) {
          const fallback: EditorTab = {
            id: 'cat-all',
            kind: 'category',
            categoryId: 'all',
            title: 'ALL_MEMES',
          };
          setActiveTabId(fallback.id);
          return [fallback];
        }
        if (activeTabId === tabId) {
          setActiveTabId(next[next.length - 1].id);
        }
        return next;
      });
    },
    [activeTabId],
  );

  const cycleTheme = useCallback(() => {
    setTheme((prev) => {
      const idx = THEMES.findIndex((t) => t.id === prev);
      const next = THEMES[(idx + 1) % THEMES.length];
      notify(
        next.id === 'light-plus'
          ? '☀️ Light+ 테마 활성화 (눈뽕 주의! 선글라스 착용 권장)'
          : `🎨 테마 변경: ${next.name}`,
        next.id === 'light-plus' ? 'WARN' : 'INFO',
      );
      return next.id;
    });
  }, [notify]);

  const toggleBossMode = useCallback(() => {
    setBossMode((prev) => {
      const next = !prev;
      if (!next) {
        notify('😎 위장 해제! 다시 안전하게 밈을 감상하세요.', 'INFO');
      }
      return next;
    });
  }, [notify]);

  // 전역 단축키 바인딩
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      // Shift + Esc -> 일하는 척 모드 (Boss Mode)
      if (e.shiftKey && e.key === 'Escape') {
        e.preventDefault();
        toggleBossMode();
        return;
      }

      if (bossMode) return;

      // Ctrl+K / Cmd+K -> Command Palette
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
        return;
      }

      // Ctrl+` -> 하단 터미널 토글
      if (e.ctrlKey && e.key === '`') {
        e.preventDefault();
        setPanelOpen((v) => !v);
        return;
      }

      // Alt+R -> 랜덤 밈
      if (e.altKey && e.key.toLowerCase() === 'r') {
        e.preventDefault();
        openRandomMeme();
        return;
      }

      // 입력창 외부에서 '/' -> Command Palette
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bossMode, toggleBossMode, openRandomMeme]);

  const handleCopyMarkdown = useCallback(
    async (meme: Meme) => {
      const snippet = buildMarkdownSnippet(meme);
      const ok = await copyTextToClipboard(snippet);
      if (ok) {
        notify(`📋 PR용 Markdown 복사 완료 (${meme.filename})`, 'SUCCESS');
      } else {
        notify('클립보드 복사에 실패했습니다.', 'WARN');
      }
    },
    [notify],
  );

  const handleCopyAsset = useCallback(
    async (meme: Meme, customTop?: string, customBottom?: string) => {
      if (meme.type === 'code') {
        const ok = await copyTextToClipboard(meme.code ?? '');
        notify(
          ok ? `💻 코드 복사 완료 (${meme.filename})` : '코드 복사에 실패했습니다.',
          ok ? 'SUCCESS' : 'WARN',
        );
        return;
      }

      const res = await copyMemeImageToClipboard(meme.imagePath ?? '', customTop, customBottom);
      if (res.ok && !res.fallbackText) {
        notify(`🖼️ PNG 이미지 클립보드 복사 완료! 슬랙/카톡에 바로 Ctrl+V 하세요.`, 'SUCCESS');
      } else if (res.ok && res.fallbackText) {
        notify(`🔗 브라우저 정책으로 이미지 URL을 복사했습니다 (${meme.filename})`, 'INFO');
      } else {
        notify('이미지 복사에 실패했습니다. PNG 다운로드를 이용해 주세요.', 'WARN');
      }
    },
    [notify],
  );

  const handleToggleLike = useCallback((memeId: string) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(memeId)) next.delete(memeId);
      else next.add(memeId);
      return next;
    });
  }, []);

  const handleSelectTag = useCallback(
    (tag: string) => {
      setActiveTagFilter(tag);
      openCategory('all');
      notify(`🏷️ #${tag} 태그로 필터링되었습니다.`, 'INFO');
    },
    [openCategory, notify],
  );

  const activeTab = useMemo(
    () => tabs.find((t) => t.id === activeTabId) ?? tabs[0],
    [tabs, activeTabId],
  );

  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const m of MEMES) {
      for (const tag of m.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, []);

  const sidebarSearchResults = useMemo(
    () => searchMemes(MEMES, sidebarSearchQuery),
    [sidebarSearchQuery],
  );

  const toggleFolder = (folderId: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(folderId)) next.delete(folderId);
      else next.add(folderId);
      return next;
    });
  };

  const currentThemeObj = THEMES.find((t) => t.id === theme) ?? THEMES[0];

  const breadcrumbText = useMemo(() => {
    if (activeTab.kind === 'category') {
      return `k-dev-memes > ${activeTab.title}`;
    }
    if (activeTab.kind === 'meme') {
      const m = MEMES.find((x) => x.id === activeTab.memeId);
      const cat = CATEGORIES.find((c) => c.id === m?.category);
      return `k-dev-memes > ${cat?.folderName ?? 'memes'} > ${m?.filename ?? ''}`;
    }
    return `k-dev-memes > ${activeTab.title}`;
  }, [activeTab]);

  return (
    <div data-theme={theme} className="flex h-full w-full flex-col bg-[var(--vsc-bg)] text-[var(--vsc-fg)]">
      {bossMode && <BossModeOverlay onExit={toggleBossMode} />}

      {/* 1. TITLE BAR */}
      <header className="flex h-10 shrink-0 items-center justify-between gap-2 border-b border-[var(--vsc-border)] bg-[var(--vsc-titlebar)] px-2.5 text-xs select-none">
        {/* Left: Window controls + Menus */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            title="사이드바 토글"
            className="rounded p-1 text-[var(--vsc-fg)] hover:bg-[var(--vsc-hover)] md:hidden cursor-pointer"
          >
            <Menu className="h-4 w-4" />
          </button>

          <div className="hidden items-center gap-1.5 sm:flex">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
          </div>

          <button
            type="button"
            onClick={() => openCategory('all')}
            className="flex items-center gap-1.5 font-mono-code text-xs font-extrabold text-[var(--vsc-fg-bright)] cursor-pointer"
          >
            <span className="rounded bg-[var(--vsc-accent)] px-1.5 py-0.5 text-[10px] text-white">
              MC
            </span>
            <span>MemeCode</span>
          </button>

          <nav className="hidden items-center gap-1 text-[11.5px] text-[var(--vsc-fg)] lg:flex">
            <button
              type="button"
              onClick={() => openCategory('all')}
              className="rounded px-2 py-1 hover:bg-[var(--vsc-hover)] cursor-pointer"
            >
              File
            </button>
            <button
              type="button"
              onClick={cycleTheme}
              className="rounded px-2 py-1 hover:bg-[var(--vsc-hover)] cursor-pointer"
            >
              View
            </button>
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="rounded px-2 py-1 hover:bg-[var(--vsc-hover)] cursor-pointer"
            >
              Go
            </button>
            <button
              type="button"
              onClick={openRandomMeme}
              className="rounded px-2 py-1 hover:bg-[var(--vsc-hover)] cursor-pointer"
            >
              Run
            </button>
            <button
              type="button"
              onClick={() => setPanelOpen((v) => !v)}
              className="rounded px-2 py-1 hover:bg-[var(--vsc-hover)] cursor-pointer"
            >
              Terminal
            </button>
            <button
              type="button"
              onClick={() => openTab({ id: 'special-readme', kind: 'readme', title: 'README.md' })}
              className="rounded px-2 py-1 hover:bg-[var(--vsc-hover)] cursor-pointer"
            >
              Help
            </button>
          </nav>
        </div>

        {/* Center: Command Palette Search Box */}
        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          className="flex max-w-md flex-1 items-center justify-center gap-2 rounded border border-[var(--vsc-border)] bg-[var(--vsc-input)]/80 px-3 py-1 text-[11.5px] text-[var(--vsc-muted)] transition hover:border-[var(--vsc-accent)] hover:text-[var(--vsc-fg)] cursor-pointer"
        >
          <Search className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">k-dev-memes — 초성 검색 (ㄱㅇㅇ, ㄹㄱㅅ, ㅍㄱ)</span>
          <kbd className="hidden rounded border border-[var(--vsc-border)] px-1 font-mono-code text-[10px] sm:inline">
            Ctrl+K
          </kbd>
        </button>

        {/* Right: Boss Mode + Quick Toggles */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={openRandomMeme}
            title="랜덤 개발밈 뽑기 (Alt+R)"
            className="hidden items-center gap-1 rounded border border-[var(--vsc-border)] bg-[var(--vsc-card)] px-2 py-1 text-[11px] font-medium text-[var(--vsc-fg)] hover:border-[var(--vsc-accent)] sm:inline-flex cursor-pointer"
          >
            <Dice5 className="h-3.5 w-3.5 text-sky-400" />
            <span className="hidden xl:inline">랜덤</span>
          </button>

          <button
            type="button"
            onClick={toggleBossMode}
            title="팀장님 지나갈 때 클릭! 실무 코드 화면으로 즉시 위장 (Shift+Esc)"
            className="inline-flex items-center gap-1 rounded border border-amber-500/50 bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold text-amber-300 transition hover:bg-amber-500/25 cursor-pointer"
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>일하는 척</span>
            <kbd className="hidden rounded bg-black/30 px-1 font-mono-code text-[9.5px] text-amber-200 xl:inline">
              Shift+Esc
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setPanelOpen((v) => !v)}
            title="하단 터미널 토글 (Ctrl+`)"
            className={`rounded p-1.5 transition cursor-pointer ${
              panelOpen
                ? 'bg-[var(--vsc-active-item)] text-[var(--vsc-fg-bright)]'
                : 'text-[var(--vsc-muted)] hover:bg-[var(--vsc-hover)]'
            }`}
          >
            <PanelBottom className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* 2. WORKSPACE BODY */}
      <div className="relative flex min-h-0 flex-1">
        {/* Activity Bar */}
        <aside className="flex w-12 shrink-0 flex-col items-center justify-between border-r border-[var(--vsc-border)] bg-[var(--vsc-activity)] py-2 text-[#a0a0a0]">
          <div className="flex flex-col items-center gap-1">
            {(
              [
                { id: 'explorer', icon: Files, label: '탐색기 (Explorer)' },
                { id: 'search', icon: Search, label: '초성 검색 (Search)' },
                { id: 'tags', icon: Tag, label: '상황별 태그 (#Tags)' },
              ] as const
            ).map(({ id, icon: Icon, label }) => {
              const active = sidebarOpen && sideView === id;
              return (
                <button
                  key={id}
                  type="button"
                  title={label}
                  onClick={() => {
                    if (sideView === id && sidebarOpen) {
                      setSidebarOpen(false);
                    } else {
                      setSideView(id);
                      setSidebarOpen(true);
                    }
                  }}
                  className={`relative flex h-11 w-12 items-center justify-center transition cursor-pointer ${
                    active ? 'text-white' : 'hover:text-white'
                  }`}
                >
                  {active && (
                    <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 bg-white" />
                  )}
                  <Icon className="h-5 w-5" />
                </button>
              );
            })}

            <button
              type="button"
              title="기여자 명예의 전당 (contributors.json)"
              onClick={() =>
                openTab({
                  id: 'special-contributors',
                  kind: 'contributors',
                  title: 'contributors.json',
                })
              }
              className="flex h-11 w-12 items-center justify-center transition hover:text-white cursor-pointer"
            >
              <Award className="h-5 w-5" />
            </button>

            <button
              type="button"
              title="오늘의 개발 운세 & 판교 사투리 번역기 (fortune.sh)"
              onClick={() =>
                openTab({
                  id: 'special-fortune',
                  kind: 'fortune',
                  title: 'fortune.sh',
                })
              }
              className="flex h-11 w-12 items-center justify-center transition hover:text-white cursor-pointer"
            >
              <Sparkles className="h-5 w-5" />
            </button>
          </div>

          {/* Theme Switcher Button */}
          <div className="relative">
            <button
              type="button"
              title="IDE 테마 변경"
              onClick={() => setThemeMenuOpen((v) => !v)}
              className="flex h-11 w-12 items-center justify-center transition hover:text-white cursor-pointer"
            >
              <Palette className="h-5 w-5" />
            </button>

            {themeMenuOpen && (
              <div className="absolute bottom-2 left-12 z-40 w-52 rounded-lg border border-[var(--vsc-border)] bg-[var(--vsc-sidebar)] p-1.5 shadow-2xl">
                <div className="px-2.5 py-1 font-mono-code text-[10.5px] font-semibold uppercase text-[var(--vsc-muted)]">
                  Color Theme
                </div>
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setTheme(t.id);
                      setThemeMenuOpen(false);
                      notify(
                        t.id === 'light-plus'
                          ? '☀️ Light+ 테마 활성화 (눈뽕 주의!)'
                          : `🎨 테마 변경: ${t.name}`,
                        t.id === 'light-plus' ? 'WARN' : 'INFO',
                      );
                    }}
                    className={`flex w-full items-center justify-between rounded px-2.5 py-1.5 text-left text-xs cursor-pointer ${
                      theme === t.id
                        ? 'bg-[var(--vsc-accent)] font-bold text-white'
                        : 'text-[var(--vsc-fg)] hover:bg-[var(--vsc-hover)]'
                    }`}
                  >
                    <span>{t.name}</span>
                    {t.badge && <span className="text-[10px] opacity-85">{t.badge}</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        </aside>

        {/* Side Bar (Explorer / Search / Tags) */}
        {sidebarOpen && (
          <aside className="absolute inset-y-0 left-12 z-30 flex w-64 shrink-0 flex-col border-r border-[var(--vsc-border)] bg-[var(--vsc-sidebar)] shadow-2xl md:static md:shadow-none">
            {sideView === 'explorer' && (
              <>
                <div className="flex items-center justify-between px-4 py-2 text-[11px] font-bold tracking-wider text-[var(--vsc-muted)]">
                  <span>EXPLORER</span>
                  <span className="font-mono-code text-[10px]">{MEMES.length} files</span>
                </div>

                <div className="flex-1 overflow-y-auto px-1.5 pb-4 text-xs select-none">
                  {/* Workspace Root */}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTagFilter(null);
                      openCategory('all');
                    }}
                    className={`mb-1 flex w-full items-center gap-1.5 rounded px-2 py-1.5 font-mono-code text-[11.5px] font-bold cursor-pointer ${
                      activeTab.kind === 'category' && activeTab.categoryId === 'all'
                        ? 'bg-[var(--vsc-active-item)] text-[var(--vsc-fg-bright)]'
                        : 'text-[var(--vsc-fg)] hover:bg-[var(--vsc-hover)]'
                    }`}
                  >
                    <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                    <span>K-DEV-MEMES (전체)</span>
                  </button>

                  {/* Category Folders */}
                  <div className="space-y-0.5 pl-1">
                    {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
                      const folderMemes = MEMES.filter((m) => m.category === cat.id);
                      const isExpanded = expandedFolders.has(cat.id);
                      const isActiveFolder =
                        activeTab.kind === 'category' && activeTab.categoryId === cat.id;

                      return (
                        <div key={cat.id}>
                          <div
                            className={`flex items-center rounded transition ${
                              isActiveFolder
                                ? 'bg-[var(--vsc-active-item)] text-[var(--vsc-fg-bright)]'
                                : 'text-[var(--vsc-fg)] hover:bg-[var(--vsc-hover)]'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => toggleFolder(cat.id)}
                              className="p-1.5 text-[var(--vsc-muted)] hover:text-[var(--vsc-fg-bright)] cursor-pointer"
                            >
                              {isExpanded ? (
                                <ChevronDown className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronRight className="h-3.5 w-3.5" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setActiveTagFilter(null);
                                openCategory(cat.id);
                              }}
                              className="flex min-w-0 flex-1 items-center gap-1.5 py-1.5 pr-2 text-left cursor-pointer"
                            >
                              {isExpanded ? (
                                <FolderOpen
                                  className="h-3.5 w-3.5 shrink-0"
                                  style={{ color: cat.accentColor }}
                                />
                              ) : (
                                <Folder
                                  className="h-3.5 w-3.5 shrink-0"
                                  style={{ color: cat.accentColor }}
                                />
                              )}
                              <span className="truncate font-mono-code text-[11.5px]">
                                {cat.folderName}
                              </span>
                              <span className="ml-auto font-mono-code text-[10px] text-[var(--vsc-muted)]">
                                {folderMemes.length}
                              </span>
                            </button>
                          </div>

                          {isExpanded && (
                            <div className="ml-4 border-l border-[var(--vsc-border)] pl-2 py-0.5 space-y-0.5">
                              {folderMemes.map((m) => {
                                const isActiveFile =
                                  activeTab.kind === 'meme' && activeTab.memeId === m.id;
                                return (
                                  <button
                                    key={m.id}
                                    type="button"
                                    onClick={() => openMeme(m)}
                                    className={`flex w-full items-center gap-1.5 rounded px-2 py-1 text-left font-mono-code text-[11px] transition cursor-pointer ${
                                      isActiveFile
                                        ? 'bg-[var(--vsc-accent-soft)] font-semibold text-[var(--vsc-fg-bright)]'
                                        : 'text-[var(--vsc-muted)] hover:bg-[var(--vsc-hover)] hover:text-[var(--vsc-fg)]'
                                    }`}
                                  >
                                    {m.type === 'image' ? (
                                      <ImageIcon className="h-3 w-3 shrink-0 text-emerald-400" />
                                    ) : (
                                      <FileCode2 className="h-3 w-3 shrink-0 text-sky-400" />
                                    )}
                                    <span className="truncate">{m.filename}</span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Special Workspace Files */}
                  <div className="mt-3 space-y-0.5 border-t border-[var(--vsc-border)] pt-2.5 pl-2">
                    <button
                      type="button"
                      onClick={() =>
                        openTab({ id: 'special-readme', kind: 'readme', title: 'README.md' })
                      }
                      className={`flex w-full items-center gap-2 rounded px-2 py-1.5 text-left font-mono-code text-[11.5px] cursor-pointer ${
                        activeTab.kind === 'readme'
                          ? 'bg-[var(--vsc-active-item)] text-[var(--vsc-fg-bright)]'
                          : 'text-[var(--vsc-fg)] hover:bg-[var(--vsc-hover)]'
                      }`}
                    >
                      <BookOpen className="h-3.5 w-3.5 text-sky-400" />
                      <span>README.md</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openTab({
                          id: 'special-contributors',
                          kind: 'contributors',
                          title: 'contributors.json',
                        })
                      }
                      className={`flex w-full items-center gap-2 rounded px-2 py-1.5 text-left font-mono-code text-[11.5px] cursor-pointer ${
                        activeTab.kind === 'contributors'
                          ? 'bg-[var(--vsc-active-item)] text-[var(--vsc-fg-bright)]'
                          : 'text-[var(--vsc-fg)] hover:bg-[var(--vsc-hover)]'
                      }`}
                    >
                      <Award className="h-3.5 w-3.5 text-amber-400" />
                      <span>contributors.json</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openTab({
                          id: 'special-fortune',
                          kind: 'fortune',
                          title: 'fortune.sh',
                        })
                      }
                      className={`flex w-full items-center gap-2 rounded px-2 py-1.5 text-left font-mono-code text-[11.5px] cursor-pointer ${
                        activeTab.kind === 'fortune'
                          ? 'bg-[var(--vsc-active-item)] text-[var(--vsc-fg-bright)]'
                          : 'text-[var(--vsc-fg)] hover:bg-[var(--vsc-hover)]'
                      }`}
                    >
                      <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                      <span>fortune.sh</span>
                    </button>
                  </div>
                </div>
              </>
            )}

            {sideView === 'search' && (
              <div className="flex h-full flex-col">
                <div className="px-4 py-2 text-[11px] font-bold tracking-wider text-[var(--vsc-muted)]">
                  SEARCH (초성 지원)
                </div>
                <div className="px-3 pb-2">
                  <input
                    type="text"
                    value={sidebarSearchQuery}
                    onChange={(e) => setSidebarSearchQuery(e.target.value)}
                    placeholder="예: ㄱㅇㅇ, ㅍㄱ, LGTM, 야근"
                    className="w-full rounded border border-[var(--vsc-border)] bg-[var(--vsc-input)] px-2.5 py-1.5 text-xs text-[var(--vsc-fg-bright)] placeholder:text-[var(--vsc-muted)] focus:border-[var(--vsc-accent)] focus:outline-none"
                  />
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {['ㄱㅇㅇ', 'ㅍㄱ', 'ㄹㄱㅅ', 'ㅌㄱ', 'AI'].map((hint) => (
                      <button
                        key={hint}
                        type="button"
                        onClick={() => setSidebarSearchQuery(hint)}
                        className="rounded bg-[var(--vsc-bg)] px-1.5 py-0.5 font-mono-code text-[10px] text-[var(--vsc-muted)] hover:text-[var(--vsc-accent)] cursor-pointer"
                      >
                        {hint}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto px-2 pb-4 space-y-1">
                  <div className="px-1.5 py-1 font-mono-code text-[10.5px] text-[var(--vsc-muted)]">
                    {sidebarSearchResults.length} results
                  </div>
                  {sidebarSearchResults.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => openMeme(m)}
                      className="w-full rounded border border-transparent px-2 py-1.5 text-left transition hover:border-[var(--vsc-border)] hover:bg-[var(--vsc-hover)] cursor-pointer"
                    >
                      <div className="truncate text-xs font-semibold text-[var(--vsc-fg-bright)]">
                        {m.title}
                      </div>
                      <div className="truncate font-mono-code text-[10.5px] text-[var(--vsc-muted)]">
                        {m.filename} · {m.caption}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {sideView === 'tags' && (
              <div className="flex h-full flex-col">
                <div className="px-4 py-2 text-[11px] font-bold tracking-wider text-[var(--vsc-muted)]">
                  TAGS CLOUD
                </div>
                <div className="flex-1 overflow-y-auto px-3 pb-4">
                  <p className="mb-3 text-[11px] text-[var(--vsc-muted)]">
                    지금 겪고 있는 현업 상황 태그를 눌러 밈을 바로 찾아보세요.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {allTags.map(([tag, count]) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => handleSelectTag(tag)}
                        className={`rounded border px-2 py-1 font-mono-code text-[11px] transition cursor-pointer ${
                          activeTagFilter === tag
                            ? 'border-[var(--vsc-accent)] bg-[var(--vsc-accent)] font-bold text-white'
                            : 'border-[var(--vsc-border)] bg-[var(--vsc-bg)] text-[var(--vsc-fg)] hover:border-[var(--vsc-accent)]'
                        }`}
                      >
                        #{tag} <span className="opacity-65">({count})</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </aside>
        )}

        {/* Main Editor + Bottom Panel Column */}
        <main className="flex min-w-0 flex-1 flex-col">
          {/* Tab Bar */}
          <div className="flex h-9 shrink-0 items-center overflow-x-auto border-b border-[var(--vsc-border)] bg-[var(--vsc-tab-bar)] select-none">
            {tabs.map((tab) => {
              const isActive = tab.id === activeTab.id;
              return (
                <div
                  key={tab.id}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`group flex h-full shrink-0 items-center gap-2 border-r border-[var(--vsc-border)] px-3 font-mono-code text-xs transition cursor-pointer ${
                    isActive
                      ? 'border-t-2 border-t-[var(--vsc-accent)] bg-[var(--vsc-tab-active)] text-[var(--vsc-fg-bright)]'
                      : 'bg-[var(--vsc-tab-inactive)] text-[var(--vsc-muted)] hover:bg-[var(--vsc-hover)]'
                  }`}
                >
                  {tab.kind === 'category' ? (
                    <FolderOpen className="h-3.5 w-3.5 text-amber-400" />
                  ) : tab.kind === 'readme' ? (
                    <BookOpen className="h-3.5 w-3.5 text-sky-400" />
                  ) : tab.kind === 'contributors' ? (
                    <Award className="h-3.5 w-3.5 text-amber-400" />
                  ) : tab.kind === 'fortune' ? (
                    <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <FileCode2 className="h-3.5 w-3.5 text-emerald-400" />
                  )}
                  <span className="max-w-[160px] truncate">{tab.title}</span>
                  <button
                    type="button"
                    onClick={(e) => closeTab(tab.id, e)}
                    className="rounded p-0.5 opacity-60 hover:bg-[var(--vsc-hover)] hover:opacity-100 cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Breadcrumb Bar */}
          <div className="flex h-6 shrink-0 items-center justify-between border-b border-[var(--vsc-border)] bg-[var(--vsc-bg)] px-4 font-mono-code text-[11px] text-[var(--vsc-muted)]">
            <span className="truncate">{breadcrumbText}</span>
            <span className="hidden sm:inline">GitHub Pages Static Edition</span>
          </div>

          {/* Active Editor Content */}
          <div className="min-h-0 flex-1 overflow-hidden">
            {activeTab.kind === 'category' && (
              <MemeGridView
                categoryId={activeTab.categoryId}
                memes={MEMES}
                likedIds={likedIds}
                activeTagFilter={activeTagFilter}
                onClearTagFilter={() => setActiveTagFilter(null)}
                onSelectTag={handleSelectTag}
                onOpenMeme={openMeme}
                onCopyMarkdown={handleCopyMarkdown}
                onCopyAsset={handleCopyAsset}
                onToggleLike={handleToggleLike}
                onRandomMeme={openRandomMeme}
              />
            )}

            {activeTab.kind === 'meme' &&
              (() => {
                const meme = MEMES.find((m) => m.id === activeTab.memeId);
                if (!meme) return null;
                return (
                  <MemeDetailView
                    meme={meme}
                    allMemes={MEMES}
                    isLiked={likedIds.has(meme.id)}
                    onBackToFolder={() => openCategory(meme.category)}
                    onOpenMeme={openMeme}
                    onSelectTag={handleSelectTag}
                    onCopyMarkdown={handleCopyMarkdown}
                    onCopyAsset={handleCopyAsset}
                    onToggleLike={handleToggleLike}
                    onNotify={notify}
                  />
                );
              })()}

            {activeTab.kind === 'readme' && (
              <ReadmeView
                totalCount={MEMES.length}
                onStartBrowsing={() => openCategory('all')}
                onToggleBossMode={toggleBossMode}
              />
            )}

            {activeTab.kind === 'contributors' && (
              <ContributorsView memes={MEMES} onOpenMeme={openMeme} />
            )}

            {activeTab.kind === 'fortune' && (
              <FortuneAndPangyoView onRandomMeme={openRandomMeme} />
            )}
          </div>

          {/* Bottom Terminal / Output / Problems Panel */}
          {panelOpen && (
            <BottomPanel
              activeTab={panelTab}
              onChangeTab={setPanelTab}
              onClose={() => setPanelOpen(false)}
              memes={MEMES}
              outputLogs={outputLogs}
              onClearOutput={() => setOutputLogs([])}
              onOpenMemeById={openMemeById}
              onToggleBossMode={toggleBossMode}
            />
          )}
        </main>
      </div>

      {/* 3. STATUS BAR */}
      <footer className="flex h-6 shrink-0 items-center justify-between bg-[var(--vsc-statusbar)] px-2.5 font-mono-code text-[11px] text-[var(--vsc-statusbar-fg)] select-none">
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="inline-flex shrink-0 items-center gap-1 font-semibold">
            <GitBranch className="h-3 w-3" />
            main*
          </span>
          <button
            type="button"
            onClick={() => {
              setPanelOpen(true);
              setPanelTab('problems');
            }}
            className="inline-flex shrink-0 items-center gap-1 hover:underline cursor-pointer"
          >
            <AlertTriangle className="h-3 w-3" />
            {FAKE_PROBLEMS.length}
          </button>
          <span className={`hidden truncate sm:inline ${workStatus.tone}`}>
            {workStatus.text}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden md:inline">Memes: {MEMES.length}</span>
          <button
            type="button"
            onClick={cycleTheme}
            className="hover:underline cursor-pointer"
            title="클릭해서 테마 전환"
          >
            🎨 {currentThemeObj.name}
          </button>
          <button
            type="button"
            onClick={toggleBossMode}
            className="hidden font-bold hover:underline sm:inline cursor-pointer"
          >
            🕵️ Boss Mode
          </button>
        </div>
      </footer>

      {/* VS Code Notification Toast */}
      {toast && (
        <div className="fixed right-4 bottom-9 z-50 flex max-w-sm items-center gap-2.5 rounded-md border border-[var(--vsc-border)] bg-[var(--vsc-card-elevated)] px-3.5 py-2.5 text-xs text-[var(--vsc-fg-bright)] shadow-2xl">
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${
              toast.level === 'SUCCESS'
                ? 'bg-emerald-400'
                : toast.level === 'WARN'
                  ? 'bg-amber-400'
                  : 'bg-sky-400'
            }`}
          />
          <span className="leading-snug">{toast.text}</span>
        </div>
      )}

      {/* Command Palette Modal */}
      <CommandPalette
        isOpen={paletteOpen}
        memes={MEMES}
        onClose={() => setPaletteOpen(false)}
        onSelectMeme={openMeme}
        onRandomMeme={openRandomMeme}
        onToggleBossMode={toggleBossMode}
        onCycleTheme={cycleTheme}
        onToggleTerminal={() => setPanelOpen((v) => !v)}
        onOpenFortune={() =>
          openTab({ id: 'special-fortune', kind: 'fortune', title: 'fortune.sh' })
        }
      />
    </div>
  );
}

export default App;
