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
      const skyShift = -Math.min(36, y * 0.05);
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
          {/* Exact individual glass panes strictly excluding every vertical mullion, diagonal transom, sofas, pillows, armchair, tables, flowers & plant */}
          <clipPath id="fleboSkyWindowClip">
            {/* Pane col 1: x=214..328 */}
            <polygon points="214,0 328,0 328,96 214,52" />
            <polygon points="214,76 328,120 328,376 300,378 222,405 214,407" />
            {/* Pane col 2: x=350..429 */}
            <polygon points="350,0 429,0 429,136 350,106" />
            <polygon points="350,126 429,156 429,401 408,402 385,375 350,376" />
            {/* Pane col 3: x=448..533 */}
            <polygon points="448,0 502,0 533,14 533,174 448,142" />
            <polygon points="448,162 533,194 533,365 495,365 482,400 448,401" />
            {/* Pane col 4: x=548..569 */}
            <polygon points="548,20 569,30 569,186 548,178" />
            <polygon points="548,198 569,206 569,366 548,365" />
            {/* Pane col 5: x=584..619 */}
            <polygon points="584,36 619,53 619,204 584,191" />
            <polygon points="584,211 619,224 619,367 584,366" />
            {/* Pane col 6: x=624..669 */}
            <polygon points="624,56 669,78 669,222 624,206" />
            <polygon points="624,226 669,242 669,378 640,368 624,367" />
          </clipPath>
        </defs>

        {/* Static foreground interior: reception, logo, sofas, tables, flowers, plants, pillars */}
        <image href={src} x="0" y="0" width="1344" height="756" preserveAspectRatio="none" />

        {/* Scroll-only vertical parallax using the separate Warsaw sunset skyline image clipped strictly inside individual glass panes */}
        <g clipPath="url(#fleboSkyWindowClip)">
          <image
            ref={skyImgRef}
            href="/assets/flebologia-skyline-parallax.jpg"
            x="170"
            y="-40"
            width="540"
            height="490"
            preserveAspectRatio="xMidYMid slice"
            style={{ willChange: 'transform' }}
          />
        </g>
      </svg>
    </div>
  );
}
