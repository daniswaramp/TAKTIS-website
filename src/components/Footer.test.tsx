import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { content } from '../content';
import { legalPages } from '../lib/pages';
import { ConsentBanner, ConsentProvider } from './ConsentBanner';
import { Footer } from './Footer';

vi.mock('../site.config', () => ({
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

describe('Footer', () => {
  it('lists site map routes and legal privacy routes', () => {
    render(
      <MemoryRouter>
        <ConsentProvider>
          <Footer />
        </ConsentProvider>
      </MemoryRouter>,
    );
    const nav = screen.getByRole('navigation', { name: content.ui.footerNavLabel });
    const links = within(nav).getAllByRole('link');
    expect(links.map((l) => l.getAttribute('href'))).toEqual([
      '/layanan',
      '/solusi',
      '/paket',
      '/studi-kasus',
      '/tentang',
      '/kontak',
    ]);
    legalPages.forEach((lp) => {
      expect(
        screen.getAllByRole('link').some((a) => a.getAttribute('href') === lp.path),
      ).toBe(true);
    });
  });

  it('keeps the WhatsApp link and reopens cookie settings on click', () => {
    render(
      <MemoryRouter>
        <ConsentProvider>
          <Footer />
          <ConsentBanner />
        </ConsentProvider>
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: 'WhatsApp' }).getAttribute('href')).toMatch(/^https:\/\/wa\.me\//);
    fireEvent.click(screen.getByRole('button', { name: content.ui.cookieSettings }));
    expect(screen.getByRole('region', { name: content.ui.consent.aria })).toBeInTheDocument();
  });

  it('shows Instagram and LinkedIn icons that do nothing until their URLs are set', () => {
    render(
      <MemoryRouter>
        <ConsentProvider>
          <Footer />
        </ConsentProvider>
      </MemoryRouter>,
    );
    ['Instagram', 'LinkedIn'].forEach((name) => {
      const link = screen.getByRole('link', { name });
      expect(link).toHaveAttribute('aria-disabled', 'true');
      expect(link).not.toHaveAttribute('target');
      expect(fireEvent.click(link)).toBe(false);
    });
  });
});
