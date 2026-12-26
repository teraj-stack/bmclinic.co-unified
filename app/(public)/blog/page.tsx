import Link from 'next/link';
import { BookOpen, ArrowLeft, ArrowRight } from 'lucide-react';
import {
  SPECIALTY_CONFIGS,
  SPECIALTY_SLUGS,
  getBlogPostsBySpecialty,
} from '@/lib/blogSpecialties';

export const metadata = {
  title: 'Artykuły i Porady Lekarskie · Wybierz Specjalizację',
  description:
    'Cztery osobne działy artykułów i porad lekarskich BM Clinic: Proktologia, Flebologia, Chirurgia ogólna oraz Medycyna estetyczna.',
  alternates: { canonical: '/blog' },
};

export default function BlogHubPage() {
  return (
    <main className="strefa-pearl-canvas min-h-screen py-10 px-4 sm:px-6 overflow-hidden">
      <div className="mx-auto max-w-5xl space-y-8 relative z-10">
        {/* Banner Header matching Strefa Pacjenta Pearl-Ice + Cobalt */}
        <section className="strefa-pearl-card rounded-[28px] p-7 sm:p-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="strefa-pearl-emblem flex h-12 w-12 items-center justify-center rounded-2xl">
                <BookOpen className="h-5 w-5 text-[#2563eb]" />
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50/90 border border-blue-200/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">
                Strefa Pacjenta · Baza Wiedzy · 4 Specjalizacje
              </span>
            </div>
            <Link
              href="/strefa-pacjenta"
              className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-semibold"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#2563eb]" />
              Wróć do 4 stref Strefy Pacjenta
            </Link>
          </div>

          <div className="max-w-3xl space-y-2.5">
            <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-semibold text-[#0c1324] leading-tight">
              Artykuły i Porady Lekarskie BM Clinic
            </h1>
            <p className="text-sm sm:text-base text-[#46536e] leading-relaxed">
              Wybierz specjalizację, aby przeglądać wyłącznie artykuły, przewodniki i zalecenia z wybranej dziedziny medycyny.
            </p>
          </div>
        </section>

        {/* 4 osobne podstrony artykułów — po jednej na specjalizację */}
        <div className="grid gap-6 sm:grid-cols-2">
          {SPECIALTY_SLUGS.map((slug) => {
            const cfg = SPECIALTY_CONFIGS[slug];
            const specPosts = getBlogPostsBySpecialty(slug);
            const countLabel =
              specPosts.length === 1
                ? '1 artykuł'
                : specPosts.length >= 2 && specPosts.length <= 4
                  ? `${specPosts.length} artykuły`
                  : `${specPosts.length} artykułów`;

            return (
              <article
                key={slug}
                className="group strefa-pearl-card overflow-hidden rounded-[26px] flex flex-col justify-between transition hover:-translate-y-0.5"
              >
                <Link href={`/blog/${slug}`} className="relative block h-48 sm:h-52 w-full overflow-hidden border-b border-[#c5d4ee]/60">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cfg.thumbImage}
                    alt={`Artykuły — ${cfg.label}`}
                    className="h-full w-full object-cover will-change-transform [backface-visibility:hidden] transition-transform duration-[1350ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c1324]/70 via-[#0c1324]/15 to-transparent"
                  />
                  <span className="absolute bottom-3.5 left-5 rounded-full border border-white/30 bg-[#0c1324]/70 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                    {countLabel}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563eb]">
                      {cfg.label}
                    </span>
                    <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#0c1324] leading-snug">
                      Artykuły — {cfg.shortLabel}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#46536e] leading-relaxed">
                      {specPosts
                        .slice(0, 2)
                        .map((p) => p.title)
                        .join(' · ')}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#c5d4ee]/60 flex items-center justify-between gap-3">
                    <Link
                      href={`/blog/${slug}`}
                      className="strefa-cobalt-cta inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2.5 text-xs font-bold"
                    >
                      <span>Otwórz artykuły ({cfg.shortLabel})</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={cfg.backPageHref}
                      className="text-xs font-semibold text-[#46536e] hover:text-[#1d4ed8] transition"
                    >
                      Poradnia →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
