const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,48}$/;
const RESERVED_SLUGS = new Set(['admin', 'api']);
const VALID_LANGS = new Set(['id', 'en']);
const MAX_BYTES = 250_000;

const isValidSlug = (s: string) => SLUG_RE.test(s) && !RESERVED_SLUGS.has(s);

type D1Prepared = {
  bind(...a: unknown[]): {
    first<T = Record<string, unknown>>(): Promise<T | null>;
    all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
    run(): Promise<unknown>;
  };
};
type D1 = { prepare(sql: string): D1Prepared };
export type PagesEnv = { DB: D1; REQUIRE_ACCESS?: string };

const json = (data: unknown, status = 200) => Response.json(data, { status });

function isAuthorized(request: Request, env: PagesEnv): boolean {
  if (env.REQUIRE_ACCESS !== 'true') return true;
  const email = request.headers.get('Cf-Access-Authenticated-User-Email');
  return typeof email === 'string' && email.trim().length > 0;
}

export async function handlePagesGet(request: Request, env: PagesEnv): Promise<Response> {
  const url = new URL(request.url);
  const slug = url.searchParams.get('slug');
  const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'id';

  if (slug) {
    if (!isValidSlug(slug)) return json({ ok: false, error: 'invalid_slug' }, 400);
    try {
      const row = await env.DB.prepare('SELECT slug, lang, puck_data, updated_at FROM pages WHERE slug = ? AND lang = ?')
        .bind(slug, lang)
        .first<{ slug: string; lang: string; puck_data: string; updated_at: string }>();
      if (!row) return Response.json({ ok: true, page: null }, { headers: { 'Cache-Control': 'public, max-age=60' } });
      return json({
        ok: true,
        page: {
          slug: row.slug,
          lang: row.lang,
          puck_data: JSON.parse(row.puck_data),
          updated_at: row.updated_at,
        },
      });
    } catch (err) {
      console.error('pages GET (slug) failed', err);
      return json({ ok: false, error: 'server' }, 500);
    }
  }

  try {
    const res = await env.DB.prepare('SELECT slug, lang, puck_data, updated_at FROM pages WHERE lang = ? ORDER BY slug ASC')
      .bind(lang)
      .all<{ slug: string; lang: string; puck_data: string; updated_at: string }>();
    return json({
      ok: true,
      pages: (res.results ?? []).map((r) => ({
        slug: r.slug,
        lang: r.lang,
        puck_data: JSON.parse(r.puck_data),
        updated_at: r.updated_at,
      })),
    });
  } catch {
    return json({ ok: false, error: 'server' }, 500);
  }
}

export async function handlePagesPut(request: Request, env: PagesEnv): Promise<Response> {
  if (!isAuthorized(request, env)) return json({ ok: false, error: 'unauthorized' }, 401);

  const text = await request.text();
  if (text.length > MAX_BYTES) return json({ ok: false, error: 'too_large' }, 413);

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(text);
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error();
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  const slug = typeof body.slug === 'string' ? body.slug : '';
  const lang = body.lang === 'en' ? 'en' : body.lang === 'id' ? 'id' : '';
  const puckData = body.puck_data;

  if (!isValidSlug(slug)) return json({ ok: false, error: 'invalid_slug' }, 400);
  if (!VALID_LANGS.has(lang)) return json({ ok: false, error: 'invalid_lang' }, 400);
  if (!puckData || typeof puckData !== 'object' || Array.isArray(puckData) || !Array.isArray((puckData as Record<string, unknown>).content)) {
    return json({ ok: false, error: 'invalid_puck_data' }, 400);
  }

  const now = new Date().toISOString();
  try {
    await env.DB.prepare(
      'INSERT INTO pages (slug, lang, puck_data, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(slug, lang) DO UPDATE SET puck_data = excluded.puck_data, updated_at = excluded.updated_at'
    )
      .bind(slug, lang, JSON.stringify(puckData), now)
      .run();
    return json({ ok: true, slug, lang, updated_at: now });
  } catch {
    return json({ ok: false, error: 'server' }, 500);
  }
}

export async function handlePagesDelete(request: Request, env: PagesEnv): Promise<Response> {
  if (!isAuthorized(request, env)) return json({ ok: false, error: 'unauthorized' }, 401);

  const url = new URL(request.url);
  const slug = url.searchParams.get('slug') ?? '';
  const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'id';
  if (!isValidSlug(slug)) return json({ ok: false, error: 'invalid_slug' }, 400);

  try {
    await env.DB.prepare('DELETE FROM pages WHERE slug = ? AND lang = ?').bind(slug, lang).run();
    return json({ ok: true, slug, lang });
  } catch {
    return json({ ok: false, error: 'server' }, 500);
  }
}

export const onRequestGet = (ctx: { request: Request; env: PagesEnv }) => handlePagesGet(ctx.request, ctx.env);
export const onRequestPut = (ctx: { request: Request; env: PagesEnv }) => handlePagesPut(ctx.request, ctx.env);
export const onRequestDelete = (ctx: { request: Request; env: PagesEnv }) => handlePagesDelete(ctx.request, ctx.env);
