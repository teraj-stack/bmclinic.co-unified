import BioelectricWaitingRoomBadge from '@/components/pacjent/BioelectricWaitingRoomBadge';
import Link from 'next/link';
import { Activity, ArrowRight, Calendar, ShieldCheck, Sparkles } from 'lucide-react';
import { getPatientSession } from '@/lib/patientSession';
import { ensurePatientAccountForSession } from '@/lib/patientZoneStore';
import WiedzaMcmlClient from '@/components/wiedza/WiedzaMcmlClient';
import PatientZonePortalClient from '@/components/pacjent/PatientZonePortalClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Strefa Pacjenta — Wiedza, Prowadzenie Gojenia i Materiały',
  description:
    'Pełna podstrona Strefy Pacjenta BM Clinic: aplikacja do prowadzenia gojenia, poradniki dla pacjentów, przygotowanie do zabiegów, zalecenia, e-booki PDF oraz dziennik pacjenta.',
};

export default async function StrefaPacjentaPage() {
  const patient = await getPatientSession();
  const account = patient ? ensurePatientAccountForSession(patient) : null;

  return (
    <div className="strefa-pearl-canvas min-h-screen overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-24 -left-24 h-80 w-80 rounded-full border border-white/80 bg-gradient-to-br from-white/75 to-blue-200/35 blur-[2px] shadow-[20px_24px_60px_rgba(120,150,215,0.22)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/3 -right-20 h-64 w-64 rounded-full border border-white/80 bg-gradient-to-bl from-blue-100/75 to-indigo-200/40 shadow-[-14px_16px_45px_rgba(120,150,215,0.24)]"
      />

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
        {/* Dedykowany moduł: Aplikacja do prowadzenia gojenia */}
        <section
          id="aplikacja-prowadzenia-gojenia"
          className="strefa-pearl-card rounded-3xl p-6 sm:p-8 border-2 border-blue-200/90"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-800">
                <Activity className="h-4 w-4 text-blue-600" />
                <span>Nowość w Strefie Pacjenta · Opieka Pozabiegowa</span>
              </div>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-bold text-[#0c1324]">
                Aplikacja do prowadzenia gojenia
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Przejrzyste prowadzenie pacjenta dzień po dniu po zabiegach proktologicznych, flebologicznych i chirurgicznych — harmonogram zaleceń, zmiana opatrunków, dziennik regeneracji oraz kontrola.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                href="/prowadzenie-gojenia"
                className="strefa-cobalt-cta inline-flex items-center gap-2 font-bold no-underline"
              >
                <Activity className="h-4 w-4" />
                <span>Otwórz aplikację gojenia</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/akceleracja-gojenia"
                className="strefa-pearl-pill inline-flex items-center gap-2 font-semibold no-underline"
              >
                <ShieldCheck className="h-4 w-4 text-blue-600" />
                <span>Protokół 15 dni</span>
              </Link>
              <Link
                href="/rezerwacja?serviceId=srv-kontrola-po-zabiegu-proktologicznym"
                className="btn-gold inline-flex min-h-[52px] items-center gap-2 rounded-2xl px-5 py-3 text-xs sm:text-sm font-bold no-underline"
              >
                <Calendar className="h-4 w-4" />
                <span>Umów kontrolę</span>
              </Link>
            </div>
          </div>
        </section>


        {/* Strefa Spokoju w Poczekalni — autorska aplikacja bioenergetyczna */}
        <section
          id="strefa-spokoju-poczekalnia"
          className="rounded-3xl bg-gradient-to-br from-[#06101f] via-[#0b1c36] to-[#11152c] p-6 sm:p-8 text-white shadow-[0_18px_45px_rgba(8,20,44,0.28)] border border-sky-400/25"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-sky-400/15 border border-sky-300/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-200">
                <Sparkles className="h-4 w-4 text-sky-300" />
                <span>Dla pacjentów w poczekalni · Relaks przed wizytą</span>
              </div>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-bold text-white">
                Strefa Spokoju — interaktywny relaks bioenergetyczny
              </h2>
              <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed">
                Chwila oddechu przed konsultacją lub zabiegiem. Dotykaj ekranu, aby uruchamiać kojące fale świetlne, ćwicz spokojny rytm oddechu 4–2–6 i wybierz tryb wyciszenia dopasowany do swojego nastroju.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/relaks"
                className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl bg-sky-400 px-5 py-3 text-sm font-bold text-[#04101f] shadow-[0_10px_28px_rgba(56,189,248,0.35)] transition hover:bg-sky-300 no-underline"
              >
                <Sparkles className="h-4 w-4" />
                <span>Uruchom Strefę Spokoju</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <BioelectricWaitingRoomBadge variant="icon" />
            </div>
          </div>
        </section>

        <WiedzaMcmlClient />

        <section className="border-t border-[#c5d4ee]/65 pt-10">
          <PatientZonePortalClient initialPatient={patient} initialAccount={account} embedded />
        </section>
      </main>
    </div>
  );
}
