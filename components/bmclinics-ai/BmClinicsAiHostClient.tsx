'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, Compass, Sparkles } from 'lucide-react';

interface BmClinicsAiHostClientProps {
  initialRoute?: string;
}

const SKIN_CONCERN_CARDS: Array<{
  route: string;
  externalHref?: string;
  code: string;
  title: string;
  subtitle: string;
  imageSrc: string;
}> = [
  {
    route: '/diagnostyka-skory-warszawa',
    code: '01 · Jakość i Bariera Skóry',
    title: 'Suchość, rozszerzone pory i utrata blasku',
    subtitle: 'Wielospektralna ocena nawilżenia i dobór łagodnej przebudowy bez długiej rekonwalescencji.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-skora.webp',
  },
  {
    route: '/wskazania',
    code: '02 · Okolica Oka',
    title: 'Opadająca powieka, cienie i kurze łapki',
    subtitle: 'Ujędrnianie delikatnej skóry powiek i okolicy podoczodołowej z zachowaniem naturalnej mimiki.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-powieka.webp',
  },
  {
    route: '/wskazania/przebarwienia-warszawa',
    code: '03 · Nierówny Koloryt',
    title: 'Przebarwienia posłoneczne, melazma i plamy',
    subtitle: 'Bezpieczne rozbijanie barwnika z pełną ochroną bariery naskórkowej.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-przebarwienia.webp',
  },
  {
    route: '/wskazania/naczynka-rumien-warszawa',
    code: '04 · Rumień i Naczynka',
    title: 'Zaczerwienienia twarzy, pajączki i trądzik różowaty',
    subtitle: 'Wyciszenie nadreaktywności naczyń i wzmocnienie wrażliwej skóry.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-rumien.webp',
  },
  {
    route: '/wskazania/wiotkosc-owalu-twarzy-warszawa',
    code: '05 · Owal Twarzy',
    title: 'Utrata jędrności policzków i linii żuchwy',
    subtitle: 'Stymulacja własnego kolagenu w głębokich warstwach skóry bez przerysowania rysów.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-kontur.webp',
  },
  {
    route: '/technologie',
    code: '06 · Szyja, Dekolt i Dłonie',
    title: 'Wiotka skóra szyi, obręcze Venus i dłonie',
    subtitle: 'Zagęszczanie cienkiej skóry szyi, dekoltu oraz grzbietów dłoni.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-szyja-zmarszczki.webp',
  },
  {
    route: '/renasculpt',
    code: '07 · Sylwetka i Wiotkość Brzucha',
    title: 'Wiotka skóra brzucha, ramion i ud',
    subtitle: 'Nieinwazyjne ujędrnianie tkanek i wsparcie napięcia mięśniowego.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-brzuch-wiotka.webp',
  },
  {
    route: '/prowadzenie-gojenia?dzial=medycyna-estetyczna',
    externalHref: '/prowadzenie-gojenia?dzial=medycyna-estetyczna',
    code: '08 · Opieka Milenki 💐',
    title: 'Spokojne Gojenie i Opieka po Zabiegu',
    subtitle: 'Aplikacja Pani Milenki: przypomnienia o kremie nawilżającym, SPF 50+ i 9-dniowy wykres regeneracji.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-bezpieczenstwo.webp',
  },
];

const SIMPLE_TABS = [
  { route: '/', label: 'Przegląd problemów skórnych' },
  { route: '/diagnostyka-skory-warszawa', label: 'Diagnostyka skóry 3D' },
  { route: '/wskazania', label: 'Wskazania pacjentek' },
  { route: '/bezpieczenstwo-zabiegow-laserowych', label: 'Bezpieczeństwo i rekonwalescencja' },
];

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
      if (!doc) return;
      if (!doc.getElementById('bm-aesthetic-unity-css')) {
        const st = doc.createElement('style');
        st.id = 'bm-aesthetic-unity-css';
        st.textContent = `
          /* Hide the monstrous 56-item dropdown toolbar, inner header, and duplicate footer */
          .single-file-toolbar, #single-file-picker, header, footer, [data-testid="footer"] {
            display: none !important;
          }
          body {
            background-color: #faf8f4 !important;
            color: #1d1b18 !important;
          }
          main {
            padding-top: 12px !important;
          }
        `;
        doc.head.appendChild(st);
      }
      const syncHeight = () => {
        if (!frame) return;
        const h = Math.max(680, doc.documentElement?.scrollHeight || 0, doc.body?.scrollHeight || 0);
        frame.style.height = h + 'px';
      };
      syncHeight();
      setTimeout(syncHeight, 250);
      setTimeout(syncHeight, 900);
    } catch {}
  }

  return (
    <div className="shop-graphite-canvas min-h-screen px-3 py-6 sm:px-6 lg:px-8 text-white">
      <div className="mx-auto max-w-[1320px] space-y-7">
        {/* Uproszczony, przejrzysty Hero skoncentrowany na potrzebach pacjentki (bez monstrualnego menu!) */}
        <section className="shop-alu-card rounded-3xl p-6 sm:p-10">
          <div className="grid gap-6 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#e7c667]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>BM Clinic · Przewodnik Potrzeb Skóry</span>
              </div>

              <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-normal leading-[1.1] text-white">
                Zacznij od tego, co widzisz w lustrze —{' '}
                <span className="italic text-[#e7c667]">nie od nazw urządzeń.</span>
              </h1>

              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
                Uprościliśmy nawigację do najważniejszych problemów skórnych, z którymi zgłaszają się nasze pacjentki. Wybierz swój obszar poniżej, a dobierzemy spokojną ścieżkę diagnostyki i leczenia.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/rezerwacja"
                  className="shop-gold-cta inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm font-bold"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Umów konsultację</span>
                </Link>
                <Link
                  href="/lp/medycyna-estetyczna"
                  className="shop-alu-btn inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold"
                >
                  <span>Mapa 27 problemów skóry („Od czego zacząć?”)</span>
                  <ArrowRight className="h-4 w-4 text-[#e7c667]" />
                </Link>
                <Link
                  href="/prowadzenie-gojenia?dzial=medycyna-estetyczna"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-4 py-3 text-xs font-bold text-emerald-200 hover:bg-emerald-500/25 transition"
                >
                  <span>💐 Aplikacja Opieki Milenki</span>
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white"
                >
                  <Compass className="h-4 w-4 text-[#e7c667]" />
                  <span>Strona główna</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative h-64 sm:h-72 overflow-hidden rounded-2xl border border-[#d4af37]/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/hero-clinic-lobby.webp"
                alt="Gabinet medycyny estetycznej BM Clinic w Warszawie"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e7c667]">
                    BM Clinic · Wilanów
                  </div>
                  <div className="mt-0.5 font-[family-name:var(--font-fraunces)] text-lg">
                    Indywidualna Kwalifikacja Lekarska
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8 Kafelków Problemów Skórnych z dużymi obrazami (40%+ powierzchni kafla) */}
        <section className="space-y-3">
          <div className="px-1">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e7c667]">
              Wybierz problem skórny
            </span>
            <h2 className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-normal text-white">
              8 najczęstszych obszarów konsultacji estetycznej
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKIN_CONCERN_CARDS.map((card) => {
              const isSelected = activeRoute === card.route;
              if (card.externalHref) {
                return (
                  <Link
                    key={card.route}
                    href={card.externalHref}
                    className="group shop-alu-card rounded-2xl p-4 flex flex-col justify-between gap-3 min-h-[340px] hover:-translate-y-1 transition no-underline"
                  >
                    <div className="h-[146px] w-full overflow-hidden rounded-xl border border-emerald-400/40 bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={card.imageSrc}
                        alt={card.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300">
                        {card.code}
                      </div>
                      <div className="text-base font-bold text-white leading-snug">{card.title}</div>
                      <p className="text-xs leading-relaxed text-slate-300">{card.subtitle}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-xs font-bold text-emerald-300">
                      <span>Otwórz aplikację Milenki</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </Link>
                );
              }

              return (
                <button
                  key={card.route}
                  type="button"
                  onClick={() => handleSelectRoute(card.route, true)}
                  className={`group shop-alu-card rounded-2xl p-4 text-left flex flex-col justify-between gap-3 min-h-[340px] hover:-translate-y-1 transition cursor-pointer ${
                    isSelected ? 'ring-2 ring-[#e7c667]' : ''
                  }`}
                >
                  <div className="h-[146px] w-full overflow-hidden rounded-xl border border-[#d4af37]/30 bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.imageSrc}
                      alt={card.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#e7c667]">
                      {card.code}
                    </div>
                    <div className="text-base font-bold text-white leading-snug">{card.title}</div>
                    <p className="text-xs leading-relaxed text-slate-300">{card.subtitle}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-xs font-semibold text-[#e7c667]">
                    <span>Zobacz wyjaśnienie poniżej</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Zwięzłe 4 przyciski zamiast dawnego rozbudowanego paska i listy 56 stron */}
        <section
          ref={stageRef}
          id="bmclinics-ai-stage"
          className="shop-alu-card rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2"
        >
          <div className="flex flex-wrap gap-2">
            {SIMPLE_TABS.map((tab) => {
              const active = activeRoute === tab.route;
              return (
                <button
                  key={tab.route}
                  type="button"
                  onClick={() => handleSelectRoute(tab.route)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
                    active
                      ? 'bg-[#e7c667] text-zinc-950'
                      : 'bg-white/5 text-slate-200 hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <Link
            href="/medycyna-estetyczna"
            className="text-xs font-semibold text-[#e7c667] hover:underline px-2"
          >
            Pełny katalog technologii dla dociekliwych →
          </Link>
        </section>

        <div className="overflow-hidden rounded-3xl border border-[#d4af37]/30 bg-[#faf8f4]">
          <iframe
            ref={iframeRef}
            src={initialSrc}
            onLoad={unifyIframeVisuals}
            title="BM Clinic — Szczegóły wskazań medycyny estetycznej"
            className="w-full min-h-[680px] border-0 bg-[#faf8f4] overflow-hidden"
          />
        </div>
      </div>
    </div>
  );
}
