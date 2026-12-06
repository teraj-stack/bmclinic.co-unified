'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export interface HoloHotspot {
  id: string;
  label: string;
  subtitle: string;
  badge: string;
  href: string;
  external?: boolean;
  /** Percentage bounding box relative to the natural image dimensions (0..100) */
  left: number;
  top: number;
  width: number;
  height: number;
  accent?: 'cyan' | 'amber' | 'emerald';
}

export interface HoloSceneConfig {
  id: '1' | '2' | '3';
  title: string;
  shortLabel: string;
  imageSrc: string;
  naturalWidth: number;
  naturalHeight: number;
  hotspots: HoloHotspot[];
}

export const HOLO_SCENES: Record<'1' | '2' | '3', HoloSceneConfig> = {
  '1': {
    id: '1',
    title: 'Panorama Centrum Dowodzenia · 3 Bazy Danych & Moduły',
    shortLabel: 'Scena 1 · Panorama',
    imageSrc: '/assets/holo/holo-1-hd.webp',
    naturalWidth: 1024,
    naturalHeight: 575,
    hotspots: [
      {
        id: 's1-seo-db1',
        label: 'BAZA 1 · SEO / AEO & 44 Frazy',
        subtitle: 'Analityka samokrytycznych fraz i Studio Blog AI',
        badge: 'DB-1 · LIVE',
        href: '/admin/artykuly-ai',
        left: 1.4,
        top: 42.0,
        width: 14.5,
        height: 22.0,
        accent: 'cyan',
      },
      {
        id: 's1-blog-studio',
        label: 'Blog Kliniczny & Publikacje AI',
        subtitle: 'Opublikowane artykuły edukacyjne i śledzenie CTR',
        badge: 'BLOG · CTR',
        href: '/blog',
        left: 15.6,
        top: 61.5,
        width: 16.2,
        height: 14.8,
        accent: 'cyan',
      },
      {
        id: 's1-mindmap',
        label: 'Drzewo Myśli & Wdrożenia',
        subtitle: 'Interaktywna mapa postępu prac z Milenką',
        badge: 'MAPA 74',
        href: '/taskkill/index.html?map=scalenie-3016',
        external: true,
        left: 32.6,
        top: 49.8,
        width: 9.4,
        height: 10.8,
        accent: 'amber',
      },
      {
        id: 's1-msc-core',
        label: 'BAZA 3 · MySkinCode CDSS & Pasywny Model AI',
        subtitle: 'Kamera 3-parametrowa, biała kartka, lupa makro 4× i krzywa uczenia',
        badge: 'DB-3 · AI CORE',
        href: '/myskincode-tool',
        external: true,
        left: 42.6,
        top: 52.8,
        width: 17.6,
        height: 27.5,
        accent: 'emerald',
      },
      {
        id: 's1-healing-db2',
        label: 'BAZA 2 · Opieka Pozabiegowa Milenki',
        subtitle: 'Pętla Wzmożonej Opieki (2× telefon dziennie) i check-iny gojenia',
        badge: 'DB-2 · OPIEKA',
        href: '/admin/opieka-gojenie',
        left: 57.0,
        top: 52.2,
        width: 10.8,
        height: 11.2,
        accent: 'emerald',
      },
      {
        id: 's1-chronos',
        label: 'Chronos Vault & Kalendarz',
        subtitle: 'Kalendarz tygodniowy, notatki głosowe i Kanban',
        badge: 'VAULT :3022',
        href: '/vault/',
        external: true,
        left: 70.0,
        top: 62.4,
        width: 8.4,
        height: 9.8,
        accent: 'cyan',
      },
      {
        id: 's1-lumadepth',
        label: 'Nakładka LumaDepth 3D & RAW',
        subtitle: 'Sterowniki światła GPU, odbicia i zapis 16-bit TIFF na dysk',
        badge: 'WEBGL2 PRO',
        href: '/lumadepth/',
        external: true,
        left: 84.6,
        top: 41.8,
        width: 13.4,
        height: 24.5,
        accent: 'amber',
      },
      {
        id: 's1-desk-shop',
        label: 'Sklep & Cennik Wyższej Wartości',
        subtitle: 'Zabiegi online, koszyk i zamówienia pacjentów',
        badge: 'SKLEP CML',
        href: '/sklep',
        left: 1.8,
        top: 89.8,
        width: 21.5,
        height: 9.6,
        accent: 'amber',
      },
      {
        id: 's1-desk-patient-app',
        label: '😊 Aplikacja Spokojnego Gojenia (Widok Pacjenta)',
        subtitle: 'Mobilna opieka Milenki: Miś, Chomik, Brzoskwinka i skale obrazkowe',
        badge: 'APLIKACJA 🩹',
        href: '/prowadzenie-gojenia',
        left: 32.0,
        top: 90.2,
        width: 27.2,
        height: 9.2,
        accent: 'emerald',
      },
      {
        id: 's1-desk-admin',
        label: 'Klasyczny Pulpit Admina & Usługi',
        subtitle: 'Zamówienia, katalog usług, 2FA i ustawienia CMS',
        badge: 'ADMIN CMS',
        href: '/admin',
        left: 64.2,
        top: 89.8,
        width: 31.8,
        height: 9.6,
        accent: 'cyan',
      },
    ],
  },
  '2': {
    id: '2',
    title: 'Sala Dowodzenia (Perspektywa Lewa) · 3 Bazy Danych & Telemetria',
    shortLabel: 'Scena 2 · Stół Lewy',
    imageSrc: '/assets/holo/holo-2-hd.webp',
    naturalWidth: 1024,
    naturalHeight: 460,
    hotspots: [
      {
        id: 's2-top-left',
        label: 'Pulpit Główny Admina',
        subtitle: 'Przychody, wizyty w tygodniu, szybkie linki i tunele HTTPS',
        badge: 'ADMIN HOME',
        href: '/admin',
        left: 2.2,
        top: 1.2,
        width: 19.2,
        height: 18.8,
        accent: 'cyan',
      },
      {
        id: 's2-global-network',
        label: 'BAZA 1 · Analityka 44 Fraz & Studio AI',
        subtitle: 'Pokrycie samokrytycznych fraz pacjentek, rozmowa z AI i publikacja 1-klik',
        badge: 'BAZA 1 · SEO/AEO',
        href: '/admin/artykuly-ai',
        left: 1.8,
        top: 17.5,
        width: 30.2,
        height: 33.5,
        accent: 'amber',
      },
      {
        id: 's2-mid-left-chart',
        label: 'Drzewo Myśli (Scalenie & Plan Dnia)',
        subtitle: 'Pełna mapa wykonanych i bieżących zadań zespołu',
        badge: 'MINDMAP',
        href: '/taskkill/index.html?map=scalenie-3016',
        external: true,
        left: 29.0,
        top: 12.8,
        width: 11.8,
        height: 14.5,
        accent: 'cyan',
      },
      {
        id: 's2-center-towers',
        label: 'BAZA 3 · MySkinCode CDSS & Kamera QR',
        subtitle: '3 parametry optyczne, kalibracja białą kartką, makro 4× i krzywa uczenia',
        badge: 'BAZA 3 · MSC',
        href: '/myskincode-tool',
        external: true,
        left: 40.0,
        top: 24.8,
        width: 15.0,
        height: 38.0,
        accent: 'emerald',
      },
      {
        id: 's2-center-top',
        label: 'Katalog Kodów Skóry MSC-MATRIX',
        subtitle: '9 fenotypów × G0–G3 oraz przypisane procedury laserowe i RF',
        badge: 'MSC LIBRARY',
        href: '/msc',
        external: true,
        left: 49.4,
        top: 15.5,
        width: 12.8,
        height: 13.0,
        accent: 'cyan',
      },
      {
        id: 's2-sustainable-care',
        label: 'BAZA 2 · Pętla Wzmożonej Opieki Milenki',
        subtitle: 'Panel lekarski check-inów (ból, niepokój, dyskomfort, telefony 2× dziennie)',
        badge: 'BAZA 2 · GOJENIE',
        href: '/admin/opieka-gojenie',
        left: 69.5,
        top: 12.5,
        width: 12.8,
        height: 15.2,
        accent: 'emerald',
      },
      {
        id: 's2-mid-right-map',
        label: '😊 Aplikacja Mobilna Pacjenta (Poznaj Milenkę)',
        subtitle: 'Drzewo Korzyści, 4 maskotki, Kalendarz Gojenia i pobranie aplikacji',
        badge: 'STREFA PACJENTA',
        href: '/prowadzenie-gojenia',
        left: 63.8,
        top: 29.5,
        width: 15.2,
        height: 14.5,
        accent: 'emerald',
      },
      {
        id: 's2-ai-insights',
        label: 'Aplikacja Nakładkowa LumaDepth 3D',
        subtitle: 'Silnik światła GPU, wtyczka Chrome i eksport RAW/TIFF na dysk',
        badge: 'AI & 3D GPU',
        href: '/lumadepth/',
        external: true,
        left: 86.6,
        top: 9.8,
        width: 12.4,
        height: 16.5,
        accent: 'amber',
      },
      {
        id: 's2-cam-grid',
        label: 'Chronos Vault · Kalendarz i Notatki Głosowe',
        subtitle: 'Harmonogram wizyt, dyktowanie zadań pl-PL i OCR pisma',
        badge: 'CHRONOS :3022',
        href: '/vault/',
        external: true,
        left: 79.8,
        top: 38.6,
        width: 10.0,
        height: 14.2,
        accent: 'cyan',
      },
      {
        id: 's2-table-left',
        label: 'Magazyn, Usługi & Zamówienia',
        subtitle: 'Zarządzanie cennikiem wyższej wartości, koszykiem i płatnościami',
        badge: 'USŁUGI & SKLEP',
        href: '/admin/uslugi',
        left: 1.5,
        top: 71.0,
        width: 24.8,
        height: 26.5,
        accent: 'amber',
      },
    ],
  },
  '3': {
    id: '3',
    title: 'Sala Dowodzenia (Perspektywa Prawa) · Landing Page’e & Ścieżki Kliniczne',
    shortLabel: 'Scena 3 · Stół Prawy',
    imageSrc: '/assets/holo/holo-3-hd.webp',
    naturalWidth: 1024,
    naturalHeight: 460,
    hotspots: [
      {
        id: 's3-ai-left',
        label: 'LP Medycyna Estetyczna („Od czego zacząć?”)',
        subtitle: 'Zatwierdzony landing page estetyczny połączony z BMClinics.ai',
        badge: 'LP · ESTETYKA',
        href: '/lp/medycyna-estetyczna',
        left: 1.0,
        top: 9.8,
        width: 12.4,
        height: 16.5,
        accent: 'amber',
      },
      {
        id: 's3-flebologia',
        label: 'LP Flebologia (Do odbioru · min. 4 segmenty)',
        subtitle: 'Żylaki, pajączki, USG Doppler i małoinwazyjne leczenie naczyń',
        badge: 'LP · FLEBOLOGIA',
        href: '/lp/flebologia',
        left: 17.7,
        top: 12.5,
        width: 12.8,
        height: 15.2,
        accent: 'cyan',
      },
      {
        id: 's3-chirurgia',
        label: 'LP Chirurgia Ogólna 1-Dnia (Do odbioru)',
        subtitle: 'Znamiona, tłuszczaki, kaszaki i chirurgia ambulatoryjna',
        badge: 'LP · CHIRURGIA',
        href: '/lp/chirurgia-ogolna',
        left: 21.0,
        top: 29.5,
        width: 15.2,
        height: 14.5,
        accent: 'amber',
      },
      {
        id: 's3-prokto-grid',
        label: 'LP Proktologia (Wariant 1 + Wariant 2 RUTA)',
        subtitle: 'Porównanie i dobór docelowego landing page’a proktologicznego',
        badge: 'LP · PROKTOLOGIA',
        href: '/lp/proktologia',
        left: 10.2,
        top: 38.6,
        width: 10.0,
        height: 14.2,
        accent: 'emerald',
      },
      {
        id: 's3-center-top',
        label: 'Hub Wszystkich Landing Page’y (/lp)',
        subtitle: 'Rotacyjne i tematyczne strony docelowe pod artykuły z Bloga AI',
        badge: 'ROTACJA LP',
        href: '/lp',
        left: 37.8,
        top: 15.5,
        width: 12.8,
        height: 13.0,
        accent: 'cyan',
      },
      {
        id: 's3-center-towers',
        label: '😊 Aplikacja Opieki Pozabiegowej Milenki',
        subtitle: 'Dzienniczek Gojenia + Pętla Wzmożonej Opieki (Baza 2)',
        badge: 'GOJENIE · LIVE',
        href: '/prowadzenie-gojenia',
        left: 45.0,
        top: 24.8,
        width: 15.0,
        height: 38.0,
        accent: 'emerald',
      },
      {
        id: 's3-mid-right',
        label: 'Panel Lekarski Gojenia (/admin/opieka-gojenie)',
        subtitle: 'Alerty bólu/niepokoju i rejestr telefonów porannych i popołudniowych',
        badge: 'BAZA 2 · ADMIN',
        href: '/admin/opieka-gojenie',
        left: 59.2,
        top: 12.8,
        width: 11.8,
        height: 14.5,
        accent: 'emerald',
      },
      {
        id: 's3-large-right',
        label: 'BAZA 3 · MySkinCode CDSS & Lupa Makro 4×',
        subtitle: 'Diagnostyka optyczna skóry, kod MSC i dobór parametrów lasera/RF',
        badge: 'BAZA 3 · QR',
        href: '/myskincode-tool',
        external: true,
        left: 68.0,
        top: 17.5,
        width: 30.2,
        height: 33.5,
        accent: 'cyan',
      },
      {
        id: 's3-top-right',
        label: 'BAZA 1 · Analityka 44 Fraz & Artykuły AI',
        subtitle: 'Konwersacyjne Studio Lekarskie AI (Gemini + Ollama + NotebookLM)',
        badge: 'BAZA 1 · AI',
        href: '/admin/artykuly-ai',
        left: 78.6,
        top: 1.2,
        width: 19.2,
        height: 18.8,
        accent: 'amber',
      },
      {
        id: 's3-table-right',
        label: 'Cennik & Sklep Online BM Clinic',
        subtitle: 'Katalog procedur wyższej wartości i szybkie płatności online',
        badge: 'CENNIK /cennik',
        href: '/cennik',
        left: 73.7,
        top: 71.0,
        width: 24.8,
        height: 26.5,
        accent: 'amber',
      },
    ],
  },
};

export default function HoloCommandDeckClient({ sceneId }: { sceneId: '1' | '2' | '3' }) {
  const scene = HOLO_SCENES[sceneId] || HOLO_SCENES['1'];
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [showGuides, setShowGuides] = useState(true);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [coverBox, setCoverBox] = useState<{ width: number; height: number; left: number; top: number } | null>(null);

  // Lock body scroll and compute exact cover rectangle so hotspots stay 100% pixel-locked to the levitating screens
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const updateCover = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const imgAspect = scene.naturalWidth / scene.naturalHeight;
      const winAspect = vw / Math.max(vh, 1);

      let width: number;
      let height: number;
      if (winAspect > imgAspect) {
        width = vw;
        height = vw / imgAspect;
      } else {
        height = vh;
        width = vh * imgAspect;
      }
      setCoverBox({
        width,
        height,
        left: (vw - width) / 2,
        top: (vh - height) / 2,
      });
    };

    updateCover();
    window.addEventListener('resize', updateCover);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('resize', updateCover);
    };
  }, [scene.naturalWidth, scene.naturalHeight]);

  // Rewrite localhost:3022 / :3030 dynamically when accessed via LAN or Cloudflare tunnel
  const resolveHref = (rawHref: string) => {
    if (typeof window === 'undefined') return rawHref;
    const h = window.location.hostname;
    if (h && h !== 'localhost' && h !== '127.0.0.1' && rawHref.startsWith('http://localhost:')) {
      return rawHref.replace('http://localhost:', `http://${h}:`);
    }
    return rawHref;
  };

  const activeHotspot = scene.hotspots.find((h) => h.id === hoveredId) || null;

  return (
    <div
      ref={viewportRef}
      className="fixed inset-0 z-[9999] h-dvh w-screen overflow-hidden bg-[#02060d] select-none"
    >
      {/* Full-bleed razor-sharp graphic + exact pixel-locked levitating screen hotspots */}
      <div
        style={
          coverBox
            ? {
                position: 'absolute',
                width: `${coverBox.width}px`,
                height: `${coverBox.height}px`,
                left: `${coverBox.left}px`,
                top: `${coverBox.top}px`,
              }
            : { position: 'absolute', inset: 0 }
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={scene.imageSrc}
          alt={scene.title}
          draggable={false}
          className="h-full w-full object-fill pointer-events-none"
        />

        {scene.hotspots.map((spot) => {
          const isHovered = hoveredId === spot.id;
          const borderPalette =
            spot.accent === 'amber'
              ? 'border-amber-300/85 shadow-[0_0_28px_rgba(251,191,36,0.55),inset_0_0_18px_rgba(251,191,36,0.22)]'
              : spot.accent === 'emerald'
                ? 'border-emerald-300/85 shadow-[0_0_28px_rgba(52,211,153,0.55),inset_0_0_18px_rgba(52,211,153,0.22)]'
                : 'border-cyan-300/85 shadow-[0_0_28px_rgba(34,211,238,0.55),inset_0_0_18px_rgba(34,211,238,0.22)]';

          const idleGuide = showGuides
            ? spot.accent === 'amber'
              ? 'border-amber-300/40 bg-amber-400/[0.05] shadow-[0_0_14px_rgba(251,191,36,0.18)]'
              : spot.accent === 'emerald'
                ? 'border-emerald-300/40 bg-emerald-400/[0.05] shadow-[0_0_14px_rgba(52,211,153,0.18)]'
                : 'border-cyan-300/40 bg-cyan-400/[0.05] shadow-[0_0_14px_rgba(34,211,238,0.18)]'
            : 'border-transparent bg-transparent';

          const resolved = resolveHref(spot.href);

          return (
            <a
              key={spot.id}
              href={resolved}
              onMouseEnter={() => setHoveredId(spot.id)}
              onMouseLeave={() => setHoveredId((prev) => (prev === spot.id ? null : prev))}
              onFocus={() => setHoveredId(spot.id)}
              onBlur={() => setHoveredId(null)}
              style={{
                left: `${Math.max(0.4, spot.left - 1.2)}%`,
                top: `${Math.max(0.6, spot.top - 1.4)}%`,
                width: `${Math.min(99, spot.width + 2.4)}%`,
                height: `${Math.min(98, spot.height + 2.8)}%`,
              }}
              aria-label={`${spot.label} — ${spot.subtitle}`}
              className={`group absolute rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between p-2 ${
                isHovered ? `${borderPalette} bg-cyan-950/35 scale-[1.015] z-30` : `${idleGuide} z-20`
              }`}
            >
              {/* Subtle top-left holographic status tag */}
              <div
                className={`inline-flex self-start items-center gap-1.5 rounded-md px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase backdrop-blur-md transition-opacity duration-150 ${
                  isHovered
                    ? 'opacity-100 bg-[#04111f]/92 text-cyan-200 border border-cyan-300/50'
                    : showGuides
                      ? 'opacity-90 bg-[#04111f]/75 text-cyan-100/95 border border-cyan-400/30'
                      : 'opacity-0 group-hover:opacity-100 bg-[#04111f]/90 text-cyan-200'
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 animate-pulse" />
                <span className="truncate max-w-[180px]">{spot.badge}</span>
              </div>

              {/* Crisp floating label at bottom of levitating screen */}
              <div
                className={`rounded-lg px-2.5 py-1.5 backdrop-blur-md transition-all duration-150 ${
                  isHovered
                    ? 'opacity-100 bg-[#030b16]/92 border border-cyan-300/45 text-white'
                    : showGuides
                      ? 'opacity-90 bg-[#030b16]/72 border border-white/15 text-slate-100'
                      : 'opacity-0 group-hover:opacity-100 bg-[#030b16]/90 text-white'
                }`}
              >
                <div className="text-[11px] sm:text-xs font-semibold leading-tight line-clamp-1">
                  {spot.label}
                </div>
                {isHovered && (
                  <div className="mt-0.5 text-[10px] text-cyan-100/85 leading-snug line-clamp-2">
                    {spot.subtitle}
                  </div>
                )}
              </div>
            </a>
          );
        })}
      </div>

      {/* Minimal floating top HUD bar (never obscures the levitating screens) */}
      <div className="fixed top-3 left-1/2 -translate-x-1/2 z-40 flex flex-wrap items-center justify-center gap-2 rounded-full border border-cyan-400/35 bg-[#040c17]/85 px-3.5 py-1.5 text-xs text-slate-100 shadow-[0_12px_36px_rgba(0,0,0,0.75)] backdrop-blur-md">
        <Link
          href="/admin"
          className="rounded-full border border-amber-400/50 bg-amber-400/15 px-3 py-1 font-semibold text-amber-200 hover:bg-amber-400/25 transition whitespace-nowrap"
        >
          ← Pulpit Admina
        </Link>
        <span className="h-3.5 w-px bg-white/15" />
        {(['1', '2', '3'] as const).map((id) => (
          <Link
            key={id}
            href={`/admin/holo/${id}`}
            className={`rounded-full px-3 py-1 font-semibold transition whitespace-nowrap ${
              sceneId === id
                ? 'bg-cyan-400 text-[#03101c] shadow-[0_0_16px_rgba(34,211,238,0.55)]'
                : 'text-cyan-100/80 hover:bg-white/10 hover:text-white'
            }`}
          >
            {HOLO_SCENES[id].shortLabel}
          </Link>
        ))}
        <span className="h-3.5 w-px bg-white/15" />
        <a
          href="/vault/"
          className="rounded-full border border-indigo-400/55 bg-indigo-500/25 px-3 py-1 font-bold text-indigo-100 hover:bg-indigo-500/40 transition whitespace-nowrap"
        >
          🏛️ Chronos Vault
        </a>
        <Link
          href="/admin/opieka-gojenie"
          className="rounded-full border border-emerald-400/55 bg-emerald-500/20 px-3 py-1 font-bold text-emerald-100 hover:bg-emerald-500/35 transition whitespace-nowrap"
        >
          😊 Opieka Milenki
        </Link>
        <a
          href="/myskincode-tool"
          className="rounded-full border border-sky-400/55 bg-sky-500/20 px-3 py-1 font-bold text-sky-100 hover:bg-sky-500/35 transition whitespace-nowrap"
        >
          📱 MySkinCode
        </a>
        <span className="h-3.5 w-px bg-white/15" />
        <button
          type="button"
          onClick={() => setShowGuides((v) => !v)}
          className={`rounded-full border px-3 py-1 font-medium transition whitespace-nowrap cursor-pointer ${
            showGuides
              ? 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200'
              : 'border-white/15 bg-white/5 text-slate-300 hover:text-white'
          }`}
        >
          {showGuides ? 'Obrysy ekranów: WŁ' : 'Czysta grafika (hover)'}
        </button>
      </div>

      {/* Bottom dynamic status readout when hovering any levitating screen */}
      {activeHotspot && (
        <div className="pointer-events-none fixed bottom-4 left-1/2 -translate-x-1/2 z-40 rounded-2xl border border-cyan-300/45 bg-[#030b16]/92 px-5 py-2.5 text-center shadow-[0_14px_40px_rgba(0,0,0,0.8)] backdrop-blur-md">
          <div className="text-xs font-bold tracking-wide text-cyan-300">{activeHotspot.label}</div>
          <div className="text-[11px] text-slate-200 mt-0.5">{activeHotspot.subtitle} · Kliknij ekran, aby przejść →</div>
        </div>
      )}
    </div>
  );
}
