import type { Metadata } from 'next';
import Link from 'next/link';
import { AlertTriangle, ArrowLeft, Phone } from 'lucide-react';
import ConsultationButton from '@/components/shared/ConsultationButton';

export const metadata: Metadata = {
  title: 'Objawy wymagające pilnej wizyty lekarskiej — Proktologia',
  description:
    'Obfite krwawienie, czarny stolec, omdlenie, gorączka z bolesnym obrzękiem okolicy odbytu lub nagły silny ból z twardym guzkiem wymagają pilnej oceny lekarskiej. Zadzwoń: +48 510 432 361.',
  alternates: { canonical: '/proktologia/pilne-objawy' },
};

const URGENT_SYMPTOMS = [
  'OBFITE KRWAWIENIE',
  'CZARNY STOLEC',
  'OMDLENIE (Z CZARNYM STOLCEM LUB TOWARZYSZĄCYM MASYWNYM KRWAWIENIEM)',
  'GORĄCZKA Z BOLESNYM OBRZĘKIEM OKOLICY ODBYTU',
  'NAGŁY, BARDZO SILNY BÓL Z TWARDYM GUZKIEM',
] as const;

export default function ProktologiaPilneObjawyPage() {
  return (
    <main className="relative z-[2] min-h-[100svh] w-full overflow-x-hidden bg-[#061217] text-[#f2fbfb] pb-32 sm:pb-14">
      {/* Ukryj pływające widgety deweloperskie/dźwiękowe, aby na telefonie nie zasłaniały dolnego paska alarmowego */}
      <style>{`
        #bmHapticWidget,
        #bm-unified-dock {
          display: none !important;
        }
      `}</style>

      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 85% 42% at 50% 0%, rgba(220, 38, 38, 0.16) 0%, rgba(6, 18, 23, 0.4) 55%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-4xl flex-col justify-between px-4 sm:px-8 py-5 sm:py-9 gap-6 sm:gap-8">
        {/* Top bar — mobile-friendly touch target + clinical alert badge */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-red-500/35 pb-4">
          <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-sm font-extrabold uppercase tracking-[0.18em] text-red-400">
            <AlertTriangle className="h-5 w-5 sm:h-6 sm:w-6 shrink-0 text-red-500" />
            <span>ALERT KLINICZNY · PROKTOLOGIA</span>
          </div>

          <Link
            href="/proktologia/objawy"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>Wróć do objawów</span>
          </Link>
        </div>

        {/* Core uppercase symptoms & red clinical alert */}
        <section className="my-auto space-y-5 sm:space-y-7" aria-labelledby="urgent-page-heading">
          <h1
            id="urgent-page-heading"
            className="text-[1.6rem] sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white leading-[1.15] break-words"
          >
            OBJAWY WYMAGAJĄCE PILNEJ WIZYTY LEKARSKIEJ
          </h1>

          <ul className="space-y-3 sm:space-y-4">
            {URGENT_SYMPTOMS.map((symptom) => (
              <li
                key={symptom}
                className="flex items-start gap-3.5 rounded-2xl border border-red-500/25 bg-[#0b1c24]/90 px-4 py-3.5 sm:px-6 sm:py-4 shadow-[0_10px_24px_-10px_rgba(0,0,0,0.65)]"
              >
                <span
                  className="mt-2 h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 rounded-full bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.9)]"
                  aria-hidden="true"
                />
                <span className="text-[1.02rem] sm:text-xl lg:text-2xl font-bold uppercase leading-snug tracking-wide text-[#f2fbfb]">
                  {symptom}
                </span>
              </li>
            ))}
          </ul>

          <div className="rounded-2xl border-2 border-red-500/85 bg-red-950/65 px-5 py-4 sm:px-7 sm:py-5 shadow-[0_0_38px_-6px_rgba(239,68,68,0.5)]">
            <p className="text-lg sm:text-2xl lg:text-3xl font-black uppercase tracking-wider text-red-400 text-center sm:text-left leading-snug">
              WYMAGAJĄ PILNEJ OCENY LEKARSKIEJ
            </p>
          </div>

          {/* Primary Call CTA + Standard Global „Umów wizytę” CTA side by side */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5 pt-1">
            <a
              href="tel:+48510432361"
              className="inline-flex min-h-[58px] w-full sm:w-auto items-center justify-center gap-3 rounded-2xl border border-red-300/60 bg-gradient-to-r from-red-600 via-red-500 to-rose-600 px-7 py-4 text-base sm:text-2xl font-extrabold uppercase tracking-wider text-white shadow-[0_16px_36px_-6px_rgba(220,38,38,0.65)] transition hover:brightness-110"
            >
              <Phone className="h-5 w-5 sm:h-7 sm:w-7 shrink-0" />
              <span>ZADZWOŃ · +48 510 432 361</span>
            </a>

            <ConsultationButton
              href="/rezerwacja?serviceId=srv-konsultacja-proktologiczna"
              className="w-full sm:w-auto !min-h-[58px] !px-8 !text-base sm:!text-lg"
            >
              Umów wizytę
            </ConsultationButton>

            <a
              href="tel:112"
              className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2 rounded-2xl border border-red-400/40 bg-red-950/45 px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-red-200 transition hover:bg-red-900/55"
            >
              <span>W ZAGROŻENIU ŻYCIA · 112</span>
            </a>
          </div>
        </section>

        {/* Compact clinical footer note */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-[11px] sm:text-xs text-slate-400 uppercase tracking-widest">
          <span>BM Clinic Warszawa · ul. Targowa 44</span>
          <Link
            href="/proktologia"
            className="inline-flex min-h-[44px] items-center text-[#8adbd5] hover:text-white transition"
          >
            Poradnia Proktologiczna →
          </Link>
        </div>
      </div>

      {/* Mobile-only sticky thumb-friendly action bar: Zadzwoń + Umów wizytę */}
      <div className="sm:hidden fixed inset-x-0 bottom-0 z-[99999] border-t border-red-500/40 bg-[#061217]/96 px-3.5 pt-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] backdrop-blur-xl shadow-[0_-10px_30px_rgba(0,0,0,0.8)]">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="tel:+48510432361"
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-red-300/65 bg-gradient-to-r from-red-600 via-red-500 to-rose-600 px-3 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-[0_12px_28px_-6px_rgba(220,38,38,0.7)]"
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span>ZADZWOŃ</span>
          </a>
          <ConsultationButton
            href="/rezerwacja?serviceId=srv-konsultacja-proktologiczna"
            className="w-full !min-h-[52px] !px-3 !text-sm"
          >
            Umów wizytę
          </ConsultationButton>
        </div>
      </div>
    </main>
  );
}
