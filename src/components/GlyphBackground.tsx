import { assets } from '../lib/assets';

export function GlyphBackground() {
  return (
    <div
      aria-hidden="true"
      data-testid="glyph-bg"
      className="pointer-events-none fixed inset-0 -z-10 bg-cover bg-center"
      style={{ backgroundImage: `url(${assets.glyph})` }}
    />
  );
}
