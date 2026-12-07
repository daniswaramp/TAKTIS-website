// @vitest-environment node
import { describe, expect, it, vi } from 'vitest';
import { handleContact, type Env } from './contact';

const body = { name: 'Budi Santoso', email: 'budi@example.com', phone: '081234567890', message: 'Berapa biaya modul stok?', lang: 'id' };

function makeEnv(extra: Partial<Env> = {}) {
  const rows: { sql: string; args: unknown[] }[] = [];
  const DB = {
    prepare: (sql: string) => ({
      bind: (...args: unknown[]) => ({
        run: async () => {
          rows.push({ sql, args });
          return { success: true };
        },
      }),
    }),
  };
  return { env: { DB, ...extra } as Env, rows };
}

const post = (payload: unknown, raw?: string) =>
  new Request('https://taktis.pages.dev/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: raw ?? JSON.stringify(payload),
  });

describe('handleContact', () => {
  it('stores a valid message and answers ok', async () => {
    const { env, rows } = makeEnv();
    const res = await handleContact(post(body), env);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(rows).toHaveLength(1);
    expect(rows[0].sql).toContain('INSERT INTO messages');
    expect(rows[0].args.slice(0, 5)).toEqual(['Budi Santoso', 'budi@example.com', '081234567890', 'Berapa biaya modul stok?', 'id']);
  });

  it.each(['name', 'email', 'phone', 'message'])('rejects a missing %s with 400 and stores nothing', async (field) => {
    const { env, rows } = makeEnv();
    const res = await handleContact(post({ ...body, [field]: '' }), env);
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ ok: false, errors: { [field]: 'required' } });
    expect(rows).toHaveLength(0);
  });

  it('answers ok but stores nothing when the honeypot is filled', async () => {
    const { env, rows } = makeEnv();
    const res = await handleContact(post({ ...body, website: 'http://spam.example' }), env);
    expect(res.status).toBe(200);
    expect(rows).toHaveLength(0);
  });

  it('rejects malformed JSON with 400', async () => {
    const { env, rows } = makeEnv();
    const res = await handleContact(post(null, '{not json'), env);
    expect(res.status).toBe(400);
    expect(rows).toHaveLength(0);
  });

  it('rejects an oversized body with 413', async () => {
    const { env, rows } = makeEnv();
    const res = await handleContact(post(null, JSON.stringify({ ...body, message: 'x'.repeat(20000) })), env);
    expect(res.status).toBe(413);
    expect(rows).toHaveLength(0);
  });

  it('falls back to Indonesian for an unknown language', async () => {
    const { env, rows } = makeEnv();
    await handleContact(post({ ...body, lang: '<script>' }), env);
    expect(rows[0].args[4]).toBe('id');
  });

  it('answers 500 without leaking details when the database fails', async () => {
    const env = { DB: { prepare: () => ({ bind: () => ({ run: async () => { throw new Error('D1 down: secret detail'); } }) }) } } as unknown as Env;
    const res = await handleContact(post(body), env);
    expect(res.status).toBe(500);
    expect(JSON.stringify(await res.json())).not.toContain('secret');
  });

  describe('with Turnstile configured', () => {
    it('rejects a missing token with 403', async () => {
      const { env, rows } = makeEnv({ TURNSTILE_SECRET: 's' });
      const res = await handleContact(post(body), env, vi.fn());
      expect(res.status).toBe(403);
      expect(rows).toHaveLength(0);
    });

    it('rejects a token Cloudflare says is invalid', async () => {
      const { env, rows } = makeEnv({ TURNSTILE_SECRET: 's' });
      const verify = vi.fn(async () => Response.json({ success: false }));
      const res = await handleContact(post({ ...body, 'cf-turnstile-response': 'bad' }), env, verify);
      expect(res.status).toBe(403);
      expect(rows).toHaveLength(0);
    });

    it('stores the message when the token is valid', async () => {
      const { env, rows } = makeEnv({ TURNSTILE_SECRET: 's' });
      const verify = vi.fn(async () => Response.json({ success: true }));
      const res = await handleContact(post({ ...body, 'cf-turnstile-response': 'good' }), env, verify);
      expect(res.status).toBe(200);
      expect(rows).toHaveLength(1);
      expect(verify).toHaveBeenCalledOnce();
    });
  });

  it('stores a known sector, and stores empty for an unknown or missing one', async () => {
    const known = makeEnv();
    await handleContact(post({ ...body, sector: 'fnb-retail' }), known.env);
    expect(known.rows[0].sql).toContain('sector');
    expect(known.rows[0].args[5]).toBe('fnb-retail');

    const other = makeEnv();
    await handleContact(post({ ...body, sector: 'lainnya' }), other.env);
    expect(other.rows[0].args[5]).toBe('lainnya');

    const unknown = makeEnv();
    await handleContact(post({ ...body, sector: '<script>' }), unknown.env);
    expect(unknown.rows[0].args[5]).toBe('');

    const missing = makeEnv();
    await handleContact(post(body), missing.env);
    expect(missing.rows[0].args[5]).toBe('');
  });
});
