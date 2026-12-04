'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Calendar,
  Compass,
  ExternalLink,
  Layers,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';

interface BmClinicsAiHostClientProps {
  initialRoute?: string;
}

const AESTHETIC_LANDING_PILLARS: Array<{
  route: string;
  code: string;
  title: string;
  subtitle: string;
  imageSrc: string;
}> = [
  {
    route: '/diagnostyka-skory-warszawa',
    code: '01 · Diagnostyka',
    title: 'Analiza & Jakość Skóry',
    subtitle: 'Diagnostyka wielospektralna nawilżenia, porów i bariery skóry przed doborem terapii.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-skora.webp',
  },
  {
    route: '/wskazania',
    code: '02 · Okolica Oka',
    title: 'Powieki & Dolina Łez',
    subtitle: 'Ujędrnianie delikatnej okolicy oczu, redukcja cieni, mimiki i wiotkości powiek.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-powieka.webp',
  },
  {
    route: '/wskazania/przebarwienia-warszawa',
    code: '03 · Koloryt',
    title: 'Przebarwienia & Fototyp',
    subtitle: 'Precyzyjne protokoły PicoKing, lasera tulowego 1927 nm i IPL BM14.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-przebarwienia.webp',
  },
  {
    route: '/wskazania/naczynka-rumien-warszawa',
    code: '04 · Naczynka',
    title: 'Rumień & Cera Naczynkowa',
    subtitle: 'Wyciszenie nadreaktywności naczyniowej, teleangiektazji i zaczerwienień twarzy.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-rumien.webp',
  },
  {
    route: '/wskazania/wiotkosc-owalu-twarzy-warszawa',
    code: '05 · Lifting',
    title: 'Owal Twarzy & Napięcie',
    subtitle: 'Stymulacja głębokich warstw skóry (Virtue RF, HIFU, wolumetria biostymulująca).',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-kontur.webp',
  },
  {
    route: '/technologie',
    code: '06 · Szyja & Dekolt',
    title: 'Szyja, Linia Żuchwy & Zmarszczki',
    subtitle: 'Wygładzanie obręczy Venus, odnowa kolagenowa i poprawa gęstości skóry szyi.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-szyja-zmarszczki.webp',
  },
  {
    route: '/renasculpt',
    code: '07 · Body Longevity',
    title: 'RenaSculpt & Modelowanie Ciała',
    subtitle: 'Ujędrnianie wiotkiej skóry brzucha, ramion i modelowanie mięśniowe bez skalpela.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-brzuch-wiotka.webp',
  },
  {
    route: '/bezpieczenstwo-zabiegow-laserowych',
    code: '08 · Bezpieczeństwo',
    title: 'Standard Laserów & Gojenie',
    subtitle: 'Kwalifikacja medyczna dr Haliny Gabary, fotoprotekcja i protokoły bezpieczeństwa.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-bezpieczenstwo.webp',
  },
];

const QUICK_ROUTES: Array<{
  route: string;
  label: string;
  icon: 'sparkles' | 'stethoscope' | 'layers' | 'activity' | 'users' | 'shield' | 'book' | 'calendar';
}> = [
  { route: '/', label: 'Przegląd BMClinics.ai', icon: 'sparkles' },
  { route: '/diagnostyka-skory-warszawa', label: 'Diagnostyka Skóry', icon: 'stethoscope' },
  { route: '/technologie', label: '12 Technologii Laserowych', icon: 'layers' },
  { route: '/wskazania', label: 'Wskazania Kliniczne', icon: 'activity' },
  { route: '/renasculpt', label: 'RenaSculpt Body', icon: 'sparkles' },
  { route: '/lekarze', label: 'Zespół Lekarski', icon: 'users' },
  { route: '/bezpieczenstwo-zabiegow-laserowych', label: 'Bezpieczeństwo Laserów', icon: 'shield' },
  { route: '/blog/analiza-skory-twarzy-krok-po-kroku', label: 'Wiedza i Artykuły', icon: 'book' },
];

function renderIcon(kind: (typeof QUICK_ROUTES)[number]['icon']) {
  switch (kind) {
    case 'stethoscope':
      return <Stethoscope className="h-3.5 w-3.5" />;
    case 'layers':
      return <Layers className="h-3.5 w-3.5" />;
    case 'activity':
      return <Activity className="h-3.5 w-3.5" />;
    case 'users':
      return <Users className="h-3.5 w-3.5" />;
    case 'shield':
      return <ShieldCheck className="h-3.5 w-3.5" />;
    case 'book':
      return <BookOpen className="h-3.5 w-3.5" />;
    case 'calendar':
      return <Calendar className="h-3.5 w-3.5" />;
    default:
      return <Sparkles className="h-3.5 w-3.5" />;
  }
}

export default function BmClinicsAiHostClient({ initialRoute = '/' }: BmClinicsAiHostClientProps) {
  const normalizedInit = useMemo(() => {
    const clean = initialRoute.trim();
    if (!clean || clean === '/') return '/';
    return clean.startsWith('/') ? clean : `/${clean}`;
  }, [initialRoute]);

  const [activeRoute, setActiveRoute] = useState<string>(normalizedInit);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const initialSrc = useMemo(() => `/bmclinics-ai/index.html#${normalizedInit}`, [normalizedInit]);
  const currentExternalHref = `/bmclinics-ai/index.html#${activeRoute}`;

  function handleSelectRoute(route: string, scrollToStage = false) {
    setActiveRoute(route);
    const frame = iframeRef.current;
    try {
      if (frame?.contentWindow && frame.contentWindow.location.pathname.includes('/bmclinics-ai/')) {
        frame.contentWindow.location.hash = `#${route}`;
      } else if (frame) {
        frame.src = `/bmclinics-ai/index.html#${route}`;
      }
    } catch {
      if (frame) {
        frame.src = `/bmclinics-ai/index.html#${route}`;
      }
    }
    if (scrollToStage && stageRef.current) {
      stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function unifyIframeVisuals() {
    const frame = iframeRef.current;
    try {
      const doc = frame?.contentDocument;
      if (!doc || doc.getElementById('bm-aesthetic-unity-css')) return;
      const st = doc.createElement('style');
      st.id = 'bm-aesthetic-unity-css';
      st.textContent = `
        :root {
          --background: #faf8f4 !important;
          --alabaster: #faf8f4 !important;
          --champagne: #9f825e !important;
        }
        body {
          background-color: #faf8f4 !important;
          color: #1d1b18 !important;
        }
        img {
          border-radius: 0 !important;
          filter: saturate(0.94) contrast(1.02) sepia(0.06);
          border: 1px solid rgba(159, 130, 94, 0.22);
          box-shadow: 0 12px 32px rgba(29, 27, 24, 0.08);
        }
        a, button, [class*="rounded"] {
          border-radius: 0 !important;
        }
        /* Eliminate duplicate inner navigation & second footer inside /bmclinics-ai */
        header, footer, [data-testid="footer"] {
          display: none !important;
        }
        main {
          padding-top: 12px !important;
        }
      `;
      doc.head.appendChild(st);
      const syncHeight = () => {
        if (!frame) return;
        const h = Math.max(760, doc.documentElement?.scrollHeight || 0, doc.body?.scrollHeight || 0);
        frame.style.height = h + 'px';
      };
      syncHeight();
      setTimeout(syncHeight, 250);
      setTimeout(syncHeight, 900);
      if (typeof ResizeObserver !== 'undefined' && doc.body) {
        const ro = new ResizeObserver(syncHeight);
        ro.observe(doc.body);
      }
    } catch {
      // ignore if cross-origin
    }
  }

  return (
    <div className="min-h-screen bg-[#faf8f4] text-[#1d1b18] px-3 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1360px] space-y-6">
        {/* Luxury Aesthetic Medicine Landing Hero */}
        <section className="overflow-hidden rounded-none border border-[#dfd3c3] bg-gradient-to-br from-[#ffffff] via-[#faf6ef] to-[#f1e9dc] shadow-[0_18px_50px_rgba(29,27,24,0.06)]">
          <div className="grid gap-6 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-none border border-[#d6c4ac] bg-[#f7f2ea] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7c6142]">
                <Sparkles className="h-3.5 w-3.5 text-[#9f825e]" />
                <span>BMClinics.ai · Medycyna Estetyczna Warszawa</span>
              </div>

              <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-normal leading-[1.1] tracking-tight text-[#1d1b18]">
                Harmonijne piękno.{' '}
                <span className="italic text-[#8d6e49]">Precyzja diagnostyki skóry.</span>
              </h1>

              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#524c44]">
                Jednolita platforma medycyny estetycznej BM Clinics: wielospektralna analiza twarzy,
                12 certyfikowanych technologii laserowych i RF oraz spersonalizowane plany terapii dr
                Haliny Gabary.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/rezerwacja"
                  className="inline-flex items-center gap-2 rounded-none bg-[#1d1b18] px-5 py-3 text-xs sm:text-sm font-semibold text-[#faf8f4] transition hover:bg-[#332e28]"
                >
                  <Calendar className="h-4 w-4 text-[#dfc6a7]" />
                  <span>Umów konsultację estetyczną</span>
                </Link>
                <Link
                  href="/lp/medycyna-estetyczna"
                  className="inline-flex items-center gap-2 rounded-none border border-[#cbb79b] bg-[#ffffff] px-5 py-3 text-xs sm:text-sm font-semibold text-[#1d1b18] transition hover:bg-[#f5efe5]"
                >
                  <span>Landing Page „Od czego zacząć?”</span>
                  <ArrowRight className="h-4 w-4 text-[#8d6e49]" />
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-none border border-transparent px-4 py-3 text-xs font-semibold text-[#6b5d4d] hover:text-[#1d1b18]"
                >
                  <Compass className="h-4 w-4" />
                  <span>Strona główna</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative h-64 sm:h-80 lg:h-full min-h-[290px] border-t lg:border-t-0 lg:border-l border-[#e4dacb] overflow-hidden bg-[#19232a]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/hero-clinic-lobby.webp"
                alt="Gabinet medycyny estetycznej BMClinics.ai w Warszawie"
                className="h-full w-full object-cover object-center brightness-95 saturate-90 sepia-[0.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#191612]/80 via-[#191612]/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e7d4b8]">
                    Bujok Medical Aesthetics
                  </div>
                  <div className="mt-1 font-[family-name:var(--font-fraunces)] text-xl font-normal">
                    Klinika Estetyczna · Wilanów
                  </div>
                </div>
                <span className="rounded-none border border-[#e7d4b8]/45 bg-[#191612]/85 px-3 py-1.5 text-[11px] font-medium text-[#f5efe5] whitespace-nowrap">
                  12 Technologii · AI Diagnostyka
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Unified Visual Gallery Pillars for Aesthetic Medicine */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-2 px-1">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8d6e49]">
                Obszary Estetyczne BMClinics.ai
              </span>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-normal text-[#1d1b18]">
                Wybierz wskazanie lub zabieg, aby otworzyć dedykowany widok
              </h2>
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {AESTHETIC_LANDING_PILLARS.map((card) => {
              const isSelected = activeRoute === card.route;
              return (
                <button
                  key={card.route}
                  type="button"
                  onClick={() => handleSelectRoute(card.route, true)}
                  className={`group rounded-none border p-4 text-left transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_38px_-24px_rgba(29,27,24,0.35)] cursor-pointer flex flex-col justify-between gap-3 ${
                    isSelected
                      ? 'border-[#9f825e] bg-[#f4ecdf] shadow-[0_10px_28px_rgba(159,130,94,0.16)]'
                      : 'border-[#e4dacb] bg-[#ffffff] hover:border-[#bfa582] hover:bg-[#fcfaf6]'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-none border border-[#d6c4ac] bg-[#f7f2ea] p-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={card.imageSrc}
                        alt={card.title}
                        className="h-full w-full rounded-none object-cover sepia-[0.06] contrast-[1.02] transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-110"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8d6e49]">
                        {card.code}
                      </div>
                      <div className="mt-0.5 text-sm font-bold text-[#1d1b18] leading-snug">
                        {card.title}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-[#5c544b]">{card.subtitle}</p>
                  <div className="flex items-center justify-between border-t border-[#efe7db] pt-2.5 text-[11px] font-semibold text-[#8d6e49]">
                    <span>Otwórz sekcję poniżej</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform " />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Seamless Alabaster Bar for Embedded Platform Sections */}
        <section
          ref={stageRef}
          id="bmclinics-ai-stage"
          className="rounded-none border border-[#e4dacb] bg-[#ffffff] p-3 flex flex-wrap items-center justify-between gap-2 shadow-sm"
        >
          <div className="flex flex-wrap gap-1.5">
            {QUICK_ROUTES.map((item) => {
              const active =
                activeRoute === item.route ||
                (item.route !== '/' && activeRoute.startsWith(item.route));
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleSelectRoute(item.route)}
                  className={`inline-flex items-center gap-1.5 rounded-none px-3.5 py-2 text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1d1b18] text-[#faf8f4]'
                      : 'bg-[#f6f1e8] text-[#4a433b] border border-[#e3d9ca] hover:bg-[#ede4d6]'
                  }`}
                >
                  {renderIcon(item.icon)}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
          <a
            href={currentExternalHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-none border border-[#cbb79b] bg-[#faf8f4] px-3.5 py-2 text-xs font-semibold text-[#7c6142] hover:bg-[#f1e9dc] shrink-0"
          >
            <span>Pełny ekran</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </section>

        {/* Seamless Embedded BMClinics.ai Canvas matching Alabaster Theme */}
        <div className="overflow-hidden rounded-none border-t border-[#dfd3c3] bg-[#faf8f4]">
          <iframe
            ref={iframeRef}
            src={initialSrc}
            onLoad={unifyIframeVisuals}
            title="BMClinics.ai — Medycyna Estetyczna"
            className="w-full min-h-[760px] border-0 bg-[#faf8f4] overflow-hidden"
          />
        </div>
      </div>
    </div>
  );
}
