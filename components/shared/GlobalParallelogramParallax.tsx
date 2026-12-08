'use client';

import { useEffect, useMemo, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { attachSmoothScrollInertia } from '@/lib/smoothScrollInertia';

interface RouteFacetTheme {
  id: string;
  svgUrl: string;
  baseColor: string;
}

function resolveRouteFacetTheme(pathname: string | null): RouteFacetTheme | null {
  const path = pathname ?? '/';
  // Strona główna posiada własną pełnoekranową scenę recepcji
  if (
    path === '/' ||
    path.startsWith('/admin') ||
    path.startsWith('/lekarz') ||
    path.startsWith('/vault') ||
    path.startsWith('/taskkill') ||
    path.startsWith('/sentinel-shield') ||
    path.startsWith('/e-wizyty')
  ) return null;

  // Landing Pages z motywem wektorowym 3D ze Sklepu (Obsydian + Czarne Szkło)
  if (
    path.startsWith('/lp/medycyna-estetyczna') ||
    path.startsWith('/bmclinics-ai') ||
    path.startsWith('/rozwiazania') ||
    path.startsWith('/cennik') ||
    path.startsWith('/sklep') ||
    path.startsWith('/rezerwacja') ||
    path.startsWith('/szablony') ||
    path.startsWith('/ikony') ||
    path === '/lp'
  ) {
    return {
      id: 'shop-obsidian',
      svgUrl: "url('/brand/parallax/facets-shop-obsidian.svg?v=8')",
      baseColor: '#05080e',
    };
  }

  if (
    path.startsWith('/uslugi/proktologia') ||
    path.startsWith('/proktologia') ||
    path.startsWith('/lp/proktologia') ||
    path.startsWith('/cml')
  ) {
    return {
      id: 'proktologia-petrol',
      svgUrl: "url('/brand/parallax/facets-proktologia-petrol.svg?v=8')",
      baseColor: '#081f26',
    };
  }

  if (path.startsWith('/lp/flebologia')) {
    return {
      id: 'flebologia-deep',
      svgUrl: "url('/brand/parallax/facets-flebologia-deep.svg?v=9')",
      baseColor: '#202556',
    };
  }

  if (
    path.startsWith('/flebologia') ||
    path.startsWith('/uslugi/zylaki-naczynka')
  ) {
    return {
      id: 'flebologia-lavender',
      svgUrl: "url('/brand/parallax/facets-flebologia-lavender.svg?v=8')",
      baseColor: '#ebe7fe',
    };
  }

  if (path.startsWith('/uslugi/chirurgia-ogolna') || path.startsWith('/lp/chirurgia-ogolna') || path.startsWith('/chirurgia')) {
    return {
      id: 'chirurgia-champagne',
      svgUrl: "url('/brand/parallax/facets-chirurgia-champagne.svg?v=13')",
      baseColor: '#fafbfe',
    };
  }

  if (
    path.startsWith('/medycyna-estetyczna') ||
    path.startsWith('/wskazania') ||
    path.startsWith('/technologie') ||
    path.startsWith('/renasculpt') ||
    path.startsWith('/diagnostyka-skory')
  ) {
    return {
      id: 'estetyka-cashmere',
      svgUrl: "url('/brand/parallax/facets-estetyka-cashmere.svg?v=8')",
      baseColor: '#f5f0e8',
    };
  }

  return {
    id: 'strefa-pearl',
    svgUrl: "url('/brand/parallax/facets-strefa-pearl.svg?v=8')",
    baseColor: '#f2f6fd',
  };
}

const TILE_W = 1680;
const TILE_H = 1050;
// Płynny współczynnik paralaksy bez żadnego przeskoku modulo:
// tafla ma zapas wysokości 6300 px (wystarcza na ponad 39 000 px przewijania strony!)
const PARALLAX_FACTOR = 0.16;
const MAX_SHIFT_PX = 6000;
const FOLLOW_RATE = 10.5; // tłumienie krytyczne (brak odbicia i szarpnięć)

export default function GlobalParallelogramParallax() {
  const pathname = usePathname();
  const layerRef = useRef<HTMLDivElement | null>(null);
  const theme = useMemo(() => resolveRouteFacetTheme(pathname), [pathname]);

  useEffect(() => attachSmoothScrollInertia(), []);

  useEffect(() => {
    const el = layerRef.current;
    if (!el || !theme) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let last = 0;
    let current = Math.min(MAX_SHIFT_PX, Math.max(0, window.scrollY * PARALLAX_FACTOR));

    const applyTransform = (val: number) => {
      el.style.transform = `translate3d(0, ${(-val).toFixed(2)}px, 0)`;
    };

    applyTransform(current);

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
      last = now;
      const target = Math.min(MAX_SHIFT_PX, Math.max(0, window.scrollY * PARALLAX_FACTOR));
      const alpha = 1 - Math.exp(-FOLLOW_RATE * dt);
      current += (target - current) * alpha;

      if (Math.abs(target - current) < 0.05) {
        current = target;
        applyTransform(current);
        rafId = 0;
        last = 0;
      } else {
        applyTransform(current);
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        last = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname, theme]);

  if (!theme) return null;

  return (
    <div
      aria-hidden="true"
      data-bm-parallax-bg="true"
      data-bm-parallax-mode={theme.id}
      style={{
        contain: 'strict',
        backgroundColor: theme.baseColor,
      }}
      className="pointer-events-none fixed inset-0 z-[0] overflow-hidden"
    >
      <div
        ref={layerRef}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: -240,
          height: `calc(100vh + ${MAX_SHIFT_PX + TILE_H}px)`,
          backgroundImage: theme.svgUrl,
          backgroundSize: `${TILE_W}px ${TILE_H}px`,
          backgroundPosition: 'center 0px',
          backgroundRepeat: 'repeat',
          willChange: 'transform',
          backfaceVisibility: 'hidden',
        }}
      />
    </div>
  );
}
