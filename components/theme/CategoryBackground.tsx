'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { usePerformanceTier } from '@/lib/usePerformanceTier';
import type { MotionStyle } from '@/lib/categoryThemes';

const CategoryBackgroundMotion = dynamic(() => import('./CategoryBackgroundMotion'), {
  ssr: false,
  loading: () => null,
});

interface Props {
  motionStyle: MotionStyle;
}

export default function CategoryBackground({ motionStyle }: Props) {
  const tier = usePerformanceTier();
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  if (reducedMotion) {
    return (
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{ background: 'var(--cat-bg)' }}
      />
    );
  }

  return <CategoryBackgroundMotion motionStyle={motionStyle} tier={tier} />;
}
