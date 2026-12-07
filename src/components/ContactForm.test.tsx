import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { content } from '../content';
import { ContactForm } from './ContactForm';

const f = content.contact.form;

async function fillValid(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(f.name), 'Budi Santoso');
  await user.type(screen.getByLabelText(f.email), 'budi@example.com');
  await user.type(screen.getByLabelText(f.phone), '081234567890');
  await user.type(screen.getByLabelText(f.message), 'Berapa biaya modul stok?');
}

afterEach(() => vi.unstubAllGlobals());

describe('ContactForm', () => {
  it('marks all four fields as required', () => {
    render(<ContactForm />);
    for (const label of [f.name, f.email, f.phone, f.message]) {
      expect(screen.getByLabelText(label)).toBeRequired();
    }
  });

  it('shows an error per empty field and does not call the API', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.click(screen.getByRole('button', { name: f.submit }));
    expect(screen.getAllByText(f.errors.required)).toHaveLength(4);
    expect(screen.getByLabelText(f.name)).toHaveAccessibleDescription(f.errors.required);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('flags an invalid email', async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(screen.getByLabelText(f.email), 'budi@');
    await user.click(screen.getByRole('button', { name: f.submit }));
    expect(screen.getByLabelText(f.email)).toHaveAccessibleDescription(f.errors.email);
  });

  it('posts the details to /api/contact and confirms', async () => {
    const fetchMock = vi.fn(async () => Response.json({ ok: true }));
    vi.stubGlobal('fetch', fetchMock);
    const user = userEvent.setup();
    render(<ContactForm />);
    await fillValid(user);
    await user.click(screen.getByRole('button', { name: f.submit }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(f.success));
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('/api/contact');
    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toMatchObject({
      name: 'Budi Santoso',
      email: 'budi@example.com',
      phone: '081234567890',
      message: 'Berapa biaya modul stok?',
      lang: 'id',
      website: '',
    });
    expect(screen.getByLabelText(f.name)).toHaveValue('');
  });

  it('keeps the typed text and shows an error when sending fails', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ ok: false }, { status: 500 })));
    const user = userEvent.setup();
    render(<ContactForm />);
    await fillValid(user);
    await user.click(screen.getByRole('button', { name: f.submit }));
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent(f.failed));
    expect(screen.getByLabelText(f.message)).toHaveValue('Berapa biaya modul stok?');
  });

  it('hides the honeypot from people and screen readers', () => {
    const { container } = render(<ContactForm />);
    const trap = container.querySelector('input[name="website"]') as HTMLInputElement;
    expect(trap).not.toBeNull();
    expect(trap.tabIndex).toBe(-1);
    expect(trap.closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it('offers every sector plus "other", optional, and sends the chosen one', async () => {
    const fetchMock = vi.fn(async () => Response.json({ ok: true }));
    vi.stubGlobal('fetch', fetchMock);
    const user = userEvent.setup();
    render(<ContactForm />);
    const select = screen.getByLabelText(f.sector.label);
    expect(select).not.toBeRequired();
    expect(screen.getAllByRole('option')).toHaveLength(content.sectors.length + 2);
    await user.selectOptions(select, 'eksportir');
    await fillValid(user);
    await user.click(screen.getByRole('button', { name: f.submit }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(f.success));
    const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(JSON.parse(init.body as string)).toMatchObject({ sector: 'eksportir' });
  });

  it('preselects the sector from the ?sektor= link on a sector page', async () => {
    window.history.pushState({}, '', '/kontak?sektor=riset');
    render(<ContactForm />);
    await waitFor(() => expect(screen.getByLabelText(f.sector.label)).toHaveValue('riset'));
    window.history.pushState({}, '', '/');
  });
});
