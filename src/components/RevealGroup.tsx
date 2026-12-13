import { useEffect, useRef, useState, type ReactNode } from 'react';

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

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal-group ${visible ? 'is-visible' : ''} ${className}`.trim()}>
      {children}
    </div>
  );
}
