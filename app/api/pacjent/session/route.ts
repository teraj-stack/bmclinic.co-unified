import { NextResponse } from 'next/server';
import { getPatientSession } from '@/lib/patientSession';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const patient = await getPatientSession();
    return NextResponse.json({
      ok: true,
      patient: patient
        ? {
            id: patient.id,
            login: patient.login,
            name: patient.name,
            phone: patient.phone,
            email: patient.email,
          }
        : null,
    });
  } catch {
    return NextResponse.json({ ok: true, patient: null });
  }
}
