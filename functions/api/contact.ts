import { validateContactForm } from '../../src/lib/contactForm';
import { sanitizeSector } from '../../src/lib/sectorIds';

// Minimal D1 surface, so no extra type package is needed.
type D1 = { prepare(sql: string): { bind(...a: unknown[]): { run(): Promise<unknown> } } };
export type Env = { DB: D1; TURNSTILE_SECRET?: string };

const MAX_BYTES = 10_000;
const json = (data: unknown, status = 200) => Response.json(data, { status });

async function humanVerified(token: unknown, secret: string, request: Request, verify: typeof fetch) {
  if (typeof token !== 'string' || !token) return false;
  const form = new FormData();
  form.set('secret', secret);
  form.set('response', token);
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip) form.set('remoteip', ip);
  try {
    const res = await verify('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
    return ((await res.json()) as { success?: boolean }).success === true;
  } catch {
    return false;
  }
}

export async function handleContact(request: Request, env: Env, verify: typeof fetch = fetch): Promise<Response> {
  const text = await request.text();
  if (text.length > MAX_BYTES) return json({ ok: false, error: 'too_large' }, 413);

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(text);
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error();
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  // Honeypot: real visitors never fill it. Pretend success so bots learn nothing.
  if (typeof data.website === 'string' && data.website.trim()) return json({ ok: true });

  const result = validateContactForm(data);
  if (!result.ok) return json({ ok: false, errors: result.errors }, 400);

  if (env.TURNSTILE_SECRET && !(await humanVerified(data['cf-turnstile-response'], env.TURNSTILE_SECRET, request, verify))) {
    return json({ ok: false, error: 'captcha' }, 403);
  }

  const { name, email, phone, message } = result.value;
  const lang = data.lang === 'en' ? 'en' : 'id';
  // Optional; an unknown value is stored as empty.
  const sector = sanitizeSector(data.sector);
  try {
    await env.DB.prepare('INSERT INTO messages (name, email, phone, message, lang, sector, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .bind(name, email, phone, message, lang, sector, new Date().toISOString())
      .run();
  } catch {
    return json({ ok: false, error: 'server' }, 500);
  }
  return json({ ok: true });
}

export const onRequestPost = (ctx: { request: Request; env: Env }) => handleContact(ctx.request, ctx.env);
