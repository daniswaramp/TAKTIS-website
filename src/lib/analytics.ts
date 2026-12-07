export type EventName =
  | 'cta_clicked'
  | 'whatsapp_clicked'
  | 'booking_clicked'
  | 'form_clicked'
  | 'question_sent'
  | 'plan_viewed'
  | 'faq_opened'
  | 'sector_viewed'
  | 'sector_picked';

type W = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };

let granted = false;
let loaded = false;

const looksPersonal = (v: string | number) => {
  const s = String(v);
  return s.includes('@') || s.replace(/[\s\-+().]/g, '').replace(/\D/g, '').length >= 8;
};

function load() {
  if (loaded) return;
  loaded = true;
  const w = window as W;
  w.dataLayer = w.dataLayer ?? [];
  w.gtag = function () {
    // gtag.js expects the arguments object, not an array
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  const id = import.meta.env.VITE_GA_ID as string | undefined;
  if (!id) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
  w.gtag('js', new Date());
  w.gtag('config', id);
}

export function setConsent(g: boolean): void {
  granted = g;
  if (g) load();
}

export function track(name: EventName, props: Record<string, string | number> = {}): void {
  if (!granted || typeof window === 'undefined') return;
  const safe = Object.fromEntries(Object.entries(props).filter(([, v]) => !looksPersonal(v)));
  (window as W).gtag?.('event', name, safe);
}
