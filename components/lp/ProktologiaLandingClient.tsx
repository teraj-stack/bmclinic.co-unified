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
import LanguageTogglePill from '@/components/i18n/LanguageTogglePill';
import {
  LandingSection2DoctorBujok,
  LandingSection3HowVisitLooks,
  LandingSection4ProfessionalSummary,
  LandingSection5Location,
  LandingSection6FloatingReviews,
  LandingSection7Pricing,
  LandingFooterContactBookPay,
} from '@/components/lp/LandingSharedSections';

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
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-4 px-3 py-2.5 sm:px-6 sm:py-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Link
              href="/"
              className="prok-glow-pill whitespace-nowrap shrink-0 !min-h-[40px] sm:!min-h-[46px] !px-3 sm:!px-4.5 !py-2 !text-xs sm:!text-[13px] !font-bold"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Strona główna</span>
              <span className="sm:hidden">Start</span>
            </Link>
            <LanguageTogglePill lightSurface={false} />
              <BujokMonogramLogo
              variant="dark"
              size="sm"
              showWordmark={true}
              className="[&_.bm-wordmark]:hidden sm:[&_.bm-wordmark]:flex"
            />
          </div>

          <nav
            aria-label="Nawigacja sekcji proktologii"
            className="hidden items-center gap-4 text-xs font-semibold text-[#cbece7]/90 lg:flex"
          >
            <a href="#gospodarz-jan-bujok" className="rounded-lg px-2.5 py-2 transition hover:bg-white/5 hover:text-white">
              Dr Jan Bujok
            </a>
            <a href="#jak-wyglada-wizyta" className="rounded-lg px-2.5 py-2 transition hover:bg-white/5 hover:text-white">
              Jak wygląda wizyta
            </a>
            <a href="#czym-sie-zajmujemy" className="rounded-lg px-2.5 py-2 transition hover:bg-white/5 hover:text-white">
              Czym się zajmujemy
            </a>
            <a href="#lokalizacja-dojazd" className="rounded-lg px-2.5 py-2 transition hover:bg-white/5 hover:text-white">
              Jak trafić
            </a>
            <a href="#opinie-pacjentow" className="rounded-lg px-2.5 py-2 transition hover:bg-white/5 hover:text-white">
              Opinie
            </a>
            <a href="#cennik-leczenia" className="rounded-lg px-2.5 py-2 transition hover:bg-white/5 hover:text-white">
              Ceny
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
              className="prok-glow-pill is-primary whitespace-nowrap shrink-0 !min-h-[40px] sm:!min-h-[46px] !px-3.5 sm:!px-5 !py-2 !text-xs sm:!text-[13px] !font-bold"
            >
              <span className="hidden sm:inline">Umów konsultację</span>
              <span className="sm:hidden">Umów wizytę</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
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
                <span>01 · W CZYM MOGĘ DZIŚ POMÓC? · PROKTOLOGIA</span>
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
                <a href="#gospodarz-jan-bujok" className="prok-glow-pill prok-lp-cta-btn">
                  <span>Poznaj lekarza prowadzącego</span>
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

                <div className="space-y-2.5 pt-1">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#98efe4]">
                    {activeSymptom.clarifierQuestion}
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {activeSymptom.clarifierOptions.map((optText, idx) => {
                      const checked = clarifierIndex === idx;
                      return (
                        <button
                          key={optText}
                          type="button"
                          onClick={() => handleSelectClarifier(idx)}
                          className={`min-h-[54px] rounded-2xl border px-4 py-3 text-left text-sm font-bold transition cursor-pointer flex items-center justify-between gap-2 ${
                            checked
                              ? 'border-2 border-[#8cf7e8] bg-[#164e59] text-white'
                              : 'border-[#9be4de]/30 bg-[#05161a]/90 text-[#eef8f7] hover:border-[#8cf7e8]/65'
                          }`}
                        >
                          <span>{optText}</span>
                          {checked && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8cf7e8]" />}
                        </button>
                      );
                    })}
                  </div>
                  <div className="rounded-xl border border-amber-400/40 bg-amber-950/35 px-3.5 py-2.5 text-xs text-amber-100/95">
                    <strong className="text-amber-200">Pilna ocena: </strong>
                    {ALARM_WARNING}
                  </div>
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

      {/* 2. PRZYWITANIE GOSPODARZA — DR JAN BUJOK (przeniesione ze strony MCML) */}
      <LandingSection2DoctorBujok variant="proktologia" nextSectionAnchor="#jak-wyglada-wizyta" />

      {/* 3. JAK WYGLĄDA WIZYTA KROK PO KROKU */}
      <LandingSection3HowVisitLooks variant="proktologia" />

      {/* 4. CZYM SIĘ ZAJMUJEMY (krótko, duże przyciski pod telefon + najczęstsze pytania) */}
      <LandingSection4ProfessionalSummary
        variant="proktologia"
        extraChildren={
          <div className="space-y-4 pt-4">
            <SafetyClearanceShield specialty="proktologia" compact />
            <div className="grid gap-3.5 md:grid-cols-2">
              {FAQ_ITEMS.slice(0, 4).map((faq, index) => {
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
                      className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="font-serif text-lg font-semibold text-white">
                        {faq.question}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#8cf7e8]/45 bg-[#06181e] text-[#8cf7e8]">
                        {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#8cf7e8]/25 bg-[#05161c]/85 px-5 py-4 rounded-b-2xl">
                        <p className="text-sm sm:text-base leading-relaxed text-[#d7faf4]">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        }
      />

      {/* 5. GDZIE SIĘ ZNAJDUJEMY I JAK DO NAS TRAFIĆ */}
      <LandingSection5Location variant="proktologia" />

      {/* 6. PRZEJRZYSTE CENY LECZENIA */}
      <LandingSection7Pricing variant="proktologia" />

      {/* 7. DRYFUJĄCE OPINIE PACJENTÓW (PRZEDOSTATNIA SEKCJA) */}
      <LandingSection6FloatingReviews variant="proktologia" />

      {/* STOPKA — FORMULARZ KONTAKTOWY, ZAPIS ONLINE I ZAPŁATA ONLINE */}
      <LandingFooterContactBookPay
        variant="proktologia"
        defaultServiceId="srv-konsultacja-proktologiczna"
        defaultServiceName="Konsultacja proktologiczna"
        defaultPriceGrosze={40000}
        prefilledTopic={note}
      />
    </div>
  );
}
