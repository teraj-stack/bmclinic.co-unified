'use client';

import { useEffect, useId, useMemo, useRef } from 'react';
import { usePathname } from 'next/navigation';

interface PaletteSpec {
  stroke: string;
  shadeDark: string;
  shadeMid: string;
  shadeLight: string;
  highlightEdge: string;
  isLightSurface: boolean;
}

function resolveRoutePalette(pathname: string | null): PaletteSpec {
  const path = pathname ?? '/';
  if (
    path.startsWith('/uslugi/proktologia') ||
    path.startsWith('/proktologia') ||
    path.startsWith('/lp/proktologia')
  ) {
    return {
      stroke: 'rgba(46, 230, 181, 0.24)',
      shadeDark: 'rgba(0, 0, 0, 0.36)',
      shadeMid: 'rgba(20, 72, 62, 0.16)',
      shadeLight: 'rgba(46, 230, 181, 0.14)',
      highlightEdge: 'rgba(223, 198, 167, 0.20)',
      isLightSurface: false,
    };
  }
  if (path.startsWith('/uslugi/zylaki-naczynka') || path.startsWith('/lp/flebologia')) {
    return {
      stroke: 'rgba(45, 48, 105, 0.20)',
      shadeDark: 'rgba(45, 48, 105, 0.10)',
      shadeMid: 'rgba(118, 120, 185, 0.07)',
      shadeLight: 'rgba(255, 255, 255, 0.42)',
      highlightEdge: 'rgba(45, 48, 105, 0.24)',
      isLightSurface: true,
    };
  }
  if (path.startsWith('/uslugi/chirurgia-ogolna') || path.startsWith('/lp/chirurgia-ogolna')) {
    return {
      stroke: 'rgba(71, 85, 105, 0.22)',
      shadeDark: 'rgba(51, 65, 85, 0.10)',
      shadeMid: 'rgba(100, 116, 139, 0.06)',
      shadeLight: 'rgba(255, 255, 255, 0.48)',
      highlightEdge: 'rgba(71, 85, 105, 0.24)',
      isLightSurface: true,
    };
  }
  if (
    path.startsWith('/medycyna-estetyczna') ||
    path.startsWith('/wskazania') ||
    path.startsWith('/technologie') ||
    path.startsWith('/renasculpt') ||
    path.startsWith('/lp/medycyna-estetyczna')
  ) {
    return {
      stroke: 'rgba(159, 130, 94, 0.22)',
      shadeDark: 'rgba(130, 104, 72, 0.10)',
      shadeMid: 'rgba(159, 130, 94, 0.06)',
      shadeLight: 'rgba(255, 255, 255, 0.44)',
      highlightEdge: 'rgba(186, 152, 108, 0.28)',
      isLightSurface: true,
    };
  }
  if (path.startsWith('/kontakt')) {
    return {
      stroke: 'rgba(148, 163, 184, 0.22)',
      shadeDark: 'rgba(15, 23, 42, 0.09)',
      shadeMid: 'rgba(100, 116, 139, 0.06)',
      shadeLight: 'rgba(255, 255, 255, 0.42)',
      highlightEdge: 'rgba(212, 175, 55, 0.22)',
      isLightSurface: true,
    };
  }
  // Obsidian & champagne gold (Sklep / Cennik / Główna / Pozostałe ciemne widoki)
  return {
    stroke: 'rgba(223, 198, 167, 0.22)',
    shadeDark: 'rgba(0, 0, 0, 0.34)',
    shadeMid: 'rgba(42, 46, 58, 0.16)',
    shadeLight: 'rgba(231, 198, 103, 0.13)',
    highlightEdge: 'rgba(231, 198, 103, 0.26)',
    isLightSurface: false,
  };
}

const PATTERN_W = 260;
const PATTERN_H = 180;

export default function GlobalParallelogramParallax() {
  const pathname = usePathname();
  const layerRef = useRef<HTMLDivElement | null>(null);
  const uid = useId().replace(/:/g, '');
  const palette = useMemo(() => resolveRoutePalette(pathname), [pathname]);

  useEffect(() => {
    const el = layerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const syncTransform = () => {
      rafId = 0;
      // Moves vertically at 0.22x scroll speed for smooth foreground/background parallax depth
      const shiftY = -((window.scrollY * 0.22) % PATTERN_H);
      el.style.transform = `translate3d(0px, ${shiftY.toFixed(2)}px, 0px)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncTransform);
    };

    syncTransform();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  const patternId = `bm-parallelogram-${uid}`;
  const gradA = `bm-pgrad-a-${uid}`;
  const gradB = `bm-pgrad-b-${uid}`;

  return (
    <div
      aria-hidden="true"
      data-bm-parallax-bg="true"
      style={{ mixBlendMode: palette.isLightSurface ? 'multiply' : 'soft-light' }}
      className="pointer-events-none fixed inset-0 z-[12] overflow-hidden opacity-75"
    >
      <div
        ref={layerRef}
        className="absolute inset-x-0 -top-[180px] h-[calc(100%+360px)] will-change-transform"
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={gradA} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={palette.shadeLight} />
              <stop offset="52%" stopColor={palette.shadeMid} />
              <stop offset="100%" stopColor={palette.shadeDark} />
            </linearGradient>
            <linearGradient id={gradB} x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={palette.shadeLight} />
              <stop offset="100%" stopColor={palette.shadeDark} />
            </linearGradient>
            <pattern
              id={patternId}
              width={PATTERN_W}
              height={PATTERN_H}
              patternUnits="userSpaceOnUse"
            >
              {/* Shaded architectural parallelogram facets matching reference background */}
              <polygon
                points="0,28 130,0 190,62 60,90"
                fill={`url(#${gradA})`}
                stroke={palette.stroke}
                strokeWidth="0.95"
              />
              <polygon
                points="130,0 260,28 190,90 60,62"
                fill={`url(#${gradB})`}
                stroke={palette.stroke}
                strokeWidth="0.85"
              />
              <polygon
                points="60,90 190,62 260,118 130,148"
                fill={`url(#${gradB})`}
                stroke={palette.stroke}
                strokeWidth="0.9"
              />
              <polygon
                points="0,118 130,90 190,152 60,180"
                fill={`url(#${gradA})`}
                stroke={palette.stroke}
                strokeWidth="0.85"
              />
              {/* Subtle glowing beveled edge accents */}
              <polyline
                points="174,18 238,34 214,76"
                fill="none"
                stroke={palette.highlightEdge}
                strokeWidth="1.05"
              />
              <polyline
                points="28,112 96,96 122,124"
                fill="none"
                stroke={palette.highlightEdge}
                strokeWidth="0.9"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      </div>
    </div>
  );
}
