'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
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
import SafetyClearanceShield from '@/components/shared/SafetyClearanceShield';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import CampaignConversionModule from '@/components/lp/CampaignConversionModule';

interface SymptomItem {
  id: string;
  num: string;
  label: string;
  headline: string;
  description: string;
  clarifierQuestion: string;
  clarifierOptions: string[];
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
      'Najpierw spokojnie ustalamy źródło objawu. Konsultacja i delikatne badanie pozwalają wykluczyć inne przyczyny oraz dobrać leczenie bez zbędnej zwłoki.',
    clarifierQuestion: 'Jak wygląda krwawienie?',
    clarifierOptions: [
      'Jasna krew na papierze',
      'Ślad krwi w toalecie po wypróżnieniu',
      'Krew z towarzyszącym bólem lub pieczeniem',
      'Nawracające krwawienia od dłuższego czasu',
    ],
    mcmlLink: '/mcml/leczenie/lhp',
    mcmlLabel: 'Leczenie laserowe hemoroidów (LHP)',
    icon: 'drop',
  },
  {
    id: 'bol',
    num: '02',
    label: 'Ból',
    headline: 'Ostry ból przy wypróżnieniu wymaga delikatnej diagnozy.',
    description:
      'Dolegliwości bólowe bardzo często wynikają ze szczeliny odbytu lub zakrzepu brzeżnego. Stosujemy żel znieczulający i dobieramy zakres badania tak, aby nie nasilać bólu.',
    clarifierQuestion: 'Kiedy pojawia się ból?',
    clarifierOptions: [
      'W trakcie wypróżniania',
      'Utrzymuje się kilka godzin po wypróżnieniu',
      'Pojawił się nagle wraz z wyczuwalnym guzkiem',
      'Nasila się podczas siedzenia',
    ],
    mcmlLink: '/mcml/leczenie/szczelina',
    mcmlLabel: 'Leczenie szczeliny odbytu',
    icon: 'zap',
  },
  {
    id: 'swiad',
    num: '03',
    label: 'Świąd',
    headline: 'Uporczywy świąd bywa sygnałem podrażnienia lub choroby hemoroidalnej.',
    description:
      'Zamiast długiego stosowania przypadkowych maści bez recepty, lekarz spokojnie ocenia okolicę odbytu i wskazuje bezpośrednią przyczynę dolegliwości.',
    clarifierQuestion: 'Kiedy świąd dokucza najbardziej?',
    clarifierOptions: [
      'Wieczorem i w nocy',
      'Po wypróżnieniu lub higienie',
      'Po długim siedzeniu lub wysiłku',
      'Przewlekle przez większość dnia',
    ],
    mcmlLink: '/uslugi/proktologia',
    mcmlLabel: 'Konsultacja i diagnostyka proktologiczna',
    icon: 'circle',
  },
  {
    id: 'pieczenie',
    num: '04',
    label: 'Pieczenie',
    headline: 'Pieczenie często towarzyszy mikrourazom śluzówki.',
    description:
      'Krótka, bezbolesna ocena pomaga odróżnić podrażnienie naskórka od szczeliny lub stanu zapalnego wymagającego celowanego leczenia.',
    clarifierQuestion: 'Co nasila uczucie pieczenia?',
    clarifierOptions: [
      'Wypróżnianie',
      'Mycie lub środki pielęgnacyjne',
      'Długotrwałe siedzenie',
      'Trudno jednoznacznie określić',
    ],
    mcmlLink: '/mcml/leczenie/szczelina',
    mcmlLabel: 'Procedury zachowawcze i regeneracyjne',
    icon: 'flame',
  },
  {
    id: 'guzek',
    num: '05',
    label: 'Guzek lub obrzęk',
    headline: 'Wyczuwalny guzek nie musi oznaczać dużej operacji.',
    description:
      'Może dotyczyć hemoroidów, zakrzepicy brzeżnej lub drobnego fałdu skórnego. Po ocenie lekarza dobieramy najłagodniejszą skuteczną metodę 1-dnia.',
    clarifierQuestion: 'Jak zachowuje się guzek?',
    clarifierOptions: [
      'Pojawił się nagle i jest tkliwy',
      'Wysuwa się podczas wypróżniania',
      'Stopniowo się powiększa',
      'Jest obecny od dawna bez ostrego bólu',
    ],
    mcmlLink: '/mcml/leczenie/lhp',
    mcmlLabel: 'Małoinwazyjne metody leczenia guzków',
    icon: 'dot',
  },
  {
    id: 'wyciek',
    num: '06',
    label: 'Wyciek',
    headline: 'Wydzielina lub wilgoć wymaga spokojnego sprawdzenia.',
    description:
      'Podczas jednej konsultacji wykluczamy stan zapalny, przetokę okołoodbytniczą lub torbiel włosową, planując dyskretne leczenie oszczędzające zwieracze.',
    clarifierQuestion: 'Jaki charakter ma wydzielina?',
    clarifierOptions: [
      'Śluzowa wilgoć na bieliźnie',
      'Treść surowicza lub ropna',
      'Podbarwiona krwią',
      'Okresowe sączenie z niewielkiego ujścia',
    ],
    mcmlLink: '/mcml/leczenie/przetoka',
    mcmlLabel: 'Laserowe leczenie przetok i torbieli (FiLaC / SiLaC)',
    icon: 'leak',
  },
];

const METHODS = [
  {
    num: '01',
    tag: 'LHP · Laser Hemorrhoidoplasty',
    title: 'Laserowe leczenie hemoroidów',
    description:
      'Światłowód laserowy zamyka guzek od wewnątrz bez wycinania śluzówki i bez zakładania szwów w kanale odbytu. Mniej bólu i powrót do domu tego samego dnia.',
    topic: 'Pytanie o laserowe leczenie hemoroidów (LHP)',
    detailHref: '/mcml/leczenie/lhp',
    graphicType: 'lhp' as const,
  },
  {
    num: '02',
    tag: 'Terapia Celowana · Ochrona Zwieraczy',
    title: 'Leczenie szczeliny odbytu',
    description:
      'Postępowanie dobierane do etapu choroby: od leczenia farmakologicznego i toksyny botulinowej znoszącej skurcz po precyzyjną regenerację laserową.',
    topic: 'Pytanie o leczenie szczeliny odbytu',
    detailHref: '/mcml/leczenie/szczelina',
    graphicType: 'fissure' as const,
  },
  {
    num: '03',
    tag: 'FiLaC / SiLaC · Chirurgia 1-Dnia',
    title: 'Przetoki, torbiele i zmiany okołoodbytowe',
    description:
      'Małoinwazyjne zamykanie kanału przetoki lub zatoki włosowej wiązką radialną z pełną dbałością o funkcję zwieraczy, szybkie gojenie i estetykę.',
    topic: 'Pytanie o leczenie przetoki / zmian okołoodbytowych',
    detailHref: '/mcml/leczenie/przetoka',
    graphicType: 'filac' as const,
  },
];

const VISIT_STEPS = [
  {
    num: '01',
    title: 'Rozmowa w spokoju',
    description: 'Zaczynamy od wywiadu i Twoich pytań w gabinecie. Bez pośpiechu i bez oceniania.',
  },
  {
    num: '02',
    title: 'Delikatne badanie',
    description: 'Pozycja na boku, jednorazowa bielizna diagnostyczna, żel znieczulający i pełne uprzedzenie o każdym kroku.',
  },
  {
    num: '03',
    title: 'Zrozumiała diagnoza',
    description: 'Od razu poznajesz przyczynę dolegliwości oraz różnicę między leczeniem zachowawczym a zabiegowym.',
  },
  {
    num: '04',
    title: 'Jasny plan i opieka',
    description: 'Wychodzisz z rozpisanymi zaleceniami oraz dostępem do aplikacji Spokojne Gojenie Pani Milenki.',
  },
];

const FAQ_ITEMS = [
  {
    question: 'Czy przed pierwszą wizytą u proktologa trzeba robić lewatywę?',
    answer:
      'W większości przypadków nie. Przed konsultacją wystarczy zwykła higiena ciepłą wodą i naturalne wypróżnienie, a jeśli się nie uda — nie trzeba odwoływać wizyty. Przy silnym bólu lub podejrzeniu szczeliny odbytu samodzielne wlewki są wręcz niewskazane. Specjalne przygotowanie dotyczy wyłącznie planowanej wcześniej rektoskopii.',
  },
  {
    question: 'Czy badanie u proktologa boli i jak dokładnie wygląda w gabinecie?',
    answer:
      'Badanie palcem (per rectum) oraz krótkie wziernikowanie (anoskopia) trwają kilkadziesiąt sekund i wywołują głównie lekki ucisk. Odbywają się w komfortowej pozycji leżącej na lewym boku, w jednorazowej spódniczce ochronnej i z dużą ilością żelu znieczulającego. Przy ostrym bólu lekarz ogranicza badanie do niezbędnego minimum.',
  },
  {
    question: 'Jak przygotować się do konsultacji proktologicznej (dieta, depilacja, leki)?',
    answer:
      'Na 1–2 dni przed wizytą unikaj ciężkostrawnych, wzdymających potraw oraz ostrych przypraw i pij odpowiednią ilość wody. Wystarczy zwykłe podmycie delikatnym środkiem — depilacja okolic intymnych nie jest wymagana. Zabierz ze sobą wyniki wcześniejszych badań oraz listę przyjmowanych leków, zwłaszcza przeciwzakrzepowych.',
  },
  {
    question: 'Czym w odczuciach pacjenta różnią się hemoroidy od szczeliny odbytu?',
    answer:
      'Hemoroidy dają najczęściej bezbolesne krwawienie jasnoczerwoną krwią, świąd lub uczucie niepełnego wypróżnienia, a ostry ból pojawia się dopiero przy zakrzepie brzeżnym. Szczelina odbytu to niewielkie pęknięcie śluzówki, które wywołuje silny, piekący ból w trakcie wypróżnienia i przez kilka godzin po wyjściu z toalety.',
  },
  {
    question: 'Kiedy objawy proktologiczne wymagają pilnej konsultacji lekarskiej?',
    answer:
      'Pilnej oceny wymaga nagły, silny ból z wyczuwalnym twardym guzkiem przy odbycie, obfite krwawienie, czarny smolisty stolec oraz bolesny obrzęk z podwyższoną temperaturą lub ropnym wyciekiem. Szybka wizyta pozwala od razu wdrożyć leczenie przynoszące ulgę.',
  },
  {
    question: 'Czy laserowe leczenie (LHP, FiLaC, SiLaC) wymaga szpitala i kiedy wraca się do pracy?',
    answer:
      'Małoinwazyjne zabiegi laserowe na hemoroidy, przetoki czy torbiel pilonidalną wykonujemy w trybie jednego dnia bez pobytu w szpitalu. Pacjent wraca do domu tego samego dnia po krótkiej obserwacji, a większość osób podejmuje pracę biurową już po 1–3 dniach.',
  },
];

const ALARM_WARNING =
  'Obfite krwawienie, omdlenie, czarny smolisty stolec, gorączka z bolesnym obrzękiem lub nagły bardzo silny ból wymagają pilnej oceny lekarskiej.';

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

function MethodGraphic({ type }: { type: 'lhp' | 'fissure' | 'filac' }) {
  return (
    <div className="relative h-[156px] w-full overflow-hidden rounded-2xl border border-[#8cf7e8]/30 bg-gradient-to-br from-[#0d333d] via-[#082128] to-[#041318]">
      <svg viewBox="0 0 360 160" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id={`prokGlow-${type}`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#8cf7e8" stopOpacity="0.42" />
            <stop offset="55%" stopColor="#268c96" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#041318" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="360" height="160" fill="transparent" />
        <circle cx="180" cy="80" r="74" fill={`url(#prokGlow-${type})`} />
        {type === 'lhp' && (
          <g fill="none" stroke="#8cf7e8" strokeLinecap="round">
            <circle cx="180" cy="80" r="46" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 5" />
            <circle cx="180" cy="80" r="28" strokeOpacity="0.7" strokeWidth="2" />
            <line x1="56" y1="80" x2="176" y2="80" strokeWidth="3" stroke="#bafbf2" />
            <circle cx="180" cy="80" r="7" fill="#8cf7e8" stroke="none" />
            <circle cx="180" cy="80" r="15" strokeOpacity="0.9" strokeWidth="1.8" />
          </g>
        )}
        {type === 'fissure' && (
          <g fill="none" stroke="#8cf7e8" strokeLinecap="round">
            <path d="M90 96 C135 52, 225 52, 270 96" strokeWidth="2.2" strokeOpacity="0.85" />
            <path d="M108 112 C148 74, 212 74, 252 112" strokeWidth="1.6" strokeOpacity="0.45" />
            <circle cx="180" cy="74" r="22" stroke="#bafbf2" strokeWidth="2" strokeOpacity="0.85" />
            <path d="M172 74 L178 80 L190 67" stroke="#bafbf2" strokeWidth="2.5" />
          </g>
        )}
        {type === 'filac' && (
          <g fill="none" stroke="#8cf7e8" strokeLinecap="round">
            <path d="M78 108 Q145 48 282 62" strokeWidth="10" strokeOpacity="0.18" />
            <path d="M78 108 Q145 48 282 62" strokeWidth="2.4" stroke="#bafbf2" />
            <circle cx="184" cy="70" r="10" fill="#8cf7e8" fillOpacity="0.3" strokeWidth="2" />
            <circle cx="184" cy="70" r="22" strokeDasharray="3 4" strokeOpacity="0.65" strokeWidth="1.5" />
          </g>
        )}
      </svg>
      <div className="pointer-events-none absolute top-3 left-3 rounded-full border border-[#8cf7e8]/35 bg-[#05181e]/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#98efe4]">
        Precyzja Laserowa MCML
      </div>
    </div>
  );
}

export default function ProktologiaLandingClient() {
  const [selectedId, setSelectedId] = useState<string>('krwawienie');
  const [clarifierIndex, setClarifierIndex] = useState<number | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('Objaw: Krwawienie');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const activeSymptom = SYMPTOMS.find((item) => item.id === selectedId) ?? SYMPTOMS[0];
  const selectedClarifier =
    clarifierIndex !== null ? activeSymptom.clarifierOptions[clarifierIndex] ?? null : null;

  const handleSelectSymptom = (symptomId: string, scrollToPath = false) => {
    setSelectedId(symptomId);
    setClarifierIndex(null);
    const chosen = SYMPTOMS.find((s) => s.id === symptomId);
    if (chosen) {
      setNote(`Objaw: ${chosen.label}`);
    }
    if (scrollToPath) {
      const el = document.getElementById('sciezka-objawowa');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectClarifier = (idx: number) => {
    setClarifierIndex(idx);
    const detail = activeSymptom.clarifierOptions[idx];
    if (detail) {
      setNote(`Objaw: ${activeSymptom.label} — ${detail}`);
    }
  };

  const jumpToFormWithTopic = (topic?: string) => {
    if (topic) setNote(topic);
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
          email: 'proktologia-lp@bmclinic.co',
          phone: phone.trim(),
          message: `[LP Proktologia / MCML] ${note.trim() || `Objaw: ${activeSymptom.label}`} | Telefon: ${phone.trim()}`,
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
    <div data-category="proktologia" className="relative z-[2] min-h-screen bg-transparent text-[#f2f8f7] antialiased">
      {/* Pasek nawigacji w kolorystyce i przyciskach Wariantu 2 */}
      <header className="sticky top-0 z-50 border-b border-[#9be4de]/20 bg-[#092027]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="prok-glow-pill whitespace-nowrap shrink-0"
              style={{ minHeight: 46, padding: '10px 18px', fontSize: 13, fontWeight: 700 }}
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

          <nav
            aria-label="Nawigacja sekcji proktologii"
            className="hidden items-center gap-5 text-xs font-semibold text-[#cbece7]/90 md:flex"
          >
            <a href="#sciezka-objawowa" className="rounded-lg px-2.5 py-2 transition hover:bg-white/5 hover:text-white">
              Objawy
            </a>
            <a href="#leczenie" className="rounded-lg px-2.5 py-2 transition hover:bg-white/5 hover:text-white">
              Leczenie laserowe
            </a>
            <a href="#znieczulenie-wiedza" className="rounded-lg px-2.5 py-2 transition hover:bg-white/5 hover:text-white">
              Jak wygląda wizyta
            </a>
            <a href="#pytania" className="rounded-lg px-2.5 py-2 transition hover:bg-white/5 hover:text-white">
              Pytania
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+48510432361"
              className="hidden items-center gap-1.5 text-sm font-semibold text-[#cbece7] transition hover:text-white lg:inline-flex"
            >
              <Phone className="h-4 w-4 text-[#8cf7e8]" />
              <span>+48 510 432 361</span>
            </a>
            <a
              href="#umow-konsultacje"
              className="prok-glow-pill is-primary whitespace-nowrap shrink-0"
              style={{ minHeight: 46, padding: '10px 22px', fontSize: 13, fontWeight: 700 }}
            >
              <span>Umów konsultację</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      {/* 1. HERO — Nagłówek i spokój Wariantu 1 + Grafika, odcienie i przyciski Wariantu 2 */}
      <section className="relative overflow-hidden border-b border-[#9be4de]/15 bg-[#092027]/88 py-12 sm:py-16 lg:py-20">
        <div className="prok-grid-bg pointer-events-none absolute inset-0 opacity-65" aria-hidden />
        <svg
          viewBox="0 0 520 360"
          className="pointer-events-none absolute -top-8 right-0 h-80 w-auto opacity-45 sm:h-96"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="prokHeroOrb" cx="52%" cy="48%" r="50%">
              <stop offset="0%" stopColor="#8cf7e8" stopOpacity="0.38" />
              <stop offset="55%" stopColor="#1c7c86" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#092027" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="280" cy="170" r="165" fill="url(#prokHeroOrb)" />
          <circle cx="280" cy="170" r="112" fill="none" stroke="#8cf7e8" strokeOpacity="0.22" strokeWidth="1.4" strokeDasharray="5 7" />
          <circle cx="280" cy="170" r="68" fill="none" stroke="#8cf7e8" strokeOpacity="0.34" strokeWidth="1.6" />
        </svg>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#98efe4]">
                <span className="h-px w-8 bg-[#8cf7e8]/65" aria-hidden />
                <span>PROKTOLOGIA / MCML</span>
              </div>

              <h1 className="font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                Łatwiej rozpocząć rozmowę.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#cbece7]/90 sm:text-lg">
                Wybierz objaw, który Cię dotyczy. Pomożemy go spokojnie nazwać, zrozumieć i zaplanować dyskretny następny krok z lekarzem.
              </p>

              {/* 6 czytelnych przycisków objawów w stylistyce Wariantu 2 */}
              <div className="prok-lp-symptom-grid">
                {SYMPTOMS.map((item) => {
                  const isActive = item.id === selectedId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectSymptom(item.id, false)}
                      className={`prok-lp-symptom-btn ${isActive ? 'is-active' : ''}`}
                    >
                      <div className="flex items-center gap-4 min-w-0 flex-1">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#8cf7e8]/35 bg-[#06181e]/85">
                          <SymptomIcon type={item.icon} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="prok-lp-symptom-label">{item.label}</span>
                          <span className="mt-1 block text-xs font-medium text-[#98efe4]/85">
                            {isActive ? 'Aktywny objaw' : 'Wybierz objaw →'}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="h-6 w-6 shrink-0 text-[#8cf7e8]" />
                    </button>
                  );
                })}
              </div>

              <div className="prok-lp-cta-row">
                <a href="#umow-konsultacje" className="prok-glow-pill is-primary prok-lp-cta-btn">
                  <span>Umów wizytę</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
                <a href="#sciezka-objawowa" className="prok-glow-pill prok-lp-cta-btn">
                  <span>Doprecyzuj objaw poniżej</span>
                  <ArrowDown className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Prawa karta merytoryczna wybranego objawu */}
            <div className="lg:col-span-5">
              <div className="prok-detail-panel rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between border-b border-[#9be4de]/20 pb-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8eeae0]">
                    WYBRANY OBJAW · {activeSymptom.num}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8cf7e8]/45 bg-[#06181e] px-3.5 py-1 text-xs font-bold text-[#8cf7e8]">
                    <Stethoscope className="h-3.5 w-3.5" />
                    {activeSymptom.label}
                  </span>
                </div>

                <div className="space-y-3">
                  <h2 className="font-serif text-2xl font-semibold leading-snug text-white sm:text-3xl">
                    {activeSymptom.headline}
                  </h2>
                  <p className="text-base leading-relaxed text-[#cbece7]/90">
                    {activeSymptom.description}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#8cf7e8]/25 bg-[#05161a]/85 p-4 space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8cf7e8]">
                    ZNIECZULENIE WIEDZĄ
                  </p>
                  <p className="text-sm leading-relaxed text-[#d7f3ef]/90">
                    Rozumiesz każdy etap rozmowy i delikatnego badania jeszcze zanim przekroczysz próg gabinetu przy ul. Targowej 44 w Warszawie.
                  </p>
                </div>

                <div className="flex flex-col gap-3 pt-1">
                  <a href="#sciezka-objawowa" className="prok-glow-pill is-primary prok-lp-cta-btn w-full">
                    <span>Odpowiedz na 1 pytanie pomocnicze</span>
                    <ArrowDown className="h-4 w-4" />
                  </a>
                  <Link
                    href={activeSymptom.mcmlLink}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-xl px-3 py-2 text-sm font-semibold text-[#98efe4] underline underline-offset-4 hover:text-white"
                  >
                    {activeSymptom.mcmlLabel} →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#9be4de]/15 pt-6 text-xs uppercase tracking-[0.18em] text-[#b4ded8]/90 sm:grid-cols-3">
            <div className="flex items-center gap-2.5">
              <Lock className="h-4 w-4 text-[#8cf7e8]" />
              <span>Pełna dyskrecja i komfort</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-[#8cf7e8]" />
              <span>Krótkie terminy bez skierowania</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-[#8cf7e8]" />
              <span>Małoinwazyjne metody laserowe</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ŚCIEŻKA OBJAWOWA — Rozstrzelona, przestronna sekcja łącząca układ Wariantu 1 i kafelki doprecyzowujące Wariantu 2 */}
      <section
        id="sciezka-objawowa"
        className="border-b border-[#9be4de]/15 bg-[#071a20]/90 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#98efe4]">
                <span className="h-px w-8 bg-[#8cf7e8]/60" aria-hidden />
                <span>ŚCIEŻKA OBJAWOWA</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Od objawu do jasnej decyzji.
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-[#cbece7]/85">
              Nie musisz znać diagnozy. Wybierz objaw po lewej i zaznacz jedną odpowiedź pomocniczą po prawej — przygotujesz spokojną rozmowę z lekarzem.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Lewa kolumna: 6 przestronnych przycisków 01–06 */}
            <div className="prok-detail-panel rounded-3xl p-5 sm:p-7 space-y-3.5 lg:col-span-5">
              <div className="flex items-center justify-between pb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#98efe4]">
                <span>KROK 1 · WYBIERZ OBJAW</span>
                <span className="font-mono text-[#cbece7]/75">6 OBSZARÓW</span>
              </div>
              {SYMPTOMS.map((item) => {
                const isSelected = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectSymptom(item.id)}
                    className={`prok-lp-symptom-btn !min-h-[72px] !py-4 !px-5 ${isSelected ? 'is-active' : ''}`}
                  >
                    <div className="flex items-center gap-4 min-w-0 flex-1">
                      <span className="font-mono text-sm font-bold text-[#8cf7e8]">{item.num}</span>
                      <span className="text-lg font-bold text-white sm:text-xl">{item.label}</span>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 text-[#8cf7e8]" />
                  </button>
                );
              })}
            </div>

            {/* Prawa kolumna: Pytanie pomocnicze + 4 duże odpowiedzi + Objawy alarmowe z Wariantu 2 */}
            <div className="prok-detail-panel rounded-3xl p-6 sm:p-8 space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#9be4de]/20 pb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8eeae0]">
                  KROK 2 · DOPRECYZUJ SYTUACJĘ PRZED WIZYTĄ
                </span>
                {clarifierIndex !== null && (
                  <button
                    type="button"
                    onClick={() => {
                      setClarifierIndex(null);
                      setNote(`Objaw: ${activeSymptom.label}`);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#9be4de]/35 bg-[#06181e] px-3.5 py-1.5 text-xs font-semibold text-[#cbece7] hover:border-[#8cf7e8] hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Wyczyść wybór</span>
                  </button>
                )}
              </div>

              <div className="space-y-2">
                <span className="inline-block rounded-full border border-[#8cf7e8]/40 bg-[#06181e] px-3.5 py-1 text-xs font-bold text-[#8cf7e8]">
                  {activeSymptom.num} · {activeSymptom.label}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-white sm:text-3xl">
                  {activeSymptom.clarifierQuestion}
                </h3>
                <p className="text-sm leading-relaxed text-[#cbece7]/85">
                  {activeSymptom.description}
                </p>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                {activeSymptom.clarifierOptions.map((optText, idx) => {
                  const checked = clarifierIndex === idx;
                  return (
                    <button
                      key={optText}
                      type="button"
                      onClick={() => handleSelectClarifier(idx)}
                      className={`flex min-h-[68px] w-full items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left transition cursor-pointer ${
                        checked
                          ? 'border-2 border-[#8cf7e8] bg-[#164e59]/90 text-white shadow-md'
                          : 'border-[#9be4de]/30 bg-[#061920]/85 text-[#eef8f7] hover:border-[#8cf7e8]/65 hover:bg-[#0c2a33]'
                      }`}
                    >
                      <span className="text-base font-bold leading-snug">{optText}</span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                          checked
                            ? 'border-[#8cf7e8] bg-[#8cf7e8] text-[#062126]'
                            : 'border-[#9be4de]/50 bg-transparent'
                        }`}
                      >
                        {checked && <CheckCircle2 className="h-4 w-4" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedClarifier && (
                <div className="rounded-2xl border border-[#8cf7e8]/45 bg-[#061a20] p-4 space-y-3">
                  <p className="text-sm leading-relaxed text-[#d7faf4]">
                    Zapisano do rozmowy: <strong>{activeSymptom.label} — {selectedClarifier}</strong>. Odpowiedź pozostaje wyłącznie w Twojej przeglądarce, dopóki sam nie wyślesz zgłoszenia.
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => jumpToFormWithTopic()}
                  className="prok-glow-pill is-primary prok-lp-cta-btn"
                >
                  <span>Przekaż ten opis do rejestracji</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
                <Link href={activeSymptom.mcmlLink} className="prok-glow-pill prok-lp-cta-btn">
                  <span>{activeSymptom.mcmlLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Objawy alarmowe z Wariantu 2 */}
              <div className="rounded-2xl border border-amber-400/45 bg-amber-950/35 p-4 sm:p-5 space-y-1.5">
                <div className="flex items-center gap-2 text-amber-200">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-amber-300" />
                  <h4 className="text-xs font-bold uppercase tracking-[0.16em]">
                    Kiedy zgłosić się pilnie (Objawy alarmowe)
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-amber-100/90">{ALARM_WARNING}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LASER ZAMIAST DUŻEJ OPERACJI — Sekcja 3 Wariantu 1 w grafice i odcieniach Wariantu 2 */}
      <section
        id="leczenie"
        className="border-b border-[#9be4de]/15 bg-[#092027]/88 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#98efe4]">
                <span className="h-px w-8 bg-[#8cf7e8]/60" aria-hidden />
                <span>LASER ZAMIAST DUŻEJ OPERACJI</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                Leczymy przyczynę. Chronimy Twój komfort.
              </h2>
              <p className="text-base leading-relaxed text-[#cbece7]/85">
                Technologia jest narzędziem, nie obietnicą. Dobieramy ją dopiero po spokojnej diagnozie — wtedy, gdy daje realną korzyść i szybsze gojenie.
              </p>
            </div>
            <Link href="/uslugi/proktologia" className="prok-glow-pill prok-lp-cta-btn shrink-0">
              <span>Pełna oferta proktologii</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {METHODS.map((method) => (
              <article
                key={method.num}
                className="prok-detail-panel rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <MethodGraphic type={method.graphicType} />
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-[#8cf7e8]">
                      <span>PROCEDURA {method.num}</span>
                      <span className="text-[#98efe4]/80">{method.tag}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-white leading-snug">
                      {method.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#cbece7]/85">
                      {method.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 pt-2 border-t border-[#9be4de]/15">
                  <button
                    type="button"
                    onClick={() => jumpToFormWithTopic(method.topic)}
                    className="prok-glow-pill is-primary w-full !min-h-[48px] !text-sm !font-bold"
                  >
                    <span>Zapytaj o ten zabieg</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <Link
                    href={method.detailHref}
                    className="prok-glow-pill w-full !min-h-[46px] !text-xs"
                  >
                    <span>Szczegóły zabiegu (MCML)</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ZNIECZULENIE WIEDZĄ + POMOST DO SPOKOJNEGO GOJENIA MILENKI */}
      <section
        id="znieczulenie-wiedza"
        className="border-b border-[#9be4de]/15 bg-[#071a1f]/92 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="space-y-4 lg:col-span-5">
              <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#98efe4]">
                <span className="h-px w-8 bg-[#8cf7e8]/60" aria-hidden />
                <span>ZNIECZULENIE WIEDZĄ</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                Wiesz, co wydarzy się dalej.
              </h2>
              <p className="text-base leading-relaxed text-[#cbece7]/85">
                Brak niespodzianek skutecznie obniża stres przed pierwszą konsultacją. Każdy etap wizyty przebiega spokojnie i w Twoim tempie.
              </p>
              <div className="pt-2">
                <Link
                  href="/prowadzenie-gojenia?dzial=proktologia"
                  className="prok-glow-pill is-primary !min-h-[50px] !px-6 !text-sm !font-bold"
                >
                  <span>🍑 Opieka po zabiegu · Aplikacja Pani Milenki</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {VISIT_STEPS.map((step) => (
                <div key={step.num} className="prok-detail-panel rounded-2xl p-6 space-y-2.5">
                  <p className="font-mono text-xs font-bold text-[#8cf7e8]">ETAP {step.num}</p>
                  <h3 className="font-serif text-xl font-semibold text-white">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-[#cbece7]/85">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          <SafetyClearanceShield specialty="proktologia" compact />
        </div>
      </section>

      {/* 5. PYTANIA, KTÓRE WARTO ZADAĆ — Rozwijalne natychmiast po kliknięciu w kolorystyce Wariantu 2 */}
      <section
        id="pytania"
        className="border-b border-[#9be4de]/15 bg-[#092027]/90 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#98efe4]">
                <span className="h-px w-8 bg-[#8cf7e8]/60" aria-hidden />
                <span>BEZ NIEDOMÓWIEŃ</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                Pytania, które warto zadać.
              </h2>
              <p className="text-base leading-relaxed text-[#cbece7]/85">
                Kliknij dowolne pytanie po prawej stronie, aby od razu rozwinąć rzeczową odpowiedź lekarza. Jeśli potrzebujesz dopytać indywidualnie — zadzwoń do koordynatora.
              </p>
              <div className="pt-2">
                <Link href="/faq?dziedzina=proktologia" className="prok-glow-pill !min-h-[48px] !px-6 !text-sm">
                  <span>Pełna baza pytań proktologicznych →</span>
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-7">
              {FAQ_ITEMS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={faq.question}
                    className={`prok-detail-panel rounded-2xl transition ${
                      isOpen ? 'ring-2 ring-[#8cf7e8] border-[#8cf7e8]' : ''
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="flex min-h-[68px] w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 text-left cursor-pointer"
                    >
                      <span className="font-serif text-lg font-semibold text-white sm:text-xl">
                        {faq.question}
                      </span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#8cf7e8]/45 bg-[#06181e] text-[#8cf7e8]">
                        {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#8cf7e8]/25 bg-[#05161c]/85 px-5 py-4 sm:px-6 rounded-b-2xl">
                        <p className="text-base leading-relaxed text-[#d7faf4]">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. POUFNY KONTAKT I REZERWACJA */}
      <section id="umow-konsultacje" className="bg-[#071a1f]/95 py-16 text-[#f2f8f7] sm:py-20">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-5">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#98efe4]">
                  <span className="h-px w-8 bg-[#8cf7e8]/60" aria-hidden />
                  <span>UMÓW KONSULTACJĘ</span>
                </div>
                <h2 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Pierwszy krok może być spokojny.
                </h2>
                <p className="text-base leading-relaxed text-[#cbece7]/85">
                  Zostaw numer telefonu — koordynator oddzwoni dyskretnie w godzinach pracy kliniki (ul. Targowa 44, Warszawa) i pomoże dobrać dogodny termin.
                </p>
              </div>

              <div className="space-y-4 border-t border-[#9be4de]/20 pt-6">
                <p className="text-xs uppercase tracking-[0.14em] text-[#8eeae0]/85">
                  Bezpośrednia rejestracja telefoniczna
                </p>
                <a
                  href="tel:+48510432361"
                  className="block font-serif text-3xl font-semibold text-white transition hover:text-[#8cf7e8]"
                >
                  +48 510 432 361
                </a>
                <p className="text-xs text-[#9ac8c1]">Pon.–Pt. 8:00–20:00 · ul. Targowa 44, Warszawa</p>

                <div className="pt-2">
                  <Link
                    href="/rezerwacja?serviceId=srv-konsultacja-proktologiczna"
                    className="prok-glow-pill is-primary prok-lp-cta-btn"
                  >
                    <Calendar className="h-5 w-5" />
                    <span>Wybierz termin online</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="prok-detail-panel rounded-3xl p-6 sm:p-10 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#5ef2df]/20 pb-4">
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    Poufny formularz oddzwonienia
                  </h3>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8cf7e8]">
                    PEŁNA DYSKRECJA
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
                      Wybrany objaw lub pytanie (opcjonalnie)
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
                      className="mt-1 h-5 w-5 shrink-0 rounded border-[#5ef2df]/50 bg-[#051418] text-[#8cf7e8]"
                    />
                    <span>
                      Zgadzam się na poufny kontakt telefoniczny w celu umówienia konsultacji zgodnie z{' '}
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
                      <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-[#8cf7e8]" />
                      <span>{submitMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="prok-glow-pill is-primary prok-lp-cta-btn w-full disabled:opacity-60"
                  >
                    <span>{submitting ? 'Wysyłanie zgłoszenia...' : 'Poproś o poufny telefon'}</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </form>
              </div>
            </div>
          </div>

          <CampaignConversionModule
            specialty="proktologia"
            serviceId="srv-konsultacja-proktologiczna"
            serviceName="Konsultacja proktologiczna"
            pricePln={350}
            variant="dark"
          />
        </div>
      </section>

      <footer className="border-t border-[#9be4de]/15 bg-[#041114] py-6 text-xs uppercase tracking-[0.16em] text-[#83ada7]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <p>© 2026 BM CLINIC · PROKTOLOGIA / MCML · UL. TARGOWA 44, WARSZAWA</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/uslugi/proktologia" className="hover:text-white">
              Strefa Proktologii
            </Link>
            <Link href="/prowadzenie-gojenia?dzial=proktologia" className="text-[#8cf7e8] hover:text-white">
              🍑 Spokojne Gojenie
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
