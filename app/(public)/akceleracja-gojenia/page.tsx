import Link from 'next/link';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import scheduleData from '@/lib/lovable/healingSchedule.json';
import HealingChecklistClient, {
  type ScheduleDay,
} from '@/components/lovable/HealingChecklistClient';

export const metadata = {
  title: 'Akceleracja Gojenia i Opieka Pozabiegowa · Strefa Pacjenta | BM Clinic',
  description:
    'Zintegrowany protokół akceleracji gojenia (PBM LED 630–680 + 830 nm, HBOT 1,5–3,0 ATA, HOCl, LADD) i interaktywna checklista pacjenta na 15 dni.',
};

export default function AkceleracjaGojeniaPage() {
  const schedule = scheduleData as ScheduleDay[];

  return (
    <div className="strefa-pearl-canvas min-h-screen px-4 py-10 sm:px-6 lg:px-8 overflow-hidden">
      <div className="mx-auto max-w-4xl space-y-8 relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/strefa-pacjenta"
            className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-semibold"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#2563eb]" />
            Wróć do Strefy Pacjenta
          </Link>
          <Link
            href="/medycyna-estetyczna"
            className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-semibold"
          >
            Medycyna estetyczna →
          </Link>
        </div>

        <header className="strefa-pearl-card rounded-[28px] p-7 sm:p-10 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="strefa-pearl-emblem flex h-11 w-11 items-center justify-center rounded-xl">
              <ShieldCheck className="h-5 w-5 text-[#2563eb]" />
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50/90 border border-blue-200/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">
              Strefa 04 · Laseroterapia &amp; Opieka Pozabiegowa
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-semibold tracking-tight text-[#0c1324]">
            Protokół Akceleracji Gojenia i Checklista Pacjenta
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#46536e]">
            Harmonogram dzień po dniu (Doba „Zero” – Doba 14+) obejmujący fotobiomodulację LED
            (630–680 + 830 nm), tlenoterapię hiperbaryczną (HBOT), spłukiwanie HOCl oraz punkty
            kontrolne. Postęp zapisuje się automatycznie w Twojej przeglądarce.
          </p>
        </header>

        <HealingChecklistClient schedule={schedule} />

        <div className="strefa-pearl-subcard flex flex-wrap items-center justify-between gap-4 rounded-[26px] p-6 text-sm">
          <div>
            <p className="font-semibold text-[#0c1324]">Masz objawy alarmowe lub pytania o gojenie?</p>
            <p className="text-xs text-[#46536e]">
              Skontaktuj się z koordynatorem kliniki lub przejdź do Panelu Pacjenta.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/pacjent"
              className="strefa-pearl-pill rounded-[15px] px-4 py-2 text-xs font-semibold"
            >
              Panel Pacjenta
            </Link>
            <Link
              href="/rezerwacja"
              className="strefa-cobalt-cta inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-bold"
            >
              Umów kontrolę
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
