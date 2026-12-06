import { useEffect, useRef, type RefObject } from 'react';

/**
 * Calls `apply(0..1)` as the page scrolls, at most once per frame. With a target element the
 * value runs from the element's top reaching 85% of the viewport to its bottom reaching 70%;
 * without one it is the whole page's scroll progress.
 */
export function useScrollProgress(apply: (progress: number) => void, target?: RefObject<HTMLElement | null>) {
  const latest = useRef(apply);
  latest.current = apply;
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const vh = window.innerHeight;
      let p: number;
      if (target?.current) {
        const r = target.current.getBoundingClientRect();
        p = (vh * 0.85 - r.top) / (r.height + vh * 0.15);
      } else {
        const max = document.documentElement.scrollHeight - vh;
        p = max > 0 ? window.scrollY / max : 0;
      }
      latest.current(Math.min(1, Math.max(0, p)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    read();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [target]);
}
