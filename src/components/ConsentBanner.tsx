import { useEffect, useState } from 'react';
import { setConsent } from '../lib/analytics';
import { useContent } from '../i18n';

const KEY = 'taktis-consent';

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  const { consent } = useContent().ui;

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved === 'granted') setConsent(true);
    else if (saved === null) setVisible(true);
  }, []);

  const choose = (granted: boolean) => {
    localStorage.setItem(KEY, granted ? 'granted' : 'denied');
    setConsent(granted);
    setVisible(false);
  };

  if (!visible) return null;
  return (
    <div role="region" aria-label={consent.aria} className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p className="font-sans text-sm text-body">
          {consent.text}
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => choose(false)} className="rounded-g2-sm border border-border px-4 py-2 font-sans text-sm font-semibold text-deep-navy">
            {consent.decline}
          </button>
          <button type="button" onClick={() => choose(true)} className="rounded-g2-sm bg-logo-teal px-4 py-2 font-sans text-sm font-semibold text-white">
            {consent.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
