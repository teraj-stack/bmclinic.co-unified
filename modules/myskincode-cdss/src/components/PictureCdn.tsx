import * as React from "react";

type AssetPointer = { url: string; content_type?: string };

type Props = {
  /** Fallback (original) asset pointer — always rendered as <img src>. */
  fallback: AssetPointer;
  /** Optional AVIF variant pointer. */
  avif?: AssetPointer;
  /** Optional WebP variant pointer. */
  webp?: AssetPointer;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
  decoding?: "async" | "sync" | "auto";
  style?: React.CSSProperties;
  draggable?: boolean;
};

/**
 * <picture> wrapper for CDN-hosted assets (`.asset.json` pointers).
 *
 * Pass the original asset as `fallback` and optional AVIF/WebP siblings —
 * browsers pick the smallest format they support, with `fallback` covering
 * legacy ones.
 */
export function PictureCdn({
  fallback,
  avif,
  webp,
  alt,
  className,
  width,
  height,
  loading = "lazy",
  fetchPriority,
  decoding = "async",
  style,
  draggable,
}: Props) {
  return (
    <picture style={{ display: "contents" }}>
      {avif ? <source type="image/avif" srcSet={avif.url} /> : null}
      {webp ? <source type="image/webp" srcSet={webp.url} /> : null}
      <img
        src={fallback.url}
        alt={alt}
        className={className}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        style={style}
        draggable={draggable}
        fetchPriority={fetchPriority}
      />
    </picture>
  );
}
