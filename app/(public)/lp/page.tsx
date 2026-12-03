import Link from 'next/link';
import { ArrowRight, Compass, Database, Layers, Sparkles } from 'lucide-react';

export const metadata = {
  title: '4 Landing Page’e Specjalistyczne | BM Clinic & BMClinics.ai',
  description:
    'Cztery wydzielone Landing Page’e (Medycyna Estetyczna, Chirurgia Ogólna, Żylaki i Naczynka, Proktologia) prowadzące do Sky Lobby oraz pełnych podstron specjalizacji.',
};

const LANDING_PAGES = [
  {
    code: 'LP 01',
    title: 'Medycyna Estetyczna',
    subtitle: 'Diagnostyka skóry, technologie laserowe, RF i plazma',
    lpHref: '/lp/medycyna-estetyczna',
    fullHref: '/medycyna-estetyczna',
    portalHref: '/bmclinics-ai',
    portalLabel: 'BMClinics.ai (56 widoków)',
    border: 'border-amber-400/35 hover:border-amber-300/70',
    badge: 'bg-amber-400/15 text-amber-200 border-amber-400/40',
    note: 'Refaktoryzowany ze źródła „BM Clinic - Twoj problem”: 28 bezstratnych ikon WebP poza pamięcią HTML, naprawione linki, 4 palety Quiet Luxury oraz interaktywny wybór problemu (?need=0..13).',
  },
  {
    code: 'LP 02',
    title: 'Chirurgia Ogólna',
    subtitle: 'Drobne zabiegi, znamiona, rany, ginekomastia i plastyka',
    lpHref: '/lp/chirurgia-ogolna',
    fullHref: '/uslugi/chirurgia-ogolna',
    portalHref: '/mcml/leczenie/ginekomastia',
    portalLabel: 'Baza MCML Chirurgia',
    border: 'border-sky-400/35 hover:border-sky-300/70',
    badge: 'bg-sky-400/15 text-sky-200 border-sky-400/40',
    note: 'Szybkie wejście dla pacjentów szukających konsultacji chirurgicznej i kwalifikacji do zabiegów jednego dnia.',
  },
  {
    code: 'LP 03',
    title: 'Żylaki i Naczynka',
    subtitle: 'Flebologia, USG Doppler, EVLT, CLaCS i skleroterapia',
    lpHref: '/lp/zylaki-naczynka',
    fullHref: '/uslugi/zylaki-naczynka',
    portalHref: '/mcml/leczenie/flebologia',
    portalLabel: 'Baza MCML Flebologia',
    border: 'border-indigo-400/35 hover:border-indigo-300/70',
    badge: 'bg-indigo-400/15 text-indigo-200 border-indigo-400/40',
    note: 'Ścieżka od objawów (ciężkość nóg, obrzęki, pajączki, żylaki) przez Sky Lobby do pełnej diagnostyki i metod małoinwazyjnych.',
  },
  {
    code: 'LP 04',
    title: 'Proktologia',
    subtitle: 'Krwawienie, ból, świąd, pieczenie, guzek, wyciek · LHP / FiLaC',
    lpHref: '/lp/proktologia',
    fullHref: '/uslugi/proktologia',
    portalHref: '/mcml/leczenie/proktologia',
    portalLabel: 'Baza MCML Proktologia',
    border: 'border-teal-400/45 hover:border-teal-300/80',
    badge: 'bg-teal-400/15 text-teal-200 border-teal-400/45',
    note: 'Oparta bezpośrednio na nowym szmaragdowo-turkusowym systemie przycisków objawowych i pełnej ścieżce komfortowej wizyty.',
  },
];

export default function LandingPagesHubPage() {
  return (
    <div className="min-h-screen bg-[#070d10] px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-amber-200">
              <Sparkles className="h-3.5 w-3.5" />
              Architektura Wejścia · 4 Landing Page’e
            </span>
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Cztery Landing Page’e → Sky Lobby → Pełne Podstrony
            </h1>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Pacjent trafia z kampanii lub wyszukiwarki na wyspecjalizowany Landing Page, przechodzi do wspólnej recepcji{' '}
              <strong className="text-white">Sky Lobby (strona główna)</strong>, a stamtąd do pełnych podstron zabiegowych i bazy wiedzy.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-2xl bg-amber-300 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-200 transition"
          >
            <Compass className="h-4 w-4" />
            <span>Wróć do Sky Lobby (/)</span>
          </Link>
        </header>

        {/* 4 Landing Pages Cards */}
        <section className="grid gap-5 md:grid-cols-2">
          {LANDING_PAGES.map((item) => (
            <div
              key={item.code}
              className={`rounded-3xl border bg-[#0b151a]/90 p-6 space-y-4 transition ${item.border}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${item.badge}`}>
                  {item.code}
                </span>
                <span className="text-xs text-slate-400">Wejście pacjenta</span>
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-white">{item.title}</h2>
                <p className="mt-1 text-sm text-slate-300">{item.subtitle}</p>
              </div>
              <p className="text-xs leading-relaxed text-slate-400">{item.note}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Link
                  href={item.lpHref}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-950 hover:bg-slate-200 transition"
                >
                  <span>Otwórz Landing Page</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={item.fullHref}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10 transition"
                >
                  <Layers className="h-3.5 w-3.5 text-sky-300" />
                  <span>Pełna podstrona</span>
                </Link>
                <Link
                  href={item.portalHref}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs text-slate-300 hover:bg-black/50 transition"
                >
                  <span>{item.portalLabel} →</span>
                </Link>
              </div>
            </div>
          ))}
        </section>

        {/* BMClinics.ai vs Baza MCML Comparison */}
        <section className="rounded-3xl border border-white/10 bg-[#0b1418] p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-300">
            <Database className="h-4 w-4" />
            <span>Porównanie: BMClinics.ai (4. przycisk) vs Baza MCML (3. przycisk)</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-amber-400/25 bg-amber-500/[0.05] p-5 space-y-2">
              <div className="text-sm font-bold text-amber-200">
                BMClinics.ai (/bmclinics-ai · 56 tras)
              </div>
              <p className="text-xs leading-relaxed text-slate-300">
                Obecnie skupia się wyłącznie na <strong>Medycynie Estetycznej i Diagnostyce Skóry</strong>: 12 technologii (Virtue RF, PicoKing, HIFU, AlexPulse, Fusion Plasma, RenaSculpt, CO₂, laser tulowy, IPL, LED), 7 wskazań skórnych oraz 14 artykułów dermatologicznych. Rozbudowany w jeden plik HTML (13,3 MB / 150 obrazów base64) — dlatego wymaga podziału na 4 lekkie Landing Page’e jako strona wyjściowa kliniki.
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.05] p-5 space-y-2">
              <div className="text-sm font-bold text-emerald-200">
                Baza MCML (/mcml/dla-pacjenta · 85 tras)
              </div>
              <p className="text-xs leading-relaxed text-slate-300">
                Głęboka baza wiedzy medycznej (EBM) dla <strong>Proktologii</strong> (LHP, FiLaC, SiLaC, hemoroidy, szczelina, quiz, dziennik), <strong>Flebologii</strong> (EVLT, CLaCS, skleroterapia, mikroflebektomia, pajączki) oraz <strong>Chirurgii / Ginekomastii</strong> wraz z przygotowaniem i zaleceniami pozabiegowymi. Nie obejmuje medycyny estetycznej.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
