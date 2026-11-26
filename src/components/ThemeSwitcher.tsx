'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { FiCheck, FiMonitor, FiMoon, FiSun } from '@/components/icons';
import { THEME_OPTIONS, useTheme, type ThemeId } from '@/providers/ThemeProvider';

export default function ThemeSwitcher() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const activeOption = THEME_OPTIONS.find((opt) => opt.id === theme) ?? THEME_OPTIONS[1];
  const isDarkResolved = resolvedTheme === 'midnight' || resolvedTheme === 'ember';

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      if (!open) {
        e.preventDefault();
        setOpen(true);
        requestAnimationFrame(() => {
          const activeIdx = THEME_OPTIONS.findIndex((t) => t.id === theme);
          itemRefs.current[activeIdx >= 0 ? activeIdx : 0]?.focus();
        });
      }
    }
  };

  const handleMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = itemRefs.current.findIndex((el) => el === document.activeElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (currentIndex + 1) % THEME_OPTIONS.length;
      itemRefs.current[next]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (currentIndex - 1 + THEME_OPTIONS.length) % THEME_OPTIONS.length;
      itemRefs.current[prev]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      itemRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      itemRefs.current[THEME_OPTIONS.length - 1]?.focus();
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  const selectTheme = (id: ThemeId) => {
    setTheme(id);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`Change theme (current: ${activeOption.label})`}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
      >
        <span
          className="h-2.5 w-2.5 rounded-full border border-[var(--border-strong)]"
          style={{ backgroundColor: activeOption.swatches.accent }}
          aria-hidden="true"
        />
        {theme === 'system' ? (
          <FiMonitor className="h-3.5 w-3.5" aria-hidden="true" />
        ) : isDarkResolved ? (
          <FiMoon className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <FiSun className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">{activeOption.label}</span>
      </button>

      {open && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label="Theme selection"
          onKeyDown={handleMenuKeyDown}
          className="absolute right-0 mt-2 w-60 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-1.5 shadow-xl z-50"
        >
          {THEME_OPTIONS.map((option, idx) => {
            const isSelected = theme === option.id;
            return (
              <button
                key={option.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                onClick={() => selectTheme(option.id)}
                className={`flex w-full min-h-[44px] items-center justify-between rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]/60 hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[var(--border-strong)]"
                    style={{ backgroundColor: option.swatches.canvas }}
                    aria-hidden="true"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: option.swatches.accent }}
                    />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs font-semibold leading-tight">{option.label}</span>
                    <span className="text-[11px] text-[var(--text-muted)] leading-tight">
                      {option.description}
                    </span>
                  </span>
                </span>
                {isSelected && (
                  <FiCheck className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
