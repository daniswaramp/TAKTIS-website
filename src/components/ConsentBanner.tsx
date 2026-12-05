import { useEffect, useState } from 'react';
import { setConsent } from '../lib/analytics';

const KEY = 'taktis-consent';

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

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
    <div role="region" aria-label="Persetujuan analitik" className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p className="font-sans text-sm text-body">
          Kami memakai analitik anonim untuk memahami halaman mana yang berguna. Tombol jadwal dan formulir membuka halaman Google.
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => choose(false)} className="rounded-g2-sm border border-border px-4 py-2 font-sans text-sm font-semibold text-deep-navy">
            Tolak
          </button>
          <button type="button" onClick={() => choose(true)} className="rounded-g2-sm bg-accent-teal px-4 py-2 font-sans text-sm font-semibold text-white">
            Setuju
          </button>
        </div>
      </div>
    </div>
  );
}
