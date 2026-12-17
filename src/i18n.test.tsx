import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Header } from './components/Header';
import { content } from './content';
import { contentEn } from './content.en';
import { LangProvider } from './i18n';
import { Hero } from './sections/Hero';
import { leaks } from './testing/forbidden';

const shape = (v: unknown): unknown =>
  Array.isArray(v)
    ? v.map(shape)
    : v && typeof v === 'object'
      ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)]))
      : typeof v;

beforeEach(() => {
  localStorage.clear();
  document.documentElement.lang = 'id';
});

describe('English content', () => {
  it('has the same structure as the Indonesian content', () => {
    expect(shape(contentEn)).toEqual(shape(content));
  });

  it('keeps module codes, colors and icons', () => {
    expect(contentEn.modules.map((m) => [m.code, m.fill, m.stroke, m.icon])).toEqual(
      content.modules.map((m) => [m.code, m.fill, m.stroke, m.icon]),
    );
  });

  it('shows the starting prices in English form', () => {
    expect(contentEn.plans.map((p) => [p.priceFrom, p.price, p.priceNote])).toEqual([
      ['Start from IDR 99,000', 'IDR 99,000', 'No monthly fee'],
      ['Start from IDR 499,000', 'IDR 499,000', 'No monthly fee'],
      ['Start from IDR 1,499,000', 'IDR 1,499,000', '+ IDR 99,000/mo'],
      ['Start from IDR 3,999,000', 'IDR 3,999,000', '+ IDR 249,000/mo'],
      ['', '', ''],
    ]);
  });

  it('no longer advertises the monthly retainer price anywhere', () => {
    expect(JSON.stringify(contentEn)).not.toMatch(/400K|retainer/i);
  });

  it('contains no confidential terms', () => {
    expect(leaks(JSON.stringify(contentEn))).toEqual([]);
  });
});

describe('language switcher', () => {
  const setup = () =>
    render(
      <MemoryRouter>
        <LangProvider>
          <Header />
          <Hero />
        </LangProvider>
      </MemoryRouter>,
    );

  it('starts in Indonesian', () => {
    setup();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(content.hero.title);
    expect(screen.getByRole('button', { name: 'English' })).toHaveTextContent('ID');
  });

  it('switches to English, updates html lang and remembers the choice', () => {
    setup();
    fireEvent.click(screen.getByRole('button', { name: 'English' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(contentEn.hero.title);
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem('taktis-lang')).toBe('en');
    expect(screen.getByRole('link', { name: contentEn.ui.nav[1] })).toHaveAttribute('href', '/layanan');
    fireEvent.click(screen.getByRole('button', { name: 'Bahasa Indonesia' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(content.hero.title);
    expect(document.documentElement.lang).toBe('id');
  });

  it('swaps the words in place with a short fade, without a page-wide transition', () => {
    const vt = vi.fn();
    (document as Document & { startViewTransition?: unknown }).startViewTransition = vt;
    setup();
    const heading = screen.getByRole('heading', { level: 1 });
    fireEvent.click(screen.getByRole('button', { name: 'English' }));
    expect(vt).not.toHaveBeenCalled();
    expect(screen.getByRole('heading', { level: 1 })).toBe(heading);
    expect(heading).toHaveTextContent(contentEn.hero.title);
    expect(document.documentElement.dataset.langSwap).toBe('');
    Reflect.deleteProperty(document, "startViewTransition");
  });

  it('restores a saved English choice on load', () => {
    localStorage.setItem('taktis-lang', 'en');
    setup();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(contentEn.hero.title);
  });
});
