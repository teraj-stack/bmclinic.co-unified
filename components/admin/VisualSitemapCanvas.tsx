'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Hand,
  Layers,
  Maximize2,
  Monitor,
  MousePointer2,
  RefreshCw,
  Smartphone,
  Tablet,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  HomeArtboard,
  OKliniceArtboard,
  OfertaArtboard,
  ZabiegiKategoriaArtboard,
  ZabiegSzczegolyArtboard,
  ZespolArtboard,
} from './visual-sitemap/ArtboardsPartA';
import {
  CennikArtboard,
  EfektyArtboard,
  BazaWiedzyArtboard,
  BazaWiedzyArtykulArtboard,
  FaqArtboard,
  KontaktArtboard,
} from './visual-sitemap/ArtboardsPartB';

type CanvasGroupId = 'live-core' | 'live-specialties' | 'live-lp' | 'live-all' | 'mockups';

interface LiveScreenSpec {
  kind: 'live';
  id: string;
  index: string;
  label: string;
  shortLabel: string;
  category: string;
  url: string;
  defaultHeight: number;
}

interface MockupScreenSpec {
  kind: 'mockup';
  id: string;
  index: string;
  label: string;
  shortLabel: string;
  category: string;
  render: () => React.ReactNode;
}

type ScreenSpec = LiveScreenSpec | MockupScreenSpec;

interface CaptureManifestEntry {
  id: string;
  url: string;
  src: string;
  width: number;
  height: number;
  dpr?: number;
}

interface CaptureManifest {
  capturedAt: string | null;
  dpr?: number;
  format?: string;
  screens: Record<string, CaptureManifestEntry>;
}

const ARTBOARD_WIDTH = 1280;
const ARTBOARD_GAP = 84;
const CANVAS_PAD_X = 96;
const CANVAS_PAD_Y = 72;

const LIVE_CORE_SCREENS: LiveScreenSpec[] = [
  { kind: 'live', id: 'live-home', index: '01', label: 'bmclinic.co (Home)', shortLabel: 'Home', category: 'Główna', url: '/', defaultHeight: 4200 },
  { kind: 'live', id: 'live-prokto', index: '02', label: '/proktologia', shortLabel: 'Proktologia', category: 'Specjalizacja', url: '/proktologia', defaultHeight: 4200 },
  { kind: 'live', id: 'live-flebo', index: '03', label: '/flebologia', shortLabel: 'Flebologia', category: 'Specjalizacja', url: '/flebologia', defaultHeight: 4200 },
  { kind: 'live', id: 'live-chirurgia', index: '04', label: '/uslugi/chirurgia-ogolna', shortLabel: 'Chirurgia', category: 'Specjalizacja', url: '/uslugi/chirurgia-ogolna', defaultHeight: 3600 },
  { kind: 'live', id: 'live-estetyka', index: '05', label: '/medycyna-estetyczna', shortLabel: 'Estetyka', category: 'Specjalizacja', url: '/medycyna-estetyczna', defaultHeight: 3800 },
  { kind: 'live', id: 'live-strefa', index: '06', label: '/strefa-pacjenta', shortLabel: 'Strefa Pacjenta', category: 'Pacjent', url: '/strefa-pacjenta', defaultHeight: 3200 },
  { kind: 'live', id: 'live-calmheal', index: '07', label: '/prowadzenie-gojenia', shortLabel: 'Bezpieczne gojenie', category: 'Aplikacja', url: '/prowadzenie-gojenia', defaultHeight: 3600 },
  { kind: 'live', id: 'live-rezerwacja', index: '08', label: '/rezerwacja', shortLabel: 'Rezerwacja', category: 'Rezerwacja', url: '/rezerwacja', defaultHeight: 2600 },
  { kind: 'live', id: 'live-cennik', index: '09', label: '/cennik', shortLabel: 'Zapłać online', category: 'Sklep & Ceny', url: '/cennik', defaultHeight: 3400 },
  { kind: 'live', id: 'live-lekarze', index: '10', label: '/lekarze', shortLabel: 'Lekarze', category: 'Zespół', url: '/lekarze', defaultHeight: 3000 },
  { kind: 'live', id: 'live-faq', index: '11', label: '/faq', shortLabel: 'FAQ', category: 'Pomoc', url: '/faq', defaultHeight: 2800 },
  { kind: 'live', id: 'live-kontakt', index: '12', label: '/kontakt', shortLabel: 'Kontakt', category: 'Kontakt', url: '/kontakt', defaultHeight: 2800 },
];

const LIVE_SPECIALTY_SCREENS: LiveScreenSpec[] = [
  { kind: 'live', id: 'rez-prokto', index: '01', label: '/rezerwacja/proktologia', shortLabel: 'Rez. Proktologia', category: 'Rezerwacja', url: '/rezerwacja/proktologia', defaultHeight: 3200 },
  { kind: 'live', id: 'rez-flebo', index: '02', label: '/rezerwacja/flebologia', shortLabel: 'Rez. Flebologia', category: 'Rezerwacja', url: '/rezerwacja/flebologia', defaultHeight: 3200 },
  { kind: 'live', id: 'rez-chirurgia', index: '03', label: '/rezerwacja/chirurgia-ogolna', shortLabel: 'Rez. Chirurgia', category: 'Rezerwacja', url: '/rezerwacja/chirurgia-ogolna', defaultHeight: 3200 },
  { kind: 'live', id: 'rez-estetyka', index: '04', label: '/rezerwacja/medycyna-estetyczna', shortLabel: 'Rez. Estetyka', category: 'Rezerwacja', url: '/rezerwacja/medycyna-estetyczna', defaultHeight: 3200 },
  { kind: 'live', id: 'blog-prokto', index: '05', label: '/blog/proktologia', shortLabel: 'Blog Proktologia', category: 'Edukacja', url: '/blog/proktologia', defaultHeight: 2800 },
  { kind: 'live', id: 'blog-flebo', index: '06', label: '/blog/flebologia', shortLabel: 'Blog Flebologia', category: 'Edukacja', url: '/blog/flebologia', defaultHeight: 2800 },
  { kind: 'live', id: 'blog-chirurgia', index: '07', label: '/blog/chirurgia-ogolna', shortLabel: 'Blog Chirurgia', category: 'Edukacja', url: '/blog/chirurgia-ogolna', defaultHeight: 2800 },
  { kind: 'live', id: 'blog-estetyka', index: '08', label: '/blog/medycyna-estetyczna', shortLabel: 'Blog Estetyka', category: 'Edukacja', url: '/blog/medycyna-estetyczna', defaultHeight: 2800 },
  { kind: 'live', id: 'live-dziennik', index: '09', label: '/proktologia/dziennik-objawow', shortLabel: 'Dziennik objawów', category: 'Aplikacja', url: '/proktologia/dziennik-objawow', defaultHeight: 2600 },
  { kind: 'live', id: 'live-objawy', index: '10', label: '/proktologia/objawy', shortLabel: 'Objawy', category: 'Aplikacja', url: '/proktologia/objawy', defaultHeight: 2800 },
  { kind: 'live', id: 'live-pilne', index: '11', label: '/proktologia/pilne-objawy', shortLabel: 'Pilne objawy', category: 'Alarmowe', url: '/proktologia/pilne-objawy', defaultHeight: 2000 },
  { kind: 'live', id: 'live-chirurgia-zabieg', index: '12', label: '/chirurgia/wrastajacy-paznokiec', shortLabel: 'Zabieg Chirurgia', category: 'Podstrona zabiegu', url: '/chirurgia/wrastajacy-paznokiec', defaultHeight: 2400 },
];

const LIVE_LP_SCREENS: LiveScreenSpec[] = [
  { kind: 'live', id: 'lp-prokto', index: '01', label: '/lp/proktologia', shortLabel: 'LP Proktologia', category: 'Landing Page', url: '/lp/proktologia', defaultHeight: 3800 },
  { kind: 'live', id: 'lp-flebo', index: '02', label: '/lp/flebologia', shortLabel: 'LP Flebologia', category: 'Landing Page', url: '/lp/flebologia', defaultHeight: 3800 },
  { kind: 'live', id: 'lp-chirurgia', index: '03', label: '/lp/chirurgia-ogolna', shortLabel: 'LP Chirurgia', category: 'Landing Page', url: '/lp/chirurgia-ogolna', defaultHeight: 3600 },
  { kind: 'live', id: 'lp-estetyka', index: '04', label: '/lp/medycyna-estetyczna', shortLabel: 'LP Estetyka', category: 'Landing Page', url: '/lp/medycyna-estetyczna', defaultHeight: 3600 },
  { kind: 'live', id: 'live-klinika', index: '05', label: '/klinika', shortLabel: 'O klinice', category: 'Marka', url: '/klinika', defaultHeight: 3400 },
  { kind: 'live', id: 'live-ewizyty', index: '06', label: '/e-wizyty', shortLabel: 'Teleporady', category: 'Online', url: '/e-wizyty', defaultHeight: 3000 },
  { kind: 'live', id: 'live-blog', index: '07', label: '/blog', shortLabel: 'Blog / Wiedza', category: 'Edukacja', url: '/blog', defaultHeight: 3000 },
  { kind: 'live', id: 'live-technologie', index: '08', label: '/technologie', shortLabel: 'Technologie', category: 'Sprzęt', url: '/technologie', defaultHeight: 3000 },
];

const LIVE_ALL_SCREENS: LiveScreenSpec[] = [
  ...LIVE_CORE_SCREENS,
  ...LIVE_SPECIALTY_SCREENS,
  ...LIVE_LP_SCREENS,
].map((s, i) => ({
  ...s,
  index: String(i + 1).padStart(2, '0'),
}));

const MOCKUP_SCREENS: MockupScreenSpec[] = [
  { kind: 'mockup', id: 'm-home', index: '01', label: 'bmclinic.co (Home)', shortLabel: 'Home', category: 'Makieta', render: () => <HomeArtboard /> },
  { kind: 'mockup', id: 'm-oklinice', index: '02', label: '/o-klinice', shortLabel: 'O klinice', category: 'Makieta', render: () => <OKliniceArtboard /> },
  { kind: 'mockup', id: 'm-oferta', index: '03', label: '/oferta', shortLabel: 'Oferta', category: 'Makieta', render: () => <OfertaArtboard /> },
  { kind: 'mockup', id: 'm-kat', index: '04', label: '/zabiegi/{kategoria}', shortLabel: 'Kategoria', category: 'Makieta', render: () => <ZabiegiKategoriaArtboard /> },
  { kind: 'mockup', id: 'm-zabieg', index: '05', label: '/zabieg/{szczegoly}', shortLabel: 'Zabieg LP', category: 'Makieta', render: () => <ZabiegSzczegolyArtboard /> },
  { kind: 'mockup', id: 'm-zespol', index: '06', label: '/zespol', shortLabel: 'Zespół', category: 'Makieta', render: () => <ZespolArtboard /> },
  { kind: 'mockup', id: 'm-cennik', index: '07', label: '/cennik', shortLabel: 'Cennik', category: 'Makieta', render: () => <CennikArtboard /> },
  { kind: 'mockup', id: 'm-efekty', index: '08', label: '/efekty', shortLabel: 'Efekty', category: 'Makieta', render: () => <EfektyArtboard /> },
  { kind: 'mockup', id: 'm-baza', index: '09', label: '/baza-wiedzy', shortLabel: 'Baza wiedzy', category: 'Makieta', render: () => <BazaWiedzyArtboard /> },
  { kind: 'mockup', id: 'm-artykul', index: '10', label: '/baza-wiedzy/{artykul}', shortLabel: 'Artykuł', category: 'Makieta', render: () => <BazaWiedzyArtykulArtboard /> },
  { kind: 'mockup', id: 'm-faq', index: '11', label: '/faq', shortLabel: 'FAQ', category: 'Makieta', render: () => <FaqArtboard /> },
  { kind: 'mockup', id: 'm-kontakt', index: '12', label: '/kontakt', shortLabel: 'Kontakt', category: 'Makieta', render: () => <KontaktArtboard /> },
];

const RealCapturedArtboard = React.memo(function RealCapturedArtboard({
  screen,
  entry,
  versionTag,
}: {
  screen: LiveScreenSpec;
  entry?: CaptureManifestEntry;
  versionTag: string;
}) {
  const baseSrc = entry?.src || `/visual-sitemap-captures/${screen.id}.webp`;
  const src = versionTag ? `${baseSrc}?v=${encodeURIComponent(versionTag)}` : baseSrc;
  const height = entry?.height || screen.defaultHeight;

  return (
    <div
      className="relative w-[1280px] overflow-hidden rounded-2xl bg-[#0D131D] shadow-[0_24px_80px_rgba(0,0,0,0.65)] ring-1 ring-white/15"
      style={{ minHeight: `${Math.min(height, 1400)}px` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={`Rzeczywisty ekran ${screen.label}`}
        width={1280}
        height={height}
        loading="eager"
        decoding="sync"
        draggable={false}
        style={{ imageRendering: '-webkit-optimize-contrast' }}
        className="block w-[1280px] h-auto select-none pointer-events-none"
      />
    </div>
  );
});

const ScreensRow = React.memo(function ScreensRow({
  screens,
  tool,
  manifest,
  versionTag,
  didMoveRef,
  onOpenPreview,
}: {
  screens: ScreenSpec[];
  tool: 'pan' | 'interact';
  manifest: CaptureManifest;
  versionTag: string;
  didMoveRef: React.MutableRefObject<boolean>;
  onOpenPreview: (idx: number) => void;
}) {
  return (
    <div className="flex flex-row items-start" style={{ gap: `${ARTBOARD_GAP}px` }}>
      {screens.map((screen, idx) => (
        <div
          key={screen.id}
          className="flex shrink-0 flex-col"
          style={{ width: `${ARTBOARD_WIDTH}px` }}
        >
          {/* FIGMA-STYLE LIGHT-GRAY URL LABEL ABOVE EACH ARTBOARD */}
          <div className="mb-5 flex items-center justify-between gap-4 px-1">
            <div className="flex items-center gap-3">
              <span className="rounded bg-[#2E2E2E] px-2.5 py-1 font-mono text-[18px] font-bold text-[#DFC6A7]">
                {screen.index}
              </span>
              <span className="font-mono text-[24px] font-medium tracking-tight text-[#B8B8B8]">
                {screen.label}
              </span>
              <span className="rounded-full border border-white/15 bg-[#2A2A2A] px-3 py-0.5 text-[14px] font-medium text-[#9A9A9A]">
                {screen.category} · 2× Retina
              </span>
              {screen.kind === 'live' && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-0.5 text-[13px] font-semibold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  BMCLINIC.CO
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {screen.kind === 'live' && (
                <a
                  href={screen.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-canvas-action="true"
                  data-bm-no-3d="true"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#262626] px-3.5 py-2 text-[15px] font-semibold text-[#D4D4D4] hover:border-white/35 hover:text-white no-underline"
                >
                  <ExternalLink className="h-4 w-4" />
                  Otwórz
                </a>
              )}
              <button
                type="button"
                data-canvas-action="true"
                data-bm-no-3d="true"
                onClick={() => onOpenPreview(idx)}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-[#2F2F2F] px-4 py-2 text-[16px] font-semibold text-white hover:border-[#DFC6A7] hover:bg-[#3A3A3A]"
              >
                <Eye className="h-5 w-5 text-[#DFC6A7]" />
                Podgląd 1:1
              </button>
            </div>
          </div>

          {/* FULL-PAGE ARTBOARD FRAME */}
          <div
            onDoubleClick={() => onOpenPreview(idx)}
            onClick={() => {
              if (!didMoveRef.current) {
                if (screen.kind === 'live' || tool === 'pan') {
                  onOpenPreview(idx);
                }
              }
            }}
            className={`cursor-pointer rounded-2xl transition ring-2 ${
              tool === 'pan'
                ? 'ring-transparent hover:ring-[#0D99FF]'
                : 'ring-white/10 hover:ring-[#DFC6A7]'
            }`}
          >
            {screen.kind === 'live' ? (
              <RealCapturedArtboard
                screen={screen}
                entry={manifest.screens[screen.id]}
                versionTag={versionTag}
              />
            ) : (
              <div className={tool === 'pan' ? 'pointer-events-none select-none' : 'select-text'}>
                {screen.render()}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
});

export default function VisualSitemapCanvas() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const zoomLabelRef = useRef<HTMLSpanElement>(null);

  const transformRef = useRef<{ x: number; y: number; scale: number }>({ x: 24, y: 20, scale: 0.34 });
  const rafRef = useRef<number | null>(null);

  const [group, setGroup] = useState<CanvasGroupId>('live-core');
  const [tool, setTool] = useState<'pan' | 'interact'>('pan');
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ mx: number; my: number; px: number; py: number } | null>(null);
  const didMoveRef = useRef(false);
  const spaceDownRef = useRef(false);

  const [manifest, setManifest] = useState<CaptureManifest>({ capturedAt: null, screens: {} });
  const [cacheBust, setCacheBust] = useState<number>(0);
  const [capturing, setCapturing] = useState(false);
  const [captureError, setCaptureError] = useState<string | null>(null);

  const [previewIdx, setPreviewIdx] = useState<number | null>(null);
  const [previewViewport, setPreviewViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [previewReload, setPreviewReload] = useState(0);

  const screens: ScreenSpec[] = useMemo(() => {
    if (group === 'live-core') return LIVE_CORE_SCREENS;
    if (group === 'live-specialties') return LIVE_SPECIALTY_SCREENS;
    if (group === 'live-lp') return LIVE_LP_SCREENS;
    if (group === 'live-all') return LIVE_ALL_SCREENS;
    return MOCKUP_SCREENS;
  }, [group]);

  const versionTag = useMemo(() => {
    if (cacheBust) return String(cacheBust);
    return manifest.capturedAt || '';
  }, [cacheBust, manifest.capturedAt]);

  const capturedLabel = useMemo(() => {
    if (!manifest.capturedAt) return null;
    try {
      const d = new Date(manifest.capturedAt);
      return d.toLocaleString('pl-PL', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return null;
    }
  }, [manifest.capturedAt]);

  const totalContentWidth = useMemo(
    () => screens.length * ARTBOARD_WIDTH + (screens.length - 1) * ARTBOARD_GAP + CANVAS_PAD_X * 2,
    [screens.length]
  );

  // Load capture manifest metadata (exact heights & timestamp)
  useEffect(() => {
    let active = true;
    fetch('/api/admin/visual-sitemap-capture')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data && data.screens) {
          setManifest(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleRecaptureLive = useCallback(async () => {
    if (capturing) return;
    setCapturing(true);
    setCaptureError(null);
    try {
      const res = await fetch('/api/admin/visual-sitemap-capture', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        setCaptureError(data?.error || 'Nie udało się odświeżyć zrzutów.');
      } else {
        if (data?.manifest) setManifest(data.manifest);
        setCacheBust(Date.now());
      }
    } catch {
      setCaptureError('Błąd połączenia podczas aktualizacji zrzutów.');
    } finally {
      setCapturing(false);
    }
  }, [capturing]);

  const clampScale = (s: number) => Math.min(2.0, Math.max(0.05, s));

  // Direct DOM transform update via rAF using crisp 2D translate+scale (avoids blurry low-res 3D GPU bitmap caching)
  const applyTransform = useCallback((x: number, y: number, scale: number) => {
    transformRef.current = { x, y, scale };
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const t = transformRef.current;
      if (contentRef.current) {
        contentRef.current.style.transform = `translate(${Math.round(t.x)}px, ${Math.round(t.y)}px) scale(${t.scale})`;
      }
      if (viewportRef.current) {
        const grid = Math.max(14, 32 * t.scale);
        viewportRef.current.style.backgroundSize = `${grid}px ${grid}px`;
        viewportRef.current.style.backgroundPosition = `${Math.round(t.x)}px ${Math.round(t.y)}px`;
      }
      if (zoomLabelRef.current) {
        zoomLabelRef.current.textContent = `${Math.round(t.scale * 100)}%`;
      }
    });
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const zoomAtPoint = useCallback(
    (mx: number, my: number, nextScaleRaw: number) => {
      const cur = transformRef.current;
      const nextScale = clampScale(nextScaleRaw);
      const ratio = nextScale / cur.scale;
      applyTransform(
        mx - (mx - cur.x) * ratio,
        my - (my - cur.y) * ratio,
        nextScale
      );
    },
    [applyTransform]
  );

  const zoomAtViewportCenter = useCallback(
    (factor: number) => {
      const vp = viewportRef.current;
      if (!vp) return;
      zoomAtPoint(vp.clientWidth / 2, vp.clientHeight / 2, transformRef.current.scale * factor);
    },
    [zoomAtPoint]
  );

  // Default crisp readable view: fits ~3 full screens side-by-side at ~32-38% so headings & UI are sharp right away
  const fitReadable = useCallback(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const vw = vp.clientWidth;
    const visibleBoards = vw >= 1500 ? 3.2 : vw >= 1100 ? 2.6 : 1.8;
    const targetWidth = visibleBoards * ARTBOARD_WIDTH + (visibleBoards - 1) * ARTBOARD_GAP + CANVAS_PAD_X;
    const nextScale = clampScale(Math.max(0.28, Math.min(0.42, vw / targetWidth)));
    applyTransform(20 - CANVAS_PAD_X * nextScale * 0.5, 16 - CANVAS_PAD_Y * nextScale * 0.5, nextScale);
  }, [applyTransform]);

  const fitToScreen = useCallback(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const vw = vp.clientWidth;
    const vh = vp.clientHeight;
    const margin = 48;
    const sx = (vw - margin) / totalContentWidth;
    const sy = (vh - margin) / 4800;
    const nextScale = clampScale(Math.min(sx, sy, 0.25));
    const offsetX = Math.max(16, (vw - totalContentWidth * nextScale) / 2);
    const offsetY = 20;
    applyTransform(offsetX, offsetY, nextScale);
  }, [applyTransform, totalContentWidth]);

  const focusArtboard = useCallback(
    (idx: number, targetScale = 0.78) => {
      const vp = viewportRef.current;
      if (!vp) return;
      const vw = vp.clientWidth;
      const s = clampScale(targetScale);
      const boardLeft = CANVAS_PAD_X + idx * (ARTBOARD_WIDTH + ARTBOARD_GAP);
      const boardCenterX = boardLeft + ARTBOARD_WIDTH / 2;
      applyTransform(vw / 2 - boardCenterX * s, 24 - CANVAS_PAD_Y * s, s);
    },
    [applyTransform]
  );

  const handleOpenPreview = useCallback((idx: number) => {
    setPreviewIdx(idx);
  }, []);

  // Open in crisp readable zoom on mount and group switch
  useEffect(() => {
    setPreviewIdx(null);
    const timer = window.setTimeout(() => fitReadable(), 50);
    return () => window.clearTimeout(timer);
  }, [fitReadable, group]);

  // Lock body scroll when 1:1 full-scale preview is open
  useEffect(() => {
    if (previewIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [previewIdx]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        spaceDownRef.current = true;
      }
      if (e.key === 'Escape' && previewIdx !== null) {
        setPreviewIdx(null);
      } else if (previewIdx !== null && e.key === 'ArrowRight') {
        setPreviewIdx((i) => (i === null ? 0 : (i + 1) % screens.length));
      } else if (previewIdx !== null && e.key === 'ArrowLeft') {
        setPreviewIdx((i) => (i === null ? 0 : (i - 1 + screens.length) % screens.length));
      } else if (previewIdx === null) {
        if (e.key === '0') fitToScreen();
        if (e.key === '1') focusArtboard(0, 0.85);
        if (e.key === 'h' || e.key === 'H') setTool('pan');
        if (e.key === 'v' || e.key === 'V') setTool('interact');
        if (e.key === '+' || e.key === '=') zoomAtViewportCenter(1.22);
        if (e.key === '-') zoomAtViewportCenter(1 / 1.22);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') spaceDownRef.current = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [fitToScreen, focusArtboard, previewIdx, screens.length, zoomAtViewportCenter]);

  // Native non-passive wheel listener (smooth pinch-to-zoom, 2-finger pan, mouse wheel zoom)
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const onWheel = (e: WheelEvent) => {
      if (previewIdx !== null) return;
      e.preventDefault();
      const rect = vp.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const cur = transformRef.current;

      if (e.ctrlKey || e.metaKey) {
        const zoomFactor = Math.exp(-e.deltaY * 0.01);
        zoomAtPoint(mx, my, cur.scale * zoomFactor);
      } else if (e.deltaMode === 1 || (Math.abs(e.deltaY) >= 48 && Math.abs(e.deltaX) === 0)) {
        const zoomFactor = e.deltaY < 0 ? 1.14 : 1 / 1.14;
        zoomAtPoint(mx, my, cur.scale * zoomFactor);
      } else {
        applyTransform(cur.x - e.deltaX, cur.y - e.deltaY, cur.scale);
      }
    };
    vp.addEventListener('wheel', onWheel, { passive: false });
    return () => vp.removeEventListener('wheel', onWheel);
  }, [applyTransform, previewIdx, zoomAtPoint]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const isMiddle = e.button === 1;
    const shouldPan = tool === 'pan' || isMiddle || spaceDownRef.current;
    if (!shouldPan) return;
    if ((e.target as HTMLElement)?.closest('[data-canvas-action]')) return;
    didMoveRef.current = false;
    setIsDragging(true);
    dragStartRef.current = {
      mx: e.clientX,
      my: e.clientY,
      px: transformRef.current.x,
      py: transformRef.current.y,
    };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.mx;
    const dy = e.clientY - dragStartRef.current.my;
    if (Math.hypot(dx, dy) > 6) {
      didMoveRef.current = true;
    }
    applyTransform(
      dragStartRef.current.px + dx,
      dragStartRef.current.py + dy,
      transformRef.current.scale
    );
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const activePreview = previewIdx !== null ? screens[previewIdx] : null;

  return (
    <div className="relative flex h-[calc(100vh-185px)] min-h-[680px] w-full flex-col overflow-hidden bg-[#1E1E1E] text-[#E5E5E5] select-none">
      {/* TOP FIGMA WORKSPACE BAR */}
      <div className="z-20 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#262626] px-4 py-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {/* SOURCE COLLECTION SWITCHER */}
          <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#1A1A1A] p-0.5 border border-white/10">
            <button
              type="button"
              data-bm-no-3d="true"
              onClick={() => setGroup('live-core')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
                group === 'live-core'
                  ? 'bg-emerald-600 text-white'
                  : 'text-[#B3B3B3] hover:text-white'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              Główne ({LIVE_CORE_SCREENS.length})
            </button>
            <button
              type="button"
              data-bm-no-3d="true"
              onClick={() => setGroup('live-specialties')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
                group === 'live-specialties'
                  ? 'bg-emerald-600 text-white'
                  : 'text-[#B3B3B3] hover:text-white'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              Rezerwacje, Sklepy &amp; Blog ({LIVE_SPECIALTY_SCREENS.length})
            </button>
            <button
              type="button"
              data-bm-no-3d="true"
              onClick={() => setGroup('live-lp')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
                group === 'live-lp'
                  ? 'bg-emerald-600 text-white'
                  : 'text-[#B3B3B3] hover:text-white'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              LP &amp; Klinika ({LIVE_LP_SCREENS.length})
            </button>
            <button
              type="button"
              data-bm-no-3d="true"
              onClick={() => setGroup('live-all')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
                group === 'live-all'
                  ? 'bg-emerald-600 text-white'
                  : 'text-[#B3B3B3] hover:text-white'
              }`}
            >
              Wszystkie ({LIVE_ALL_SCREENS.length})
            </button>
            <button
              type="button"
              data-bm-no-3d="true"
              onClick={() => setGroup('mockups')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                group === 'mockups'
                  ? 'bg-[#3D3D3D] text-[#F3DEC2]'
                  : 'text-[#9A9A9A] hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Makiety UI (12)
            </button>
          </div>

          {/* LIVE SNAPSHOT RE-CAPTURE BUTTON */}
          {group !== 'mockups' && (
            <button
              type="button"
              data-bm-no-3d="true"
              disabled={capturing}
              onClick={handleRecaptureLive}
              title={`Przechwyć świeże zrzuty 2× Retina wszystkich ${LIVE_ALL_SCREENS.length} rzeczywistych podstron bmclinic.co`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#1F1F1F] px-2.5 py-1 text-[11px] font-semibold text-[#D4D4D4] hover:border-[#DFC6A7]/60 hover:text-white disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-[#DFC6A7] ${capturing ? 'animate-spin' : ''}`} />
              {capturing ? `Przechwytuję ${LIVE_ALL_SCREENS.length} ekranów…` : 'Odśwież zrzuty 2×'}
            </button>
          )}
          {capturedLabel && group !== 'mockups' && (
            <span className="hidden 2xl:inline-flex items-center gap-1 rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2 py-1 font-mono text-[10px] text-emerald-300">
              2× Retina · {capturedLabel}
            </span>
          )}
          {captureError && (
            <span className="text-[11px] font-semibold text-rose-300">{captureError}</span>
          )}

          {/* Quick switch between Drzewo Myśli and Visual Sitemap */}
          <div className="hidden xl:inline-flex items-center gap-1 rounded-lg bg-[#1A1A1A] p-0.5 border border-white/10">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/taskkill/index.html?map=scalenie-3016"
              data-bm-no-3d="true"
              className="rounded-md px-2.5 py-1 text-[11px] font-semibold text-[#A3A3A3] hover:text-white no-underline"
            >
              🌿 Drzewo Myśli
            </a>
            <Link
              href="/admin/visual-sitemap"
              data-bm-no-3d="true"
              className="rounded-md bg-[#383838] px-2.5 py-1 text-[11px] font-bold text-[#F3DEC2] no-underline"
            >
              🎨 Mapa ekranów UI
            </Link>
          </div>
        </div>

        {/* ZOOM & TOOL CONTROLS */}
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="inline-flex items-center rounded-lg bg-[#1A1A1A] p-0.5 border border-white/10">
            <button
              type="button"
              data-bm-no-3d="true"
              onClick={() => setTool('pan')}
              title="Przesuwaj płótno (H)"
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                tool === 'pan' ? 'bg-[#0D99FF] text-white' : 'text-[#B3B3B3] hover:text-white'
              }`}
            >
              <Hand className="h-3.5 w-3.5" />
              Przesuwaj
            </button>
            <button
              type="button"
              data-bm-no-3d="true"
              onClick={() => setTool('interact')}
              title="Tryb klikania (V)"
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                tool === 'interact' ? 'bg-[#0D99FF] text-white' : 'text-[#B3B3B3] hover:text-white'
              }`}
            >
              <MousePointer2 className="h-3.5 w-3.5" />
              Interakcja
            </button>
          </div>

          <div className="inline-flex items-center gap-1 rounded-lg bg-[#1A1A1A] px-1.5 py-0.5 border border-white/10">
            <button
              type="button"
              data-bm-no-3d="true"
              onClick={() => zoomAtViewportCenter(1 / 1.25)}
              className="rounded p-1 text-[#D4D4D4] hover:bg-white/10"
              aria-label="Oddal"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span
              ref={zoomLabelRef}
              className="min-w-[44px] text-center font-mono text-[11.5px] font-bold text-white"
            >
              34%
            </span>
            <button
              type="button"
              data-bm-no-3d="true"
              onClick={() => zoomAtViewportCenter(1.25)}
              className="rounded p-1 text-[#D4D4D4] hover:bg-white/10"
              aria-label="Przybliż"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            data-bm-no-3d="true"
            onClick={fitReadable}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-600/20 px-3 py-1.5 text-[11.5px] font-semibold text-emerald-200 hover:bg-emerald-600/35"
          >
            Czytelny widok
          </button>

          <button
            type="button"
            data-bm-no-3d="true"
            onClick={fitToScreen}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#333333] px-3 py-1.5 text-[11.5px] font-semibold text-white hover:bg-[#404040]"
          >
            <Maximize2 className="h-3.5 w-3.5 text-[#DFC6A7]" />
            Cały rząd
          </button>

          <button
            type="button"
            data-bm-no-3d="true"
            onClick={() => focusArtboard(0, 1.0)}
            className="rounded-lg border border-white/15 bg-[#2D2D2D] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#D4D4D4] hover:bg-[#3A3A3A]"
          >
            1:1
          </button>
        </div>
      </div>

      {/* ARTBOARD QUICK JUMP STRIP */}
      <div className="z-20 flex items-center gap-1.5 overflow-x-auto border-b border-white/8 bg-[#222222] px-4 py-1.5">
        <span className="shrink-0 pr-1 text-[10px] font-bold uppercase tracking-wider text-[#8C8C8C]">
          Ekrany ({screens.length}):
        </span>
        {screens.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            data-bm-no-3d="true"
            onClick={() => focusArtboard(idx, 0.78)}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#2C2C2C] px-2.5 py-1 text-[11px] font-medium text-[#D4D4D4] hover:border-[#DFC6A7]/60 hover:text-white transition"
          >
            <span className="font-mono text-[10px] text-[#DFC6A7]">{s.index}</span>
            <span>{s.shortLabel}</span>
          </button>
        ))}
      </div>

      {/* INFINITE FIGMA CANVAS (#1E1E1E) */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative flex-1 overflow-hidden touch-none ${
          tool === 'pan' ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default'
        }`}
        style={{
          backgroundColor: '#1E1E1E',
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          backgroundPosition: '24px 24px',
        }}
      >
        {/* TRANSFORMED LAYER (2D transform without willChange prevents blurry GPU bitmap scaling) */}
        <div
          ref={contentRef}
          style={{
            transform: 'translate(20px, 16px) scale(0.34)',
            transformOrigin: '0 0',
            width: totalContentWidth,
            padding: `${CANVAS_PAD_Y}px ${CANVAS_PAD_X}px`,
          }}
        >
          {/* SINGLE HORIZONTAL ROW ALIGNED TO TOP EDGE */}
          <ScreensRow
            screens={screens}
            tool={tool}
            manifest={manifest}
            versionTag={versionTag}
            didMoveRef={didMoveRef}
            onOpenPreview={handleOpenPreview}
          />
        </div>

        {/* SUBTLE BOTTOM CANVAS HINT */}
        <div className="pointer-events-none absolute bottom-4 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/10 bg-[#181818]/92 px-3.5 py-1.5 text-[11px] text-[#A3A3A3] backdrop-blur">
          Gładzik / Kółko: Zoom i przesuwanie · Przeciągnij: Przesuwanie · Kliknij dowolny ekran: żywy interaktywny Podgląd 1:1 · Skróty: 0 (Dopasuj), H/V
        </div>
      </div>

      {/* FULL-SCALE 1:1 LIVE INTERACTIVE PREVIEW MODAL (PORTALED ABOVE GLOBAL HEADER) */}
      {activePreview && previewIdx !== null && typeof document !== 'undefined'
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Podgląd 1:1 — ${activePreview.label}`}
              className="fixed inset-0 z-[99999] flex flex-col bg-[#141414]/97 backdrop-blur-xl"
            >
              {/* PREVIEW TOP BAR */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 bg-[#1F1F1F] px-5 py-3 text-white">
                <div className="flex items-center gap-3">
                  <span className="rounded bg-[#DFC6A7]/20 px-2.5 py-1 font-mono text-xs font-bold text-[#DFC6A7]">
                    {activePreview.index} / {screens.length}
                  </span>
                  <span className="font-mono text-sm font-semibold text-white">{activePreview.label}</span>
                  <span className="hidden sm:inline rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    {activePreview.kind === 'live'
                      ? 'LIVE · Interaktywna prawdziwa podstrona bmclinic.co (1:1)'
                      : 'Skala 1:1 · Makieta projektowa'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center rounded-lg bg-[#141414] p-0.5 border border-white/10">
                    {(
                      [
                        ['desktop', Monitor, '1280px'],
                        ['tablet', Tablet, '768px'],
                        ['mobile', Smartphone, '390px'],
                      ] as const
                    ).map(([mode, Icon, title]) => (
                      <button
                        key={mode}
                        type="button"
                        data-bm-no-3d="true"
                        onClick={() => setPreviewViewport(mode)}
                        title={title}
                        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                          previewViewport === mode ? 'bg-[#0D99FF] text-white' : 'text-[#A3A3A3] hover:text-white'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span className="hidden md:inline">{title}</span>
                      </button>
                    ))}
                  </div>

                  {activePreview.kind === 'live' && (
                    <>
                      <button
                        type="button"
                        data-bm-no-3d="true"
                        onClick={() => setPreviewReload((r) => r + 1)}
                        title="Odśwież podstronę"
                        className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#2A2A2A] px-2.5 py-1.5 text-xs font-semibold hover:bg-[#363636]"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                      </button>
                      <a
                        href={activePreview.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-bm-no-3d="true"
                        className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#2A2A2A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#363636] no-underline"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Nowa karta
                      </a>
                    </>
                  )}

                  <button
                    type="button"
                    data-bm-no-3d="true"
                    onClick={() => setPreviewIdx((previewIdx - 1 + screens.length) % screens.length)}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#2A2A2A] px-3 py-1.5 text-xs font-semibold hover:bg-[#363636]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Poprzedni
                  </button>
                  <button
                    type="button"
                    data-bm-no-3d="true"
                    onClick={() => setPreviewIdx((previewIdx + 1) % screens.length)}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#2A2A2A] px-3 py-1.5 text-xs font-semibold hover:bg-[#363636]"
                  >
                    Następny
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    data-bm-no-3d="true"
                    onClick={() => setPreviewIdx(null)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/40 bg-rose-500/20 px-3.5 py-1.5 text-xs font-bold text-rose-100 hover:bg-rose-500/35"
                  >
                    <X className="h-4 w-4" />
                    Zamknij (Esc)
                  </button>
                </div>
              </div>

              {/* SCROLLABLE 1:1 LIVE INTERACTIVE CONTAINER */}
              {activePreview.kind === 'live' ? (
                <div className="flex-1 overflow-auto p-4 sm:p-6 flex justify-center bg-[#121212]">
                  <iframe
                    key={`${activePreview.id}-${previewReload}`}
                    src={activePreview.url}
                    title={`Podgląd 1:1 — ${activePreview.label}`}
                    className="h-full min-h-[78vh] rounded-xl border border-white/15 bg-white shadow-2xl transition-all"
                    style={{
                      width:
                        previewViewport === 'desktop'
                          ? '1280px'
                          : previewViewport === 'tablet'
                          ? '768px'
                          : '390px',
                      maxWidth: '100%',
                    }}
                  />
                </div>
              ) : (
                <div className="flex-1 overflow-auto p-6 sm:p-8 select-text">
                  <div
                    className="mx-auto transition-all"
                    style={{
                      width:
                        previewViewport === 'desktop'
                          ? '1280px'
                          : previewViewport === 'tablet'
                          ? '768px'
                          : '390px',
                      overflowX: previewViewport === 'desktop' ? 'visible' : 'auto',
                    }}
                  >
                    {activePreview.render()}
                  </div>
                </div>
              )}
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
