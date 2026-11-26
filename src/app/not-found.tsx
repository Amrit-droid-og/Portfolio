import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-[var(--bg-canvas)] px-6 text-center text-[var(--text-secondary)] dot-bg">
      <div className="relative z-10 max-w-md space-y-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 shadow-2xl backdrop-blur-md">
        <span className="inline-block rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-[var(--accent-primary)]">
          404 // Route Not Found
        </span>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Page not found.
        </h1>
        <p className="font-body text-sm leading-relaxed text-[var(--text-secondary)]">
          The route you requested does not exist or has been moved. Return to the main portfolio to explore projects and tools.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-3 font-mono text-xs uppercase tracking-wider text-[var(--accent-contrast)] transition-all duration-300 hover:opacity-90"
          >
            Back to Portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
