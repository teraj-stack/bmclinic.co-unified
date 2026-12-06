import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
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

interface ZnanyLekarzState {
  config: ZnanyLekarzConfig;
  syncedVisits: ZnanyLekarzSyncedVisit[];
}

const REPO_PATH = path.join(process.cwd(), 'data', 'znanylekarz-integration.json');
const TMP_PATH = '/tmp/bmclinic-znanylekarz.json';

const DEFAULT_CONFIG: ZnanyLekarzConfig = {
  enabled: true,
  mode: 'widget_and_webhook',
  doctorName: 'dr Jan Bujok',
  doctorSlug: 'jan-bujok',
  zlProfileUrl:
    process.env.NEXT_PUBLIC_ZNANYLEKARZ_PROFILE_URL ||
    'https://www.znanylekarz.pl/jan-bujok/chirurg-proktolog-flebolog/warszawa',
  zlFacilityId: process.env.ZNANYLEKARZ_FACILITY_ID || '',
  zlDoctorId: process.env.ZNANYLEKARZ_DOCTOR_ID || '',
  googleCalendarTwoWaySync: true,
  autoSendBmWelcomeEmail: true,
  autoSchedule24hReminder: true,
  autoInviteHealingApp: true,
  updatedAt: new Date().toISOString(),
};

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

function readState(): ZnanyLekarzState {
  for (const p of [REPO_PATH, TMP_PATH]) {
    try {
      if (fs.existsSync(p)) {
        const parsed = JSON.parse(fs.readFileSync(p, 'utf8')) as Partial<ZnanyLekarzState>;
        return {
          config: { ...DEFAULT_CONFIG, ...(parsed.config || {}) },
          syncedVisits: Array.isArray(parsed.syncedVisits) ? parsed.syncedVisits : [],
        };
      }
    } catch {}
  }
  return {
    config: { ...DEFAULT_CONFIG },
    syncedVisits: [],
  };
}

function writeState(state: ZnanyLekarzState): void {
  const payload: ZnanyLekarzState = {
    config: state.config,
    syncedVisits: state.syncedVisits.slice(0, 150),
  };
  fs.writeFileSync(resolveWritablePath(), JSON.stringify(payload, null, 2), 'utf8');
}

export function getZnanyLekarzSnapshot(): ZnanyLekarzState {
  return readState();
}

export function updateZnanyLekarzConfig(patch: Partial<ZnanyLekarzConfig>): ZnanyLekarzConfig {
  const state = readState();
  state.config = {
    ...state.config,
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  writeState(state);
  return state.config;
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
  const state = readState();
  const extId = input.externalBookingId?.trim() || `zl-${randomUUID().slice(0, 8)}`;
  const evType = input.eventType || 'appointment_created';
  const serviceName = input.serviceName?.trim() || 'Konsultacja specjalistyczna (ZnanyLekarz.pl)';
  const doctorName = input.doctorName?.trim() || state.config.doctorName;
  const cleanEmail = (input.patientEmail || '').trim();
  const startIso = input.startAt || new Date(Date.now() + 48 * 3600 * 1000).toISOString();
  const endIso =
    input.endAt ||
    new Date((Date.parse(startIso) || Date.now()) + 30 * 60 * 1000).toISOString();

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
    status:
      evType === 'appointment_canceled'
        ? 'CANCELLED'
        : evType === 'appointment_moved'
          ? 'MOVED'
          : 'CONFIRMED',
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
  writeState(state);
  return visit;
}
