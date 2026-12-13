import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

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

function getWaveOrigin(triggerEl?: HTMLElement | null) {
  if (triggerEl && triggerEl.isConnected) {
    const rect = triggerEl.getBoundingClientRect();
    if (rect.width > 0 || rect.height > 0) {
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }
  }
  if (typeof window === 'undefined') return { x: 0, y: 0 };
  return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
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
      cleanupRef.current?.();
      cleanupRef.current = null;

      const next: Theme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      const reduced =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const { x, y } = getWaveOrigin(triggerEl);
      if (typeof window !== 'undefined') {
        const w = window as Window & { __triggerTopoRipple?: (rx: number, ry: number) => void };
        w.__triggerTopoRipple?.(x, y);
      }

      if (reduced || typeof document === 'undefined' || typeof window === 'undefined') {
        applyTheme(next);
        return;
      }

      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );
      const clipFrames = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`,
      ];
      const timing = { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' };

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
          skipTransition?: () => void;
        };
      };

      if (typeof doc.startViewTransition === 'function') {
        let anim: Animation | null = null;
        let transition: { ready: Promise<void>; skipTransition?: () => void } | null = null;
        let settled = false;
        const cleanup = () => {
          if (settled) return;
          settled = true;
          anim?.cancel?.();
          transition?.skipTransition?.();
          if (cleanupRef.current === cleanup) cleanupRef.current = null;
        };
        cleanupRef.current = cleanup;

        try {
          transition = doc.startViewTransition(() => applyTheme(next));
          await transition.ready;
          if (typeof document.documentElement.animate === 'function') {
            anim = document.documentElement.animate(
              { clipPath: clipFrames },
              { ...timing, pseudoElement: '::view-transition-new(root)' } as KeyframeAnimationOptions,
            );
            await Promise.race([
              anim.finished,
              new Promise((resolve) => setTimeout(resolve, timing.duration + 120)),
            ]);
          }
        } catch {
          applyTheme(next);
        } finally {
          cleanup();
        }
        return;
      }

      applyTheme(next);
    },
    [applyTheme],
  );

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
