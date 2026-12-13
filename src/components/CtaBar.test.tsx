import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { content } from '../content';

vi.mock('../site.config', () => ({
  site: { name: 'TAKTIS', url: 'https://taktis.pages.dev', whatsapp: '6287870851641', bookingUrl: null, formUrl: null, contactEmail: null, turnstileSiteKey: null, locale: 'id-ID' },
}));
vi.mock('../lib/analytics', () => ({ track: vi.fn(), setConsent: vi.fn() }));

import { track } from '../lib/analytics';
import { CtaBar } from './CtaBar';

beforeEach(() => vi.mocked(track).mockClear());

const setup = () =>
  render(
    <MemoryRouter>
      <CtaBar />
    </MemoryRouter>,
  );

describe('CtaBar', () => {
  it('is a labelled region with a heading and short text', () => {
    setup();
    expect(screen.getByRole('region', { name: content.cta.title })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: content.cta.title })).toBeInTheDocument();
    expect(screen.getByText(content.cta.text)).toBeInTheDocument();
  });

  it('offers WhatsApp (safe link, logo, tracked) as the main action', () => {
    setup();
    const wa = screen.getByRole('link', { name: content.contact.labels.whatsapp });
    expect(wa.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/6287870851641\?text=/);
    expect(wa).toHaveAttribute('target', '_blank');
    expect(wa).toHaveAttribute('rel', 'noopener noreferrer');
    expect(wa.querySelector('svg[aria-hidden="true"]')).not.toBeNull();
    fireEvent.click(wa);
    expect(track).toHaveBeenCalledWith('whatsapp_clicked', { where: 'cta' });
  });

  it('offers the question form on the contact page as the second action', () => {
    setup();
    expect(screen.getByRole('link', { name: content.cta.secondary })).toHaveAttribute('href', '/kontak');
  });

  it("swaps in a page's own WhatsApp button so the page shows only one", () => {
    const onClick = vi.fn();
    render(
      <MemoryRouter>
        <CtaBar whatsapp={{ href: 'https://wa.me/6287870851641?text=halo', label: 'Tanya untuk bidang ini', onClick }} />
      </MemoryRouter>,
    );
    expect(screen.queryByRole('link', { name: content.contact.labels.whatsapp })).toBeNull();
    const wa = screen.getByRole('link', { name: 'Tanya untuk bidang ini' });
    expect(wa).toHaveAttribute('href', 'https://wa.me/6287870851641?text=halo');
    fireEvent.click(wa);
    expect(onClick).toHaveBeenCalled();
  });
});
