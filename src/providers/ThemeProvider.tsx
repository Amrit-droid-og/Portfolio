'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

export type ResolvedThemeId = 'editorial' | 'midnight' | 'nordic' | 'ember';
export type ThemeId = ResolvedThemeId | 'system';

export interface ThemeOption {
  id: ThemeId;
  label: string;
  description: string;
  swatches: {
    canvas: string;
    surface: string;
    text: string;
    accent: string;
  };
}

export const DEFAULT_THEME: ThemeId = 'editorial';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'editorial',
    label: 'Editorial',
    description: 'Warm off-white & indigo',
    swatches: { canvas: '#FAF8F5', surface: '#FFFFFF', text: '#1C1917', accent: '#4338CA' },
  },
  {
    id: 'midnight',
    label: 'Midnight',
    description: 'Refined deep navy & amber',
    swatches: { canvas: '#0B1120', surface: '#111827', text: '#F8FAFC', accent: '#F59E0B' },
  },
  {
    id: 'nordic',
    label: 'Nordic',
    description: 'Cool slate & steel blue',
    swatches: { canvas: '#F8FAFC', surface: '#FFFFFF', text: '#0F172A', accent: '#0369A1' },
  },
  {
    id: 'ember',
    label: 'Ember',
    description: 'Warm espresso & terracotta',
    swatches: { canvas: '#14110F', surface: '#1C1714', text: '#F5EFE6', accent: '#EA580C' },
  },
  {
    id: 'system',
    label: 'System',
    description: 'Follows OS preference',
    swatches: { canvas: '#FAF8F5', surface: '#0B1120', text: '#4338CA', accent: '#F59E0B' },
  },
];

const VALID_THEMES = new Set<ThemeId>(['editorial', 'midnight', 'nordic', 'ember', 'system']);

function isValidTheme(value: string | null): value is ThemeId {
  return value !== null && VALID_THEMES.has(value as ThemeId);
}

export function resolveTheme(theme: ThemeId, prefersDark: boolean): ResolvedThemeId {
  if (theme === 'system') {
    return prefersDark ? 'midnight' : 'editorial';
  }
  return theme;
}

function applyThemeToDom(resolved: ResolvedThemeId) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-theme', resolved);
  root.style.colorScheme = resolved === 'midnight' || resolved === 'ember' ? 'dark' : 'light';
}

function getStoredTheme(): ThemeId {
  if (typeof window === 'undefined') return DEFAULT_THEME;
  try {
    const raw = window.localStorage.getItem('theme');
    return isValidTheme(raw) ? raw : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

function getSystemPrefersDark(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function subscribeThemeStore(callback: () => void) {
  if (typeof window === 'undefined') return () => {};

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const onThemeEvent = () => callback();
  const onMediaChange = () => callback();

  window.addEventListener('portfolio-theme-change', onThemeEvent);
  window.addEventListener('storage', onThemeEvent);
  mediaQuery.addEventListener('change', onMediaChange);

  return () => {
    window.removeEventListener('portfolio-theme-change', onThemeEvent);
    window.removeEventListener('storage', onThemeEvent);
    mediaQuery.removeEventListener('change', onMediaChange);
  };
}

interface ThemeContextValue {
  theme: ThemeId;
  resolvedTheme: ResolvedThemeId;
  setTheme: (next: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore<ThemeId>(
    subscribeThemeStore,
    getStoredTheme,
    () => DEFAULT_THEME
  );

  const prefersDark = useSyncExternalStore<boolean>(
    subscribeThemeStore,
    getSystemPrefersDark,
    () => true
  );

  const resolvedTheme = resolveTheme(theme, prefersDark);

  useEffect(() => {
    applyThemeToDom(resolvedTheme);
  }, [resolvedTheme]);

  const setTheme = useCallback((next: ThemeId) => {
    try {
      window.localStorage.setItem('theme', next);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    const resolved = resolveTheme(next, getSystemPrefersDark());
    applyThemeToDom(resolved);
    window.dispatchEvent(new Event('portfolio-theme-change'));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
