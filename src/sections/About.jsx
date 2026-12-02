'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { FiCpu, FiLayers, FiZap } from '@/components/icons';
import AboutTerminal from '../components/AboutTerminal';

const CORE_PILLARS = [
  {
    title: 'Architecture & Scalability',
    description:
      'Designing modular frontend architectures, real-time Firebase sync layers, and multithreaded Web Worker pipelines that stay maintainable as products grow.',
    icon: FiLayers,
  },
  {
    title: 'Design Systems & Micro-Interactions',
    description:
      'Crafting cohesive multi-theme token systems, accessible navigation flows, and restrained motion that respects user preferences.',
    icon: FiCpu,
  },
  {
    title: 'Performance & Accessibility',
    description:
      'Optimizing 60 FPS browser rendering, minimizing client JavaScript budgets, and enforcing WCAG AA contrast and full keyboard support.',
    icon: FiZap,
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const pinnedLeftRef = useRef(null);
  const rightColRef = useRef(null);
  const parallaxBgRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (reduced || !isDesktop || !sectionRef.current || !pinnedLeftRef.current || !rightColRef.current) {
      return;
    }

    let ctx;
    let active = true;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (!active || !sectionRef.current || !pinnedLeftRef.current || !rightColRef.current) return;

      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({
        ignoreMobileResize: true,
        autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load',
      });

      ctx = gsap.context(() => {
        // Pin the left column with a generous bottom buffer so it never collides with the next section divider
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 104px',
          end: () => {
            const travel =
              (rightColRef.current?.offsetHeight ?? 0) -
              (pinnedLeftRef.current?.offsetHeight ?? 0) -
              48;
            return `+=${Math.max(0, travel)}`;
          },
          pin: pinnedLeftRef.current,
          pinSpacing: false,
          anticipatePin: 1,
        });

        // Background layer moves slower than foreground for 3D Z-axis parallax
        if (parallaxBgRef.current) {
          gsap.fromTo(
            parallaxBgRef.current,
            { y: -24 },
            {
              y: 44,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        // Foreground cards float into view from Y-axis with slight rotation
        const cards = cardRefs.current.filter(Boolean);
        cards.forEach((card, i) => {
          gsap.fromTo(
            card,
            { y: 32, opacity: 0, rotate: i % 2 === 0 ? -1.2 : 1.2 },
            {
              y: 0,
              opacity: 1,
              rotate: 0,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });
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
      id="about"
      className="relative isolate overflow-hidden bg-[var(--bg-surface)]/30 pt-24 pb-28 md:pt-32 md:pb-36"
    >
      {/* Background Dividing Line (strictly z-index: -1 so floating boxes never clip into it) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-[var(--border-subtle)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px bg-[var(--border-subtle)]"
      />

      {/* Slower-moving Z-axis background depth layer */}
      <div
        ref={parallaxBgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-16 -z-10 mx-auto h-[28rem] max-w-5xl rounded-full opacity-55 will-change-[transform,opacity]"
        style={{
          background:
            'radial-gradient(circle at 30% 40%, color-mix(in srgb, var(--accent-primary) 12%, transparent), transparent 68%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Pinned Left Column */}
          <div
            ref={pinnedLeftRef}
            className="space-y-6 pb-8 lg:col-span-5 will-change-[transform,opacity]"
          >
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              About
            </h2>

            {/* // BRAND-ANCHOR — do not duplicate */}
            <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Amrit is a full-stack web developer and creative technologist based in Odisha,
              India, focused on WebGL 3D graphics, voxel game engines, cloud systems with Firebase,
              and the Android ecosystem.
            </p>

            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              Currently architecting BlockCraft and LinkDrop.io, the work centers on pushing browser
              boundaries to rival native performance through clean React interfaces, off-thread
              compute, and accessible open-source software.
            </p>

            <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
              <div className="glass-island antigravity-float rounded-2xl p-4">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Current Focus
                </span>
                <span className="mt-1 block text-sm font-semibold text-[var(--text-primary)]">
                  BlockCraft &amp; LinkDrop.io
                </span>
              </div>
              <div className="glass-island antigravity-float rounded-2xl p-4">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Core Stack
                </span>
                <span className="mt-1 block text-sm font-semibold text-[var(--text-primary)]">
                  Three.js · React · Firebase · Node.js
                </span>
              </div>
            </div>
          </div>

          {/* Scrolling Right Column */}
          <div ref={rightColRef} className="space-y-8 lg:col-span-7">
            {/* Editorial Personal Signature Portrait */}
            <figure
              ref={(el) => {
                cardRefs.current[0] = el;
              }}
              className="group relative mx-auto max-w-[80%] sm:max-w-sm lg:mx-0 will-change-[transform,opacity]"
            >
              {/* Layered offset plate for physical photograph depth */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4"
              />
              <div className="glass-island antigravity-float relative overflow-hidden rounded-2xl p-3 pb-4">
                <div className="overflow-hidden rounded-xl bg-[var(--bg-elevated)]">
                  <Image
                    src="/profile.jpg"
                    alt="Amrit Prasad Panda"
                    width={815}
                    height={1024}
                    sizes="(max-width: 768px) 80vw, 384px"
                    className="h-auto w-full object-cover grayscale transition-[filter,transform] duration-500 ease-out group-hover:scale-[1.02] group-hover:grayscale-0"
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between px-1">
                  <span className="font-display text-lg font-medium italic tracking-wide text-[var(--text-primary)]">
                    Amrit Panda
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                    Odisha, IN
                  </span>
                </figcaption>
              </div>
            </figure>

            <div className="space-y-4">
              {CORE_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    ref={(el) => {
                      cardRefs.current[idx + 1] = el;
                    }}
                    className="glass-island antigravity-float flex items-start gap-4 rounded-2xl p-6 will-change-[transform,opacity]"
                  >
                    <span
                      className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--accent-primary)]"
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              ref={(el) => {
                cardRefs.current[4] = el;
              }}
              className="will-change-[transform,opacity]"
            >
              <AboutTerminal />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
