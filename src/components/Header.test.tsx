import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { content } from '../content';
import { LangProvider } from '../i18n';
import { pages } from '../lib/pages';
import { ThemeProvider } from '../lib/theme';
import { Header } from './Header';

const setup = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <ThemeProvider>
        <LangProvider>
          <Header />
        </LangProvider>
      </ThemeProvider>
    </MemoryRouter>,
  );

const mainNav = () => screen.getByRole('navigation', { name: /utama/i });
const topPaths = pages.filter((p) => content.ui.navTopLinks.includes(p.id as (typeof content.ui.navTopLinks)[number])).map((p) => p.path);

beforeEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove('dark');
});

describe('Header', () => {
  it('links to top nav pages in order', () => {
    setup();
    const links = within(mainNav()).getAllByRole('link');
    expect(links.map((a) => a.getAttribute('href'))).toEqual(topPaths);
  });

  it('marks only the current page', () => {
    setup('/paket');
    const current = within(mainNav())
      .getAllByRole('link')
      .filter((a) => a.getAttribute('aria-current') === 'page');
    expect(current).toHaveLength(1);
    expect(current[0]).toHaveAttribute('href', '/paket');
  });

  it('switches the language and persists accessibility state', () => {
    setup();
    const group = screen.getByRole('group', { name: content.ui.switchLabel });
    expect(group).toHaveAttribute('data-active', 'id');
    fireEvent.click(screen.getByRole('button', { name: 'English' }));
    expect(group).toHaveAttribute('data-active', 'en');
    expect(screen.getByRole('button', { name: 'English' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Bahasa Indonesia' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('toggles dark/light mode when the theme button is clicked', () => {
    setup();
    const toggle = screen.getByRole('button', { name: content.ui.themeLabel });
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    fireEvent.click(toggle);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('taktis-theme')).toBe('dark');
  });

  it('has a desktop CTA linking to /kontak', () => {
    setup();
    const cta = screen.getByRole('link', { name: content.ui.menuCta });
    expect(cta).toHaveAttribute('href', '/kontak');
  });

  it('toggles the mobile menu, closes on Escape and after choosing a page', () => {
    setup();
    const btn = screen.getByRole('button', { name: content.ui.menu });
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(btn);
    fireEvent.click(within(mainNav()).getByRole('link', { name: content.ui.nav[1] }));
    expect(btn).toHaveAttribute('aria-expanded', 'false');
  });

  it('applies scrolled glass class once the page is scrolled', () => {
    setup();
    const header = screen.getByRole('banner');
    expect(header).not.toHaveClass('is-scrolled');
    Object.defineProperty(window, 'scrollY', { value: 40, configurable: true });
    fireEvent.scroll(window);
    expect(header).toHaveClass('is-scrolled');
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
  });
});
