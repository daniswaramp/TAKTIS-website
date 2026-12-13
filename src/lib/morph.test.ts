import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { NavigateFunction } from 'react-router-dom';
import { triggerRouteMorph } from './morph';

const rect = { x: 0, y: 100, top: 100, left: 0, right: 300, bottom: 300, width: 300, height: 200, toJSON: () => ({}) } as DOMRect;

function card(key: string) {
  const el = document.createElement('a');
  el.dataset.morphTarget = key;
  const title = document.createElement('h2');
  title.setAttribute('data-morph-title', '');
  el.appendChild(title);
  el.getBoundingClientRect = () => rect;
  return el;
}

type VtDoc = { startViewTransition?: unknown };
const vtDoc = () => document as unknown as VtDoc;

beforeEach(() => {
  vi.spyOn(navigator, 'hardwareConcurrency', 'get').mockReturnValue(8);
});

afterEach(() => {
  vi.restoreAllMocks();
  document.body.innerHTML = '';
  delete vtDoc().startViewTransition;
  window.history.replaceState(null, '', '/');
});

describe('triggerRouteMorph', () => {
  it('waits for a route that commits after an async loader and names the new card', async () => {
    window.history.replaceState(null, '', '/layanan');
    const source = card('module-01');
    document.body.appendChild(source);

    let namedAtEnd: string | null = null;
    let titleNamedAtEnd: string | null = null;
    vtDoc().startViewTransition = (cb: () => Promise<void>) => {
      const done = cb().then(() => {
        const target = document.querySelector<HTMLElement>('[data-morph-target="module-01"]');
        namedAtEnd = target?.style.viewTransitionName ?? null;
        titleNamedAtEnd = target?.querySelector<HTMLElement>('[data-morph-title]')?.style.viewTransitionName ?? null;
      });
      return { updateCallbackDone: done, ready: done, finished: done, skipTransition: () => {} };
    };

    // Like the pre-rendered site: the URL and the new page land a little after navigate().
    const navigate = vi.fn((to: string) => {
      setTimeout(() => {
        window.history.pushState(null, '', to);
        source.remove();
        document.body.appendChild(card('module-01'));
      }, 60);
    }) as unknown as NavigateFunction;

    await triggerRouteMorph({ sourceEl: source, targetKey: 'module-01', to: '/layanan/01', navigate });

    expect(navigate).toHaveBeenCalledWith('/layanan/01');
    expect(namedAtEnd).toBe('morph-card');
    expect(titleNamedAtEnd).toBe('morph-title');
    // Names and the morph flag are cleared once the transition ends.
    expect(document.documentElement.dataset.vt).toBeUndefined();
    expect(document.querySelector<HTMLElement>('[data-morph-target]')?.style.viewTransitionName).toBe('');
  });

  it('changes page at once on a low-end device instead of morphing', async () => {
    vi.spyOn(navigator, 'hardwareConcurrency', 'get').mockReturnValue(2);
    const source = card('sector-fnb-retail');
    document.body.appendChild(source);
    const start = vi.fn();
    vtDoc().startViewTransition = start;
    const navigate = vi.fn() as unknown as NavigateFunction;

    await triggerRouteMorph({ sourceEl: source, targetKey: 'sector-fnb-retail', to: '/solusi/fnb-retail', navigate });

    expect(start).not.toHaveBeenCalled();
    expect(navigate).toHaveBeenCalledWith('/solusi/fnb-retail');
  });

  it('marks the new page entrance panels as entered, so they do not fade in again after the morph', async () => {
    window.history.replaceState(null, '', '/solusi');
    const source = card('sector-fnb-retail');
    document.body.appendChild(source);
    vtDoc().startViewTransition = (cb: () => Promise<void>) => {
      const done = cb();
      return { updateCallbackDone: done, ready: done, finished: done, skipTransition: () => {} };
    };
    const navigate = vi.fn((to: string) => {
      window.history.pushState(null, '', to);
      source.remove();
      const section = document.createElement('section');
      section.className = 'panel-enter';
      section.appendChild(card('sector-fnb-retail'));
      document.body.appendChild(section);
    }) as unknown as NavigateFunction;

    await triggerRouteMorph({ sourceEl: source, targetKey: 'sector-fnb-retail', to: '/solusi/fnb-retail', navigate });

    expect(document.documentElement.dataset.vt).toBeUndefined();
    expect(document.querySelector<HTMLElement>('section.panel-enter')?.hasAttribute('data-entered')).toBe(true);
  });
});
