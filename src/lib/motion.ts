// Checks that keep motion off for visitors who ask for none, on touch screens and on weak
// devices. (The CSS in styles/index.css already switches its own animations off for reduced motion.)
type NavigatorHints = Navigator & { deviceMemory?: number };

export function isLowEnd(nav: NavigatorHints | undefined = typeof navigator === 'undefined' ? undefined : navigator): boolean {
  if (!nav) return false;
  if (nav.deviceMemory !== undefined) return nav.deviceMemory <= 2;
  return (nav.hardwareConcurrency ?? 8) <= 4;
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** A mouse is present and the device can afford it; false on phones, tablets and weak hardware. */
export function canTrackPointer(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(pointer: fine)').matches && !isLowEnd();
}
