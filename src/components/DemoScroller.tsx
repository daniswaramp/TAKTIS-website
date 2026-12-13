import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

type More = 'none' | 'start' | 'end' | 'both';

/**
 * Keeps a demo dashboard at a fixed minimum width so nothing gets squeezed or cut.
 * On screens narrower than that, the dashboard scrolls sideways inside its own box
 * (the page itself never does), with an edge fade and a swipe hint while there is more to see.
 */
export function DemoScroller({ minWidth, hint, children }: { minWidth: number; hint: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState<More>('none');

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    let next: More = 'none';
    if (max > 1) {
      const left = el.scrollLeft > 1;
      const right = el.scrollLeft < max - 1;
      next = left && right ? 'both' : left ? 'start' : right ? 'end' : 'none';
    }
    setMore((prev) => (prev === next ? prev : next));
  }, []);

  useEffect(() => {
    const el = ref.current;
    update();
    const ro = typeof ResizeObserver !== 'undefined' && el ? new ResizeObserver(update) : null;
    if (ro && el) ro.observe(el);
    window.addEventListener('resize', update, { passive: true });
    el?.addEventListener('scroll', update, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', update);
      el?.removeEventListener('scroll', update);
    };
  }, [update]);

  return (
    <div className="min-w-0">
      <div
        ref={ref}
        data-testid="demo-scroller"
        data-more={more}
        className="demo-scroller -mx-1 overflow-x-auto overscroll-x-contain px-1 pb-1"
        tabIndex={more === 'none' ? undefined : 0}
      >
        <div style={{ minWidth: `${minWidth}px` }}>{children}</div>
      </div>
      {more !== 'none' && (
        <p className="mt-2 flex items-center justify-end gap-1.5 px-1 text-[11px] text-muted" aria-hidden="true">
          {hint}
          <span className="demo-scroller-arrow">→</span>
        </p>
      )}
    </div>
  );
}
