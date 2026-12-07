import { fireEvent, render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { content } from './content';
import { contentEn } from './content.en';

vi.mock('./site.config', () => ({
  site: { name: 'TAKTIS', url: 'https://taktis.pages.dev', whatsapp: '6287870851641', bookingUrl: null, formUrl: null, contactEmail: null, turnstileSiteKey: null, locale: 'id-ID' },
}));
vi.mock('./lib/analytics', () => ({ track: vi.fn(), setConsent: vi.fn() }));
// The real Head needs the provider vite-react-ssg adds at start-up; scripts/check-build.mjs checks the tags per page.
vi.mock('./seo/Head', () => ({ Head: () => null }));

import { routes } from './routes';

const scrollTo = vi.fn();
beforeEach(() => {
  localStorage.clear();
  scrollTo.mockClear();
  window.scrollTo = scrollTo as unknown as typeof window.scrollTo;
});

const mount = (path: string) => render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
const h1 = () => screen.getAllByRole('heading', { level: 1 });
const mainNav = () => screen.getByRole('navigation', { name: /utama/i });

const expected: [string, string][] = [
  ['/', content.hero.title],
  ['/layanan', content.sections.services.title],
  ['/solusi', content.sectorsSection.title],
  ['/solusi/fnb-retail', content.sectors[0].title],
  ['/solusi/sekolah-pelatihan', content.sectors.find((s) => s.id === 'sekolah-pelatihan')!.title],
  ['/paket', content.sections.plans.title],
  ['/studi-kasus', content.caseStudy.title],
  ['/tentang', content.about.title],
  ['/kontak', content.contact.title],
];

describe('routes', () => {
  it.each(expected)('%s shows exactly one h1 and the shared header and footer', (path, title) => {
    mount(path);
    expect(h1()).toHaveLength(1);
    expect(h1()[0]).toHaveTextContent(title);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('splits the content: services, plans with FAQ, and the form each live on their own page', () => {
    const home = mount('/');
    expect(home.container.querySelector('section#cara-kerja')).not.toBeNull();
    expect(home.container.querySelector('section#layanan')).toBeNull();
    expect(home.container.querySelector('section#paket')).toBeNull();
    home.unmount();

    const paket = mount('/paket');
    expect(paket.container.querySelector('section#paket')).not.toBeNull();
    expect(paket.container.querySelector('section#faq')).not.toBeNull();
    expect(paket.container.querySelector('section#kontak')).toBeNull();
    paket.unmount();

    mount('/kontak');
    expect(screen.getByLabelText(content.contact.form.name)).toBeRequired();
  });

  it.each(expected.filter(([p]) => p !== '/kontak'))('%s ends with the call-to-action bar', (path) => {
    mount(path);
    expect(screen.getByRole('region', { name: content.cta.title })).toBeInTheDocument();
  });

  it('does not repeat the call-to-action bar on the contact page, which is the action itself', () => {
    mount('/kontak');
    expect(screen.queryByRole('region', { name: content.cta.title })).toBeNull();
  });

  it('moves between pages from the nav, scrolls to the top and keeps the page title in the h1', () => {
    mount('/');
    fireEvent.click(within(mainNav()).getByRole('link', { name: content.ui.nav[3] }));
    expect(h1()[0]).toHaveTextContent(content.sections.plans.title);
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));
  });

  it('keeps the chosen language when moving to another page', () => {
    mount('/');
    fireEvent.click(screen.getByRole('button', { name: 'English' }));
    fireEvent.click(within(mainNav()).getByRole('link', { name: contentEn.ui.nav[1] }));
    expect(h1()[0]).toHaveTextContent(contentEn.sections.services.title);
  });

  it('sends the plan buttons to the contact page', () => {
    mount('/paket');
    const ask = screen.getAllByRole('link', { name: /tanya paket/i })[0];
    expect(ask).toHaveAttribute('href', '/kontak');
  });

  it('renders every sector page with one h1, its modules and the sector-specific WhatsApp link', () => {
    content.sectors.forEach((sector) => {
      const view = mount(`/solusi/${sector.id}`);
      expect(h1()).toHaveLength(1);
      expect(h1()[0]).toHaveTextContent(sector.title);
      expect(screen.getByText(sector.scenario.title)).toBeInTheDocument();
      sector.pain.forEach((p) => expect(screen.getByText(p)).toBeInTheDocument());
      const wa = screen.getAllByRole('link', { name: /whatsapp/i }).find((a) => a.getAttribute('href')?.includes(encodeURIComponent(sector.waMessage)));
      expect(wa).toBeDefined();
      expect(view.container.querySelector('a[href="/kontak?sektor=' + sector.id + '"]')).not.toBeNull();
      view.unmount();
    });
  });

  it('shows the three start-from plans on a sector page', () => {
    mount('/solusi/riset');
    content.plans.forEach((p) => expect(screen.getByText(p.priceFrom)).toBeInTheDocument());
  });

  it('links the homepage sector picker to the sector pages', () => {
    const home = mount('/');
    content.sectors.forEach((s) => expect(home.container.querySelector(`#pilih-bidang a[href="/solusi/${s.id}"]`)).not.toBeNull());
  });
});
