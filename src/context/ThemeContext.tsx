/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react';

export type Theme = 'dark' | 'light';

export interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const THEME_STORAGE_KEY = 'jai-hind-theme';
const DEFAULT_THEME: Theme = 'dark';

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function triggerThemeTransition() {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.add('theme-transitioning');
  const win = window as unknown as { _themeTransitionTimer?: number };
  if (win._themeTransitionTimer) {
    window.clearTimeout(win._themeTransitionTimer);
  }
  win._themeTransitionTimer = window.setTimeout(() => {
    document.documentElement.classList.remove('theme-transitioning');
  }, 320);
}

function getSavedTheme(): Theme {
  if (typeof window === 'undefined') return DEFAULT_THEME;
  try {
    // 1. Explicitly saved user preference takes absolute priority
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }

    // 2. Dev-only preview override strictly when no saved preference exists
    if (import.meta.env.DEV) {
      const params = new URLSearchParams(window.location.search);
      const urlTheme = params.get('theme');
      if (urlTheme === 'dark' || urlTheme === 'light') {
        return urlTheme;
      }
    }
  } catch {
    // Storage access may be denied in strict/incognito mode
  }
  // 3. First-visit default: Obsidian & Champagne Glass (Dark)
  return DEFAULT_THEME;
}

export interface ThemeProviderProps {
  children: React.ReactNode;
  initialTheme?: Theme;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialTheme,
}) => {
  const [theme, setThemeState] = useState<Theme>(() => initialTheme || getSavedTheme());

  const setTheme = useCallback((newTheme: Theme) => {
    triggerThemeTransition();
    setThemeState(newTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    } catch {
      // Ignore write errors if storage is unavailable
    }
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', newTheme);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    triggerThemeTransition();
    setThemeState((prev) => {
      const nextTheme = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch {
        // Ignore write errors
      }
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', nextTheme);
      }
      return nextTheme;
    });
  }, []);

  useEffect(() => {
    // Synchronize DOM on initial mount
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme,
    }),
    [theme, setTheme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
