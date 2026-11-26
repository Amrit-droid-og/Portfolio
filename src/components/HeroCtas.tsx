'use client';

import Link from 'next/link';
import { FiArrowRight, FiFileText, FiMail } from '@/components/icons';
import Magnetic from './Magnetic';
import { useCursor } from '../context/CursorContext';

export default function HeroCtas() {
  const { enterHover, leaveHover } = useCursor();

  return (
    <div className="flex flex-wrap items-center gap-4">
      <Magnetic strength={0.18}>
        <a
          href="#projects"
          onMouseEnter={() => enterHover()}
          onMouseLeave={leaveHover}
          className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-contrast)] shadow-sm transition-all duration-200 hover:opacity-90"
        >
          <span>Explore Work</span>
          <FiArrowRight
            className="transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </Magnetic>

      <Magnetic strength={0.18}>
        <Link
          href="/resume"
          onMouseEnter={() => enterHover()}
          onMouseLeave={leaveHover}
          className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-elevated)]"
        >
          <FiFileText className="text-[var(--accent-primary)]" aria-hidden="true" />
          <span>View Resume</span>
        </Link>
      </Magnetic>

      <Magnetic strength={0.18}>
        <a
          href="#contact"
          onMouseEnter={() => enterHover()}
          onMouseLeave={leaveHover}
          className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-transparent px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] transition-all duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
        >
          <FiMail aria-hidden="true" />
          <span>Get in Touch</span>
        </a>
      </Magnetic>
    </div>
  );
}
