import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { content } from './content';
import { contentEn } from './content.en';
import { Header } from './components/Header';
import { LangProvider } from './i18n';
import { Hero } from './sections/Hero';
import { leaks } from './testing/forbidden';

const shape = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v;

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
  it('shows the agreed prices in English form', () => {
    expect(contentEn.plans.map((p) => p.priceFrom)).toEqual(['From IDR 499K', 'From IDR 1.999M', 'From IDR 3.999M']);
  });
  it('no longer advertises the monthly retainer price anywhere', () => {
    expect(JSON.stringify(contentEn)).not.toMatch(/400K|retainer/i);
  });
  it('contains no confidential terms', () => {
    expect(leaks(JSON.stringify(contentEn))).toEqual([]);
  });
  it('has no numbers in the app-screen mockup text, in either language', () => {
    expect(JSON.stringify(content.caseStudy.screens)).not.toMatch(/\d/);
    expect(JSON.stringify(contentEn.caseStudy.screens)).not.toMatch(/\d/);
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
    expect(screen.getByRole('button', { name: 'Bahasa Indonesia' })).toHaveAttribute('aria-pressed', 'true');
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

  it('restores a saved English choice on load', () => {
    localStorage.setItem('taktis-lang', 'en');
    setup();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(contentEn.hero.title);
  });
});
