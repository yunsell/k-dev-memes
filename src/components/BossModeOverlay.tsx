import React, { useState } from 'react';
import {
  ChevronDown,
  FileCode2,
  Files,
  GitBranch,
  Search,
  Terminal,
} from 'lucide-react';
import { BOSS_FILES } from '../data/extras';
import { CodeBlock } from './CodeBlock';

interface BossModeOverlayProps {
  onExit: () => void;
}

export const BossModeOverlay: React.FC<BossModeOverlayProps> = ({ onExit }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = BOSS_FILES[activeIdx];

  return (
    <div
      data-theme="dark-plus"
      className="fixed inset-0 z-[100] flex flex-col bg-[#1e1e1e] text-[#d4d4d4]"
    >
      {/* Realistic VS Code Title Bar */}
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-[#2b2b2b] bg-[#323233] px-3 text-xs text-[#cccccc]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
          </div>
          <span className="hidden gap-3 sm:flex">
            <span>File</span>
            <span>Edit</span>
            <span>Selection</span>
            <span>View</span>
            <span>Go</span>
            <span>Run</span>
            <span>Terminal</span>
            <span>Help</span>
          </span>
        </div>
        <div className="truncate font-mono-code text-[11.5px] text-[#cccccc]">
          {current.name} — payment-core-api — Visual Studio Code
        </div>
        <div className="w-24 text-right font-mono-code text-[10px] text-[#666666]">v1.96.2</div>
      </div>

      {/* Main Body */}
      <div className="flex min-h-0 flex-1">
        {/* Fake Activity Bar */}
        <div className="hidden w-12 shrink-0 flex-col items-center gap-4 border-r border-[#2b2b2b] bg-[#333333] py-3 text-[#858585] sm:flex">
          <Files className="h-5 w-5 text-white" />
          <Search className="h-5 w-5" />
          <GitBranch className="h-5 w-5" />
          <Terminal className="h-5 w-5" />
        </div>

        {/* Fake Explorer */}
        <div className="hidden w-60 shrink-0 flex-col border-r border-[#2b2b2b] bg-[#252526] text-xs md:flex">
          <div className="px-4 py-2 text-[11px] font-semibold tracking-wider text-[#bbbbbb]">
            EXPLORER
          </div>
          <div className="flex items-center gap-1 px-2 py-1 font-bold text-[#cccccc]">
            <ChevronDown className="h-3.5 w-3.5" />
            <span>PAYMENT-CORE-API</span>
          </div>
          <div className="mt-1 space-y-0.5 px-2">
            {BOSS_FILES.map((file, idx) => (
              <button
                key={file.name}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`flex w-full items-center gap-2 rounded px-3 py-1.5 text-left font-mono-code text-[12px] cursor-pointer ${
                  idx === activeIdx
                    ? 'bg-[#37373d] text-white'
                    : 'text-[#cccccc] hover:bg-[#2a2d2e]'
                }`}
              >
                <FileCode2 className="h-3.5 w-3.5 shrink-0 text-[#519aba]" />
                <span className="truncate">{file.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Fake Editor + Passing Test Terminal */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Tabs */}
          <div className="flex h-9 shrink-0 items-center border-b border-[#252526] bg-[#252526]">
            {BOSS_FILES.map((file, idx) => (
              <button
                key={file.name}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`flex h-full items-center gap-2 border-r border-[#252526] px-3.5 font-mono-code text-xs cursor-pointer ${
                  idx === activeIdx
                    ? 'border-t-2 border-t-[#007acc] bg-[#1e1e1e] text-white'
                    : 'bg-[#2d2d2d] text-[#969696] hover:bg-[#2a2a2a]'
                }`}
              >
                <FileCode2 className="h-3.5 w-3.5 text-[#519aba]" />
                {file.name}
              </button>
            ))}
          </div>

          {/* Breadcrumb */}
          <div className="border-b border-[#2b2b2b] bg-[#1e1e1e] px-4 py-1 font-mono-code text-[11px] text-[#969696]">
            {current.folder} &gt; {current.name}
          </div>

          {/* Code Body */}
          <div className="min-h-0 flex-1 overflow-y-auto py-3">
            <CodeBlock
              code={current.code}
              language={current.language.toLowerCase()}
            />
          </div>

          {/* Realistic Terminal Output */}
          <div className="h-36 shrink-0 overflow-y-auto border-t border-[#2b2b2b] bg-[#1e1e1e] px-4 py-2 font-mono-code text-[12px]">
            <div className="mb-1.5 flex gap-4 border-b border-[#2b2b2b] pb-1 text-[11px] text-[#969696]">
              <span>PROBLEMS</span>
              <span>OUTPUT</span>
              <span className="border-b border-[#007acc] pb-0.5 text-white">TERMINAL</span>
            </div>
            <div className="text-[#cccccc]">$ npm run test:reconcile</div>
            <div className="text-[#4ec9b0]">
              ✓ src/services/PaymentSettlementService.spec.ts (18 tests) 142ms
            </div>
            <div className="text-[#4ec9b0]">
              ✓ src/repositories/OrderRepository.spec.ts (11 tests) 89ms
            </div>
            <div className="text-[#cccccc]">
              Test Files  2 passed (2) · Tests  29 passed (29) · Duration  1.28s
            </div>
          </div>
        </div>
      </div>

      {/* Realistic Status Bar with Discreet Exit Button */}
      <div className="flex h-6 shrink-0 items-center justify-between bg-[#007acc] px-3 font-mono-code text-[11px] text-white">
        <div className="flex items-center gap-3">
          <span>⎇ release/v2.18.4</span>
          <span>0 ⚠ 0</span>
          <span className="hidden sm:inline">TypeScript 5.6.3</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline">Ln 48, Col 24</span>
          <span className="hidden sm:inline">Spaces: 2</span>
          <span>UTF-8</span>
          <button
            type="button"
            onClick={onExit}
            title="클릭하거나 Shift+Esc를 눌러 MemeCode로 복귀"
            className="rounded px-1.5 py-0.5 text-white/80 hover:bg-white/20 hover:text-white cursor-pointer"
          >
            LF (Shift+Esc)
          </button>
        </div>
      </div>
    </div>
  );
};
