'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileText,
  HeartPulse,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface FleboMethod {
  id: string;
  badge: string;
  name: string;
  tagline: string;
  highlights: string[];
  indication: string;
  recovery: string;
  mcmlMethodHref: string;
  prepHref: string;
  postHref: string;
  pdfHref?: string;
  pdfLabel?: string;
}

const FLEBO_METHODS: FleboMethod[] = [
  {
    id: 'evlt',
    badge: '98% skuteczności · 0 mm blizny',
    name: 'EVLT — Laserowe leczenie żylaków',
    tagline: 'Wewnątrznaczyniowa ablacja laserowa niewydolnych pni żylnych bez skalpela i narkozy.',
    highlights: [
      'Precyzyjne mapowanie żył w USG Doppler bezpośrednio przed zabiegiem',
      'Znieczulenie miejscowe tumescencyjne zamiast hospitalizacji i narkozy',
      'Natychmiastowy powrót do chodzenia tego samego dnia',
    ],
    indication: 'Niewydolność pnia żyły odpiszczelowej lub odstrzałkowej oraz objawowe żylaki kończyn dolnych (skala CEAP).',
    recovery: 'Spacer od razu po zabiegu, pończocha uciskowa według zaleceń i szybki powrót do lekkiej aktywności.',
    mcmlMethodHref: '/mcml/leczenie/evlt',
    prepHref: '/mcml/dla-pacjenta/przygotowanie-evlt',
    postHref: '/mcml/dla-pacjenta/zalecenia-po-evlt',
    pdfHref: '/mcml/ebooks/EVLT-Infografika.pdf',
    pdfLabel: 'Infografika EVLT (PDF)',
  },
  {
    id: 'clacs',
    badge: 'Cryo + Laser + Skleroterapia',
    name: 'CLaCS — Hybrydowe usuwanie pajączków',
    tagline: 'Potrójne działanie łączące kriochłodzenie skóry, laser przezskórny i skleroterapię.',
    highlights: [
      'Rozwiązanie dla pajączków naczyniowych i żył siateczkowatych (wenulektazji)',
      'Kriochłodzenie minimalizujące odczucia bez znieczulenia ogólnego',
      'Brak konieczności noszenia pończochy uciskowej po zabiegu CLaCS',
    ],
    indication: 'Estetyczne pajączki i drobne naczynka na nogach po wykluczeniu refluksu pniowego w USG.',
    recovery: 'Ochrona przeciwsłoneczna skóry, unikanie gorących kąpieli w pierwszych dniach i codzienne spacery.',
    mcmlMethodHref: '/mcml/leczenie/clacs',
    prepHref: '/mcml/dla-pacjenta/przygotowanie-clacs',
    postHref: '/mcml/dla-pacjenta/zalecenia-po-clacs',
    pdfHref: '/mcml/ebooks/CLaCS-Pajaczki-Przewodnik.pdf',
    pdfLabel: 'Przewodnik CLaCS (PDF)',
  },
  {
    id: 'skleroterapia',
    badge: 'Kręte żyły · Uzupełnienie EVLT',
    name: 'Skleroterapia piankowa',
    tagline: 'Celowane zamknięcie poszerzonych żył i perforatorów medyczną pianką pod kontrolą USG.',
    highlights: [
      'Skuteczna w krętych splotach żylnych oraz jako uzupełnienie po EVLT',
      'Brak nacięć chirurgicznych i szybka procedura ambulatoryjna',
      'Precyzyjna dawka pianki dopasowana do średnicy naczynia',
    ],
    indication: 'Żylaki siatkowate, kręte dopływy, trudne perforatory i drobne pajączki.',
    recovery: 'Spacer od razu po wyjściu z gabinetu, dopasowana kompresjoterapia i unikanie gorąca.',
    mcmlMethodHref: '/mcml/leczenie/skleroterapia',
    prepHref: '/mcml/dla-pacjenta/przygotowanie-skleroterapia',
    postHref: '/mcml/dla-pacjenta/zalecenia-po-skleroterapii',
  },
  {
    id: 'mikroflebektomia',
    badge: 'Duże żylaki · Bez skalpela i szwów',
    name: 'Mikroflebektomia piankowa',
    tagline: 'Usunięcie dużych, wypukłych żylaków przez mikronakłucia w znieczuleniu miejscowym.',
    highlights: [
      'Mapowanie USG Doppler + znieczulenie miejscowe bez narkozy i hospitalizacji',
      'Mikronakłucia wymagające wyłącznie drobnych plasterków zamiast szwów',
      'Łączenie z piankową skleroterapią dla pełnego zamknięcia splotów',
    ],
    indication: 'Duże, wypukłe żylaki podskórne powodujące ciężkość, ból i obrzęki wieczorem.',
    recovery: 'Powrót do domu tego samego dnia, okresowa kompresja oraz kontrola USG.',
    mcmlMethodHref: '/mcml/leczenie/mikroflebektomia',
    prepHref: '/mcml/dla-pacjenta/przygotowanie-mikroflebektomia',
    postHref: '/mcml/dla-pacjenta/zalecenia-po-mikroflebektomii',
  },
  {
    id: 'fototerapia',
    badge: 'Fototerapia LED (PBM) · Regeneracja',
    name: 'Fototerapia LED i Pielęgnacja nóg',
    tagline: 'Wsparcie gojenia skóry po zabiegach naczyniowych i codzienna profilaktyka zastawek.',
    highlights: [
      'Ćwiczenia pompy mięśniowej łydki: wspięcia na palce, krążenia stóp, Nordic Walking',
      'Delikatne osuszanie, ochrona przed gorącem i wsparcie bariery skórnej po laserze',
      'Integracja z autorskim programem profilaktyki żylaków z Bazy MCML',
    ],
    indication: 'Rekonwalescencja po EVLT / CLaCS oraz przewlekłe uczucie ciężkich nóg.',
    recovery: 'Codzienna karta ćwiczeń (PDF) oraz kontrola USG Doppler według zaleceń lekarza.',
    mcmlMethodHref: '/mcml/leczenie/fototerapia',
    prepHref: '/mcml/dla-pacjenta/profilaktyka-zylakow',
    postHref: '/mcml/dla-pacjenta/pielegnacja-nog',
    pdfHref: '/mcml/cwiczenia-profilaktyka-zylakow.pdf',
    pdfLabel: 'Ćwiczenia profilaktyczne (PDF)',
  },
];

const FLEBO_WIEDZA_ITEMS = [
  {
    tag: 'Przewodnik + E-book CLaCS',
    title: 'Pajączki naczyniowe i naczynka',
    desc: 'Co dzieje się pod skórą (wenulektazja vs żyła zasilająca), genetyka i trwałe zamykanie naczynek.',
    href: '/mcml/dla-pacjenta/pajaczki',
  },
  {
    tag: 'Interaktywny E-book',
    title: 'E-book: Pajączki i Naczynka',
    desc: 'Kompletna publikacja dla pacjentki przed wizytą flebologiczną oraz omówienie metody CLaCS.',
    href: '/mcml/dla-pacjenta/ebook-pajaczki',
  },
  {
    tag: 'Test ryzyka · 5 pytań · 6 filarów',
    title: 'Profilaktyka żylaków — jak dbać o nogi',
    desc: 'Szybka samoocena czynników ryzyka żylaków oraz codzienny program aktywności pompy łydkowej.',
    href: '/mcml/dla-pacjenta/profilaktyka-zylakow',
  },
  {
    tag: 'Rekonwalescencja po laserze',
    title: 'Pielęgnacja nóg po zabiegu EVLT / CLaCS',
    desc: 'Pompa kostki w pończosze, elewacja nóg, spacery 20–45 min oraz 4 zasady bezpieczeństwa skóry.',
    href: '/mcml/dla-pacjenta/pielegnacja-nog',
  },
  {
    tag: 'Checklista przed wizytą',
    title: 'Przygotowanie do zabiegu EVLT i CLaCS',
    desc: 'Lista kroków na 24 h przed zabiegiem: bez balsamów, luźne ubranie, nawodnienie i dokumentacja USG.',
    href: '/mcml/dla-pacjenta/przygotowanie-evlt',
  },
  {
    tag: 'Pobierz PDF',
    title: 'EVLT & CLaCS & Ćwiczenia (Zestaw PDF)',
    desc: 'Infografika EVLT, przewodnik CLaCS oraz karta ćwiczeń profilaktycznych gotowe do zapisania.',
    href: '/wiedza',
  },
];

export default function FlebologiaMcmlShowcase() {
  const [sectionTab, setSectionTab] = useState<'metody' | 'wiedza'>('metody');
  const [activeId, setActiveId] = useState<string>('evlt');
  const active = FLEBO_METHODS.find((m) => m.id === activeId) ?? FLEBO_METHODS[0];

  return (
    <section
      id="metody-flebologii"
      className="rounded-3xl border border-[#e9d2b5]/25 bg-[#1c2930] p-6 sm:p-9 text-[#f4f3ef] shadow-2xl space-y-7"
    >
      {/* Top Bar + Two Specialty Tabs matching Main Page palette */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-5">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e9d2b5]">
            <HeartPulse className="h-4 w-4" />
            Flebologia &amp; Wiedza (z Bazy MCML)
          </div>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-normal text-white">
            Metody leczenia żylaków i zakładka Wiedzy pacjenta
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist">
          <button
            type="button"
            onClick={() => setSectionTab('metody')}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              sectionTab === 'metody'
                ? 'bg-[#e9d2b5] text-[#17232a]'
                : 'border border-white/25 bg-white/5 text-[#f4f3ef] hover:bg-white/10'
            }`}
          >
            Flebologia — Zabiegi (EVLT, CLaCS)
          </button>
          <button
            type="button"
            onClick={() => setSectionTab('wiedza')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              sectionTab === 'wiedza'
                ? 'bg-[#e9d2b5] text-[#17232a]'
                : 'border border-white/25 bg-white/5 text-[#f4f3ef] hover:bg-white/10'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Wiedza &amp; Przygotowanie (MCML)
          </button>
        </div>
      </div>

      {sectionTab === 'wiedza' ? (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {FLEBO_WIEDZA_ITEMS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-2xl border border-[#e9d2b5]/25 bg-white/[0.04] p-5 flex flex-col justify-between gap-3 hover:border-[#e9d2b5] hover:bg-white/[0.08] transition"
              >
                <div className="space-y-1.5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e9d2b5]">
                    {item.tag}
                  </span>
                  <h3 className="text-lg font-medium text-white group-hover:text-[#e9d2b5] transition">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#c6d1d1]">{item.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#e9d2b5]">
                  Otwórz materiał <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/20 p-5">
            <div className="text-sm text-[#dce3e3]">
              Chcesz zobaczyć pełną Bazę Wiedzy z artykułami, quizami i wszystkimi plikami PDF do pobrania?
            </div>
            <Link
              href="/wiedza"
              className="inline-flex items-center gap-2 rounded-full bg-[#e9d2b5] px-5 py-2.5 text-xs font-bold text-[#17232a] hover:bg-[#f2dfc4] transition"
            >
              Przejdź do sekcji Wiedza →
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Method Selector Buttons */}
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {FLEBO_METHODS.map((m) => {
              const isSelected = m.id === activeId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveId(m.id)}
                  className={`rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                    isSelected
                      ? 'border-[#e9d2b5] bg-[#e9d2b5]/15 shadow-lg'
                      : 'border-white/15 bg-white/[0.04] hover:bg-white/[0.08]'
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#e9d2b5]">
                    {m.id.toUpperCase()}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white leading-snug">
                    {m.name.split(' — ')[0]}
                  </div>
                  <div className="mt-1 text-[11px] text-[#b9c5c5] line-clamp-1">{m.badge}</div>
                </button>
              );
            })}
          </div>

          <div className="grid gap-6 lg:grid-cols-12 items-start">
            {/* Active Method Details */}
            <div className="lg:col-span-7 rounded-2xl border border-white/15 bg-black/20 p-6 space-y-5">
              <div className="space-y-2">
                <span className="inline-block rounded-full border border-[#e9d2b5]/40 bg-[#e9d2b5]/15 px-3 py-0.5 text-[11px] font-semibold text-[#e9d2b5]">
                  {active.badge}
                </span>
                <h3 className="font-[family-name:var(--font-fraunces)] text-2xl font-normal text-white">
                  {active.name}
                </h3>
                <p className="text-sm text-[#dce3e3]">{active.tagline}</p>
              </div>

              <ul className="space-y-2.5 text-sm text-[#f4f3ef]">
                {active.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e9d2b5]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="grid gap-3 sm:grid-cols-2 border-t border-white/15 pt-4 text-xs">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 space-y-1">
                  <div className="font-semibold uppercase tracking-wider text-[#e9d2b5]">Kiedy stosujemy?</div>
                  <p className="text-[#c6d1d1] leading-relaxed">{active.indication}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 space-y-1">
                  <div className="font-semibold uppercase tracking-wider text-[#e9d2b5]">Po zabiegu</div>
                  <p className="text-[#c6d1d1] leading-relaxed">{active.recovery}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <Link
                  href="/rezerwacja?serviceId=srv-konsultacja-flebologiczna"
                  className="inline-flex items-center gap-2 rounded-full bg-[#e9d2b5] px-4 py-2.5 text-xs font-bold text-[#17232a] hover:bg-[#f2dfc4] transition"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Umów USG Doppler
                </Link>
                <a
                  href={active.mcmlMethodHref}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition"
                >
                  Pełny opis metody <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={active.prepHref}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e9d2b5]/35 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-[#e9d2b5] hover:bg-white/10 transition"
                >
                  <ClipboardCheck className="h-3.5 w-3.5" />
                  Przygotowanie
                </a>
                <a
                  href={active.postHref}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-[#dce3e3] hover:bg-white/10 transition"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Zalecenia po
                </a>
                {active.pdfHref && active.pdfLabel && (
                  <a
                    href={active.pdfHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/30 px-3.5 py-2.5 text-xs font-semibold text-[#dce3e3] hover:bg-black/50 transition"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {active.pdfLabel}
                  </a>
                )}
              </div>
            </div>

            {/* Valve Mechanics Visual Card matching Warm-Slate Palette */}
            <div className="lg:col-span-5 rounded-2xl border border-white/15 bg-black/25 p-6 space-y-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#e9d2b5]">
                <Activity className="h-4 w-4" />
                Mechanika żylaków — zastawka vs przepływ
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/15 bg-white/[0.04] p-3.5 text-center space-y-2">
                  <svg viewBox="0 0 100 130" className="mx-auto h-28 w-20" aria-hidden="true">
                    <rect x="28" y="8" width="44" height="114" rx="18" fill="none" stroke="#e9d2b5" strokeWidth="2.8" />
                    <path d="M30 66 Q50 48 50 64 Q50 48 70 66" fill="none" stroke="#a7f3d0" strokeWidth="2.8" strokeLinecap="round" />
                    <path d="M50 105 V22 M43 30 L50 20 L57 30" fill="none" stroke="#a7f3d0" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                  <div className="text-xs font-bold text-white">Zdrowa żyła</div>
                  <p className="text-[11px] leading-snug text-[#c6d1d1]">
                    Zastawki domykają się szczelnie — krew wraca w górę ku sercu.
                  </p>
                </div>

                <div className="rounded-xl border border-[#e9d2b5]/30 bg-white/[0.04] p-3.5 text-center space-y-2">
                  <svg viewBox="0 0 100 130" className="mx-auto h-28 w-20" aria-hidden="true">
                    <path
                      d="M28 10 C18 42, 20 88, 28 120 M72 10 C84 42, 82 88, 72 120"
                      fill="none"
                      stroke="#fb7185"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <path d="M26 62 L42 74 M74 62 L58 74" fill="none" stroke="#fda4af" strokeWidth="2.8" strokeLinecap="round" />
                    <path d="M50 32 V102 M43 92 L50 104 L57 92" fill="none" stroke="#fecdd3" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                  <div className="text-xs font-bold text-[#e9d2b5]">Niewydolna zastawka</div>
                  <p className="text-[11px] leading-snug text-[#c6d1d1]">
                    Krew cofa się w dół (refluks), poszerzając naczynie pod skórą.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#e9d2b5]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Wiedza pacjenta przed zabiegiem
                </div>
                <p className="text-xs leading-relaxed text-[#c6d1d1]">
                  Pajączki na skórze bywają zasilane przez żyłę siatkowatą głębiej. Dlatego przed zabiegiem estetycznym wykonujemy USG Doppler.
                </p>
                <button
                  type="button"
                  onClick={() => setSectionTab('wiedza')}
                  className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#e9d2b5] hover:underline cursor-pointer"
                >
                  Przejdź do zakładki Wiedza (MCML) →
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
