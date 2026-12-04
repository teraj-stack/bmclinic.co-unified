import Link from 'next/link';
import { redirect } from 'next/navigation';
import { BookOpen, Calendar, ShieldCheck, UserCheck } from 'lucide-react';
import { getPatientSession } from '@/lib/patientSession';

export default async function PacjentLayout({ children }: { children: React.ReactNode }) {
  const patient = await getPatientSession();
  if (!patient) {
    redirect('/strefa-pacjenta');
  }

  return (
    <div className="strefa-pearl-canvas flex min-h-screen flex-col sm:flex-row p-4 sm:p-6 gap-5">
      <aside className="strefa-pearl-card w-full shrink-0 rounded-[26px] p-5 sm:w-64 space-y-5 self-start sm:sticky sm:top-6">
        <div className="flex items-center gap-3 pb-4 border-b border-[#c5d4ee]/60">
          <div className="strefa-pearl-emblem flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
            <ShieldCheck className="h-5 w-5 text-[#2563eb]" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-[#0c1324] truncate">
              {patient.login || patient.name || 'Pacjent'}
            </div>
            <div className="text-[11px] text-[#5b6987] truncate">
              {patient.phone || patient.email}
            </div>
          </div>
        </div>

        <nav className="flex flex-row flex-wrap gap-2 sm:flex-col text-xs font-semibold">
          <Link
            href="/pacjent/materialy"
            className="strefa-pearl-pill inline-flex items-center gap-2 rounded-[15px] px-3.5 py-2.5"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#2563eb]" />
            Materiały i Dziennik
          </Link>
          <Link
            href="/pacjent"
            className="strefa-pearl-pill inline-flex items-center gap-2 rounded-[15px] px-3.5 py-2.5"
          >
            <Calendar className="h-3.5 w-3.5 text-[#2563eb]" />
            Moje wizyty
          </Link>
          <Link
            href="/pacjent/profil"
            className="strefa-pearl-pill inline-flex items-center gap-2 rounded-[15px] px-3.5 py-2.5"
          >
            <UserCheck className="h-3.5 w-3.5 text-[#2563eb]" />
            Login i kontakt
          </Link>
          <Link
            href="/strefa-pacjenta"
            className="strefa-cobalt-cta inline-flex items-center justify-center gap-2 rounded-[15px] px-4 py-2.5 font-bold mt-1"
          >
            Pełna Strefa Pacjenta →
          </Link>
        </nav>
      </aside>

      <main className="flex-1 min-w-0">{children}</main>
    </div>
  );
}
