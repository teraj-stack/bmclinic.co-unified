'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface AestheticTech {
  slug: string;
  name: string;
  category: string;
  shortDesc: string;
  mechanism: string;
  applicators?: string[];
  indications?: string[];
  pricing?: { label: string; price: number | null; note?: string }[];
}

const CATEGORIES = [
  { id: 'wszystkie', label: 'Wszystkie (11)' },
  { id: 'twarz', label: 'Twarz i lifting' },
  { id: 'skóra', label: 'Skóra i lasery' },
  { id: 'modelowanie', label: 'Modelowanie i PBM' },
];

const TECH_VISUALS: Record<string, { img: string; tag: string }> = {
  'virtue-rf': {
    img: '/lp-assets/medycyna-estetyczna/ikona-kontur.webp',
    tag: 'Lifting i gęstość skóry',
  },
  'laser-tulowy': {
    img: '/lp-assets/medycyna-estetyczna/ikona-przebarwienia.webp',
    tag: 'Koloryt i melasma',
  },
  'fusion-plasma': {
    img: '/lp-assets/medycyna-estetyczna/ikona-skora.webp',
    tag: 'Regeneracja bariery',
  },
  hifu: {
    img: '/lp-assets/medycyna-estetyczna/ikona-szyja-zmarszczki.webp',
    tag: 'Owal twarzy i szyja',
  },
  'ipl-bm14': {
    img: '/lp-assets/medycyna-estetyczna/ikona-rumien.webp',
    tag: 'Rumień i fotoodmładzanie',
  },
  'alexpulse-cl300': {
    img: '/lp-assets/medycyna-estetyczna/ikona-dlon-naczynia.webp',
    tag: 'Naczynia i epilacja',
  },
  'peeling-weglowy-laserowy': {
    img: '/lp-assets/medycyna-estetyczna/ikona-skora-tlusta.webp',
    tag: 'Oczyszczenie i pory',
  },
  picoking: {
    img: '/lp-assets/medycyna-estetyczna/ikona-tekstura.webp',
    tag: 'Struktura i pigment',
  },
  renasculpt: {
    img: '/lp-assets/medycyna-estetyczna/ikona-brzuch-wiotka.webp',
    tag: 'Sylwetka i ujędrnianie',
  },
  'terapia-led': {
    img: '/lp-assets/medycyna-estetyczna/ikona-bezpieczenstwo.webp',
    tag: 'Fotobiomodulacja i gojenie',
  },
  'toksyna-botulinowa': {
    img: '/lp-assets/medycyna-estetyczna/ikona-dolina-lez2.webp',
    tag: 'Neuromodulacja mimiczna',
  },
};

export default function AestheticTechnologiesClient({
  technologies,
}: {
  technologies: AestheticTech[];
}) {
  const [activeCat, setActiveCat] = useState('wszystkie');
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered =
    activeCat === 'wszystkie'
      ? technologies
      : technologies.filter((t) => t.category === activeCat);

  return (
    <div id="katalog-technologii" className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCat(cat.id)}
            className={`rounded-none px-5 py-2.5 text-xs sm:text-sm font-semibold transition cursor-pointer ${
              activeCat === cat.id
                ? 'bg-[#1d1b18] text-[#faf8f4] shadow-sm'
                : 'border border-[#dfd3c3] bg-white text-[#4a433b] hover:bg-[#f5efe5]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tech) => {
          const isOpen = expanded === tech.slug;
          const visual = TECH_VISUALS[tech.slug] || {
            img: '/lp-assets/medycyna-estetyczna/ikona-skora.webp',
            tag: 'Technologia kliniczna',
          };

          return (
            <article
              key={tech.slug}
              className="group flex flex-col justify-between rounded-none border border-[#e4dacb] bg-white p-5 sm:p-6 shadow-[0_10px_28px_rgba(29,27,24,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#9f825e] hover:shadow-[0_20px_38px_-24px_rgba(29,27,24,0.35)]"
            >
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-none border border-[#d6c4ac] bg-[#f7f2ea] p-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={visual.img}
                      alt={tech.name}
                      className="h-full w-full rounded-none object-cover sepia-[0.06] contrast-[1.02] transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-110"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-none border border-[#dfd1bc] bg-[#f7f2ea] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#7c6142]">
                        {tech.category}
                      </span>
                      <span className="text-[11px] font-medium text-[#8d6e49]">
                        {visual.tag}
                      </span>
                    </div>
                    <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-medium leading-snug text-[#1d1b18] whitespace-pre-line">
                      {tech.name}
                    </h2>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#524c44]">{tech.shortDesc}</p>

                {tech.indications && tech.indications.length > 0 && (
                  <ul className="space-y-1.5 pt-1 text-xs text-[#4a433b]">
                    {tech.indications.slice(0, isOpen ? 10 : 3).map((ind, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9f825e]" />
                        <span>{ind}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {isOpen && (
                  <div className="space-y-3 border-t border-[#efe7db] pt-3.5 text-xs text-[#524c44]">
                    <div>
                      <p className="font-semibold text-[#7c6142]">Mechanizm działania:</p>
                      <p className="mt-1 leading-relaxed">{tech.mechanism}</p>
                    </div>
                    {tech.pricing && tech.pricing.length > 0 && (
                      <div>
                        <p className="font-semibold text-[#7c6142]">Orientacyjny cennik:</p>
                        <ul className="mt-1.5 space-y-1">
                          {tech.pricing.slice(0, 5).map((p, idx) => (
                            <li
                              key={idx}
                              className="flex justify-between gap-2 border-b border-[#f5efe5] pb-1 last:border-0"
                            >
                              <span>{p.label}</span>
                              <span className="font-semibold text-[#1d1b18]">
                                {p.price ? `${p.price} zł` : p.note || 'wycena ind.'}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#efe7db] pt-4">
                <button
                  type="button"
                  onClick={() => setExpanded(isOpen ? null : tech.slug)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7c6142] hover:text-[#1d1b18] cursor-pointer"
                >
                  <span>{isOpen ? 'Zwiń szczegóły' : 'Mechanizm i cennik'}</span>
                  <ArrowRight className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                </button>
                <Link
                  href="/rezerwacja"
                  className="rounded-none bg-[#1d1b18] px-4 py-2 text-xs font-semibold text-[#faf8f4] hover:bg-[#332e28] transition whitespace-nowrap"
                >
                  Umów konsultację
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
