import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { OpnameDemo } from './components/OpnameDemo';
import { ScrollProgress } from './components/ScrollProgress';
import { content } from './content';
import { isLowEnd } from './lib/motion';

vi.mock('./lib/analytics', () => ({ track: vi.fn(), setConsent: vi.fn() }));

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

describe('OpnameDemo interactive app preview', () => {
  it('filters by search and status, and toggles item status to recalculate progress', () => {
    render(<OpnameDemo />);
    expect(screen.getByTestId('opname-pct')).toHaveTextContent('67%');

    // Toggle item BRG-305 from Data hilang -> Sinkron => 100%
    fireEvent.click(within(screen.getByTestId('opname-list')).getByRole('button', { name: content.caseStudy.opname.missingText }));
    expect(screen.getByTestId('opname-pct')).toHaveTextContent('100%');

    // Filter by Missing data -> empty state since all synced
    fireEvent.click(screen.getByRole('button', { name: content.caseStudy.opname.filters[2].label }));
    expect(screen.getByText(content.caseStudy.opname.emptyLabel)).toBeInTheDocument();

    // Reset filter & search by code
    fireEvent.click(screen.getByRole('button', { name: content.caseStudy.opname.filters[0].label }));
    fireEvent.change(screen.getByLabelText(content.caseStudy.opname.searchLabel), {
      target: { value: 'BRG-104' },
    });
    expect(screen.getByText('Kopi Arabika Gayo 1kg')).toBeInTheDocument();
    expect(screen.queryByText('Susu Oat Barista 1L')).toBeNull();
  });
});

describe('Faq panels', () => {
  it('opens and closes panels and updates hidden state', () => {
    const { container } = render(<Faq />);
    const panel0 = container.querySelector('#faq-panel-0')!;
    const panel1 = container.querySelector('#faq-panel-1')!;
    expect(panel0).not.toHaveAttribute('hidden');
    expect(panel1).toHaveAttribute('hidden');
    fireEvent.click(screen.getAllByRole('button')[1]);
    expect(panel0).toHaveAttribute('hidden');
    expect(panel1).not.toHaveAttribute('hidden');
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
