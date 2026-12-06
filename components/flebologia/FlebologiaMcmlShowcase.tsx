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
  HeartPulse,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import SafetyClearanceShield from '@/components/shared/SafetyClearanceShield';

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
    tagline: 'Zamknięcie chorej żyły laserem od wewnątrz — bez cięcia i bez narkozy ogólnej.',
    highlights: [
      'Precyzyjne mapowanie żył w USG Doppler bezpośrednio przed zabiegiem',
      'Znieczulenie miejscowe zamiast pobytu w szpitalu i narkozy',
      'Natychmiastowy powrót do chodzenia tego samego dnia',
    ],
    indication:
      'Niewydolność pnia żyły odpiszczelowej lub odstrzałkowej oraz objawowe żylaki kończyn dolnych (skala CEAP).',
    recovery:
      'Spacer od razu po zabiegu, pończocha uciskowa według zaleceń i szybki powrót do lekkiej aktywności.',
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
      'Skuteczne na pajączki naczyniowe oraz drobne żyłki na nogach',
      'Kriochłodzenie minimalizujące odczucia bez znieczulenia ogólnego',
      'Brak konieczności noszenia pończochy uciskowej po zabiegu CLaCS',
    ],
    indication:
      'Estetyczne pajączki i drobne naczynka na nogach po wykluczeniu refluksu pniowego w USG.',
    recovery:
      'Ochrona przeciwsłoneczna skóry, unikanie gorących kąpieli w pierwszych dniach i codzienne spacery.',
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
    recovery: 'Spacer od razu po wyjściu z gabinetu, dobrana pończocha uciskowa i unikanie gorąca.',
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
      'Indywidualny plan dbania o krążenie i zapobiegania nawrotom',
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
    tag: 'Najczęstsze pytania (FAQ)',
    title: 'Flebolog odpowiada — FAQ & Płatności',
    desc: 'Odpowiedzi o USG Doppler, przygotowanie nóg przed wizytą, pończochy po EVLT/CLaCS i rezerwację online.',
    href: '/faq?dziedzina=flebologia',
  },
];

export default function FlebologiaMcmlShowcase() {
  const [sectionTab, setSectionTab] = useState<'metody' | 'wiedza'>('metody');
  const [activeId, setActiveId] = useState<string>('evlt');
  const active = FLEBO_METHODS.find((m) => m.id === activeId) ?? FLEBO_METHODS[0];

  return (
    <section
      id="metody-flebologii"
      className="flebo-glass-shell overflow-hidden rounded-[30px] p-6 sm:p-9 text-[#1b1d42] space-y-7"
    >
      {/* Top Bar + Rounded Pill Tabs matching Pearl-Lavender Mockups */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-indigo-950/10 pb-5">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-[12px] bg-white/75 border border-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2d3069] shadow-sm">
            <HeartPulse className="h-3.5 w-3.5 text-[#2d3069]" />
            Flebologia · Zdrowe i Lekkie Nogi
          </div>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-normal text-[#1b1d42]">
            Metody leczenia żylaków i wiedza pacjenta
          </h2>
        </div>

        <div className="flex flex-wrap gap-3.5" role="tablist">
          <button
            type="button"
            onClick={() => setSectionTab('metody')}
            className={`flebo-pill-btn ${sectionTab === 'metody' ? 'is-primary' : ''}`}
          >
            Flebologia — Zabiegi (EVLT, CLaCS)
          </button>
          <button
            type="button"
            onClick={() => setSectionTab('wiedza')}
            className={`flebo-pill-btn ${sectionTab === 'wiedza' ? 'is-primary' : ''}`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Wiedza &amp; Przygotowanie (MCML)
          </button>
        </div>
      </div>

      {/* Shield of Good Result (Tarcza Bezpieczeństwa po konsultacji) */}
      <SafetyClearanceShield specialty="flebologia" compact />

      {sectionTab === 'wiedza' ? (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {FLEBO_WIEDZA_ITEMS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="flebo-glass-card group rounded-3xl p-5 flex flex-col justify-between gap-3 transition hover:-translate-y-0.5"
              >
                <div className="space-y-1.5">
                  <span className="inline-block rounded-[12px] bg-indigo-950/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#2d3069]">
                    {item.tag}
                  </span>
                  <h3 className="text-base font-semibold text-[#1b1d42] group-hover:text-[#2d3069] transition">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#52577a]">{item.desc}</p>
                </div>
                <span className="flebo-pill-btn is-primary w-fit !py-2 !px-4 !text-[11px]">
                  Otwórz materiał <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>

          <div className="flebo-glass-card flex flex-wrap items-center justify-between gap-3 rounded-3xl p-5">
            <div className="text-sm text-[#32365e]">
              Chcesz zobaczyć pełną Bazę Wiedzy z artykułami, quizami i wszystkimi plikami PDF do pobrania?
            </div>
            <Link href="/strefa-pacjenta" className="flebo-pill-btn is-primary">
              Przejdź do Strefy Pacjenta (Wiedza) →
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Pill Method Selector */}
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {FLEBO_METHODS.map((m) => {
              const isSelected = m.id === activeId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveId(m.id)}
                  className={`rounded-[22px] p-4 text-left transition cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-b from-[#2d3069] to-[#1c1e4a] text-white shadow-[0_14px_30px_rgba(28,30,74,0.28)] border border-white/25'
                      : 'flebo-glass-card text-[#1b1d42] hover:bg-white/85'
                  }`}
                >
                  <div
                    className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                      isSelected ? 'text-indigo-200' : 'text-[#2d3069]'
                    }`}
                  >
                    {m.id.toUpperCase()}
                  </div>
                  <div className="mt-1 text-sm font-semibold leading-snug">
                    {m.name.split(' — ')[0]}
                  </div>
                  <div
                    className={`mt-1 text-[11px] line-clamp-1 ${
                      isSelected ? 'text-indigo-100/80' : 'text-[#52577a]'
                    }`}
                  >
                    {m.badge}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid gap-6 lg:grid-cols-12 items-start">
            {/* Active Method Details */}
            <div className="lg:col-span-7 flebo-glass-card rounded-[26px] p-6 space-y-5">
              <div className="space-y-2">
                <span className="inline-block rounded-[12px] bg-indigo-950/10 px-3 py-1 text-[11px] font-bold text-[#2d3069]">
                  {active.badge}
                </span>
                <h3 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#1b1d42]">
                  {active.name}
                </h3>
                <p className="text-sm text-[#43486b]">{active.tagline}</p>
              </div>

              <ul className="space-y-2.5 text-sm text-[#1b1d42]">
                {active.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2d3069]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="grid gap-3 sm:grid-cols-2 border-t border-indigo-950/10 pt-4 text-xs">
                <div className="rounded-2xl bg-white/75 border border-white p-3.5 space-y-1">
                  <div className="font-bold uppercase tracking-wider text-[#2d3069]">
                    Kiedy stosujemy?
                  </div>
                  <p className="text-[#52577a] leading-relaxed">{active.indication}</p>
                </div>
                <div className="rounded-2xl bg-white/75 border border-white p-3.5 space-y-1">
                  <div className="font-bold uppercase tracking-wider text-[#2d3069]">
                    Po zabiegu
                  </div>
                  <p className="text-[#52577a] leading-relaxed">{active.recovery}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  href="/rezerwacja?serviceId=srv-konsultacja-flebologiczna"
                  className="flebo-pill-btn is-primary"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Umów USG Doppler
                </Link>
                <a href={active.mcmlMethodHref} className="flebo-pill-btn">
                  Pełny opis metody <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a href={active.prepHref} className="flebo-pill-btn">
                  <ClipboardCheck className="h-3.5 w-3.5 text-[#2d3069]" />
                  Przygotowanie
                </a>
                <a href={active.postHref} className="flebo-pill-btn">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#2d3069]" />
                  Zalecenia po
                </a>
                {active.pdfHref && active.pdfLabel && (
                  <a
                    href={active.pdfHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flebo-pill-btn"
                  >
                    <Download className="h-3.5 w-3.5 text-[#2d3069]" />
                    {active.pdfLabel}
                  </a>
                )}
              </div>
            </div>

            {/* Valve Mechanics Visual Card in Pearl-Lavender Glass */}
            <div className="lg:col-span-5 flebo-glass-card rounded-[26px] p-6 space-y-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#2d3069]">
                <Activity className="h-4 w-4 text-[#2d3069]" />
                Mechanika żylaków — zastawka vs przepływ
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white bg-white/75 p-3.5 text-center space-y-2 shadow-sm">
                  <svg viewBox="0 0 100 130" className="mx-auto h-28 w-20" aria-hidden="true">
                    <rect
                      x="28"
                      y="8"
                      width="44"
                      height="114"
                      rx="18"
                      fill="rgba(224,231,255,0.45)"
                      stroke="#4f46e5"
                      strokeWidth="2.8"
                    />
                    <path
                      d="M30 66 Q50 48 50 64 Q50 48 70 66"
                      fill="none"
                      stroke="#4f46e5"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <path
                      d="M50 105 V22 M43 30 L50 20 L57 30"
                      fill="none"
                      stroke="#4f46e5"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="text-xs font-bold text-[#1b1d42]">Zdrowa żyła</div>
                  <p className="text-[11px] leading-snug text-[#52577a]">
                    Zastawki domykają się szczelnie — krew wraca w górę ku sercu.
                  </p>
                </div>

                <div className="rounded-2xl border border-rose-200 bg-rose-50/75 p-3.5 text-center space-y-2 shadow-sm">
                  <svg viewBox="0 0 100 130" className="mx-auto h-28 w-20" aria-hidden="true">
                    <path
                      d="M28 10 C18 42, 20 88, 28 120 M72 10 C84 42, 82 88, 72 120"
                      fill="none"
                      stroke="#e11d48"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <path
                      d="M26 62 L42 74 M74 62 L58 74"
                      fill="none"
                      stroke="#f43f5e"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <path
                      d="M50 32 V102 M43 92 L50 104 L57 92"
                      fill="none"
                      stroke="#e11d48"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="text-xs font-bold text-rose-900">Niewydolna zastawka</div>
                  <p className="text-[11px] leading-snug text-rose-800/80">
                    Krew cofa się w dół (refluks), poszerzając naczynie pod skórą.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-white bg-white/75 p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#2d3069]">
                  <Sparkles className="h-3.5 w-3.5 text-[#2d3069]" />
                  Wiedza pacjenta przed zabiegiem
                </div>
                <p className="text-xs leading-relaxed text-[#52577a]">
                  Pajączki na skórze bywają zasilane przez żyłę siatkowatą głębiej. Dlatego przed
                  zabiegiem estetycznym wykonujemy USG Doppler.
                </p>
                <button
                  type="button"
                  onClick={() => setSectionTab('wiedza')}
                  className="flebo-pill-btn !py-1.5 !px-3.5 !text-[11px]"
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
