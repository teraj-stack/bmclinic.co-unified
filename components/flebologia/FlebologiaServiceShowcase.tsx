'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  HelpCircle,
  Plus,
  Search,
  ShoppingBag,
  Stethoscope,
} from 'lucide-react';
import { useCart } from '@/components/cart/CartProvider';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';

export interface FlebologiaServiceCardItem {
  id: string;
  slug: string;
  name: string;
  seoSummary: string;
  priceGrosze: number;
  durationMin: number;
}

interface Props {
  services: FlebologiaServiceCardItem[];
}

type FilterId = 'all' | 'flebologia' | 'usg' | 'pakiety';
type SymptomId = 'naczynka' | 'obrzeki' | 'bol' | 'skurcze' | 'inne';

const FILTER_PILLS: Array<{ id: FilterId; label: string }> = [
  { id: 'all', label: 'Wszystkie' },
  { id: 'flebologia', label: 'Flebologia' },
  { id: 'usg', label: 'Badania USG' },
  { id: 'pakiety', label: 'Pakiety' },
];

const FLEBO_SYMPTOMS: Array<{
  id: SymptomId;
  label: string;
  sublabel: string;
  thumb: string;
  matchRegex: RegExp;
}> = [
  {
    id: 'naczynka',
    label: 'Widoczne naczynka',
    sublabel: 'Pajączki na skórze · CLaCS / laser',
    thumb: '/mcml/images/pajaczki-anatomia-warstwy.webp',
    matchRegex: /pajacz|naczyn|clacs|skleroterap/i,
  },
  {
    id: 'obrzeki',
    label: 'Obrzęki',
    sublabel: 'Opuchlizna kostek i łydek · USG Doppler',
    thumb: '/mcml/images/pajaczki-anatomia-pelna.webp',
    matchRegex: /usg|doppler|konsultacj/i,
  },
  {
    id: 'bol',
    label: 'Ból i ciężkość',
    sublabel: 'Zmęczenie nóg wieczorem · diagnostyka żył',
    thumb: '/mcml/images/zylaki-vs-pajaczki.webp',
    matchRegex: /zylak|evlt|usg|doppler/i,
  },
  {
    id: 'skurcze',
    label: 'Skurcze',
    sublabel: 'Nocne skurcze łydek · konsultacja naczyniowa',
    thumb: '/mcml/images/clacs-metoda-schemat.webp',
    matchRegex: /konsultacj|usg|doppler/i,
  },
  {
    id: 'inne',
    label: 'Inne dolegliwości',
    sublabel: 'Indywidualna ocena flebologiczna',
    thumb: '/mcml/images/anatomia-pajaczki.webp',
    matchRegex: /konsultacj|usg/i,
  },
];

function getServiceThumb(name: string, slug: string): string {
  const hay = `${name} ${slug}`.toLowerCase();
  if (hay.includes('clacs') || hay.includes('laser') || hay.includes('naczynek')) {
    return '/mcml/images/clacs-metoda-schemat.webp';
  }
  if (hay.includes('pajacz') || hay.includes('skleroterap')) {
    return '/mcml/images/pajaczki-anatomia-warstwy.webp';
  }
  if (hay.includes('usg') || hay.includes('doppler')) {
    return '/mcml/images/pajaczki-anatomia-pelna.webp';
  }
  return '/mcml/images/zylaki-vs-pajaczki.webp';
}

function classifyService(item: FlebologiaServiceCardItem): FilterId[] {
  const hay = `${item.name} ${item.slug} ${item.seoSummary}`.toLowerCase();
  const tags: FilterId[] = ['flebologia'];
  if (hay.includes('usg') || hay.includes('doppler') || hay.includes('konsultacj')) {
    tags.push('usg');
  }
  if (hay.includes('pakiet') || hay.includes('laser') || hay.includes('evlt') || hay.includes('skleroterap')) {
    tags.push('pakiety');
  }
  return tags;
}

export default function FlebologiaServiceShowcase({ services }: Props) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterId>('all');
  const [symptom, setSymptom] = useState<SymptomId>('naczynka');
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedId, setSelectedId] = useState<string>(() => {
    const usg = services.find((s) => /usg|doppler/i.test(s.name));
    return usg?.id || services[0]?.id || '';
  });
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const { items: cartItems, addItem, totalGrosze } = useCart();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((item) => {
      if (filter !== 'all' && !classifyService(item).includes(filter)) return false;
      if (!q) return true;
      return item.name.toLowerCase().includes(q) || item.seoSummary.toLowerCase().includes(q);
    });
  }, [services, query, filter]);

  const activeService = useMemo(() => {
    return services.find((s) => s.id === selectedId) || filtered[0] || services[0] || null;
  }, [services, filtered, selectedId]);

  const activeSymptom = FLEBO_SYMPTOMS.find((s) => s.id === symptom) || FLEBO_SYMPTOMS[0];

  const handleSymptomNext = () => {
    const match =
      services.find((s) => activeSymptom.matchRegex.test(`${s.name} ${s.slug}`)) || services[0];
    if (match) {
      setSelectedId(match.id);
    }
    setStep(2);
  };

  const handleAdd = (s: FlebologiaServiceCardItem) => {
    addItem({ serviceId: s.id, name: s.name, priceGrosze: s.priceGrosze });
    setJustAddedId(s.id);
    setTimeout(() => setJustAddedId((cur) => (cur === s.id ? null : cur)), 1800);
  };

  if (services.length === 0) return null;

  return (
    <section
      id="zabiegi"
      className="flebo-glass-shell relative overflow-hidden rounded-[32px] p-6 sm:p-9 text-[#1c1b3a] space-y-7"
    >


      {/* Top Row with Official Bujok Medical Monogram */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-indigo-950/10 pb-5">
        <div className="space-y-2">
          <BujokMonogramLogo variant="light" size="sm" />
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-normal text-[#1c1b3a]">
            Sklep online · Flebologia i USG Doppler
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <Link href="/cennik" className="flebo-pill-btn !py-2.5 !px-4 !text-xs">
            Pełny cennik →
          </Link>
          {cartItems.length > 0 && (
            <a href="#twoj-koszyk-podglad" className="flebo-pill-btn is-primary !py-2.5 !px-4 !text-xs">
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>
                Koszyk ({cartItems.reduce((a, b) => a + b.quantity, 0)}) · {(totalGrosze / 100).toFixed(0)} zł
              </span>
            </a>
          )}
        </div>
      </div>

      {/* Main Layout matching Screen 1 (Catalog) + Screen 2 (1 z 2 W czym możemy pomóc? / 2 z 2 Szczegóły) */}
      <div className="relative z-10 grid gap-6 lg:grid-cols-12 items-start">
        {/* Left: Search, Separated Filter Pills & Frosted Service Cards */}
        <div className="lg:col-span-7 space-y-4">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5b5e82]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Wyszukaj usługę (np. USG Doppler, pajączki, EVLT, skleroterapia)..."
              className="w-full rounded-[14px] border border-white/90 bg-white/75 py-3 pl-11 pr-4 text-sm text-[#1c1b3a] placeholder:text-[#66698e] shadow-[inset_0_1px_2px_rgba(255,255,255,0.9),0_8px_20px_rgba(79,70,229,0.08)] backdrop-blur-md focus:border-indigo-400 focus:outline-none"
            />
          </label>

          {/* Clearly separated pills with gap-3 so nothing touches */}
          <div className="flex flex-wrap gap-3.5">
            {FILTER_PILLS.map((pill) => {
              const isActive = filter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setFilter(pill.id)}
                  className={`flebo-pill-btn min-h-[42px] !py-2 !px-4.5 !text-xs ${isActive ? 'is-primary' : ''}`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-3.5">
            {filtered.map((s) => {
              const isSelected = activeService?.id === s.id;
              const isAdded = justAddedId === s.id;
              return (
                <div
                  key={s.id}
                  onClick={() => {
                    setSelectedId(s.id);
                    setStep(2);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(s.id);
                      setStep(2);
                    }
                  }}
                  className={`flebo-glass-card rounded-[24px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer transition ${
                    isSelected ? 'ring-2 ring-[#2d3069]/35 bg-white/85' : 'hover:bg-white/75'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flebo-thumb-frame h-16 w-16 shrink-0 rounded-2xl">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getServiceThumb(s.name, s.slug)}
                        alt={s.name}
                        className="h-full w-full object-cover contrast-[1.08] saturate-[1.10]"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-semibold text-[#1c1b3a] leading-snug">
                        {s.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#52577a] line-clamp-2">{s.seoSummary}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-indigo-950/10">
                    <span className="text-base sm:text-lg font-bold text-[#1c1b3a]">
                      {(s.priceGrosze / 100).toFixed(0)} zł
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(s.id);
                        setStep(2);
                        handleAdd(s);
                      }}
                      className="flebo-pill-btn is-primary min-h-[42px] !py-2 !px-4 !text-xs"
                    >
                      {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      <span>{isAdded ? 'Dodano' : 'Dodaj'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Dual Step Card — Step 1 z 2 "W czym możemy pomóc?" & Step 2 z 2 "Szczegóły usługi" */}
        <aside className="lg:col-span-5 flebo-glass-card rounded-[28px] p-6 space-y-5 lg:sticky lg:top-24">
          {/* Step Switcher — Well-separated pills */}
          <div className="flex items-center justify-between gap-3 border-b border-indigo-950/10 pb-3.5">
            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => setStep(1)}
                className={`flebo-pill-btn !py-1.5 !px-3.5 !text-[11px] ${step === 1 ? 'is-primary' : ''}`}
              >
                1 z 2 · Objawy
              </button>
              <button
                type="button"
                onClick={() => setStep(2)}
                className={`flebo-pill-btn !py-1.5 !px-3.5 !text-[11px] ${step === 2 ? 'is-primary' : ''}`}
              >
                2 z 2 · Szczegóły
              </button>
            </div>
            {activeService && (
              <Link
                href={`/uslugi/zylaki-naczynka/${activeService.slug}`}
                className="text-xs font-semibold text-[#2d3069] hover:underline"
              >
                Opis ↗
              </Link>
            )}
          </div>

          {step === 1 ? (
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2d3069]">
                  1 z 2 · Szybka kwalifikacja objawów
                </div>
                <h3 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-normal text-[#1c1b3a]">
                  W czym możemy pomóc?
                </h3>
              </div>

              {/* Limb visual preview with vessels gently highlighted */}
              <div className="flebo-photo-frame aspect-[16/9] w-full rounded-[20px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeSymptom.thumb}
                  alt={activeSymptom.label}
                  className="h-full w-full object-cover contrast-[1.06] saturate-[1.08]"
                />
                <div className="pointer-events-none absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-[14px] border border-white/35 bg-[#19183e]/65 backdrop-blur-md px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-indigo-100">
                  Obraz naczyń kończyn dolnych · {activeSymptom.label}
                </div>
              </div>

              {/* 5 separated symptom cards matching Mockup middle screen */}
              <div className="space-y-3">
                {FLEBO_SYMPTOMS.map((item) => {
                  const selected = symptom === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSymptom(item.id)}
                      className={`w-full rounded-2xl border p-3.5 flex items-center justify-between gap-3 text-left transition cursor-pointer ${
                        selected
                          ? 'border-[#2d3069]/45 bg-white/90 shadow-md ring-1 ring-[#2d3069]/20'
                          : 'border-white/90 bg-white/60 hover:bg-white/80'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flebo-thumb-frame h-11 w-11 shrink-0 rounded-xl flex items-center justify-center">
                          {item.id === 'inne' ? (
                            <HelpCircle className="h-5 w-5 text-white relative z-10" />
                          ) : (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={item.thumb}
                              alt={item.label}
                              className="h-full w-full object-cover contrast-[1.08]"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#1c1b3a] leading-tight">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-[#52577a] truncate mt-0.5">
                            {item.sublabel}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`h-6 w-6 shrink-0 rounded-[14px] flex items-center justify-center border text-xs ${
                          selected
                            ? 'bg-[#232145] border-[#232145] text-white'
                            : 'bg-white/75 border-indigo-200 text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleSymptomNext}
                className="flebo-pill-btn is-primary w-full !py-3.5 !text-sm"
              >
                <span>Dalej — zobacz zalecane badanie / zabieg</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            activeService && (
              <div className="space-y-5">
                <div className="flebo-photo-frame aspect-[16/10] w-full rounded-[22px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getServiceThumb(activeService.name, activeService.slug)}
                    alt={activeService.name}
                    className="h-full w-full object-cover contrast-[1.06] saturate-[1.08]"
                  />
                  <div className="pointer-events-none absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-[14px] border border-white/35 bg-[#19183e]/65 backdrop-blur-md px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-indigo-100">
                    Klinika Flebologii · BM Clinic
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-normal text-[#1c1b3a] leading-tight">
                    {activeService.name}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#52577a]">
                    {activeService.seoSummary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-[14px] border border-white bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#1c1b3a] shadow-sm">
                    <Clock className="h-3.5 w-3.5 text-[#2d3069]" />
                    Czas: {activeService.durationMin} min
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-[14px] border border-white bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#1c1b3a] shadow-sm">
                    <Stethoscope className="h-3.5 w-3.5 text-[#2d3069]" />
                    Lekarz: Chirurg flebolog
                  </span>
                </div>

                <div className="flex items-baseline justify-between border-t border-indigo-950/10 pt-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#52577a]">
                    Cena wizyty / procedury
                  </span>
                  <span className="text-3xl font-bold text-[#1c1b3a]">
                    {(activeService.priceGrosze / 100).toFixed(0)} zł
                  </span>
                </div>

                <div className="flex flex-col gap-3.5">
                  <Link
                    href={`/rezerwacja?serviceId=${activeService.id}`}
                    className="flebo-pill-btn is-primary w-full !py-3.5 !text-sm"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Kup i umów wizytę</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleAdd(activeService)}
                    className="flebo-pill-btn w-full !py-2.5 !text-xs"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Dodaj do podglądu koszyka</span>
                  </button>
                </div>
              </div>
            )
          )}
        </aside>
      </div>
    </section>
  );
}
