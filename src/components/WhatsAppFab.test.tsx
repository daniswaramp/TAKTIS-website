import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { content } from '../content';

vi.mock('../site.config', () => ({
  site: { name: 'TAKTIS', url: 'https://taktis.pages.dev', whatsapp: '6287870851641', bookingUrl: null, formUrl: null, contactEmail: null, turnstileSiteKey: null, locale: 'id-ID' },
}));
vi.mock('../lib/analytics', () => ({ track: vi.fn(), setConsent: vi.fn() }));

import { track } from '../lib/analytics';
import { WhatsAppFab } from './WhatsAppFab';

beforeEach(() => vi.mocked(track).mockClear());

describe('WhatsAppFab', () => {
  it('is a safe WhatsApp link that only shows on small screens', () => {
    render(<WhatsAppFab />);
    const link = screen.getByRole('link', { name: content.contact.labels.whatsapp });
    expect(link.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/6287870851641\?text=/);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link.className).toContain('md:hidden');
  });

  it('shows the WhatsApp logo next to the label', () => {
    render(<WhatsAppFab />);
    expect(screen.getByRole('link').querySelector('svg[aria-hidden="true"]')).not.toBeNull();
  });

  it('tracks the click without personal data', () => {
    render(<WhatsAppFab />);
    fireEvent.click(screen.getByRole('link'));
    expect(track).toHaveBeenCalledWith('whatsapp_clicked', { where: 'fab' });
  });
});
