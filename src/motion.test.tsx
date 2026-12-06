import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { content } from './content';
import { ScrollProgress } from './components/ScrollProgress';
import { isLowEnd } from './lib/motion';
import { useSpotlight } from './lib/useSpotlight';

vi.mock('./lib/analytics', () => ({ track: vi.fn(), setConsent: vi.fn() }));

import { CaseStudy } from './sections/CaseStudy';
import { Faq } from './sections/Faq';

describe('isLowEnd', () => {
  it('trusts the reported device memory first', () => {
    expect(isLowEnd({ deviceMemory: 2, hardwareConcurrency: 16 } as never)).toBe(true);
    expect(isLowEnd({ deviceMemory: 8, hardwareConcurrency: 2 } as never)).toBe(false);
  });
  it('falls back to the core count when memory is not reported', () => {
    expect(isLowEnd({ hardwareConcurrency: 4 } as never)).toBe(true);
    expect(isLowEnd({ hardwareConcurrency: 8 } as never)).toBe(false);
  });
});

describe('useSpotlight', () => {
  const original = window.matchMedia;
  beforeEach(() => {
    Object.defineProperty(navigator, 'hardwareConcurrency', { value: 8, configurable: true });
  });
  afterEach(() => {
    window.matchMedia = original;
  });
  const Probe = () => {
    useSpotlight();
    return <div className="spot" data-testid="card" />;
  };
  const move = (el: Element) => fireEvent(el, new MouseEvent('pointermove', { bubbles: true, clientX: 40, clientY: 25 }));

  it('moves the card glow with the mouse', () => {
    window.matchMedia = (() => ({ matches: true })) as unknown as typeof window.matchMedia;
    render(<Probe />);
    const card = screen.getByTestId('card');
    move(card);
    expect(card.style.getPropertyValue('--mx')).toBe('40px');
    expect(card.style.getPropertyValue('--my')).toBe('25px');
  });

  it('does nothing on touch screens', () => {
    window.matchMedia = (() => ({ matches: false })) as unknown as typeof window.matchMedia;
    render(<Probe />);
    const card = screen.getByTestId('card');
    move(card);
    expect(card.style.getPropertyValue('--mx')).toBe('');
  });
});

describe('CaseStudy before/after slider', () => {
  const label = content.caseStudy.compareLabel;
  const pos = (c: HTMLElement) => c.querySelector<HTMLElement>('.compare')!.style.getPropertyValue('--v');

  it('is a labelled range that starts in the middle and keeps both lists readable', () => {
    const { container } = render(<CaseStudy />);
    const slider = screen.getByRole('slider', { name: label });
    expect(slider).toHaveValue('50');
    expect(pos(container)).toBe('50%');
    expect(screen.getByText(content.caseStudy.before[0])).toBeInTheDocument();
    expect(screen.getByText(content.caseStudy.after[0])).toBeInTheDocument();
  });

  it('moves the divider with the slider and jumps with the Before and After buttons', () => {
    const { container } = render(<CaseStudy />);
    fireEvent.change(screen.getByRole('slider', { name: label }), { target: { value: '30' } });
    expect(pos(container)).toBe('30%');
    fireEvent.click(screen.getByRole('button', { name: content.caseStudy.beforeLabel }));
    expect(pos(container)).toBe('100%');
    fireEvent.click(screen.getByRole('button', { name: content.caseStudy.afterLabel }));
    expect(pos(container)).toBe('0%');
  });
});

describe('Faq panels', () => {
  it('open and close through data-open and stay hidden from assistive tech while closed', () => {
    const { container } = render(<Faq />);
    const panel = container.querySelector('#faq-0')!;
    expect(panel).toHaveAttribute('data-open', 'false');
    expect(panel).toHaveAttribute('aria-hidden', 'true');
    fireEvent.click(screen.getAllByRole('button')[0]);
    expect(panel).toHaveAttribute('data-open', 'true');
    expect(panel).toHaveAttribute('aria-hidden', 'false');
  });
});

describe('ScrollProgress', () => {
  it('is a decorative line that fills as the page scrolls', async () => {
    Object.defineProperty(document.documentElement, 'scrollHeight', { value: 1768, configurable: true });
    Object.defineProperty(window, 'innerHeight', { value: 768, configurable: true });
    render(<ScrollProgress />);
    const bar = screen.getByTestId('scroll-progress');
    expect(bar).toHaveAttribute('aria-hidden', 'true');
    expect(bar.style.transform).toBe('scaleX(0)');
    Object.defineProperty(window, 'scrollY', { value: 500, configurable: true });
    fireEvent.scroll(window);
    await new Promise((r) => requestAnimationFrame(() => r(null)));
    expect(bar.style.transform).toBe('scaleX(0.5)');
  });
});
