import { useRef } from 'react';
import { useScrollProgress } from '../lib/useScrollProgress';

export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useScrollProgress((p) => {
    if (bar.current) bar.current.style.transform = `scaleX(${p})`;
  });

  return (
    <div
      ref={bar}
      aria-hidden="true"
      data-testid="scroll-progress"
      style={{ transform: 'scaleX(0)' }}
      className="pointer-events-none fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-accentBright"
    />
  );
}
