import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TopographyBackground } from './TopographyBackground';

// A stand-in WebGL context that only counts draws, so the test can see how often the loop paints.
function fakeGl(counter: { draws: number }) {
  const noop = () => {};
  return {
    VERTEX_SHADER: 1,
    FRAGMENT_SHADER: 2,
    ARRAY_BUFFER: 3,
    STATIC_DRAW: 4,
    FLOAT: 5,
    TRIANGLE_STRIP: 6,
    COLOR_BUFFER_BIT: 7,
    getExtension: () => ({}),
    createShader: () => ({}),
    shaderSource: noop,
    compileShader: noop,
    createProgram: () => ({}),
    attachShader: noop,
    linkProgram: noop,
    useProgram: noop,
    createBuffer: () => ({}),
    bindBuffer: noop,
    bufferData: noop,
    getAttribLocation: () => 0,
    enableVertexAttribArray: noop,
    vertexAttribPointer: noop,
    getUniformLocation: () => ({}),
    viewport: noop,
    clearColor: noop,
    clear: noop,
    uniform1f: noop,
    uniform2f: noop,
    uniform3f: noop,
    uniform4fv: noop,
    drawArrays: () => {
      counter.draws++;
    },
  };
}

describe('TopographyBackground', () => {
  const counter = { draws: 0 };

  beforeEach(() => {
    counter.draws = 0;
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'requestAnimationFrame', 'cancelAnimationFrame', 'performance'] });
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(((type: string) =>
      type === 'webgl' ? fakeGl(counter) : null) as unknown as HTMLCanvasElement['getContext']);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('slows to a few draws a second once only the drift moves, and returns to every frame on pointer movement', () => {
    render(<TopographyBackground />);
    // Let the opening bloom finish.
    act(() => {
      vi.advanceTimersByTime(2500);
    });

    counter.draws = 0;
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    const idleDraws = counter.draws;
    expect(idleDraws).toBeGreaterThanOrEqual(10);
    expect(idleDraws).toBeLessThanOrEqual(16);

    counter.draws = 0;
    act(() => {
      for (let i = 0; i < 30; i++) {
        window.dispatchEvent(new PointerEvent('pointermove', { clientX: 200 + i * 10, clientY: 200 }));
        vi.advanceTimersByTime(16);
      }
    });
    expect(counter.draws).toBeGreaterThanOrEqual(25);
  });
  it('renders fewer pixels on weak devices', () => {
    const nav = vi.spyOn(navigator, 'hardwareConcurrency', 'get').mockReturnValue(2);
    const { container } = render(<TopographyBackground />);
    const canvas = container.querySelector('canvas') as HTMLCanvasElement;
    const full = Math.floor((canvas.parentElement?.clientWidth || window.innerWidth || 1024) * 0.75);
    expect(canvas.width).toBe(Math.max(1, full));
    nav.mockRestore();
  });
});
