'use server';

import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { getPatientByUserId } from '@/lib/patients';
import { getCmsState, saveCmsState } from '@/lib/cmsStore';
import { getPatientSession, PATIENT_COOKIE_NAME, signPatientSession } from '@/lib/patientSession';
import { ensurePatientAccountForSession, updatePatientWorkspace } from '@/lib/patientZoneStore';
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

  const nextLogin =
    String(formData.get('login') ?? formData.get('name') ?? '').trim() ||
    patientSession.login ||
    patientSession.name;
  const nextPhone = String(formData.get('phone') ?? '').trim();
  const nextEmail = String(formData.get('email') ?? patientSession.email ?? '').trim().toLowerCase();

  const currentAccount = ensurePatientAccountForSession(patientSession);
  updatePatientWorkspace(currentAccount.id, {
    type: 'update_contact',
    login: nextLogin,
    phone: nextPhone,
    email: nextEmail,
  });

  if (process.env.DATABASE_URL && nextEmail) {
    try {
      const patient = await getPatientByUserId(patientSession.id);
      await prisma.patient.update({
        where: { id: patient.id },
        data: { phone: nextPhone },
      });
      await prisma.user.update({
        where: { id: patientSession.id },
        data: { name: nextLogin },
      });
    } catch {
      // Lightweight JSON store fallback
    }
  }

  const store = await cookies();
  store.set(
    PATIENT_COOKIE_NAME,
    signPatientSession({
      ...patientSession,
      login: nextLogin,
      name: nextLogin,
      email: nextEmail,
      phone: nextPhone,
    }),
    { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 30 }
  );

  revalidatePath('/pacjent/profil');
  revalidatePath('/pacjent/materialy');
  revalidatePath('/strefa-pacjenta');
}
