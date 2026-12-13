import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { content } from '../content';

const mockSite = vi.hoisted(() => ({
  name: 'TAKTIS',
  url: 'https://taktis.pages.dev',
  whatsapp: '6287870851641',
  bookingUrl: null as string | null,
  formUrl: null as string | null,
  contactEmail: null,
  turnstileSiteKey: null as string | null,
  locale: 'id-ID',
}));
vi.mock('../site.config', () => ({ site: mockSite }));
vi.mock('../lib/analytics', () => ({ track: vi.fn(), setConsent: vi.fn() }));

import { track } from '../lib/analytics';
import { Contact } from './Contact';

beforeEach(() => {
  vi.mocked(track).mockClear();
  mockSite.bookingUrl = null;
  mockSite.formUrl = null;
});

describe('Contact', () => {
  it('shows only WhatsApp when booking and form are unset', () => {
    const { container } = render(<Contact />);
    expect(container.querySelector('section#kontak')).not.toBeNull();
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });

  it('shows WhatsApp, booking, form in order with safe rel and tracks clicks', () => {
    mockSite.bookingUrl = 'https://cal.example/book';
    mockSite.formUrl = 'https://forms.example/f';
    render(<Contact />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(3);
    links.forEach((l) => {
      expect(l).toHaveAttribute('rel', 'noopener noreferrer');
      expect(l).toHaveAttribute('target', '_blank');
    });
    expect(links[1]).toHaveAttribute('href', 'https://cal.example/book');
    expect(links[2]).toHaveAttribute('href', 'https://forms.example/f');
    links.forEach((l) => fireEvent.click(l));
    expect(vi.mocked(track).mock.calls.map((c) => c[0])).toEqual(['whatsapp_clicked', 'booking_clicked', 'form_clicked']);
  });

  it('puts the WhatsApp logo on the WhatsApp button only', () => {
    mockSite.bookingUrl = 'https://cal.example/book';
    render(<Contact />);
    const links = screen.getAllByRole('link');
    expect(links[0].querySelector('svg[aria-hidden="true"]')).not.toBeNull();
    expect(links[1].querySelector('svg')).toBeNull();
  });

  it('shows the question form with four required fields', () => {
    render(<Contact />);
    const f = content.contact.form;
    for (const label of [f.name, f.email, f.phone, f.message]) {
      expect(screen.getByLabelText(label)).toBeRequired();
    }
    expect(screen.getByRole('button', { name: f.submit })).toBeVisible();
  });

  it('shows the privacy note', () => {
    render(<Contact />);
    expect(screen.getByText(content.contact.privacyNote)).toBeVisible();
  });

  it('ignores a javascript: booking URL', () => {
    mockSite.bookingUrl = 'javascript:alert(1)';
    render(<Contact />);
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });

  it('puts the question form first and keeps WhatsApp as a secondary option', () => {
    const { container } = render(<Contact />);
    const form = container.querySelector('form');
    const wa = screen.getByRole('link', { name: content.contact.labels.whatsapp });
    expect(form).not.toBeNull();
    expect(form!.compareDocumentPosition(wa) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(wa).not.toHaveAttribute('data-cta-primary');
  });
});
