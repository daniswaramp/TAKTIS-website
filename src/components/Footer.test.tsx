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
    instagramUrl: 'https://instagram.com/taktis.solution/',
    linkedinUrl: null,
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

  it('links Instagram to the TAKTIS account in a new tab', () => {
    render(
      <MemoryRouter>
        <ConsentProvider>
          <Footer />
        </ConsentProvider>
      </MemoryRouter>,
    );
    const link = screen.getByRole('link', { name: 'Instagram' });
    expect(link).toHaveAttribute('href', 'https://instagram.com/taktis.solution/');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link).not.toHaveAttribute('aria-disabled');
  });

  it('shows the LinkedIn icon that does nothing until its URL is set', () => {
    render(
      <MemoryRouter>
        <ConsentProvider>
          <Footer />
        </ConsentProvider>
      </MemoryRouter>,
    );
    const link = screen.getByRole('link', { name: 'LinkedIn' });
    expect(link).toHaveAttribute('aria-disabled', 'true');
    expect(link).not.toHaveAttribute('target');
    expect(fireEvent.click(link)).toBe(false);
  });
});
