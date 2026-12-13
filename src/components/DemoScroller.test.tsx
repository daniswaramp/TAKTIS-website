import { act, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DemoScroller } from './DemoScroller';

function sizeScroller(el: HTMLElement, scrollWidth: number, clientWidth: number) {
  Object.defineProperty(el, 'scrollWidth', { value: scrollWidth, configurable: true });
  Object.defineProperty(el, 'clientWidth', { value: clientWidth, configurable: true });
}

describe('DemoScroller', () => {
  it('keeps the dashboard at its minimum width inside its own sideways scroller', () => {
    render(
      <DemoScroller minWidth={560} hint="Swipe">
        <div>dash</div>
      </DemoScroller>,
    );
    const scroller = screen.getByTestId('demo-scroller');
    expect(scroller.className).toContain('overflow-x-auto');
    expect((scroller.firstElementChild as HTMLElement).style.minWidth).toBe('560px');
  });

  it('shows the swipe hint and the right edge fade only while there is more to see', () => {
    render(
      <DemoScroller minWidth={560} hint="Swipe">
        <div>dash</div>
      </DemoScroller>,
    );
    const scroller = screen.getByTestId('demo-scroller');
    sizeScroller(scroller, 560, 300);
    act(() => {
      window.dispatchEvent(new Event('resize'));
    });
    expect(screen.getByText('Swipe')).toBeTruthy();
    expect(scroller.dataset.more).toBe('end');

    Object.defineProperty(scroller, 'scrollLeft', { value: 260, configurable: true });
    act(() => {
      scroller.dispatchEvent(new Event('scroll'));
    });
    expect(scroller.dataset.more).toBe('start');

    sizeScroller(scroller, 560, 600);
    act(() => {
      window.dispatchEvent(new Event('resize'));
    });
    expect(screen.queryByText('Swipe')).toBeNull();
    expect(scroller.dataset.more).toBe('none');
  });
});
