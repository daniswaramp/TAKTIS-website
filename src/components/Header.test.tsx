import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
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
  document.documentElement.lang = 'id';
});

afterEach(() => {
  vi.restoreAllMocks();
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

  it('switches the language via the compact desktop toggle button', () => {
    setup();
    const toggle = screen.getByRole('button', { name: 'English' });
    expect(toggle).toHaveAttribute('id', 'lang-toggle-btn');
    expect(toggle).toHaveTextContent('ID');
    fireEvent.click(toggle);
    expect(toggle).toHaveTextContent('EN');
    expect(toggle).toHaveAttribute('aria-label', 'Bahasa Indonesia');
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem('taktis-lang')).toBe('en');
    fireEvent.click(toggle);
    expect(toggle).toHaveTextContent('ID');
    expect(toggle).toHaveAttribute('aria-label', 'English');
    expect(document.documentElement.lang).toBe('id');
  });

  it('keeps the two-button language switcher inside the mobile menu', () => {
    setup();
    fireEvent.click(screen.getByRole('button', { name: content.ui.menu }));
    const panel = document.getElementById('mobile-menu-panel')!;
    const idBtn = within(panel).getByRole('button', { name: 'Bahasa Indonesia' });
    const enBtn = within(panel).getByRole('button', { name: 'English' });
    expect(idBtn).toHaveAttribute('aria-pressed', 'true');
    expect(enBtn).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(enBtn);
    expect(idBtn).toHaveAttribute('aria-pressed', 'false');
    expect(enBtn).toHaveAttribute('aria-pressed', 'true');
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
    expect(cta).toHaveAttribute('id', 'header-cta-kontak');
    expect(cta).toHaveAttribute('href', '/kontak');
    expect(cta).not.toHaveClass('cta-docked-hidden');
  });

  it('hides #header-cta-kontak on /kontak and shows it on non-home pages', () => {
    const kontak = setup('/kontak');
    expect(document.getElementById('header-cta-kontak')).toHaveClass('cta-docked-hidden');
    kontak.unmount();

    setup('/paket');
    expect(document.getElementById('header-cta-kontak')).not.toHaveClass('cta-docked-hidden');
  });

  it('syncs #header-cta-kontak and #hero-cta-secondary visibility on / scroll and cleans up on unmount', () => {
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      cb(0);
      return 1;
    });
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});

    let heroTop = 200;
    let bottomTop = 1200;
    let bottomBottom = 1260;

    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      if (this.id === 'hero-cta-secondary') {
        return { top: heroTop, bottom: heroTop + 44 } as DOMRect;
      }
      if (this.id === 'home-bottom-cta-kontak') {
        return { top: bottomTop, bottom: bottomBottom } as DOMRect;
      }
      return { top: 0, bottom: 0, left: 0, right: 0, width: 0, height: 0 } as DOMRect;
    });

    const { container, unmount } = render(
      <MemoryRouter initialEntries={['/']}>
        <ThemeProvider>
          <LangProvider>
            <Header />
            <a id="hero-cta-secondary" href="/kontak">
              Hero CTA
            </a>
            <a id="home-bottom-cta-kontak" href="/kontak">
              Bottom CTA
            </a>
          </LangProvider>
        </ThemeProvider>
      </MemoryRouter>,
    );

    const headerCta = container.querySelector('#header-cta-kontak')!;
    const heroCta = container.querySelector('#hero-cta-secondary')!;

    // Initial state on / with hero visible below header
    expect(headerCta).toHaveClass('cta-docked-hidden');
    expect(heroCta).not.toHaveClass('cta-handed-off');

    // Scroll past hero CTA while bottom CTA is still below viewport
    heroTop = 40;
    fireEvent.scroll(window);
    expect(headerCta).not.toHaveClass('cta-docked-hidden');
    expect(heroCta).toHaveClass('cta-handed-off');

    // Bottom CTA scrolls into view -> header CTA docks hidden again
    bottomTop = 400;
    bottomBottom = 460;
    fireEvent.scroll(window);
    expect(headerCta).toHaveClass('cta-docked-hidden');
    expect(heroCta).toHaveClass('cta-handed-off');

    unmount();
    expect(heroCta).not.toHaveClass('cta-handed-off');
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

  it('morphs the menu icon and keeps the panel while it animates closed', () => {
    setup();
    const btn = screen.getByRole('button', { name: content.ui.menu });
    const icon = btn.querySelector('.menu-toggle-icon')!;
    expect(icon).toHaveAttribute('data-open', 'false');
    fireEvent.click(btn);
    expect(icon).toHaveAttribute('data-open', 'true');
    vi.useFakeTimers();
    fireEvent.click(screen.getByRole('button', { name: content.ui.menuClose }));
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    expect(document.getElementById('mobile-menu-panel')).toHaveAttribute('data-closing', 'true');
    act(() => {
      vi.advanceTimersByTime(250);
    });
    expect(document.getElementById('mobile-menu-panel')).toBeNull();
    vi.useRealTimers();
  });
});
