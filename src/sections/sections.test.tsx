import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { content } from '../content';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { leaks } from '../testing/forbidden';

const mockSite = vi.hoisted(() => ({
  name: 'TAKTIS',
  url: 'https://taktis.pages.dev',
  whatsapp: '6287870851641',
  bookingUrl: 'https://cal.example/book' as string | null,
  formUrl: null as string | null,
  contactEmail: null,
  locale: 'id-ID',
}));
vi.mock('../site.config', () => ({ site: mockSite }));
vi.mock('../lib/analytics', () => ({ track: vi.fn(), setConsent: vi.fn() }));

import { track } from '../lib/analytics';
import { About } from './About';
import { CaseStudy } from './CaseStudy';
import { Faq } from './Faq';
import { Hero } from './Hero';
import { Plans } from './Plans';
import { Problem } from './Problem';
import { Services } from './Services';

beforeEach(() => vi.mocked(track).mockClear());

const heading = (name: string) => screen.getByRole('heading', { name });

describe('sections', () => {
  it('Hero shows the title and one button per contact option', () => {
    render(<Hero />);
    expect(screen.getByRole('heading', { level: 1, name: content.hero.title })).toBeInTheDocument();
    const wa = screen.getByRole('link', { name: content.hero.ctaPrimary });
    expect(wa.getAttribute('href')).toBe(buildWhatsAppUrl(mockSite.whatsapp, new URL(wa.getAttribute('href')!).searchParams.get('text')!));
    expect(wa.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/6287870851641\?text=/);
    fireEvent.click(wa);
    expect(track).toHaveBeenCalledWith('whatsapp_clicked', expect.anything());
    const booking = screen.getByRole('link', { name: content.hero.ctaSecondary });
    fireEvent.click(booking);
    expect(track).toHaveBeenCalledWith('booking_clicked', expect.anything());
    expect(screen.getAllByRole('link')).toHaveLength(2);
  });

  it('Problem renders its heading and points', () => {
    render(<Problem />);
    expect(heading(content.problem.title)).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(content.problem.points.length);
  });

  it('Services has id layanan and 7 cards with codes', () => {
    const { container } = render(<Services />);
    expect(container.querySelector('section#layanan')).not.toBeNull();
    content.modules.forEach((m) => {
      expect(screen.getByText(m.code)).toBeInTheDocument();
      expect(heading(m.title)).toBeInTheDocument();
    });
  });

  it('Plans has id paket, 3 plans, the retainer and exact prices', () => {
    const { container } = render(<Plans />);
    expect(container.querySelector('section#paket')).not.toBeNull();
    content.plans.forEach((p) => expect(screen.getByText(p.priceRange)).toBeInTheDocument());
    expect(screen.getByText(content.retainer.price)).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('link', { name: /tanya paket/i })[0]);
    expect(track).toHaveBeenCalledWith('plan_viewed', { plan: 'starter' });
  });

  it('CaseStudy has id studi-kasus and no forbidden terms', () => {
    const { container } = render(<CaseStudy />);
    expect(container.querySelector('section#studi-kasus')).not.toBeNull();
    expect(heading(content.caseStudy.title)).toBeInTheDocument();
    expect(leaks(container.innerHTML)).toEqual([]);
  });

  it('CaseStudy shows three neutral app screens with captions and no digits', () => {
    const { container } = render(<CaseStudy />);
    const figs = container.querySelectorAll('figure');
    expect(figs).toHaveLength(3);
    figs.forEach((f) => {
      expect(f.querySelector('figcaption')?.textContent).toBeTruthy();
      expect(f.querySelector('[role="img"]')?.getAttribute('aria-label')).toBeTruthy();
      expect(f.textContent).not.toMatch(/\d/);
    });
  });

  it('About renders without name or photo', () => {
    const { container } = render(<About />);
    expect(container.querySelector('section#tentang')).not.toBeNull();
    expect(heading(content.about.title)).toBeInTheDocument();
    expect(container.querySelector('img')).toBeNull();
  });

  it('Faq toggles aria-expanded and tracks opens', () => {
    const { container } = render(<Faq />);
    expect(container.querySelector('section#faq')).not.toBeNull();
    const first = screen.getAllByRole('button')[0];
    expect(first).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'true');
    expect(track).toHaveBeenCalledWith('faq_opened', expect.anything());
    fireEvent.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'false');
    expect(within(container).getAllByRole('button')).toHaveLength(content.faq.length);
  });
});
