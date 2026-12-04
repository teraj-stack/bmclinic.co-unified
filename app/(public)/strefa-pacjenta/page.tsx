import { getPatientSession } from '@/lib/patientSession';
import { ensurePatientAccountForSession } from '@/lib/patientZoneStore';
import WiedzaMcmlClient from '@/components/wiedza/WiedzaMcmlClient';
import PatientZonePortalClient from '@/components/pacjent/PatientZonePortalClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Strefa Pacjenta — Wiedza i Materiały dla Pacjenta | BM Clinic',
  description:
    'Pełna podstrona Wiedza w Strefie Pacjenta BM Clinic: poradniki EBM, testy ryzyka, przygotowanie do zabiegów, zalecenia, e-booki PDF oraz dostęp do dziennika pacjenta.',
};

export default async function StrefaPacjentaPage() {
  const patient = await getPatientSession();
  const account = patient ? ensurePatientAccountForSession(patient) : null;

  return (
    <div className="min-h-screen bg-[#070d10]">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
        <WiedzaMcmlClient />
        <section className="border-t border-white/10 pt-10">
          <PatientZonePortalClient initialPatient={patient} initialAccount={account} />
        </section>
      </main>
    </div>
  );
}
