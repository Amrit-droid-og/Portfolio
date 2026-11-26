import { FiCpu, FiLayers, FiZap } from '@/components/icons';
import AboutTerminal from '../components/AboutTerminal';
import RevealText from '../components/RevealText';
import SectionHeaderReveal from '../components/SectionHeaderReveal';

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
  return (
    <section
      id="about"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHeaderReveal label="01 / Profile" title="About" />

        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            {/* // BRAND-ANCHOR — do not duplicate */}
            <RevealText
              as="p"
              className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
              delay={0.05}
            >
              Amrit is a full-stack web developer and creative technologist based in Chandigarh, India, focused on WebGL 3D graphics, voxel game engines, cloud systems with Firebase, and the Android ecosystem.
            </RevealText>

            <RevealText
              as="p"
              className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
              delay={0.12}
            >
              Currently architecting BlockCraft and LinkDrop.io, the work centers on pushing browser boundaries to rival native performance through clean React interfaces, off-thread compute, and accessible open-source software.
            </RevealText>

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <span className="block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Current Focus
                </span>
                <span className="mt-1 block text-sm font-semibold text-[var(--text-primary)]">
                  BlockCraft &amp; LinkDrop.io
                </span>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <span className="block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Core Stack
                </span>
                <span className="mt-1 block text-sm font-semibold text-[var(--text-primary)]">
                  Three.js · React · Firebase · Node.js
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-sm sm:p-8">
              <h3 className="mb-6 font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">
                Core Pillars
              </h3>
              <ul className="space-y-5">
                {CORE_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <li
                      key={pillar.title}
                      className="flex items-start gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4"
                    >
                      <span
                        className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--accent-primary)]"
                        aria-hidden="true"
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                          {pillar.title}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {pillar.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <AboutTerminal />
      </div>
    </section>
  );
}
