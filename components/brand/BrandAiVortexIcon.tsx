import React from 'react';

interface BrandAiVortexIconProps {
  className?: string;
  size?: number;
  alt?: string;
}

export default function BrandAiVortexIcon({
  className = 'h-5 w-5',
  size = 24,
  alt = 'BM Clinic AI',
}: BrandAiVortexIconProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/social-icons/pearl-pave-couture/ai.webp?v=8"
      alt={alt}
      width={size}
      height={size}
      className={`inline-block shrink-0 object-contain select-none ${className}`}
    />
  );
}
