'use client';

import React, { useEffect, useRef, useState } from 'react';

interface AmbientVideoIntervalHeroProps {
  hevcSrc: string;
  h264Src: string;
  posterSrc: string;
  alt: string;
  /** Calm static-image rest interval between animation plays (ms). Default: 15000 (15 s). */
  restMs?: number;
  className?: string;
}

/**
 * Ultra-low-CPU hardware-decoded hero ambient video with calm static-image rest intervals.
 * - Uses dual-codec streaming video (HEVC hvc1 for Safari/Apple/Chrome HW decode + H.264 High fallback), no audio track.
 * - Plays animation once, then smoothly crossfades (1.1s) to the static waiting-room graphic for `restMs` (15s) at 0% CPU.
 * - Automatically pauses via IntersectionObserver when scrolled out of view and on document.hidden.
 * - Respects `prefers-reduced-motion: reduce` by showing only the static poster graphic.
 */
export default function AmbientVideoIntervalHero({
  hevcSrc,
  h264Src,
  posterSrc,
  alt,
  restMs = 15000,
  className = '',
}: AmbientVideoIntervalHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isResting, setIsResting] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      video.pause();
      setIsResting(true);
      return;
    }

    let inView = true;
    let resting = false;
    let restTimer: number | null = null;
    let resetTimer: number | null = null;

    const clearTimers = () => {
      if (restTimer !== null) {
        window.clearTimeout(restTimer);
        restTimer = null;
      }
      if (resetTimer !== null) {
        window.clearTimeout(resetTimer);
        resetTimer = null;
      }
    };

    const startCycle = () => {
      clearTimers();
      if (!inView || document.hidden) return;
      resting = false;
      try {
        if (video.ended || video.currentTime > 0.15) {
          video.currentTime = 0;
        }
      } catch {}
      setIsResting(false);
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    };

    const enterRest = () => {
      clearTimers();
      resting = true;
      video.pause();
      setIsResting(true);
      resetTimer = window.setTimeout(() => {
        try {
          video.currentTime = 0;
        } catch {}
      }, 1150);
      if (inView && !document.hidden) {
        restTimer = window.setTimeout(startCycle, restMs);
      }
    };

    const syncState = () => {
      if (!inView || document.hidden) {
        clearTimers();
        if (!video.paused) video.pause();
        return;
      }
      if (resting) {
        if (restTimer === null) {
          restTimer = window.setTimeout(startCycle, restMs);
        }
      } else {
        setIsResting(false);
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    };

    video.addEventListener('ended', enterRest);

    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          inView = entries.some((e) => e.isIntersecting && e.intersectionRatio > 0.04);
          syncState();
        },
        { threshold: [0, 0.05] }
      );
      io.observe(container);
    }

    document.addEventListener('visibilitychange', syncState, { passive: true });
    syncState();

    return () => {
      clearTimers();
      video.removeEventListener('ended', enterRest);
      document.removeEventListener('visibilitychange', syncState);
      io?.disconnect();
      video.pause();
    };
  }, [restMs]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#0e131c] ${className}`}
    >
      {/* Static high-clarity waiting-room graphic shown during 15s calm rest intervals */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={posterSrc}
        alt={alt}
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center select-none"
      />

      {/* Hardware-decoded ambient video (no loop; controlled 15s rest interval) */}
      <video
        ref={videoRef}
        data-ambient-hero-video="true"
        data-resting={isResting ? 'true' : 'false'}
        autoPlay
        muted
        playsInline
        preload="metadata"
        poster={posterSrc}
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isResting ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <source src={hevcSrc} type='video/mp4; codecs="hvc1"' />
        <source src={h264Src} type="video/mp4" />
      </video>
    </div>
  );
}
