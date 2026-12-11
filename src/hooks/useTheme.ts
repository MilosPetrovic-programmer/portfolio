import { useState, useLayoutEffect, useCallback } from 'react';
import type { ThemeMode } from '@/types/system';

export interface UseThemeReturn {
  readonly theme: ThemeMode;
  readonly isDark: boolean;
  readonly setTheme: (theme: ThemeMode) => void;
  readonly toggleTheme: () => void;
}

export function useTheme(): UseThemeReturn {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof document === 'undefined') return 'dark';
    const bootstrappedTheme = document.documentElement.dataset.themeMode;
    return bootstrappedTheme === 'light' ||
      bootstrappedTheme === 'dark' ||
      bootstrappedTheme === 'system'
      ? bootstrappedTheme
      : 'dark';
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return theme === 'dark';
    const root = document.documentElement;
    return root.dataset.themeMode === theme
      ? root.classList.contains('dark')
      : theme === 'dark';
  });

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (root.dataset.themeMode === theme) return;

    const hasMatchMedia = typeof window !== 'undefined' && typeof window.matchMedia === 'function';
    const mediaQuery = hasMatchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    const resolveDark = (): boolean => {
      if (theme === 'system') {
        return mediaQuery ? mediaQuery.matches : true;
      }
      return theme === 'dark';
    };

    const appliedDark = resolveDark();
    setIsDark(appliedDark);
    root.dataset.themeMode = theme;
    root.style.colorScheme = appliedDark ? 'dark' : 'light';

    root.classList.toggle('dark', appliedDark);

    try {
      window.localStorage.setItem('theme-mode', theme);
    } catch {
      // Graceful fallback if localStorage is disabled or restricted
    }
  }, [theme]);

  const setTheme = useCallback((newTheme: ThemeMode): void => {
    setThemeState(newTheme);
  }, []);

  const toggleTheme = useCallback((): void => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return {
    theme,
    isDark,
    setTheme,
    toggleTheme,
  };
}
