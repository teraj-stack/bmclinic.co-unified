import { redirect } from 'next/navigation';
import { getPatientSession } from '@/lib/patientSession';
import { ensurePatientAccountForSession } from '@/lib/patientZoneStore';
import PatientMaterialsWorkspace from '@/components/pacjent/PatientMaterialsWorkspace';

export const dynamic = 'force-dynamic';

export default async function PacjentMaterialyPage() {
  const patient = await getPatientSession();
  if (!patient) {
    redirect('/strefa-pacjenta');
  }
  const account = ensurePatientAccountForSession(patient);

  return (
    <PatientMaterialsWorkspace
      patient={patient}
      initialAccount={account}
      showPanelShortcut={false}
    />
  );
}
