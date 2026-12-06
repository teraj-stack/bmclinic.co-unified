import * as React from "react";

export type PictureSource = {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
};

type Props = {
  source: PictureSource;
  alt: string;
  className?: string;
  sizes?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
  decoding?: "async" | "sync" | "auto";
};

/**
 * Renders a <picture> with AVIF/WebP/JPG sources produced by vite-imagetools
 * (`?hero` or `?picture` query). Falls back to a plain <img> for the largest
 * generated raster.
 */
export function Picture({
  source,
  alt,
  className,
  sizes = "100vw",
  loading = "lazy",
  fetchPriority,
  decoding = "async",
}: Props) {
  return (
    <picture>
      {Object.entries(source.sources).map(([fmt, srcset]) => (
        <source key={fmt} type={`image/${fmt}`} srcSet={srcset} sizes={sizes} />
      ))}
      <img
        src={source.img.src}
        width={source.img.w}
        height={source.img.h}
        alt={alt}
        className={className}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
      />
    </picture>
  );
}
