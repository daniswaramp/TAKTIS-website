import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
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
  turnstileSiteKey: null as string | null,
  locale: 'id-ID',
}));
vi.mock('../site.config', () => ({ site: mockSite }));
vi.mock('../lib/analytics', () => ({ track: vi.fn(), setConsent: vi.fn() }));

import { track } from '../lib/analytics';
import { About } from './About';
import { CaseStudy } from './CaseStudy';
import { Faq } from './Faq';
import { Hero } from './Hero';
import { HowItWorks } from './HowItWorks';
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

  it('Hero tells visitors the first consultation is free', () => {
    render(<Hero />);
    expect(screen.getByText(content.hero.note)).toBeInTheDocument();
  });

  it('Hero puts the WhatsApp logo on its WhatsApp button', () => {
    render(<Hero />);
    const wa = screen.getByRole('link', { name: content.hero.ctaPrimary });
    expect(wa.querySelector('svg[aria-hidden="true"]')).not.toBeNull();
  });

  it('Hero lists the integration tools after the free-consultation note', () => {
    render(<Hero />);
    const note = screen.getByText(content.hero.note);
    const label = screen.getByText(content.hero.toolsIntro);
    expect(note.compareDocumentPosition(label) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(screen.getByRole('list')).getAllByRole('listitem').length).toBeGreaterThanOrEqual(9);
  });

  it('HowItWorks has id cara-kerja and three steps', () => {
    const { container } = render(<HowItWorks />);
    expect(container.querySelector('section#cara-kerja')).not.toBeNull();
    expect(heading(content.howItWorks.title)).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    content.howItWorks.steps.forEach((s) => expect(heading(s.title)).toBeInTheDocument());
  });

  it('Plans highlights only the middle plan', () => {
    const { container } = render(<Plans />, { wrapper: MemoryRouter });
    const featured = container.querySelectorAll('article[data-featured="true"]');
    expect(featured).toHaveLength(1);
    expect(within(featured[0] as HTMLElement).getByText(content.plans[1].priceRange)).toBeInTheDocument();
  });

  it('Problem renders its heading and points', () => {
    render(<Problem />);
    expect(heading(content.problem.title)).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(content.problem.points.length);
  });

  it('Problem has the chart-pointing mascot as a decorative image', () => {
    const { container } = render(<Problem />);
    expect(container.querySelector('img.mascot-chart')).toHaveAttribute('alt', '');
  });

  it('Services has id layanan and 7 cards with codes', () => {
    const { container } = render(<Services />);
    expect(container.querySelector('section#layanan')).not.toBeNull();
    content.modules.forEach((m) => {
      expect(screen.getByText(m.code)).toBeInTheDocument();
      expect(heading(m.title)).toBeInTheDocument();
    });
  });

  it('Plans has id paket, 3 plans and exact prices, with no retainer box', () => {
    const { container } = render(<Plans />, { wrapper: MemoryRouter });
    expect(container.querySelector('section#paket')).not.toBeNull();
    content.plans.forEach((p) => expect(screen.getByText(p.priceRange)).toBeInTheDocument());
    expect(screen.queryByText(/retainer/i)).toBeNull();
    expect(screen.queryByText(/400/)).toBeNull();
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

  it('About shows the mascot, three pillars and the closing promise, with no founder photo', () => {
    const { container } = render(<About />);
    expect(container.querySelector('section#tentang')).not.toBeNull();
    expect(heading(content.about.title)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: content.about.mascotAlt })).toBeInTheDocument();
    expect(container.querySelectorAll('img')).toHaveLength(1);
    content.about.pillars.forEach((p) => expect(screen.getByRole('heading', { name: p.title })).toBeInTheDocument());
    expect(screen.getByText(content.about.body[2])).toBeInTheDocument();
    expect(container.querySelectorAll('h1')).toHaveLength(1);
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
