import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ModuleMiniDashboard } from './components/ModuleMiniDashboard';
import { OpnameDemo } from './components/OpnameDemo';
import { ScrollProgress } from './components/ScrollProgress';
import { SegmentedControl } from './components/SegmentedControl';
import { content } from './content';
import { MODULE_CODES } from './data/moduleDemos';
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

describe('SegmentedControl 2D morph', () => {
  it('moves its shared indicator using translate3d across active options', () => {
    const onChange = vi.fn();
    const { container, rerender } = render(
      <SegmentedControl
        value="a"
        onChange={onChange}
        options={[
          { id: 'a', label: 'Alpha' },
          { id: 'b', label: 'Beta' },
        ]}
      />,
    );
    const indicator = container.querySelector<HTMLElement>('.segmented-indicator')!;
    expect(indicator).not.toBeNull();
    expect(indicator.style.transform).toContain('translate3d(');
    fireEvent.click(screen.getByRole('button', { name: 'Beta' }));
    expect(onChange).toHaveBeenCalledWith('b');
    rerender(
      <SegmentedControl
        value="b"
        onChange={onChange}
        options={[
          { id: 'a', label: 'Alpha' },
          { id: 'b', label: 'Beta' },
        ]}
      />,
    );
    expect(screen.getByRole('button', { name: 'Beta' })).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('Faq panels', () => {
  it('opens and closes panels via data-open and aria-hidden state', () => {
    const { container } = render(<Faq />);
    const panel0 = container.querySelector('#faq-panel-0')!;
    const panel1 = container.querySelector('#faq-panel-1')!;
    expect(panel0).toHaveAttribute('data-open', 'true');
    expect(panel0).toHaveAttribute('aria-hidden', 'false');
    expect(panel1).toHaveAttribute('data-open', 'false');
    expect(panel1).toHaveAttribute('aria-hidden', 'true');
    fireEvent.click(screen.getAllByRole('button')[1]);
    expect(panel0).toHaveAttribute('data-open', 'false');
    expect(panel1).toHaveAttribute('data-open', 'true');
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

describe('ModuleMiniDashboard interactive previews', () => {
  it.each(MODULE_CODES)('renders module %s demo cleanly', (code) => {
    const { container } = render(<ModuleMiniDashboard code={code} />);
    expect(container.querySelector(`[data-mod="${code}"]`)).not.toBeNull();
  });

  it('updates stock metrics on +/-5 click in module 01 and filters orders in module 04 and prompts in 07', () => {
    const m1 = render(<ModuleMiniDashboard code="01" />);
    expect(m1.container.querySelector('[data-role="donut-pct"]')).toHaveTextContent('75%');
    fireEvent.click(screen.getByRole('button', { name: /Tambah Lakban Bening/i }));
    expect(m1.container.querySelector('[data-role="donut-pct"]')).toHaveTextContent('75%');
    fireEvent.click(screen.getByRole('button', { name: /Tambah Lakban Bening/i }));
    expect(m1.container.querySelector('[data-role="donut-pct"]')).toHaveTextContent('100%');
    m1.unmount();

    const m4 = render(<ModuleMiniDashboard code="04" />);
    expect(m4.container.querySelectorAll('[data-role="order-row"]')).toHaveLength(3);
    fireEvent.click(screen.getByRole('button', { name: 'Shopee' }));
    expect(m4.container.querySelectorAll('[data-role="order-row"]')).toHaveLength(1);
    m4.unmount();

    const m7 = render(<ModuleMiniDashboard code="07" />);
    fireEvent.click(screen.getByRole('button', { name: 'Lacak Resi Order' }));
    expect(m7.container.querySelector('[data-role="bot-intent"]')).toHaveTextContent('order.track');
  });
});
