import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getConsentByCode } from '@/lib/preOpProcedureEmails';
import { denyUnauthorized } from '@/lib/authGuard';
import { assertSuperagentSafePayload } from '@/lib/superagentEngine';

export const dynamic = 'force-dynamic';

interface PreOpSubmission {
  id: string;
  consentCode: string;
  procedureTitle: string;
  fullName: string;
  phone: string;
  email: string;
  medications: string;
  bloodThinners: 'nie' | 'tak' | 'nie_wiem';
  allergies: string;
  chronicConditions: string;
  readProcedureInfo: boolean;
  questionsForDoctor: string;
  submittedAt: string;
}

const DATA_FILE = path.join(process.cwd(), 'data', 'preop-submissions.json');
const TMP_FILE = '/tmp/bmclinic-preop-submissions.json';

function readSubmissions(): PreOpSubmission[] {
  for (const p of [DATA_FILE, TMP_FILE]) {
    try {
      if (fs.existsSync(p)) {
        const parsed = JSON.parse(fs.readFileSync(p, 'utf8'));
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {}
  }
  return [];
}

function saveSubmission(item: PreOpSubmission) {
  const current = readSubmissions();
  const next = [item, ...current].slice(0, 250);
  try {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(next, null, 2), 'utf8');
  } catch {
    fs.writeFileSync(TMP_FILE, JSON.stringify(next, null, 2), 'utf8');
  }
}

export async function GET() {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;
  const items = readSubmissions();
  return NextResponse.json(
    { ok: true, count: items.length, recent: items.slice(0, 25) },
    { headers: { 'Cache-Control': 'no-store, max-age=0' } }
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const safety = assertSuperagentSafePayload({
      fullName: body.fullName,
      phone: body.phone,
      email: body.email,
      medications: body.medications,
      allergies: body.allergies,
      chronicConditions: body.chronicConditions,
      questionsForDoctor: body.questionsForDoctor,
    });
    if (!safety.allowed) {
      return NextResponse.json(
        { ok: false, error: safety.verdict.reasoning, cwe_codes: safety.verdict.cwe_codes },
        { status: 403 }
      );
    }
    const fullName = String(body.fullName || '').trim();
    const phone = String(body.phone || '').trim();
    if (!fullName || !phone) {
      return NextResponse.json(
        { ok: false, error: 'Podaj imię i nazwisko oraz numer telefonu kontaktowego.' },
        { status: 400 }
      );
    }
    const doc = getConsentByCode(String(body.consentCode || 'P03'));
    const entry: PreOpSubmission = {
      id: `preop-${randomUUID().slice(0, 8)}`,
      consentCode: doc.code,
      procedureTitle: doc.shortTitle,
      fullName,
      phone,
      email: String(body.email || '').trim(),
      medications: String(body.medications || 'Brak stałych leków').trim(),
      bloodThinners:
        body.bloodThinners === 'tak' || body.bloodThinners === 'nie_wiem'
          ? body.bloodThinners
          : 'nie',
      allergies: String(body.allergies || 'Brak zgłoszonych alergii').trim(),
      chronicConditions: String(body.chronicConditions || '').trim(),
      readProcedureInfo: Boolean(body.readProcedureInfo),
      questionsForDoctor: String(body.questionsForDoctor || '').trim(),
      submittedAt: new Date().toISOString(),
    };
    saveSubmission(entry);
    return NextResponse.json(
      {
        ok: true,
        submission: {
          id: entry.id,
          consentCode: entry.consentCode,
          procedureTitle: entry.procedureTitle,
          submittedAt: entry.submittedAt,
        },
      },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Nie udało się zapisać formularza przedzabiegowego.' },
      { status: 500 }
    );
  }
}
