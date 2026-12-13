import { prefersLightMotion } from './morph';

let activeCleanup: (() => void) | null = null;

type Box = { left: number; top: number; width: number; height: number };

function isRectWithinReasonableBounds(rect: DOMRect): boolean {
  if (rect.width <= 0 || rect.height <= 0) return false;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (vw <= 0 || vh <= 0) return false;
  return rect.bottom >= -vh * 0.5 && rect.top <= vh * 1.5 && rect.right >= -vw * 0.5 && rect.left <= vw * 1.5;
}

/** Ease-out cubic: settles on the target without ever going past it. */
export function handoffEase(t: number): number {
  const c = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - c, 3);
}

function inFixedLayer(el: HTMLElement): boolean {
  for (let n: HTMLElement | null = el; n && n !== document.body; n = n.parentElement) {
    const pos = getComputedStyle(n).position;
    if (pos === 'fixed' || pos === 'sticky') return true;
  }
  return false;
}

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/**
 * Shared-element handoff between the header CTA and a page CTA (hero or end-of-page).
 * One ghost button travels from the source to the target. The target is read live on
 * every frame, so scrolling during the flight never makes it land in the wrong spot.
 * Both real buttons stay hidden until the ghost lands, so only one button is ever seen.
 */
export function triggerCtaHandoff(fromEl: HTMLElement, toEl: HTMLElement): void {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const prefersReduced =
    typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (
    prefersReduced ||
    document.documentElement.dataset.vt === 'morph' ||
    !fromEl ||
    !toEl ||
    !fromEl.isConnected ||
    !toEl.isConnected
  ) {
    return;
  }

  const fromRect = fromEl.getBoundingClientRect();
  const toRect = toEl.getBoundingClientRect();
  // The target may still be collapsed (the header button grows as it appears); it is read live each frame.
  if (!isRectWithinReasonableBounds(fromRect)) return;
  if (toRect.width <= 0 && toRect.height <= 0 && getComputedStyle(toEl).display === 'none') return;

  const duration = prefersLightMotion() ? 200 : 300;
  (window as Window & { __pauseTopo?: (ms: number) => void }).__pauseTopo?.(duration + 60);

  // A source inside the fixed header stays put; an in-page source moves with the scroll.
  const fromScrolls = !inFixedLayer(fromEl);
  const startScrollX = window.scrollX;
  const startScrollY = window.scrollY;
  const fromBox: Box = { left: fromRect.left, top: fromRect.top, width: fromRect.width, height: fromRect.height };

  const fromStyle = getComputedStyle(fromEl);
  const toStyle = getComputedStyle(toEl);

  const prevFromVisibility = fromEl.style.visibility;
  const prevToVisibility = toEl.style.visibility;
  fromEl.style.visibility = 'hidden';
  toEl.style.visibility = 'hidden';

  const ghost = document.createElement('div');
  ghost.className = 'cta-handoff-ghost';
  ghost.setAttribute('aria-hidden', 'true');
  Object.assign(ghost.style, {
    position: 'fixed',
    left: '0px',
    top: '0px',
    zIndex: '9998',
    pointerEvents: 'none',
    boxSizing: 'border-box',
    borderRadius: toStyle.borderRadius || '9999px',
    backgroundColor: toStyle.backgroundColor,
    border: toStyle.border,
    boxShadow: toStyle.boxShadow,
    willChange: 'transform, width, height',
    overflow: 'hidden',
  });

  const makeLabel = (text: string, style: CSSStyleDeclaration) => {
    const span = document.createElement('span');
    span.textContent = text;
    Object.assign(span.style, {
      position: 'absolute',
      inset: '0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      whiteSpace: 'nowrap',
      fontFamily: style.fontFamily,
      fontWeight: style.fontWeight,
      fontSize: style.fontSize,
      letterSpacing: style.letterSpacing,
      color: toStyle.color,
    });
    return span;
  };
  const fromLabel = (fromEl.textContent ?? '').trim();
  const toLabel = (toEl.textContent ?? '').trim();
  const fromSpan = makeLabel(fromLabel || toLabel, fromStyle);
  const toSpan = makeLabel(toLabel || fromLabel, toStyle);
  toSpan.style.opacity = '0';
  ghost.appendChild(fromSpan);
  ghost.appendChild(toSpan);
  document.body.appendChild(ghost);

  const startedAt = performance.now();
  let rafId = 0;
  let cleaned = false;

  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    if (rafId) window.cancelAnimationFrame(rafId);
    fromEl.style.visibility = prevFromVisibility;
    toEl.style.visibility = prevToVisibility;
    ghost.remove();
    if (activeCleanup === cleanup) activeCleanup = null;
  };
  activeCleanup = cleanup;

  const place = (now: number) => {
    const t = Math.min(1, (now - startedAt) / duration);
    const p = handoffEase(t);
    const fx = fromScrolls ? fromBox.left - (window.scrollX - startScrollX) : fromBox.left;
    const fy = fromScrolls ? fromBox.top - (window.scrollY - startScrollY) : fromBox.top;
    const live = toEl.isConnected ? toEl.getBoundingClientRect() : toRect;
    const left = lerp(fx, live.left, p);
    const top = lerp(fy, live.top, p);
    ghost.style.width = `${lerp(fromBox.width, live.width, p)}px`;
    ghost.style.height = `${lerp(fromBox.height, live.height, p)}px`;
    ghost.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0)`;
    // Cross-fade the labels around the middle of the flight.
    const fade = Math.min(1, Math.max(0, (t - 0.25) / 0.5));
    fromSpan.style.opacity = String(1 - fade);
    toSpan.style.opacity = String(fade);
    return t;
  };

  const frame = (now: number) => {
    rafId = 0;
    if (cleaned) return;
    const t = place(now);
    if (t >= 1) {
      cleanup();
      return;
    }
    rafId = window.requestAnimationFrame(frame);
  };

  place(startedAt);
  rafId = window.requestAnimationFrame(frame);
}
