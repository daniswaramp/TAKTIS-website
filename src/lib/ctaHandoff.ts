let activeCleanup: (() => void) | null = null;

function isRectWithinReasonableBounds(rect: DOMRect): boolean {
  if (rect.width <= 0 || rect.height <= 0) return false;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (vw <= 0 || vh <= 0) return false;
  return (
    rect.bottom >= -vh * 0.5 &&
    rect.top <= vh * 1.5 &&
    rect.right >= -vw * 0.5 &&
    rect.left <= vw * 1.5
  );
}

/**
 * Interruptible WAAPI FLIP handoff animation between the sticky header CTA and the bottom CTA.
 */
export function triggerCtaHandoff(fromEl: HTMLElement, toEl: HTMLElement): void {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }

  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (
    prefersReduced ||
    document.documentElement.dataset.vt === 'morph' ||
    !fromEl ||
    !toEl ||
    !fromEl.isConnected ||
    !toEl.isConnected ||
    typeof Element.prototype.animate !== 'function'
  ) {
    return;
  }

  const fromRect = fromEl.getBoundingClientRect();
  const toRect = toEl.getBoundingClientRect();
  if (!isRectWithinReasonableBounds(fromRect) || !isRectWithinReasonableBounds(toRect)) {
    return;
  }

  const duration = 260;
  const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
  (window as Window & { __pauseTopo?: (ms: number) => void }).__pauseTopo?.(320);

  const fromStyle = getComputedStyle(fromEl);
  const toStyle = getComputedStyle(toEl);

  const prevVisibility = toEl.style.visibility;
  toEl.style.visibility = 'hidden';

  const layer = document.createElement('div');
  layer.className = 'morph-layer';
  layer.setAttribute('aria-hidden', 'true');

  const ghostBox = document.createElement('div');
  ghostBox.className = 'morph-ghost-box';
  Object.assign(ghostBox.style, {
    width: `${toRect.width}px`,
    height: `${toRect.height}px`,
    left: `${toRect.left}px`,
    top: `${toRect.top}px`,
    borderRadius: toStyle.borderRadius || '9999px',
    backgroundColor: toStyle.backgroundColor,
    border: toStyle.border,
    boxShadow: toStyle.boxShadow,
  });
  layer.appendChild(ghostBox);

  const fromLabel = (fromEl.textContent ?? '').trim();
  const toLabel = (toEl.textContent ?? '').trim();

  const labelHost = document.createElement('div');
  Object.assign(labelHost.style, {
    position: 'fixed',
    left: `${toRect.left}px`,
    top: `${toRect.top}px`,
    width: `${toRect.width}px`,
    height: `${toRect.height}px`,
    pointerEvents: 'none',
    willChange: 'transform',
  });

  const makeSpan = (text: string, style: CSSStyleDeclaration) => {
    const span = document.createElement('span');
    span.textContent = text;
    Object.assign(span.style, {
      position: 'absolute',
      left: '50%',
      top: '50%',
      transform: 'translate(-50%, -50%)',
      whiteSpace: 'nowrap',
      fontFamily: style.fontFamily,
      fontWeight: style.fontWeight,
      fontSize: style.fontSize,
      lineHeight: style.lineHeight,
      letterSpacing: style.letterSpacing,
      color: toStyle.color,
      pointerEvents: 'none',
    });
    return span;
  };

  let fromSpan: HTMLSpanElement | null = null;
  let toSpan: HTMLSpanElement | null = null;
  if (fromLabel && toLabel && fromLabel !== toLabel) {
    fromSpan = makeSpan(fromLabel, fromStyle);
    toSpan = makeSpan(toLabel, toStyle);
    toSpan.style.opacity = '0';
    labelHost.appendChild(fromSpan);
    labelHost.appendChild(toSpan);
  } else if (toLabel || fromLabel) {
    labelHost.appendChild(makeSpan(toLabel || fromLabel, toStyle));
  }
  layer.appendChild(labelHost);

  document.body.appendChild(layer);

  const animations: Animation[] = [];
  let fallbackTimer: ReturnType<typeof setTimeout> | null = null;
  let cleaned = false;

  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    if (fallbackTimer !== null) {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
    animations.forEach((anim) => {
      try {
        anim.cancel();
      } catch {
        // Ignore cancellation errors on detached animations.
      }
    });
    toEl.style.visibility = prevVisibility;
    layer.remove();
    if (activeCleanup === cleanup) {
      activeCleanup = null;
    }
  };
  activeCleanup = cleanup;

  try {
    const dx = fromRect.left - toRect.left;
    const dy = fromRect.top - toRect.top;
    const sx = fromRect.width / toRect.width;
    const sy = fromRect.height / toRect.height;

    const boxAnim = ghostBox.animate(
      [
        { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})` },
        { transform: 'translate3d(0, 0, 0) scale(1, 1)' },
      ],
      { duration, easing, fill: 'forwards' },
    );
    animations.push(boxAnim);

    const centerDx = fromRect.left + fromRect.width / 2 - (toRect.left + toRect.width / 2);
    const centerDy = fromRect.top + fromRect.height / 2 - (toRect.top + toRect.height / 2);
    animations.push(
      labelHost.animate(
        [
          { transform: `translate3d(${centerDx}px, ${centerDy}px, 0)` },
          { transform: 'translate3d(0, 0, 0)' },
        ],
        { duration, easing, fill: 'forwards' },
      ),
    );

    if (fromSpan && toSpan) {
      animations.push(
        fromSpan.animate(
          [
            { opacity: 1, offset: 0 },
            { opacity: 0, offset: 0.45 },
            { opacity: 0, offset: 1 },
          ],
          { duration, easing: 'linear', fill: 'forwards' },
        ),
        toSpan.animate(
          [
            { opacity: 0, offset: 0 },
            { opacity: 0, offset: 0.45 },
            { opacity: 1, offset: 1 },
          ],
          { duration, easing: 'linear', fill: 'forwards' },
        ),
      );
    }

    boxAnim.onfinish = cleanup;
    fallbackTimer = setTimeout(cleanup, duration + 80);
  } catch {
    cleanup();
  }
}
