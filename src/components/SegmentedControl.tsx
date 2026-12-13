import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export type SegmentedOption<T extends string> = {
  id: T;
  label: string;
};

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className = '',
}: {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Map<T, HTMLButtonElement>>(new Map());
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

  const updateIndicator = () => {
    const activeEl = btnRefs.current.get(value);
    if (!activeEl) return;
    setIndicator({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
    });
  };

  useIsomorphicLayoutEffect(() => {
    updateIndicator();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, options.length]);

  useEffect(() => {
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <div ref={wrapRef} role="group" aria-label={ariaLabel} className={`segmented flex-wrap ${className}`}>
      <div
        className="segmented-indicator"
        aria-hidden="true"
        style={{
          width: indicator.width ? `${indicator.width}px` : undefined,
          transform: `translateX(${indicator.left}px)`,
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
            className={`btn-tactile min-h-[40px] rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
              active ? 'text-foreground' : 'text-muted hover-text'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
