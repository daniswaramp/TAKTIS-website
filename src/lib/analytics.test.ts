import { beforeEach, describe, expect, it, vi } from 'vitest';

type W = Window & { dataLayer?: unknown[] };
const w = window as W;

async function fresh() {
  vi.resetModules();
  return import('./analytics');
}

beforeEach(() => {
  delete w.dataLayer;
  document.head.innerHTML = '';
  vi.stubEnv('VITE_GA_ID', 'G-TEST123');
});

describe('analytics', () => {
  it('sends nothing and loads no script before consent', async () => {
    const a = await fresh();
    a.track('cta_clicked');
    expect(w.dataLayer ?? []).toHaveLength(0);
    expect(document.querySelector('script[src*="googletagmanager"]')).toBeNull();
  });
  it('sends events after consent', async () => {
    const a = await fresh();
    a.setConsent(true);
    a.track('whatsapp_clicked', { where: 'hero' });
    expect(JSON.stringify(w.dataLayer)).toContain('whatsapp_clicked');
    expect(document.querySelector('script[src*="googletagmanager"]')).not.toBeNull();
  });
  it('stops sending when consent is withdrawn', async () => {
    const a = await fresh();
    a.setConsent(true);
    a.setConsent(false);
    const n = (w.dataLayer ?? []).length;
    a.track('faq_opened');
    expect((w.dataLayer ?? []).length).toBe(n);
  });
  it('drops property values that look like an email or phone number', async () => {
    const a = await fresh();
    a.setConsent(true);
    a.track('cta_clicked', { who: 'a@b.co', tel: '0878 7085 1641', where: 'hero' });
    const s = JSON.stringify(w.dataLayer);
    expect(s).not.toContain('a@b.co');
    expect(s).not.toContain('7085');
    expect(s).toContain('hero');
  });
});
