import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AlertTriangle, ArrowLeft, Calendar, Phone, ShieldCheck } from 'lucide-react';
import FlebologiaPlatformClient from '@/components/patient-flow/FlebologiaPlatformClient';
import {
  FLEBO_MEDICAL_METADATA,
  FLEBOLOGIA_SEO_SUBPAGES,
} from '@/content/flebologia/flebologiaContent';

interface RouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(FLEBOLOGIA_SEO_SUBPAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const page = FLEBOLOGIA_SEO_SUBPAGES[slug];
  if (!page) return {};
  return {
    title: page.metaTitle.replace(/\s*\|\s*BM\s*Clinic$/i, ''),
    description: page.metaDescription,
    alternates: {
      canonical: `/flebologia/${page.slug}`,
    },
  };
}

export default async function FlebologiaSubpage({ params }: RouteProps) {
  const { slug } = await params;
  const page = FLEBOLOGIA_SEO_SUBPAGES[slug];
  if (!page) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: page.h1,
    description: page.metaDescription,
    url: `https://www.bmclinic.co/flebologia/${page.slug}`,
    inLanguage: 'pl-PL',
    dateModified: FLEBO_MEDICAL_METADATA.reviewDate,
    author: {
      '@type': 'Person',
      name: FLEBO_MEDICAL_METADATA.authorName,
      jobTitle: FLEBO_MEDICAL_METADATA.authorQualifications,
    },
  };

  return (
    <div data-category="zylaki-naczynka" className="relative z-[2] min-h-screen text-[#19183e]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8 space-y-6">
        <nav aria-label="Ścieżka powrotu" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#2d3069]">
          <Link href="/flebologia" className="flebo-pill-btn !min-h-[42px] !px-4 !text-xs">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Wróć do głównego przewodnika Flebologii</span>
          </Link>
        </nav>

        <div className="flebo-glass-shell rounded-[30px] p-6 sm:p-10 space-y-6">
          <div className="space-y-3 max-w-3xl">
            <span className="inline-block rounded-full border border-[#c7cdf2] bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2d3069]">
              Przewodnik Kliniczny BM Clinic · Flebologia
            </span>
            <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-semibold leading-tight text-[#19183e]">
              {page.h1}
            </h1>
            <p className="text-base leading-relaxed text-[#2c2f54]">{page.lead}</p>
          </div>

          {page.isUrgentSafetyPage && (
            <div
              role="alert"
              className="rounded-2xl border-2 border-red-700 bg-red-50 p-5 text-red-950 space-y-3"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-6 w-6 shrink-0 mt-0.5 text-red-700" />
                <div className="space-y-1.5 text-sm">
                  <strong className="block text-base">
                    Priorytet ratunkowy (brak formularzy sprzedażowych na ścieżce alarmowej):
                  </strong>
                  <p>
                    Przy nagłej duszności, bólu w klatce piersiowej, omdleniu lub krwiopluciu zadzwoń natychmiast pod numer{' '}
                    <strong>112 lub 999</strong>. Przy nagłym jednostronnym obrzęku lub bólu łydki zgłoś się na pilną ocenę lekarską tego samego dnia.
                  </p>
                </div>
              </div>
              <a
                href="tel:112"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-xs font-bold text-white"
              >
                <Phone className="h-4 w-4" />
                <span>Numer alarmowy 112</span>
              </a>
            </div>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            {page.sections.map((sec) => (
              <section
                key={sec.heading}
                className="rounded-2xl border border-white bg-white/90 p-5 space-y-2.5"
              >
                <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[#19183e]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p key={p} className="text-sm leading-relaxed text-[#32355c]">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#d8dcf4] pt-4 text-xs text-[#32355c]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#2d3069]" />
              <span>
                Autor: <strong>{FLEBO_MEDICAL_METADATA.authorName}</strong> ({FLEBO_MEDICAL_METADATA.authorQualifications}) · Przegląd:{' '}
                {FLEBO_MEDICAL_METADATA.reviewDate} [{FLEBO_MEDICAL_METADATA.contentStatus}]
              </span>
            </div>
            {!page.isUrgentSafetyPage && (
              <Link
                href="/rezerwacja?serviceId=srv-konsultacja-flebologiczna"
                className="flebo-pill-btn is-primary !min-h-[44px] !text-xs"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Umów konsultację lekarską</span>
              </Link>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-[#2d3069]">Powiązane zagadnienia:</span>
            {page.relatedSlugs.map((rel) => {
              const target = FLEBOLOGIA_SEO_SUBPAGES[rel];
              if (!target) return null;
              return (
                <Link
                  key={rel}
                  href={`/flebologia/${rel}`}
                  className="rounded-lg border border-[#cfd5f2] bg-white px-3 py-1.5 font-semibold text-[#19183e] hover:border-[#2d3069]"
                >
                  {target.h1.split('—')[0]?.trim()}
                </Link>
              );
            })}
          </div>
        </div>
      </article>

      {/* Pełny interaktywny konfigurator ustawiony na właściwą ścieżkę wejścia danej podstrony */}
      <FlebologiaPlatformClient initialConcern={page.defaultConcern} embedded />
    </div>
  );
}
