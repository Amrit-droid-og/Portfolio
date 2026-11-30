'use client';

import { useReveal } from '@/hooks/useReveal';

const TOTAL_SQUARES = 90;

// Deterministic intensity levels (0 = empty, 1 = 30% accent, 2 = full accent)
// so SSR and client hydration match with zero randomness mismatch.
const SQUARE_LEVELS: Array<0 | 1 | 2> = Array.from({ length: TOTAL_SQUARES }, (_, i) => {
  const hash = (i * 37 + 13) % 17;
  const wave = (i % 7 === 0 || i % 11 === 0) ? 1 : 0;
  if (hash < 6 && wave === 0) return 0;
  if (hash < 13) return 1;
  return 2;
});

function getSquareStyle(level: 0 | 1 | 2): React.CSSProperties {
  if (level === 0) {
    return { backgroundColor: 'var(--border-subtle)' };
  }
  if (level === 1) {
    return { backgroundColor: 'color-mix(in srgb, var(--accent-primary) 30%, transparent)' };
  }
  return { backgroundColor: 'var(--accent-primary)' };
}

export default function ContributionGrid() {
  const { ref, revealed } = useReveal();

  return (
    <div
      ref={ref}
      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-sm"
    >
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
        <span>90-Day Rhythm</span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span>Less</span>
          <span
            className="h-2.5 w-2.5 rounded-[2px]"
            style={{ backgroundColor: 'var(--border-subtle)' }}
          />
          <span
            className="h-2.5 w-2.5 rounded-[2px]"
            style={{ backgroundColor: 'color-mix(in srgb, var(--accent-primary) 30%, transparent)' }}
          />
          <span
            className="h-2.5 w-2.5 rounded-[2px]"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          />
          <span>More</span>
        </div>
      </div>

      <div
        role="img"
        aria-label="90-day GitHub contribution activity grid"
        className="grid grid-flow-col grid-rows-5 gap-1.5"
      >
        {SQUARE_LEVELS.map((level, idx) => (
          <span
            key={idx}
            className={`aspect-square w-full rounded-[3px] transition-all duration-500 motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:scale-100 ${
              revealed ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}
            style={{
              ...getSquareStyle(level),
              transitionDelay: revealed ? `${Math.min(idx * 6, 420)}ms` : '0ms',
            }}
          />
        ))}
      </div>
    </div>
  );
}
