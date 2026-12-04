'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Download,
  ExternalLink,
  FileText,
  HeartPulse,
  Search,
  Sparkles,
  Stethoscope,
} from 'lucide-react';

type WiedzaCategory = 'all' | 'edukacja' | 'flebologia' | 'przygotowanie' | 'zalecenia' | 'pdf';

interface KnowledgeItem {
  id: string;
  category: Exclude<WiedzaCategory, 'all' | 'pdf'>;
  badge: string;
  title: string;
  desc: string;
  mcmlHref: string;
  specialtyHref: string;
  specialtyLabel: string;
}

const KNOWLEDGE_ITEMS: KnowledgeItem[] = [
  // Edukacja & Quizy (kolumna 1 MCML Wiedza + Strefa Pacjenta)
  {
    id: 'quiz-hemoroidy',
    category: 'edukacja',
    badge: 'Quiz · 9 pytań · 2 min',
    title: 'Test ryzyka hemoroidów',
    desc: 'Sprawdź swój profil objawowy w minutę — 3 poziomy oceny i checklista EBM PDF.',
    mcmlHref: '/mcml/dla-pacjenta/quiz-hemoroidy',
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'szczelina-odbytu',
    category: 'edukacja',
    badge: 'Proktologia · MCML',
    title: 'Szczelina odbytu — ostra i przewlekła',
    desc: 'Przyczyny bólu przy wypróżnieniu i ścieżka leczenia od farmakoterapii po metody małoinwazyjne.',
    mcmlHref: '/mcml/leczenie/szczelina',
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'przetoka-filac',
    category: 'edukacja',
    badge: 'Laser 1470 nm · FiLaC',
    title: 'Przetoka odbytu (FiLaC) i Torbiel (SiLaC)',
    desc: 'Zamknięcie kanału przetoki lub zatoki pilonidalnej bez rozległego cięcia i z pełną ochroną zwieraczy.',
    mcmlHref: '/mcml/leczenie/filac',
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'anusitis-faldy-spazm',
    category: 'edukacja',
    badge: 'Proktologia · Edukacja',
    title: 'Anusitis, Fałdy odbytu i Spazm m. łonowo-odbytniczego',
    desc: 'Diagnostyka świądu i pieczenia, kwalifikacja fałdów brzeżnych oraz przewlekły ból dna miednicy.',
    mcmlHref: '/mcml/leczenie/anusitis',
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'ebm-hemoroidy',
    category: 'edukacja',
    badge: 'Kompendium EBM',
    title: 'EBM hemoroidy — czynniki ryzyka i profilaktyka',
    desc: 'Opracowanie oparte na badaniach naukowych dotyczących nawyków jelitowych, diety i prewencji nawrotów.',
    mcmlHref: '/mcml/dla-pacjenta/ebm-hemoroidy',
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'dziennik-hemoroidy',
    category: 'edukacja',
    badge: 'Narzędzie pacjenta',
    title: 'Dziennik objawów przed konsultacją',
    desc: 'Uporządkuj obserwacje dolegliwości przed wizytą u specjalisty — bez zgadywania rozpoznania.',
    mcmlHref: '/mcml/dla-pacjenta/dziennik-hemoroidy',
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'proktolog-faq',
    category: 'edukacja',
    badge: 'Lekarz odpowiada',
    title: 'Hemoroidy i wizyta u proktologa — FAQ',
    desc: 'Najczęstsze pytania o przebieg badania, komfort, prywatność oraz nowoczesne zabiegi.',
    mcmlHref: '/mcml/dla-pacjenta/proktolog-faq',
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'edukacja-wizyta',
    category: 'edukacja',
    badge: 'Infografika',
    title: 'Dlaczego edukacja przed wizytą jest kluczowa?',
    desc: 'Jak rzetelne materiały zmniejszają stres i pozwalają skupić rozmowę na konkretnych rozwiązaniach.',
    mcmlHref: '/mcml/dla-pacjenta/edukacja',
    specialtyHref: '/rezerwacja',
    specialtyLabel: 'Umów wizytę',
  },
  {
    id: 'seks-analny',
    category: 'edukacja',
    badge: 'Artykuł specjalistyczny',
    title: 'Seks analny a hemoroidy — fakty medyczne',
    desc: 'Rzetelne wyjaśnienie anatomii, czynników urazowych, profilaktyki oraz kiedy zgłosić się do lekarza.',
    mcmlHref: '/mcml/wiedza/seks-analny-a-hemoroidy',
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  // Flebologia w Wiedzy (kolumna 1 & 2 MCML Wiedza)
  {
    id: 'pajaczki-przewodnik',
    category: 'flebologia',
    badge: 'Flebologia · Przewodnik',
    title: 'Pajączki naczyniowe i naczynka',
    desc: 'Skąd biorą się pajączki na nogach i jak działa metoda CLaCS łącząca kriochłodzenie, laser i skleroterapię.',
    mcmlHref: '/mcml/dla-pacjenta/pajaczki',
    specialtyHref: '/uslugi/zylaki-naczynka',
    specialtyLabel: 'Strefa Flebologii',
  },
  {
    id: 'ebook-pajaczki',
    category: 'flebologia',
    badge: 'Interaktywny E-book',
    title: 'Pajączki naczyniowe — Przewodnik dla Pacjentki',
    desc: 'Kompletna publikacja o przyczynach niewydolności powierzchownej, USG Doppler i trwałych efektach CLaCS.',
    mcmlHref: '/mcml/dla-pacjenta/ebook-pajaczki',
    specialtyHref: '/uslugi/zylaki-naczynka',
    specialtyLabel: 'Strefa Flebologii',
  },
  {
    id: 'pielegnacja-nog',
    category: 'flebologia',
    badge: 'Rekonwalescencja',
    title: 'Pielęgnacja nóg i ćwiczenia po zabiegu laserowym',
    desc: 'Zalecenia krok po kroku po zabiegach EVLT i CLaCS: pompa kostki, spacery, ochrona skóry przed słońcem.',
    mcmlHref: '/mcml/dla-pacjenta/pielegnacja-nog',
    specialtyHref: '/uslugi/zylaki-naczynka',
    specialtyLabel: 'Strefa Flebologii',
  },
  {
    id: 'profilaktyka-zylakow',
    category: 'flebologia',
    badge: '6 filarów + Test 5 pytań',
    title: 'Profilaktyka żylaków — jak dbać o nogi',
    desc: 'Szybki test ryzyka żylaków, sygnały ostrzegawcze oraz codzienny program aktywujący pompę łydkową.',
    mcmlHref: '/mcml/dla-pacjenta/profilaktyka-zylakow',
    specialtyHref: '/uslugi/zylaki-naczynka',
    specialtyLabel: 'Strefa Flebologii',
  },
  // Przygotowanie przed zabiegiem
  {
    id: 'przyg-evlt',
    category: 'przygotowanie',
    badge: 'Flebologia · Checklista',
    title: 'Przygotowanie do zabiegu EVLT (laser na żylaki)',
    desc: 'Nawodnienie, dokumentacja USG Doppler, wywiad lekowy i zalecenia ubioru przed zamknięciem żylaków.',
    mcmlHref: '/mcml/dla-pacjenta/przygotowanie-evlt',
    specialtyHref: '/uslugi/zylaki-naczynka',
    specialtyLabel: 'Strefa Flebologii',
  },
  {
    id: 'przyg-clacs',
    category: 'przygotowanie',
    badge: 'Flebologia · Checklista',
    title: 'Przygotowanie do zabiegu CLaCS (pajączki)',
    desc: 'Zasady przed hybrydowym zabiegiem CLaCS: rezygnacja z balsamów i opalania przed wizytą.',
    mcmlHref: '/mcml/dla-pacjenta/przygotowanie-clacs',
    specialtyHref: '/uslugi/zylaki-naczynka',
    specialtyLabel: 'Strefa Flebologii',
  },
  {
    id: 'przyg-sklero',
    category: 'przygotowanie',
    badge: 'Flebologia · Checklista',
    title: 'Przygotowanie do skleroterapii i mikroflebektomii',
    desc: 'Co zabrać na zabieg, kiedy przygotować wyrób uciskowy i jak zaplanować spacer zaraz po wyjściu.',
    mcmlHref: '/mcml/dla-pacjenta/przygotowanie-skleroterapia',
    specialtyHref: '/uslugi/zylaki-naczynka',
    specialtyLabel: 'Strefa Flebologii',
  },
  {
    id: 'przyg-lhp',
    category: 'przygotowanie',
    badge: 'Proktologia · Checklista',
    title: 'Przygotowanie do zabiegów LHP, FiLaC i SiLaC',
    desc: 'Praktyczna lista wskazówek przed laserowym leczeniem proktologicznym: leki, dieta i powrót do domu.',
    mcmlHref: '/mcml/dla-pacjenta/przygotowanie-lhp',
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'przyg-ginekomastia',
    category: 'przygotowanie',
    badge: 'Chirurgia · Checklista',
    title: 'Przygotowanie do plastyki i ginekomastii',
    desc: 'Badania laboratoryjne, USG piersi, leki przeciwpłytkowe oraz przygotowanie przed zabiegiem chirurgicznym.',
    mcmlHref: '/mcml/dla-pacjenta/przygotowanie-ginekomastii',
    specialtyHref: '/uslugi/chirurgia-ogolna',
    specialtyLabel: 'Strefa Chirurgii',
  },
  // Zalecenia pozabiegowe
  {
    id: 'zal-evlt',
    category: 'zalecenia',
    badge: 'Po zabiegu · Flebologia',
    title: 'Zalecenia po zabiegach EVLT, CLaCS i skleroterapii',
    desc: 'Spacery, zasady kompresjoterapii, ochrona przed gorącem i terminy kontrolnego badania USG Doppler.',
    mcmlHref: '/mcml/dla-pacjenta/zalecenia-po-evlt',
    specialtyHref: '/uslugi/zylaki-naczynka',
    specialtyLabel: 'Strefa Flebologii',
  },
  {
    id: 'zal-lhp',
    category: 'zalecenia',
    badge: 'Po zabiegu · Proktologia',
    title: 'Zalecenia po zabiegach LHP, FiLaC i SiLaC',
    desc: 'Higiena miejsca zabiegowego, dieta bogatoresztkowa, aktywność fizyczna i objawy wymagające kontaktu.',
    mcmlHref: '/mcml/dla-pacjenta/zalecenia-po-lhp',
    specialtyHref: '/uslugi/proktologia',
    specialtyLabel: 'Strefa Proktologii',
  },
  {
    id: 'zal-ginekomastia',
    category: 'zalecenia',
    badge: 'Po zabiegu · Chirurgia',
    title: 'Zalecenia po plastyce i ginekomastii',
    desc: 'Noszenie kamizelki uciskowej, pielęgnacja blizny, powrót do sportu i kontrole pooperacyjne.',
    mcmlHref: '/mcml/dla-pacjenta/zalecenia-po-ginekomastii',
    specialtyHref: '/uslugi/chirurgia-ogolna',
    specialtyLabel: 'Strefa Chirurgii',
  },
];

const PDF_MATERIALS = [
  {
    title: 'Powrót do Komfortu — Kompleksowy Przewodnik PDF',
    tag: 'E-book · 3,1 MB',
    href: '/mcml/ebooks/Powrot-do-Komfortu-Przewodnik.pdf',
  },
  {
    title: 'CLaCS i Pajączki Naczyniowe — Przewodnik PDF',
    tag: 'Flebologia · PDF',
    href: '/mcml/ebooks/CLaCS-Pajaczki-Przewodnik.pdf',
  },
  {
    title: 'EVLT — Infografika Laserowego Leczenia Żylaków',
    tag: 'Flebologia · PDF',
    href: '/mcml/ebooks/EVLT-Infografika.pdf',
  },
  {
    title: 'Ćwiczenia i Profilaktyka Żylaków — Karta PDF',
    tag: 'Profilaktyka nóg · PDF',
    href: '/mcml/cwiczenia-profilaktyka-zylakow.pdf',
  },
  {
    title: 'FiLaC — Infografika Laserowego Zamykania Przetok',
    tag: 'Proktologia · PDF',
    href: '/mcml/ebooks/FiLaC-Infografika.pdf',
  },
  {
    title: 'Hemoroidy — Lekarz Odpowiada (PDF)',
    tag: 'FAQ Proktologia · PDF',
    href: '/mcml/ebooks/Hemoroidy-Lekarz-Odpowiada.pdf',
  },
  {
    title: 'Hemoroidy od A do Z — Infografika Wizualna',
    tag: 'Infografika · PDF',
    href: '/mcml/ebooks/Hemoroidy-od-A-do-Z-Infografika.pdf',
  },
  {
    title: 'Checklista Profilaktyki Hemoroidów CML',
    tag: 'Checklista EBM · PDF',
    href: '/mcml/downloads/checklista-profilaktyka-hemoroidow-CML.pdf',
  },
  {
    title: 'Źródła Naukowe EBM — Profilaktyka Hemoroidów',
    tag: 'Bibliografia EBM · PDF',
    href: '/mcml/downloads/zrodla-EBM-profilaktyka-hemoroidow-CML.pdf',
  },
];

const FILTER_TABS: Array<{ id: WiedzaCategory; label: string }> = [
  { id: 'all', label: 'Wszystkie materiały' },
  { id: 'edukacja', label: 'Edukacja & Quizy' },
  { id: 'flebologia', label: 'Flebologia & Naczynka' },
  { id: 'przygotowanie', label: 'Przygotowanie przed zabiegiem' },
  { id: 'zalecenia', label: 'Zalecenia po zabiegu' },
  { id: 'pdf', label: 'E-booki & Checklisty PDF (9)' },
];

export default function WiedzaMcmlClient() {
  const [tab, setTab] = useState<WiedzaCategory>('all');
  const [query, setQuery] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState<string>('');

  const filteredItems = useMemo(() => {
    if (tab === 'pdf') return [];
    const q = query.trim().toLowerCase();
    return KNOWLEDGE_ITEMS.filter((item) => {
      const catOk = tab === 'all' || item.category === tab;
      const qOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [tab, query]);

  const filteredPdfs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PDF_MATERIALS;
    return PDF_MATERIALS.filter(
      (p) => p.title.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-8">
      {/* Header Hero */}
      <section className="rounded-3xl border border-amber-400/25 bg-gradient-to-br from-[#0b151a] via-[#0d1920] to-[#081014] p-7 sm:p-10 text-slate-100 shadow-2xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-amber-300/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-amber-200">
            <BookOpen className="h-3.5 w-3.5" />
            Zaadoptowano z Bazy MCML · Sekcja Wiedza
          </span>
          <div className="flex flex-wrap gap-2 text-xs">
            <Link
              href="/flebologia"
              className="rounded-full border border-sky-400/35 bg-sky-500/10 px-3.5 py-1.5 font-semibold text-sky-200 hover:bg-sky-500/20 transition"
            >
              Strefa Flebologii (EVLT, CLaCS) →
            </Link>
            <Link
              href="/blog"
              className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-semibold text-slate-200 hover:bg-white/10 transition"
            >
              Blog Medyczny →
            </Link>
          </div>
        </div>

        <div className="max-w-3xl space-y-2.5">
          <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-semibold text-white leading-tight">
            Wiedza, Edukacja i Materiały dla Pacjenta
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-slate-300">
            Wszystkie poradniki EBM, testy ryzyka, checklisty przygotowania przed zabiegiem, zalecenia pooperacyjne oraz e-booki PDF zaadoptowane z Bazy MCML bezpośrednio w głównym serwisie BM Clinic.
          </p>
        </div>

        {/* Search + Quick MCML column summary */}
        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <label className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Szukaj w bazie wiedzy (np. EVLT, CLaCS, pajączki, hemoroidy, przygotowanie, PDF)..."
              className="w-full rounded-xl border border-white/15 bg-black/35 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 focus:border-amber-300/60 focus:outline-none"
            />
          </label>
          <Link
            href="/mcml/dla-pacjenta"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-300 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-200 transition shrink-0"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Pełna Strefa Pacjenta MCML ↗
          </Link>
        </div>
      </section>

      {/* Grafika Mikrobiomu Jelita — przygotowanie do artykułu */}
      <section className="overflow-hidden rounded-2xl border border-teal-400/25 bg-gradient-to-br from-[#0b181c] via-[#0c1d22] to-[#081216] p-6 sm:p-7 text-slate-100 shadow-xl">
        <div className="grid items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-4 flex items-center justify-center rounded-xl border border-teal-300/20 bg-white/95 p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/mikrobiom-jelito.jpg"
              alt="Przekrój jelita grubego z mikrobiomem jelitowym — BM Clinic Wiedza"
              className="max-h-60 w-auto object-contain"
            />
          </div>
          <div className="md:col-span-8 space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/35 bg-teal-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-teal-200">
              Proktologia &amp; Mikrobiom · W przygotowaniu na jutro
            </span>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold text-white">
              Mikrobiom jelita grubego a przewlekłe dolegliwości proktologiczne
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Przekrój anatomiczny okrężnicy z florą bakteryjną przygotowany jako ilustracja przewodnia nowego artykułu edukacyjnego w dziale Wiedza (wpływ mikrobioty na barierę śluzówkową, rytm wypróżnień i gojenie).
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/uslugi/proktologia"
                className="inline-flex items-center gap-2 rounded-lg bg-teal-300 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-teal-200 transition"
              >
                Strefa Proktologii →
              </Link>
              <Link
                href="/mcml/dla-pacjenta/ebm-hemoroidy"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-100 hover:bg-white/10 transition"
              >
                Kompendium EBM →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {FILTER_TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                active
                  ? 'bg-amber-300 text-slate-950 shadow'
                  : 'border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Inline Live Reader Drawer when a patient clicks "Podgląd tutaj" */}
      {previewUrl && (
        <section className="rounded-2xl border border-amber-400/40 bg-[#081014] overflow-hidden shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3 bg-[#0c161b]">
            <div className="text-xs font-semibold text-amber-200">
              Czytnik Wiedzy MCML · <span className="text-white">{previewTitle}</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:underline"
              >
                Otwórz na pełnym ekranie <ExternalLink className="h-3 w-3" />
              </a>
              <button
                type="button"
                onClick={() => setPreviewUrl(null)}
                className="rounded-lg border border-white/20 px-2.5 py-1 text-xs text-slate-200 hover:bg-white/10"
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
              className="rounded-2xl border border-white/10 bg-[#0b1318] p-5 flex flex-col justify-between gap-4 hover:border-amber-300/45 transition"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
                    {item.category === 'edukacja' && <Activity className="h-3 w-3" />}
                    {item.category === 'flebologia' && <HeartPulse className="h-3 w-3" />}
                    {item.category === 'przygotowanie' && <ClipboardCheck className="h-3 w-3" />}
                    {item.category === 'zalecenia' && <Stethoscope className="h-3 w-3" />}
                    {item.badge}
                  </span>
                </div>
                <h2 className="text-lg font-semibold text-white leading-snug">{item.title}</h2>
                <p className="text-xs leading-relaxed text-slate-300">{item.desc}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewUrl(item.mcmlHref);
                    setPreviewTitle(item.title);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-amber-300 px-3 py-1.5 text-[11px] font-bold text-slate-950 hover:bg-amber-200 transition cursor-pointer"
                >
                  Otwórz tutaj <ArrowRight className="h-3 w-3" />
                </button>
                <a
                  href={item.mcmlHref}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/5 px-2.5 py-1.5 text-[11px] font-semibold text-slate-100 hover:bg-white/10 transition"
                >
                  Wersja MCML ↗
                </a>
                <Link
                  href={item.specialtyHref}
                  className="ml-auto text-[11px] font-semibold text-sky-300 hover:underline"
                >
                  {item.specialtyLabel}
                </Link>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* PDF Downloads Section */}
      {(tab === 'all' || tab === 'pdf') && filteredPdfs.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-amber-300" />
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-white">
                E-booki, Infografiki i Checklisty PDF do Pobrania
              </h2>
            </div>
            <Link href="/blog" className="text-xs font-semibold text-amber-300 hover:underline">
              Zobacz artykuły na Blogu Medycznym →
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPdfs.map((pdf) => (
              <a
                key={pdf.href}
                href={pdf.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-white/10 bg-[#0b1318] p-4 flex items-center justify-between gap-3 hover:border-amber-300/55 transition"
              >
                <div className="space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    {pdf.tag}
                  </div>
                  <div className="text-sm font-medium text-white group-hover:text-amber-200 transition">
                    {pdf.title}
                  </div>
                </div>
                <Download className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-amber-300" />
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
