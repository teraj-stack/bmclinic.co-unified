// Browser-side image processing: convert/compress source images to WebP
// and generate a small thumbnail. Used before uploading user photos to
// Lovable Cloud Storage so lists can load fast and bytes are small.
//
// Design notes:
// - WebP encoding is universal in modern browsers via canvas.toBlob.
//   AVIF encoding is not (Chrome supports it for canvas in newer versions,
//   Safari/Firefox don't). We probe at runtime and use AVIF when available,
//   otherwise WebP.
// - HEIC/HEIF files cannot be decoded by <img> in most browsers, so we
//   fall back to uploading the original file unprocessed.
// - All work happens in a <canvas>; no native libs, no server roundtrip.

export type ProcessedImage = {
  main: Blob;
  thumb: Blob;
  /** File extension to use for the storage object (no leading dot). */
  ext: string;
  /** Content-Type to send with the upload. */
  mime: string;
  /** True when the source was returned unchanged (e.g. HEIC fallback). */
  fallback: boolean;
};

export type ProcessOptions = {
  /** Longest edge for the compressed main image. Default 2000 px. */
  maxDim?: number;
  /** Longest edge for the thumbnail. Default 400 px. */
  thumbDim?: number;
  /** WebP/AVIF quality 0-1 for the main image. Default 0.82. */
  quality?: number;
  /** WebP/AVIF quality 0-1 for the thumbnail. Default 0.72. */
  thumbQuality?: number;
};

const HEIC_TYPES = new Set(["image/heic", "image/heif"]);

let _avifSupportedPromise: Promise<boolean> | null = null;

/** Detect whether the browser's canvas can actually encode AVIF. */
export function supportsAvifEncoding(): Promise<boolean> {
  if (_avifSupportedPromise) return _avifSupportedPromise;
  _avifSupportedPromise = (async () => {
    if (typeof document === "undefined") return false;
    try {
      const c = document.createElement("canvas");
      c.width = 2;
      c.height = 2;
      const blob: Blob | null = await new Promise((resolve) =>
        c.toBlob((b) => resolve(b), "image/avif", 0.5),
      );
      return !!blob && blob.type === "image/avif";
    } catch {
      return false;
    }
  })();
  return _avifSupportedPromise;
}

function loadImage(file: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (e) => {
      URL.revokeObjectURL(url);
      reject(e);
    };
    img.src = url;
  });
}

function fitDimensions(w: number, h: number, maxDim: number): [number, number] {
  if (w <= maxDim && h <= maxDim) return [w, h];
  const ratio = w >= h ? maxDim / w : maxDim / h;
  return [Math.round(w * ratio), Math.round(h * ratio)];
}

async function encode(
  img: HTMLImageElement,
  maxDim: number,
  quality: number,
  mime: "image/webp" | "image/avif",
): Promise<Blob> {
  const [w, h] = fitDimensions(img.naturalWidth, img.naturalHeight, maxDim);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");
  // White background for transparent PNGs converted to WebP/AVIF.
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);
  const blob: Blob | null = await new Promise((resolve) =>
    canvas.toBlob((b) => resolve(b), mime, quality),
  );
  if (!blob) throw new Error(`Encoding to ${mime} failed`);
  return blob;
}

/**
 * Compress a source image into a main WebP/AVIF + thumbnail pair.
 * Returns a fallback object containing the original file when the source
 * can't be decoded (e.g. HEIC on browsers without native HEIC support).
 */
export async function processImageForUpload(
  file: File,
  opts: ProcessOptions = {},
): Promise<ProcessedImage> {
  const maxDim = opts.maxDim ?? 2000;
  const thumbDim = opts.thumbDim ?? 400;
  const quality = opts.quality ?? 0.82;
  const thumbQuality = opts.thumbQuality ?? 0.72;

  // HEIC/HEIF: most browsers cannot decode via <img>. Upload the original
  // bytes with their real Content-Type so storage RLS sees the correct
  // mimetype and the file can later be served verbatim.
  if (HEIC_TYPES.has(file.type)) {
    const heicExt = file.name.split(".").pop()?.toLowerCase() === "heif" ? "heif" : "heic";
    return {
      main: file,
      thumb: file,
      ext: heicExt,
      mime: file.type,
      fallback: true,
    };
  }

  // Prefer AVIF when the browser can encode it (typically Chromium-based).
  // The visit-photos bucket RLS allows image/avif alongside JPEG/PNG/WebP/HEIC,
  // so we can safely upload AVIF. Fallback to WebP everywhere else (Safari/Firefox
  // canvas can't encode AVIF as of 2026). AVIF gives ~20-30% smaller files than
  // WebP at equal perceived quality.
  const useAvif = await supportsAvifEncoding();
  const mime: "image/avif" | "image/webp" = useAvif ? "image/avif" : "image/webp";
  const ext = useAvif ? "avif" : "webp";

  let img: HTMLImageElement;
  try {
    img = await loadImage(file);
  } catch {
    // Can't decode the source — fall back to the original file with its real type.
    const origExt = file.name.split(".").pop()?.toLowerCase() || "jpg";
    return { main: file, thumb: file, ext: origExt, mime: file.type || "image/jpeg", fallback: true };
  }

  const [main, thumb] = await Promise.all([
    encode(img, maxDim, quality, mime),
    encode(img, thumbDim, thumbQuality, mime),
  ]);

  return { main, thumb, ext, mime, fallback: false };
}

/** Strip a known image extension from a storage path. */
function stripExt(path: string): string {
  return path.replace(/\.(jpe?g|png|webp|avif|heic|heif|gif|bmp|tiff?)$/i, "");
}

/** Sibling thumbnail path for a given main-image storage path. */
export function thumbPathFor(mainPath: string): string {
  const base = stripExt(mainPath);
  const ext = mainPath.match(/\.(webp|avif|jpe?g|png)$/i)?.[1]?.toLowerCase() ?? "webp";
  return `${base}.thumb.${ext}`;
}

/** True for `.thumb.<ext>` sibling files; lists should filter these out. */
export function isThumbPath(name: string): boolean {
  return /\.thumb\.(webp|avif|jpe?g|png)$/i.test(name);
}
