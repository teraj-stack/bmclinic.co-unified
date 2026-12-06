import fs from 'fs';
import path from 'path';
import { randomInt, randomUUID } from 'crypto';
import { normalizePhoneKey } from '@/lib/patientZoneStore';

export type AccountScope = 'patient' | 'shop' | 'booking' | 'reminder';

export type FunnelStep =
  | 'view_portal'
  | 'start_phone'
  | 'sms_sent'
  | 'sms_verified'
  | 'registered'
  | 'booking_welcome_sent'
  | 'booking_reminder_scheduled'
  | 'abandoned';

export interface PatientOtpChallenge {
  id: string;
  phone: string;
  phoneKey: string;
  code: string;
  accountScope: AccountScope;
  interest: string;
  createdAt: string;
  expiresAt: string;
  verifiedAt?: string;
}

export interface PatientFunnelEvent {
  id: string;
  step: FunnelStep;
  mode: string;
  accountScope: AccountScope;
  meta?: string;
  createdAt: string;
}

export interface PatientEmailOutboxItem {
  id: string;
  to: string;
  recipientName: string;
  accountScope: AccountScope;
  subject: string;
  previewText: string;
  htmlBody: string;
  status: 'sent' | 'queued_offline';
  createdAt: string;
}

export interface ScheduledVisitReminder {
  id: string;
  visitId: string;
  patientEmail: string;
  patientName: string;
  serviceName: string;
  visitStart: string;
  remindAt: string;
  status: 'scheduled' | 'sent' | 'queued_offline';
  createdAt: string;
  dispatchedAt?: string;
}

interface AutomationState {
  updatedAt: string;
  otpChallenges: PatientOtpChallenge[];
  funnelEvents: PatientFunnelEvent[];
  emailOutbox: PatientEmailOutboxItem[];
  scheduledReminders: ScheduledVisitReminder[];
}

const REPO_PATH = path.join(process.cwd(), 'data', 'patient-automation.json');
const TMP_PATH = '/tmp/bmclinic-patient-automation.json';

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

function readState(): AutomationState {
  for (const candidate of [REPO_PATH, TMP_PATH]) {
    try {
      if (fs.existsSync(candidate)) {
        const raw = fs.readFileSync(candidate, 'utf8');
        const parsed = JSON.parse(raw) as Partial<AutomationState>;
        return {
          updatedAt: String(parsed.updatedAt || new Date().toISOString()),
          otpChallenges: Array.isArray(parsed.otpChallenges) ? parsed.otpChallenges : [],
          funnelEvents: Array.isArray(parsed.funnelEvents) ? parsed.funnelEvents : [],
          emailOutbox: Array.isArray(parsed.emailOutbox) ? parsed.emailOutbox : [],
          scheduledReminders: Array.isArray(parsed.scheduledReminders)
            ? parsed.scheduledReminders
            : [],
        };
      }
    } catch {}
  }
  return {
    updatedAt: new Date().toISOString(),
    otpChallenges: [],
    funnelEvents: [],
    emailOutbox: [],
    scheduledReminders: [],
  };
}

function writeState(state: AutomationState): void {
  const payload: AutomationState = {
    updatedAt: new Date().toISOString(),
    otpChallenges: state.otpChallenges.slice(0, 120),
    funnelEvents: state.funnelEvents.slice(0, 400),
    emailOutbox: state.emailOutbox.slice(0, 120),
    scheduledReminders: state.scheduledReminders.slice(0, 160),
  };
  fs.writeFileSync(resolveWritablePath(), JSON.stringify(payload, null, 2), 'utf8');
}

export function createOtpChallenge(input: {
  phone: string;
  accountScope?: AccountScope;
  interest?: string;
}): PatientOtpChallenge {
  const state = readState();
  const code = String(randomInt(100000, 999999));
  const now = Date.now();
  const challenge: PatientOtpChallenge = {
    id: `otp-${randomUUID().slice(0, 8)}`,
    phone: input.phone.trim(),
    phoneKey: normalizePhoneKey(input.phone),
    code,
    accountScope: input.accountScope === 'shop' ? 'shop' : 'patient',
    interest: (input.interest || 'ogolne').trim(),
    createdAt: new Date(now).toISOString(),
    expiresAt: new Date(now + 10 * 60 * 1000).toISOString(),
  };

  state.otpChallenges.unshift(challenge);
  writeState(state);
  return challenge;
}

export function verifyOtpChallenge(phone: string, code: string): PatientOtpChallenge | null {
  const state = readState();
  const phoneKey = normalizePhoneKey(phone);
  const cleanCode = code.replace(/\D/g, '').trim();
  if (!phoneKey || cleanCode.length < 4) return null;

  const now = Date.now();
  const idx = state.otpChallenges.findIndex((c) => {
    const tailMatch =
      c.phoneKey === phoneKey ||
      (c.phoneKey.length >= 9 && phoneKey.length >= 9 && c.phoneKey.slice(-9) === phoneKey.slice(-9));
    return (
      tailMatch &&
      c.code === cleanCode &&
      !c.verifiedAt &&
      Date.parse(c.expiresAt) >= now
    );
  });

  if (idx < 0) return null;
  state.otpChallenges[idx] = {
    ...state.otpChallenges[idx],
    verifiedAt: new Date(now).toISOString(),
  };
  writeState(state);
  return state.otpChallenges[idx];
}

export function recordFunnelEvent(input: {
  step: FunnelStep;
  mode?: string;
  accountScope?: AccountScope;
  meta?: string;
}): PatientFunnelEvent {
  const state = readState();
  const ev: PatientFunnelEvent = {
    id: `ev-${randomUUID().slice(0, 8)}`,
    step: input.step,
    mode: (input.mode || 'sms_otp').slice(0, 40),
    accountScope: input.accountScope || 'patient',
    meta: input.meta ? String(input.meta).slice(0, 140) : undefined,
    createdAt: new Date().toISOString(),
  };
  state.funnelEvents.unshift(ev);
  writeState(state);
  return ev;
}

export function logOutboxEmail(
  item: Omit<PatientEmailOutboxItem, 'id' | 'createdAt'>
): PatientEmailOutboxItem {
  const state = readState();
  const entry: PatientEmailOutboxItem = {
    id: `mail-${randomUUID().slice(0, 8)}`,
    ...item,
    createdAt: new Date().toISOString(),
  };
  state.emailOutbox.unshift(entry);
  writeState(state);
  return entry;
}

export function scheduleVisitReminder(input: {
  visitId: string;
  patientEmail: string;
  patientName: string;
  serviceName: string;
  visitStart: string;
}): ScheduledVisitReminder {
  const state = readState();
  const startMs = Date.parse(input.visitStart) || Date.now() + 48 * 3600 * 1000;
  // Domyślnie automatyczne przypomnienie wysyłane na 24h przed wizytą
  const remindMs = Math.max(Date.now() + 60 * 1000, startMs - 24 * 3600 * 1000);
  const item: ScheduledVisitReminder = {
    id: `rem-${randomUUID().slice(0, 8)}`,
    visitId: input.visitId,
    patientEmail: input.patientEmail,
    patientName: input.patientName || 'Pacjencie',
    serviceName: input.serviceName,
    visitStart: input.visitStart,
    remindAt: new Date(remindMs).toISOString(),
    status: 'scheduled',
    createdAt: new Date().toISOString(),
  };
  state.scheduledReminders.unshift(item);
  writeState(state);
  return item;
}

export function listDueScheduledReminders(): ScheduledVisitReminder[] {
  const state = readState();
  const now = Date.now();
  return state.scheduledReminders.filter(
    (r) => r.status === 'scheduled' && Date.parse(r.remindAt) <= now
  );
}

export function markReminderDispatched(
  reminderId: string,
  status: 'sent' | 'queued_offline'
): void {
  const state = readState();
  const idx = state.scheduledReminders.findIndex((r) => r.id === reminderId);
  if (idx >= 0) {
    state.scheduledReminders[idx] = {
      ...state.scheduledReminders[idx],
      status,
      dispatchedAt: new Date().toISOString(),
    };
    writeState(state);
  }
}

export function getAutomationSummary() {
  const state = readState();
  const counts = state.funnelEvents.reduce(
    (acc, ev) => {
      acc[ev.step] = (acc[ev.step] || 0) + 1;
      return acc;
    },
    {} as Record<FunnelStep, number>
  );

  const portalViews = counts.view_portal || 0;
  const starts = (counts.start_phone || 0) + (counts.sms_sent || 0);
  const completed = (counts.sms_verified || 0) + (counts.registered || 0);
  const abandoned = counts.abandoned || 0;
  const denom = Math.max(1, completed + abandoned);

  return {
    updatedAt: state.updatedAt,
    portalViews,
    smsSent: counts.sms_sent || 0,
    smsVerified: counts.sms_verified || 0,
    registered: counts.registered || 0,
    abandonedCount: abandoned,
    startsCount: starts,
    completionRatePct: completed + abandoned > 0 ? Math.round((completed / denom) * 100) : 100,
    recentEvents: state.funnelEvents.slice(0, 12),
    outboxCount: state.emailOutbox.length,
    scheduledRemindersCount: state.scheduledReminders.length,
    scheduledReminders: state.scheduledReminders.slice(0, 10),
    recentEmails: state.emailOutbox.slice(0, 8).map((m) => ({
      id: m.id,
      to: m.to,
      recipientName: m.recipientName,
      accountScope: m.accountScope,
      subject: m.subject,
      previewText: m.previewText,
      status: m.status,
      createdAt: m.createdAt,
    })),
  };
}
