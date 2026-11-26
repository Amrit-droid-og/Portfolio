'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  FiArrowLeft,
  FiCheck,
  FiCompass,
  FiCopy,
  FiExternalLink,
  FiFilter,
  FiGithub,
  FiSearch,
  FiSliders,
  FiX,
} from '@/components/icons';
import { THEME_OPTIONS, useTheme, type ThemeId } from '@/providers/ThemeProvider';

interface PaletteAction {
  id: string;
  label: string;
  hint: string;
  keywords: string;
  icon: 'theme' | 'resume' | 'email' | 'nav' | 'filter' | 'github';
  href?: string;
}

interface CommandPaletteProps {
  techFilters?: string[];
}

const EMAIL_ADDRESS = 'amritprasadpanda@gmail.com';
const GITHUB_URL = 'https://github.com/Amrit-droid-og';

const SECTION_LINKS: Array<{ id: string; label: string; href: string; keywords: string }> = [
  { id: 'jump-hero', label: 'Jump to Hero', href: '#hero', keywords: 'top home hero' },
  { id: 'jump-about', label: 'Jump to About', href: '#about', keywords: 'about bio pillars' },
  { id: 'jump-projects', label: 'Jump to Work', href: '#projects', keywords: 'work projects portfolio' },
  { id: 'jump-arsenal', label: 'Jump to Skills', href: '#arsenal', keywords: 'skills arsenal tech stack' },
  { id: 'jump-github', label: 'Jump to GitHub', href: '#github', keywords: 'github open source repos activity' },
  { id: 'jump-contact', label: 'Jump to Contact', href: '#contact', keywords: 'contact message email' },
];

export default function CommandPalette({ techFilters = [] }: CommandPaletteProps) {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'root' | 'theme' | 'tech'>('root');
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');

  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const listboxId = useId();

  const closePalette = useCallback(() => {
    setOpen(false);
    setMode('root');
    setQuery('');
    setActiveIndex(0);
    requestAnimationFrame(() => {
      previousFocusRef.current?.focus();
    });
  }, []);

  const openPalette = useCallback(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setMode('root');
    setQuery('');
    setActiveIndex(0);
    setStatusMessage('');
    setOpen(true);
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) {
          closePalette();
        } else {
          openPalette();
        }
      }
    };

    const handleCustomOpen = () => {
      openPalette();
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    window.addEventListener('open-command-palette', handleCustomOpen);
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown);
      window.removeEventListener('open-command-palette', handleCustomOpen);
    };
  }, [open, openPalette, closePalette]);

  const rootActions: PaletteAction[] = useMemo(
    () => [
      {
        id: 'change-theme',
        label: 'Change theme',
        hint: `Current: ${THEME_OPTIONS.find((t) => t.id === theme)?.label ?? theme}`,
        keywords: 'theme appearance dark light editorial midnight nordic ember system color',
        icon: 'theme',
      },
      {
        id: 'filter-tech',
        label: 'Filter projects by tech',
        hint: `${techFilters.length} technologies`,
        keywords: 'filter tech stack projects react threejs python firebase electron',
        icon: 'filter',
      },
      {
        id: 'open-github',
        label: 'Open Latest on GitHub',
        hint: 'github.com/Amrit-droid-og',
        keywords: 'github profile repos open source latest',
        icon: 'github',
      },
      {
        id: 'open-resume',
        label: 'Open Resume',
        hint: 'Opens /resume in new tab',
        keywords: 'resume cv pdf work experience',
        icon: 'resume',
      },
      {
        id: 'copy-email',
        label: 'Copy Email',
        hint: EMAIL_ADDRESS,
        keywords: 'email contact mail address copy',
        icon: 'email',
      },
      ...SECTION_LINKS.map((sec) => ({
        id: sec.id,
        label: sec.label,
        hint: sec.href,
        keywords: sec.keywords,
        icon: 'nav' as const,
        href: sec.href,
      })),
    ],
    [theme, techFilters.length]
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (mode === 'theme') {
      return THEME_OPTIONS.filter(
        (opt) =>
          !q ||
          opt.label.toLowerCase().includes(q) ||
          opt.description.toLowerCase().includes(q) ||
          opt.id.toLowerCase().includes(q)
      ).map((opt) => ({
        kind: 'theme' as const,
        id: `theme-${opt.id}`,
        themeOption: opt,
      }));
    }

    if (mode === 'tech') {
      const options = ['All projects', ...techFilters];
      return options
        .filter((tech) => !q || tech.toLowerCase().includes(q))
        .map((tech) => ({
          kind: 'tech' as const,
          id: `tech-${tech}`,
          tech,
        }));
    }

    return rootActions
      .filter(
        (action) =>
          !q ||
          action.label.toLowerCase().includes(q) ||
          action.hint.toLowerCase().includes(q) ||
          action.keywords.toLowerCase().includes(q)
      )
      .map((action) => ({
        kind: 'action' as const,
        id: action.id,
        action,
      }));
  }, [mode, query, rootActions, techFilters]);

  const safeActiveIndex =
    filteredItems.length === 0 ? -1 : Math.min(activeIndex, filteredItems.length - 1);

  const executeItem = async (idx: number) => {
    const item = filteredItems[idx];
    if (!item) return;

    if (item.kind === 'theme') {
      const nextId: ThemeId = item.themeOption.id;
      setTheme(nextId);
      setStatusMessage(`Theme set to ${item.themeOption.label}`);
      closePalette();
      return;
    }

    if (item.kind === 'tech') {
      const selected = item.tech === 'All projects' ? null : item.tech;
      window.dispatchEvent(new CustomEvent('portfolio-filter-tech', { detail: selected }));
      const projectsEl = document.getElementById('projects');
      projectsEl?.scrollIntoView({ behavior: 'smooth' });
      closePalette();
      return;
    }

    const { action } = item;
    if (action.id === 'change-theme') {
      setMode('theme');
      setQuery('');
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (action.id === 'filter-tech') {
      setMode('tech');
      setQuery('');
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (action.id === 'open-github') {
      window.open(GITHUB_URL, '_blank', 'noopener,noreferrer');
      closePalette();
    } else if (action.id === 'open-resume') {
      window.open('/resume', '_blank', 'noopener,noreferrer');
      closePalette();
    } else if (action.id === 'copy-email') {
      try {
        await navigator.clipboard.writeText(EMAIL_ADDRESS);
        setStatusMessage('Email copied to clipboard');
      } catch {
        setStatusMessage(EMAIL_ADDRESS);
      }
      setTimeout(() => {
        closePalette();
      }, 600);
    } else if (action.href) {
      const targetId = action.href.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        router.push(`/${action.href}`);
      }
      closePalette();
    }
  };

  const handleDialogKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      if (mode !== 'root') {
        setMode('root');
        setQuery('');
        setActiveIndex(0);
        requestAnimationFrame(() => inputRef.current?.focus());
      } else {
        closePalette();
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filteredItems.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filteredItems.length);
      }
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filteredItems.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
      return;
    }

    if (e.key === 'Enter' && safeActiveIndex >= 0) {
      if (document.activeElement === inputRef.current) {
        e.preventDefault();
        void executeItem(safeActiveIndex);
      }
      return;
    }

    if (e.key === 'Tab' && dialogRef.current) {
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  if (!open) return null;

  const activeDescendantId =
    safeActiveIndex >= 0 ? `${listboxId}-opt-${filteredItems[safeActiveIndex].id}` : undefined;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-start justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-6 sm:pt-[14vh]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closePalette();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={handleDialogKeyDown}
        className="w-full max-w-lg rounded-t-2xl sm:rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl overflow-hidden"
      >
        <h2 id={titleId} className="sr-only">
          Command Palette
        </h2>

        {/* Search Input Row */}
        <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] px-4 py-3">
          {mode !== 'root' ? (
            <button
              type="button"
              onClick={() => {
                setMode('root');
                setQuery('');
                setActiveIndex(0);
                requestAnimationFrame(() => inputRef.current?.focus());
              }}
              aria-label="Back to all commands"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <FiSearch className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
          )}

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={
              mode === 'theme'
                ? 'Select a theme...'
                : mode === 'tech'
                  ? 'Filter projects by tech...'
                  : 'Type a command or search...'
            }
            role="combobox"
            aria-expanded={true}
            aria-controls={listboxId}
            aria-activedescendant={activeDescendantId}
            aria-autocomplete="list"
            className="w-full bg-transparent text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />

          <button
            type="button"
            onClick={closePalette}
            aria-label="Close command palette"
            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md border border-[var(--border-subtle)] px-2 text-xs font-mono text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <span className="hidden sm:inline">ESC</span>
            <FiX className="h-4 w-4 sm:hidden" aria-hidden="true" />
          </button>
        </div>

        {/* Results Region */}
        <div
          id={listboxId}
          role="listbox"
          aria-label="Commands"
          className="max-h-80 overflow-y-auto p-2"
        >
          {filteredItems.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-[var(--text-muted)]">
              No matching commands found.
            </p>
          ) : (
            filteredItems.map((item, idx) => {
              const isActive = idx === safeActiveIndex;

              if (item.kind === 'theme') {
                const opt = item.themeOption;
                const isSelected = theme === opt.id;
                return (
                  <button
                    key={item.id}
                    id={`${listboxId}-opt-${item.id}`}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => void executeItem(idx)}
                    className={`flex w-full min-h-[44px] items-center justify-between rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]/60'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className="flex h-6 w-6 items-center justify-center rounded-md border border-[var(--border-strong)]"
                        style={{ backgroundColor: opt.swatches.canvas }}
                        aria-hidden="true"
                      >
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: opt.swatches.accent }}
                        />
                      </span>
                      <span>
                        <span className="block text-sm font-medium text-[var(--text-primary)]">
                          {opt.label}
                        </span>
                        <span className="block text-xs text-[var(--text-muted)]">
                          {opt.description}
                        </span>
                      </span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="flex items-center gap-1" aria-hidden="true">
                        <span
                          className="h-3 w-3 rounded-full border border-[var(--border-subtle)]"
                          style={{ backgroundColor: opt.swatches.canvas }}
                        />
                        <span
                          className="h-3 w-3 rounded-full border border-[var(--border-subtle)]"
                          style={{ backgroundColor: opt.swatches.surface }}
                        />
                        <span
                          className="h-3 w-3 rounded-full border border-[var(--border-subtle)]"
                          style={{ backgroundColor: opt.swatches.text }}
                        />
                        <span
                          className="h-3 w-3 rounded-full border border-[var(--border-subtle)]"
                          style={{ backgroundColor: opt.swatches.accent }}
                        />
                      </span>
                      {isSelected && (
                        <FiCheck
                          className="ml-1 h-4 w-4 text-[var(--accent-primary)]"
                          aria-label="Active theme"
                        />
                      )}
                    </span>
                  </button>
                );
              }

              if (item.kind === 'tech') {
                return (
                  <button
                    key={item.id}
                    id={`${listboxId}-opt-${item.id}`}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => void executeItem(idx)}
                    className={`flex w-full min-h-[44px] items-center justify-between rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]/60'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <FiFilter className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {item.tech}
                      </span>
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">#projects</span>
                  </button>
                );
              }

              const { action } = item;
              return (
                <button
                  key={item.id}
                  id={`${listboxId}-opt-${item.id}`}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => void executeItem(idx)}
                  className={`flex w-full min-h-[44px] items-center justify-between rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]/60'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {action.icon === 'theme' && (
                      <FiSliders className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    )}
                    {action.icon === 'filter' && (
                      <FiFilter className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    )}
                    {action.icon === 'github' && (
                      <FiGithub className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    )}
                    {action.icon === 'resume' && (
                      <FiExternalLink className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    )}
                    {action.icon === 'email' && (
                      <FiCopy className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    )}
                    {action.icon === 'nav' && (
                      <FiCompass className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    )}
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      {action.label}
                    </span>
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">{action.hint}</span>
                </button>
              );
            })
          )}
        </div>

        {/* Live Status Footer */}
        <div
          aria-live="polite"
          className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 px-4 py-2 text-xs text-[var(--text-muted)]"
        >
          <span>{statusMessage || 'Use ↑↓ to navigate, Enter to select'}</span>
          <span className="font-mono">{filteredItems.length} items</span>
        </div>
      </div>
    </div>
  );
}
