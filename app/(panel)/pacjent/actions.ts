'use server';

import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { getPatientByUserId } from '@/lib/patients';
import { getCmsState, saveCmsState } from '@/lib/cmsStore';
import { getPatientSession, PATIENT_COOKIE_NAME, signPatientSession } from '@/lib/patientSession';
import { revalidatePath } from 'next/cache';

export async function cancelVisit(visitId: string) {
  const patientSession = await getPatientSession();
  if (!patientSession) throw new Error('Brak uprawnień');

  const cms = getCmsState();
  saveCmsState({
    ...cms,
    visits: cms.visits.map((v) => (v.id === visitId ? { ...v, status: 'CANCELLED' } : v)),
  });

  if (process.env.DATABASE_URL) {
    try {
      const patient = await getPatientByUserId(patientSession.id);
      const visit = await prisma.visit.findUniqueOrThrow({ where: { id: visitId } });
      if (visit.patientId === patient.id) {
        await prisma.visit.update({ where: { id: visitId }, data: { status: 'CANCELLED' } });
      }
    } catch {
      // CMS store already updated
    }
  }

  revalidatePath('/pacjent');
}

export async function updateProfile(formData: FormData) {
  const patientSession = await getPatientSession();
  if (!patientSession) throw new Error('Brak uprawnień');

  const nextName = String(formData.get('name') ?? '').trim() || patientSession.name;
  const nextPhone = String(formData.get('phone') ?? '').trim();

  if (process.env.DATABASE_URL) {
    try {
      const patient = await getPatientByUserId(patientSession.id);
      await prisma.patient.update({
        where: { id: patient.id },
        data: { phone: nextPhone },
      });
      await prisma.user.update({
        where: { id: patientSession.id },
        data: { name: nextName },
      });
    } catch {
      // Stateless fallback
    }
  }

  const store = await cookies();
  store.set(
    PATIENT_COOKIE_NAME,
    signPatientSession({
      ...patientSession,
      name: nextName,
      phone: nextPhone,
    }),
    { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 30 }
  );

  revalidatePath('/pacjent/profil');
  revalidatePath('/strefa-pacjenta');
}
