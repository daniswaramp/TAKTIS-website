import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { LangProvider, useContent } from '../i18n';
import { ThemeProvider } from '../lib/theme';
import { BackToTop } from './BackToTop';
import { ConsentBanner, ConsentProvider } from './ConsentBanner';
import { Footer } from './Footer';
import { Header } from './Header';
import { ScrollProgress } from './ScrollProgress';
import { TopographyBackground } from './TopographyBackground';

function useRouteChange(pathname: string) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (document.documentElement.dataset.vt !== 'morph') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname]);
}

function Shell() {
  const c = useContent();
  const { pathname } = useLocation();
  useRouteChange(pathname);

  return (
    <div className="flex min-h-screen flex-col">
      <TopographyBackground />
      <ScrollProgress />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-accentForeground"
      >
        {c.ui.skip}
      </a>
      <Header />
      <main key={pathname} id="main" tabIndex={-1} className="relative flex-grow pt-16 outline-none">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
      <ConsentBanner />
    </div>
  );
}

export function Layout() {
  return (
    <ThemeProvider>
      <LangProvider>
        <ConsentProvider>
          <Shell />
        </ConsentProvider>
      </LangProvider>
    </ThemeProvider>
  );
}
