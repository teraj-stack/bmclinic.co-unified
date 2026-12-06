'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ChevronDown,
  ChevronUp,
  Droplets,
  Flame,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Zap,
  CircleDot,
  Phone,
  CheckCircle2,
  Clock,
  Lock,
} from 'lucide-react';
import SafetyClearanceShield from '@/components/shared/SafetyClearanceShield';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import CampaignConversionModule from '@/components/lp/CampaignConversionModule';

interface SymptomItem {
  id: string;
  num: string;
  label: string;
  headline: string;
  description: string;
  mcmlLink: string;
  mcmlLabel: string;
  icon: 'drop' | 'zap' | 'circle' | 'flame' | 'dot' | 'leak';
}

const SYMPTOMS: SymptomItem[] = [
  {
    id: 'krwawienie',
    num: '01',
    label: 'Krwawienie',
    headline: 'Krew po wypróżnieniu nie zawsze oznacza hemoroidy.',
    description:
      'Najpierw spokojnie ustalamy źródło objawu. Konsultacja i badanie pozwalają wykluczyć inne przyczyny oraz dobrać leczenie bez zbędnej zwłoki.',
    mcmlLink: '/mcml/leczenie/lhp',
    mcmlLabel: 'Zobacz: Leczenie laserowe hemoroidów',
    icon: 'drop',
  },
  {
    id: 'bol',
    num: '02',
    label: 'Ból',
    headline: 'Ostry ból przy wypróżnieniu wymaga delikatnej diagnozy.',
    description:
      'Dolegliwości bólowe bardzo często wynikają ze szczeliny odbytu lub stanu zapalnego. Szybka kwalifikacja pozwala wdrożyć leczenie celowane zamiast odkładania wizyty.',
    mcmlLink: '/mcml/leczenie/szczelina',
    mcmlLabel: 'Zobacz: Leczenie szczeliny odbytu',
    icon: 'zap',
  },
  {
    id: 'swiad',
    num: '03',
    label: 'Świąd',
    headline: 'Uporczywy świąd bywa sygnałem podrażnienia lub infekcji.',
    description:
      'Zamiast długiego stosowania przypadkowych maści, lekarz spokojnie ocenia okolicę odbytu i wskazuje bezpośrednią przyczynę dolegliwości.',
    mcmlLink: '/uslugi/proktologia',
    mcmlLabel: 'Zobacz konsultację proktologiczną',
    icon: 'circle',
  },
  {
    id: 'pieczenie',
    num: '04',
    label: 'Pieczenie',
    headline: 'Pieczenie często towarzyszy mikrourazom śluzówki.',
    description:
      'Krótka, bezbolesna ocena pomaga odróżnić podrażnienie od zmiany wymagającej leczenia i przywrócić codzienny komfort.',
    mcmlLink: '/mcml/leczenie/szczelina',
    mcmlLabel: 'Zobacz procedury zachowawcze',
    icon: 'flame',
  },
  {
    id: 'guzek',
    num: '05',
    label: 'Guzek lub obrzęk',
    headline: 'Wyczuwalny guzek nie musi oznaczać dużej operacji.',
    description:
      'Może dotyczyć hemoroidów, zakrzepicy brzeżnej lub zmian skórnych. Po ocenie lekarza dobieramy najłagodniejszą skuteczną metodę postępowania.',
    mcmlLink: '/mcml/leczenie/lhp',
    mcmlLabel: 'Zobacz: Małoinwazyjne metody leczenia',
    icon: 'dot',
  },
  {
    id: 'wyciek',
    num: '06',
    label: 'Wyciek',
    headline: 'Wydzielina lub wilgoć wymaga spokojnego sprawdzenia.',
    description:
      'Wykluczamy stan zapalny oraz zmiany przetokowe podczas jednej konsultacji, aby zaplanować bezpieczne i dyskretne leczenie.',
    mcmlLink: '/mcml/leczenie/przetoka',
    mcmlLabel: 'Zobacz: Diagnostyka i leczenie przetok',
    icon: 'leak',
  },
];

const METHODS = [
  {
    num: '01',
    title: 'Laserowe leczenie hemoroidów',
    description:
      'Małoinwazyjna procedura ograniczająca dopływ krwi do guzka. Mniej urazu tkanek, krótki pobyt i sprawniejszy powrót do codzienności.',
    topic: 'Pytanie o laserowe leczenie hemoroidów',
    detailHref: '/mcml/leczenie/lhp',
  },
  {
    num: '02',
    title: 'Leczenie szczeliny odbytu',
    description:
      'Postępowanie dobierane do etapu choroby: od terapii zachowawczej po precyzyjne procedury zabiegowe.',
    topic: 'Pytanie o leczenie szczeliny odbytu',
    detailHref: '/mcml/leczenie/szczelina',
  },
  {
    num: '03',
    title: 'Usuwanie zmian okołoodbytowych',
    description:
      'Kwalifikacja i precyzyjne usunięcie zmian z dbałością o funkcję, gojenie i efekt estetyczny.',
    topic: 'Pytanie o usuwanie zmian okołoodbytowych',
    detailHref: '/mcml/leczenie/klykciny',
  },
];

const VISIT_STEPS = [
  {
    num: '01',
    title: 'Rozmowa',
    description: 'Zaczynamy od objawów i pytań. Bez pośpiechu i bez oceniania.',
  },
  {
    num: '02',
    title: 'Badanie',
    description: 'Lekarz mówi, co robi. Badanie trwa zwykle tylko kilka minut.',
  },
  {
    num: '03',
    title: 'Diagnoza',
    description: 'Otrzymujesz zrozumiałe wyjaśnienie problemu i dostępnych opcji.',
  },
  {
    num: '04',
    title: 'Plan',
    description: 'Wychodisz z konkretnym planem, zaleceniami i kontaktem do opiekuna.',
  },
];

const FAQ_ITEMS = [
  {
    "question": "Czy przed pierwszą wizytą u proktologa trzeba robić lewatywę?",
    "answer": "W większości przypadków nie. Przed konsultacją wystarczy zwykła higiena ciepłą wodą i naturalne wypróżnienie, a jeśli się nie uda — nie trzeba odwoływać wizyty. Przy silnym bólu lub podejrzeniu szczeliny odbytu samodzielne wlewki są wręcz niewskazane. Specjalne przygotowanie dotyczy wyłącznie planowanej rektoskopii."
  },
  {
    "question": "Czy badanie u proktologa boli i jak wygląda w gabinecie?",
    "answer": "Badanie palcem (per rectum) oraz krótkie wziernikowanie (anoskopia) trwają kilkadziesiąt sekund i wywołują głównie lekki ucisk. Badanie odbywa się w komfortowej pozycji na boku, w jednorazowej spódniczce ochronnej i z dużą ilością żelu znieczulającego. Przy ostrym bólu lekarz ogranicza badanie do niezbędnego minimum."
  },
  {
    "question": "Jak przygotować się do konsultacji proktologicznej (dieta, depilacja, leki)?",
    "answer": "Na 1–2 dni przed wizytą unikaj ciężkostrawnych, wzdymających potraw oraz ostrych przypraw i pij dużo wody. Wystarczy zwykłe podmycie delikatnym środkiem — depilacja nie jest wymagana. Zabierz ze sobą wyniki wcześniejszych badań oraz listę przyjmowanych leków, zwłaszcza przeciwzakrzepowych."
  },
  {
    "question": "Czym różnią się hemoroidy od szczeliny odbytu?",
    "answer": "Hemoroidy dają najczęściej bezbolesne krwawienie jasnoczerwoną krwią, świąd lub wypadanie guzków, a ostry ból pojawia się dopiero przy zakrzepie brzeżnym. Szczelina odbytu to bolesne pęknięcie błony śluzowej, które wywołuje silny, piekący ból w trakcie wypróżnienia i przez kilka godzin po wyjściu z toalety. Dokładną przyczynę objawów lekarz ustala podczas krótkiego badania."
  },
  {
    "question": "Kiedy objawy proktologiczne wymagają pilnej konsultacji lekarskiej?",
    "answer": "Pilnej oceny wymaga nagły, silny ból z wyczuwalnym twardym guzkiem przy odbycie. Zgłoś się niezwłocznie także przy nawracających krwawieniach, wycieku ropnym, bolesnym obrzęku z gorączką lub gdy ból nie mija mimo leków z apteki. Szybka wizyta pozwala od razu wdrożyć leczenie dające ulgę."
  },
  {
    "question": "Czy laserowe leczenie (LHP, FiLaC, SiLaC) wymaga szpitala i kiedy wraca się do pracy?",
    "answer": "Małoinwazyjne zabiegi laserowe na hemoroidy, przetoki czy torbiel pilonidalną wykonuje się w znieczuleniu miejscowym bez pobytu w szpitalu. Pacjent wraca do domu tego samego dnia po krótkiej obserwacji. Większość osób podejmuje pracę biurową i lekkie obowiązki już po 1–2 dniach."
  }
];

function SymptomIcon({ type }: { type: SymptomItem['icon'] }) {
  switch (type) {
    case 'drop':
      return <Droplets className="h-6 w-6 shrink-0 text-[#8cf7e8]" />;
    case 'zap':
      return <Zap className="h-6 w-6 shrink-0 text-[#8cf7e8]" />;
    case 'circle':
      return <CircleDot className="h-6 w-6 shrink-0 text-[#8cf7e8]" />;
    case 'flame':
      return <Flame className="h-6 w-6 shrink-0 text-[#8cf7e8]" />;
    case 'dot':
      return <Sparkles className="h-6 w-6 shrink-0 text-[#8cf7e8]" />;
    case 'leak':
    default:
      return <Droplets className="h-6 w-6 shrink-0 text-[#8cf7e8]" />;
  }
}

export default function ProktologiaLandingClient() {
  const [selectedId, setSelectedId] = useState<string>('krwawienie');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const activeSymptom =
    SYMPTOMS.find((item) => item.id === selectedId) ?? SYMPTOMS[0];

  const handleHeroSymptomClick = (symptomId: string) => {
    setSelectedId(symptomId);
    const chosen = SYMPTOMS.find((s) => s.id === symptomId);
    if (chosen) {
      setNote(`Objaw: ${chosen.label}`);
    }
  };

  const jumpToFormWithTopic = (topic: string) => {
    setNote(topic);
    const el = document.getElementById('umow-konsultacje');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setSubmitStatus('error');
      setSubmitMessage('Podaj proszę imię oraz numer telefonu, abyśmy mogli oddzwonić.');
      return;
    }
    if (!consent) {
      setSubmitStatus('error');
      setSubmitMessage('Zaznacz zgodę na poufny kontakt telefoniczny.');
      return;
    }

    setSubmitting(true);
    setSubmitStatus('idle');
    setSubmitMessage('');

    try {
      const res = await fetch('/api/kontakt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: 'proktologia-lp@bmclinic.co',
          phone: phone.trim(),
          message: `[LP Proktologia] ${note.trim() || `Wybrany objaw: ${activeSymptom.label}`} | Telefon do kontaktu: ${phone.trim()}`,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Nie udało się wysłać zgłoszenia.');
      }

      setSubmitStatus('success');
      setSubmitMessage(
        'Dziękujemy. Twoje poufne zgłoszenie zostało zapisane — koordynator oddzwoni w godzinach pracy kliniki.'
      );
      setName('');
      setPhone('');
      setNote('');
      setConsent(false);
    } catch (err) {
      setSubmitStatus('error');
      setSubmitMessage(
        err instanceof Error
          ? err.message
          : 'Wystąpił błąd podczas wysyłania. Zadzwoń bezpośrednio pod +48 510 432 361.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative z-[2] min-h-screen bg-transparent text-[#f2f8f7] antialiased">
      {/* Pasek porównawczy Wariant 1 vs Wariant 2 (RUTA) */}
      <div className="border-b border-[#9be4de]/25 bg-[#041318] px-4 py-2.5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-xs">
          <span className="font-semibold uppercase tracking-[0.16em] text-[#98efe4]">
            Porównanie Landing Page Proktologii:
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border-2 border-[#8cf7e8] bg-[#164e59] px-4 py-2 text-xs font-bold text-white shadow-sm">
              ✓ Wariant 1 · Klasyczny („Łatwiej zacząć rozmowę”)
            </span>
            <Link
              href="/lp/proktologia-ruta"
              className="rounded-full border border-[#9be4de]/35 bg-[#0b262e] px-4 py-2 text-xs font-semibold text-[#d9f7f3] transition hover:border-[#8cf7e8] hover:text-white"
            >
              Przełącz na Wariant 2 · RUTA („Mapa elementów i pytań”) →
            </Link>
          </div>
        </div>
      </div>
      {/* Spokojny pasek nawigacji Landing Page */}
      <header className="sticky top-0 z-50 border-b border-[#9be4de]/20 bg-[#092027]/94 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="prok-glow-pill whitespace-nowrap shrink-0" style={{ minHeight: 48, padding: "10px 18px", fontSize: 14, fontWeight: 700 }}
              title="Wróć do strony głównej BM Clinic"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Strona główna</span>
            </Link>
            <BujokMonogramLogo variant="dark" size="sm" showWordmark={true} className="[&_.bm-wordmark]:hidden sm:[&_.bm-wordmark]:flex" />
          </div>

          <nav
            aria-label="Nawigacja sekcji proktologii"
            className="hidden items-center gap-6 text-xs font-medium text-[#cbece7]/85 md:flex"
          >
            <a href="#sciezka-objawowa" className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-lg px-2.5 py-2 transition hover:bg-white/5 hover:text-white">
              Objawy
            </a>
            <a href="#leczenie" className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-lg px-2.5 py-2 transition hover:bg-white/5 hover:text-white">
              Leczenie
            </a>
            <a href="#znieczulenie-wiedza" className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-lg px-2.5 py-2 transition hover:bg-white/5 hover:text-white">
              Jak wygląda wizyta
            </a>
            <a href="#pytania" className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-lg px-2.5 py-2 transition hover:bg-white/5 hover:text-white">
              Pytania
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="tel:+48510432361"
              className="hidden items-center gap-1.5 text-xs font-medium text-[#cbece7] transition hover:text-white lg:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#7fd4cd]" />
              <span>+48 510 432 361</span>
            </a>
            <a
              href="#umow-konsultacje"
              className="prok-glow-pill is-primary whitespace-nowrap shrink-0" style={{ minHeight: 48, padding: "10px 22px", fontSize: 14, fontWeight: 700 }}
            >
              <span>Umów konsultację</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* 1. HERO — Spokojna treść i wybór objawu bez animacji paralaksy */}
      <section className="relative border-b border-[#9be4de]/15 bg-[#092027] py-12 sm:py-16 lg:py-20">
        <div className="prok-grid-bg pointer-events-none absolute inset-0 opacity-65" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#98efe4]">
                <span className="h-px w-8 bg-[#7fd4cd]/55" aria-hidden />
                <span>PROKTOLOGIA / MCML</span>
              </div>

              <h1 className="font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                Łatwiej zacząć rozmowę.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#cbece7]/85 sm:text-lg">
                Wybierz objaw, który Cię dotyczy. Pomożemy go nazwać, zrozumieć
                i zaplanować spokojny następny krok.
              </p>

              {/* 6 głównych przycisków objawów — pełne wykorzystanie pola przycisku i duże odstępy dla pacjentów */}
              <div className="prok-lp-symptom-grid">
                {SYMPTOMS.map((item) => {
                  const isActive = item.id === selectedId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleHeroSymptomClick(item.id)}
                      className={`prok-lp-symptom-btn ${isActive ? 'is-active' : ''}`}
                    >
                      <div className="flex items-center gap-4 min-w-0 flex-1">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#8cf7e8]/35 bg-[#06181e]/80">
                          <SymptomIcon type={item.icon} />
                        </div>
                        <span className="prok-lp-symptom-label">{item.label}</span>
                      </div>
                      <ArrowRight className="h-6 w-6 shrink-0 text-[#8cf7e8]" />
                    </button>
                  );
                })}
              </div>

              <div className="prok-lp-cta-row">
                <a
                  href="#umow-konsultacje"
                  className="prok-glow-pill is-primary prok-lp-cta-btn"
                >
                  <span>Umów wizytę</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
                <a
                  href="#znieczulenie-wiedza"
                  className="prok-glow-pill prok-lp-cta-btn"
                >
                  <span>Jak wygląda wizyta</span>
                  <ArrowDown className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Prawa karta merytoryczna (spokojna, bez ciężkich grafik 3D ani paralaksy) */}
            <div className="lg:col-span-5">
              <div className="prok-detail-panel rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between border-b border-[#9be4de]/20 pb-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8eeae0]">
                    WYBRANY OBJAW / {activeSymptom.num}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9be4de]/35 bg-[#09292e] px-3 py-1 text-[11px] font-medium text-[#b5f8ef]">
                    <Stethoscope className="h-3.5 w-3.5" />
                    {activeSymptom.label}
                  </span>
                </div>

                <div className="space-y-3">
                  <h2 className="font-serif text-2xl font-semibold leading-snug text-white">
                    {activeSymptom.headline}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#cbece7]/85">
                    {activeSymptom.description}
                  </p>
                </div>

                <div className="rounded-xl border border-[#9be4de]/20 bg-[#05161a]/75 p-4 space-y-1.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8eeae0]">
                    ZNIECZULENIE WIEDZĄ
                  </p>
                  <p className="text-xs leading-relaxed text-[#d7f3ef]/85">
                    Rozumiesz każdy etap diagnostyki i leczenia jeszcze zanim przekroczysz próg gabinetu.
                  </p>
                </div>

                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <a
                    href="#sciezka-objawowa"
                    className="prok-glow-pill prok-lp-cta-btn"
                  >
                    <span>Pełna ścieżka objawowa</span>
                    <ArrowDown className="h-4 w-4" />
                  </a>
                  <Link
                    href={activeSymptom.mcmlLink}
                    className="inline-flex min-h-[48px] items-center rounded-xl px-3 py-2 text-sm font-semibold text-[#98efe4] underline underline-offset-4 hover:text-white"
                  >
                    {activeSymptom.mcmlLabel}
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Dolny pasek zapewnień */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#9be4de]/15 pt-6 text-xs uppercase tracking-[0.18em] text-[#b4ded8]/80 sm:grid-cols-3">
            <div className="flex items-center gap-2.5">
              <Lock className="h-4 w-4 text-[#7fd4cd]" />
              <span>Pełna dyskrecja</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-[#7fd4cd]" />
              <span>Krótkie terminy</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-[#7fd4cd]" />
              <span>Doświadczeni specjaliści</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ŚCIEŻKA OBJAWOWA — Od objawu do jasnej decyzji */}
      <section
        id="sciezka-objawowa"
        className="bg-[#eae7e1] py-16 text-[#132220] sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6d6558]">
                <span className="h-px w-8 bg-[#8b7e6d]" aria-hidden />
                <span>ŚCIEŻKA OBJAWOWA</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#111e1d] sm:text-4xl lg:text-5xl">
                Od objawu do jasnej decyzji.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4f5856]">
              Nie musisz znać diagnozy. Wybierz to, co najlepiej opisuje Twój
              problem — pokażemy Ci bezpieczny następny krok.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#d4cfc4] bg-white shadow-[0_18px_48px_rgba(16,32,30,0.08)] grid grid-cols-1 lg:grid-cols-12">
            {/* Lista 01-06 — wyraźne odstępy pionowe między przyciskami dla seniorów */}
            <div className="prok-lp-stack-list border-b border-[#e6e1d7] lg:col-span-5 lg:border-b-0 lg:border-r">
              {SYMPTOMS.map((item) => {
                const isSelected = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleHeroSymptomClick(item.id)}
                    className={`flex min-h-[68px] w-full items-center justify-between gap-4 rounded-2xl border px-6 py-4 text-left shadow-sm transition cursor-pointer ${
                      isSelected
                        ? 'border-[#0b2523] bg-[#0b2523] text-white shadow-md'
                        : 'border-[#d4cfc4] bg-white text-[#132220] hover:border-[#8b7e6d] hover:bg-[#faf9f6]'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0 flex-1">
                      <span
                        className={`text-sm font-mono font-bold ${
                          isSelected ? 'text-[#8cf7e8]' : 'text-[#6d6558]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="text-xl font-bold leading-snug sm:text-2xl">{item.label}</span>
                    </div>
                    <ArrowRight
                      className={`h-5 w-5 shrink-0 ${
                        isSelected ? 'text-[#8cf7e8]' : 'text-[#6d6558]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Szczegóły wybranego objawu */}
            <div className="flex flex-col justify-between gap-8 p-6 sm:p-10 lg:col-span-7">
              <div className="space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7c7161]">
                  WYBRANY OBJAW / {activeSymptom.num}
                </p>
                <h3 className="font-serif text-2xl font-semibold leading-snug text-[#111e1d] sm:text-3xl">
                  {activeSymptom.headline}
                </h3>
                <p className="text-base leading-relaxed text-[#4f5856]">
                  {activeSymptom.description}
                </p>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4 border-t border-[#e6e1d7] pt-6 text-xs text-[#263836] sm:grid-cols-3">
                  <div>
                    <span className="mr-1.5 font-mono text-[#877c6c]">01</span>
                    <span className="font-medium">Wywiad bez skrępowania</span>
                  </div>
                  <div>
                    <span className="mr-1.5 font-mono text-[#877c6c]">02</span>
                    <span className="font-medium">Delikatne badanie</span>
                  </div>
                  <div>
                    <span className="mr-1.5 font-mono text-[#877c6c]">03</span>
                    <span className="font-medium">Jasny plan leczenia</span>
                  </div>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                  <button
                    type="button"
                    onClick={() => jumpToFormWithTopic(`Objaw: ${activeSymptom.label}`)}
                    className="prok-glow-pill is-primary prok-lp-cta-btn"
                  >
                    <span>Porozmawiaj z koordynatorem o tym objawie</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <Link
                    href={activeSymptom.mcmlLink}
                    className="inline-flex min-h-[54px] items-center justify-center rounded-full border-2 border-[#b8b0a1] bg-white px-6 py-3.5 text-sm font-bold text-[#172826] transition hover:border-[#0b2523] hover:bg-[#f4f2ed] sm:text-base"
                  >
                    {activeSymptom.mcmlLabel}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LASER ZAMIAST DUŻEJ OPERACJI — Leczymy przyczynę */}
      <section id="leczenie" className="bg-[#f6f4ef] py-16 text-[#132220] sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6d6558]">
                <span className="h-px w-8 bg-[#8b7e6d]" aria-hidden />
                <span>LASER ZAMIAST DUŻEJ OPERACJI</span>
              </div>

              <h2 className="font-serif text-3xl font-semibold leading-tight text-[#111e1d] sm:text-4xl lg:text-5xl">
                Leczymy przyczynę. Chronimy Twój komfort.
              </h2>

              <p className="text-sm leading-relaxed text-[#4f5856] sm:text-base">
                Technologia jest narzędziem, nie obietnicą. Dobieramy ją dopiero
                po diagnozie — tylko wtedy, gdy daje realną korzyść.
              </p>

              <div className="pt-2">
                <Link
                  href="/uslugi/proktologia"
                  className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full border-2 border-[#0b2523] px-6 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-[#0b2523] transition hover:bg-[#0b2523] hover:text-white"
                >
                  <span>Pełna oferta proktologii</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="divide-y divide-[#dcd7cc] lg:col-span-7">
              {METHODS.map((method) => (
                <article
                  key={method.num}
                  className="flex flex-col gap-4 py-8 first:pt-0 sm:flex-row sm:items-start sm:gap-8"
                >
                  <span className="text-xs font-mono text-[#877c6c] pt-1.5">
                    {method.num}
                  </span>
                  <div className="flex-1 space-y-3">
                    <h3 className="font-serif text-2xl font-semibold text-[#111e1d]">
                      {method.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4f5856]">
                      {method.description}
                    </p>
                    <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                      <button
                        type="button"
                        onClick={() => jumpToFormWithTopic(method.topic)}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0b2523] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#133b38] cursor-pointer"
                      >
                        <span>Zapytaj lekarza</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <Link
                        href={method.detailHref}
                        className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#bfb8a9] bg-white px-5 py-3 text-sm font-semibold text-[#172826] transition hover:border-[#0b2523]"
                      >
                        Szczegóły zabiegu (MCML)
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. ZNIECZULENIE WIEDZĄ — Jak wygląda wizyta */}
      <section
        id="znieczulenie-wiedza"
        className="border-y border-[#9be4de]/15 bg-[#071a19] py-16 text-[#f2f8f7] sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#98efe4]">
                <span className="h-px w-8 bg-[#7fd4cd]/55" aria-hidden />
                <span>ZNIECZULENIE WIEDZĄ</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                Wiesz, co wydarzy się dalej.
              </h2>
              <p className="text-sm leading-relaxed text-[#cbece7]/80">
                Brak niespodzianek skutecznie obniża stres przed pierwszą konsultacją.
                Każdy etap wizyty przebiega w Twoim tempie.
              </p>
            </div>

            <div className="grid grid-cols-1 border-t border-l border-[#5ef2df]/18 sm:grid-cols-2 lg:col-span-7">
              {VISIT_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="border-r border-b border-[#5ef2df]/18 p-6 sm:p-8 space-y-2.5 bg-[#09201f]/65"
                >
                  <p className="text-xs font-mono text-[#98efe4]/80">{step.num}</p>
                  <h3 className="font-serif text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#cbece7]/80">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <SafetyClearanceShield specialty="proktologia" compact />
        </div>
      </section>

      {/* 5. BEZ NIEDOMÓWIEŃ — FAQ */}
      <section id="pytania" className="bg-[#eae7e1] py-16 text-[#132220] sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6d6558]">
                <span className="h-px w-8 bg-[#8b7e6d]" aria-hidden />
                <span>BEZ NIEDOMÓWIEŃ</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-[#111e1d] sm:text-4xl lg:text-5xl">
                Pytania, które warto zadać.
              </h2>
              <p className="text-sm leading-relaxed text-[#4f5856]">
                Jeśli nie znajdziesz odpowiedzi, zadzwoń. Koordynator odpowie
                dyskretnie i rzeczowo.
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-7">
              {FAQ_ITEMS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={faq.question}
                    className="rounded-2xl border border-[#cfc9bc] bg-[#f7f5f0] px-5 py-4 sm:px-6"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-serif text-lg font-semibold text-[#111e1d] sm:text-xl">
                        {faq.question}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5 shrink-0 text-[#172826]" />
                      ) : (
                        <ChevronDown className="h-5 w-5 shrink-0 text-[#172826]" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="mt-3 border-t border-[#e0dbd0] pt-3 pr-4 text-base leading-relaxed text-[#3d4745]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. UMÓW KONSULTACJĘ — Spokojny, poufny formularz */}
      <section
        id="umow-konsultacje"
        className="bg-[#092027] py-16 text-[#f2f8f7] sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="flex flex-col justify-between space-y-8 lg:col-span-5">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#98efe4]">
                  <span className="h-px w-8 bg-[#7fd4cd]/55" aria-hidden />
                  <span>UMÓW KONSULTACJĘ</span>
                </div>
                <h2 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Pierwszy krok może być spokojny.
                </h2>
                <p className="text-sm leading-relaxed text-[#cbece7]/80">
                  Zostaw kontakt. Koordynator oddzwoni w godzinach pracy i pomoże
                  wybrać termin. Rozmowa jest poufna.
                </p>
              </div>

              <div className="space-y-4 border-t border-[#9be4de]/20 pt-6">
                <p className="text-xs uppercase tracking-[0.14em] text-[#8eeae0]/80">
                  Wolisz zadzwonić?
                </p>
                <a
                  href="tel:+48510432361"
                  className="block font-serif text-2xl font-semibold text-white transition hover:text-[#98efe4] sm:text-3xl"
                >
                  +48 510 432 361
                </a>
                <p className="text-xs text-[#9ac8c1]">Pon.–Pt. 8:00–20:00</p>

                <div className="pt-2">
                  <Link
                    href="/rezerwacja?serviceId=srv-konsultacja-proktologiczna"
                    className="prok-glow-pill prok-lp-cta-btn"
                  >
                    <span>Lub wybierz termin samodzielnie online</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="prok-detail-panel rounded-2xl p-6 sm:p-10 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#5ef2df]/18 pb-4">
                  <h3 className="font-serif text-xl font-semibold text-white">
                    Dane kontaktowe
                  </h3>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8eeae0]">
                    POUFNY FORMULARZ
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <label className="block space-y-2">
                      <span className="text-xs font-medium text-[#9ac8c1]">
                        Imię
                      </span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jak mamy się zwracać?"
                        className="w-full border-b border-[#5ef2df]/30 bg-transparent py-2.5 text-sm text-white placeholder:text-[#7da39e] focus:border-[#5ef2df] focus:outline-none"
                      />
                    </label>

                    <label className="block space-y-2">
                      <span className="text-xs font-medium text-[#9ac8c1]">
                        Numer telefonu
                      </span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+48 000 000 000"
                        className="w-full border-b border-[#5ef2df]/30 bg-transparent py-2.5 text-sm text-white placeholder:text-[#7da39e] focus:border-[#5ef2df] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block space-y-2">
                    <span className="text-xs font-medium text-[#9ac8c1]">
                      Co Cię niepokoi? (opcjonalnie)
                    </span>
                    <input
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Możesz opisać objaw jednym zdaniem"
                      className="w-full border-b border-[#5ef2df]/30 bg-transparent py-2.5 text-sm text-white placeholder:text-[#7da39e] focus:border-[#5ef2df] focus:outline-none"
                    />
                  </label>

                  <label className="flex items-start gap-3 text-xs leading-relaxed text-[#b4ded8]">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-[#5ef2df]/50 bg-[#051418] text-[#7fd4cd] focus:ring-[#5ef2df]"
                    />
                    <span>
                      Zgadzam się na kontakt telefoniczny w celu umówienia konsultacji.
                      Dane są przetwarzane zgodnie z{' '}
                      <Link
                        href="/polityka"
                        className="text-[#8cf7e8] underline underline-offset-2 hover:text-white"
                      >
                        polityką prywatności
                      </Link>
                      .
                    </span>
                  </label>

                  {submitStatus !== 'idle' && (
                    <div
                      role="status"
                      className={`rounded-xl border p-4 text-xs leading-relaxed flex items-start gap-2.5 ${
                        submitStatus === 'success'
                          ? 'border-[#5ef2df]/50 bg-[#0b2f2d] text-[#d7faf4]'
                          : 'border-rose-400/50 bg-rose-950/60 text-rose-100'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#7fd4cd]" />
                      <span>{submitMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="prok-glow-pill is-primary prok-lp-cta-btn w-full disabled:opacity-60"
                  >
                    <span>
                      {submitting ? 'Wysyłanie zgłoszenia...' : 'Poproś o kontakt'}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <CampaignConversionModule
          specialty="proktologia"
          serviceId="srv-konsultacja-proktologiczna"
          serviceName="Konsultacja proktologiczna"
          pricePln={350}
          variant="dark"
        />
      </div>

      {/* Pojedyncza stopka Landing Page */}
      <footer className="border-t border-[#9be4de]/15 bg-[#041114] py-6 text-[11px] uppercase tracking-[0.16em] text-[#83ada7]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <p>© 2026 BM CLINIC · MAZOWIECKIE CENTRUM MEDYCYNY LASEROWEJ</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/uslugi/proktologia" className="hover:text-white">
              Strefa Proktologii
            </Link>
            <Link href="/polityka" className="hover:text-white">
              Polityka prywatności
            </Link>
            <Link href="/kontakt" className="hover:text-white">
              Kontakt
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
