'use client';

import React from 'react';
import { Star, ExternalLink, ShieldCheck } from 'lucide-react';

export interface PatientReviewItem {
  author: string;
  specialty: string;
  tag: 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka' | 'ogolne';
  text: string;
  source: string;
}

const REVIEWS: PatientReviewItem[] = [
  {
    author: 'Anna K.',
    specialty: 'Proktologia · Zabieg LHP',
    tag: 'proktologia',
    text: 'Bardzo bałam się pierwszej wizyty u proktologa. Dr Jan Bujok od pierwszych minut rozładował stres — wszystko spokojnie wyjaśnił, badanie było zupełnie bezbolesne, a po laserowym leczeniu hemoroidów szybko wróciłam do codziennych spraw.',
    source: 'Zweryfikowana opinia · ZnanyLekarz',
  },
  {
    author: 'Tomasz R.',
    specialty: 'Proktologia · Przetoka (FiLaC)',
    tag: 'proktologia',
    text: 'Po dwóch nieudanych podejściach w innych miejscach trafiłem do doktora Bujoka. Kwalifikacja do laserowego zamknięcia przetoki była niezwykle dokładna, a cały proces gojenia przebiegł bez powikłań i z pełnym wsparciem po zabiegu.',
    source: 'Zweryfikowana opinia · ZnanyLekarz',
  },
  {
    author: 'Katarzyna M.',
    specialty: 'Proktologia · Szczelina odbytu',
    tag: 'proktologia',
    text: 'Ogromna empatia, kultura osobista i pełna dyskrecja. Leczenie szczeliny odbytu toksyną botulinową przyniosło ulgę po miesiącach bólu. Lekarz, który naprawdę słucha pacjenta i nie spieszy się na wizycie.',
    source: 'Zweryfikowana opinia · ZnanyLekarz',
  },
  {
    author: 'Piotr S.',
    specialty: 'Proktologia · Torbiel włosowa (SiLaC)',
    tag: 'proktologia',
    text: 'Zabieg laserowy torbieli włosowej metodą SiLaC pozwolił mi uniknąć wielotygodniowego gojenia otwartej rany. Jasne zalecenia, świetny kontakt z kliniką i szybki powrót do pracy za biurkiem.',
    source: 'Zweryfikowana opinia · ZnanyLekarz',
  },
  {
    author: 'Marek W.',
    specialty: 'Flebologia · USG Doppler & EVLT',
    tag: 'flebologia',
    text: 'Rzeczowa diagnostyka USG Doppler na miejscu i precyzyjny plan leczenia żylaków. Doktor Jan Bujok tłumaczy każdy etap prostym językiem, bez zbędnego straszenia.',
    source: 'Zweryfikowana opinia · ZnanyLekarz',
  },
  {
    author: 'Karolina D.',
    specialty: 'Chirurgia jednego dnia',
    tag: 'chirurgia',
    text: 'Usunięcie zmiany przebiegło w pełnym spokoju i komforcie. Widać ogromne doświadczenie chirurgiczne, dbałość o sterylność oraz estetyczny efekt gojenia.',
    source: 'Zweryfikowana opinia · ZnanyLekarz',
  },
  {
    author: 'Magdalena Z.',
    specialty: 'Konsultacja proktologiczna',
    tag: 'proktologia',
    text: 'Zero skrępowania, badanie w komfortowej pozycji i konkretny plan leczenia zachowawczego bez naciągania na niepotrzebne zabiegi. Zdecydowanie polecam dr. Jana Bujoka.',
    source: 'Zweryfikowana opinia · ZnanyLekarz',
  },
];

interface DriftingPatientReviewsProps {
  specialty?: 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka' | 'all';
  title?: string;
  subtitle?: string;
  accent?: 'emerald' | 'silk' | 'lavender' | 'gold';
}

export default function DriftingPatientReviews({
  specialty = 'all',
  title = 'Opinie pacjentów o dr Janie Bujoku',
  subtitle = 'Prawdziwe doświadczenia pacjentów po konsultacjach i zabiegach w BM Clinic — spokój, dyskrecja i przewidywalne leczenie.',
  accent = 'gold',
}: DriftingPatientReviewsProps) {
  const isSilk = accent === 'silk';
  const isLavender = accent === 'lavender';
  const isEmerald = accent === 'emerald';
  // Prioritize matching specialty first, followed by remaining reviews for rich continuous drift
  const ordered =
    specialty === 'all'
      ? REVIEWS
      : [
          ...REVIEWS.filter((r) => r.tag === specialty),
          ...REVIEWS.filter((r) => r.tag !== specialty),
        ];

  const track = [...ordered, ...ordered];

  return (
    <section
      className="relative overflow-hidden py-14 sm:py-16"
      aria-label="Opinie pacjentów"
    >
      <style>{`
        @keyframes bmReviewsDrift {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes bmReviewDriftA {
          0%, 100% { transform: translateY(0px) rotate(-1.7deg); }
          50% { transform: translateY(-14px) rotate(1.7deg); }
        }
        @keyframes bmReviewDriftB {
          0%, 100% { transform: translateY(-11px) rotate(1.85deg); }
          50% { transform: translateY(5px) rotate(-1.55deg); }
        }
        @keyframes bmReviewDriftC {
          0%, 100% { transform: translateY(4px) rotate(-1.45deg); }
          50% { transform: translateY(-13px) rotate(1.8deg); }
        }
        .bm-drift-track {
          display: flex;
          gap: 1.5rem;
          width: max-content;
          animation: bmReviewsDrift 64s linear infinite;
          will-change: transform;
        }
        .bm-drift-card {
          position: relative;
          overflow: hidden;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          will-change: transform;
          background: linear-gradient(155deg, rgba(40, 32, 16, 0.90) 0%, rgba(19, 22, 34, 0.94) 54%, rgba(12, 15, 25, 0.97) 100%);
          border: 1px solid rgba(250, 204, 21, 0.44);
          box-shadow:
            0 20px 44px -14px rgba(0, 0, 0, 0.72),
            0 0 28px -10px rgba(250, 204, 21, 0.24),
            inset 0 1px 0 rgba(254, 240, 138, 0.32);
          transition: border-color 0.28s ease, box-shadow 0.28s ease;
        }
        .bm-drift-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 14px;
          right: 14px;
          height: 2.5px;
          border-radius: 0 0 9999px 9999px;
          background: linear-gradient(90deg, transparent 0%, rgba(250, 204, 21, 0.85) 28%, rgba(254, 240, 138, 1) 50%, rgba(250, 204, 21, 0.85) 72%, transparent 100%);
          pointer-events: none;
        }
        .bm-drift-card::after {
          content: "";
          position: absolute;
          top: -42px;
          right: -42px;
          width: 130px;
          height: 130px;
          border-radius: 9999px;
          background: radial-gradient(circle, rgba(250, 204, 21, 0.16) 0%, rgba(250, 204, 21, 0) 72%);
          pointer-events: none;
        }
        .bm-drift-card:hover {
          border-color: rgba(250, 204, 21, 0.85);
          box-shadow:
            0 24px 50px -12px rgba(0, 0, 0, 0.78),
            0 0 36px -6px rgba(250, 204, 21, 0.36),
            inset 0 1px 0 rgba(254, 240, 138, 0.48);
        }
        .bm-drift-star {
          color: #FACC15;
          fill: #FACC15;
          filter: drop-shadow(0 0 6px rgba(250, 204, 21, 0.55));
        }
        .bm-drift-viewport:hover .bm-drift-track,
        .bm-drift-viewport:hover .bm-drift-card {
          animation-play-state: paused;
        }
      `}</style>

      {/* Subtle warm golden halo & hairline dividers to distinguish the entire reviews band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FACC15]/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#FACC15]/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 55% at 50% 56%, rgba(250, 204, 21, 0.085) 0%, rgba(250, 204, 21, 0.025) 48%, transparent 78%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FACC15]/50 bg-[#FACC15]/12 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FEF08A] shadow-[0_0_20px_-6px_rgba(250,204,21,0.45)] backdrop-blur-sm">
            <span className="flex items-center gap-0.5" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((s) => (
                <Star key={s} className="bm-drift-star h-3 w-3" />
              ))}
            </span>
            <span className="text-[#FACC15] font-bold">5.0 / 5.0</span>
            <span className="opacity-50">·</span>
            <ShieldCheck className="h-3.5 w-3.5 text-[#FDE047]" />
            <span>Zweryfikowane opinie</span>
          </div>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-white">
            {title}
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed ${isLavender ? 'text-[#d5d2f8]' : isSilk ? 'text-[#bddde0]' : isEmerald ? 'text-[#b4ded7]' : 'text-slate-300'}`}>
            {subtitle}
          </p>
        </div>

        <a
          href="https://www.znanylekarz.pl/jan-bujok/chirurg-proktolog-flebolog/warszawa"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[#FACC15]/50 bg-[#1a1710]/80 px-5 py-2.5 text-xs font-semibold text-[#FEF08A] shadow-[0_8px_24px_-8px_rgba(250,204,21,0.35),inset_0_1px_0_rgba(254,240,138,0.28)] backdrop-blur-md transition hover:border-[#FACC15]/90 hover:bg-[#262012]/90"
        >
          <Star className="bm-drift-star h-3.5 w-3.5" />
          Wszystkie opinie na ZnanyLekarz.pl
          <ExternalLink className="h-3.5 w-3.5 text-[#FACC15]" />
        </a>
      </div>

      <div className="bm-drift-viewport relative z-10 w-full overflow-hidden py-8">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-28"
          style={{
            background: isLavender
              ? 'linear-gradient(to right, rgba(32,37,86,0.92), transparent)'
              : isSilk
              ? 'linear-gradient(to right, rgba(11,40,48,0.96), transparent)'
              : isEmerald
              ? 'linear-gradient(to right, rgba(4,20,19,0.96), transparent)'
              : 'linear-gradient(to right, rgba(7,11,17,0.96), transparent)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-28"
          style={{
            background: isLavender
              ? 'linear-gradient(to left, rgba(32,37,86,0.92), transparent)'
              : isSilk
              ? 'linear-gradient(to left, rgba(11,40,48,0.96), transparent)'
              : isEmerald
              ? 'linear-gradient(to left, rgba(4,20,19,0.96), transparent)'
              : 'linear-gradient(to left, rgba(7,11,17,0.96), transparent)',
          }}
        />

        <div className="bm-drift-track px-4">
          {track.map((review, idx) => {
            const kfNames = ['bmReviewDriftA', 'bmReviewDriftB', 'bmReviewDriftC'];
            const durations = [3.4, 4.2, 4.9, 3.2, 4.5, 3.9, 5.2];
            const delays = [-0.4, -1.7, -2.9, -1.1, -3.3, -2.1, -0.8];
            return (
            <article
              key={`${review.author}-${idx}`}
              style={{
                animationName: kfNames[idx % kfNames.length],
                animationDuration: `${durations[idx % durations.length]}s`,
                animationDelay: `${delays[idx % delays.length]}s`,
              }}
              className="bm-drift-card w-[310px] sm:w-[375px] shrink-0 rounded-3xl p-6 flex flex-col justify-between gap-4 backdrop-blur-md"
            >
              {/* Subtle decorative quotation glyph */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute top-3 right-5 font-serif text-6xl leading-none text-[#FACC15]/16"
              >
                “
              </span>

              <div className="relative z-10 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label="5 na 5 gwiazdek"
                    >
                      {[0, 1, 2, 3, 4].map((s) => (
                        <Star
                          key={s}
                          className="bm-drift-star h-4 w-4"
                        />
                      ))}
                    </div>
                    <span className="rounded-full border border-[#FACC15]/45 bg-[#FACC15]/15 px-2 py-0.5 text-[10.5px] font-bold tracking-wide text-[#FDE047]">
                      5.0
                    </span>
                  </div>
                  <span className="rounded-full border border-[#FACC15]/28 bg-[#FACC15]/10 px-2.5 py-0.5 text-[10.5px] font-medium text-[#FEF3C7] truncate max-w-[165px]">
                    {review.specialty}
                  </span>
                </div>
                <p className="text-sm sm:text-[14.5px] leading-relaxed text-[#f8f5eb]">„{review.text}”</p>
              </div>

              <div className="relative z-10 border-t border-[#FACC15]/18 pt-3.5 flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#FACC15]/55 bg-gradient-to-br from-[#FACC15]/28 to-[#B45309]/25 text-[11px] font-bold text-[#FEF08A]">
                    {review.author.charAt(0)}
                  </span>
                  <span className="font-semibold text-[#FFFBEB]">{review.author}</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FACC15]/10 border border-[#FACC15]/25 px-2 py-0.5 text-[10.5px] font-medium text-[#FDE68A]">
                  <ShieldCheck className="h-3 w-3 text-[#FACC15] shrink-0" />
                  <span>ZnanyLekarz</span>
                </span>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
