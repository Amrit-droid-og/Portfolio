import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';

import ClientDecor from './ClientDecor';
import MotionProvider from './MotionProvider';
import Navbar from './Navbar';
import MobileBottomNav from './MobileBottomNav';
import Hero from '../sections/Hero';
import Now from '../sections/Now';

import { CursorProvider } from '../context/CursorContext';

function SectionSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="min-h-[36rem] border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-10 h-4 w-32 rounded bg-[var(--bg-elevated)]" />
        <div className="mb-12 h-8 w-64 rounded bg-[var(--bg-elevated)]" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-40 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function loadSection(loader: () => Promise<{ default: ComponentType }>) {
  return dynamic(loader, {
    ssr: true,
    loading: () => <SectionSkeleton />,
  });
}

const About = loadSection(() => import('../sections/About'));
const Arsenal = loadSection(() => import('../sections/Arsenal'));
const Projects = loadSection(() => import('../sections/Projects'));
const LatestFromGithub = loadSection(() => import('../sections/LatestFromGithub'));
const Contact = loadSection(() => import('../sections/Contact'));

export default function PortfolioShell() {
  return (
    <MotionProvider>
      <CursorProvider>
        <div className="min-h-screen bg-[var(--bg-canvas)] font-body text-[var(--text-primary)] selection:bg-[var(--accent-primary)]/20 selection:text-[var(--text-primary)]">
          <ClientDecor />

          <Navbar />

          <main id="main-content" className="relative z-10">
            <Hero />
            <Now />
            <About />
            <Arsenal />
            <Projects />
            <LatestFromGithub />
          </main>

          <Contact />
          <MobileBottomNav />
        </div>
      </CursorProvider>
    </MotionProvider>
  );
}
