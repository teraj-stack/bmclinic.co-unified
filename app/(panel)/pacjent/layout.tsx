import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getPatientSession } from '@/lib/patientSession';

export default async function PacjentLayout({ children }: { children: React.ReactNode }) {
  const patient = await getPatientSession();
  if (!patient) {
    redirect('/strefa-pacjenta');
  }

  return (
    <div className="flex min-h-screen flex-col sm:flex-row">
      <aside
        className="w-full shrink-0 border-b p-4 sm:w-56 sm:border-r sm:border-b-0"
        style={{ borderColor: 'var(--border-color)' }}
      >
        <div className="mb-4 pb-3 border-b text-xs" style={{ borderColor: 'var(--border-color)' }}>
          <div className="font-semibold">{patient.name || 'Pacjent'}</div>
          <div className="opacity-70 truncate">{patient.email}</div>
        </div>
        <nav className="flex flex-row flex-wrap gap-4 sm:flex-col sm:gap-2 text-sm">
          <Link href="/pacjent">Moje wizyty</Link>
          <Link href="/pacjent/profil">Profil kontaktowy</Link>
          <Link href="/wiedza">Wiedza i przygotowanie</Link>
          <Link href="/strefa-pacjenta">Konto pacjenta</Link>
        </nav>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
