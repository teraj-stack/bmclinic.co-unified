import { getPatientSession } from '@/lib/patientSession';
import { ensurePatientAccountForSession } from '@/lib/patientZoneStore';
import WiedzaMcmlClient from '@/components/wiedza/WiedzaMcmlClient';
import PatientZonePortalClient from '@/components/pacjent/PatientZonePortalClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Strefa Pacjenta — Wiedza i Materiały dla Pacjenta | BM Clinic',
  description:
    'Pełna podstrona Wiedza w Strefie Pacjenta BM Clinic: proste poradniki dla pacjentów, testy ryzyka, przygotowanie do zabiegów, zalecenia, e-booki PDF oraz dostęp do dziennika pacjenta.',
};

export default async function StrefaPacjentaPage() {
  const patient = await getPatientSession();
  const account = patient ? ensurePatientAccountForSession(patient) : null;

  return (
    <div className="strefa-pearl-canvas min-h-screen overflow-hidden">
      {/* Subtle floating translucent pearl/sky circles matching tactile design */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-24 -left-24 h-80 w-80 rounded-full border border-white/80 bg-gradient-to-br from-white/75 to-blue-200/35 blur-[2px] shadow-[20px_24px_60px_rgba(120,150,215,0.22)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/3 -right-20 h-64 w-64 rounded-full border border-white/80 bg-gradient-to-bl from-blue-100/75 to-indigo-200/40 shadow-[-14px_16px_45px_rgba(120,150,215,0.24)]"
      />

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
        <WiedzaMcmlClient />
        <section className="border-t border-[#c5d4ee]/65 pt-10">
          <PatientZonePortalClient initialPatient={patient} initialAccount={account} embedded />
        </section>
      </main>
    </div>
  );
}
