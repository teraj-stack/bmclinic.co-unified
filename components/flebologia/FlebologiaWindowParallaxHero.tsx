'use client';

import React, { useEffect, useRef } from 'react';

interface FlebologiaWindowParallaxHeroProps {
  src: string;
  alt: string;
}

/**
 * Scroll-only architectural window parallax (1344x756 SVG viewBox with xMidYMid slice).
 * Completely non-reactive to cursor movement. The clip polygon traces the exact top
 * silhouette of the sofas, cushions and armchairs — never cutting mid-window — and
 * translates purely vertically (`translate(0, skyShift)`) so vertical mullions stay
 * 100% aligned while sofas, tables, flowers, plants and pillars remain completely static.
 */
export default function FlebologiaWindowParallaxHero({
  src,
  alt,
}: FlebologiaWindowParallaxHeroProps) {
  const skyImgRef = useRef<SVGImageElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const tick = () => {
      rafId = 0;
      if (!skyImgRef.current) return;
      const isStatic = skyImgRef.current.closest('[data-static-motion="true"]') !== null;
      if (isStatic) {
        skyImgRef.current.setAttribute('transform', 'translate(0,0)');
        return;
      }
      const y = Math.max(0, Math.min(window.scrollY, 900));
      const skyShift = Math.min(36, y * 0.05);
      // Pure vertical scroll translation — vertical window mullions stay perfectly aligned
      skyImgRef.current.setAttribute('transform', `translate(0,${skyShift.toFixed(2)})`);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener('scroll', onScroll, { passive: true });
    const staticRoot = skyImgRef.current?.closest('[data-static-motion]');
    const observer =
      staticRoot && typeof MutationObserver !== 'undefined'
        ? new MutationObserver(() => tick())
        : null;
    if (observer && staticRoot) {
      observer.observe(staticRoot, { attributes: true, attributeFilter: ['data-static-motion'] });
    }
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden" role="img" aria-label={alt}>
      <svg
        viewBox="0 0 1344 756"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full select-none"
      >
        <defs>
          {/* Exact silhouette strictly ABOVE the sofas, pillows, purple armchair, tables, flowers & right of the Monstera plant */}
          <clipPath id="fleboSkyWindowClip">
            <polygon points="186,0 674,0 674,380 640,368 495,365 482,400 408,402 385,375 300,378 222,405 186,412" />
          </clipPath>
        </defs>

        {/* Static foreground interior: reception, logo, sofas, tables, flowers, plants, pillars */}
        <image href={src} x="0" y="0" width="1344" height="756" preserveAspectRatio="none" />

        {/* Scroll-only vertical parallax clipped strictly above sofas & seats */}
        <g clipPath="url(#fleboSkyWindowClip)">
          <image
            ref={skyImgRef}
            href={src}
            x="0"
            y="0"
            width="1344"
            height="756"
            preserveAspectRatio="none"
            style={{ willChange: 'transform' }}
          />
        </g>
      </svg>
    </div>
  );
}
