/**
 * Generowanie miniatur logo dla panelu /device-brands.
 *
 * Bezpieczeństwo:
 *  - Wywołuj DOPIERO po `validateLogoFile()` + (`validateLogoSignature()`
 *    dla rastrów lub `sanitizeSvg()` dla SVG). Funkcja nie waliduje wejścia
 *    ponownie — przyjmuje już zaufaną data: URL.
 *  - Rasteryzacja idzie przez `<img>` + `<canvas>`. `<img>` ładujący SVG
 *    nie wykonuje skryptów ani zewnętrznych zasobów (HTML spec: "image
 *    document mode"), a canvas pracuje tylko na pikselach — żaden DOM
 *    z wejścia nie trafia do strony.
 *  - Wynik to zawsze raster PNG/JPEG/WEBP — potencjalnie złośliwe markup
 *    SVG nie przechodzi dalej w postaci wykonywalnej.
 */

export const LOGO_THUMB_MAX_DIM = 96;
export const LOGO_THUMB_QUALITY = 0.85;
export const LOGO_THUMB_MIME = "image/webp";

/**
 * Twarde limity dla obrazu źródłowego PRZED rasteryzacją na canvas.
 * Cel: zablokować "decompression bomb" — mały plik, który po dekodowaniu
 * zajmuje setki MB pamięci i może zawiesić wątek renderujący lub przepełnić
 * limity canvas w przeglądarce.
 *  - MAX_SOURCE_DIM: 8192 px na bok (z dużym zapasem dla realnych logo),
 *  - MAX_SOURCE_PIXELS: 24 Mpx (~96 MB RGBA w buforze dekodera).
 */
export const LOGO_SOURCE_MAX_DIM = 8192;
export const LOGO_SOURCE_MAX_PIXELS = 24_000_000;

export type LogoThumbnailError =
  | "expected-data-url"
  | "document-unavailable"
  | "image-decode-failed"
  | "image-dimensions-invalid"
  | "image-too-large"
  | "image-too-many-pixels"
  | "canvas-2d-unavailable"
  | "thumbnail-encode-failed";

export function validateSourceImageDimensions(
  w: number,
  h: number,
  maxDim: number = LOGO_SOURCE_MAX_DIM,
  maxPixels: number = LOGO_SOURCE_MAX_PIXELS,
):
  | { ok: true }
  | {
      ok: false;
      error:
        | "image-dimensions-invalid"
        | "image-too-large"
        | "image-too-many-pixels";
    } {
  if (
    !Number.isFinite(w) ||
    !Number.isFinite(h) ||
    w <= 0 ||
    h <= 0 ||
    !Number.isInteger(w) ||
    !Number.isInteger(h)
  ) {
    return { ok: false, error: "image-dimensions-invalid" };
  }
  if (w > maxDim || h > maxDim) {
    return { ok: false, error: "image-too-large" };
  }
  if (w * h > maxPixels) {
    return { ok: false, error: "image-too-many-pixels" };
  }
  return { ok: true };
}

export function fitThumbnailDimensions(
  w: number,
  h: number,
  maxDim: number,
): [number, number] {
  if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
    return [maxDim, maxDim];
  }
  if (w <= maxDim && h <= maxDim) return [Math.round(w), Math.round(h)];
  const ratio = w >= h ? maxDim / w : maxDim / h;
  return [Math.max(1, Math.round(w * ratio)), Math.max(1, Math.round(h * ratio))];
}

function loadImageFromDataUrl(dataUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    if (typeof Image === "undefined") {
      reject(new Error("Image API unavailable"));
      return;
    }
    const img = new Image();
    // Brak crossOrigin — wszystkie wejścia to data: URL (same-origin).
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("image-decode-failed"));
    img.src = dataUrl;
  });
}

/**
 * Tworzy miniaturę logo (raster) z zaufanej data: URL.
 * Zwraca data: URL miniatury (PNG/JPEG/WEBP — zależnie od wsparcia).
 * Rzuca, gdy DOM/canvas niedostępne lub dekodowanie się nie powiedzie.
 */
export async function generateLogoThumbnail(
  sourceDataUrl: string,
  maxDim: number = LOGO_THUMB_MAX_DIM,
  quality: number = LOGO_THUMB_QUALITY,
): Promise<string> {
  if (!sourceDataUrl.startsWith("data:")) {
    throw new Error("expected data: URL input");
  }
  if (typeof document === "undefined") {
    throw new Error("document unavailable");
  }
  const img = await loadImageFromDataUrl(sourceDataUrl);
  const srcW = img.naturalWidth || img.width;
  const srcH = img.naturalHeight || img.height;
  // Twarde limity PRZED alokacją canvas / drawImage — chroni przed
  // decompression-bomb (mały plik, ogromny obraz po dekodowaniu).
  const guard = validateSourceImageDimensions(srcW, srcH);
  if (!guard.ok) {
    throw new Error(guard.error);
  }
  const [w, h] = fitThumbnailDimensions(srcW, srcH, maxDim);

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas 2d unavailable");
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);
  // WebP: dobre dla logo z przezroczystością; fallback do PNG.
  const out =
    canvas.toDataURL(LOGO_THUMB_MIME, quality) ||
    canvas.toDataURL("image/png");
  if (!out.startsWith("data:image/")) {
    throw new Error("thumbnail-encode-failed");
  }
  return out;
}
