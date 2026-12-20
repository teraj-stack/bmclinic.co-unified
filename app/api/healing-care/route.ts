import { NextRequest, NextResponse } from 'next/server';
import {
  VALID_MASCOT_IDS,
  getDefaultMascotForSpecialty,
  getHealingCareSnapshot,
  logCarePhoneFollowUp,
  logWoundHygieneEvent,
  reviewWoundPhotoEntry,
  setPatientContactExemption,
  submitPatientCheckIn,
  submitWoundPhotoEntry,
  type CareSpecialtyKey,
  type CheckInSlot,
  type MascotId,
  type PlushReminderCharacter,
  type WoundCareTaskType,
  type WoundEdgeRedness,
  type WoundExudateLevel,
  type WoundTypeKey,
} from '@/lib/healingCareStore';
import { denyUnauthorized } from '@/lib/authGuard';
import { assertSuperagentSafePayload } from '@/lib/superagentEngine';

export const dynamic = 'force-dynamic';

const VALID_SPECS: CareSpecialtyKey[] = [
  'proktologia',
  'flebologia',
  'chirurgia',
  'medycyna-estetyczna',
  'rany-i-oparzenia',
];

export async function GET() {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;
  const snap = getHealingCareSnapshot();
  return NextResponse.json(
    { ok: true, ...snap },
    { headers: { 'Cache-Control': 'no-store, max-age=0' } }
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = String(body.action || 'checkin');

    if (action === 'log-call') {
      const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
      if (denied) return denied;
      const saved = logCarePhoneFollowUp({
        journeyId: String(body.journeyId || ''),
        slot: body.slot === 'afternoon' ? 'afternoon' : 'morning',
        calledBy: typeof body.calledBy === 'string' ? body.calledBy : 'Milenka',
        reliefNote: typeof body.reliefNote === 'string' ? body.reliefNote : '',
        closeEscalation: Boolean(body.closeEscalation),
      });
      if (!saved) {
        return NextResponse.json(
          { ok: false, error: 'Nie znaleziono karty gojenia.' },
          { status: 404 }
        );
      }
      return NextResponse.json({ ok: true, call: saved, snapshot: getHealingCareSnapshot() });
    }

    if (action === 'toggle-contact-exemption') {
      const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
      if (denied) return denied;
      const updated = setPatientContactExemption({
        journeyId: String(body.journeyId || ''),
        exempted: Boolean(body.exempted),
        note: typeof body.note === 'string' ? body.note : undefined,
        updatedBy: typeof body.updatedBy === 'string' ? body.updatedBy : 'Panel Admina BM Clinic',
      });
      if (!updated) {
        return NextResponse.json(
          { ok: false, error: 'Nie znaleziono karty gojenia pacjenta.' },
          { status: 404 }
        );
      }
      return NextResponse.json({ ok: true, journey: updated, snapshot: getHealingCareSnapshot() });
    }

    if (action === 'review-wound-photo') {
      const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
      if (denied) return denied;
      const updated = reviewWoundPhotoEntry({
        entryId: String(body.entryId || ''),
        doctorFeedback: typeof body.doctorFeedback === 'string' ? body.doctorFeedback : '',
        doctorDressingUpdate:
          typeof body.doctorDressingUpdate === 'string' ? body.doctorDressingUpdate : undefined,
        reviewedBy: typeof body.reviewedBy === 'string' ? body.reviewedBy : undefined,
        clearEscalation: Boolean(body.clearEscalation),
      });
      if (!updated) {
        return NextResponse.json(
          { ok: false, error: 'Nie znaleziono zgłoszenia zdjęcia rany.' },
          { status: 404 }
        );
      }
      return NextResponse.json({ ok: true, entry: updated, snapshot: getHealingCareSnapshot() });
    }

    if (action === 'submit-wound-photo') {
      const safety = assertSuperagentSafePayload({
        displayName: body.displayName,
        phone: body.phone,
        activeDressing: body.activeDressing,
        patientNote: body.patientNote,
      });
      if (!safety.allowed) {
        return NextResponse.json(
          { ok: false, error: safety.verdict.reasoning, cwe_codes: safety.verdict.cwe_codes },
          { status: 403 }
        );
      }
      const res = submitWoundPhotoEntry({
        displayName: typeof body.displayName === 'string' ? body.displayName : undefined,
        phone: typeof body.phone === 'string' ? body.phone : undefined,
        woundType: body.woundType as WoundTypeKey | undefined,
        dayNumber: Number(body.dayNumber) || 1,
        exudate: body.exudate as WoundExudateLevel | undefined,
        redness: body.redness as WoundEdgeRedness | undefined,
        feverOrChills: Boolean(body.feverOrChills),
        activeDressing: typeof body.activeDressing === 'string' ? body.activeDressing : undefined,
        photoDataUrl: typeof body.photoDataUrl === 'string' ? body.photoDataUrl : undefined,
        patientNote: typeof body.patientNote === 'string' ? body.patientNote : undefined,
      });
      return NextResponse.json(
        {
          ok: res.ok,
          urgentAlert: res.urgentAlert,
          reassuranceMessage: res.reassuranceMessage,
          entry: {
            id: res.entry.id,
            journeyId: res.entry.journeyId,
            patientName: res.entry.patientName,
            woundType: res.entry.woundType,
            dayNumber: res.entry.dayNumber,
            exudate: res.entry.exudate,
            redness: res.entry.redness,
            feverOrChills: res.entry.feverOrChills,
            activeDressing: res.entry.activeDressing,
            patientNote: res.entry.patientNote,
            urgentAlert: res.entry.urgentAlert,
            slaTargetHours: res.entry.slaTargetHours,
            createdAt: res.entry.createdAt,
          },
        },
        { headers: { 'Cache-Control': 'no-store, max-age=0' } }
      );
    }

    const specialty: CareSpecialtyKey = VALID_SPECS.includes(body.specialty)
      ? body.specialty
      : 'proktologia';

    if (action === 'log-wound-care') {
      const safety = assertSuperagentSafePayload({
        displayName: body.displayName,
        note: body.note,
      });
      if (!safety.allowed) {
        return NextResponse.json(
          { ok: false, error: safety.verdict.reasoning, cwe_codes: safety.verdict.cwe_codes },
          { status: 403 }
        );
      }
      const taskType: WoundCareTaskType =
        body.taskType === 'dressing_change' ? 'dressing_change' : 'wound_hygiene';
      const rawPlush = body.plushMascot || body.mascot;
      const plushMascot: PlushReminderCharacter =
        rawPlush === 'jadzia' ? 'jadzia' : rawPlush === 'hamster' ? 'hamster' : 'bear';
      const entry = logWoundHygieneEvent({
        displayName: typeof body.displayName === 'string' ? body.displayName : undefined,
        specialty,
        mascot: plushMascot,
        taskType,
        note: typeof body.note === 'string' ? body.note : undefined,
      });
      return NextResponse.json(
        { ok: true, entry },
        { headers: { 'Cache-Control': 'no-store, max-age=0' } }
      );
    }

    const safety = assertSuperagentSafePayload({
      displayName: body.displayName,
      phone: body.phone,
      procedureName: body.procedureName,
      patientNote: body.patientNote,
    });
    if (!safety.allowed) {
      return NextResponse.json(
        { ok: false, error: safety.verdict.reasoning, cwe_codes: safety.verdict.cwe_codes },
        { status: 403 }
      );
    }

    const slot: CheckInSlot = body.slot === 'afternoon' ? 'afternoon' : 'morning';
    const mascot: MascotId = VALID_MASCOT_IDS.includes(body.mascot)
      ? body.mascot
      : getDefaultMascotForSpecialty(specialty);
    const pain = Number(body.painLevel ?? 0);
    const worry = Number(body.worryLevel ?? 0);
    const discomfort =
      typeof body.discomfortLevel === 'number' ? Number(body.discomfortLevel) : worry;

    const res = submitPatientCheckIn({
      displayName: typeof body.displayName === 'string' ? body.displayName : undefined,
      phone: typeof body.phone === 'string' ? body.phone : undefined,
      specialty,
      procedureName: typeof body.procedureName === 'string' ? body.procedureName : undefined,
      dayAfterOp: Number(body.dayAfterOp) || 2,
      slot,
      mascot,
      painLevel: pain,
      worryLevel: worry,
      discomfortLevel: discomfort,
      extraPainMeds: Boolean(body.extraPainMeds),
      dressingChanged: Boolean(body.dressingChanged),
      woundHygieneDone: Boolean(body.woundHygieneDone),
      patientNote: typeof body.patientNote === 'string' ? body.patientNote : undefined,
    });

    return NextResponse.json(
      { ...res },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Nie udało się zapisać wiadomości dla Milenki.' },
      { status: 400 }
    );
  }
}
