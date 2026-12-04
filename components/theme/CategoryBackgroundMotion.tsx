'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { MotionStyle } from '@/lib/categoryThemes';
import type { PerformanceTier } from '@/lib/usePerformanceTier';

interface Props {
  motionStyle: MotionStyle;
  tier: PerformanceTier;
}

const speedFactor = (tier: PerformanceTier) => (tier === 'high' ? 1 : 1.8);

export default function CategoryBackgroundMotion({ motionStyle, tier }: Props) {
  const duration = 18 * speedFactor(tier);
  const archLayerRef = useRef<HTMLDivElement | null>(null);
  const auraLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const syncParallax = () => {
      raf = 0;
      if (document.documentElement.classList.contains('bm-wcag-reduced-motion')) return;
      const y = window.scrollY || window.pageYOffset || 0;
      const docMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1.5, Math.max(0, y / Math.max(480, docMax)));

      if (archLayerRef.current) {
        const archShift = Math.max(-180, Math.min(0, -y * 0.16));
        archLayerRef.current.style.transform = `translate3d(0, ${archShift.toFixed(1)}px, 0) scale(1.08)`;
      }
      if (auraLayerRef.current) {
        const auraShift = Math.max(-240, Math.min(0, -y * 0.25 - progress * 24));
        auraLayerRef.current.style.transform = `translate3d(0, ${auraShift.toFixed(1)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(syncParallax);
    };

    syncParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const blobVariants =
    tier === 'low'
      ? undefined
      : {
          calm: { x: [0, 30, 0], y: [0, 20, 0] },
          flow: { x: [0, -32, 0], y: [0, 14, 0] },
          soft: { x: [0, 20, -20, 0], y: [0, -10, 10, 0] },
        }[motionStyle];

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ background: 'var(--cat-bg)' }}
    >
      {/* Plane 1: Architectural clinic lobby parallax texture drifting gently behind scrolled cards */}
      <div
        ref={archLayerRef}
        className="pointer-events-none absolute -top-24 -bottom-48 -left-6 -right-6 opacity-[0.075] will-change-transform"
        style={{
          backgroundImage: "var(--bm-hero-photo, url('/brand/hero-clinic-lobby.webp'))",
          backgroundSize: 'cover',
          backgroundPosition: 'center 35%',
          filter: 'saturate(0.65) contrast(1.04) blur(2px)',
          transform: 'translate3d(0, 0, 0) scale(1.08)',
        }}
      />

      {/* Plane 2: Secondary ambient depth plane moving faster than base canvas during scroll */}
      <div
        ref={auraLayerRef}
        className="pointer-events-none absolute -top-12 -bottom-64 inset-x-0 will-change-transform"
        style={{ transform: 'translate3d(0, 0, 0)' }}
      >
        <motion.div
          className="absolute -top-24 -left-24 h-96 w-96 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--cat-accent-light, rgba(99,102,241,0.22)) 0%, transparent 72%)' }}
          animate={blobVariants}
          transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute right-[-4%] top-[42%] h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--cat-accent-light, var(--cat-accent)) 0%, transparent 70%)' }}
          animate={blobVariants}
          transition={{ duration: duration * 1.25, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute left-[18%] bottom-0 h-80 w-80 rounded-full opacity-20 blur-3xl"
          style={{ background: 'var(--cat-accent-light, var(--cat-accent))' }}
          animate={blobVariants}
          transition={{ duration: duration * 1.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </div>
  );
}
