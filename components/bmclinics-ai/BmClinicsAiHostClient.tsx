'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowRight, Calendar, Compass, Sparkles } from 'lucide-react';
import SystematizedSolutionsExplorer from '@/components/bmclinics-ai/SystematizedSolutionsExplorer';
import BrandAiVortexIcon from '@/components/brand/BrandAiVortexIcon';

interface BmClinicsAiHostClientProps {
  initialRoute?: string;
}

const SIMPLE_TABS = [
  { route: '/rozwiazania', label: 'Usystematyzowane rozwiązania (7 stref)' },
  { route: '/diagnostyka-skory-warszawa', label: 'Diagnostyka skóry 3D' },
  { route: '/technologie', label: 'Katalog technologii laserowych' },
  { route: '/bezpieczenstwo-zabiegow-laserowych', label: 'Bezpieczeństwo i rekonwalescencja' },
];

export default function BmClinicsAiHostClient({ initialRoute = '/' }: BmClinicsAiHostClientProps) {
  const normalizedInit = useMemo(() => {
    const clean = initialRoute.trim();
    if (!clean || clean === '/') return '/rozwiazania';
    return clean.startsWith('/') ? clean : `/${clean}`;
  }, [initialRoute]);

  const [activeRoute, setActiveRoute] = useState<string>(normalizedInit);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const showIframeDetail = activeRoute !== '/' && activeRoute !== '/rozwiazania' && activeRoute !== '/wskazania';
  const initialSrc = useMemo(
    () => `/bmclinics-ai/index.html#${showIframeDetail ? activeRoute : '/diagnostyka-skory-warszawa'}`,
    [activeRoute, showIframeDetail]
  );

  function handleSelectRoute(route: string, scrollToStage = false) {
    setActiveRoute(route);
    if (route !== '/' && route !== '/rozwiazania' && route !== '/wskazania') {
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
          img[class*="group-hover:scale"],
          img[class*="hover:scale"],
          [class*="group-hover:scale"],
          [class*="hover:scale"] {
            will-change: transform, scale;
            backface-visibility: hidden;
            transition-property: transform, scale, translate, rotate, filter !important;
            transition-duration: 1350ms, 1350ms, 1350ms, 1350ms, 260ms !important;
            transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1), cubic-bezier(0.16, 1, 0.3, 1), cubic-bezier(0.16, 1, 0.3, 1), cubic-bezier(0.16, 1, 0.3, 1), ease !important;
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
        {/* Sekcja Hero „Harmonijne piękno. Precyzja diagnostyki skóry.” z nowym obrazem roboczym oznaczonym do zatwierdzenia przed Vercel */}
        <section className="shop-alu-card rounded-3xl p-6 sm:p-10">
          <div className="grid gap-6 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#e7c667]">
                <BrandAiVortexIcon className="h-4 w-4" size={16} />
                <span>BM Clinic AI · Medycyna Estetyczna Warszawa</span>
              </div>

              <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-normal leading-[1.1] text-white">
                Harmonijne piękno.{' '}
                <span className="italic text-[#e7c667]">Precyzja diagnostyki skóry.</span>
              </h1>

              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
                Uporządkowaliśmy ścieżkę rozwiązań w 7 czytelnych stref anatomicznych. Kliknięcie konkretnego problemu (np. Doliny łez) pokazuje wyłącznie dedykowaną diagnostykę i protokoły dla tej okolicy.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/rezerwacja?serviceId=srv-konsultacja-estetyczna"
                  className="shop-gold-cta inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm font-bold"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Umów konsultację</span>
                </Link>
                <Link
                  href="/lp/medycyna-estetyczna"
                  className="shop-alu-btn inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold"
                >
                  <span>Landing Page Estetyki (27 kafelków)</span>
                  <ArrowRight className="h-4 w-4 text-[#e7c667]" />
                </Link>
                <Link
                  href="/diagnostyka-3d"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/50 bg-cyan-500/15 px-4 py-3 text-xs font-bold text-cyan-200 hover:bg-cyan-500/25 transition"
                >
                  <span>📷 Skaner 3D DepthSender (TrueDepth → Mac)</span>
                </Link>
                <Link
                  href="/prowadzenie-gojenia?dzial=medycyna-estetyczna"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-4 py-3 text-xs font-bold text-emerald-200 hover:bg-emerald-500/25 transition"
                >
                  <span>💐 Aplikacja Bezpieczne gojenie</span>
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

            <div className="lg:col-span-5 relative h-72 sm:h-80 overflow-hidden rounded-2xl border border-[#d4af37]/45 shadow-2xl bg-[#070a10]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/shop/plaque-estetyka-twarz.webp"
                alt="BMClinics.ai — indywidualna kwalifikacja lekarska i diagnostyka skóry 3D"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/35" />


              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e7c667]">
                    BM Clinic · ul. Targowa 44, Warszawa
                  </div>
                  <div className="mt-0.5 font-[family-name:var(--font-fraunces)] text-lg">
                    Indywidualna Kwalifikacja Lekarska i Diagnostyka 3D
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Systematyczna Mapa Rozwiązań (zero rozrzucenia trądziku/naczynek/przebarwień pod Doliną Łez!) */}
        <SystematizedSolutionsExplorer />

        {/* Przełącznik pogłębionych artykułów technologicznych */}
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
                  onClick={() => handleSelectRoute(tab.route, true)}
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
            Pełny katalog technologii laserowych →
          </Link>
        </section>

        {showIframeDetail && (
          <div className="overflow-hidden rounded-3xl border border-[#d4af37]/30 bg-[#faf8f4]">
            <iframe
              ref={iframeRef}
              src={initialSrc}
              onLoad={unifyIframeVisuals}
              title="BM Clinic — Szczegóły technologii medycyny estetycznej"
              className="w-full min-h-[680px] border-0 bg-[#faf8f4] overflow-hidden"
            />
          </div>
        )}
      </div>
    </div>
  );
}
