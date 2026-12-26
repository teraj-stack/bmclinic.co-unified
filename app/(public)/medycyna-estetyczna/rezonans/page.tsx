import Link from 'next/link';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import AcousticTriangularMesh from '@/components/estetyka/AcousticTriangularMesh';

export const metadata = {
  title: 'Piękno nie potrzebuje hałasu · Medycyna Estetyczna BM Clinic',
  description:
    'Odbudowana podstrona z interaktywną siecią triangularną reagującą na rezonans fal — adaptacja dla Medycyny Estetycznej BM Clinic.',
  alternates: { canonical: '/medycyna-estetyczna/rezonans' },
};

export default function MedycynaEstetycznaRezonansPage() {
  return (
    <main className="min-h-screen bg-[#060606] text-[#f4f4f1] selection:bg-[#c9a45c]/30 selection:text-[#fbf3d3]">
      {/* HERO — "Piękno nie potrzebuje hałasu. Potrzebuje zrozumienia." */}
      <section className="relative flex min-h-[100dvh] flex-col items-start justify-center overflow-hidden px-6 py-28 sm:px-14 lg:px-20">
        {/* Interactive triangular acoustic resonance mesh */}
        <AcousticTriangularMesh className="z-0 opacity-90" amplitude={18} />

        {/* Subtle geometric scan mesh accent on the right */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-0 h-full w-1/2 opacity-40"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="estScanMesh" patternUnits="userSpaceOnUse" width="52" height="45">
              <path
                d="M0,45 L26,0 L52,45 M0,0 L52,0"
                fill="none"
                stroke="rgba(176,208,234,0.22)"
                strokeWidth="0.7"
              />
              <circle cx="0" cy="0" r="1.05" fill="rgba(196,222,242,0.45)" />
              <circle cx="26" cy="0" r="1.05" fill="rgba(196,222,242,0.45)" />
            </pattern>
            <radialGradient id="estMeshFade" cx="65%" cy="48%" r="60%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="55%" stopColor="#ffffff" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <mask id="estMeshMask">
              <rect x="0" y="0" width="100%" height="100%" fill="url(#estMeshFade)" />
            </mask>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#estScanMesh)" mask="url(#estMeshMask)" />
        </svg>

        {/* Left readability scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(90deg, rgba(4,4,4,0.92) 0%, rgba(6,6,6,0.68) 42%, rgba(6,6,6,0.18) 78%, rgba(6,6,6,0) 100%)',
          }}
        />

        <div className="relative z-10 max-w-5xl space-y-8">
          <p className="text-[11px] font-light uppercase tracking-[0.45em] text-[#c9a45c]">
            Medycyna Estetyczna — Klinika Autorska
          </p>

          <h1 className="font-[family-name:var(--font-fraunces)] text-5xl font-light leading-[1.06] tracking-[-0.02em] sm:text-7xl lg:text-[5.2rem]">
            <span className="block">Piękno nie</span>
            <span className="block">
              potrzebuje{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(100deg,#8b7448 0%,#c9a45c 22%,#f3e3ad 42%,#fbf3d3 50%,#d9bd76 60%,#a4823f 80%,#e6cd8d 100%)',
                }}
              >
                hałasu.
              </span>
            </span>
            <span className="mt-2 block italic text-[#9d9b94] sm:pl-12">
              Potrzebuje{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(100deg,#8b7448 0%,#c9a45c 22%,#f3e3ad 42%,#fbf3d3 50%,#d9bd76 60%,#a4823f 80%,#e6cd8d 100%)',
                }}
              >
                zrozumienia.
              </span>
            </span>
          </h1>

          <p className="max-w-xl text-sm font-light leading-relaxed text-[#cfccc3]/90 sm:text-base">
            Dotknij ekranu lub kliknij w dowolnym miejscu, aby wzbudzić falę rezonansu w sieci triangularnej.
            Każdy zabieg zaczynamy od precyzyjnej diagnostyki skóry i rozmowy z lekarzem — bez presji i przesady.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/diagnostyka-skory-warszawa"
              className="inline-flex items-center gap-2 rounded-xl border border-[#c9a45c]/70 bg-[#c9a45c] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#090908] transition hover:brightness-110"
            >
              <Sparkles className="h-4 w-4" />
              Diagnostyka skóry
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/medycyna-estetyczna"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#f4f4f1] backdrop-blur-sm transition hover:border-[#c9a45c]/60 hover:bg-white/10"
            >
              Wszystkie zabiegi i technologie
            </Link>
            <Link
              href="/rezerwacja"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#cbbb83] transition hover:border-[#c9a45c]/50"
            >
              <Calendar className="h-4 w-4" />
              Umów konsultację
            </Link>
          </div>
        </div>
      </section>

      {/* OBIECTNICA / FILOZOFIA — z aktywną siecią rezonansu falowego */}
      <section className="relative flex min-h-[88dvh] items-center overflow-hidden border-t border-white/10 bg-[#080807] px-6 py-24 sm:px-14 lg:px-20">
        <AcousticTriangularMesh className="z-0 opacity-95" amplitude={17} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'radial-gradient(90% 80% at 30% 50%, rgba(6,7,8,0.88) 0%, rgba(6,7,8,0.58) 54%, rgba(6,7,8,0.08) 85%)',
          }}
        />

        <div className="relative z-10 max-w-3xl space-y-10">
          <p className="font-[family-name:var(--font-fraunces)] text-3xl font-light leading-[1.16] text-[#dcd9d0] sm:text-5xl">
            Znamy Wasze oczekiwania,
            <br />
            uczymy się od najlepszych:
          </p>

          <figure className="space-y-4">
            <span className="block h-px w-10 bg-[#cbbb83]/60" />
            <blockquote className="font-[family-name:var(--font-fraunces)] text-2xl font-light italic leading-[1.12] text-[#efeae0] sm:text-4xl">
              „Wiem, czego pragną kobiety… Chcą być piękne.”
            </blockquote>
            <figcaption className="text-xs font-light uppercase tracking-[0.38em] text-[#cbbb83]">
              — Rudolf Valentino
            </figcaption>
          </figure>

          <p className="max-w-2xl font-[family-name:var(--font-fraunces)] text-xl font-light italic leading-relaxed text-[#cfccc3] sm:text-2xl">
            Dlatego z pokorą i skupieniem podchodzimy do ich realizacji — łącząc 12 certyfikowanych
            technologii laserowych i RF z medyczną kwalifikacją lekarską.
          </p>
        </div>
      </section>
    </main>
  );
}
