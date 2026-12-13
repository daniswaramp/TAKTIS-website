import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function RevealGroup({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Start visible on server / pre-rendered HTML and JS-disabled environments; on client intersection
  // triggers subtle staggered entry when IntersectionObserver is present.
  const [visible, setVisible] = useState(typeof window === 'undefined' || typeof IntersectionObserver === 'undefined');

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px -4% 0px' },
    );
    io.observe(el);
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      setVisible(true);
    }
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal-group ${visible ? 'is-visible' : ''} ${className}`.trim()}>
      {children}
    </div>
  );
}
