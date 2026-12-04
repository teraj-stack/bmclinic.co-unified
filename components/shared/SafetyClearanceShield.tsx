import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export type ShieldSpecialty =
  | 'flebologia'
  | 'proktologia'
  | 'chirurgia-ogolna'
  | 'medycyna-estetyczna';

interface Props {
  specialty: ShieldSpecialty;
  compact?: boolean;
}

const SHIELD_CONFIG: Record<
  ShieldSpecialty,
  {
    eyebrow: string;
    title: string;
    resultBadge: string;
    description: string;
    note: string;
    ctaHref: string;
    ctaLabel: string;
  }
> = {
  flebologia: {
    eyebrow: 'Tarcza Bezpieczeństwa · Dobry Wynik USG Doppler',
    title: 'Badanie prawidłowe? Kończymy na jednej konsultacji.',
    resultBadge: 'Wszystko w porządku · Brak wskazań do zabiegu',
    description:
      'Jeśli badanie USG Doppler wykaże prawidłową pracę zastawek i brak refluksu wymagającego leczenia, otrzymujesz po wizycie potwierdzenie Tarczy Dobrego Wyniku — bez niepotrzebnych procedur.',
    note: 'Tarcza trafia do pacjenta po konsultacji jako jasny sygnał spokoju i profilaktyki.',
    ctaHref: '/rezerwacja?serviceId=srv-usg-doppler-zyl-konczyn',
    ctaLabel: 'Umów USG Doppler',
  },
  proktologia: {
    eyebrow: 'Tarcza Bezpieczeństwa · Dobry Wynik Konsultacji',
    title: 'Spokojna głowa po badaniu — bez zbędnych zabiegów.',
    resultBadge: 'Wszystko w porządku · Badanie prawidłowe',
    description:
      'Gdy konsultacja proktologiczna i anoskopia wykluczą zmiany wymagające interwencji, pacjent otrzymuje po wizycie odznakę Tarczy Dobrego Wyniku: wszystko jest w porządku i nie trzeba niczego dorabiać.',
    note: 'Jasna informacja po badaniu eliminuje niepewność i stres przed diagnozą.',
    ctaHref: '/rezerwacja?serviceId=srv-konsultacja-proktologiczna',
    ctaLabel: 'Umów konsultację',
  },
  'chirurgia-ogolna': {
    eyebrow: 'Tarcza Bezpieczeństwa · Spokojna Ocena Chirurgiczna',
    title: 'Zmiana łagodna lub gojenie prawidłowe — pełen spokój.',
    resultBadge: 'Wszystko w porządku · Brak dalszych zaleceń zabiegowych',
    description:
      'Po ocenie zmiany skórnej, dermatoskopii lub kontroli rany pacjent otrzymuje potwierdzenie Tarczy Dobrego Wyniku, jeśli wszystko przebiega prawidłowo i dalsze zabiegi nie są potrzebne.',
    note: 'Konkretny status po wizycie lub kontroli histopatologicznej.',
    ctaHref: '/rezerwacja?serviceId=srv-konsultacja-chirurgiczna',
    ctaLabel: 'Umów ocenę chirurgiczną',
  },
  'medycyna-estetyczna': {
    eyebrow: 'Tarcza Bezpieczeństwa · Kwalifikacja Zachowawcza',
    title: 'Zdrowa bariera skóry — tylko to, czego naprawdę potrzeba.',
    resultBadge: 'Wszystko w porządku · Wystarczy pielęgnacja domowa',
    description:
      'Jeśli podczas kwalifikacji lekarz oceni, że skóra jest w dobrej kondycji i nie wymaga procedury laserowej ani inwazyjnej, otrzymujesz Tarczę Dobrego Wyniku bez namawiania na zabiegi.',
    note: 'Uczciwa kwalifikacja oparta o rzeczywiste potrzeby skóry.',
    ctaHref: '/rezerwacja',
    ctaLabel: 'Umów konsultację',
  },
};

function ShieldGraphic({ specialty }: { specialty: ShieldSpecialty }) {
  if (specialty === 'flebologia') {
    return (
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[22px] border border-white/85 bg-white/75 p-1 shadow-[0_14px_32px_rgba(79,70,229,0.22)]">
        <img
          src="/brand/tarcza-dobry-wynik.jpg"
          alt="Tarcza Dobrego Wyniku — badanie prawidłowe"
          className="h-full w-full rounded-[18px] object-cover"
        />
      </div>
    );
  }

  const palette =
    specialty === 'proktologia'
      ? {
          boxBg: 'bg-gradient-to-br from-[#0c3a3e]/90 to-[#041b1e]/95 border-[#2ee6b5]/45 shadow-[0_12px_30px_rgba(46,230,181,0.22)]',
          gradStart: '#5eead4',
          gradEnd: '#0d9488',
          stroke: '#a7f3d0',
        }
      : specialty === 'chirurgia-ogolna'
        ? {
            boxBg: 'bg-[linear-gradient(145deg,#ffffff_0%,#cbd5e1_28%,#f8fafc_55%,#64748b_82%,#e2e8f0_100%)] border-white shadow-[0_14px_30px_-6px_rgba(15,23,42,0.34)]',
            gradStart: '#cbd5e1',
            gradEnd: '#64748b',
            stroke: '#f8fafc',
          }
        : {
            boxBg: 'bg-gradient-to-br from-[#2a2217]/90 to-[#14100b]/95 border-[#dfc6a7]/45 shadow-[0_12px_28px_rgba(223,198,167,0.2)]',
            gradStart: '#f5e1c3',
            gradEnd: '#b38f5e',
            stroke: '#fff7eb',
          };

  return (
    <div
      className={`relative flex h-20 w-20 shrink-0 items-center justify-center border backdrop-blur-md ${
        specialty === 'medycyna-estetyczna' ? 'rounded-none' : 'rounded-[22px]'
      } ${palette.boxBg}`}
    >
      <svg viewBox="0 0 64 64" className="h-14 w-14 drop-shadow-md transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-110" aria-hidden="true">
        <defs>
          <linearGradient id={`shield-${specialty}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.gradStart} stopOpacity="0.95" />
            <stop offset="100%" stopColor={palette.gradEnd} stopOpacity="0.88" />
          </linearGradient>
        </defs>
        <path
          d="M32 6L52 14V30C52 43.2 43.4 53.5 32 58C20.6 53.5 12 43.2 12 30V14L32 6Z"
          fill={`url(#shield-${specialty})`}
          stroke={palette.stroke}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M23 32.5L29.5 39L42 25.5"
          fill="none"
          stroke="#ffffff"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function SafetyClearanceShield({ specialty, compact = false }: Props) {
  const cfg = SHIELD_CONFIG[specialty];
  const isFlebo = specialty === 'flebologia';
  const isProk = specialty === 'proktologia';
  const isEst = specialty === 'medycyna-estetyczna';

  const containerClass = isFlebo
    ? 'rounded-[26px] border border-white/85 bg-white/70 backdrop-blur-xl text-[#1b1d42] shadow-[0_18px_48px_rgba(79,70,229,0.14)]'
    : isProk
      ? 'rounded-[24px] border border-[#2ee6b5]/30 bg-gradient-to-br from-[#06292d]/95 via-[#041b20]/95 to-[#031217]/98 text-[#ecfeff] shadow-[0_18px_40px_rgba(0,0,0,0.45)]'
      : isEst
        ? 'rounded-[24px] border border-[#dfd3c3] bg-gradient-to-br from-[#ffffff] via-[#faf6ef] to-[#f1e9dc] text-[#1d1b18] shadow-[0_14px_38px_rgba(29,27,24,0.06)]'
        : 'chir-steel-panel rounded-[24px] text-slate-900';

  const badgeClass = isFlebo
    ? 'bg-indigo-950/10 text-[#232557] border border-indigo-900/15'
    : isProk
      ? 'bg-emerald-400/15 text-[#67e8f9] border border-[#2ee6b5]/35'
      : isEst
        ? 'bg-[#f4ecdf] text-[#7c6142] border border-[#d6c4ac]'
        : 'liquid-chrome-chip';

  const ctaClass = isFlebo
    ? 'flebo-pill-btn is-primary'
    : isProk
      ? 'prok-glow-pill is-primary'
      : isEst
        ? 'inline-flex items-center gap-2 rounded-md bg-[#1d1b18] px-5 py-3 text-xs font-semibold text-[#faf8f4] hover:bg-[#332e28] transition'
        : 'chir-glow-pill is-primary';

  return (
    <section className={`group ${containerClass} ${compact ? 'p-5' : 'p-6 sm:p-7'}`}>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <ShieldGraphic specialty={specialty} />
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 ${isEst ? 'rounded-none' : isFlebo ? 'rounded-[12px]' : 'rounded-full'} px-3 py-1 text-[11px] font-bold ${badgeClass}`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {cfg.resultBadge}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] opacity-70">
                {cfg.eyebrow}
              </span>
            </div>
            <h3 className="font-[family-name:var(--font-fraunces)] text-xl sm:text-2xl font-semibold leading-snug">
              {cfg.title}
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed opacity-85">{cfg.description}</p>
            <p className="text-[11px] opacity-70">{cfg.note}</p>
          </div>
        </div>

        <Link href={cfg.ctaHref} className={`${ctaClass} shrink-0 self-start sm:self-center`}>
          <span>{cfg.ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
