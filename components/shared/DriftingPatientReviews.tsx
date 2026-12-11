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
    text: 'Zero skrępowania, badanie w komfortowej pozycji i konkretny plan leczenia zachowawczego bez naciągania na niepotrzebne zabiegi. Zdecydowanie polecam dr Jana Bujoka.',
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
    <section className="relative overflow-hidden py-14 sm:py-16" aria-label="Opinie pacjentów">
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
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        .bm-drift-viewport:hover .bm-drift-track,
        .bm-drift-viewport:hover .bm-drift-card {
          animation-play-state: paused;
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] ${
              isLavender
                ? 'border-[#c4b5fd]/35 bg-[#8b5cf6]/20 text-[#e4dcff]'
                : isSilk
                ? 'border-[#bce2e5]/30 bg-white/8 text-[#d5eef0]'
                : isEmerald
                ? 'border-[#8cf7e8]/35 bg-[#2ee6b5]/10 text-[#98efe4]'
                : 'border-amber-300/35 bg-amber-300/10 text-amber-200'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Zweryfikowane opinie · 5.0 / 5.0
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
          className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold transition ${
            isLavender
              ? 'border-[#d8e0ff]/45 bg-black/30 text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.72),inset_0_-1.5px_2px_rgba(218,226,255,0.35)] hover:border-white/85'
              : isSilk
              ? 'border-[#bce2e5]/30 bg-white/8 text-[#e2f3f4] backdrop-blur-md hover:bg-white/14'
              : isEmerald
              ? 'border-[#8cf7e8]/35 bg-[#082128]/80 text-[#98efe4] hover:bg-[#0d333d]'
              : 'border-amber-300/40 bg-white/5 text-amber-200 hover:bg-amber-300/15'
          }`}
        >
          Wszystkie opinie na ZnanyLekarz.pl
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="bm-drift-viewport relative w-full overflow-hidden py-8">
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
              className={`bm-drift-card w-[310px] sm:w-[370px] shrink-0 rounded-3xl border p-6 flex flex-col justify-between gap-4 transition ${
                isLavender
                  ? 'border-[#dce2ff]/48 bg-black/30 shadow-[inset_0_2px_0_rgba(255,255,255,0.78),inset_0_-2px_2px_rgba(218,226,255,0.38),0_18px_38px_-14px_rgba(8,10,34,0.65)] hover:border-white/85'
                  : isSilk
                  ? 'backdrop-blur-md border-[#bce2e5]/24 bg-gradient-to-br from-[#194c58]/65 via-[#113943]/80 to-[#0c2c34]/90 shadow-[0_16px_36px_-14px_rgba(4,18,22,0.55),inset_0_1px_0_rgba(255,255,255,0.14)] hover:border-[#cdecef]/45'
                  : isEmerald
                  ? 'backdrop-blur-md border-[#8cf7e8]/25 bg-gradient-to-br from-[#0d333d]/80 via-[#082128]/90 to-[#041318] shadow-[0_16px_36px_-14px_rgba(4,18,22,0.55)] hover:border-[#2ee6b5]/55'
                  : 'backdrop-blur-md border-amber-200/20 bg-slate-900/80 shadow-[0_16px_36px_-14px_rgba(4,18,22,0.55)] hover:border-amber-300/45'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`flex items-center gap-0.5 ${isLavender ? 'text-[#c4b5fd]' : isSilk ? 'text-[#bfe4e7]' : isEmerald ? 'text-[#2ee6b5]' : 'text-amber-300'}`}
                    aria-label="5 na 5 gwiazdek"
                  >
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star
                        key={s}
                        className={`h-4 w-4 ${isLavender ? 'fill-[#c4b5fd] text-[#c4b5fd]' : isSilk ? 'fill-[#bfe4e7] text-[#bfe4e7]' : isEmerald ? 'fill-[#2ee6b5] text-[#2ee6b5]' : 'fill-amber-300 text-amber-300'}`}
                      />
                    ))}
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      isLavender
                        ? 'bg-[#8b5cf6]/20 border-[#c4b5fd]/35 text-[#e4dcff]'
                        : 'bg-white/8 border-[#bce2e5]/25 text-[#d5eef0]'
                    }`}
                  >
                    {review.specialty}
                  </span>
                </div>
                <p className={`text-sm leading-relaxed ${isLavender ? 'text-[#eceaff]' : 'text-[#e8f5f6]'}`}>„{review.text}”</p>
              </div>

              <div className={`border-t pt-3 flex items-center justify-between text-xs ${isLavender ? 'border-white/15 text-[#c8c4f4]' : 'border-[#bce2e5]/15 text-[#9ec9cd]'}`}>
                <span className={`font-semibold ${isLavender ? 'text-white' : isSilk ? 'text-white' : isEmerald ? 'text-[#bafbf2]' : 'text-amber-100'}`}>{review.author}</span>
                <span>{review.source}</span>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
