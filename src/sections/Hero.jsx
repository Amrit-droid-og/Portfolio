'use client';

import { useEffect, useRef } from 'react';
import HeroBackground from '../components/HeroBackground';
import HeroCtas from '../components/HeroCtas';

const HEADLINE_WORDS = [
  { text: 'I', accent: false },
  { text: 'engineer', accent: false },
  { text: 'high-performance', accent: false },
  { text: 'digital', accent: true },
  { text: 'experiences.', accent: true },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const wordsRef = useRef([]);
  const subRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let ctx;
    let active = true;

    (async () => {
      const { default: gsap } = await import('gsap');
      if (!active || !sectionRef.current) return;

      ctx = gsap.context(() => {
        const words = wordsRef.current.filter(Boolean);
        gsap.fromTo(
          words,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.065,
            ease: 'power3.out',
            onStart: () => {
              words.forEach((el) => {
                el.dataset.sharp = 'true';
              });
            },
          }
        );

        if (subRef.current) {
          gsap.fromTo(
            subRef.current,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.75, delay: 0.28, ease: 'power3.out' }
          );
        }

        if (ctaRef.current) {
          gsap.fromTo(
            ctaRef.current,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.75, delay: 0.38, ease: 'power3.out' }
          );
        }
      }, sectionRef);
    })();

    return () => {
      active = false;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative isolate flex min-h-[92vh] w-full flex-col items-center justify-center overflow-hidden px-6 pt-32 pb-20 md:px-12"
    >
      <HeroBackground />

      <div className="relative z-10 mx-auto w-full max-w-6xl text-center">
        <h1
          aria-label="I engineer high-performance digital experiences."
          className="mx-auto mb-8 max-w-5xl font-display text-[clamp(2.125rem,7.5vw,5.25rem)] font-extrabold tracking-[-0.035em] text-[var(--text-primary)] leading-[1.04]"
        >
          <span aria-hidden="true" className="inline">
            {HEADLINE_WORDS.map((word, index) => (
              <span
                key={word.text}
                className={`inline-block overflow-hidden align-bottom pb-[0.08em] ${
                  index < HEADLINE_WORDS.length - 1 ? 'mr-[0.24em]' : ''
                }`}
              >
                <span
                  ref={(el) => {
                    wordsRef.current[index] = el;
                  }}
                  className={`hero-word-blur inline-block will-change-[transform,opacity] ${
                    word.accent ? 'text-gradient-accent' : ''
                  }`}
                >
                  {word.text}
                </span>
              </span>
            ))}
          </span>
        </h1>

        {/* // BRAND-ANCHOR — do not duplicate */}
        <p
          ref={subRef}
          className="mx-auto mb-10 max-w-2xl font-body text-base sm:text-lg md:text-xl leading-relaxed text-[var(--text-secondary)] will-change-[transform,opacity]"
        >
          Hi, I&apos;m <strong className="font-semibold text-[var(--text-primary)]">Amrit</strong> — a
          frontend engineer and full-stack web developer pushing browser boundaries to rival
          native performance through elegant engineering.
        </p>

        <div ref={ctaRef} className="will-change-[transform,opacity]">
          <HeroCtas />
        </div>
      </div>
    </section>
  );
}
