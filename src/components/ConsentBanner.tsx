import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../i18n';
import { setConsent } from '../lib/analytics';

const KEY = 'taktis-consent';

type ConsentContextValue = {
  visible: boolean;
  openBanner: () => void;
  closeBanner: () => void;
};

const ConsentContext = createContext<ConsentContextValue>({
  visible: false,
  openBanner: () => {},
  closeBanner: () => {},
});

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'granted' || saved === 'accepted') setConsent(true);
      else if (saved === null) {
        const id = window.setTimeout(() => setVisible(true), 600);
        return () => window.clearTimeout(id);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const openBanner = useCallback(() => setVisible(true), []);
  const closeBanner = useCallback(() => setVisible(false), []);

  return <ConsentContext.Provider value={{ visible, openBanner, closeBanner }}>{children}</ConsentContext.Provider>;
}

export function useConsentBanner() {
  return useContext(ConsentContext);
}

export function ConsentBanner() {
  const { visible, closeBanner } = useConsentBanner();
  const { consent } = useContent().ui;

  const choose = (granted: boolean) => {
    try {
      localStorage.setItem(KEY, granted ? 'granted' : 'denied');
    } catch {
      /* ignore */
    }
    setConsent(granted);
    closeBanner();
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={consent.aria}
      className="surface-card outer-squircle panel-enter fixed bottom-6 left-6 right-6 z-50 p-5 shadow-elevated md:left-auto md:right-6 md:max-w-sm"
    >
      <p className="mb-4 text-sm leading-relaxed text-bodyText">
        {consent.text}{' '}
        <Link to="/privasi" className="text-foreground underline hover-text">
          {consent.privacyLink}
        </Link>{' '}
        &amp;{' '}
        <Link to="/cookie" className="text-foreground underline hover-text">
          {consent.cookieLink}
        </Link>
        .
      </p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => choose(true)}
          className="btn-tactile min-h-[44px] flex-1 rounded-full bg-accent px-4 text-sm font-medium text-accentForeground hover-accent"
        >
          {consent.accept}
        </button>
        <button
          type="button"
          onClick={() => choose(false)}
          className="btn-tactile min-h-[44px] flex-1 rounded-full bg-surfaceTint px-4 text-sm font-medium text-muted hover-text"
        >
          {consent.decline}
        </button>
      </div>
    </div>
  );
}
