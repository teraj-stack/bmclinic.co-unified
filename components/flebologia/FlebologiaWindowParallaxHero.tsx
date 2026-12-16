'use client';

import React from 'react';
import ArchitecturalWindowParallaxHero from '@/components/shared/ArchitecturalWindowParallaxHero';

interface FlebologiaWindowParallaxHeroProps {
  src: string;
  alt: string;
}

/**
 * Scroll-only architectural window parallax for Flebologia waiting room.
 * Only exterior buildings and sky behind glass panes move; all vertical mullions,
 * secondary fins, diagonal transoms, ceiling, pillar, plants, and sofas stay 100% static.
 */
export default function FlebologiaWindowParallaxHero({
  src,
  alt,
}: FlebologiaWindowParallaxHeroProps) {
  return (
    <ArchitecturalWindowParallaxHero
      scene="flebologia-waiting-room"
      src={src}
      alt={alt}
    />
  );
}
