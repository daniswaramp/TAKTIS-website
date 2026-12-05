import { describe, expect, it } from 'vitest';
import { handlePagesDelete, handlePagesGet, handlePagesPut, type PagesEnv } from './pages';

function makeDb(rows: Record<string, { slug: string; lang: string; puck_data: string; updated_at: string }> = {}): PagesEnv['DB'] {
  return {
    prepare: (sql: string) => ({
      bind: (...args: unknown[]) => ({
        first: async <T = Record<string, unknown>>() => {
          const [slug, lang] = args as [string, string];
          return (rows[`${slug}:${lang}`] ?? null) as T | null;
        },
        all: async <T = Record<string, unknown>>() => {
          const [lang] = args as [string];
          return { results: Object.values(rows).filter((r) => r.lang === lang) as unknown as T[] };
        },
        run: async () => {
          if (sql.startsWith('DELETE')) {
            const [slug, lang] = args as [string, string];
            delete rows[`${slug}:${lang}`];
          } else {
            const [slug, lang, puck_data, updated_at] = args as [string, string, string, string];
            rows[`${slug}:${lang}`] = { slug, lang, puck_data, updated_at };
          }
          return {};
        },
      }),
    }),
  };
}

describe('/api/pages', () => {
  it('returns null when a page has not been customized in D1', async () => {
    const env: PagesEnv = { DB: makeDb() };
    const res = await handlePagesGet(new Request('https://taktis.pages.dev/api/pages?slug=beranda&lang=id'), env);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, page: null });
  });

  it('saves and retrieves Puck JSON for a valid slug and language', async () => {
    const env: PagesEnv = { DB: makeDb() };
    const payload = { slug: 'beranda', lang: 'id', puck_data: { content: [{ type: 'HeroBlock', props: { id: 'h1', title: 'Custom' } }], root: {} } };
    const putRes = await handlePagesPut(
      new Request('https://taktis.pages.dev/api/pages', { method: 'PUT', body: JSON.stringify(payload) }),
      env
    );
    expect(putRes.status).toBe(200);

    const getRes = await handlePagesGet(new Request('https://taktis.pages.dev/api/pages?slug=beranda&lang=id'), env);
    const body = (await getRes.json()) as { ok: boolean; page: { puck_data: typeof payload.puck_data } };
    expect(body.ok).toBe(true);
    expect(body.page.puck_data.content[0].props.title).toBe('Custom');
  });

  it('blocks PUT and DELETE when REQUIRE_ACCESS=true and Cloudflare Access header is missing', async () => {
    const env: PagesEnv = { DB: makeDb(), REQUIRE_ACCESS: 'true' };
    const unauthPut = await handlePagesPut(
      new Request('https://taktis.pages.dev/api/pages', {
        method: 'PUT',
        body: JSON.stringify({ slug: 'beranda', lang: 'id', puck_data: { content: [], root: {} } }),
      }),
      env
    );
    expect(unauthPut.status).toBe(401);

    const authPut = await handlePagesPut(
      new Request('https://taktis.pages.dev/api/pages', {
        method: 'PUT',
        headers: { 'Cf-Access-Authenticated-User-Email': 'owner@taktis.id' },
        body: JSON.stringify({ slug: 'beranda', lang: 'id', puck_data: { content: [], root: {} } }),
      }),
      env
    );
    expect(authPut.status).toBe(200);

    const delRes = await handlePagesDelete(
      new Request('https://taktis.pages.dev/api/pages?slug=beranda&lang=id', {
        method: 'DELETE',
        headers: { 'Cf-Access-Authenticated-User-Email': 'owner@taktis.id' },
      }),
      env
    );
    expect(delRes.status).toBe(200);
  });
});
