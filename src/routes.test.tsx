import { fireEvent, render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { content } from './content';
import { contentEn } from './content.en';
import { MODULE_DEMOS_ID } from './data/moduleDemos';

vi.mock('./site.config', () => ({
  site: {
    name: 'TAKTIS',
    url: 'https://taktis.pages.dev',
    whatsapp: '6287870851641',
    bookingUrl: null,
    formUrl: null,
    contactEmail: null,
    turnstileSiteKey: null,
    locale: 'id-ID',
  },
}));
vi.mock('./lib/analytics', () => ({ track: vi.fn(), setConsent: vi.fn() }));
vi.mock('./seo/Head', () => ({ Head: () => null }));

import { routes } from './routes';

const scrollTo = vi.fn();
beforeEach(() => {
  localStorage.clear();
  scrollTo.mockClear();
  window.scrollTo = scrollTo as unknown as typeof window.scrollTo;
});

const mount = (path: string) =>
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
const h1 = () => screen.getAllByRole('heading', { level: 1 });
const mainNav = () => screen.getByRole('navigation', { name: /utama/i });

const expected: [string, string][] = [
  ['/', content.hero.title],
  ['/layanan', content.sections.services.title],
  ['/layanan/01', MODULE_DEMOS_ID['01'].title],
  ['/layanan/02', MODULE_DEMOS_ID['02'].title],
  ['/layanan/03', MODULE_DEMOS_ID['03'].title],
  ['/layanan/04', MODULE_DEMOS_ID['04'].title],
  ['/layanan/05', MODULE_DEMOS_ID['05'].title],
  ['/layanan/06', MODULE_DEMOS_ID['06'].title],
  ['/layanan/07', MODULE_DEMOS_ID['07'].title],
  ['/solusi', content.sections.sectors.solusiTitle],
  ['/solusi/fnb-retail', content.sectors[0].title],
  ['/paket', content.sections.plans.title],
  ['/studi-kasus', content.caseStudy.title],
  ['/tentang', content.about.title],
  ['/kontak', content.contact.title],
  ['/privasi', content.legal.privasi.title],
  ['/syarat', content.legal.syarat.title],
  ['/cookie', content.legal.cookie.title],
  ['/hapus-data', content.legal['hapus-data'].title],
];

describe('routes', () => {
  it.each(expected)('%s shows exactly one h1 and the shared header and footer', (path, title) => {
    mount(path);
    expect(h1()).toHaveLength(1);
    expect(h1()[0]).toHaveTextContent(title);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('home page renders full overview and /paket renders Plans + FAQ', () => {
    const home = mount('/');
    expect(home.container.querySelector('section#cara-kerja')).not.toBeNull();
    expect(home.container.querySelector('section#paket')).not.toBeNull();
    expect(home.container.querySelector('section#faq')).not.toBeNull();
    home.unmount();

    const paket = mount('/paket');
    expect(paket.container.querySelector('section#paket')).not.toBeNull();
    expect(paket.container.querySelector('section#faq')).not.toBeNull();
    paket.unmount();

    mount('/kontak');
    expect(screen.getByLabelText(new RegExp(content.contact.form.name))).toBeRequired();
  });

  it('moves between pages from the nav, scrolls to the top and keeps page title in h1', () => {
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

  it('sends plan buttons to /kontak', () => {
    mount('/paket');
    const ask = screen.getByRole('link', { name: content.plans.find((p) => p.id === 'starter')!.cta });
    expect(ask).toHaveAttribute('href', '/kontak');
  });
});
