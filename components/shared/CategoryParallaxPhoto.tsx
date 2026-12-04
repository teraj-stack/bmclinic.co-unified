'use client';

import { useEffect, useRef } from 'react';

type Props = {
  src: string;
  alt: string;
  className?: string;
  amplitude?: number;
};

export default function CategoryParallaxPhoto({ src, alt, className = '', amplitude = 36 }: Props) {
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const box = img.parentElement;
      if (!box) return;
      const r = box.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (r.bottom < -80 || r.top > vh + 80) return;
      const ratio = (r.top + r.height / 2 - vh / 2) / vh;
      const shift = Math.max(-amplitude, Math.min(amplitude, -ratio * amplitude * 1.4));
      img.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.12)`;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [amplitude]);

  return (
    <img
      ref={imgRef}
      data-bm-manual-parallax="1"
      src={src}
      alt={alt}
      className={className}
      style={{ willChange: 'transform', transform: 'translate3d(0, 0, 0) scale(1.12)' }}
    />
  );
}
