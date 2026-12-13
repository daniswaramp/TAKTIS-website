import type { MutableRefObject } from 'react';

export function getWaveOrigin(triggerEl?: HTMLElement | null) {
  if (triggerEl && triggerEl.isConnected) {
    const rect = triggerEl.getBoundingClientRect();
    if (rect.width > 0 || rect.height > 0) {
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }
  }
  if (typeof window === 'undefined') return { x: 0, y: 0 };
  return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
}

/** Runs a water-drop radial clip-path View Transition around the trigger element. */
export async function runWaveTransition(
  triggerEl: HTMLElement | null | undefined,
  applyUpdate: () => void,
  cleanupRef: MutableRefObject<(() => void) | null>,
): Promise<void> {
  cleanupRef.current?.();
  cleanupRef.current = null;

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
    applyUpdate();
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
    const w = window as Window & { __pauseTopo?: (ms: number) => void };
    w.__pauseTopo?.(timing.duration + 120);
    let anim: Animation | null = null;
    let transition: { ready: Promise<void>; skipTransition?: () => void } | null = null;
    let settled = false;
    const cleanup = () => {
      if (settled) return;
      settled = true;
      anim?.cancel?.();
      transition?.skipTransition?.();
      if (document.documentElement.dataset.vt === 'wave') {
        delete document.documentElement.dataset.vt;
      }
      if (cleanupRef.current === cleanup) cleanupRef.current = null;
    };
    cleanupRef.current = cleanup;

    try {
      document.documentElement.dataset.vt = 'wave';
      transition = doc.startViewTransition(() => applyUpdate());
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
      applyUpdate();
    } finally {
      cleanup();
    }
    return;
  }

  applyUpdate();
}
