'use client';

import React from 'react';
import AmbientVideoIntervalHero from '@/components/shared/AmbientVideoIntervalHero';

interface FlebologiaWindowParallaxHeroProps {
  src?: string;
  alt: string;
}

/**
 * Low-CPU hardware-decoded ambient video hero for the Flebologia waiting room.
 * Replaces scroll parallax with a calm 8s animation / 15s static reception graphic cycle.
 */
export default function FlebologiaWindowParallaxHero({
  alt,
}: FlebologiaWindowParallaxHeroProps) {
  return (
    <AmbientVideoIntervalHero
      hevcSrc="/assets/flebologia-hero-hevc.mp4"
      h264Src="/assets/flebologia-hero-h264.mp4"
      posterSrc="/assets/flebologia-hero-poster.webp"
      alt={alt}
      restMs={15000}
    />
  );
}
