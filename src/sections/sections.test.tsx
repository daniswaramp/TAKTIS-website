import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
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
import { SectorWorkflow } from '../components/SectorWorkflow';
import { About } from './About';
import { CaseStudy } from './CaseStudy';
import { Contact } from './Contact';
import { Faq } from './Faq';
import { Hero } from './Hero';
import { HeroAnalytics } from './HeroAnalytics';
import { HowItWorks } from './HowItWorks';
import { Plans } from './Plans';
import { Problem } from './Problem';
import { SectorPreview } from './SectorPreview';
import { Services, ServicesPreview } from './Services';

beforeEach(() => vi.mocked(track).mockClear());

const heading = (name: string) => screen.getByRole('heading', { name });

describe('sections', () => {
  it('Hero renders uppercase non-italic title without eyebrow, Seller-Buyer CTAs and 5 depth layers', () => {
    const { container } = render(<Hero />, { wrapper: MemoryRouter });
    expect(screen.queryByText(content.hero.eyebrow)).not.toBeInTheDocument();

    const h1 = screen.getByRole('heading', { level: 1, name: content.hero.title });
    expect(h1).toBeInTheDocument();
    expect(h1.className).toContain('uppercase');
    expect(h1.querySelector('em')).toBeNull();

    const wa = screen.getByRole('link', { name: content.hero.ctaPrimary });
    expect(wa.getAttribute('href')).toBe(
      buildWhatsAppUrl(mockSite.whatsapp, new URL(wa.getAttribute('href')!).searchParams.get('text')!),
    );
    fireEvent.click(wa);
    expect(track).toHaveBeenCalledWith('whatsapp_clicked', expect.anything());

    // The consultation form is the main call to action; WhatsApp is the second option.
    const consult = screen.getByRole('link', { name: content.hero.ctaSecondary });
    expect(consult).toHaveAttribute('href', '/kontak');
    expect(consult).toHaveAttribute('data-cta-primary');
    expect(wa).not.toHaveAttribute('data-cta-primary');
    const heroLinks = screen.getAllByRole('link');
    expect(heroLinks.indexOf(consult)).toBeLessThan(heroLinks.indexOf(wa));

    const layers = [...container.querySelectorAll<HTMLElement>('[data-hero-layer]')].map(
      (el) => el.dataset.heroLayer,
    );
    expect(layers).toEqual([
      'background',
      'crowds',
      'connected-buyers',
      'taktis-user',
    ]);

    // Crowds stay 100% opaque (never translucent) and dense with character-only blur
    const crowdPeople = [...container.querySelectorAll<HTMLElement>('[data-crowd-actor]')];
    expect(crowdPeople.length).toBeGreaterThanOrEqual(30);
    crowdPeople.forEach((el) => {
      expect(el.style.opacity).toBe('1');
    });

    // Connected buyers keep walking inside .hero-crowd-bob with a tracked .peep-ring
    const connectedNodes = [...container.querySelectorAll<HTMLElement>('[data-connected-buyer]')];
    expect(connectedNodes.length).toBeGreaterThanOrEqual(1);
    connectedNodes.forEach((node) => {
      expect(node.querySelector('.peep-ring')).not.toBeNull();
      expect(node.querySelector('.hero-crowd-bob')).not.toBeNull();
      const img = node.querySelector('img');
      expect(img?.className).toContain('peep-connected-sharp');
      expect(img?.style.opacity).toBe('1');
    });

    // Upfront still TAKTIS User (Seller) uses seller.svg
    const sellerImg = container.querySelector('[data-hero-layer="taktis-user"] img');
    expect(sellerImg).toHaveAttribute('src', '/peeps/seller.svg');
  });

  it('Hero tells visitors the first consultation is free', () => {
    render(<Hero />, { wrapper: MemoryRouter });
    expect(screen.getByText(content.hero.note)).toBeInTheDocument();
  });

  it('Problem renders its heading and points', () => {
    render(<Problem />);
    expect(heading(content.problem.title)).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(content.problem.points.length);
  });

  it('ServicesPreview switches modules interactively', () => {
    render(<ServicesPreview />, { wrapper: MemoryRouter });
    expect(heading(content.modules[0].title)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: new RegExp(content.modules[3].title) }));
    expect(heading(content.modules[3].title)).toBeInTheDocument();
  });

  it('Services renders 7 core modules and 6 extension modules', () => {
    const { container } = render(<Services />, { wrapper: MemoryRouter });
    expect(container.querySelector('section#layanan')).not.toBeNull();
    content.modules.forEach((m) => {
      expect(screen.getByText(m.code)).toBeInTheDocument();
      expect(heading(m.title)).toBeInTheDocument();
    });
    content.extensionModules.forEach((m) => {
      expect(screen.getByText(m.code)).toBeInTheDocument();
      expect(heading(m.title)).toBeInTheDocument();
    });
  });

  it('SectorPreview switches between the 3 featured business sectors', () => {
    render(<SectorPreview />);
    expect(screen.getByText(content.sectors[0].pain[0])).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: content.sectors[1].name }));
    expect(screen.getByText(content.sectors[1].pain[0])).toBeInTheDocument();
  });

  it('HowItWorks has id cara-kerja and three steps', () => {
    const { container } = render(<HowItWorks />);
    expect(container.querySelector('section#cara-kerja')).not.toBeNull();
    expect(heading(content.howItWorks.title)).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('Plans shows the automation tab first, with Growth highlighted, the need-more strip and backend options', () => {
    const { container } = render(<Plans asPage />, { wrapper: MemoryRouter });
    const s = content.sections.plans;
    expect(container.querySelector('section#paket')).not.toBeNull();
    const byId = (id: string) => content.plans.find((p) => p.id === id)!;
    const growth = byId('growth');

    // Automation tab is open by default: Starter and Growth only.
    expect(screen.getByRole('button', { name: new RegExp(s.tabs.otomasi.label) })).toHaveAttribute('aria-pressed', 'true');
    expect(container.querySelectorAll('article')).toHaveLength(2);
    const featured = container.querySelectorAll('article[data-featured="true"]');
    expect(featured).toHaveLength(1);
    const g = within(featured[0] as HTMLElement);
    expect(g.getByText(growth.price)).toBeInTheDocument();
    expect(g.getByText(s.popular)).toBeInTheDocument();
    expect(g.getByText(growth.includesLead!)).toBeInTheDocument();
    expect(screen.getAllByText(s.priceFromLabel)).toHaveLength(2);
    const cardText = () => Array.from(container.querySelectorAll('article'), (a) => a.textContent).join(' ');
    expect(screen.queryByRole('heading', { name: 'Spark' })).toBeNull();

    // The need-more strip replaces the Enterprise card: no price, links to the consultation page.
    const contact = content.plans.find((p) => p.contactOnly)!;
    const strip = screen.getByRole('complementary', { name: contact.name });
    expect(within(strip).queryByText(/Rp/)).toBeNull();
    expect(within(strip).getByRole('link', { name: contact.cta })).toHaveAttribute('href', '/kontak');

    // Growth's technical details hold the three backend options.
    fireEvent.click(g.getByRole('button', { name: growth.techSummary! }));
    const [free, shared, dedicated] = growth.vps;
    expect(g.getByRole('button', { name: free.label })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(g.getByRole('button', { name: shared.label }));
    expect(g.getByRole('button', { name: shared.label })).toHaveAttribute('aria-pressed', 'true');
    expect(g.getByText(shared.note)).toBeInTheDocument();
    expect(g.getByRole('button', { name: dedicated.label })).toHaveAttribute('aria-pressed', 'false');

    expect(screen.getByText(s.exclusions)).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).toBeNull();

    fireEvent.click(screen.getByRole('link', { name: byId('starter').cta }));
    expect(track).toHaveBeenCalledWith('plan_viewed', { plan: 'starter' });
  });

  it('Plans switches to the Excel tab and back, and compares all four plans', () => {
    const { container } = render(<Plans asPage />, { wrapper: MemoryRouter });
    const s = content.sections.plans;
    const byId = (id: string) => content.plans.find((p) => p.id === id)!;

    fireEvent.click(screen.getByRole('button', { name: new RegExp(s.tabs.excel.label) }));
    expect(container.querySelectorAll('article')).toHaveLength(2);
    const cardText = () => Array.from(container.querySelectorAll('article'), (a) => a.textContent).join(' ');
    expect(cardText()).toContain(byId('spark').price);
    expect(cardText()).toContain(byId('lite').price);
    expect(screen.queryByRole('heading', { name: 'Starter' })).toBeNull();
    expect(screen.getByRole('link', { name: byId('spark').cta })).toHaveAttribute('href', '/kontak');

    fireEvent.click(screen.getByRole('button', { name: s.jump.cta }));
    expect(screen.getByRole('heading', { name: 'Starter' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: s.compare.summary }));
    const table = screen.getByRole('table');
    expect(within(table).getAllByRole('columnheader')).toHaveLength(5);
    s.compare.rows.forEach((r) => expect(within(table).getByRole('rowheader', { name: r.label })).toBeInTheDocument());
  });

  it('CaseStudy shows interactive Module 01 stock demo without confidential leaks', () => {
    const { container } = render(<CaseStudy />);
    expect(container.querySelector('section#studi-kasus')).not.toBeNull();
    expect(heading(content.caseStudy.title)).toBeInTheDocument();
    expect(container.querySelector('[data-mod="01"]')).not.toBeNull();
    expect(container.querySelector('[data-role="donut-pct"]')).toHaveTextContent('75%');
    expect(leaks(container.innerHTML)).toEqual([]);
  });

  it('About shows title, narrative and three pillars', () => {
    const { container } = render(<About />);
    expect(container.querySelector('section#tentang')).not.toBeNull();
    expect(heading(content.about.title)).toBeInTheDocument();
    content.about.pillars.forEach((p) => expect(screen.getByRole('heading', { name: p.title })).toBeInTheDocument());
    expect(container.querySelectorAll('h1')).toHaveLength(1);
  });

  it('Contact renders WhatsApp and question form', () => {
    render(<Contact />);
    expect(screen.getByRole('heading', { level: 1, name: content.contact.title })).toBeInTheDocument();
    expect(screen.getByLabelText(new RegExp(content.contact.form.name))).toBeRequired();
  });

  it('Faq toggles aria-expanded and tracks opens', () => {
    const { container } = render(<Faq />);
    expect(container.querySelector('section#faq')).not.toBeNull();
    const first = within(container).getAllByRole('button')[0];
    expect(first).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'false');
    const second = within(container).getAllByRole('button')[1];
    fireEvent.click(second);
    expect(second).toHaveAttribute('aria-expanded', 'true');
    expect(track).toHaveBeenCalledWith('faq_opened', expect.anything());
  });

  it('HeroAnalytics renders stock rows and updates order tooltip on hover', () => {
    const { container } = render(<HeroAnalytics />);
    expect(screen.getByText('Kopi Arabika')).toBeInTheDocument();
    const chartWrap = container.querySelector('[data-ha-chart]')!;
    expect(chartWrap).not.toHaveClass('is-hovering');
    const secondZone = container.querySelector('.ha-hover-zone[data-idx="1"]')!;
    fireEvent.mouseEnter(secondZone);
    expect(chartWrap).toHaveClass('is-hovering');
    expect(container.querySelector('[data-ha-tooltip]')?.textContent).toContain('Agu');
  });

  it('SectorWorkflow renders 3 steps and switches active step detail on click', () => {
    const { container } = render(<SectorWorkflow sectorId="fnb-retail" />);
    const steps = container.querySelectorAll('.sector-wf-btn');
    expect(steps).toHaveLength(3);
    expect(steps[0]).toHaveClass('is-active');
    fireEvent.click(steps[2]);
    expect(steps[2]).toHaveClass('is-active');
    expect(steps[0]).not.toHaveClass('is-active');
  });
});
