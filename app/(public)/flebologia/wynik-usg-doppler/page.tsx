import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Phone } from 'lucide-react';
import DopplerVeinMapApp from '@/components/flebologia/DopplerVeinMapApp';

export const metadata: Metadata = {
  title: 'Interaktywny opis badania USG Doppler żył | BM Clinic Warszawa',
  description:
    'Interaktywny model 3D układu żylnego kończyn dolnych do przejrzystego przedstawienia wyniku badania USG Duplex Doppler (GSV, SSV, AASV, perforatory).',
  alternates: {
    canonical: '/flebologia/wynik-usg-doppler',
  },
};

export default function DopplerVeinMapStandalonePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0f1329] via-[#1b1f47] to-[#261b47] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/flebologia"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Powrót do Flebologii</span>
          </Link>
          <a
            href="tel:+48510432361"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
          >
            <Phone className="h-3.5 w-3.5 text-[#c7b8ff]" />
            <span>Rejestracja BM Clinic: +48 510 432 361</span>
          </a>
        </div>

        <DopplerVeinMapApp variant="standalone" />
      </div>
    </main>
  );
}
