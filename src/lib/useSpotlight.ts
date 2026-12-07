import { useEffect } from 'react';
import { canTrackPointer } from './motion';

// One listener for the whole page: a card with the `spot` class gets its glow position
// from the mouse. Touch screens and weak devices skip it.
export function useSpotlight() {
  useEffect(() => {
    if (!canTrackPointer()) return;
    const move = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>('.spot');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => document.removeEventListener('pointermove', move);
  }, []);
}
