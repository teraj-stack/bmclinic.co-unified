'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import { INTERACTIVE_GUIDES } from '@/lib/interactiveGuidesData';
import { POST_OP_PROCEDURES } from '@/lib/postOpRecommendationsData';
import {
  Activity,
  ArrowRight,
  ClipboardCheck,
  Download,
  ExternalLink,
  HeartPulse,
  HelpCircle,
  Layers,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';

type WiedzaZone = 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka';
type WiedzaType = 'przewodniki' | 'edukacja' | 'przygotowanie' | 'zalecenia';

interface KnowledgeItem {
  id: string;
  zone: WiedzaZone;
  type: Exclude<WiedzaType, 'przewodniki'>;
  badge: string;
  title: string;
  desc: string;
  href: string;
  externalMcml?: boolean;
  specialtyHref: string;
  specialtyLabel: string;
}

const THEMATIC_ZONES: Array<{
  id: WiedzaZone;
  number: string;
  title: string;
  subtitle: string;
  href: string;
}> = [
  {
    id: 'proktologia',
    number: '01',
    title: 'Proktologia',
    subtitle: 'Hemoroidy, szczelina, FiLaC, SiLaC, mikrobiom jelit',
    href: '/uslugi/proktologia',
  },
  {
    id: 'flebologia',
    number: '02',
    title: 'Flebologia',
    subtitle: 'Żylaki EVLT, pajączki CLaCS, USG Doppler, skleroterapia',
    href: '/uslugi/zylaki-naczynka',
  },
  {
    id: 'chirurgia',
    number: '03',
    title: 'Chirurgia Ogólna',
    subtitle: 'Wrastający paznokieć, znamiona, rany i chirurgia 1-dnia',
    href: '/uslugi/chirurgia-ogolna',
  },
  {
    id: 'estetyka',
    number: '04',
    title: 'Medycyna Estetyczna & Lasery',
    subtitle: 'Bezpieczne lasery, zabiegi estetyczne, artykuły i FAQ',
    href: '/medycyna-estetyczna',
  },
];

const KNOWLEDGE_ITEMS: KnowledgeItem[] = [
  // Strefa 1: Proktologia — 6 zredagowanych artykułów BM Clinic
  {
    id: 'proktologia-lhp',
    zone: 'proktologia',
    type: 'edukacja',
    badge: 'Proktologia · 01 Laser LHP',
    title: 'Laserowy zabieg LHP na hemoroidy',
    desc: 'Współczesne leczenie bez skalpela: skąd się biorą objawy hemoroidów, dlaczego laser LHP działa tak dobrze oraz bezpieczne gojenie bez szwów.',
    href: '/blog/proktologia-hemoroidy-i-proktologia-laserowa-prosty-przewodnik',
    externalMcml: false,
    specialtyHref: '/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'proktologia-diagnostyka-wizyta',
    zone: 'proktologia',
    type: 'edukacja',
    badge: 'Proktologia · 02 Diagnostyka',
    title: 'Diagnostyka i komfort pacjenta — Pierwsza wizyta u proktologa',
    desc: 'Najważniejsza zasada: badanie nie ma prawa boleć (zawsze tylko do granicy bólu). Jak oswoić lęk przed pierwszą wizytą, rola badań obrazowych (USG przezrektalne) i bezpieczne gojenie.',
    href: '/blog/proktologia-wizyta-bez-stresu-czy-boli-i-lewatywa',
    externalMcml: false,
    specialtyHref: '/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'przetoka-okoloodbytnicza-nowy',
    zone: 'proktologia',
    type: 'edukacja',
    badge: 'Proktologia · 03 Przetoki',
    title: 'Przetoki okołoodbytnicze',
    desc: 'Rola USG przezrektalnego bez zbędnej zwłoki, doświadczenie lekarza i bezpieczeństwo zwieraczy, dlaczego przetoka nie goi się sama oraz opieka pozabiegowa.',
    href: '/blog/proktologia-przetoka-okoloodbytnicza-objawy-laser-gojenie-koszt',
    externalMcml: false,
    specialtyHref: '/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'proktologia-plastyka-faldy',
    zone: 'proktologia',
    type: 'edukacja',
    badge: 'Proktologia · 04 Plastyka laserowa',
    title: 'Plastyka okolicy odbytu (usuwanie fałdów okołoodbytniczych)',
    desc: 'Prekursorskie doświadczenie BM Clinic od 2017 roku: klinowe usunięcie fałdów laserem bez szwów, niewidoczna lokalizacja i 1–2 dni rekonwalescencji.',
    href: '/blog/proktologia-plastyka-okolicy-odbytu-faldy-laserowo',
    externalMcml: false,
    specialtyHref: '/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'proktologia-mikrobiota-maslan',
    zone: 'proktologia',
    type: 'edukacja',
    badge: 'Proktologia · 05 Mikrobiota',
    title: 'Mikrobiota jelitowa i maślan – jak żywić swój wewnętrzny zespół',
    desc: 'Jak żywić mikrobiotę jelitową i wspierać produkcję kwasu masłowego: bakterie glebowe, kiszone buraki na początek oraz rola jogurtu naturalnego.',
    href: '/blog/proktologia-kogo-karmisz-przy-obiedzie-bakterie-jelitowe',
    externalMcml: false,
    specialtyHref: '/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'proktologia-zaparcia-fizjologia',
    zone: 'proktologia',
    type: 'edukacja',
    badge: 'Proktologia · 06 Fizjologia',
    title: 'Zaparcia, woda i ruch – jak fizjologia pomaga jelitom',
    desc: 'Błędne koło bólu i napięcia mięśni dna miednicy oraz jak przerwać ten mechanizm dzięki nawodnieniu i wsparciu farmakologicznemu.',
    href: '/blog/proktologia-zaparcia-woda-ruch-wyproznienia',
    externalMcml: false,
    specialtyHref: '/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },

  // Strefa 2: Flebologia — 3 pierwsze zredagowane artykuły BM Clinic
  {
    id: 'flebologia-clacs-pajaczki',
    zone: 'flebologia',
    type: 'edukacja',
    badge: 'Flebologia · 01 Terapia CLaCS',
    title: 'Terapia CLaCS – precyzyjne usuwanie pajączków wokół kolan',
    desc: 'Dwuetapowe leczenie pajączków wokół kolan: skleroterapia, precyzyjny laser o mniejszej mocy i chłodzenie zimnym powietrzem oraz planowanie zabiegów przed wiosną.',
    href: '/blog/flebologia-clacs-usuwanie-pajaczkow',
    externalMcml: false,
    specialtyHref: '/flebologia',
    specialtyLabel: 'Strefa Flebologii',
  },
  {
    id: 'flebologia-usg-doppler-dwa-oblicza',
    zone: 'flebologia',
    type: 'edukacja',
    badge: 'Flebologia · 02 USG Doppler',
    title: 'USG Doppler w chorobach żył – od kwalifikacji na zabieg po ratowanie życia',
    desc: 'Dwa oblicza badania USG Doppler w flebologii: wygodna zdalna kwalifikacja do leczenia żylaków oraz pilna diagnostyka zakrzepicy w stanach nagłych.',
    href: '/blog/flebologia-usg-doppler-evlt-clacs-poradnik-pacjenta',
    externalMcml: false,
    specialtyHref: '/flebologia',
    specialtyLabel: 'Strefa Flebologii',
  },
  {
    id: 'flebologia-evlt-zylaki',
    zone: 'flebologia',
    type: 'edukacja',
    badge: 'Flebologia · 03 Zabieg EVLT',
    title: 'Zabieg EVLT – minimalnie inwazyjne laserowe leczenie żylaków',
    desc: 'Alternatywa dla tradycyjnej operacji żylaków bez nacięć, szwów i hospitalizacji: spacer do domu od razu po zabiegu oraz indywidualne zalecenia co do pończochy uciskowej.',
    href: '/blog/flebologia-evlt-laserowe-leczenie-zylakow',
    externalMcml: false,
    specialtyHref: '/flebologia',
    specialtyLabel: 'Strefa Flebologii',
  },
  {
    id: 'flebologia-ponczocha-uciskowa-pomiary',
    zone: 'flebologia',
    type: 'edukacja',
    badge: 'Flebologia · 04 Kompresjoterapia',
    title: 'Jak prawidłowo dobrać pończochę uciskową – schemat pomiarów nogi krok po kroku',
    desc: 'Interaktywny schemat dokładnych wysokości pomiaru nogi (standard RAL-GZ 387: cB, cB1, cC, cD, cE, cF, cG oraz długości lD i lG) i karta porannych wymiarów.',
    href: '/blog/flebologia-jak-dobrac-ponczoche-uciskowa-pomiary-nogi',
    externalMcml: false,
    specialtyHref: '/flebologia',
    specialtyLabel: 'Strefa Flebologii',
  },

  // Strefa 3: Chirurgia Ogólna — 6 zredagowanych artykułów BM Clinic
  {
    id: 'chirurgia-wrastajacy-paznokiec',
    zone: 'chirurgia',
    type: 'edukacja',
    badge: 'Chirurgia · 01 Wrastający paznokieć',
    title: 'Wrastający paznokieć – laserowa ablacja macierzy zamiast bólu',
    desc: 'Bezbolesne znieczulenie przewodowe palca i laserowe opracowanie fragmentu macierzy bez zrywania całej płytki — koniec z bólem i nawrotami.',
    href: '/blog/chirurgia-wrastajacy-paznokiec-laserowa-ablacja-macierzy',
    externalMcml: false,
    specialtyHref: '/uslugi/chirurgia-ogolna',
    specialtyLabel: 'Strefa Chirurgii',
  },
  {
    id: 'chirurgia-znamiona-dermatoskopia',
    zone: 'chirurgia',
    type: 'edukacja',
    badge: 'Chirurgia · 02 Dermatoskopia',
    title: 'Znamiona i zmiany skórne – bezpieczeństwo, dermatoskopia i usunięcie w jednej wizycie',
    desc: 'Badanie dermatoskopowe, natychmiastowa kwalifikacja oraz usunięcie zmian laserem lub chirurgicznie z histopatologią za jednym razem.',
    href: '/blog/chirurgia-znamiona-i-zmiany-skorne-dermatoskopia-i-usuniecie',
    externalMcml: false,
    specialtyHref: '/uslugi/chirurgia-ogolna',
    specialtyLabel: 'Strefa Chirurgii',
  },
  {
    id: 'chirurgia-kaszak-tluszczak',
    zone: 'chirurgia',
    type: 'edukacja',
    badge: 'Chirurgia · 03 Guzek pod skórą',
    title: 'Kaszak i tłuszczak – guzek pod skórą: kiedy usunąć i dlaczego ważna jest torebka',
    desc: 'Czym różni się tłuszczak od kaszaka, dlaczego wyciskanie prowadzi do stanu zapalnego oraz jak wyłuszczenie z torebką zapobiega nawrotom.',
    href: '/blog/chirurgia-kaszak-i-tluszczak-guzek-pod-skora-usuwanie',
    externalMcml: false,
    specialtyHref: '/uslugi/chirurgia-ogolna',
    specialtyLabel: 'Strefa Chirurgii',
  },
  {
    id: 'chirurgia-ropien-zastrzal',
    zone: 'chirurgia',
    type: 'edukacja',
    badge: 'Chirurgia · 04 Pilna pomoc',
    title: 'Ropień, zastrzał i zakażony kaszak – pilna pomoc przynosząca ulgę',
    desc: 'Dlaczego sam antybiotyk lub maść nie wystarczą i jak bezbolesne nacięcie oraz ewakuacja treści ropnej przynoszą natychmiastową ulgę.',
    href: '/blog/chirurgia-ropien-zastrzal-zakazony-kaszak-pilna-pomoc',
    externalMcml: false,
    specialtyHref: '/uslugi/chirurgia-ogolna',
    specialtyLabel: 'Strefa Chirurgii',
  },
  {
    id: 'chirurgia-leczenie-ran',
    zone: 'chirurgia',
    type: 'edukacja',
    badge: 'Chirurgia · 05 Ambulatorium Ran',
    title: 'Leczenie ran ostrych i trudno gojących się – dlaczego potrzebujesz chirurga',
    desc: 'Chirurgiczne oczyszczenie rany, dobór nowoczesnych opatrunków aktywnych oraz szybka reakcja zespołu w aplikacji Bezpieczne gojenie.',
    href: '/blog/chirurgia-leczenie-ran-ostrych-i-trudno-gojacych-sie',
    externalMcml: false,
    specialtyHref: '/uslugi/chirurgia-ogolna',
    specialtyLabel: 'Strefa Chirurgii',
  },
  {
    id: 'chirurgia-rana-oparzeniowa',
    zone: 'chirurgia',
    type: 'edukacja',
    badge: 'Chirurgia · 06 Oparzenia',
    title: 'Leczenie rany oparzeniowej – prewencja blizn i przykurczów',
    desc: 'Prowadzenie naskórkowania w ambulatorium oraz wczesna terapia laserowa ograniczająca ryzyko blizn przerostowych, keloidów i przykurczów.',
    href: '/blog/chirurgia-leczenie-rany-oparzeniowej-prewencja-blizn-i-przykurczow',
    externalMcml: false,
    specialtyHref: '/uslugi/chirurgia-ogolna',
    specialtyLabel: 'Strefa Chirurgii',
  },

  // Strefa 4: Laseroterapia, Gojenie i Ogólne Materiały Pacjenta
  {
    id: 'edukacja-wizyta',
    zone: 'estetyka',
    type: 'edukacja',
    badge: 'Edukacja · Infografika',
    title: 'Dlaczego edukacja przed wizytą jest kluczowa?',
    desc: 'Jak rzetelne materiały zmniejszają stres i pozwalają skupić rozmowę na konkretnych rozwiązaniach.',
    href: '/mcml/dla-pacjenta/edukacja?strefa=pacjent',
    externalMcml: true,
    specialtyHref: '/rezerwacja',
    specialtyLabel: 'Umów wizytę',
  },
  {
    id: 'faq-pacjenta-estetyka',
    zone: 'estetyka',
    type: 'edukacja',
    badge: 'Medycyna estetyczna · FAQ',
    title: 'Najczęstsze pytania: Medycyna estetyczna (FAQ)',
    desc: 'Kwalifikacja laserowa, fotoprotekcja SPF 50+ i gojenie skóry — pytania wyłącznie z gabinetu estetyki.',
    href: '/faq?dziedzina=medycyna-estetyczna',
    externalMcml: false,
    specialtyHref: '/faq?dziedzina=medycyna-estetyczna',
    specialtyLabel: 'FAQ Estetyki',
  },
];

const CONSENT_FORMS: Array<{
  zone: WiedzaZone;
  code: string;
  title: string;
  href: string;
}> = [
  { zone: 'proktologia', code: 'P01', title: 'Badanie proktologiczne i anoskopia', href: '/dokumenty/zgody/P01_zgoda_BM_Clinic.docx' },
  { zone: 'proktologia', code: 'P02', title: 'Podwiązanie hemoroidów opaskami (RBL)', href: '/dokumenty/zgody/P02_zgoda_BM_Clinic.docx' },
  { zone: 'proktologia', code: 'P03', title: 'Laserowe leczenie hemoroidów (LHP)', href: '/dokumenty/zgody/P03_zgoda_BM_Clinic.docx' },
  { zone: 'proktologia', code: 'P04', title: 'Laserowe leczenie przetoki okołoodbytniczej (FiLaC)', href: '/dokumenty/zgody/P04_zgoda_BM_Clinic.docx' },
  { zone: 'proktologia', code: 'P05', title: 'Leczenie szczeliny odbytu toksyną botulinową', href: '/dokumenty/zgody/P05_zgoda_BM_Clinic.docx' },
  { zone: 'proktologia', code: 'P06', title: 'Usunięcie fałdów okołoodbytniczych', href: '/dokumenty/zgody/P06_zgoda_BM_Clinic.docx' },
  { zone: 'proktologia', code: 'P07', title: 'Skleroterapia guzków krwawniczych (hemoroidów)', href: '/dokumenty/zgody/P07_zgoda_BM_Clinic.docx' },
  { zone: 'proktologia', code: 'P08', title: 'Laserowe leczenie szczeliny odbytu', href: '/dokumenty/zgody/P08_zgoda_BM_Clinic.docx' },
  { zone: 'flebologia', code: 'F01', title: 'Endowenozna ablacja laserowa żyły (EVLA / EVLT)', href: '/dokumenty/zgody/F01_zgoda_BM_Clinic.docx' },
  { zone: 'flebologia', code: 'F02', title: 'Skleroterapia żylaków i naczynek', href: '/dokumenty/zgody/F02_zgoda_BM_Clinic.docx' },
  { zone: 'flebologia', code: 'F03', title: 'Laserowe zamykanie pajączków i naczynek', href: '/dokumenty/zgody/F03_zgoda_BM_Clinic.docx' },
  { zone: 'flebologia', code: 'Z01', title: 'Obliteracja — technika i obszar określane przez lekarza', href: '/dokumenty/zgody/Z01_zgoda_BM_Clinic.docx' },
  { zone: 'chirurgia', code: 'C01', title: 'Usunięcie zmiany skórnej lub podskórnej', href: '/dokumenty/zgody/C01_zgoda_BM_Clinic.docx' },
  { zone: 'chirurgia', code: 'C02', title: 'Leczenie wrastającego paznokcia', href: '/dokumenty/zgody/C02_zgoda_BM_Clinic.docx' },
  { zone: 'chirurgia', code: 'C03', title: 'Chirurgiczne opracowanie rany', href: '/dokumenty/zgody/C03_zgoda_BM_Clinic.docx' },
  { zone: 'chirurgia', code: 'C04', title: 'Zabieg chirurgiczny w znieczuleniu miejscowym — zakres indywidualny', href: '/dokumenty/zgody/C04_zgoda_BM_Clinic.docx' },
  { zone: 'estetyka', code: 'E01', title: 'Laseroterapia skóry (Tulowy 1927 nm / Er:Glass / PicoKing / Nd:YAG / Carbon Peel)', href: '/dokumenty/zgody/E01_zgoda_BM_Clinic.docx' },
  { zone: 'estetyka', code: 'E02', title: 'Radiofrekwencja mikroigłowa (Virtue RF) i lifting HIFU (SMAS)', href: '/dokumenty/zgody/E02_zgoda_BM_Clinic.docx' },
  { zone: 'estetyka', code: 'E03', title: 'Terapia IPL, fotobiomodulacja LED i Zimna Plazma Atmosferyczna (CAP)', href: '/dokumenty/zgody/E03_zgoda_BM_Clinic.docx' },
  { zone: 'estetyka', code: 'E04', title: 'Neuromodulacja toksyną botulinową (estetyka/bruksizm/nadpotliwość)', href: '/dokumenty/zgody/E04_zgoda_BM_Clinic.docx' },
  { zone: 'estetyka', code: 'E05', title: 'Mezoterapia igłowa, biostymulatory tkankowe i wypełniacze (kwas hialuronowy)', href: '/dokumenty/zgody/E05_zgoda_BM_Clinic.docx' },
  { zone: 'estetyka', code: 'E06', title: 'Modelowanie sylwetki i stymulacja HIFEM + EMS + RF (RenaSculpt)', href: '/dokumenty/zgody/E06_zgoda_BM_Clinic.docx' },
];

const TYPE_TABS: Array<{ id: WiedzaType; label: string }> = [
  { id: 'przewodniki', label: 'Interaktywne Przewodniki & Schematy' },
  { id: 'edukacja', label: 'Edukacja & Artykuły' },
  { id: 'przygotowanie', label: 'Przygotowanie przed zabiegiem' },
  { id: 'zalecenia', label: 'Zalecenia po zabiegu' },
];

export default function WiedzaMcmlClient() {
  const [zone, setZone] = useState<WiedzaZone>('proktologia');
  const [tab, setTab] = useState<WiedzaType>('przewodniki');
  const [query, setQuery] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState<string>('');

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = (params.get('strefa') || params.get('dziedzina') || '').trim().toLowerCase();
      if (raw === 'proktologia') setZone('proktologia');
      else if (raw === 'flebologia' || raw === 'zylaki-naczynka') setZone('flebologia');
      else if (raw === 'chirurgia' || raw === 'chirurgia-ogolna') setZone('chirurgia');
      else if (raw === 'estetyka' || raw === 'medycyna-estetyczna') setZone('estetyka');
    } catch {
      // ignore
    }
  }, []);

  const selectZone = (next: WiedzaZone) => {
    setZone(next);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('strefa', next);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore
    }
  };

  const blogZoneHref =
    zone === 'estetyka'
      ? '/blog/medycyna-estetyczna'
      : zone === 'chirurgia'
        ? '/blog/chirurgia-ogolna'
        : `/blog/${zone}`;

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KNOWLEDGE_ITEMS.filter((item) => {
      const zoneOk = item.zone === zone;
      const typeOk = tab === 'przewodniki' ? true : item.type === tab;
      const qOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q);
      return zoneOk && typeOk && qOk;
    });
  }, [zone, tab, query]);

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INTERACTIVE_GUIDES.filter((g) => {
      if (g.isPostOpRecommendation) return false;
      const zoneOk = g.zone === zone;
      const qOk =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.tag.toLowerCase().includes(q) ||
        g.subtitle.toLowerCase().includes(q);
      return zoneOk && qOk;
    });
  }, [zone, query]);

  const filteredConsents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CONSENT_FORMS.filter((c) => {
      if (c.zone !== zone) return false;
      if (!q) return true;
      return c.title.toLowerCase().includes(q) || c.code.toLowerCase().includes(q);
    });
  }, [zone, query]);

  const filteredPostOpArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POST_OP_PROCEDURES.filter((d) => {
      if (d.zone !== zone) return false;
      if (!q) return true;
      return (
        d.title.toLowerCase().includes(q) ||
        d.shortTitle.toLowerCase().includes(q) ||
        d.subtitle.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q)
      );
    });
  }, [zone, query]);

  return (
    <div className="space-y-8">
      {/* Header Hero — Pearl-Ice Neumorphism & Cobalt Tactile UI */}
      <section className="strefa-pearl-card rounded-[28px] p-7 sm:p-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BujokMonogramLogo variant="light" size="md" showWordmark={false} />
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50/90 border border-blue-200/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">
                Strefa Pacjenta · 4 Strefy Tematyczne · Baza Wiedzy
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <Link href={blogZoneHref} className="strefa-pearl-pill rounded-[15px] px-5 py-3 font-semibold">
              Artykuły i Blog Medyczny →
            </Link>
            <Link href={`/faq?dziedzina=${zone === 'estetyka' ? 'medycyna-estetyczna' : zone}`} className="strefa-pearl-pill rounded-[15px] px-5 py-3 font-semibold">
              <HelpCircle className="inline h-3.5 w-3.5 mr-1 text-[#2563eb]" />
              FAQ Pacjenta
            </Link>
          </div>
        </div>

        <div className="max-w-3xl space-y-2.5">
          <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-semibold text-[#0c1324] leading-tight tracking-tight">
            Wiedza, Edukacja i Materiały dla Pacjenta
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#46536e]">
            Wybierz jedną z czterech wydzielonych stref tematycznych — Proktologię, Flebologię, Chirurgię Ogólną lub Laseroterapię i Gojenie — aby szybko przejść do interaktywnych przewodników ze schematami, artykułów, testów oraz dokumentów zgód dopasowanych do Twojego leczenia.
          </p>
        </div>

        {/* 4 Thematic Zone Hub Cards */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 pt-1">
          {THEMATIC_ZONES.map((z) => {
            const isSelected = zone === z.id;
            return (
              <button
                key={z.id}
                type="button"
                onClick={() => selectZone(z.id)}
                className={`text-left rounded-[16px] p-5 min-h-[104px] flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'strefa-cobalt-cta'
                    : 'strefa-pearl-pill'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-[0.18em] ${
                      isSelected ? 'text-blue-100' : 'text-[#2563eb]'
                    }`}
                  >
                    Strefa {z.number}
                  </span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 ${
                      isSelected ? 'text-white' : 'text-[#2563eb]'
                    }`}
                  />
                </div>
                <div>
                  <div className="text-sm font-bold leading-snug">{z.title}</div>
                  <div
                    className={`mt-1 text-[11px] leading-snug ${
                      isSelected ? 'text-blue-50/90' : 'text-[#46536e]'
                    }`}
                  >
                    {z.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Search + Blog CTA */}
        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <label className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Szukaj w strefie pacjenta (np. EVLT, CLaCS, pajączki, hemoroidy, przygotowanie, gojenie)..."
              className="strefa-pearl-input w-full rounded-2xl py-3 pl-11 pr-4 text-sm placeholder:text-[#64748b] focus:outline-none"
            />
          </label>
          <Link
            href={blogZoneHref}
            className="strefa-cobalt-cta inline-flex rounded-[15px] items-center justify-center gap-2.5 rounded-full px-5 py-3 text-xs font-bold shrink-0"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Artykuły Medyczne tej Strefy</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </section>

      {/* Grafika Mikrobiomu Jelita — spójna perłowa karta */}
      {zone === 'proktologia' && (
        <section className="strefa-pearl-card overflow-hidden rounded-[26px] p-6 sm:p-7">
          <div className="grid items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-4 strefa-pearl-subcard flex items-center justify-center rounded-2xl p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/mikrobiom-jelito.jpg"
                alt="Przekrój jelita grubego z mikrobiomem jelitowym — BM Clinic Wiedza"
                className="max-h-56 w-auto rounded-xl object-contain"
              />
            </div>
            <div className="md:col-span-8 space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">
                Strefa 01 · Proktologia &amp; Mikrobiom
              </span>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold text-[#0c1324]">
                Mikrobiom jelita grubego a przewlekłe dolegliwości proktologiczne
              </h2>
              <p className="text-sm leading-relaxed text-[#46536e]">
                Przekrój anatomiczny okrężnicy z florą bakteryjną przygotowany jako ilustracja przewodnia działu edukacyjnego w Strefie Proktologii (wpływ mikrobioty na barierę śluzówkową, rytm wypróżnień i gojenie).
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/uslugi/proktologia"
                  className="strefa-cobalt-cta inline-flex rounded-[15px] items-center gap-2 rounded-full px-4 py-2 text-xs font-bold"
                >
                  <span>Strefa Proktologii</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/blog/proktologia-kogo-karmisz-przy-obiedzie-bakterie-jelitowe"
                  className="strefa-pearl-pill inline-flex rounded-[15px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
                >
                  Czytaj artykuł o mikrobiomie →
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Thematic Zone + Material Type Filter Pills */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {THEMATIC_ZONES.map((z) => (
            <button
              key={z.id}
              type="button"
              onClick={() => setZone(z.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold ${
                zone === z.id ? 'strefa-cobalt-cta' : 'strefa-pearl-pill'
              }`}
            >
              {z.number}. {z.title}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {TYPE_TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-full px-5 py-3 text-xs font-semibold ${
                  active ? 'strefa-cobalt-cta' : 'strefa-pearl-pill'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Inline Live Reader Drawer */}
      {previewUrl && (
        <section className="strefa-pearl-card rounded-[24px] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#c5d4ee]/60 px-5 py-3.5 bg-white/60">
            <div className="text-xs font-bold text-[#1d4ed8]">
              Czytnik Strefy Pacjenta · <span className="text-[#0c1324]">{previewTitle}</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="strefa-pearl-pill inline-flex rounded-[15px] items-center gap-1 rounded-full px-5 py-3 text-xs font-semibold"
              >
                Otwórz na pełnym ekranie <ExternalLink className="h-3 w-3" />
              </a>
              <button
                type="button"
                onClick={() => setPreviewUrl(null)}
                className="strefa-cobalt-cta rounded-full px-5 py-3 text-xs font-bold"
              >
                Zamknij ✕
              </button>
            </div>
          </div>
          <iframe
            src={previewUrl}
            title={previewTitle}
            className="w-full h-[70vh] min-h-[540px] border-0 bg-white"
          />
        </section>
      )}

      {/* Knowledge Cards */}
      {filteredItems.length > 0 && (
        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="strefa-pearl-card rounded-[24px] p-5 flex flex-col justify-between gap-4 transition hover:-translate-y-0.5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1d4ed8]">
                    {item.zone === 'proktologia' && <Activity className="h-3 w-3" />}
                    {item.zone === 'flebologia' && <HeartPulse className="h-3 w-3" />}
                    {item.zone === 'chirurgia' && <Stethoscope className="h-3 w-3" />}
                    {item.zone === 'estetyka' && <ClipboardCheck className="h-3 w-3" />}
                    {item.badge}
                  </span>
                </div>
                <h2 className="text-lg font-semibold text-[#0c1324] leading-snug">{item.title}</h2>
                <p className="text-xs leading-relaxed text-[#46536e]">{item.desc}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#c5d4ee]/60">
                {item.externalMcml ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewUrl(item.href);
                        setPreviewTitle(item.title);
                      }}
                      className="strefa-cobalt-cta inline-flex rounded-[15px] items-center gap-1.5 rounded-full px-5 py-3 text-[11px] font-bold"
                    >
                      <span>Otwórz tutaj</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                    <a
                      href={item.href}
                      className="strefa-pearl-pill inline-flex rounded-[15px] items-center gap-1 rounded-full px-5 py-3 text-[11px] font-semibold"
                    >
                      Pełny widok ↗
                    </a>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="strefa-cobalt-cta inline-flex rounded-[15px] items-center gap-1.5 rounded-full px-5 py-3 text-[11px] font-bold"
                  >
                    <span>
                      {item.href.startsWith('/blog/')
                        ? 'Czytaj artykuł'
                        : item.href.startsWith('/przewodniki/')
                          ? 'Otwórz zalecenia'
                          : 'Otwórz aplikację'}
                    </span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
                <Link
                  href={item.specialtyHref}
                  className="strefa-pearl-pill ml-auto rounded-full px-5 py-3 text-[11px] font-semibold"
                >
                  {item.specialtyLabel}
                </Link>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* Interaktywne Przewodniki i Schematy z opcją zapisu na profilu pacjenta (ukryte dla proktologii na czas publikacji samych 4 artykułów) */}
      {zone !== 'proktologia' && zone !== 'flebologia' && (tab === 'przewodniki' || tab === 'edukacja') && filteredGuides.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="strefa-pearl-emblem flex h-9 w-9 items-center justify-center rounded-xl">
                <Layers className="h-4 w-4 text-[#2563eb]" />
              </div>
              <div>
                <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#0c1324]">
                  Interaktywne Przewodniki i Schematy
                </h2>
                <p className="text-xs text-[#5b6987]">
                  Szybkie, lekkie podstrony z animowanymi schematami, interaktywnymi przyciskami i zapisem na Twoim profilu w Strefie Pacjenta.
                </p>
              </div>
            </div>
            <Link
              href={blogZoneHref}
              className="strefa-pearl-pill rounded-[15px] px-4 py-2 text-xs font-semibold"
            >
              Artykuły Bloga tej Strefy →
            </Link>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/przewodniki/${guide.slug}`}
                className="strefa-pearl-subcard group rounded-2xl p-5 flex flex-col justify-between gap-4 transition hover:-translate-y-0.5 hover:border-blue-300"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#2563eb]">
                      {guide.tag}
                    </span>
                    <span className="rounded-full bg-blue-50 border border-blue-200/80 px-2 py-0.5 text-[10px] font-semibold text-[#1d4ed8]">
                      {guide.readTime}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-[#0c1324] group-hover:text-[#1d4ed8] transition leading-snug">
                    {guide.title}
                  </div>
                  <p className="text-xs text-[#46536e] leading-relaxed line-clamp-2">
                    {guide.subtitle}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-200/70 pt-3">
                  <span className="text-[11px] font-semibold text-[#1d4ed8]">
                    {guide.steps.length} interaktywne etapy · zapis na profilu
                  </span>
                  <span className="strefa-cobalt-cta inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-bold">
                    <span>Otwórz schemat</span>
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Chronione interaktywne artykuły z zaleceniami pozabiegowymi (wyłącznie online, bez pobierania DOCX) */}
      {(tab === 'przewodniki' || tab === 'zalecenia') && filteredPostOpArticles.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="strefa-pearl-emblem flex h-9 w-9 items-center justify-center rounded-xl shrink-0">
                <ShieldCheck className="h-4 w-4 text-[#2563eb]" />
              </div>
              <div>
                <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#0c1324]">
                  Zalecenia pozabiegowe dla konkretnych zabiegów ({filteredPostOpArticles.length})
                </h2>
                <p className="text-xs text-[#5b6987]">
                  Autorskie artykuły i checklisty BM Clinic dostępne wyłącznie w interaktywnym trybie online — kliknij swój zabieg, aby otworzyć plan gojenia.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50/90 px-3 py-1.5 text-[11px] font-semibold text-[#1d4ed8]">
              <Lock className="h-3.5 w-3.5" />
              Chroniona treść online · bez pobierania
            </span>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPostOpArticles.map((d) => (
              <Link
                key={d.slug}
                href={`/przewodniki/${d.slug}`}
                className="strefa-pearl-subcard group rounded-2xl p-5 flex flex-col justify-between gap-4 transition hover:-translate-y-0.5 hover:border-blue-300"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#2563eb]">
                      {d.code} · Zalecenia po zabiegu
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 border border-blue-200/80 px-2 py-0.5 text-[10px] font-semibold text-[#1d4ed8]">
                      <Lock className="h-2.5 w-2.5" />
                      Online
                    </span>
                  </div>
                  <div className="text-sm font-bold text-[#0c1324] group-hover:text-[#1d4ed8] transition leading-snug">
                    {d.shortTitle}
                  </div>
                  <p className="text-xs leading-relaxed text-[#46536e] line-clamp-2">
                    {d.subtitle}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-200/70 pt-3">
                  <span className="text-[11px] font-semibold text-[#1d4ed8]">
                    {d.steps.length} etapy · checklista ({d.checklist.length})
                  </span>
                  <span className="strefa-cobalt-cta inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-bold text-white">
                    <span>Otwórz zalecenia</span>
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Consent DOCX Downloads (P01-P08, F01-F03, Z01, C01-C04, E01-E06) */}
      {(tab === 'przewodniki' || tab === 'przygotowanie') && filteredConsents.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="strefa-pearl-emblem flex h-9 w-9 items-center justify-center rounded-xl">
                <ClipboardCheck className="h-4 w-4 text-[#2563eb]" />
              </div>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#0c1324]">
                Świadome zgody przedzabiegowe (DOCX)
              </h2>
            </div>
            <a
              href="/dokumenty/zgody/BM_Clinic_Zgody_komplet.docx"
              download="BM_Clinic_Zgody_komplet.docx"
              className="strefa-pearl-pill rounded-[15px] px-4 py-2 text-xs font-semibold"
            >
              Pobierz pełny pakiet zgód ↓
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredConsents.map((c) => (
              <a
                key={c.code}
                href={c.href}
                download
                className="strefa-pearl-subcard group rounded-2xl p-4 flex items-center justify-between gap-3 transition hover:-translate-y-0.5"
              >
                <div className="space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#2563eb]">
                    {c.code} · Świadoma zgoda
                  </div>
                  <div className="text-sm font-semibold text-[#0c1324] group-hover:text-[#1d4ed8] transition">
                    {c.title}
                  </div>
                </div>
                <span className="strefa-pearl-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-xl">
                  <Download className="h-4 w-4 text-[#2563eb]" />
                </span>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}