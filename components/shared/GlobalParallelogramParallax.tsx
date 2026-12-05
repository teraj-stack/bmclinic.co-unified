'use client';

import { useEffect, useMemo, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { attachSmoothScrollInertia } from '@/lib/smoothScrollInertia';

interface PaletteSpec {
  stroke: string;
  shadeDark: string;
  shadeMid: string;
  shadeLight: string;
  highlightEdge: string;
}

function resolveRoutePalette(pathname: string | null): PaletteSpec {
  const path = pathname ?? '/';
  if (
    path.startsWith('/uslugi/proktologia') ||
    path.startsWith('/proktologia') ||
    path.startsWith('/lp/proktologia')
  ) {
    return {
      stroke: 'rgba(46, 230, 181, 0.22)',
      shadeDark: 'rgba(2, 16, 14, 0.24)',
      shadeMid: 'rgba(20, 72, 62, 0.10)',
      shadeLight: 'rgba(46, 230, 181, 0.08)',
      highlightEdge: 'rgba(223, 198, 167, 0.14)',
    };
  }
  if (path.startsWith('/uslugi/zylaki-naczynka') || path.startsWith('/lp/flebologia')) {
    return {
      stroke: 'rgba(45, 48, 105, 0.18)',
      shadeDark: 'rgba(45, 48, 105, 0.06)',
      shadeMid: 'rgba(118, 120, 185, 0.04)',
      shadeLight: 'rgba(255, 255, 255, 0.22)',
      highlightEdge: 'rgba(45, 48, 105, 0.14)',
    };
  }
  if (path.startsWith('/uslugi/chirurgia-ogolna') || path.startsWith('/lp/chirurgia-ogolna')) {
    return {
      stroke: 'rgba(71, 85, 105, 0.19)',
      shadeDark: 'rgba(51, 65, 85, 0.06)',
      shadeMid: 'rgba(100, 116, 139, 0.04)',
      shadeLight: 'rgba(255, 255, 255, 0.24)',
      highlightEdge: 'rgba(71, 85, 105, 0.14)',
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
      shadeDark: 'rgba(130, 104, 72, 0.06)',
      shadeMid: 'rgba(159, 130, 94, 0.04)',
      shadeLight: 'rgba(255, 255, 255, 0.22)',
      highlightEdge: 'rgba(186, 152, 108, 0.16)',
    };
  }
  if (path.startsWith('/kontakt')) {
    return {
      stroke: 'rgba(148, 163, 184, 0.22)',
      shadeDark: 'rgba(15, 23, 42, 0.05)',
      shadeMid: 'rgba(100, 116, 139, 0.04)',
      shadeLight: 'rgba(255, 255, 255, 0.20)',
      highlightEdge: 'rgba(212, 175, 55, 0.13)',
    };
  }
  // Obsidian & brushed champagne gold (Sklep / Cennik / Strona główna)
  return {
    stroke: 'rgba(223, 198, 167, 0.20)',
    shadeDark: 'rgba(0, 0, 0, 0.22)',
    shadeMid: 'rgba(42, 46, 58, 0.09)',
    shadeLight: 'rgba(231, 198, 103, 0.06)',
    highlightEdge: 'rgba(231, 198, 103, 0.16)',
  };
}

const PATTERN_W = 420;
const PATTERN_H = 320;
// Tło przewija się wolniej niż treść i dogania scroll z opóźnieniem (wygładzanie niezależne od FPS).
const PARALLAX_FACTOR = 0.18;
// Sprężyna z pędem (bezwładność): tło "dopływa" po zatrzymaniu scrolla i zachowuje energię ruchu.
const SPRING_K = 14; // sztywność — mniejsza = dłuższe, leniwsze doganianie
const SPRING_DAMPING = 6.2; // tłumienie — mniejsze = dłuższy wybieg ruchu

function buildTile(p: PaletteSpec): string {
  const line = (pts: string, color: string, w: number) =>
    `<polyline points='${pts}' fill='none' stroke='${color}' stroke-width='${w}' stroke-linecap='round' stroke-linejoin='round'/>`;
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='${PATTERN_W}' height='${PATTERN_H}' viewBox='0 0 ${PATTERN_W} ${PATTERN_H}'>` +
    line('30,80 190,48 262,118', p.stroke, 1) +
    line('236,262 330,206 396,232', p.highlightEdge, 1) +
    line('44,228 112,262 160,236', p.stroke, 0.8) +
    '</svg>';
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export default function GlobalParallelogramParallax() {
  const pathname = usePathname();
  const layerRef = useRef<HTMLDivElement | null>(null);
  const palette = useMemo(() => resolveRoutePalette(pathname), [pathname]);
  const tile = useMemo(() => buildTile(palette), [palette]);

  useEffect(() => attachSmoothScrollInertia(), []);

  useEffect(() => {
    const el = layerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const dpr = window.devicePixelRatio || 1;
    let rafId = 0;
    let last = 0;
    let current = window.scrollY * PARALLAX_FACTOR;
    let velocity = 0;

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
      last = now;
      const target = window.scrollY * PARALLAX_FACTOR;
      velocity += (target - current) * SPRING_K * dt;
      velocity *= Math.exp(-SPRING_DAMPING * dt);
      current += velocity * dt;
      const settled = Math.abs(target - current) < 0.04 && Math.abs(velocity) < 0.08;
      if (settled) {
        current = target;
        velocity = 0;
      }
      // przyciągnięcie do pikseli fizycznych — brak migotania cienkich linii
      const shiftY = -Math.round((current % PATTERN_H) * dpr) / dpr;
      el.style.transform = `translate3d(0, ${shiftY}px, 0)`;
      if (settled) {
        rafId = 0;
        last = 0;
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      data-bm-parallax-bg="true"
      style={{ contain: 'strict' }}
      className="pointer-events-none fixed inset-0 z-[2] overflow-hidden"
    >
      <div
        ref={layerRef}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: -PATTERN_H,
          height: `calc(100% + ${PATTERN_H * 2}px)`,
          backgroundImage: tile,
          backgroundSize: `${PATTERN_W}px ${PATTERN_H}px`,
          backgroundRepeat: 'repeat',
          willChange: 'transform',
          backfaceVisibility: 'hidden',
        }}
      />
    </div>
  );
}
