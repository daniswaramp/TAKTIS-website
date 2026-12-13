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

export interface TriggerRouteMorphOptions {
  sourceEl: HTMLElement | null;
  targetKey: string;
  to: string;
  navigate: NavigateFunction;
  sectorId?: string;
}

/** Shared-element morph across React Router route changes using native View Transitions + flushSync. */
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

  const root = document.documentElement;
  root.dataset.vt = 'morph';
  sourceEl.style.viewTransitionName = 'morph-card';
  const sourceTitle = findTitle(sourceEl);
  if (sourceTitle) sourceTitle.style.viewTransitionName = 'morph-title';
  root.style.setProperty('--vt-radius-from', visibleRadius(sourceEl, sourceRect));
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
      for (let i = 0; i < 4; i++) {
        const candidate = document.querySelector<HTMLElement>(selector);
        if (candidate && candidate !== sourceEl) {
          targetEl = candidate;
          break;
        }
        await new Promise<void>((r) => requestAnimationFrame(() => r()));
      }
      window.scrollTo?.({ top: 0, left: 0, behavior: 'instant' });
      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        if (rect.top < 76 || rect.bottom > window.innerHeight - 20) {
          targetEl.scrollIntoView?.({ block: 'center', behavior: 'instant' as ScrollBehavior });
        }
        targetEl.style.viewTransitionName = 'morph-card';
        root.style.setProperty('--vt-radius-to', visibleRadius(targetEl, targetEl.getBoundingClientRect()));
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

    await Promise.race([
      finishedPromise,
      new Promise<void>((r) => {
        timerId = setTimeout(r, 520);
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
