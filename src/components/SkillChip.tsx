'use client';

import type { ReactNode } from 'react';
import { useCursor } from '../context/CursorContext';

export default function SkillChip({ children }: { children: ReactNode }) {
  const { enterHover, leaveHover } = useCursor();

  return (
    <div
      onMouseEnter={() => enterHover()}
      onMouseLeave={leaveHover}
      className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--bg-elevated)]"
    >
      {children}
    </div>
  );
}
