import fs from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  getPatientSession,
  PATIENT_COOKIE_NAME,
  signPatientSession,
  type PatientSessionUser,
} from '@/lib/patientSession';
import {
  ensurePatientAccountForSession,
  looksLikeEmail,
  looksLikePhone,
  updatePatientWorkspace,
} from '@/lib/patientZoneStore';
import { assertSuperagentSafePayload } from '@/lib/superagentEngine';

export async function GET() {
  const session = await getPatientSession();
  if (!session) {
    return NextResponse.json({ error: 'Wymagane zalogowanie do Strefy Pacjenta.' }, { status: 401 });
  }
  const account = ensurePatientAccountForSession(session);
  return NextResponse.json({ ok: true, patient: session, account });
}

export async function PATCH(req: NextRequest) {
  const session = await getPatientSession();
  if (!session) {
    return NextResponse.json({ error: 'Wymagane zalogowanie do Strefy Pacjenta.' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const action = String(body?.action || '');
    const current = ensurePatientAccountForSession(session);

    if (action === 'view_material') {
      const materialId = String(body?.materialId || '').trim();
      if (!materialId) {
        return NextResponse.json({ error: 'Brak identyfikatora materiału.' }, { status: 400 });
      }
      const updated = updatePatientWorkspace(current.id, { type: 'view_material', materialId });
      return NextResponse.json({ ok: true, account: updated });
    }

    if (action === 'toggle_checklist') {
      const itemId = String(body?.itemId || '').trim();
      if (!itemId) {
        return NextResponse.json({ error: 'Brak identyfikatora pozycji.' }, { status: 400 });
      }
      const updated = updatePatientWorkspace(current.id, { type: 'toggle_checklist', itemId });
      return NextResponse.json({ ok: true, account: updated });
    }

    if (action === 'add_note') {
      const text = String(body?.text || '').trim();
      const category = String(body?.category || 'Pytanie do lekarza').trim();
      if (text.length < 2 || text.length > 2000) {
        return NextResponse.json(
          { error: 'Wpisz notatkę (od 2 do 2000 znaków).' },
          { status: 400 }
        );
      }
      const safety = assertSuperagentSafePayload({ text, category });
      if (!safety.allowed) {
        return NextResponse.json(
          { error: safety.verdict.reasoning, cwe_codes: safety.verdict.cwe_codes },
          { status: 403 }
        );
      }
      const updated = updatePatientWorkspace(current.id, {
        type: 'add_note',
        text,
        category,
      });
      return NextResponse.json({ ok: true, account: updated });
    }

    if (action === 'delete_note') {
      const noteId = String(body?.noteId || '').trim();
      if (!noteId) {
        return NextResponse.json({ error: 'Brak ID notatki.' }, { status: 400 });
      }
      const updated = updatePatientWorkspace(current.id, { type: 'delete_note', noteId });
      return NextResponse.json({ ok: true, account: updated });
    }

    if (action === 'update_contact') {
      const login = body?.login !== undefined ? String(body.login).trim() : current.login;
      const email = body?.email !== undefined ? String(body.email).trim().toLowerCase() : current.email;
      const phone = body?.phone !== undefined ? String(body.phone).trim() : current.phone;
      const interest =
        body?.interest !== undefined ? String(body.interest).trim() : current.interest;

      if (login.length < 2) {
        return NextResponse.json({ error: 'Login musi mieć minimum 2 znaki.' }, { status: 400 });
      }
      if (!email && !phone) {
        return NextResponse.json(
          { error: 'Musi pozostać przynajmniej telefon lub adres e-mail do kontaktu.' },
          { status: 400 }
        );
      }
      if (email && !looksLikeEmail(email)) {
        return NextResponse.json({ error: 'Niepoprawny adres e-mail.' }, { status: 400 });
      }
      if (phone && !looksLikePhone(phone)) {
        return NextResponse.json({ error: 'Niepoprawny numer telefonu.' }, { status: 400 });
      }

      const safety = assertSuperagentSafePayload({ login, email, phone, interest });
      if (!safety.allowed) {
        return NextResponse.json(
          { error: safety.verdict.reasoning, cwe_codes: safety.verdict.cwe_codes },
          { status: 403 }
        );
      }

      const updated = updatePatientWorkspace(current.id, {
        type: 'update_contact',
        login,
        email,
        phone,
        interest,
      });

      if (!updated) {
        return NextResponse.json({ error: 'Nie znaleziono konta.' }, { status: 404 });
      }

      const nextSession: PatientSessionUser = {
        id: updated.id,
        login: updated.login,
        name: updated.login,
        email: updated.email,
        phone: updated.phone,
        role: 'PATIENT',
      };
      const res = NextResponse.json({ ok: true, patient: nextSession, account: updated });
      res.cookies.set(PATIENT_COOKIE_NAME, signPatientSession(nextSession), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 30,
      });
      return res;
    }

    if (action === 'request_callback') {
      const topic = String(body?.topic || 'Prośba o kontakt po lekturze materiałów').trim();
      const safety = assertSuperagentSafePayload({ topic });
      if (!safety.allowed) {
        return NextResponse.json(
          { error: safety.verdict.reasoning, cwe_codes: safety.verdict.cwe_codes },
          { status: 403 }
        );
      }

      const updated = updatePatientWorkspace(current.id, { type: 'request_callback', topic });
      try {
        const dir = path.join(process.cwd(), 'data');
        await fs.mkdir(dir, { recursive: true });
        await fs.appendFile(
          path.join(dir, 'patient-inquiries.jsonl'),
          JSON.stringify({
            inquiryId: `strefa-${randomUUID().slice(0, 8)}`,
            createdAt: new Date().toISOString(),
            source: 'strefa-pacjenta',
            name: current.login,
            email: current.email || '(nie podano)',
            phone: current.phone || '(nie podano)',
            message: `[Strefa Pacjenta · ${current.login}] ${topic}`,
          }) + '\n',
          'utf-8'
        );
      } catch {
        // Non-blocking ledger append
      }

      return NextResponse.json({ ok: true, account: updated });
    }

    if (action === 'save_guide') {
      const slug = String(body?.slug || '').trim();
      const title = String(body?.title || '').trim();
      const zone = String(body?.zone || 'proktologia').trim();
      const activeStep = Number.isFinite(Number(body?.activeStep)) ? Math.max(0, Math.floor(Number(body.activeStep))) : 0;
      const checkedIds = Array.isArray(body?.checkedIds) ? body.checkedIds.map(String).slice(0, 50) : [];
      const totalChecklist = Number.isFinite(Number(body?.totalChecklist)) ? Math.max(0, Math.floor(Number(body.totalChecklist))) : 0;
      const note = String(body?.note || '').trim().slice(0, 2000);
      if (!slug || !title) {
        return NextResponse.json({ error: 'Brak danych przewodnika do zapisu.' }, { status: 400 });
      }
      if (note) {
        const safety = assertSuperagentSafePayload({ note, title });
        if (!safety.allowed) {
          return NextResponse.json(
            { error: safety.verdict.reasoning, cwe_codes: safety.verdict.cwe_codes },
            { status: 403 }
          );
        }
      }
      const updated = updatePatientWorkspace(current.id, {
        type: 'save_guide',
        slug,
        title,
        zone,
        activeStep,
        checkedIds,
        totalChecklist,
        note,
      });
      return NextResponse.json({ ok: true, account: updated });
    }

    if (action === 'remove_saved_guide') {
      const slug = String(body?.slug || '').trim();
      if (!slug) {
        return NextResponse.json({ error: 'Brak identyfikatora przewodnika.' }, { status: 400 });
      }
      const updated = updatePatientWorkspace(current.id, { type: 'remove_saved_guide', slug });
      return NextResponse.json({ ok: true, account: updated });
    }

    return NextResponse.json({ error: 'Nieznana akcja.' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'Błąd aktualizacji Strefy Pacjenta.' }, { status: 500 });
  }
}
