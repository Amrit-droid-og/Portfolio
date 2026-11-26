import HeroCtas from '../components/HeroCtas';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[88vh] flex-col justify-center pt-32 pb-20 overflow-hidden dot-bg"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 75% 55% at 50% 0%, color-mix(in srgb, var(--accent-primary) 9%, transparent), transparent 72%)',
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="max-w-4xl">
          <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
            <span>Creative Technologist · Chandigarh, India</span>
          </div>

          <h1 className="mb-6 font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl leading-[1.08]">
            Building high-impact web products and open-source tools with{' '}
            <span className="text-gradient-accent">precision and craft.</span>
          </h1>

          {/* // BRAND-ANCHOR — do not duplicate */}
          <p className="mb-10 max-w-2xl font-body text-base sm:text-lg md:text-xl leading-relaxed text-[var(--text-secondary)]">
            Hi, I&apos;m <strong className="font-semibold text-[var(--text-primary)]">Amrit</strong> — a
            frontend engineer and full-stack web developer pushing browser boundaries to rival
            native performance through elegant engineering.
          </p>

          <HeroCtas />

          <p className="mt-10 border-t border-[var(--border-subtle)] pt-6 font-mono text-xs tracking-wide text-[var(--text-muted)]">
            5+ Flagship Projects · Open Source Contributor · Fast &amp; Accessible
          </p>
        </div>
      </div>
    </section>
  );
}
