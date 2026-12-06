import { useRef } from 'react';
import { useScrollProgress } from '../lib/useScrollProgress';

// Thin reading-progress line on the bottom edge of the header.
export function ScrollProgress() {
  const bar = useRef<HTMLSpanElement>(null);
  useScrollProgress((p) => {
    if (bar.current) bar.current.style.transform = `scaleX(${p})`;
  });
  return (
    <span
      ref={bar}
      aria-hidden="true"
      data-testid="scroll-progress"
      style={{ transform: 'scaleX(0)' }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-bright-teal"
    />
  );
}
