'use client';

import { m, useReducedMotion } from 'framer-motion';
import HeroBackground from '../components/HeroBackground';
import HeroCtas from '../components/HeroCtas';

const HEADLINE_WORDS = [
  { text: 'I', accent: false },
  { text: 'engineer', accent: false },
  { text: 'high-performance', accent: false },
  { text: 'digital', accent: true },
  { text: 'experiences.', accent: true },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

const wordVariants = {
  hidden: {
    y: '110%',
    opacity: 0,
  },
  visible: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-[88vh] flex-col justify-center overflow-hidden pt-32 pb-20"
    >
      <HeroBackground />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="max-w-4xl">
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] shadow-sm backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
            <span>Creative Technologist · Chandigarh, India</span>
          </m.div>

          <h1
            aria-label="I engineer high-performance digital experiences."
            className="mb-6 font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl leading-[1.08]"
          >
            {prefersReducedMotion ? (
              <>
                I engineer high-performance{' '}
                <span className="text-gradient-accent">digital experiences.</span>
              </>
            ) : (
              <m.span
                className="inline"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                aria-hidden="true"
              >
                {HEADLINE_WORDS.map((word, index) => (
                  <span
                    key={word.text}
                    className={`inline-block overflow-hidden align-bottom pb-[0.08em] ${
                      index < HEADLINE_WORDS.length - 1 ? 'mr-[0.26em]' : ''
                    }`}
                  >
                    <m.span
                      variants={wordVariants}
                      className={`inline-block will-change-transform ${
                        word.accent ? 'text-gradient-accent' : ''
                      }`}
                    >
                      {word.text}
                    </m.span>
                  </span>
                ))}
              </m.span>
            )}
          </h1>

          {/* // BRAND-ANCHOR — do not duplicate */}
          <m.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 max-w-2xl font-body text-base sm:text-lg md:text-xl leading-relaxed text-[var(--text-secondary)]"
          >
            Hi, I&apos;m <strong className="font-semibold text-[var(--text-primary)]">Amrit</strong> — a
            frontend engineer and full-stack web developer pushing browser boundaries to rival
            native performance through elegant engineering.
          </m.p>

          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
          >
            <HeroCtas />
          </m.div>

          <m.p
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="mt-10 border-t border-[var(--border-subtle)] pt-6 font-mono text-xs tracking-wide text-[var(--text-muted)]"
          >
            5+ Flagship Projects · Open Source Contributor · Fast &amp; Accessible
          </m.p>
        </div>
      </div>
    </section>
  );
}
