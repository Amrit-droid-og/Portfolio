'use client';

import { FiCompass, FiLayers, FiMenu, FiUser } from '@/components/icons';

export default function MobileBottomNav() {
  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  return (
    <nav
      aria-label="Mobile thumb navigation"
      className="fixed bottom-4 left-4 right-4 z-50 md:hidden"
    >
      <div className="glass-nav antigravity-float mx-auto flex max-w-md items-center justify-around rounded-full px-2 py-1.5">
        <a
          href="#hero"
          className="inline-flex min-h-[44px] min-w-[60px] flex-col items-center justify-center gap-0.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] transition-transform active:scale-95 hover:text-[var(--text-primary)]"
        >
          <FiCompass className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
          <span>Home</span>
        </a>

        <a
          href="#projects"
          className="inline-flex min-h-[44px] min-w-[60px] flex-col items-center justify-center gap-0.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] transition-transform active:scale-95 hover:text-[var(--text-primary)]"
        >
          <FiLayers className="h-4 w-4" aria-hidden="true" />
          <span>Work</span>
        </a>

        <a
          href="#about"
          className="inline-flex min-h-[44px] min-w-[60px] flex-col items-center justify-center gap-0.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] transition-transform active:scale-95 hover:text-[var(--text-primary)]"
        >
          <FiUser className="h-4 w-4" aria-hidden="true" />
          <span>About</span>
        </a>

        <button
          type="button"
          onClick={openCommandPalette}
          aria-label="Open command menu"
          className="inline-flex min-h-[44px] min-w-[60px] flex-col items-center justify-center gap-0.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-primary)] transition-transform active:scale-95 cursor-pointer"
        >
          <FiMenu className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
          <span>Menu</span>
        </button>
      </div>
    </nav>
  );
}
