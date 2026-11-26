'use client';

import { useState } from 'react';
import { FiChevronDown, FiChevronRight, FiTerminal } from '@/components/icons';
import { useCursor } from '../context/CursorContext';
import { TERMINAL_COMMANDS } from '@/data/terminal-commands';

export default function AboutTerminal() {
  const [activeCommandIndex, setActiveCmdIdx] = useState(0);
  const { enterHover, leaveHover } = useCursor();

  return (
    <details className="group mt-14 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between px-5 py-3 font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--text-primary)]">
        <span className="flex items-center gap-2">
          <FiTerminal className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
          <span>Developer easter egg — terminal</span>
        </span>
        <FiChevronDown
          className="h-4 w-4 transition-transform duration-200 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>

      <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 p-5 font-mono text-xs">
        <div className="mb-4 flex flex-wrap gap-2">
          {TERMINAL_COMMANDS.map((item, idx) => (
            <button
              key={item.command}
              type="button"
              onClick={() => setActiveCmdIdx(idx)}
              onMouseEnter={() => enterHover()}
              onMouseLeave={leaveHover}
              className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs transition-colors cursor-pointer ${
                activeCommandIndex === idx
                  ? 'border-[var(--accent-primary)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {item.command}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-[var(--text-secondary)]">
          <div className="mb-2 flex items-center gap-1.5 text-[var(--accent-primary)]">
            <FiChevronRight aria-hidden="true" />
            <span>{TERMINAL_COMMANDS[activeCommandIndex].command}</span>
          </div>
          <p
            key={activeCommandIndex}
            className="whitespace-pre-wrap leading-relaxed text-[var(--text-primary)]"
          >
            {TERMINAL_COMMANDS[activeCommandIndex].output}
          </p>
        </div>
      </div>
    </details>
  );
}
