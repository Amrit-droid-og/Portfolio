'use client';

import { useReveal } from '@/hooks/useReveal';

interface SectionHeaderRevealProps {
  label: string;
  title: string;
  margin?: string;
}

export default function SectionHeaderReveal({
  label,
  title,
  margin = 'mb-14',
}: SectionHeaderRevealProps) {
  const { ref, revealed } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`${margin} flex items-center gap-4 transition-all duration-500 ease-out ${
        revealed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
      }`}
    >
      <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
        {label}
      </span>
      <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
        {title}
      </h2>
      <div className="h-px flex-1 bg-[var(--border-subtle)]" />
    </div>
  );
}
