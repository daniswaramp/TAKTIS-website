const MAX_BYTES = 50_000;

type D1Prepared = {
  bind(...a: unknown[]): {
    first<T = Record<string, unknown>>(): Promise<T | null>;
    run(): Promise<unknown>;
  };
};
type D1 = { prepare(sql: string): D1Prepared };
export type SiteEnv = { DB: D1; REQUIRE_ACCESS?: string };

const json = (data: unknown, status = 200) => Response.json(data, { status });

function isAuthorized(request: Request, env: SiteEnv): boolean {
  if (env.REQUIRE_ACCESS !== 'true') return true;
  const email = request.headers.get('Cf-Access-Authenticated-User-Email');
  return typeof email === 'string' && email.trim().length > 0;
}

export async function handleSiteGet(request: Request, env: SiteEnv): Promise<Response> {
  const url = new URL(request.url);
  const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'id';
  const key = `nav_${lang}`;

  try {
    const row = await env.DB.prepare('SELECT value, updated_at FROM site_settings WHERE key = ?')
      .bind(key)
      .first<{ value: string; updated_at: string }>();
    if (!row) return json({ ok: true, nav: null });
    return json({ ok: true, nav: JSON.parse(row.value), updated_at: row.updated_at });
  } catch {
    return json({ ok: false, error: 'server' }, 500);
  }
}

export async function handleSitePut(request: Request, env: SiteEnv): Promise<Response> {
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

  const lang = body.lang === 'en' ? 'en' : body.lang === 'id' ? 'id' : '';
  if (!lang) return json({ ok: false, error: 'invalid_lang' }, 400);
  if (!Array.isArray(body.nav)) return json({ ok: false, error: 'invalid_nav' }, 400);

  const key = `nav_${lang}`;
  const now = new Date().toISOString();
  try {
    await env.DB.prepare(
      'INSERT INTO site_settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at'
    )
      .bind(key, JSON.stringify(body.nav), now)
      .run();
    return json({ ok: true, lang, updated_at: now });
  } catch {
    return json({ ok: false, error: 'server' }, 500);
  }
}

export const onRequestGet = (ctx: { request: Request; env: SiteEnv }) => handleSiteGet(ctx.request, ctx.env);
export const onRequestPut = (ctx: { request: Request; env: SiteEnv }) => handleSitePut(ctx.request, ctx.env);
