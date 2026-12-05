import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { content } from '../content';
import { pages } from '../lib/pages';

vi.mock('../site.config', () => ({
  site: { name: 'TAKTIS', url: 'https://taktis.pages.dev', whatsapp: '6287870851641', bookingUrl: null, formUrl: null, contactEmail: null, turnstileSiteKey: null, locale: 'id-ID' },
}));

import { Footer } from './Footer';

describe('Footer', () => {
  it('lists every page so visitors can jump anywhere', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );
    const nav = screen.getByRole('navigation', { name: content.ui.footerNavLabel });
    const links = within(nav).getAllByRole('link');
    expect(links.map((l) => l.getAttribute('href'))).toEqual(pages.map((p) => p.path));
    expect(links.map((l) => l.textContent)).toEqual(content.ui.nav);
  });

  it('keeps the WhatsApp link', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: 'WhatsApp' }).getAttribute('href')).toMatch(/^https:\/\/wa\.me\//);
  });
});
