import { useEffect, useState } from 'react';
import { useContent } from '../i18n';
import { ArrowUpIcon } from './Icons';

export function BackToTop() {
  const c = useContent();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })}
      aria-label={c.ui.backToTop}
      className="btn-tactile fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surfaceRaised text-foreground shadow-elevated hover-surface"
    >
      <ArrowUpIcon className="h-[18px] w-[18px]" />
    </button>
  );
}
