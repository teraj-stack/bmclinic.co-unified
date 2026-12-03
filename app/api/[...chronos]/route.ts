import { createHash, randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { cloudIdentity, CloudError, jsonBody } from '@/lib/chronos/cloudAuth';
import { readDocument, writeDocument } from '@/lib/chronos/cloudStore';
import { runCloudAi } from '@/lib/chronos/cloudAi';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;
const validMap = /^[a-zA-Z0-9_-]{1,80}$/;
type MapMeta = { id: string; name: string; description: string; createdAt: string; notes?: string };
const initialMaps: MapMeta[] = [{ id: 'bmclinic', name: 'Chronos — mój projekt', description: 'Prywatna przestrzeń chmurowa', createdAt: '2026-01-01T00:00:00.000Z' }];
function json(value: unknown, revision?: number, status = 200) {
  return NextResponse.json(value, { status, headers: { 'Cache-Control': 'no-store', ...(revision !== undefined ? { ETag: `"${revision}"` } : {}) } });
}
function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new CloudError(400, 'Oczekiwano obiektu JSON.');
  return value as Record<string, unknown>;
}
async function handler(req: NextRequest, context: { params: Promise<{ chronos: string[] }> }) {
  try {
    const path = (await context.params).chronos.join('/');
    // No API proxy or arbitrary outbound target; only explicit Chronos endpoints.
    const known = /^(mindmaps(?:\/[a-zA-Z0-9_-]+(?:\/notes)?)?|tasks|layout|gdrive-sync\/(status|pull|now)|chronos\/status|voice-notes(?:\/[a-zA-Z0-9_-]+(?:\/audio)?)?|ai\/(transcribe-voice|recognize-handwriting|optimize-and-verify-work)|seo-control\/(analyze-and-optimize|dispatch-report-email)|security\/(test-connector|scan-and-remediate)|system\/.*|invites(?:\/verify)?)$/;
    if (!known.test(path)) throw new CloudError(404, 'Nie znaleziono API.');
    const identity = await cloudIdentity(req);
    const owner = identity.owner;
    const map = req.nextUrl.searchParams.get('map') || 'bmclinic';
    if (!validMap.test(map)) throw new CloudError(400, 'Nieprawidłowy identyfikator mapy.');
    const read = <T,>(key: string) => readDocument<T>(owner, key);
    const save = async (key: string, value: unknown, cas = false) => {
      let revision: number | undefined;
      if (cas) {
        const match = /^"?(\d+)"?$/.exec(req.headers.get('if-match') || '');
        if (!match) throw new CloudError(428, 'Odczytaj aktualny dokument przed zapisem.');
        revision = Number(match[1]);
      }
      const next = await writeDocument(owner, key, value, revision);
      if (next === undefined) throw new CloudError(409, 'Dokument zmieniono w innej karcie. Twoje zmiany pozostają lokalnie; odśwież dane przed ponownym zapisem.');
      return next;
    };
    if (path === 'chronos/status' && req.method === 'GET') return json({
      sandbox: identity.sandbox, storageScope: createHash('sha256').update(owner).digest('hex').slice(0, 24), storage: 'postgres', identity: identity.sandbox ? 'sandbox' : 'firebase',
      integrations: { ai: Boolean(process.env.GEMINI_API_KEY) || process.env.CHRONOS_AI_ENABLED === 'true', email: Boolean(process.env.EMAIL_SERVER), drive: false },
      notice: identity.sandbox ? 'Piaskownica: osobne dane sesji, ważne 24 godziny. Bez danych pacjentów.' : 'Prywatna przestrzeń użytkownika. Współdzielenie zespołowe wymaga osobnej konfiguracji uprawnień.',
    });
    if (path === 'mindmaps') {
      const current = await read<MapMeta[]>('maps');
      const maps = current?.value || initialMaps;
      if (req.method === 'GET') {
        const expanded = await Promise.all(maps.map(async m => {
          const tasks = await read<unknown[]>(`tasks:${m.id}`);
          const notes = await read<{ notes: string }>(`notes:${m.id}`);
          return { ...m, taskCount: tasks?.value.length || 0, notes: notes?.value.notes || '' };
        }));
        return json({ maps: expanded }, current?.revision || 0);
      }
      if (req.method === 'POST') {
        const body = object(await jsonBody(req));
        const name = String(body.name || '').trim().slice(0, 80);
        if (!name || maps.length >= 100) throw new CloudError(400, 'Podaj nazwę mapy (maksymalnie 100 map).');
        const entry: MapMeta = { id: randomUUID(), name, description: String(body.description || '').slice(0, 240), createdAt: new Date().toISOString() };
        // Registry changes use optimistic locking as well, preventing lost concurrent maps.
        const revision = await save('maps', [...maps, entry], true);
        return json({ map: { ...entry, taskCount: 0, notes: '' } }, revision, 201);
      }
    }
    const mapPath = /^mindmaps\/([a-zA-Z0-9_-]+)(\/notes)?$/.exec(path);
    if (mapPath) {
      const [, id, notesPath] = mapPath;
      const registry = await read<MapMeta[]>('maps');
      const maps = registry?.value || initialMaps;
      if (!maps.some(m => m.id === id)) throw new CloudError(404, 'Nie znaleziono mapy.');
      if (notesPath) {
        const key = `notes:${id}`;
        const current = await read<{ notes: string }>(key);
        if (req.method === 'GET') return json({ id, notes: current?.value.notes || '' }, current?.revision || 0);
        if (req.method === 'POST') {
          const body = object(await jsonBody(req));
          const revision = await save(key, { notes: String(body.notes || '').slice(0, 200000) }, true);
          return json({ ok: true, id, updatedAt: new Date().toISOString() }, revision);
        }
      } else if (req.method === 'DELETE') {
        if (id === 'bmclinic') throw new CloudError(400, 'Nie można usunąć głównej mapy.');
        // Tombstone registry entry only; never delete backing tasks implicitly.
        const revision = await writeDocument(owner, 'maps', maps.filter(m => m.id !== id), registry?.revision || 0);
        if (!revision) throw new CloudError(409, 'Lista map uległa zmianie.');
        return json({ ok: true, id });
      }
    }
    if (path === 'tasks' || path === 'layout') {
      const maps = (await read<MapMeta[]>('maps'))?.value || initialMaps;
      if (!maps.some(m => m.id === map)) throw new CloudError(404, 'Nie znaleziono mapy.');
      const key = `${path}:${map}`;
      const current = await read<unknown>(key);
      if (req.method === 'GET') return json(current?.value || (path === 'tasks' ? [] : {}), current?.revision || 0);
      if (req.method === 'POST') {
        const body = await jsonBody(req);
        if (path === 'tasks') {
          if (!Array.isArray(body) || body.length > 2000 || body.some(t => !t || typeof t !== 'object' || !Number.isSafeInteger(t.id) || typeof t.title !== 'string')) throw new CloudError(400, 'Nieprawidłowa lista zadań (limit 2000).');
          if (new Set(body.map(t => t.id)).size !== body.length) throw new CloudError(400, 'Powtarzające się identyfikatory zadań.');
        } else object(body);
        const revision = await save(key, body, true);
        return json({ ok: true, map, count: Array.isArray(body) ? body.length : undefined, savedAt: new Date().toISOString() }, revision);
      }
    }
    if (path.startsWith('gdrive-sync/')) {
      const current = await read<Record<string, unknown>>('snapshot');
      const status = { enabled: true, mode: 'cloud-postgres', mountAvailable: false, driveConnected: false, lastSyncAt: current?.value.savedAt || null, conflicts: [] };
      if (req.method === 'GET') return json(path.endsWith('/pull') ? { status, snapshot: current?.value || null } : status, current?.revision || 0);
      if (path.endsWith('/now') && req.method === 'POST') {
        const body = object(await jsonBody(req));
        const snapshot: Record<string, unknown> = {};
        for (const key of ['lists', 'rawTasks', 'clinicDevices', 'clinicTreatments', 'seoAssets', 'reportSchedule']) if (body[key] !== undefined) snapshot[key] = body[key];
        snapshot.savedAt = new Date().toISOString();
        const revision = await save('snapshot', snapshot, true);
        return json({ ...status, lastSyncAt: snapshot.savedAt }, revision);
      }
    }
    if ((path.startsWith('ai/') || path === 'seo-control/analyze-and-optimize' || path === 'security/scan-and-remediate') && req.method === 'POST') {
      if (identity.sandbox) throw new CloudError(403, 'Piaskownica nie wysyła danych do płatnych usług AI. Użyj zweryfikowanego konta Google i skonfiguruj dostawcę.');
      const allowed = (process.env.CHRONOS_AI_ALLOWED_UIDS || '').split(',').map(s => s.trim());
      if (!allowed.includes(owner.replace(/^firebase:/, ''))) throw new CloudError(403, 'Administrator musi przyznać temu kontu dostęp do płatnych operacji AI.');
      return json(await runCloudAi(path, object(await jsonBody(req))));
    }
    if (path === 'voice-notes' && req.method === 'GET') return json({ notes: [], directory: 'Przetwarzanie w chmurze — nagrania nie są archiwizowane na serwerze.' });
    if (path.startsWith('voice-notes/')) throw new CloudError(404, 'Nagranie nie jest przechowywane na serwerze.');
    if (path.startsWith('system/')) throw new CloudError(501, 'Lokalny symulator autoskalowania nie steruje infrastrukturą chmurową. Monitoring dostępny w Vercel.');
    if (path.startsWith('invites')) throw new CloudError(503, 'Zaproszenia zespołowe wymagają konfiguracji członkostwa. Nie nadano uprawnień.');
    if (path === 'seo-control/dispatch-report-email') throw new CloudError(503, 'Wysyłka raportów wymaga konfiguracji zweryfikowanego dostawcy poczty. Raport możesz pobrać lokalnie.');
    if (path === 'security/test-connector') throw new CloudError(503, 'Zewnętrzny konektor skanera nie jest skonfigurowany. Nie wykonano skanowania.');
    throw new CloudError(405, 'Metoda niedozwolona.');
  } catch (error) {
    if (error instanceof CloudError) return json({ error: error.message }, undefined, error.status);
    console.error('[chronos-cloud] Request failed', error instanceof Error ? error.name : 'UnknownError');
    return json({ error: 'Backend chmurowy jest niedostępny. Sprawdź konfigurację bazy preview.' }, undefined, 503);
  }
}
export { handler as GET, handler as POST, handler as DELETE };
