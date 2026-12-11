'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import LanguageTogglePill from '@/components/i18n/LanguageTogglePill';
import {
  CONCERN_DEFINITIONS,
  evaluateFlebologiaSafety,
  type AnswersMap,
  type ConcernId,
} from '@/config/clinical/flebologiaRules';
import {
  LandingSection2DoctorBujok,
  LandingSection3HowVisitLooks,
  LandingSection4ProfessionalSummary,
  LandingSection5Location,
  LandingSection6FloatingReviews,
  LandingSection7Pricing,
  LandingFooterContactBookPay,
} from '@/components/lp/LandingSharedSections';

const QUICK_CLARIFIERS: Record<
  ConcernId,
  {
    headline: string;
    description: string;
    question: string;
    options: Array<{ id: string; label: string; triggersEmergency?: '112' | 'urgent' }>;
  }
> = {
  pajaczki: {
    headline: 'Drobne naczynka i siateczki pod skórą wymagają sprawdzenia żyły zasilającej.',
    description:
      'Zanim zamkniemy pajączki laserem lub metodą CLaCS, sprawdzamy w USG Doppler, czy głębiej nie kryje się niewydolna żyła zasilająca.',
    question: 'Jak wyglądają zmiany na nogach?',
    options: [
      { id: 'pojedyncze', label: 'Pojedyncze drobne pajączki (estetyczne)' },
      { id: 'siateczka', label: 'Rozległa siateczka + uczucie ciężkości' },
      { id: 'nawrot', label: 'Naczynka wróciły po wcześniejszym zabiegu' },
      { id: 'nie_wiem', label: 'Trudno ocenić — chcę zbadać w USG' },
    ],
  },
  zylaki: {
    headline: 'Wypukłe, kręte żyły świadczą najczęściej o cofaniu się krwi (refluksie).',
    description:
      'W badaniu USG Duplex Doppler oceniamy, który pień żylny odpowiada za żylaki i czy odpowiednie będzie leczenie laserowe EVLT, skleroterapia lub kompresja.',
    question: 'Co najbardziej dokucza na co dzień?',
    options: [
      { id: 'widoczne_bez_bolu', label: 'Widoczne żylaki bez silnego bólu' },
      { id: 'ciezkosc_wieczorem', label: 'Ciężkość i rozpieranie pod koniec dnia' },
      { id: 'stwardnienie', label: 'Bolesne zgrubienie lub zaczerwienienie nad żyłą', triggersEmergency: 'urgent' },
      { id: 'nie_wiem', label: 'Chcę spokojnie skonsultować wynik USG' },
    ],
  },
  ciezkosc: {
    headline: 'Uczucie ołowianych nóg, nocne skurcze i mrowienie łydek.',
    description:
      'Dolegliwości nasilające się po wielogodzinnym staniu lub siedzeniu mogą wynikać z przeciążenia zastawek żylnych, ale także z przyczyn ortopedycznych.',
    question: 'Kiedy dolegliwości są najsilniejsze?',
    options: [
      { id: 'wieczorem', label: 'Wieczorem oraz w cieplejsze dni' },
      { id: 'praca_siedzaca', label: 'Po długim siedzeniu lub staniu w pracy' },
      { id: 'skurcze_nocne', label: 'W nocy (skurcze łydek / niepokój nóg)' },
      { id: 'nie_wiem', label: 'Różnie — potrzebuję diagnostyki USG' },
    ],
  },
  obrzeki: {
    headline: 'Opuchnięte kostki i łydki wymagają różnicowania układu żylnego.',
    description:
      'Obrzęk obu kostek wieczorem bywa przewlekły, natomiast nagły obrzęk jednej łydki wymaga pilnego wykluczenia zakrzepicy żył głębokich.',
    question: 'Jaki charakter ma obrzęk?',
    options: [
      { id: 'wieczorny_obie', label: 'Pojawia się wieczorem na obu kostkach i mija po nocy' },
      { id: 'utrwalony', label: 'Utrzymuje się od wielu tygodni + przebarwienia skóry' },
      { id: 'nagly_jednostronny', label: 'Nagły, wyraźny obrzęk JEDNEJ łydki / nogi', triggersEmergency: 'urgent' },
      { id: 'dusznosc', label: 'Obrzękowi towarzyszy duszność lub ból w klatce piersiowej', triggersEmergency: '112' },
    ],
  },
  bol: {
    headline: 'Ból łydek lub ud może mieć pochodzenie żylne, mięśniowe lub neurologiczne.',
    description:
      'Podczas konsultacji z badaniem USG Doppler sprawdzamy przepływ żylny i oddzielamy przyczyny naczyniowe od przeciążeniowych.',
    question: 'Kiedy pojawia się ból nogi?',
    options: [
      { id: 'po_staniu', label: 'Tępy ból i napięcie po długim staniu' },
      { id: 'przy_chodzeniu', label: 'Ból łydki wymuszający przystanek w marszu' },
      { id: 'nagly_bol_lydki', label: 'Nagły ból jednej łydki z obrzękiem i ociepleniem', triggersEmergency: 'urgent' },
      { id: 'nie_wiem', label: 'Chcę wyjaśnić przyczynę podczas badania' },
    ],
  },
  zakrzepica: {
    headline: 'Obawa przed zakrzepicą — najpierw sprawdzamy sygnały pilności.',
    description:
      'Po długim locie, unieruchomieniu, zabiegu lub przy nagłym jednostronnym obrzęku łydki priorytetem jest szybka diagnostyka lekarska.',
    question: 'Czy występuje obecnie którykolwiek z poniższych objawów?',
    options: [
      { id: 'tylko_profilaktyka', label: 'Brak ostrych objawów — chcę zbadać żyły profilaktycznie (np. przed lotem)' },
      { id: 'jedna_noga_puchnie', label: 'Nagły jednostronny ból, napięcie lub obrzęk łydki', triggersEmergency: 'urgent' },
      { id: 'zylaki_zapalenie', label: 'Twardy, gorący, bolesny powrózek wzdłuż żyły', triggersEmergency: 'urgent' },
      { id: 'objawy_112', label: 'Duszność, ból w klatce piersiowej, krwioplucie lub zasłabnięcie', triggersEmergency: '112' },
    ],
  },
};

export default function FlebologiaLandingClient() {
  const [staticMode, setStaticMode] = useState(false);
  const [selectedConcern, setSelectedConcern] = useState<ConcernId>('zylaki');
  const [selectedOptId, setSelectedOptId] = useState<string | null>(null);

  const activeClarifier = QUICK_CLARIFIERS[selectedConcern];
  const activeConcernMeta =
    CONCERN_DEFINITIONS.find((c) => c.id === selectedConcern) || CONCERN_DEFINITIONS[0];

  const mappedAnswers: AnswersMap = useMemo(() => {
    const picked = activeClarifier.options.find((o) => o.id === selectedOptId);
    if (!picked?.triggersEmergency) return {} as AnswersMap;
    if (picked.triggersEmergency === '112') {
      return { q_red_flags: ['dusznosc_bol_klatki'] };
    }
    return { q_red_flags: ['nagly_jednostronny_obrzek_bol'] };
  }, [activeClarifier.options, selectedOptId]);

  const safety = useMemo(
    () => evaluateFlebologiaSafety(mappedAnswers, [selectedConcern]),
    [mappedAnswers, selectedConcern]
  );

  const isEmergencyActive =
    safety.level === 'EMERGENCY_112' || safety.level === 'URGENT_SAME_DAY';

  const prefilledTopic = useMemo(() => {
    const optLabel = activeClarifier.options.find((o) => o.id === selectedOptId)?.label;
    return optLabel
      ? `Flebologia: ${activeConcernMeta.label} — ${optLabel}`
      : `Flebologia: ${activeConcernMeta.label}`;
  }, [activeClarifier.options, activeConcernMeta.label, selectedOptId]);

  return (
    <div
      data-category="zylaki-naczynka"
      data-static-motion={staticMode ? 'true' : 'false'}
      className={`min-h-screen bg-transparent text-[#19183e] ${
        staticMode ? '[&_*]:!transition-none [&_*]:!animate-none' : ''
      }`}
    >
      {/* Górny pasek nawigacji mobilnej i desktopowej (bez pikseli reklamowych zgodnie z Sekcją 9 Master Briefu) */}
      <header className="sticky top-0 z-50 border-b border-indigo-200/45 bg-white/90 backdrop-blur-xl shadow-[0_10px_30px_rgba(16,19,52,0.22)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3.5 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3.5">
            <Link
              href="/"
              className="flebo-pill-btn !min-h-[46px] !px-4 !text-xs whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Strona główna</span>
            </Link>
            <LanguageTogglePill lightSurface={true} />
              <BujokMonogramLogo variant="light" size="sm" />
          </div>

          <nav
            aria-label="Sekcje strony flebologii"
            className="hidden items-center gap-4 text-xs font-bold text-[#232145] lg:flex"
          >
            <a href="#gospodarz-jan-bujok" className="rounded-lg px-2.5 py-2 hover:bg-[#eef0ff]">
              Dr Jan Bujok
            </a>
            <a href="#jak-wyglada-wizyta" className="rounded-lg px-2.5 py-2 hover:bg-[#eef0ff]">
              Jak wygląda wizyta
            </a>
            <a href="#czym-sie-zajmujemy" className="rounded-lg px-2.5 py-2 hover:bg-[#eef0ff]">
              Czym się zajmujemy
            </a>
            <a href="#lokalizacja-dojazd" className="rounded-lg px-2.5 py-2 hover:bg-[#eef0ff]">
              Jak trafić
            </a>
            <a href="#opinie-pacjentow" className="rounded-lg px-2.5 py-2 hover:bg-[#eef0ff]">
              Opinie
            </a>
            <a href="#cennik-leczenia" className="rounded-lg px-2.5 py-2 hover:bg-[#eef0ff]">
              Ceny
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-motion-toggle="true"
              onClick={() => setStaticMode((v) => !v)}
              aria-pressed={staticMode}
              className="min-h-[44px] rounded-xl border border-[#b9c0ea] bg-[#f5f7ff] px-3.5 py-2 text-xs font-semibold text-[#19183e] cursor-pointer"
            >
              {staticMode ? '✓ Tryb statyczny' : 'Tryb statyczny'}
            </button>
            {!safety.suppressSalesCta && (
              <a
                href="#umow-konsultacje"
                className="flebo-pill-btn is-primary !min-h-[46px] !px-5 !text-xs !font-bold"
              >
                <span>Umów konsultację</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* 1. SEKCJA PIERWSZA (wzorowana na Proktologii: duże przyciski, duże litery, szybkie klikanie pod telefon!) */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flebo-glass-shell rounded-[32px] p-6 sm:p-10 space-y-8 shadow-[0_28px_70px_rgba(10,13,40,0.44)]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* Lewa kolumna: 6 dużych, czytelnych przycisków pod telefon */}
              <div className="space-y-5 lg:col-span-7">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#c7cdf2] bg-white/95 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#2d3069]">
                  <span>01 · FLEBOLOGIA · DIAGNOSTYKA USG ŻYŁ</span>
                </div>

                <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] text-[#19183e]">
                  W czym mogę dziś pomóc?
                </h1>

                <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#2c2f54]">
                  Dotknij dolegliwości poniżej — krótko i konkretnie podpowiemy, jak przebiega diagnostyka USG Doppler i jaki będzie najspokojniejszy kolejny krok.
                </p>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {CONCERN_DEFINITIONS.map((item) => {
                    const active = item.id === selectedConcern;
                    const urgentTile = item.id === 'zakrzepica';
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectedConcern(item.id);
                          setSelectedOptId(null);
                        }}
                        className={`min-h-[82px] rounded-2xl border px-5 py-4 text-left transition cursor-pointer flex items-center justify-between gap-3 ${
                          active
                            ? urgentTile
                              ? 'border-2 border-rose-700 bg-rose-50 text-rose-950 shadow-md'
                              : 'border-2 border-[#2d3069] bg-[#2d3069] text-white shadow-lg'
                            : urgentTile
                              ? 'border-rose-300 bg-rose-50/85 text-rose-950 hover:border-rose-600'
                              : 'border-white bg-white/92 text-[#19183e] hover:border-[#2d3069]'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <span className="block text-lg sm:text-xl font-bold leading-tight">
                            {item.label}
                          </span>
                          <span
                            className={`block text-xs font-medium ${
                              active && !urgentTile ? 'text-indigo-100' : 'opacity-80'
                            }`}
                          >
                            {item.questionSubtitle}
                          </span>
                        </div>
                        <ArrowRight className="h-5 w-5 shrink-0" />
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  {!safety.suppressSalesCta && (
                    <a
                      href="#umow-konsultacje"
                      className="flebo-pill-btn is-primary !min-h-[54px] !px-7 !text-base !font-bold"
                    >
                      <span>Umów badanie USG żył</span>
                      <ArrowRight className="h-5 w-5" />
                    </a>
                  )}
                  <Link
                    href="/flebologia#wywiad-flebologiczny"
                    className="flebo-pill-btn !min-h-[54px] !px-6 !text-base !font-semibold"
                  >
                    <span>Pełny konfigurator i mapa kończyn →</span>
                  </Link>
                </div>
              </div>

              {/* Prawa kolumna: Czytelna odpowiedź i 4 duże przyciski doprecyzowujące */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-white bg-white/95 p-6 sm:p-8 shadow-xl space-y-5">
                  <div className="flex items-center justify-between border-b border-[#e5e8f8] pb-3.5">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#2d3069]">
                      WYBRANY OBSZAR
                    </span>
                    <span className="rounded-full bg-[#eef0ff] px-3.5 py-1 text-xs font-bold text-[#2d3069]">
                      {activeConcernMeta.label}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold leading-snug text-[#19183e]">
                      {activeClarifier.headline}
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-[#32355c]">
                      {activeClarifier.description}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#2d3069]">
                      {activeClarifier.question}
                    </p>
                    <div className="flex flex-col gap-2.5">
                      {activeClarifier.options.map((opt) => {
                        const checked = selectedOptId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setSelectedOptId(opt.id)}
                            className={`min-h-[56px] w-full rounded-2xl border px-4 py-3 text-left text-sm sm:text-base font-bold transition cursor-pointer flex items-center justify-between gap-3 ${
                              checked
                                ? opt.triggersEmergency
                                  ? 'border-2 border-rose-700 bg-rose-50 text-rose-950'
                                  : 'border-2 border-[#2d3069] bg-[#eef0ff] text-[#19183e]'
                                : 'border-[#d5daf4] bg-[#fafbff] text-[#19183e] hover:border-[#2d3069]'
                            }`}
                          >
                            <span>{opt.label}</span>
                            {checked && <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2d3069]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Priorytet bezpieczeństwa F04 — natychmiastowy komunikat 112 / pilnej oceny */}
                  {isEmergencyActive ? (
                    <div
                      role="alert"
                      className={`rounded-2xl border-2 p-4 space-y-2.5 ${
                        safety.level === 'EMERGENCY_112'
                          ? 'border-red-700 bg-red-50 text-red-950'
                          : 'border-amber-700 bg-amber-50 text-amber-950'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-bold text-sm">
                        <ShieldAlert className="h-5 w-5 shrink-0" />
                        <span>{safety.headline}</span>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed font-medium">
                        {safety.actionInstruction}
                      </p>
                      {safety.level === 'EMERGENCY_112' && (
                        <a
                          href="tel:112"
                          className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-5 py-3 text-base font-bold text-white"
                        >
                          <Phone className="h-5 w-5" />
                          <span>Zadzwoń pod 112</span>
                        </a>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-[#cfd5f2] bg-[#f6f7ff] px-4 py-3 text-xs leading-relaxed text-[#32355c]">
                      <strong className="text-[#19183e]">Zasada bezpieczeństwa:</strong> przewodnik porządkuje wywiad przed wizytą i nie stawia diagnozy lekarskiej. Przy nagłym obrzęku jednej nogi z dusznością zawsze dzwoń pod 112.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRZYWITANIE GOSPODARZA — DR JAN BUJOK (z MCML) */}
      <LandingSection2DoctorBujok variant="flebologia" nextSectionAnchor="#jak-wyglada-wizyta" />

      {/* 3. JAK WYGLĄDA WIZYTA I BADANIE USG DOPPLER */}
      <LandingSection3HowVisitLooks variant="flebologia" />

      {/* 4. CZYM SIĘ ZAJMUJEMY (krótko, duże przyciski pod telefon: USG Doppler, EVLT, CLaCS, Skleroterapia) */}
      <LandingSection4ProfessionalSummary variant="flebologia" />

      {/* 5. JAK NAS ZNALEŹĆ (ul. Targowa 44, Warszawa) */}
      <LandingSection5Location variant="flebologia" />

      {/* 6. PRZEJRZYSTE CENY LECZENIA */}
      <LandingSection7Pricing
        variant="flebologia"
        suppressSalesCta={safety.suppressSalesCta}
      />

      {/* 7. DRYFUJĄCE OPINIE PACJENTÓW (PRZEDOSTATNIA SEKCJA) */}
      <LandingSection6FloatingReviews variant="flebologia" />

      {/* STOPKA — FORMULARZ KONTAKTOWY, ZAPIS ONLINE I ZAPŁATA ONLINE */}
      <LandingFooterContactBookPay
        variant="flebologia"
        defaultServiceId="srv-konsultacja-flebologiczna"
        defaultServiceName="Konsultacja flebologiczna"
        defaultPriceGrosze={40000}
        prefilledTopic={prefilledTopic}
        suppressSalesCta={safety.suppressSalesCta}
      />
    </div>
  );
}
