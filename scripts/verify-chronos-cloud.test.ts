import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newDb } from 'pg-mem';
import { documentStore } from '../lib/chronos/cloudDocuments';
import { cloudIdentity, sandboxEnabled, assertSameOrigin, jsonBody } from '../lib/chronos/cloudAuth';
import { NextRequest } from 'next/server';

function setup() {
  const db = newDb();
  db.public.none(`CREATE TABLE chronos_cloud_documents_v1 (
    namespace text NOT NULL, owner_id text NOT NULL, key text NOT NULL,
    value jsonb NOT NULL, revision integer NOT NULL DEFAULT 1,
    updated_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(namespace,owner_id,key))`);
  const { Pool } = db.adapters.createPg();
  const pool = new Pool();
  return { first: documentStore(pool, 'preview'), other: documentStore(pool, 'production') };
}
test('documents survive new store instances and are isolated by user and environment', async () => {
  const { first, other } = setup();
  assert.equal(await first.writeDocument('alice', 'tasks:bmclinic', [{ id: 1, title: 'A' }], 0), 1);
  assert.deepEqual((await first.readDocument('alice', 'tasks:bmclinic'))?.value, [{ id: 1, title: 'A' }]);
  assert.equal(await first.readDocument('bob', 'tasks:bmclinic'), null);
  assert.equal(await other.readDocument('alice', 'tasks:bmclinic'), null);
});
test('stale revisions cannot overwrite data, including first-write races', async () => {
  const { first } = setup();
  assert.equal(await first.writeDocument('alice', 'snapshot', { v: 1 }, 0), 1);
  assert.equal(await first.writeDocument('alice', 'snapshot', { v: 2 }, 0), undefined);
  assert.equal(await first.writeDocument('alice', 'snapshot', { v: 2 }, 1), 2);
  assert.equal(await first.writeDocument('alice', 'snapshot', { v: 3 }, 1), undefined);
  assert.deepEqual((await first.readDocument('alice', 'snapshot'))?.value, { v: 2 });
  assert.equal(await first.writeDocument('alice', 'missing', {}, 10), undefined);
});
test('untrusted auth and forged role headers are rejected before database access', async () => {
  const req = new NextRequest('https://app.example/api/tasks', { headers: { 'x-user-role': 'ADMIN' } });
  await assert.rejects(cloudIdentity(req), /Zaloguj/);
  await assert.rejects(cloudIdentity(new NextRequest('https://app.example/api/tasks', { headers: { authorization: 'Bearer invalid.jwt.token' } })), /Zaloguj/);
});
test('mutation origin is enforced and invalid JSON is a 400', async () => {
  assert.throws(() => assertSameOrigin(new NextRequest('https://app.example/api/tasks', { method: 'POST', headers: { host: 'app.example', origin: 'https://evil.example' } })), /źródło/);
  await assert.rejects(jsonBody(new NextRequest('https://app.example/api/tasks', { method: 'POST', body: '{invalid' })), /JSON/);
});
test('sandbox is never enabled in production even with the opt-in flag', () => {
  const env = process.env.VERCEL_ENV; const flag = process.env.CHRONOS_SANDBOX;
  try {
    process.env.VERCEL_ENV = 'production'; process.env.CHRONOS_SANDBOX = 'true';
    assert.equal(sandboxEnabled(), false);
    process.env.VERCEL_ENV = 'preview'; assert.equal(sandboxEnabled(), true);
  } finally {
    if (env === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = env;
    if (flag === undefined) delete process.env.CHRONOS_SANDBOX; else process.env.CHRONOS_SANDBOX = flag;
  }
});
