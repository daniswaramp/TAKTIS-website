import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { handoffEase, triggerCtaHandoff } from './ctaHandoff';

const r = (left: number, top: number, width: number, height: number) =>
  ({ left, top, width, height, right: left + width, bottom: top + height, x: left, y: top, toJSON: () => ({}) }) as DOMRect;

let now = 0;
let frames: FrameRequestCallback[] = [];
const runFrames = (ms: number, step = 16) => {
  for (let t = 0; t < ms; t += step) {
    now += step;
    const batch = frames;
    frames = [];
    batch.forEach((cb) => cb(now));
  }
};

function makeBtn(label: string, rect: () => DOMRect) {
  const el = document.createElement('a');
  el.textContent = label;
  el.getBoundingClientRect = rect;
  document.body.appendChild(el);
  return el;
}

beforeEach(() => {
  now = 0;
  frames = [];
  vi.spyOn(performance, 'now').mockImplementation(() => now);
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
    frames.push(cb);
    return frames.length;
  });
  vi.stubGlobal('cancelAnimationFrame', () => {});
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
  Object.defineProperty(window, 'innerWidth', { value: 1280, configurable: true });
  Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true });
});

afterEach(() => {
  document.body.innerHTML = '';
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('handoffEase', () => {
  it('never overshoots and only moves forward', () => {
    let prev = 0;
    for (let i = 0; i <= 100; i++) {
      const v = handoffEase(i / 100);
      expect(v).toBeGreaterThanOrEqual(prev);
      expect(v).toBeLessThanOrEqual(1);
      prev = v;
    }
    expect(handoffEase(1)).toBe(1);
  });
});

describe('triggerCtaHandoff', () => {
  it('lands on where the target is now, even if the page scrolled during the flight', () => {
    let targetTop = 600;
    const from = makeBtn('Konsultasi gratis', () => r(1000, 12, 170, 44));
    const to = makeBtn('Konsultasi gratis', () => r(200, targetTop, 220, 48));
    triggerCtaHandoff(from, to);
    const ghost = document.querySelector<HTMLElement>('.cta-handoff-ghost')!;
    expect(ghost).not.toBeNull();
    runFrames(100);
    targetTop = 450; // user keeps scrolling: the target moves up
    runFrames(100);
    // just before the end the ghost is near the live target, not the old 600
    const y = Number(/translate3d\([^,]+px, ([-\d.]+)px/.exec(ghost.style.transform)![1]);
    expect(Math.abs(y - 450)).toBeLessThan(40);
    runFrames(200);
    expect(document.querySelector('.cta-handoff-ghost')).toBeNull();
  });

  it('hides both real buttons during the flight and restores them after', () => {
    const from = makeBtn('A', () => r(1000, 12, 170, 44));
    const to = makeBtn('A', () => r(200, 600, 220, 48));
    triggerCtaHandoff(from, to);
    expect(from.style.visibility).toBe('hidden');
    expect(to.style.visibility).toBe('hidden');
    runFrames(500);
    expect(from.style.visibility).toBe('');
    expect(to.style.visibility).toBe('');
  });

  it('does nothing when the user prefers reduced motion', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
    const from = makeBtn('A', () => r(1000, 12, 170, 44));
    const to = makeBtn('A', () => r(200, 600, 220, 48));
    triggerCtaHandoff(from, to);
    expect(document.querySelector('.cta-handoff-ghost')).toBeNull();
    expect(to.style.visibility).toBe('');
  });
});
