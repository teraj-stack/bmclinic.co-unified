import { getPatientSession } from '@/lib/patientSession';
import PatientZonePortalClient from '@/components/pacjent/PatientZonePortalClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Strefa Pacjenta — Logowanie i Rejestracja | BM Clinic',
  description:
    'Dedykowana Strefa Pacjenta BM Clinic: szybkie założenie konta w oparciu o proste dane kontaktowe oraz logowanie do wizyt i dokumentów.',
};

export default async function StrefaPacjentaPage() {
  const patient = await getPatientSession();
  return <PatientZonePortalClient initialPatient={patient} />;
}
