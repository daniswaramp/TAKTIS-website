type D1 = {
  prepare(sql: string): {
    bind(...a: unknown[]): {
      all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
    };
  };
};
export type LeadsEnv = { DB: D1; REQUIRE_ACCESS?: string };

const json = (data: unknown, status = 200) => Response.json(data, { status });

export async function handleLeadsGet(request: Request, env: LeadsEnv): Promise<Response> {
  if (env.REQUIRE_ACCESS === 'true') {
    const email = request.headers.get('Cf-Access-Authenticated-User-Email');
    if (typeof email !== 'string' || !email.trim()) {
      return json({ ok: false, error: 'unauthorized' }, 401);
    }
  }

  try {
    const res = await env.DB.prepare(
      'SELECT id, name, email, phone, message, lang, created_at FROM messages ORDER BY created_at DESC LIMIT 100'
    )
      .bind()
      .all();
    return json({ ok: true, leads: res.results ?? [] });
  } catch {
    return json({ ok: false, error: 'server' }, 500);
  }
}

export const onRequestGet = (ctx: { request: Request; env: LeadsEnv }) => handleLeadsGet(ctx.request, ctx.env);
