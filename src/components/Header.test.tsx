import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { content } from '../content';
import { LangProvider } from '../i18n';
import { pages } from '../lib/pages';
import { Header } from './Header';

const setup = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <LangProvider>
        <Header />
      </LangProvider>
    </MemoryRouter>,
  );
const mainNav = () => screen.getByRole('navigation', { name: /utama/i });

beforeEach(() => localStorage.clear());

describe('Header', () => {
  it('links to every page, in order', () => {
    setup();
    const links = within(mainNav()).getAllByRole('link');
    expect(links.map((a) => a.getAttribute('href'))).toEqual(pages.map((p) => p.path));
    expect(links.map((a) => a.textContent)).toEqual(content.ui.nav);
  });

  it('marks only the current page', () => {
    setup('/paket');
    const current = within(mainNav()).getAllByRole('link').filter((a) => a.getAttribute('aria-current') === 'page');
    expect(current).toHaveLength(1);
    expect(current[0]).toHaveAttribute('href', '/paket');
  });

  it('gives every nav item a decorative glow that appears on hover', () => {
    setup();
    const links = within(mainNav()).getAllByRole('link');
    links.forEach((a) => {
      expect(a.className).toContain('glow-item');
      const aura = a.querySelector('.glow-aura');
      expect(aura).not.toBeNull();
      expect(aura).toHaveAttribute('aria-hidden', 'true');
    });
  });

  it('slides the language thumb and keeps the choice accessible', () => {
    setup();
    const group = screen.getByRole('group', { name: content.ui.switchLabel });
    expect(group).toHaveAttribute('data-active', 'id');
    expect(group.querySelector('.lang-thumb')).not.toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'English' }));
    expect(group).toHaveAttribute('data-active', 'en');
    expect(screen.getByRole('button', { name: 'English' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Bahasa Indonesia' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('shows the WhatsApp logo on the header WhatsApp button', () => {
    setup();
    const wa = screen.getByRole('link', { name: 'WhatsApp' });
    expect(wa.querySelector('svg[aria-hidden="true"]')).not.toBeNull();
  });

  it('adds a consultation button to the mobile menu only', () => {
    setup();
    const cta = screen.getByRole('link', { name: content.ui.menuCta });
    expect(cta).toHaveAttribute('href', '/kontak');
    expect(cta.className).toContain('md:hidden');
  });

  it('toggles the mobile menu, closes on Escape and after choosing a page', () => {
    setup();
    const btn = screen.getByRole('button', { name: /menu/i });
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(btn);
    fireEvent.click(within(mainNav()).getByRole('link', { name: content.ui.nav[1] }));
    expect(btn).toHaveAttribute('aria-expanded', 'false');
  });

  it('gets a shadow once the page is scrolled', () => {
    setup();
    const header = screen.getByRole('banner');
    expect(header).not.toHaveClass('is-scrolled');
    Object.defineProperty(window, 'scrollY', { value: 40, configurable: true });
    fireEvent.scroll(window);
    expect(header).toHaveClass('is-scrolled');
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
  });
});
