'use client';

import ArchitecturalWindowParallaxHero, {
  resolveWindowParallaxScene,
} from '@/components/shared/ArchitecturalWindowParallaxHero';

type Props = {
  src: string;
  alt: string;
  className?: string;
  amplitude?: number;
};

/**
 * Header/category photo renderer:
 * - For architectural interior heroes with verified glass-pane masks, applies pure
 *   exterior-only window parallax (only buildings & sky behind windows move; mullions,
 *   walls, and room furniture stay 100% static).
 * - For photos without a verified window cutout, keeps the image strictly static so
 *   structural walls, window frames, and interior elements never shift or double.
 */
export default function CategoryParallaxPhoto({ src, alt, className = '' }: Props) {
  const scene = resolveWindowParallaxScene(src);
  if (scene) {
    return (
      <ArchitecturalWindowParallaxHero
        scene={scene}
        src={src}
        alt={alt}
        className={className}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={className} />
  );
}
