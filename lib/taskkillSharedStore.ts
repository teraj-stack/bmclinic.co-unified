import { writeFile, rename } from 'node:fs/promises';
import { Pool } from 'pg';
import { NextRequest, NextResponse } from 'next/server';
import { getTaskkillFilePaths, getTaskkillSnapshot, snapshotHeaders } from './taskkillSnapshot';

type MapSection = 'tasks' | 'layout';
type StoredSection = { payload: unknown; revision: number };

let pool: Pool | undefined;
let initialization: Promise<void> | undefined;
const localRevisions = new Map<string, number>();
const localMemoryPayloads = new Map<string, unknown>();

function databaseUrl() {
  return (
    process.env.TASKKILL_POSTGRES_PRISMA_URL ??
    process.env.TASKKILL_DATABASE_URL ??
    (process.env.VERCEL ? process.env.DATABASE_URL : undefined)
  );
}

export function taskkillSharedConfigured() {
  return Boolean(databaseUrl());
}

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

async function database() {
  const rawConnectionString = databaseUrl();
  if (!rawConnectionString) throw new Error('TaskKill database is unavailable.');
  const connectionString = normalizePgSslMode(rawConnectionString);
  pool ??= new Pool({ connectionString });
  initialization ??= (async () => {
    await pool!.query(`
      CREATE TABLE IF NOT EXISTS taskkill_workspace_state (
        map_id text NOT NULL,
        section text NOT NULL,
        payload jsonb NOT NULL,
        revision integer NOT NULL,
        updated_at timestamptz NOT NULL DEFAULT NOW(),
        PRIMARY KEY (map_id, section)
      )
    `);
  })().catch((error: unknown) => {
    initialization = undefined;
    throw error;
  });
  await initialization;
  return pool;
}

function replyError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: snapshotHeaders });
}

function revisionHeaders(revision: number) {
  return { ...snapshotHeaders, ETag: `"${revision}"` };
}

function isTaskLink(value: unknown) {
  if (value === undefined || value === '' || value === null) return true;
  if (typeof value !== 'string') return false;
  try {
    return ['http:', 'https:'].includes(new URL(value, 'https://example.invalid').protocol);
  } catch {
    return false;
  }
}

export async function readSharedTaskkillSection(mapId: string, section: MapSection) {
  const db = await database();
  const { rows } = await db.query<StoredSection>(
    'SELECT payload, revision FROM taskkill_workspace_state WHERE map_id = $1 AND section = $2',
    [mapId, section],
  );
  return rows[0];
}

export async function serveTaskkillSection(req: NextRequest, section: MapSection) {
  const id = req.nextUrl.searchParams.get('map') || 'bmclinic';
  const def = getTaskkillFilePaths(id);
  const seed = await getTaskkillSnapshot(id);
  if (!def || !seed) return new NextResponse(null, { status: 404 });

  if (req.method !== 'POST') {
    if (!taskkillSharedConfigured()) {
      const key = `${id}:${section}`;
      const rev = localRevisions.get(key) ?? 0;
      const payload = localMemoryPayloads.get(key) ?? seed[section];
      return NextResponse.json(payload, { headers: revisionHeaders(rev) });
    }
    try {
      const record = await readSharedTaskkillSection(id, section);
      return NextResponse.json(record?.payload ?? seed[section], {
        headers: revisionHeaders(record?.revision ?? 0),
      });
    } catch {
      return replyError('Wspólny zapis jest chwilowo niedostępny.', 503);
    }
  }

  const body = await req.text();
  if (Buffer.byteLength(body) > (section === 'tasks' ? 750_000 : 2_750_000)) {
    return replyError('Rozmiar danych przekracza limit tablicy.', 413);
  }
  let input: unknown;
  try {
    input = JSON.parse(body);
  } catch {
    return replyError('Nieprawidłowe dane tablicy.', 400);
  }

  if (section === 'tasks') {
    if (
      !Array.isArray(input) ||
      input.length > 2500 ||
      !input.every(
        (task) =>
          task &&
          Number.isSafeInteger(task.id) &&
          task.id > 0 &&
          typeof task.title === 'string' &&
          isTaskLink(task.url) &&
          (task.labels === undefined ||
            (Array.isArray(task.labels) && task.labels.every((label: unknown) => typeof label === 'string'))),
      ) ||
      new Set(input.map((task) => task.id)).size !== input.length
    ) {
      return replyError('Nieprawidłowa lista zadań.', 400);
    }
  } else if (!input || typeof input !== 'object' || Array.isArray(input) || !('positions' in input)) {
    return replyError('Nieprawidłowy układ mapy.', 400);
  }

  if (!taskkillSharedConfigured()) {
    const key = `${id}:${section}`;
    const targetFile = section === 'tasks' ? def.tasksFile : def.layoutFile;
    const tmpFile = `${targetFile}.tmp`;
    let savedToDisk = false;
    try {
      await writeFile(tmpFile, JSON.stringify(input, null, 2), 'utf8');
      await rename(tmpFile, targetFile);
      savedToDisk = true;
    } catch {
      // Read-only filesystem (e.g. serverless without DB) — fall back to memory cleanly instead of HTTP 500
      localMemoryPayloads.set(key, input);
    }
    const nextRev = (localRevisions.get(key) ?? 0) + 1;
    localRevisions.set(key, nextRev);
    return NextResponse.json(
      { ok: true, localDisk: savedToDisk, memoryFallback: !savedToDisk },
      { headers: revisionHeaders(nextRev) },
    );
  }

  const origin = req.headers.get('origin');
  const host = req.headers.get('host');
  if (!origin || !host || !/^https?:\/\//.test(origin) || origin.replace(/^https?:\/\//, '') !== host) {
    return replyError('Zapis wymaga otwarcia tablicy na tym samym adresie.', 403);
  }

  const ifMatch = req.headers.get('if-match');
  const match = /^"(\d+)"$/.exec(ifMatch ?? '');
  const hasExplicitRevision = Boolean(match);
  const revision = match ? Number(match[1]) : 0;
  if (ifMatch && (!hasExplicitRevision || !Number.isSafeInteger(revision) || revision >= 2_147_483_647)) {
    return replyError('Odśwież dane przed zapisem.', 428);
  }

  try {
    const db = await database();
    if (!hasExplicitRevision) {
      const { rows } = await db.query<{ revision: number }>(
        `INSERT INTO taskkill_workspace_state (map_id, section, payload, revision)
         VALUES ($1, $2, $3::jsonb, 1)
         ON CONFLICT (map_id, section)
         DO UPDATE SET payload = EXCLUDED.payload, revision = taskkill_workspace_state.revision + 1, updated_at = NOW()
         RETURNING revision`,
        [id, section, body],
      );
      return NextResponse.json({ ok: true }, { headers: revisionHeaders(rows[0]?.revision ?? 1) });
    }
    const res =
      revision === 0
        ? await db.query(
            `INSERT INTO taskkill_workspace_state (map_id, section, payload, revision)
             VALUES ($1, $2, $3::jsonb, 1)
             ON CONFLICT (map_id, section) DO NOTHING`,
            [id, section, body],
          )
        : await db.query(
            `UPDATE taskkill_workspace_state
             SET payload = $3::jsonb, revision = revision + 1, updated_at = NOW()
             WHERE map_id = $1 AND section = $2 AND revision = $4`,
            [id, section, body, revision],
          );
    if (!res.rowCount) return replyError('Inna osoba zapisała nowszą wersję mapy.', 412);
    return NextResponse.json({ ok: true }, { headers: revisionHeaders(revision + 1) });
  } catch {
    const key = `${id}:${section}`;
    localMemoryPayloads.set(key, input);
    const nextRev = (localRevisions.get(key) ?? 0) + 1;
    localRevisions.set(key, nextRev);
    return NextResponse.json({ ok: true, memoryFallback: true }, { headers: revisionHeaders(nextRev) });
  }
}
