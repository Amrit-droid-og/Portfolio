'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { NAV_ITEMS } from '../utils/constants';
import { FiMenu, FiSearch, FiX } from '@/components/icons';
import Magnetic from './Magnetic';
import ThemeSwitcher from './ThemeSwitcher';
import { useCursor } from '../context/CursorContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { enterHover, leaveHover } = useCursor();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-[var(--bg-canvas)]/80 backdrop-blur-md border-b border-[var(--border-subtle)]'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12">
        {/* Logo */}
        <Magnetic strength={0.15}>
          <a
            href="#hero"
            onMouseEnter={() => enterHover()}
            onMouseLeave={leaveHover}
            className="group flex items-center gap-1.5 font-display text-xl font-bold tracking-tighter text-[var(--text-primary)] p-2"
          >
            <span>Amrit</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] transition-transform duration-300 group-hover:scale-150 group-hover:bg-[var(--accent-secondary)]"></span>
          </a>
        </Magnetic>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-4 md:flex">
          {NAV_ITEMS.map((item) => (
            <Magnetic key={item.label} strength={0.2}>
              <a
                href={item.href}
                onMouseEnter={() => enterHover()}
                onMouseLeave={leaveHover}
                className="relative p-2 font-mono text-xs text-[var(--text-secondary)] uppercase tracking-wider transition-colors hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            </Magnetic>
          ))}

          <Magnetic strength={0.25}>
            <Link
              href="/resume"
              onMouseEnter={() => enterHover()}
              onMouseLeave={leaveHover}
              className="ml-1 inline-flex min-h-[44px] items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] transition-all duration-300 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
            >
              Resume
            </Link>
          </Magnetic>

          <button
            type="button"
            onClick={openCommandPalette}
            onMouseEnter={() => enterHover()}
            onMouseLeave={leaveHover}
            aria-label="Open command palette"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <FiSearch className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Search</span>
            <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)]">
              ⌘K
            </kbd>
          </button>

          <ThemeSwitcher />
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <FiSearch size={18} aria-hidden="true" />
          </button>

          <ThemeSwitcher />

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            onMouseEnter={() => enterHover()}
            onMouseLeave={leaveHover}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`absolute inset-x-0 top-full bg-[var(--bg-canvas)]/95 border-b border-[var(--border-subtle)] px-6 py-8 backdrop-blur-lg transition-all duration-300 md:hidden ${
          mobileMenuOpen
            ? 'opacity-100 translate-y-0 visible'
            : 'opacity-0 -translate-y-4 invisible pointer-events-none'
        }`}
      >
        <nav className="flex flex-col gap-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              onMouseEnter={() => enterHover()}
              onMouseLeave={leaveHover}
              className="font-mono text-sm text-[var(--text-secondary)] uppercase tracking-widest hover:text-[var(--accent-primary)] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/resume"
            onClick={() => setMobileMenuOpen(false)}
            onMouseEnter={() => enterHover()}
            onMouseLeave={leaveHover}
            className="mt-2 text-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] py-3 font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]"
          >
            Resume
          </Link>
        </nav>
      </div>
    </header>
  );
}
