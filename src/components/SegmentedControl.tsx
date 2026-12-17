import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export type SegmentedOption<T extends string> = {
  id: T;
  label: string;
  /** Optional second, smaller line under the label. */
  hint?: string;
};

type IndicatorRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className = '',
  buttonClassName = 'min-h-[40px] rounded-lg px-4 py-1.5 text-sm',
  phoneColumns,
}: {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
  className?: string;
  buttonClassName?: string;
  /** Below 640px, lay the options out as an even full-width grid with this many columns. */
  phoneColumns?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Map<T, HTMLButtonElement>>(new Map());
  const [indicator, setIndicator] = useState<IndicatorRect>({ x: 0, y: 0, width: 0, height: 0 });
  const [ready, setReady] = useState(false);

  const labelSignature = options.map((o) => `${o.id}:${o.label}`).join('|');

  const updateIndicator = useCallback(() => {
    const activeEl = btnRefs.current.get(value);
    if (!activeEl) return;
    setIndicator((prev) => {
      const next = {
        x: activeEl.offsetLeft,
        y: activeEl.offsetTop,
        width: activeEl.offsetWidth,
        height: activeEl.offsetHeight,
      };
      return prev.x === next.x && prev.y === next.y && prev.width === next.width && prev.height === next.height
        ? prev
        : next;
    });
  }, [value]);

  useIsomorphicLayoutEffect(() => {
    updateIndicator();
  }, [updateIndicator, labelSignature]);

  useEffect(() => {
    if (!ready && indicator.width > 0) {
      const raf = requestAnimationFrame(() => setReady(true));
      return () => cancelAnimationFrame(raf);
    }
  }, [ready, indicator.width]);

  useEffect(() => {
    const el = wrapRef.current;
    const ro = typeof ResizeObserver !== 'undefined' && el ? new ResizeObserver(updateIndicator) : null;
    if (ro && el) ro.observe(el);
    window.addEventListener('resize', updateIndicator, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateIndicator);
    };
  }, [updateIndicator]);

  return (
    <div
      ref={wrapRef}
      role="group"
      aria-label={ariaLabel}
      className={`segmented flex-wrap ${phoneColumns ? 'segmented-grid' : ''} ${className}`}
      style={phoneColumns ? ({ '--seg-cols': phoneColumns } as CSSProperties) : undefined}
    >
      <div
        className={`segmented-indicator ${ready ? '' : 'is-instant'}`}
        aria-hidden="true"
        style={{
          opacity: indicator.width > 0 ? 1 : 0,
          width: indicator.width ? `${indicator.width}px` : undefined,
          height: indicator.height ? `${indicator.height}px` : undefined,
          transform: `translate3d(${indicator.x}px, ${indicator.y}px, 0)`,
        }}
      />
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            ref={(el) => {
              if (el) btnRefs.current.set(opt.id, el);
              else btnRefs.current.delete(opt.id);
            }}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.id)}
            className={`btn-tactile font-medium transition-colors ${buttonClassName} ${
              active ? 'text-foreground' : 'text-muted hover-text'
            }`}
          >
            {opt.hint ? (
              <span className="flex flex-col items-center gap-0.5 leading-tight">
                <span className="font-semibold">{opt.label}</span>
                <span className={`text-xs tabular-nums ${active ? 'text-accentHover' : 'text-muted'}`}>{opt.hint}</span>
              </span>
            ) : (
              opt.label
            )}
          </button>
        );
      })}
    </div>
  );
}
