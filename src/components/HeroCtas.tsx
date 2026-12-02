'use client';

import Link from 'next/link';
import { FiArrowRight, FiFileText } from '@/components/icons';
import Magnetic from './Magnetic';
import { useCursor } from '../context/CursorContext';

export default function HeroCtas() {
  const { enterHover, leaveHover } = useCursor();

  return (
    <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
      <Magnetic strength={0.18} className="w-full sm:w-auto">
        <a
          href="#projects"
          onMouseEnter={() => enterHover()}
          onMouseLeave={leaveHover}
          className="antigravity-float group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-[var(--text-primary)] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--bg-canvas)] transition-transform duration-300 active:scale-[0.98] md:active:scale-100 md:hover:-translate-y-0.5"
        >
          <span>Explore Work</span>
          <FiArrowRight
            className="transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </Magnetic>

      <Magnetic strength={0.18} className="w-full sm:w-auto">
        <Link
          href="/resume"
          onMouseEnter={() => enterHover()}
          onMouseLeave={leaveHover}
          className="glass-island antigravity-float group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-primary)] transition-transform duration-300 active:scale-[0.98] md:active:scale-100 md:hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
        >
          <FiFileText className="text-[var(--accent-primary)]" aria-hidden="true" />
          <span>View Resume</span>
        </Link>
      </Magnetic>
    </div>
  );
}
