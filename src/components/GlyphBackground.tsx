import { useEffect, useRef } from 'react';
import { assets } from '../lib/assets';
import { canTrackPointer, prefersReducedMotion } from '../lib/motion';

// Colour blooms and the glyph pattern drift on their own (CSS) and lean a little away from the
// mouse at different depths. Touch screens, weak devices and reduced motion skip the mouse part.
export function GlyphBackground() {
  const orbs = useRef<HTMLDivElement>(null);
  const glyph = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !canTrackPointer()) return;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      if (orbs.current) orbs.current.style.transform = `translate3d(${x * 56}px, ${y * 40}px, 0)`;
      if (glyph.current) glyph.current.style.transform = `translate3d(${x * -16}px, ${y * -12}px, 0)`;
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" data-testid="glyph-bg" className="bg-live pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div ref={orbs} className="absolute inset-0">
        <span className="bg-orb bg-orb-a" />
        <span className="bg-orb bg-orb-b" />
        <span className="bg-orb bg-orb-c" />
      </div>
      <div ref={glyph} className="absolute inset-0">
        <span className="bg-glyph bg-cover bg-center" style={{ backgroundImage: `url(${assets.glyph})` }} />
      </div>
    </div>
  );
}
