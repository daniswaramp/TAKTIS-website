import { flushSync } from 'react-dom';
import type { NavigateFunction } from 'react-router-dom';

interface ViewTransitionLike {
  finished: Promise<void>;
  ready?: Promise<void>;
  updateCallbackDone?: Promise<void>;
  skipTransition?: () => void;
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (updateCallback: () => void | Promise<void>) => ViewTransitionLike;
};

let activeCleanup: (() => void) | null = null;

/** The title inside a morphing card; it flies as its own layer so the text glides instead of stretching. */
function findTitle(el: HTMLElement | null): HTMLElement | null {
  return el?.querySelector<HTMLElement>('[data-morph-title]') ?? null;
}

/** Corner radius as drawn, so a pill (9999px) morphs from half its height instead of from 9999px. */
function visibleRadius(el: HTMLElement, rect: DOMRect): string {
  const raw = parseFloat(getComputedStyle(el).borderTopLeftRadius || '0');
  const r = Math.min(Number.isFinite(raw) ? raw : 0, rect.height / 2, rect.width / 2);
  return `${Math.max(0, Math.round(r * 10) / 10)}px`;
}

const TARGET_WAIT_MS = 2000;
const TARGET_POLL_MS = 16;

/** Resolves with the destination card once the route at `toPath` has rendered it, or null on timeout. */
async function waitForTarget(
  selector: string,
  sourceEl: HTMLElement,
  toPath: string,
): Promise<HTMLElement | null> {
  const deadline = Date.now() + TARGET_WAIT_MS;
  let settledPolls = 0;
  for (;;) {
    const arrived = window.location.pathname === toPath || !sourceEl.isConnected;
    if (arrived) {
      const matches = Array.from(document.querySelectorAll<HTMLElement>(selector));
      const candidate = matches.find((el) => el !== sourceEl && el.isConnected);
      if (candidate) return candidate;
      // React can reuse the very same card node for the next page (module chip to module chip);
      // once the URL has changed and a render has had time to land, that node is the target.
      if (settledPolls >= 2 && matches.includes(sourceEl)) return sourceEl;
      settledPolls += 1;
    }
    if (Date.now() >= deadline) return null;
    await new Promise<void>((r) => setTimeout(r, TARGET_POLL_MS));
  }
}

type LowEndNavigator = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

/**
 * Devices that asked to save data or report little memory or few cores skip the morph and change
 * page at once: a view transition snapshots the whole page, which is what stutters on them.
 */
export function prefersLightMotion(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as LowEndNavigator;
  if (nav.connection?.saveData) return true;
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory > 0 && nav.deviceMemory <= 2) return true;
  if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency > 0 && nav.hardwareConcurrency <= 2) {
    return true;
  }
  return false;
}

export interface TriggerRouteMorphOptions {
  sourceEl: HTMLElement | null;
  targetKey: string;
  to: string;
  navigate: NavigateFunction;
  sectorId?: string;
}

/** Shared-element morph across React Router route changes using native View Transitions + flushSync. */
const RESHAPE_RATIO = 1.6;

/** True when the two boxes differ so much in shape that scaling one into the other would distort it. */
export function isReshape(a: { width: number; height: number }, b: { width: number; height: number }): boolean {
  if (!a.width || !a.height || !b.width || !b.height) return false;
  const ra = a.width / a.height;
  const rb = b.width / b.height;
  const shape = ra > rb ? ra / rb : rb / ra;
  const area = (b.width * b.height) / (a.width * a.height);
  return shape > RESHAPE_RATIO || area > 12 || area < 1 / 12;
}

function solidBg(el: HTMLElement): string {
  let node: HTMLElement | null = el;
  while (node) {
    const bg = getComputedStyle(node).backgroundColor;
    if (bg && bg !== 'transparent' && !/rgba\([^)]*,\s*0\)$/.test(bg)) return bg;
    node = node.parentElement;
  }
  return 'transparent';
}

export async function triggerRouteMorph({
  sourceEl,
  targetKey,
  to,
  navigate,
  sectorId,
}: TriggerRouteMorphOptions): Promise<void> {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }

  if (typeof window === 'undefined' || typeof document === 'undefined') {
    navigate(to);
    return;
  }

  const doc = document as ViewTransitionDocument;
  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (
    prefersReduced ||
    prefersLightMotion() ||
    !sourceEl ||
    !sourceEl.isConnected ||
    !targetKey ||
    typeof doc.startViewTransition !== 'function'
  ) {
    navigate(to);
    window.scrollTo?.({ top: 0, left: 0, behavior: 'instant' });
    return;
  }

  const sourceRect = sourceEl.getBoundingClientRect();
  if (sourceRect.width === 0 || sourceRect.height === 0) {
    navigate(to);
    window.scrollTo?.({ top: 0, left: 0, behavior: 'instant' });
    return;
  }

  const escapedKey =
    typeof CSS !== 'undefined' && typeof CSS.escape === 'function' ? CSS.escape(targetKey) : targetKey;
  const escapedSector =
    sectorId && typeof CSS !== 'undefined' && typeof CSS.escape === 'function'
      ? CSS.escape(sectorId)
      : sectorId;
  const selector = escapedSector
    ? `[data-morph-target="${escapedKey}"][data-morph-sector="${escapedSector}"], [data-morph-target="${escapedKey}"]`
    : `[data-morph-target="${escapedKey}"]`;

  const toPath = new URL(to, window.location.href).pathname;

  const root = document.documentElement;
  root.dataset.vt = 'morph';
  sourceEl.style.viewTransitionName = 'morph-card';
  const sourceTitle = findTitle(sourceEl);
  if (sourceTitle) sourceTitle.style.viewTransitionName = 'morph-title';
  root.style.setProperty('--vt-radius-from', visibleRadius(sourceEl, sourceRect));
  // Read now: once the new page is in, the source button may be gone from the document.
  const sourceBg = solidBg(sourceEl);
  root.style.setProperty('--vt-radius-to', root.style.getPropertyValue('--vt-radius-from'));
  (window as Window & { __pauseTopo?: (ms: number) => void }).__pauseTopo?.(460);

  let targetEl: HTMLElement | null = null;
  let targetTitle: HTMLElement | null = null;
  let transition: ViewTransitionLike | null = null;
  let transitionFinished = false;
  let navigated = false;
  let cleaned = false;
  let timerId: ReturnType<typeof setTimeout> | null = null;

  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    if (timerId !== null) clearTimeout(timerId);
    if (!transitionFinished) {
      transition?.skipTransition?.();
    }
    sourceEl.style.viewTransitionName = '';
    if (sourceTitle) sourceTitle.style.viewTransitionName = '';
    if (targetEl) {
      targetEl.style.viewTransitionName = '';
    }
    if (targetTitle) targetTitle.style.viewTransitionName = '';
    root.style.removeProperty('--vt-radius-from');
    root.style.removeProperty('--vt-radius-to');
    root.style.removeProperty('--vt-bg-from');
    root.style.removeProperty('--vt-bg-to');
    delete root.dataset.vtShape;
    // While the morph runs, CSS holds .panel-enter at `animation: none`. Dropping that rule would
    // start the entrance fade from opacity 0 on a page that is already showing, which reads as a
    // blink just after the card lands. Mark the panels as entered so they stay put.
    document.querySelectorAll<HTMLElement>('.panel-enter').forEach((el) => {
      el.setAttribute('data-entered', '');
    });
    if (root.dataset.vt === 'morph') {
      delete root.dataset.vt;
    }
    if (activeCleanup === cleanup) {
      activeCleanup = null;
    }
  };
  activeCleanup = cleanup;

  try {
    transition = doc.startViewTransition(async () => {
      sourceEl.style.viewTransitionName = '';
      if (sourceTitle) sourceTitle.style.viewTransitionName = '';
      flushSync(() => {
        navigated = true;
        navigate(to);
      });
      // The new page normally renders inside flushSync (main.tsx drops vite-react-ssg's empty
      // static loaders). If a route ever commits later, wait for it with timers:
      // requestAnimationFrame does not run while a view transition holds rendering.
      targetEl = await waitForTarget(selector, sourceEl, toPath);
      window.scrollTo?.({ top: 0, left: 0, behavior: 'instant' });
      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        if (rect.top < 76 || rect.bottom > window.innerHeight - 20) {
          targetEl.scrollIntoView?.({ block: 'center', behavior: 'instant' as ScrollBehavior });
        }
        targetEl.style.viewTransitionName = 'morph-card';
        const targetRect = targetEl.getBoundingClientRect();
        root.style.setProperty('--vt-radius-to', visibleRadius(targetEl, targetRect));
        // A pill growing into a big card can't be a scaled picture of the pill: it would blow up
        // into a blurry blob. Morph the box itself (size, corners, colour) and cross-fade contents.
        if (isReshape(sourceRect, targetRect)) {
          root.dataset.vtShape = 'reshape';
          root.style.setProperty('--vt-bg-from', sourceBg);
          root.style.setProperty('--vt-bg-to', solidBg(targetEl));
        }
        // Only pair titles when both cards have one; a lone title would just fade.
        if (sourceTitle) {
          targetTitle = findTitle(targetEl);
          if (targetTitle) targetTitle.style.viewTransitionName = 'morph-title';
        }
      }
    });

    transition.updateCallbackDone?.catch(() => {});
    transition.ready?.catch(() => {});

    const finishedPromise = Promise.resolve(transition.finished).then(
      () => {
        transitionFinished = true;
      },
      () => {
        transitionFinished = true;
      },
    );

    // The safety cap starts once the new page is in, so a slow first load can't cut the morph short.
    await Promise.resolve(transition.updateCallbackDone).catch(() => {});
    await Promise.race([
      finishedPromise,
      new Promise<void>((r) => {
        timerId = setTimeout(r, 700);
      }),
    ]);
  } catch {
    if (!navigated) {
      navigate(to);
      window.scrollTo?.({ top: 0, left: 0, behavior: 'instant' });
    }
  } finally {
    cleanup();
  }
}
