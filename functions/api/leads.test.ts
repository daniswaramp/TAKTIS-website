import { describe, expect, it } from 'vitest';
import { handleLeadsGet, type LeadsEnv } from './leads';

describe('/api/leads', () => {
  it('returns leads when authorized', async () => {
    const env: LeadsEnv = {
      REQUIRE_ACCESS: 'true',
      DB: {
        prepare: () => ({
          bind: () => ({
            all: async <T = Record<string, unknown>>() => ({
              results: [
                {
                  id: 1,
                  name: 'Budi',
                  email: 'budi@example.com',
                  phone: '08123456789',
                  message: 'Halo',
                  lang: 'id',
                  created_at: '2026-12-06T00:00:00Z',
                },
              ] as unknown as T[],
            }),
          }),
        }),
      },
    };

    const unauth = await handleLeadsGet(new Request('https://taktis.pages.dev/api/leads'), env);
    expect(unauth.status).toBe(401);

    const auth = await handleLeadsGet(
      new Request('https://taktis.pages.dev/api/leads', {
        headers: { 'Cf-Access-Authenticated-User-Email': 'owner@taktis.id' },
      }),
      env
    );
    expect(auth.status).toBe(200);
    const body = (await auth.json()) as { ok: boolean; leads: unknown[] };
    expect(body.ok).toBe(true);
    expect(body.leads).toHaveLength(1);
  });
});
