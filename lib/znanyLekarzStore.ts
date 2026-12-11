import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { prisma } from '@/lib/prisma';
import { dispatchVisitBookingWelcomeEmail } from '@/lib/patientEmailTemplates';
import { scheduleVisitReminder } from '@/lib/patientAutomationStore';

export type ZnanyLekarzMode = 'widget_and_webhook' | 'widget_only' | 'api_sync';

export interface ZnanyLekarzConfig {
  enabled: boolean;
  mode: ZnanyLekarzMode;
  doctorName: string;
  doctorSlug: string;
  zlProfileUrl: string;
  zlFacilityId: string;
  zlDoctorId: string;
  googleCalendarTwoWaySync: boolean;
  autoSendBmWelcomeEmail: boolean;
  autoSchedule24hReminder: boolean;
  autoInviteHealingApp: boolean;
  updatedAt: string;
}

export interface ZnanyLekarzSyncedVisit {
  id: string;
  externalBookingId: string;
  eventType: 'appointment_created' | 'appointment_moved' | 'appointment_canceled';
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  serviceName: string;
  doctorName: string;
  startAt: string;
  endAt: string;
  status: 'CONFIRMED' | 'MOVED' | 'CANCELLED';
  welcomeEmailSent: boolean;
  reminderScheduled: boolean;
  receivedAt: string;
}

export interface ZnanyLekarzState {
  config: ZnanyLekarzConfig;
  syncedVisits: ZnanyLekarzSyncedVisit[];
  storageBackend?: 'postgres' | 'file_fallback';
}

const REPO_PATH = path.join(process.cwd(), 'data', 'znanylekarz-integration.json');
const TMP_PATH = '/tmp/bmclinic-znanylekarz.json';

const DEFAULT_CONFIG: ZnanyLekarzConfig = {
  enabled: true,
  mode: 'widget_and_webhook',
  doctorName: 'dr Jan Bujok',
  doctorSlug: 'jan-bujok-2',
  zlProfileUrl:
    process.env.NEXT_PUBLIC_ZNANYLEKARZ_PROFILE_URL ||
    'https://www.znanylekarz.pl/jan-bujok-2/chirurg-proktolog-flebolog/warszawa',
  zlFacilityId: process.env.ZNANYLEKARZ_FACILITY_ID || '',
  zlDoctorId: process.env.ZNANYLEKARZ_DOCTOR_ID || '',
  googleCalendarTwoWaySync: true,
  autoSendBmWelcomeEmail: true,
  autoSchedule24hReminder: true,
  autoInviteHealingApp: true,
  updatedAt: new Date().toISOString(),
};

let tablesReadyPromise: Promise<boolean> | null = null;

async function ensureZnanyLekarzTables(): Promise<boolean> {
  if (!process.env.DATABASE_URL_POOLED && !process.env.DATABASE_URL) {
    return false;
  }
  if (!tablesReadyPromise) {
    tablesReadyPromise = (async () => {
      try {
        await prisma.$executeRawUnsafe(`
          CREATE TABLE IF NOT EXISTS "ZnanyLekarzSetting" (
            "id" TEXT NOT NULL PRIMARY KEY,
            "enabled" BOOLEAN NOT NULL DEFAULT true,
            "mode" TEXT NOT NULL DEFAULT 'widget_and_webhook',
            "doctorName" TEXT NOT NULL DEFAULT 'dr Jan Bujok',
            "doctorSlug" TEXT NOT NULL DEFAULT 'jan-bujok',
            "zlProfileUrl" TEXT NOT NULL,
            "zlFacilityId" TEXT NOT NULL DEFAULT '',
            "zlDoctorId" TEXT NOT NULL DEFAULT '',
            "googleCalendarTwoWaySync" BOOLEAN NOT NULL DEFAULT true,
            "autoSendBmWelcomeEmail" BOOLEAN NOT NULL DEFAULT true,
            "autoSchedule24hReminder" BOOLEAN NOT NULL DEFAULT true,
            "autoInviteHealingApp" BOOLEAN NOT NULL DEFAULT true,
            "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
          );
        `);
        await prisma.$executeRawUnsafe(`
          CREATE TABLE IF NOT EXISTS "ZnanyLekarzWebhookVisit" (
            "id" TEXT NOT NULL PRIMARY KEY,
            "externalBookingId" TEXT NOT NULL UNIQUE,
            "eventType" TEXT NOT NULL DEFAULT 'appointment_created',
            "patientName" TEXT NOT NULL,
            "patientEmail" TEXT NOT NULL DEFAULT '',
            "patientPhone" TEXT NOT NULL DEFAULT '',
            "serviceName" TEXT NOT NULL,
            "doctorName" TEXT NOT NULL,
            "startAt" TIMESTAMP(3) NOT NULL,
            "endAt" TIMESTAMP(3) NOT NULL,
            "status" TEXT NOT NULL DEFAULT 'CONFIRMED',
            "welcomeEmailSent" BOOLEAN NOT NULL DEFAULT false,
            "reminderScheduled" BOOLEAN NOT NULL DEFAULT false,
            "receivedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
          );
        `);
        await prisma.$executeRawUnsafe(`
          CREATE INDEX IF NOT EXISTS "ZnanyLekarzWebhookVisit_receivedAt_idx"
          ON "ZnanyLekarzWebhookVisit"("receivedAt" DESC);
        `);
        return true;
      } catch {
        tablesReadyPromise = null;
        return false;
      }
    })();
  }
  return tablesReadyPromise;
}

function resolveWritablePath(): string {
  try {
    const dir = path.dirname(REPO_PATH);
    fs.mkdirSync(dir, { recursive: true });
    fs.accessSync(dir, fs.constants.W_OK);
    return REPO_PATH;
  } catch {
    return TMP_PATH;
  }
}

function readFileFallbackState(): ZnanyLekarzState {
  for (const p of [REPO_PATH, TMP_PATH]) {
    try {
      if (fs.existsSync(p)) {
        const parsed = JSON.parse(fs.readFileSync(p, 'utf8')) as Partial<ZnanyLekarzState>;
        return {
          config: { ...DEFAULT_CONFIG, ...(parsed.config || {}) },
          syncedVisits: Array.isArray(parsed.syncedVisits) ? parsed.syncedVisits : [],
          storageBackend: 'file_fallback',
        };
      }
    } catch {}
  }
  return {
    config: { ...DEFAULT_CONFIG },
    syncedVisits: [],
    storageBackend: 'file_fallback',
  };
}

function writeFileFallbackState(state: ZnanyLekarzState): void {
  try {
    const payload = {
      config: state.config,
      syncedVisits: state.syncedVisits.slice(0, 150),
    };
    fs.writeFileSync(resolveWritablePath(), JSON.stringify(payload, null, 2), 'utf8');
  } catch {
    // ignore read-only FS errors in serverless environments
  }
}

function toMode(v: string | undefined): ZnanyLekarzMode {
  if (v === 'widget_only' || v === 'api_sync') return v;
  return 'widget_and_webhook';
}

export async function getZnanyLekarzSnapshot(): Promise<ZnanyLekarzState> {
  const dbReady = await ensureZnanyLekarzTables();
  if (dbReady) {
    try {
      const [settingRow, visitRows] = await Promise.all([
        prisma.znanyLekarzSetting.findUnique({ where: { id: 'default' } }),
        prisma.znanyLekarzWebhookVisit.findMany({
          orderBy: { receivedAt: 'desc' },
          take: 150,
        }),
      ]);

      const config: ZnanyLekarzConfig = settingRow
        ? {
            enabled: settingRow.enabled,
            mode: toMode(settingRow.mode),
            doctorName: settingRow.doctorName,
            doctorSlug: settingRow.doctorSlug,
            zlProfileUrl: settingRow.zlProfileUrl,
            zlFacilityId: settingRow.zlFacilityId,
            zlDoctorId: settingRow.zlDoctorId,
            googleCalendarTwoWaySync: settingRow.googleCalendarTwoWaySync,
            autoSendBmWelcomeEmail: settingRow.autoSendBmWelcomeEmail,
            autoSchedule24hReminder: settingRow.autoSchedule24hReminder,
            autoInviteHealingApp: settingRow.autoInviteHealingApp,
            updatedAt: settingRow.updatedAt.toISOString(),
          }
        : { ...DEFAULT_CONFIG };

      const syncedVisits: ZnanyLekarzSyncedVisit[] = visitRows.map((v) => ({
        id: v.id,
        externalBookingId: v.externalBookingId,
        eventType:
          v.eventType === 'appointment_moved' || v.eventType === 'appointment_canceled'
            ? v.eventType
            : 'appointment_created',
        patientName: v.patientName,
        patientEmail: v.patientEmail,
        patientPhone: v.patientPhone,
        serviceName: v.serviceName,
        doctorName: v.doctorName,
        startAt: v.startAt.toISOString(),
        endAt: v.endAt.toISOString(),
        status:
          v.status === 'MOVED' || v.status === 'CANCELLED' ? v.status : 'CONFIRMED',
        welcomeEmailSent: v.welcomeEmailSent,
        reminderScheduled: v.reminderScheduled,
        receivedAt: v.receivedAt.toISOString(),
      }));

      return { config, syncedVisits, storageBackend: 'postgres' };
    } catch {
      // Fall back transparently if DB connection drops
    }
  }

  return readFileFallbackState();
}

export async function updateZnanyLekarzConfig(
  patch: Partial<ZnanyLekarzConfig>
): Promise<ZnanyLekarzConfig> {
  const current = await getZnanyLekarzSnapshot();
  const next: ZnanyLekarzConfig = {
    ...current.config,
    ...Object.fromEntries(Object.entries(patch).filter(([, val]) => val !== undefined)),
    updatedAt: new Date().toISOString(),
  };

  const dbReady = await ensureZnanyLekarzTables();
  if (dbReady) {
    try {
      const saved = await prisma.znanyLekarzSetting.upsert({
        where: { id: 'default' },
        create: {
          id: 'default',
          enabled: next.enabled,
          mode: next.mode,
          doctorName: next.doctorName,
          doctorSlug: next.doctorSlug,
          zlProfileUrl: next.zlProfileUrl,
          zlFacilityId: next.zlFacilityId,
          zlDoctorId: next.zlDoctorId,
          googleCalendarTwoWaySync: next.googleCalendarTwoWaySync,
          autoSendBmWelcomeEmail: next.autoSendBmWelcomeEmail,
          autoSchedule24hReminder: next.autoSchedule24hReminder,
          autoInviteHealingApp: next.autoInviteHealingApp,
        },
        update: {
          enabled: next.enabled,
          mode: next.mode,
          doctorName: next.doctorName,
          doctorSlug: next.doctorSlug,
          zlProfileUrl: next.zlProfileUrl,
          zlFacilityId: next.zlFacilityId,
          zlDoctorId: next.zlDoctorId,
          googleCalendarTwoWaySync: next.googleCalendarTwoWaySync,
          autoSendBmWelcomeEmail: next.autoSendBmWelcomeEmail,
          autoSchedule24hReminder: next.autoSchedule24hReminder,
          autoInviteHealingApp: next.autoInviteHealingApp,
        },
      });
      return {
        ...next,
        updatedAt: saved.updatedAt.toISOString(),
      };
    } catch {
      // fall through to file fallback
    }
  }

  writeFileFallbackState({ ...current, config: next });
  return next;
}

export async function ingestZnanyLekarzBookingEvent(input: {
  externalBookingId?: string;
  eventType?: 'appointment_created' | 'appointment_moved' | 'appointment_canceled';
  patientName: string;
  patientEmail?: string;
  patientPhone?: string;
  serviceName?: string;
  doctorName?: string;
  startAt: string;
  endAt?: string;
}): Promise<ZnanyLekarzSyncedVisit> {
  const state = await getZnanyLekarzSnapshot();
  const extId = input.externalBookingId?.trim() || `zl-${randomUUID().slice(0, 8)}`;
  const evType = input.eventType || 'appointment_created';
  const serviceName = input.serviceName?.trim() || 'Konsultacja specjalistyczna (ZnanyLekarz.pl)';
  const doctorName = input.doctorName?.trim() || state.config.doctorName;
  const cleanEmail = (input.patientEmail || '').trim();
  const parsedStartMs = Date.parse(input.startAt);
  const startDate = Number.isFinite(parsedStartMs)
    ? new Date(parsedStartMs)
    : new Date(Date.now() + 48 * 3600 * 1000);
  const parsedEndMs = input.endAt ? Date.parse(input.endAt) : NaN;
  const endDate = Number.isFinite(parsedEndMs)
    ? new Date(parsedEndMs)
    : new Date(startDate.getTime() + 30 * 60 * 1000);
  const startIso = startDate.toISOString();
  const endIso = endDate.toISOString();

  let welcomeEmailSent = false;
  let reminderScheduled = false;

  if (evType === 'appointment_created' && cleanEmail.includes('@')) {
    if (state.config.autoSendBmWelcomeEmail) {
      const mail = await dispatchVisitBookingWelcomeEmail({
        to: cleanEmail,
        patientName: input.patientName,
        serviceName: `${serviceName} (rezerwacja ZnanyLekarz)`,
        visitId: extId,
        start: startIso,
        end: endIso,
      });
      welcomeEmailSent = Boolean(mail);
    }
    if (state.config.autoSchedule24hReminder) {
      scheduleVisitReminder({
        visitId: extId,
        patientEmail: cleanEmail,
        patientName: input.patientName,
        serviceName,
        visitStart: startIso,
      });
      reminderScheduled = true;
    }
  }

  const visitStatus: ZnanyLekarzSyncedVisit['status'] =
    evType === 'appointment_canceled'
      ? 'CANCELLED'
      : evType === 'appointment_moved'
        ? 'MOVED'
        : 'CONFIRMED';

  const dbReady = await ensureZnanyLekarzTables();
  if (dbReady) {
    try {
      const saved = await prisma.znanyLekarzWebhookVisit.upsert({
        where: { externalBookingId: extId },
        create: {
          id: `zlsync-${randomUUID().slice(0, 8)}`,
          externalBookingId: extId,
          eventType: evType,
          patientName: input.patientName || 'Pacjent ZnanyLekarz',
          patientEmail: cleanEmail,
          patientPhone: (input.patientPhone || '').trim(),
          serviceName,
          doctorName,
          startAt: startDate,
          endAt: endDate,
          status: visitStatus,
          welcomeEmailSent,
          reminderScheduled,
        },
        update: {
          eventType: evType,
          patientName: input.patientName || 'Pacjent ZnanyLekarz',
          patientEmail: cleanEmail,
          patientPhone: (input.patientPhone || '').trim(),
          serviceName,
          doctorName,
          startAt: startDate,
          endAt: endDate,
          status: visitStatus,
          welcomeEmailSent,
          reminderScheduled,
          receivedAt: new Date(),
        },
      });

      return {
        id: saved.id,
        externalBookingId: saved.externalBookingId,
        eventType: evType,
        patientName: saved.patientName,
        patientEmail: saved.patientEmail,
        patientPhone: saved.patientPhone,
        serviceName: saved.serviceName,
        doctorName: saved.doctorName,
        startAt: saved.startAt.toISOString(),
        endAt: saved.endAt.toISOString(),
        status: visitStatus,
        welcomeEmailSent: saved.welcomeEmailSent,
        reminderScheduled: saved.reminderScheduled,
        receivedAt: saved.receivedAt.toISOString(),
      };
    } catch {
      // fallback below
    }
  }

  const visit: ZnanyLekarzSyncedVisit = {
    id: `zlsync-${randomUUID().slice(0, 8)}`,
    externalBookingId: extId,
    eventType: evType,
    patientName: input.patientName || 'Pacjent ZnanyLekarz',
    patientEmail: cleanEmail,
    patientPhone: (input.patientPhone || '').trim(),
    serviceName,
    doctorName,
    startAt: startIso,
    endAt: endIso,
    status: visitStatus,
    welcomeEmailSent,
    reminderScheduled,
    receivedAt: new Date().toISOString(),
  };

  const existingIdx = state.syncedVisits.findIndex((v) => v.externalBookingId === extId);
  if (existingIdx >= 0) {
    state.syncedVisits[existingIdx] = visit;
  } else {
    state.syncedVisits.unshift(visit);
  }
  writeFileFallbackState(state);
  return visit;
}

export interface ZnanyLekarzSpecialtyCount {
  key: 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka' | 'inne';
  label: string;
  confirmed: number;
  total: number;
}

export interface ZnanyLekarzAnalyticsSummary {
  enabled: boolean;
  storageBackend: 'postgres' | 'file_fallback';
  facilityIdConfigured: boolean;
  doctorIdConfigured: boolean;
  webhookSecretConfigured: boolean;
  apiTokenConfigured: boolean;
  readyForProductionSync: boolean;
  totalVisits: number;
  confirmedCount: number;
  movedCount: number;
  cancelledCount: number;
  last28dConfirmed: number;
  last7dConfirmed: number;
  bySpecialty: ZnanyLekarzSpecialtyCount[];
  lastReceivedAt: string | null;
}

function classifyZnanyLekarzSpecialty(
  serviceName: string
): ZnanyLekarzSpecialtyCount['key'] {
  const s = serviceName.toLowerCase();
  if (/proktolog|hemoroid|szczelin|przetok|anoskop|odbyt/.test(s)) return 'proktologia';
  if (/flebolog|żylak|zylak|doppler|naczyn|evlt|clacs|skleroterap|pajączk|pajaczk/.test(s))
    return 'flebologia';
  if (/chirurg|znamion|tłuszczak|tluszczak|kaszak|paznok|szw|przepukl/.test(s))
    return 'chirurgia';
  if (/estet|laser|botoks|kwas|skór|skor|mezoterap|stymulator|wolumetr/.test(s))
    return 'estetyka';
  return 'inne';
}

export async function getZnanyLekarzAnalyticsSummary(
  days = 28
): Promise<ZnanyLekarzAnalyticsSummary> {
  const snap = await getZnanyLekarzSnapshot();
  const now = Date.now();
  const ms28d = days * 86400 * 1000;
  const ms7d = 7 * 86400 * 1000;

  let confirmedCount = 0;
  let movedCount = 0;
  let cancelledCount = 0;
  let last28dConfirmed = 0;
  let last7dConfirmed = 0;

  const buckets: Record<ZnanyLekarzSpecialtyCount['key'], ZnanyLekarzSpecialtyCount> = {
    proktologia: { key: 'proktologia', label: 'Proktologia', confirmed: 0, total: 0 },
    flebologia: { key: 'flebologia', label: 'Flebologia', confirmed: 0, total: 0 },
    chirurgia: { key: 'chirurgia', label: 'Chirurgia ogólna', confirmed: 0, total: 0 },
    estetyka: { key: 'estetyka', label: 'Medycyna estetyczna', confirmed: 0, total: 0 },
    inne: { key: 'inne', label: 'Pozostałe konsultacje', confirmed: 0, total: 0 },
  };

  for (const v of snap.syncedVisits) {
    const spec = classifyZnanyLekarzSpecialty(v.serviceName || '');
    buckets[spec].total += 1;

    if (v.status === 'CANCELLED') {
      cancelledCount += 1;
    } else if (v.status === 'MOVED') {
      movedCount += 1;
    } else {
      confirmedCount += 1;
      buckets[spec].confirmed += 1;
      const ts = Date.parse(v.receivedAt || v.startAt);
      if (Number.isFinite(ts)) {
        if (now - ts <= ms28d) last28dConfirmed += 1;
        if (now - ts <= ms7d) last7dConfirmed += 1;
      }
    }
  }

  const facilityIdConfigured = Boolean(
    snap.config.zlFacilityId?.trim() || process.env.ZNANYLEKARZ_FACILITY_ID?.trim()
  );
  const doctorIdConfigured = Boolean(
    snap.config.zlDoctorId?.trim() || process.env.ZNANYLEKARZ_DOCTOR_ID?.trim()
  );
  const webhookSecretConfigured = Boolean(process.env.ZNANYLEKARZ_WEBHOOK_SECRET?.trim());
  const apiTokenConfigured = Boolean(process.env.ZNANYLEKARZ_API_TOKEN?.trim());

  return {
    enabled: snap.config.enabled,
    storageBackend: snap.storageBackend || 'file_fallback',
    facilityIdConfigured,
    doctorIdConfigured,
    webhookSecretConfigured,
    apiTokenConfigured,
    readyForProductionSync:
      snap.config.enabled && facilityIdConfigured && doctorIdConfigured && webhookSecretConfigured,
    totalVisits: snap.syncedVisits.length,
    confirmedCount,
    movedCount,
    cancelledCount,
    last28dConfirmed,
    last7dConfirmed,
    bySpecialty: Object.values(buckets),
    lastReceivedAt: snap.syncedVisits[0]?.receivedAt || null,
  };
}
