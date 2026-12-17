import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';

export interface PatientJournalNote {
  id: string;
  text: string;
  category: string;
  createdAt: string;
}

export interface SavedInteractiveGuide {
  slug: string;
  title: string;
  zone: string;
  activeStep: number;
  checkedIds: string[];
  totalChecklist: number;
  note: string;
  updatedAt: string;
}

export interface PatientZoneAccount {
  id: string;
  login: string;
  loginKey: string;
  email: string;
  phone: string;
  interest: string;
  createdAt: string;
  lastLoginAt: string;
  viewedMaterials: string[];
  checklistDone: string[];
  notes: PatientJournalNote[];
  savedGuides?: SavedInteractiveGuide[];
  callbackRequestedAt?: string;
  callbackTopic?: string;
}

interface PatientZoneState {
  updatedAt: string;
  accounts: PatientZoneAccount[];
}

const REPO_STORE_PATH = path.join(process.cwd(), 'data', 'patient-zone.json');
const TMP_STORE_PATH = '/tmp/bmclinic-patient-zone.json';

function resolveWritableStorePath(): string {
  try {
    const dir = path.dirname(REPO_STORE_PATH);
    fs.mkdirSync(dir, { recursive: true });
    fs.accessSync(dir, fs.constants.W_OK);
    return REPO_STORE_PATH;
  } catch {
    return TMP_STORE_PATH;
  }
}

function readState(): PatientZoneState {
  const candidates = [REPO_STORE_PATH, TMP_STORE_PATH];
  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, 'utf8');
        const parsed = JSON.parse(raw) as Partial<PatientZoneState>;
        if (Array.isArray(parsed.accounts)) {
          return {
            updatedAt: String(parsed.updatedAt || new Date().toISOString()),
            accounts: parsed.accounts,
          };
        }
      }
    } catch {
      // Try next fallback path
    }
  }
  return { updatedAt: new Date().toISOString(), accounts: [] };
}

function writeState(state: PatientZoneState): void {
  const next: PatientZoneState = {
    updatedAt: new Date().toISOString(),
    accounts: state.accounts,
  };
  const json = JSON.stringify(next, null, 2);
  const target = resolveWritableStorePath();
  fs.writeFileSync(target, json, 'utf8');
}

export function normalizeLoginKey(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function normalizePhoneKey(value: string): string {
  return value.replace(/[^\d+]/g, '');
}

export function looksLikeEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function looksLikePhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function findPatientAccount(identifier: string): PatientZoneAccount | null {
  const raw = identifier.trim();
  if (!raw) return null;
  const state = readState();
  const key = normalizeLoginKey(raw);
  const phoneKey = normalizePhoneKey(raw);

  return (
    state.accounts.find((acc) => {
      if (acc.loginKey === key) return true;
      if (acc.email && acc.email.toLowerCase() === key) return true;
      if (phoneKey.length >= 7 && acc.phone && normalizePhoneKey(acc.phone).endsWith(phoneKey.slice(-9))) {
        return true;
      }
      return false;
    }) ?? null
  );
}

export function getPatientAccountById(id: string): PatientZoneAccount | null {
  if (!id) return null;
  const state = readState();
  return state.accounts.find((a) => a.id === id) ?? null;
}

export function upsertPatientAccount(input: {
  login: string;
  email?: string;
  phone?: string;
  interest?: string;
}): PatientZoneAccount {
  const state = readState();
  const cleanLogin = input.login.trim();
  const loginKey = normalizeLoginKey(cleanLogin);
  const cleanEmail = (input.email || '').trim().toLowerCase();
  const cleanPhone = (input.phone || '').trim();
  const now = new Date().toISOString();

  const existingIndex = state.accounts.findIndex(
    (acc) =>
      acc.loginKey === loginKey ||
      (cleanEmail && acc.email.toLowerCase() === cleanEmail) ||
      (cleanPhone &&
        normalizePhoneKey(cleanPhone).length >= 7 &&
        normalizePhoneKey(acc.phone) === normalizePhoneKey(cleanPhone))
  );

  if (existingIndex >= 0) {
    const prev = state.accounts[existingIndex];
    const updated: PatientZoneAccount = {
      ...prev,
      login: cleanLogin || prev.login,
      loginKey: loginKey || prev.loginKey,
      email: cleanEmail || prev.email,
      phone: cleanPhone || prev.phone,
      interest: input.interest || prev.interest || 'ogolne',
      lastLoginAt: now,
    };
    state.accounts[existingIndex] = updated;
    writeState(state);
    return updated;
  }

  const created: PatientZoneAccount = {
    id: `pat-${randomUUID().slice(0, 8)}`,
    login: cleanLogin,
    loginKey,
    email: cleanEmail,
    phone: cleanPhone,
    interest: input.interest || 'ogolne',
    createdAt: now,
    lastLoginAt: now,
    viewedMaterials: [],
    checklistDone: [],
    notes: [],
    savedGuides: [],
  };
  state.accounts.unshift(created);
  writeState(state);
  return created;
}

export function touchPatientLogin(id: string): PatientZoneAccount | null {
  const state = readState();
  const idx = state.accounts.findIndex((a) => a.id === id);
  if (idx < 0) return null;
  state.accounts[idx] = {
    ...state.accounts[idx],
    lastLoginAt: new Date().toISOString(),
  };
  writeState(state);
  return state.accounts[idx];
}

export function ensurePatientAccountForSession(session: {
  id: string;
  login: string;
  email: string;
  phone: string;
}): PatientZoneAccount {
  const existing =
    getPatientAccountById(session.id) ||
    findPatientAccount(session.login) ||
    findPatientAccount(session.email) ||
    findPatientAccount(session.phone);
  if (existing) return existing;

  return upsertPatientAccount({
    login: session.login || session.email || session.phone || 'Pacjent',
    email: session.email,
    phone: session.phone,
    interest: 'ogolne',
  });
}

export function updatePatientWorkspace(
  accountId: string,
  action:
    | { type: 'view_material'; materialId: string }
    | { type: 'toggle_checklist'; itemId: string }
    | { type: 'add_note'; text: string; category?: string }
    | { type: 'delete_note'; noteId: string }
    | { type: 'update_contact'; login?: string; email?: string; phone?: string; interest?: string }
    | { type: 'request_callback'; topic?: string }
    | {
        type: 'save_guide';
        slug: string;
        title: string;
        zone: string;
        activeStep: number;
        checkedIds: string[];
        totalChecklist: number;
        note: string;
      }
    | { type: 'remove_saved_guide'; slug: string }
): PatientZoneAccount | null {
  const state = readState();
  const idx = state.accounts.findIndex((a) => a.id === accountId);
  if (idx < 0) return null;

  const acc = { ...state.accounts[idx] };
  const now = new Date().toISOString();

  if (action.type === 'view_material') {
    const set = new Set(acc.viewedMaterials || []);
    set.add(action.materialId);
    acc.viewedMaterials = Array.from(set);
    acc.lastLoginAt = now;
  } else if (action.type === 'toggle_checklist') {
    const current = new Set(acc.checklistDone || []);
    if (current.has(action.itemId)) {
      current.delete(action.itemId);
    } else {
      current.add(action.itemId);
    }
    acc.checklistDone = Array.from(current);
  } else if (action.type === 'add_note') {
    const text = action.text.trim();
    if (text) {
      const note: PatientJournalNote = {
        id: `note-${randomUUID().slice(0, 8)}`,
        text,
        category: action.category || 'Pytanie do lekarza',
        createdAt: now,
      };
      acc.notes = [note, ...(acc.notes || [])].slice(0, 50);
    }
  } else if (action.type === 'delete_note') {
    acc.notes = (acc.notes || []).filter((n) => n.id !== action.noteId);
  } else if (action.type === 'update_contact') {
    if (action.login && action.login.trim().length >= 2) {
      acc.login = action.login.trim();
      acc.loginKey = normalizeLoginKey(action.login);
    }
    if (action.email !== undefined) {
      acc.email = action.email.trim().toLowerCase();
    }
    if (action.phone !== undefined) {
      acc.phone = action.phone.trim();
    }
    if (action.interest !== undefined) {
      acc.interest = action.interest;
    }
  } else if (action.type === 'request_callback') {
    acc.callbackRequestedAt = now;
    acc.callbackTopic = action.topic || 'Prośba o kontakt ze Strefy Pacjenta';
  } else if (action.type === 'save_guide') {
    const existing = Array.isArray(acc.savedGuides) ? acc.savedGuides : [];
    const entry: SavedInteractiveGuide = {
      slug: action.slug,
      title: action.title,
      zone: action.zone,
      activeStep: action.activeStep,
      checkedIds: Array.from(new Set(action.checkedIds)),
      totalChecklist: action.totalChecklist,
      note: action.note.trim().slice(0, 2000),
      updatedAt: now,
    };
    acc.savedGuides = [entry, ...existing.filter((g) => g.slug !== action.slug)].slice(0, 30);
    acc.lastLoginAt = now;
  } else if (action.type === 'remove_saved_guide') {
    acc.savedGuides = (acc.savedGuides || []).filter((g) => g.slug !== action.slug);
  }

  state.accounts[idx] = acc;
  writeState(state);
  return acc;
}

export function listPatientLeads(limit = 50): PatientZoneAccount[] {
  const state = readState();
  return [...state.accounts]
    .sort((a, b) => b.lastLoginAt.localeCompare(a.lastLoginAt))
    .slice(0, limit);
}
