import { describe, expect, it } from 'vitest';
import { handleSiteGet, handleSitePut, type SiteEnv } from './site';

function makeDb(store: Record<string, { value: string; updated_at: string }> = {}): SiteEnv['DB'] {
  return {
    prepare: () => ({
      bind: (...args: unknown[]) => ({
        first: async <T = Record<string, unknown>>() => {
          const [key] = args as [string];
          return (store[key] ?? null) as T | null;
        },
        run: async () => {
          const [key, value, updated_at] = args as [string, string, string];
          store[key] = { value, updated_at };
          return {};
        },
      }),
    }),
  };
}

describe('/api/site', () => {
  it('saves and retrieves navigation with dropdown children', async () => {
    const env: SiteEnv = { DB: makeDb(), REQUIRE_ACCESS: 'true' };
    const nav = [
      { id: 'n1', label: 'Beranda', href: '/' },
      { id: 'n2', label: 'Layanan', href: '/layanan', children: [{ id: 'c1', label: 'Promo', href: '/promo' }] },
    ];

    const unauth = await handleSitePut(
      new Request('https://taktis.pages.dev/api/site', { method: 'PUT', body: JSON.stringify({ lang: 'id', nav }) }),
      env
    );
    expect(unauth.status).toBe(401);

    const auth = await handleSitePut(
      new Request('https://taktis.pages.dev/api/site', {
        method: 'PUT',
        headers: { 'Cf-Access-Authenticated-User-Email': 'owner@taktis.id' },
        body: JSON.stringify({ lang: 'id', nav }),
      }),
      env
    );
    expect(auth.status).toBe(200);

    const getRes = await handleSiteGet(new Request('https://taktis.pages.dev/api/site?lang=id'), env);
    const body = (await getRes.json()) as { ok: boolean; nav: typeof nav };
    expect(body.ok).toBe(true);
    expect(body.nav[1].children?.[0].href).toBe('/promo');
  });
});
