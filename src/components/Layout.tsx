import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { LangProvider, useContent } from '../i18n';
import { useSpotlight } from '../lib/useSpotlight';
import { AssistantWidget } from './AssistantWidget';
import { ConsentBanner } from './ConsentBanner';
import { Footer } from './Footer';
import { GlyphBackground } from './GlyphBackground';
import { Header } from './Header';
import { WhatsAppFab } from './WhatsAppFab';

// A new page opens at the top with focus on its content, as a full page load would.
function useRouteChange(pathname: string) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname]);
}

function Shell() {
  const c = useContent();
  const { pathname } = useLocation();
  useRouteChange(pathname);
  useSpotlight();
  return (
    <>
      <GlyphBackground />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-g2-sm focus:bg-white focus:px-3 focus:py-2">
        {c.ui.skip}
      </a>
      <Header />
      <main key={pathname} id="main" tabIndex={-1} className="page-enter relative outline-none">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
      <AssistantWidget />
      <ConsentBanner />
    </>
  );
}

export function Layout() {
  return (
    <LangProvider>
      <Shell />
    </LangProvider>
  );
}
