import { createHash, randomUUID } from 'node:crypto';
import fs from 'node:fs';
import nodePath from 'node:path';
import nodemailer from 'nodemailer';
import { NextRequest, NextResponse } from 'next/server';
import { cloudIdentity, CloudError, jsonBody } from '@/lib/chronos/cloudAuth';
import { readDocument, writeDocument } from '@/lib/chronos/cloudStore';
import { runCloudAi } from '@/lib/chronos/cloudAi';

const CLINIC_ADMIN_EMAILS = new Set([
  'mlasers0110@gmail.com',
  'mlasers0110@icloud.com',
  'admin@bmclinic.co',
  'kontakt@bmclinic.co',
  'jan.bujok@bmclinic.co',
  'admin@bmclinic.net',
  'kontakt@bujokmedical.pl',
]);

function isAuthorizedChronosAiUser(identity: { owner: string; sandbox: boolean; email?: string }): boolean {
  if (identity.sandbox) return false;
  const uid = identity.owner.replace(/^firebase:/, '');
  const allowedUids = (process.env.CHRONOS_AI_ALLOWED_UIDS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (allowedUids.includes(uid)) return true;

  if (identity.email) {
    const extraEmails = [process.env.ADMIN_EMAIL, process.env.ADMIN_EMAILS]
      .filter(Boolean)
      .flatMap((raw) => String(raw).split(','))
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean);
    const allowedEmails = new Set([...CLINIC_ADMIN_EMAILS, ...extraEmails]);
    if (allowedEmails.has(identity.email.toLowerCase())) return true;
  }
  return false;
}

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

const LOCAL_VOICE_DIR = nodePath.join(process.cwd(), 'data', 'voice-notes');
const LOCAL_VOICE_INDEX = nodePath.join(LOCAL_VOICE_DIR, 'index.json');

type SavedVoiceNote = {
  id: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  durationSeconds: number;
  createdAt: string;
  transcript: string;
  tasks: { title: string; priority: string; estimatedMinutes: number }[];
  audioUrl: string;
  absolutePath: string;
};

function readLocalVoiceNotes(): SavedVoiceNote[] {
  try {
    if (!fs.existsSync(LOCAL_VOICE_INDEX)) return [];
    const parsed = JSON.parse(fs.readFileSync(LOCAL_VOICE_INDEX, 'utf8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalVoiceNotes(notes: SavedVoiceNote[]) {
  fs.mkdirSync(LOCAL_VOICE_DIR, { recursive: true });
  fs.writeFileSync(LOCAL_VOICE_INDEX, JSON.stringify(notes, null, 2), 'utf8');
}

async function extractTasksFromTranscript(transcript: string): Promise<{ title: string; priority: string; estimatedMinutes: number }[]> {
  const clean = transcript.trim();
  if (!clean) return [];
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4500);
    const res = await fetch('http://127.0.0.1:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: ctrl.signal,
      body: JSON.stringify({
        model: 'llama3.1:8b',
        stream: false,
        format: 'json',
        prompt: `Wyodrębnij listę konkretnych zadań z polskiej notatki głosowej. Zwróć wyłącznie JSON: {"tasks":[{"title":"...","priority":"high|medium|low","estimatedMinutes":30}]}. Notatka: ${clean}`,
      }),
    });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      const inner = JSON.parse(String(data.response || '{}'));
      if (Array.isArray(inner.tasks) && inner.tasks.length > 0) {
        return inner.tasks.slice(0, 8).map((t: Record<string, unknown>) => ({
          title: String(t.title || '').trim().slice(0, 140),
          priority: ['high', 'medium', 'low'].includes(String(t.priority)) ? String(t.priority) : 'medium',
          estimatedMinutes: Math.max(5, Math.min(240, Number(t.estimatedMinutes) || 30)),
        })).filter((t: { title: string }) => t.title.length > 0);
      }
    }
  } catch {}

  // Instant deterministic Polish splitter fallback
  const parts = clean
    .split(/(?:\.|;|\boraz\b|\ba potem\b|\bnastępnie\b|\n)+/i)
    .map((s) => s.trim())
    .filter((s) => s.length >= 4);
  return parts.slice(0, 8).map((segment) => {
    const lower = segment.toLowerCase();
    const priority = /piln|wysok|krytycz|dziś|natychmiast/.test(lower)
      ? 'high'
      : /nisk|później|kiedyś/.test(lower)
        ? 'low'
        : 'medium';
    const minMatch = lower.match(/(\d+)\s*(?:min|minut)/);
    const hrMatch = lower.match(/(\d+)\s*(?:godz|h\b)/);
    const estimatedMinutes = minMatch ? Number(minMatch[1]) : hrMatch ? Number(hrMatch[1]) * 60 : 30;
    return {
      title: segment.charAt(0).toUpperCase() + segment.slice(1, 140),
      priority,
      estimatedMinutes: Math.max(5, Math.min(240, estimatedMinutes)),
    };
  });
}

async function handler(req: NextRequest, context: { params: Promise<{ chronos: string[] }> }) {
  try {
    const path = (await context.params).chronos.join('/');
    // No API proxy or arbitrary outbound target; only explicit Chronos endpoints.
    const known = /^(mindmaps(?:\/[a-zA-Z0-9_-]+(?:\/notes)?)?|tasks|layout|gdrive-sync\/(status|pull|now)|chronos\/status|voice-notes(?:\/[a-zA-Z0-9_-]+(?:\/audio)?)?|ai\/(transcribe-voice|recognize-handwriting|optimize-and-verify-work)|seo-control\/(analyze-and-optimize|dispatch-report-email)|security\/(test-connector|scan-and-remediate)|system\/.*|invites(?:\/verify)?)$/;
    if (!known.test(path)) throw new CloudError(404, 'Nie znaleziono API.');
    const isLocalOrVoice =
      path === 'voice-notes' ||
      path.startsWith('voice-notes/') ||
      path === 'ai/transcribe-voice' ||
      path === 'ai/recognize-handwriting';
    if (isLocalOrVoice && process.env.NODE_ENV !== 'production') {
      const origin = req.headers.get('origin');
      const host = req.headers.get('x-forwarded-host') || req.headers.get('host');
      if (origin && host && new URL(origin).host !== host) {
        throw new CloudError(403, 'Niedozwolone źródło żądania.');
      }
      if (path === 'ai/transcribe-voice' && req.method === 'POST') {
        const body = object(await req.json());
        const audioBase64 = typeof body.audioBase64 === 'string' ? body.audioBase64 : '';
        const mimeType = typeof body.mimeType === 'string' && body.mimeType ? body.mimeType : 'audio/webm';
        const durationSeconds = Math.max(0, Number(body.durationSeconds) || 0);
        const textFallback = typeof body.textFallback === 'string' ? body.textFallback.trim() : '';

        const transcript =
          textFallback ||
          (audioBase64
            ? 'Nagranie głosowe zapisane lokalnie na dysku (dodaj lub edytuj treść powyżej, aby wyodrębnić zadania).'
            : '');
        const tasks = await extractTasksFromTranscript(textFallback);

        let savedNote: SavedVoiceNote | null = null;
        if (audioBase64 || textFallback) {
          fs.mkdirSync(LOCAL_VOICE_DIR, { recursive: true });
          const id = `vn_${Date.now()}_${randomUUID().slice(0, 6)}`;
          const ext =
            mimeType.includes('mp4') || mimeType.includes('m4a')
              ? 'm4a'
              : mimeType.includes('wav')
                ? 'wav'
                : mimeType.includes('ogg')
                  ? 'ogg'
                  : 'webm';
          const fileName = `${id}.${ext}`;
          const absPath = nodePath.join(LOCAL_VOICE_DIR, fileName);
          const buf = audioBase64 ? Buffer.from(audioBase64, 'base64') : Buffer.alloc(0);
          if (buf.length > 0) {
            fs.writeFileSync(absPath, buf);
          }
          savedNote = {
            id,
            fileName,
            mimeType,
            sizeBytes: buf.length,
            durationSeconds,
            createdAt: new Date().toISOString(),
            transcript,
            tasks,
            audioUrl: buf.length > 0 ? `/api/voice-notes/${id}/audio` : '',
            absolutePath: buf.length > 0 ? absPath : LOCAL_VOICE_INDEX,
          };
          const existing = readLocalVoiceNotes();
          writeLocalVoiceNotes([savedNote, ...existing].slice(0, 200));
        }
        return json({ ok: true, directory: LOCAL_VOICE_DIR, savedNote, transcript, tasks });
      }
      if (path === 'ai/recognize-handwriting' && req.method === 'POST') {
        const body = object(await req.json());
        const imageBase64 = typeof body.imageBase64 === 'string' ? body.imageBase64 : '';
        let ocrText = '';
        if (imageBase64) {
          try {
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 7000);
            const res = await fetch('http://127.0.0.1:11434/api/generate', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              signal: ctrl.signal,
              body: JSON.stringify({
                model: 'qwen2.5vl:7b',
                stream: false,
                prompt: 'Odczytaj dokładnie polski tekst odręczny z tego obrazu (samo czyste zdanie bez komentarza):',
                images: [imageBase64],
              }),
            });
            clearTimeout(timer);
            if (res.ok) {
              const d = await res.json();
              ocrText = String(d.response || '').trim();
            }
          } catch {}
        }
        const tasks = await extractTasksFromTranscript(ocrText);
        return json({ ok: true, transcript: ocrText || 'Brak rozpoznanego pisma na płótnie.', tasks });
      }
      if (path === 'voice-notes' && req.method === 'GET') {
        return json({ notes: readLocalVoiceNotes(), directory: LOCAL_VOICE_DIR });
      }
      const voiceMatch = /^voice-notes\/([a-zA-Z0-9_-]+)(\/audio)?$/.exec(path);
      if (voiceMatch) {
        const [, noteId, isAudio] = voiceMatch;
        const notes = readLocalVoiceNotes();
        const found = notes.find((n) => n.id === noteId);
        if (!found) throw new CloudError(404, 'Nie znaleziono notatki głosowej.');
        if (isAudio && req.method === 'GET') {
          if (!found.absolutePath || !fs.existsSync(found.absolutePath)) {
            throw new CloudError(404, 'Plik audio nie istnieje na dysku.');
          }
          const bytes = fs.readFileSync(found.absolutePath);
          return new NextResponse(bytes, {
            status: 200,
            headers: { 'Content-Type': found.mimeType || 'audio/webm', 'Cache-Control': 'no-store' },
          });
        }
        if (!isAudio && req.method === 'DELETE') {
          if (found.absolutePath && found.absolutePath !== LOCAL_VOICE_INDEX && fs.existsSync(found.absolutePath)) {
            try { fs.unlinkSync(found.absolutePath); } catch {}
          }
          writeLocalVoiceNotes(notes.filter((n) => n.id !== noteId));
          return json({ ok: true, id: noteId });
        }
      }
    }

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
      if (!isAuthorizedChronosAiUser(identity)) throw new CloudError(403, 'Administrator musi przyznać temu kontu dostęp do płatnych operacji AI.');
      return json(await runCloudAi(path, object(await jsonBody(req))));
    }
    if (path === 'seo-control/dispatch-report-email' && req.method === 'POST') {
      if (!isAuthorizedChronosAiUser(identity)) {
        throw new CloudError(403, 'Wysyłka raportów SEO jest dostępna wyłącznie dla zweryfikowanego konta administratora BM Clinic.');
      }
      const emailServer = process.env.EMAIL_SERVER?.trim();
      if (!emailServer) {
        throw new CloudError(503, 'Brak zmiennej EMAIL_SERVER (SMTP) w konfiguracji Vercel. Raport możesz pobrać lokalnie lub dodać EMAIL_SERVER w panelu Vercel.');
      }
      const body = object(await jsonBody(req));
      const subject = String(body.subject || '[BM Clinic · SEO Control] Raport SEO/AEO').slice(0, 180);
      const reportText = String(body.text || body.report || body.summary || '').trim().slice(0, 40000);
      if (!reportText) throw new CloudError(400, 'Brak treści raportu do wysyłki.');
      // Always send strictly to verified clinic recipient list (no open SMTP relay)
      const recipient = process.env.GSC_REPORT_EMAIL?.trim() || 'kontakt@bmclinic.co';
      const from = process.env.EMAIL_FROM?.trim() || 'BM Clinic SEO Control <kontakt@bmclinic.co>';
      const transporter = nodemailer.createTransport(emailServer);
      await transporter.sendMail({ from, to: recipient, subject, text: reportText });
      return json({ ok: true, sentTo: recipient, sentAt: new Date().toISOString() });
    }
    if (path === 'system/control-plane' && req.method === 'GET') {
      const mem = process.memoryUsage();
      const nowIso = new Date().toISOString();
      const rssMemoryMb = Math.round((mem.rss / 1024 / 1024) * 10) / 10;
      const heapUsedMb = Math.round((mem.heapUsed / 1024 / 1024) * 10) / 10;
      const point = {
        timestamp: nowIso,
        rssMemoryMb,
        heapUsedMb,
        cpuLoadPct: 0,
        eventLoopLagMs: 0,
        p95LatencyMs: 0,
        requestsPerMinute: 0,
        activeInstances: 1,
      };
      return json({
        serverTimestamp: nowIso,
        uptimeSeconds: Math.round(process.uptime()),
        nodeVersion: process.version,
        runtime: `vercel-serverless (${process.env.VERCEL_REGION || 'fra1'})`,
        latestTelemetry: point,
        latencyStats: {
          p50Ms: 0,
          p95Ms: 0,
          p99Ms: 0,
          avgMs: 0,
          requestsPerMinute: 0,
          bytesLast2Min: 0,
        },
        telemetryHistory: [point],
        autoScale: {
          autoScaleEnabled: false,
          minInstances: 1,
          maxInstances: 1,
          currentInstances: 1,
          targetLatencyMs: 250,
          scaleUpLoadPct: 75,
          maxBatchDocsPerInstance: 500,
          activeQueueDepth: 0,
          lastScaledAt: nowIso,
          lastScaleReason: 'Autoskalowanie zarządzane automatycznie przez Vercel Serverless (fra1).',
        },
        cloudEvents: [],
        reportedErrors: [],
        emailReceipts: [],
      });
    }
    if (path.startsWith('system/')) throw new CloudError(501, 'Lokalny symulator autoskalowania nie steruje infrastrukturą chmurową. Monitoring dostępny w Vercel.');
    if (path.startsWith('invites')) throw new CloudError(503, 'Zaproszenia zespołowe wymagają konfiguracji członkostwa. Nie nadano uprawnień.');
    if (path === 'security/test-connector') throw new CloudError(503, 'Zewnętrzny konektor skanera nie jest skonfigurowany. Nie wykonano skanowania.');
    throw new CloudError(405, 'Metoda niedozwolona.');
  } catch (error) {
    if (error instanceof CloudError) return json({ error: error.message }, undefined, error.status);
    console.error('[chronos-cloud] Request failed', error instanceof Error ? error.name : 'UnknownError');
    return json({ error: 'Backend chmurowy jest niedostępny. Sprawdź konfigurację bazy preview.' }, undefined, 503);
  }
}
export { handler as GET, handler as POST, handler as DELETE };
