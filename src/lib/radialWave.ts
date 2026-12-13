export type WaveOrigin = { x: number; y: number };

export function getWaveOrigin(target?: HTMLElement | null): WaveOrigin {
  if (typeof window === 'undefined') return { x: 0, y: 0 };
  if (target) {
    const rect = target.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }
  return {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  };
}

export function runRadialWaveTransition(
  applyUpdate: () => void,
  origin?: WaveOrigin,
  duration = 520
): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    applyUpdate();
    return;
  }

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? window.innerHeight / 2;
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void> };
  };

  if (!prefersReduced && typeof doc.startViewTransition === 'function') {
    const transition = doc.startViewTransition(() => {
      applyUpdate();
    });
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {});
    return;
  }

  applyUpdate();
}
