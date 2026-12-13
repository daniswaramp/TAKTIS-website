import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { runWaveTransition } from './wave';

export type Theme = 'light' | 'dark';

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: (triggerEl?: HTMLElement | null) => void;
};

const STORAGE_KEY = 'taktis-theme';

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  toggleTheme: () => {},
});

function readInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  try {
    if (document.documentElement.classList.contains('dark')) return 'dark';
    return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  const cleanupRef = useRef<(() => void) | null>(null);

  const applyTheme = useCallback((next: Theme) => {
    setTheme(next);
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', next === 'dark');
    }
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore storage access errors */
    }
    if (typeof window !== 'undefined') {
      const w = window as Window & { __syncTopoTheme?: () => void };
      if (typeof w.__syncTopoTheme === 'function') {
        requestAnimationFrame(() => w.__syncTopoTheme?.());
      }
    }
  }, []);

  useEffect(() => {
    const initial = readInitialTheme();
    document.documentElement.classList.toggle('dark', initial === 'dark');
    setTheme(initial);
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, []);

  const toggleTheme = useCallback(
    async (triggerEl?: HTMLElement | null) => {
      const next: Theme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      await runWaveTransition(triggerEl, () => applyTheme(next), cleanupRef);
    },
    [applyTheme],
  );

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
