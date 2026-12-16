'use client';

import React, { useEffect, useId, useRef } from 'react';

export type WindowParallaxSceneId =
  | 'flebologia-waiting-room'
  | 'proktologia-waiting-room'
  | 'chirurgia-waiting-room'
  | 'medycyna-estetyczna-waiting-room'
  | 'hd_005'
  | 'hd_002'
  | 'hd_006';

interface SceneSpec {
  viewBox: string;
  width: number;
  height: number;
  skySrc: string;
  skyBox: { x: number; y: number; width: number; height: number };
  maxShift: number;
  polygons: string[];
  rects?: Array<{ x: number; y: number; width: number; height: number }>;
}

/**
 * Pixel-verified glass-pane clip geometries strictly excluding EVERY vertical mullion,
 * secondary vertical fin, horizontal/diagonal transom, spider clamp, ceiling soffit,
 * structural column, wall, sofa, cushion, plant, flower, and chandelier.
 * Only pure exterior buildings & sky (mullion-free skyline images) move on vertical scroll.
 */
const SCENE_SPECS: Record<WindowParallaxSceneId, SceneSpec> = {
  'flebologia-waiting-room': {
    viewBox: '0 0 1344 756',
    width: 1344,
    height: 756,
    skySrc: '/assets/flebologia-exterior-clean.webp?v=2',
    skyBox: { x: 200, y: -48, width: 480, height: 506 },
    maxShift: 34,
    polygons: [
      // Col 1 (x=211..302, left of secondary glass fin at x=304..312)
      '211,0 302,0 302,86 211,53',
      '211,78 302,111 302,374 282,376 220,400 211,404',
      // Col 1b narrow strip (x=313..321, between fin & main mullion)
      '313,0 321,0 321,93 313,90',
      '313,115 321,118 321,372 313,373',
      // Col 2 (x=352..405, left of secondary fin at x=406..413)
      '352,0 405,0 405,125 352,106',
      '352,130 405,150 405,396 387,370 352,371',
      // Col 2b narrow strip (x=414..423)
      '414,0 423,0 423,131 414,128',
      '414,153 423,156 423,397 414,397',
      // Col 3 (x=449..507, left of secondary fin at x=508..514)
      '449,0 478,0 507,18 507,163 449,142',
      '449,166 507,188 507,360 486,360 477,395 449,395',
      // Col 3b narrow strip (x=515..527)
      '515,23 527,31 527,171 515,166',
      '515,191 527,196 527,360 515,360',
      // Col 4 (x=548..559, left of fin) & 4b (x=563..569)
      '548,43 559,50 559,183 548,179',
      '548,203 559,207 559,360 548,360',
      // Col 5 (x=585..605, left of fin)
      '585,68 605,82 605,200 585,193',
      '585,217 605,224 605,360 585,360',
      // Col 6 (x=630..653, left of fin & right pillar)
      '630,100 653,116 653,219 630,211',
      '630,235 653,244 653,369 630,362',
    ],
  },
  'proktologia-waiting-room': {
    viewBox: '0 0 1376 768',
    width: 1376,
    height: 768,
    skySrc: '/assets/proktologia-exterior-clean.webp?v=2',
    skyBox: { x: 0, y: -48, width: 460, height: 516 },
    maxShift: 34,
    polygons: [
      // Col 1 (x=0..27)
      '0,0 27,0 27,91 0,82',
      '0,111 27,120 27,204 0,196',
      // Col 2 (x=44..96)
      '44,0 96,0 96,113 44,96',
      '44,126 96,143 96,210 44,212',
      // Col 3 (x=160..268, traces protruding plant leaves on left)
      '160,0 185,0 268,36 268,162 160,127',
      '160,148 268,183 268,408 160,411 160,378 192,366 184,334 202,310 198,285 184,262 184,235 160,231',
      // Col 4 (x=293..381)
      '293,48 381,87 381,199 293,170',
      '293,189 381,217 381,398 332,398 293,404',
      // Col 5 (x=401..445)
      '401,97 445,117 445,220 401,205',
      '401,222 445,236 445,356 401,356',
    ],
  },
  'chirurgia-waiting-room': {
    viewBox: '0 0 1344 756',
    width: 1344,
    height: 756,
    skySrc: '/assets/chirurgia-exterior-clean.webp?v=2',
    skyBox: { x: 660, y: 196, width: 440, height: 282 },
    maxShift: 26,
    polygons: [
      // Pane 1 (x=696..765, excluding vertical mullions, ceiling soffit, left plant & armchairs)
      '696,247 765,247 765,382 722,382 722,340 704,312 696,310',
      // Pane 2 (x=774..846, strictly between vertical mullions & above armchair)
      '774,247 846,247 846,422 820,422 818,392 798,382 774,382',
      // Pane 3 (x=856..929, strictly between vertical mullions & above right armchair)
      '856,247 929,247 929,378 898,380 896,422 856,422',
      // Pane 4 (x=941..1011, strictly between vertical mullions & above armchair)
      '941,246 1011,245 1011,376 954,376 941,416',
      // Pane 5 (x=1021..1084, strictly above right plant foliage & left of reception)
      '1021,245 1084,244 1084,295 1044,310 1021,355',
    ],
  },
  'medycyna-estetyczna-waiting-room': {
    viewBox: '0 0 1344 756',
    width: 1344,
    height: 756,
    skySrc: '/assets/medycyna-estetyczna-exterior-clean.webp?v=2',
    skyBox: { x: 750, y: -48, width: 594, height: 526 },
    maxShift: 32,
    polygons: [
      // Bay 1 (x=763..793, above & below diagonal transom, cleanly above plant & flowers)
      '763,160 793,146 793,224 763,234',
      '763,253 793,244 793,405 763,405',
      // Bay 2 (x=811..873, strictly above white flower bouquet at y=380+)
      '811,138 873,109 873,200 811,219',
      '811,238 873,219 873,378 820,382 811,402',
      // Bay 3 (x=896..939, strictly above flowers & leather sofa)
      '896,98 939,77 939,179 896,192',
      '896,211 939,198 939,398 916,398 912,380 896,380',
      // Bay 4 (x=964..1100, strictly excluding chrome floor lamp dome at x=1070+, y=188..264 and leather sofa y>390)
      '964,65 1094,0 1100,0 1100,129 964,171',
      '964,191 1100,149 1100,185 1072,202 1068,258 1100,264 1100,388 964,394',
      // Bay 5 (x=1133..1206, strictly below lamp dome y>265 & above sofa y<392)
      '1133,266 1206,266 1206,392 1133,388',
      // Bay 6 (x=1225..1344, below diagonal transom & above sofa/pillow)
      '1225,112 1344,75 1344,396 1225,392',
    ],
  },
  hd_005: {
    viewBox: '0 0 1677 938',
    width: 1677,
    height: 938,
    skySrc: '/assets/skyline-warsaw-daylight-clean.webp',
    skyBox: { x: 40, y: -44, width: 720, height: 660 },
    maxShift: 32,
    polygons: [
      // Col 1 (x=104..294)
      '104,0 294,0 294,210 104,167',
      '180,210 294,236 294,522 104,552 104,405 148,370 250,350 255,310 205,270 180,240',
      // Col 2 (x=348..466, strictly right of vertical mullion x=298..346)
      '348,27 466,79 466,253 348,225',
      '348,249 466,277 466,544 384,520 348,520',
      // Col 3 (x=528..606, strictly right of thick mullion x=492..526)
      '528,108 606,143 606,287 528,268',
      '528,291 606,310 606,562 528,562',
      // Col 4 (x=642..674, strictly right of mullion x=610..640 & below ring chandelier)
      '642,193 674,200 674,302 642,295',
      '642,318 674,326 674,515 642,530',
    ],
  },
  hd_002: {
    viewBox: '0 0 1678 937',
    width: 1678,
    height: 937,
    skySrc: '/assets/skyline-warsaw-sunset-clean.webp',
    skyBox: { x: 680, y: 120, width: 540, height: 420 },
    maxShift: 28,
    rects: [
      { x: 740, y: 218, width: 103, height: 34 },
      { x: 854, y: 218, width: 95, height: 34 },
      { x: 960, y: 218, width: 103, height: 34 },
      { x: 1074, y: 218, width: 85, height: 34 },
      { x: 740, y: 262, width: 103, height: 99 },
      { x: 854, y: 262, width: 95, height: 99 },
      { x: 960, y: 262, width: 103, height: 99 },
    ],
    polygons: [
      '1074,262 1159,262 1159,310 1122,330 1120,361 1074,361',
      '740,372 843,372 843,454 815,454 775,474 740,474',
      '854,372 949,372 949,472 890,472 872,480 854,472',
      '960,372 1063,372 1063,486 1030,486 990,475 960,475',
      '1074,372 1126,372 1126,472 1074,472',
    ],
  },
  hd_006: {
    viewBox: '0 0 1678 937',
    width: 1678,
    height: 937,
    skySrc: '/assets/skyline-warsaw-daylight-clean.webp',
    skyBox: { x: 370, y: -44, width: 640, height: 590 },
    maxShift: 32,
    polygons: [
      // Upper row strictly between mullions & left of ring chandeliers
      '410,0 502,0 502,129 410,97',
      '523,0 601,0 601,163 523,136',
      '627,20 704,56 704,198 627,172',
      // Lower clear panes (strictly right of olive tree & mullions, above sofas)
      '627,183 704,209 704,464 627,464 627,390 678,348 690,295 662,250 627,228',
      '733,219 811,245 811,478 772,478 742,464 733,464',
      '836,253 946,288 946,458 912,458 880,458 836,467',
    ],
  },
};

export function resolveWindowParallaxScene(src: string): WindowParallaxSceneId | null {
  if (src.includes('flebologia-waiting-room')) return 'flebologia-waiting-room';
  if (src.includes('proktologia-waiting-room')) return 'proktologia-waiting-room';
  if (src.includes('chirurgia-waiting-room')) return 'chirurgia-waiting-room';
  if (src.includes('medycyna-estetyczna-waiting-room')) return 'medycyna-estetyczna-waiting-room';
  if (src.includes('hd_005')) return 'hd_005';
  if (src.includes('hd_002')) return 'hd_002';
  if (src.includes('hd_006')) return 'hd_006';
  return null;
}

interface ArchitecturalWindowParallaxHeroProps {
  scene: WindowParallaxSceneId;
  src: string;
  alt: string;
  className?: string;
}

export default function ArchitecturalWindowParallaxHero({
  scene,
  src,
  alt,
  className = '',
}: ArchitecturalWindowParallaxHeroProps) {
  const spec = SCENE_SPECS[scene];
  const rawId = useId();
  const clipId = `bmWinClip-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const skyImgRef = useRef<SVGImageElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const tick = () => {
      rafId = 0;
      const sky = skyImgRef.current;
      const box = containerRef.current;
      if (!sky || !box) return;

      const isStatic =
        box.closest('[data-static-motion="true"]') !== null ||
        document.documentElement.classList.contains('bm-wcag-reduced-motion');
      if (isStatic) {
        sky.setAttribute('transform', 'translate(0,0)');
        return;
      }

      const rect = box.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      // Scroll-only pure vertical translation of exterior buildings & sky
      const progress = Math.max(0, Math.min(1.2, -rect.top / Math.max(300, rect.height)));
      const skyShift = -Math.min(spec.maxShift, progress * spec.maxShift * 1.15);
      sky.setAttribute('transform', `translate(0,${skyShift.toFixed(2)})`);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    const staticRoot = containerRef.current?.closest('[data-static-motion]');
    const observer =
      staticRoot && typeof MutationObserver !== 'undefined'
        ? new MutationObserver(() => tick())
        : null;
    if (observer && staticRoot) {
      observer.observe(staticRoot, {
        attributes: true,
        attributeFilter: ['data-static-motion'],
      });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      observer?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [spec.maxShift]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden ${className}`}
      role="img"
      aria-label={alt}
    >
      <svg
        viewBox={spec.viewBox}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full select-none"
      >
        <defs>
          <clipPath id={clipId}>
            {spec.rects?.map((r, idx) => (
              <rect key={`r-${idx}`} x={r.x} y={r.y} width={r.width} height={r.height} />
            ))}
            {spec.polygons.map((pts, idx) => (
              <polygon key={`p-${idx}`} points={pts} />
            ))}
          </clipPath>
        </defs>

        {/* 100% STATIC interior foreground: walls, mullions, transoms, frames, ceiling, furniture */}
        <image
          href={src}
          x="0"
          y="0"
          width={spec.width}
          height={spec.height}
          preserveAspectRatio="none"
        />

        {/* Pure exterior skyline + sky ONLY (zero mullions/frames) moving vertically behind glass panes */}
        <g clipPath={`url(#${clipId})`}>
          <image
            ref={skyImgRef}
            href={spec.skySrc}
            x={spec.skyBox.x}
            y={spec.skyBox.y}
            width={spec.skyBox.width}
            height={spec.skyBox.height}
            preserveAspectRatio="xMidYMid slice"
            style={{ willChange: 'transform' }}
          />
        </g>
      </svg>
    </div>
  );
}
