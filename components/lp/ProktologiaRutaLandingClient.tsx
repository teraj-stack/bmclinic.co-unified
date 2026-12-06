'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleDot,
  Clock,
  Droplets,
  Flame,
  Lock,
  Phone,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Zap,
} from 'lucide-react';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import SafetyClearanceShield from '@/components/shared/SafetyClearanceShield';
import CampaignConversionModule from '@/components/lp/CampaignConversionModule';

type DeptKey = 'proktologia' | 'flebologia' | 'chirurgia-ogolna' | 'medycyna-estetyczna';

interface RutaNode {
  label: string;
  question: string;
  options: string[];
  icon?: 'drop' | 'zap' | 'circle' | 'flame' | 'dot' | 'leak';
}

interface RutaDepartment {
  label: string;
  warn: string;
  serviceHref: string;
  bookingServiceId: string;
  bookingServiceName: string;
  pricePln: number;
  campaignKey: 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka';
  items: RutaNode[];
}

const RUTA_SOURCE: Record<DeptKey, RutaDepartment> = {
  proktologia: {
    label: 'Proktologia',
    warn: 'Obfite krwawienie, omdlenie, czarny smolisty stolec, gorączka z bolesnym obrzękiem lub nagły bardzo silny ból wymagają pilnej oceny.',
    serviceHref: '/uslugi/proktologia',
    bookingServiceId: 'srv-konsultacja-proktologiczna',
    bookingServiceName: 'Konsultacja proktologiczna',
    pricePln: 350,
    campaignKey: 'proktologia',
    items: [
      {
        label: 'Krwawienie',
        question: 'Jak wygląda krwawienie?',
        options: [
          'Jasna krew na papierze',
          'Krew zmieszana ze stolcem',
          'Ciemny lub smolisty stolec',
          'Obfite krwawienie',
        ],
        icon: 'drop',
      },
      {
        label: 'Ból',
        question: 'Kiedy pojawia się ból?',
        options: [
          'Podczas wypróżniania',
          'Po wypróżnieniu',
          'Stale',
          'Nagły silny ból',
        ],
        icon: 'zap',
      },
      {
        label: 'Świąd',
        question: 'Kiedy pojawia się świąd?',
        options: [
          'W nocy',
          'Po wypróżnieniu',
          'Po kosmetykach',
          'Przez cały dzień',
        ],
        icon: 'circle',
      },
      {
        label: 'Pieczenie',
        question: 'Co nasila pieczenie?',
        options: [
          'Wypróżnianie',
          'Mycie i pielęgnacja',
          'Siedzenie',
          'Nie wiem',
        ],
        icon: 'flame',
      },
      {
        label: 'Guzek',
        question: 'Jak zachowuje się guzek?',
        options: [
          'Pojawił się nagle',
          'Boli',
          'Powiększa się',
          'Towarzyszy mu gorączka',
        ],
        icon: 'dot',
      },
      {
        label: 'Wyciek',
        question: 'Jaka wydzielina występuje?',
        options: ['Śluzowa', 'Ropna', 'Krwista', 'Nie wiem'],
        icon: 'leak',
      },
    ],
  },
  flebologia: {
    label: 'Flebologia',
    warn: 'Nagły jednostronny obrzęk nogi i ból łydki wymagają pilnej oceny. W przypadku duszności lub bólu w klatce piersiowej należy wezwać pomoc.',
    serviceHref: '/uslugi/zylaki-naczynka',
    bookingServiceId: 'srv-konsultacja-flebologiczna-usg',
    bookingServiceName: 'Konsultacja flebologiczna z USG Doppler',
    pricePln: 350,
    campaignKey: 'flebologia',
    items: [
      {
        label: 'Obrzęk nóg',
        question: 'Kiedy obrzęk występuje?',
        options: ['Rano', 'Wieczorem', 'Nagły i jednostronny', 'Obustronny cały dzień'],
      },
      {
        label: 'Ciężkość nóg',
        question: 'Co nasila ciężkość nóg?',
        options: ['Długie stanie', 'Koniec dnia', 'Wysiłek', 'Bez zależności'],
      },
      {
        label: 'Żylaki',
        question: 'Co zauważasz?',
        options: ['Wystające żyły', 'Tkliwość', 'Zmiany skóry', 'Problem estetyczny'],
      },
      {
        label: 'Pajączki',
        question: 'Co towarzyszy naczynkom?',
        options: ['Tylko ich wygląd', 'Ciężkość', 'Obrzęk', 'Ból'],
      },
      {
        label: 'Mrowienie nóg',
        question: 'Kiedy występuje mrowienie?',
        options: ['W siedzeniu', 'Po wysiłku', 'W nocy', 'Stale'],
      },
      {
        label: 'Wygląd nóg',
        question: 'Co jest najważniejsze?',
        options: ['Widoczne naczynka', 'Grube łydki', 'Asymetria', 'Inne'],
      },
    ],
  },
  'chirurgia-ogolna': {
    label: 'Chirurgia',
    warn: 'Szybko narastający stan zapalny, gorączka, intensywne krwawienie lub silny ból wymagają pilnej konsultacji.',
    serviceHref: '/uslugi/chirurgia-ogolna',
    bookingServiceId: 'srv-konsultacja-chirurgiczna',
    bookingServiceName: 'Konsultacja chirurgiczna',
    pricePln: 300,
    campaignKey: 'chirurgia',
    items: [
      {
        label: 'Wrastający paznokieć',
        question: 'Co występuje?',
        options: ['Ból', 'Zaczerwienienie', 'Wydzielina', 'Nawracający problem'],
      },
      {
        label: 'Rana',
        question: 'Jak długo rana się nie goi?',
        options: ['Kilka dni', 'Kilka tygodni', 'Ponad miesiąc', 'Stan się pogarsza'],
      },
      {
        label: 'Zmiana skórna',
        question: 'Co się zmienia?',
        options: ['Rozmiar', 'Kolor lub kształt', 'Krwawienie', 'Przeszkadza mechanicznie'],
      },
      {
        label: 'Guzek pod skórą',
        question: 'Jak zachowuje się guzek?',
        options: ['Rośnie', 'Boli', 'Jest od dawna', 'Pojawił się nagle'],
      },
      {
        label: 'Blizna',
        question: 'Co przeszkadza?',
        options: ['Ściąganie', 'Świąd', 'Wygląd', 'Ból'],
      },
      {
        label: 'Miejscowy ból',
        question: 'Co towarzyszy bólowi?',
        options: ['Obrzęk', 'Zaczerwienienie', 'Gorączka', 'Nic dodatkowego'],
      },
    ],
  },
  'medycyna-estetyczna': {
    label: 'Medycyna estetyczna',
    warn: 'Gwałtowny obrzęk, narastający ból, zaburzenia widzenia, objawy infekcji lub nagłe zmiany koloru skóry po zabiegu wymagają pilnej oceny.',
    serviceHref: '/medycyna-estetyczna',
    bookingServiceId: 'srv-konsultacja-estetyczna',
    bookingServiceName: 'Konsultacja medycyny estetycznej',
    pricePln: 300,
    campaignKey: 'estetyka',
    items: [
      {
        label: 'Przebarwienia',
        question: 'Kiedy powstały?',
        options: ['Po słońcu', 'Po stanie zapalnym', 'Od dawna', 'Niedawno'],
      },
      {
        label: 'Naczynka',
        question: 'Co widzisz?',
        options: ['Stały rumień', 'Pojedyncze naczynka', 'Napadowe zaczerwienienie', 'Zmiany mieszane'],
      },
      {
        label: 'Blizny',
        question: 'Jaki problem dominuje?',
        options: ['Zagłębienia', 'Wypukłość', 'Kolor', 'Napięcie skóry'],
      },
      {
        label: 'Struktura skóry',
        question: 'Co przeszkadza?',
        options: ['Nierówności', 'Pory', 'Suchość', 'Wiotkość'],
      },
      {
        label: 'Zmarszczki',
        question: 'Gdzie są?',
        options: ['Czoło', 'Okolica oczu', 'Okolica ust', 'Wiele obszarów'],
      },
      {
        label: 'Regeneracja',
        question: 'Jaki jest cel?',
        options: ['Nawilżenie', 'Jakość skóry', 'Po zabiegu', 'Konsultacja'],
      },
    ],
  },
};

function NodeIcon({ type }: { type?: RutaNode['icon'] }) {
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
      return <Droplets className="h-6 w-6 shrink-0 text-[#8cf7e8]" />;
    default:
      return <Stethoscope className="h-6 w-6 shrink-0 text-[#8cf7e8]" />;
  }
}

export default function ProktologiaRutaLandingClient() {
  const [department, setDepartment] = useState<DeptKey>('proktologia');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [answerIndex, setAnswerIndex] = useState<number | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('Proktologia · Krwawienie');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const dept = RUTA_SOURCE[department];
  const activeNode = activeIndex >= 0 ? dept.items[activeIndex] : null;
  const selectedOption =
    activeNode && answerIndex !== null ? activeNode.options[answerIndex] : null;

  const handleDeptChange = (nextDept: DeptKey) => {
    setDepartment(nextDept);
    setActiveIndex(0);
    setAnswerIndex(null);
    const first = RUTA_SOURCE[nextDept].items[0];
    setNote(`${RUTA_SOURCE[nextDept].label} · ${first.label}`);
  };

  const handleChooseNode = (idx: number) => {
    setActiveIndex(idx);
    setAnswerIndex(null);
    const item = dept.items[idx];
    setNote(`${dept.label} · ${item.label}`);
  };

  const handleSelectAnswer = (optIdx: number) => {
    setAnswerIndex(optIdx);
    if (activeNode) {
      setNote(`${dept.label} · ${activeNode.label} — ${activeNode.options[optIdx]}`);
    }
  };

  const scrollToForm = () => {
    const el = document.getElementById('umow-konsultacje');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
          email: 'ruta-lp@bmclinic.co',
          phone: phone.trim(),
          message: `[LP Wariant B · RUTA] ${note.trim()} | Telefon: ${phone.trim()}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Nie udało się wysłać zgłoszenia.');
      setSubmitStatus('success');
      setSubmitMessage(
        'Dziękujemy. Twoje poufne zgłoszenie z mapy RUTA zostało zapisane — koordynator oddzwoni w godzinach pracy kliniki.'
      );
      setName('');
      setPhone('');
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
      {/* Pasek porównawczy Wariant A vs Wariant B */}
      <div className="border-b border-[#9be4de]/25 bg-[#041318] px-4 py-2.5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-xs">
          <span className="font-semibold uppercase tracking-[0.16em] text-[#98efe4]">
            Porównanie Landing Page Proktologii:
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/lp/proktologia"
              className="rounded-full border border-[#9be4de]/35 bg-[#0b262e] px-4 py-2 text-xs font-semibold text-[#d9f7f3] transition hover:border-[#8cf7e8] hover:text-white"
            >
              Wariant 1 · Klasyczny („Łatwiej zacząć rozmowę”)
            </Link>
            <span className="rounded-full border-2 border-[#8cf7e8] bg-[#164e59] px-4 py-2 text-xs font-bold text-white shadow-sm">
              ✓ Wariant 2 · RUTA („Mapa elementów i pytań”)
            </span>
          </div>
        </div>
      </div>

      {/* Pasek nawigacji w aktualnej szacie graficznej */}
      <header className="sticky top-0 z-50 border-b border-[#9be4de]/20 bg-[#092027]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="prok-glow-pill whitespace-nowrap shrink-0"
              style={{ minHeight: 48, padding: '10px 18px', fontSize: 14, fontWeight: 700 }}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Strona główna</span>
            </Link>
            <BujokMonogramLogo
              variant="dark"
              size="sm"
              showWordmark={true}
              className="[&_.bm-wordmark]:hidden sm:[&_.bm-wordmark]:flex"
            />
          </div>

          <div className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#98efe4] md:flex">
            <span>BM CLINIC / RUTA</span>
            <span className="text-[#7fd4cd]/50">•</span>
            <span className="text-[#cbece7]/80">Bez zbierania odpowiedzi bez Twojej zgody</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="tel:+48510432361"
              className="hidden items-center gap-1.5 text-sm font-semibold text-[#cbece7] transition hover:text-white lg:inline-flex"
            >
              <Phone className="h-4 w-4 text-[#7fd4cd]" />
              <span>+48 510 432 361</span>
            </a>
            <a
              href="#umow-konsultacje"
              className="prok-glow-pill is-primary whitespace-nowrap shrink-0"
              style={{ minHeight: 48, padding: '10px 22px', fontSize: 14, fontWeight: 700 }}
            >
              <span>Umów konsultację</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      {/* 1. HERO + INTERAKTYWNA MAPA RUTA (w aktualnej szacie graficznej i z dużymi przyciskami) */}
      <section className="relative border-b border-[#9be4de]/15 bg-[#092027] py-10 sm:py-14 lg:py-16">
        <div className="prok-grid-bg pointer-events-none absolute inset-0 opacity-65" aria-hidden />
        <div className="relative mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#98efe4]">
              <span className="h-px w-8 bg-[#7fd4cd]/55" aria-hidden />
              <span>SKY LOBBY / POCZEKALNIE / MAPA ELEMENTÓW RUTA</span>
            </div>

            <h1 className="font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]">
              Od objawu do rozmowy z lekarzem.
            </h1>

            <p className="text-base leading-relaxed text-[#cbece7]/90 sm:text-lg">
              Wybierz objaw, a następnie odpowiedź pomocniczą, która najlepiej opisuje Twoją
              sytuację. Przygotujesz spokojną rozmowę z lekarzem w dwóch prostych krokach.
            </p>
          </div>

          {/* Ścieżka okruszków + Przełącznik 4 specjalizacji z pliku RUTA */}
          <div className="space-y-4">
            <div className="text-sm font-medium text-[#98efe4]">
              Sky Lobby › <span className="font-bold text-white">{dept.label}</span> › RUTA
              {activeNode ? (
                <>
                  {' '}
                  › <span className="font-bold text-[#8cf7e8]">{activeNode.label}</span>
                </>
              ) : null}
            </div>

            <nav
              aria-label="Wybór specjalizacji w mapie RUTA"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {(Object.keys(RUTA_SOURCE) as DeptKey[]).map((id) => {
                const isSelected = id === department;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => handleDeptChange(id)}
                    style={{ minHeight: 62, padding: '14px 20px', fontSize: 18, fontWeight: 700 }}
                    className={`rounded-2xl border text-center transition cursor-pointer ${
                      isSelected
                        ? 'border-[#8cf7e8] bg-[#8cf7e8] text-[#062126] shadow-lg'
                        : 'border-[#9be4de]/30 bg-[#0d2c35]/85 text-white hover:border-[#8cf7e8]/70 hover:bg-[#123944]'
                    }`}
                  >
                    {RUTA_SOURCE[id].label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Główny dwukolumnowy układ RUTA: Mapa 6 elementów po lewej + Panel pytań po prawej */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Lewy panel: Mapa elementów z 6 dużymi przyciskami */}
            <div className="prok-detail-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#98efe4]">
                  POCZEKALNIA · {dept.label.toUpperCase()}
                </span>
                <span className="text-xs font-mono text-[#cbece7]/75">KROK 1 Z 2</span>
              </div>

              <h2 className="mt-2 font-serif text-2xl font-semibold text-white sm:text-3xl">
                RUTA · Mapa elementów
              </h2>
              <p className="mt-1 text-base text-[#cbece7]/85">
                Dotknij przycisku z objawem, aby wyświetlić krótkie pytania pomocnicze.
              </p>

              {/* Węzeł główny „W czym możemy pomóc?” + pionowy łącznik z projektu RUTA */}
              <div className="mx-auto mt-6 max-w-xs rounded-2xl border-2 border-[#8cf7e8]/55 bg-[#06181e]/90 px-6 py-4 text-center text-lg font-bold text-white shadow-md">
                W czym możemy pomóc?
              </div>
              <div className="mx-auto h-6 w-0.5 bg-[#8cf7e8]/75" aria-hidden />

              {/* 6 głównych przycisków w aktualnym standardzie czytelności i dużych odstępów */}
              <div className="prok-lp-symptom-grid">
                {dept.items.map((item, idx) => {
                  const isPressed = activeIndex === idx;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      aria-pressed={isPressed}
                      onClick={() => handleChooseNode(idx)}
                      className={`prok-lp-symptom-btn ${isPressed ? 'is-active' : ''}`}
                    >
                      <div className="flex items-center gap-4 min-w-0 flex-1">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#8cf7e8]/35 bg-[#06181e]/80">
                          <NodeIcon type={item.icon} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="prok-lp-symptom-label">{item.label}</span>
                          <span className="mt-1 block text-xs font-medium text-[#98efe4]/85">
                            {isPressed ? 'Wybrany element' : 'Zobacz pytania →'}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="h-6 w-6 shrink-0 text-[#8cf7e8]" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Prawy panel: Panel szczegółów + 4 duże opcje odpowiedzi + Objawy alarmowe */}
            <aside className="prok-detail-panel rounded-3xl p-6 sm:p-8 space-y-6 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[#9be4de]/20 pb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8eeae0]">
                  PANEL SZCZEGÓŁÓW · KROK 2 Z 2
                </span>
                {activeNode && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIndex(-1);
                      setAnswerIndex(null);
                    }}
                    style={{ minHeight: 42, padding: '6px 14px', fontSize: 13, fontWeight: 600 }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#9be4de]/35 bg-[#06181e] text-[#cbece7] hover:border-[#8cf7e8] hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Wyczyść</span>
                  </button>
                )}
              </div>

              {!activeNode ? (
                <div className="space-y-3 py-4">
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    Wybierz jeden z 6 elementów po lewej
                  </h3>
                  <p className="text-base leading-relaxed text-[#cbece7]/85">
                    Zacznij od jednego z sześciu objawów. Kolejne pytania pomogą Ci spokojnie
                    przygotować się do rozmowy z lekarzem.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div>
                    <span className="inline-block rounded-full border border-[#8cf7e8]/40 bg-[#06181e] px-3.5 py-1 text-xs font-bold text-[#8cf7e8]">
                      {activeNode.label}
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-white sm:text-3xl">
                      {activeNode.question}
                    </h3>
                  </div>

                  {/* 4 odpowiedzi z dużymi odstępami pionowymi (16px), wygodne dla osób starszych */}
                  <div className="flex flex-col gap-4">
                    {activeNode.options.map((optionText, optIdx) => {
                      const checked = answerIndex === optIdx;
                      return (
                        <button
                          key={optionText}
                          type="button"
                          role="radio"
                          aria-checked={checked}
                          onClick={() => handleSelectAnswer(optIdx)}
                          style={{ minHeight: 64, padding: '16px 20px' }}
                          className={`flex w-full items-center justify-between gap-4 rounded-2xl border text-left transition cursor-pointer ${
                            checked
                              ? 'border-2 border-[#8cf7e8] bg-[#164e59]/90 text-white shadow-md'
                              : 'border-[#9be4de]/30 bg-[#061920]/85 text-[#eef8f7] hover:border-[#8cf7e8]/65 hover:bg-[#0c2a33]'
                          }`}
                        >
                          <span className="text-lg font-bold leading-snug sm:text-xl">
                            {optionText}
                          </span>
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 ${
                              checked
                                ? 'border-[#8cf7e8] bg-[#8cf7e8] text-[#062126]'
                                : 'border-[#9be4de]/50 bg-transparent'
                            }`}
                          >
                            {checked && <CheckCircle2 className="h-5 w-5" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {selectedOption && (
                    <div className="rounded-2xl border border-[#8cf7e8]/45 bg-[#061a20] p-4 space-y-3">
                      <p className="text-sm leading-relaxed text-[#d7faf4]">
                        Wybrano: <strong>{activeNode.label} — {selectedOption}</strong>. Ta
                        informacja pomaga przygotować wizytę i nie zastępuje badania lekarskiego.
                      </p>
                      <button
                        type="button"
                        onClick={scrollToForm}
                        className="prok-glow-pill is-primary prok-lp-cta-btn w-full"
                      >
                        <span>Przejdź do umówienia wizyty z tym opisem</span>
                        <ArrowRight className="h-5 w-5" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Ostrzeżenie: Objawy alarmowe */}
              <div className="rounded-2xl border border-amber-400/45 bg-amber-950/35 p-5 space-y-2">
                <div className="flex items-center gap-2 text-amber-200">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-amber-300" />
                  <h4 className="text-sm font-bold uppercase tracking-[0.14em]">
                    Objawy alarmowe
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-amber-100/90">{dept.warn}</p>
              </div>
            </aside>
          </div>

          {/* Dolny pasek zapewnień */}
          <div className="grid grid-cols-1 gap-4 border-t border-[#9be4de]/15 pt-6 text-xs uppercase tracking-[0.18em] text-[#b4ded8]/85 sm:grid-cols-3">
            <div className="flex items-center gap-2.5">
              <Lock className="h-4 w-4 text-[#7fd4cd]" />
              <span>Odpowiedzi pozostają w przeglądarce</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-[#7fd4cd]" />
              <span>Krótkie terminy bez skierowania</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-[#7fd4cd]" />
              <span>Małoinwazyjne metody laserowe</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TARCZA BEZPIECZEŃSTWA + POUFNY FORMULARZ KONTAKTOWY */}
      <section id="umow-konsultacje" className="bg-[#071a1f] py-16 text-[#f2f8f7] sm:py-20">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
          <SafetyClearanceShield specialty="proktologia" compact />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-5">
              <div className="space-y-4">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#98efe4]">
                  POUFNY KONTAKT · KOORDYNATOR PACJENTA
                </span>
                <h2 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  Przekaż wybrany problem lub umów termin online.
                </h2>
                <p className="text-base leading-relaxed text-[#cbece7]/85">
                  Wybrany na mapie RUTA temat automatycznie wpisał się do pola wiadomości — możesz
                  go dowolnie zmienić lub od razu zostawić numer telefonu.
                </p>
              </div>

              <div className="space-y-4 border-t border-[#9be4de]/20 pt-6">
                <p className="text-xs uppercase tracking-[0.14em] text-[#8eeae0]/85">
                  Bezpośrednia rejestracja telefoniczna
                </p>
                <a
                  href="tel:+48510432361"
                  className="block font-serif text-3xl font-semibold text-white transition hover:text-[#98efe4]"
                >
                  +48 510 432 361
                </a>
                <div className="prok-lp-cta-row">
                  <Link
                    href={`/rezerwacja?serviceId=${dept.bookingServiceId}`}
                    className="prok-glow-pill prok-lp-cta-btn"
                  >
                    <span>Wybierz termin w kalendarzu online</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                  <Link
                    href={dept.serviceHref}
                    className="prok-glow-pill prok-lp-cta-btn"
                  >
                    <span>Pełna podstrona: {dept.label}</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="prok-detail-panel rounded-3xl p-6 sm:p-10 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#5ef2df]/18 pb-4">
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    Formularz oddzwonienia (RUTA)
                  </h3>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8eeae0]">
                    POUFNE ZGŁOSZENIE
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <label className="block space-y-2">
                      <span className="text-sm font-semibold text-[#cbece7]">Imię</span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jak mamy się zwracać?"
                        className="w-full rounded-xl border border-[#5ef2df]/35 bg-[#051418] px-4 py-3.5 text-base text-white placeholder:text-[#7da39e] focus:border-[#8cf7e8] focus:outline-none"
                      />
                    </label>

                    <label className="block space-y-2">
                      <span className="text-sm font-semibold text-[#cbece7]">Numer telefonu</span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+48 000 000 000"
                        className="w-full rounded-xl border border-[#5ef2df]/35 bg-[#051418] px-4 py-3.5 text-base text-white placeholder:text-[#7da39e] focus:border-[#8cf7e8] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block space-y-2">
                    <span className="text-sm font-semibold text-[#cbece7]">
                      Wybrana ścieżka z mapy RUTA (opcjonalnie)
                    </span>
                    <input
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="w-full rounded-xl border border-[#5ef2df]/35 bg-[#051418] px-4 py-3.5 text-base text-white placeholder:text-[#7da39e] focus:border-[#8cf7e8] focus:outline-none"
                    />
                  </label>

                  <label className="flex items-start gap-3.5 text-sm leading-relaxed text-[#cbece7] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 h-5 w-5 shrink-0 rounded border-[#5ef2df]/50 bg-[#051418] text-[#7fd4cd]"
                    />
                    <span>
                      Zgadzam się na poufny kontakt telefoniczny w celu umówienia konsultacji
                      zgodnie z{' '}
                      <Link href="/polityka" className="text-[#8cf7e8] underline">
                        polityką prywatności
                      </Link>
                      .
                    </span>
                  </label>

                  {submitStatus !== 'idle' && (
                    <div
                      role="status"
                      className={`rounded-2xl border p-4 text-sm leading-relaxed flex items-start gap-3 ${
                        submitStatus === 'success'
                          ? 'border-[#5ef2df]/50 bg-[#0b2f2d] text-[#d7faf4]'
                          : 'border-rose-400/50 bg-rose-950/60 text-rose-100'
                      }`}
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-[#7fd4cd]" />
                      <span>{submitMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="prok-glow-pill is-primary prok-lp-cta-btn w-full disabled:opacity-60"
                  >
                    <span>
                      {submitting ? 'Wysyłanie zgłoszenia...' : 'Poproś o poufny telefon'}
                    </span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </form>
              </div>
            </div>
          </div>

          <CampaignConversionModule
            specialty={dept.campaignKey}
            serviceId={dept.bookingServiceId}
            serviceName={dept.bookingServiceName}
            pricePln={dept.pricePln}
            variant="dark"
          />
        </div>
      </section>

      <footer className="border-t border-[#9be4de]/15 bg-[#041114] py-6 text-xs uppercase tracking-[0.16em] text-[#83ada7]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <p>© 2026 BM CLINIC · RUTA (WARIANT PORÓWNAWCZY B)</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/lp/proktologia" className="text-[#8cf7e8] hover:text-white">
              ← Przełącz na Wariant 1
            </Link>
            <Link href="/uslugi/proktologia" className="hover:text-white">
              Strefa Proktologii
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
