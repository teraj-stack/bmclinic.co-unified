import { documentStore } from './cloudDocuments';
import { Pool } from 'pg';

function normalizePgSslMode(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    const mode = parsed.searchParams.get('sslmode');
    if (mode && ['prefer', 'require', 'verify-ca'].includes(mode) && !parsed.searchParams.has('uselibpqcompat')) {
      parsed.searchParams.set('sslmode', 'verify-full');
      return parsed.toString();
    }
    return rawUrl;
  } catch {
    return rawUrl;
  }
}

// Deliberately separate tables/namespace: never read or seed clinical/TaskKill data.
let pool: Pool | undefined;
export function cloudPool() {
  const rawConnectionString = process.env.TASKKILL_POSTGRES_PRISMA_URL || process.env.TASKKILL_DATABASE_URL || process.env.POSTGRES_PRISMA_URL || process.env.DATABASE_URL;
  if (!rawConnectionString) throw new Error('CHRONOS_DATABASE_NOT_CONFIGURED');
  const connectionString = normalizePgSslMode(rawConnectionString);
  return pool ??= new Pool({ connectionString, max: 3, connectionTimeoutMillis: 8000 });
}
let initialized: Promise<void> | undefined;
export function namespace() {
  return process.env.CHRONOS_DATA_NAMESPACE || (process.env.VERCEL_ENV === 'production' ? 'production' : 'development');
}
export async function initializeStore() {
  initialized ??= (async () => {
    await cloudPool().query(`CREATE TABLE IF NOT EXISTS chronos_cloud_documents_v1 (
      namespace text NOT NULL, owner_id text NOT NULL, key text NOT NULL,
      value jsonb NOT NULL, revision integer NOT NULL DEFAULT 1,
      updated_at timestamptz NOT NULL DEFAULT now(),
      PRIMARY KEY(namespace, owner_id, key)
    )`);
    await cloudPool().query(`CREATE TABLE IF NOT EXISTS chronos_sandbox_sessions_v1 (
      token_hash text PRIMARY KEY, owner_id text NOT NULL, namespace text NOT NULL,
      expires_at timestamptz NOT NULL
    )`);
  })().catch(error => { initialized = undefined; throw error; });
  await initialized;
}
export async function readDocument<T>(owner: string, key: string) {
  await initializeStore();
  return documentStore(cloudPool(), namespace()).readDocument<T>(owner, key);
}
export async function writeDocument(owner: string, key: string, value: unknown, expectedRevision?: number) {
  await initializeStore();
  return documentStore(cloudPool(), namespace()).writeDocument(owner, key, value, expectedRevision);
}
