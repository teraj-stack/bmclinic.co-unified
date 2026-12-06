/**
 * Photo-quality heuristic + pixel sharpness verification for the skin-analysis pipeline.
 *
 * Performs:
 *  1. Byte-size sanity bounds (empty / <4 KB / <20 KB / >8 MB)
 *  2. Pure-JS header dimension inspection (PNG / JPEG / WebP width × height)
 *  3. Pixel-level Laplacian sharpness, contrast, and exposure verification
 *     (decoded via `sharp` on Node.js or passed via `decodedPixels` in tests/edge).
 */

import {
  computeLaplacianSharpnessAndContrast,
  decodeImageBufferToRgba,
  inspectImageHeaderFromBuffer,
  type DecodedRgbaImage,
} from "./skinPixelMetrics";

export type PhotoQualityIssueLevel = "info" | "warning" | "error";

export type PhotoQualityIssue = {
  key: string;
  level: PhotoQualityIssueLevel;
  message: string;
};

export type PhotoQualityStatus = "ok" | "warning" | "blocked";

export type PhotoQualityMetrics = {
  width?: number;
  height?: number;
  sharpness?: number;
  meanLuminance?: number;
  contrast?: number;
};

export type PhotoQualityAssessment = {
  status: PhotoQualityStatus;
  score: number; // 0–100, higher = better
  issues: PhotoQualityIssue[];
  metrics?: PhotoQualityMetrics;
};

export type AssessPhotoQualityOptions = {
  /** Optional pre-decoded RGBA pixels (useful in unit tests or edge workers). */
  decodedPixels?: DecodedRgbaImage | null;
  /** Skip dynamic `sharp` decoding if caller only wants fast byte/header check. */
  skipPixelDecode?: boolean;
};

const MIN_USEFUL_BYTES = 4 * 1024; // <4KB = pretty much guaranteed garbage
const LOW_QUALITY_BYTES = 20 * 1024; // <20KB = likely too small / over-compressed
const MAX_BYTES = 8 * 1024 * 1024;

const MIN_BLOCKED_DIMENSION_PX = 240;
const MIN_RECOMMENDED_DIMENSION_PX = 480;

const SHARPNESS_BLOCKED_THRESHOLD = 18;
const SHARPNESS_WARNING_THRESHOLD = 45;
const MIN_CONTRAST_THRESHOLD = 10;
const MIN_LUMINANCE_THRESHOLD = 45;
const MAX_LUMINANCE_THRESHOLD = 242;

export async function assessPhotoQualityFromBuffer(
  buffer: Buffer | Uint8Array,
  options: AssessPhotoQualityOptions = {},
): Promise<PhotoQualityAssessment> {
  const size = buffer.byteLength;
  const issues: PhotoQualityIssue[] = [];

  if (size === 0) {
    return {
      status: "blocked",
      score: 0,
      issues: [
        {
          key: "empty_buffer",
          level: "error",
          message: "Plik obrazu jest pusty.",
        },
      ],
    };
  }

  if (size < MIN_USEFUL_BYTES) {
    return {
      status: "blocked",
      score: 5,
      issues: [
        {
          key: "image_too_small",
          level: "error",
          message:
            "Obraz jest zbyt mały do analizy — wykonaj zdjęcie w wyższej rozdzielczości.",
        },
      ],
    };
  }

  if (size > MAX_BYTES) {
    return {
      status: "blocked",
      score: 10,
      issues: [
        {
          key: "image_too_large",
          level: "error",
          message: "Rozmiar obrazu przekracza dopuszczalny limit 8 MB.",
        },
      ],
    };
  }

  let status: PhotoQualityStatus = "ok";
  let score = 92;
  const metrics: PhotoQualityMetrics = {};

  const downgrade = (target: PhotoQualityStatus, penalty: number) => {
    score = Math.max(5, score - penalty);
    if (status === "blocked") return;
    if (target === "blocked" || status === "ok") {
      status = target;
    }
  };

  if (size < LOW_QUALITY_BYTES) {
    downgrade("warning", 25);
    issues.push({
      key: "low_resolution_suspected",
      level: "warning",
      message:
        "Obraz wydaje się mieć niską rozdzielczość lub silną kompresję — może to obniżyć trafność analizy.",
    });
  }

  // 1. Header dimension inspection
  const header = inspectImageHeaderFromBuffer(buffer);
  if (header) {
    metrics.width = header.width;
    metrics.height = header.height;
    const minSide = Math.min(header.width, header.height);
    if (minSide < MIN_BLOCKED_DIMENSION_PX) {
      downgrade("blocked", 75);
      issues.push({
        key: "image_resolution_too_low",
        level: "error",
        message: `Rozdzielczość zdjęcia (${header.width}×${header.height} px) jest zbyt niska do oceny porów i tekstury skóry (minimum ${MIN_BLOCKED_DIMENSION_PX} px).`,
      });
    } else if (minSide < MIN_RECOMMENDED_DIMENSION_PX) {
      downgrade("warning", 15);
      issues.push({
        key: "low_dimension_resolution",
        level: "warning",
        message: `Niska rozdzielczość (${header.width}×${header.height} px) — drobne szczegóły tekstury mogą być słabiej widoczne.`,
      });
    }
  }

  // 2. Server-side pixel sharpness, contrast & exposure verification
  const decoded =
    options.decodedPixels !== undefined
      ? options.decodedPixels
      : options.skipPixelDecode
        ? null
        : await decodeImageBufferToRgba(buffer, 240);

  if (decoded && decoded.width >= 8 && decoded.height >= 8) {
    metrics.width = metrics.width ?? decoded.width;
    metrics.height = metrics.height ?? decoded.height;
    const pxMetrics = computeLaplacianSharpnessAndContrast(
      decoded.data,
      decoded.width,
      decoded.height,
    );
    metrics.sharpness = pxMetrics.sharpness;
    metrics.meanLuminance = pxMetrics.meanLuminance;
    metrics.contrast = pxMetrics.contrast;

    if (pxMetrics.sharpness < SHARPNESS_BLOCKED_THRESHOLD) {
      downgrade("blocked", 75);
      issues.push({
        key: "image_too_blurry",
        level: "error",
        message: `Zdjęcie jest zbyt rozmazane lub nadmiernie wygładzone przez filtr beauty (ostrość Laplacian=${pxMetrics.sharpness.toFixed(1)} < ${SHARPNESS_BLOCKED_THRESHOLD}). Wykonaj ostre ujęcie bez filtrów upiększających.`,
      });
    } else if (pxMetrics.sharpness < SHARPNESS_WARNING_THRESHOLD) {
      downgrade("warning", 22);
      issues.push({
        key: "low_sharpness_or_smoothed",
        level: "warning",
        message: `Obniżona ostrość obrazu (Laplacian=${pxMetrics.sharpness.toFixed(1)} < ${SHARPNESS_WARNING_THRESHOLD}) lub wygładzanie aparatu — ocena porów i tekstury ma ograniczoną precyzję.`,
      });
    }

    if (pxMetrics.contrast < MIN_CONTRAST_THRESHOLD) {
      downgrade("warning", 12);
      issues.push({
        key: "low_contrast_flat_lighting",
        level: "warning",
        message: `Bardzo niski kontrast lokalny (σ=${pxMetrics.contrast.toFixed(1)}) — struktura skóry może być słabo czytelna.`,
      });
    }

    if (
      pxMetrics.meanLuminance < MIN_LUMINANCE_THRESHOLD ||
      pxMetrics.meanLuminance > MAX_LUMINANCE_THRESHOLD
    ) {
      downgrade("warning", 15);
      issues.push({
        key: "poor_exposure",
        level: "warning",
        message:
          pxMetrics.meanLuminance < MIN_LUMINANCE_THRESHOLD
            ? `Zdjęcie jest zbyt ciemne (Y=${pxMetrics.meanLuminance.toFixed(0)}) — popraw oświetlenie.`
            : `Zdjęcie jest prześwietlone (Y=${pxMetrics.meanLuminance.toFixed(0)}) — unikaj ostrego światła i lampy błyskowej.`,
      });
    }
  }

  return {
    status,
    score,
    issues,
    metrics: Object.keys(metrics).length > 0 ? metrics : undefined,
  };
}

export function buildBlockedPhotoQualityMessage(
  assessment: PhotoQualityAssessment,
): string {
  const issue = assessment.issues.find((i) => i.level === "error");
  return (
    issue?.message ??
    "Jakość zdjęcia jest niewystarczająca do analizy. Spróbuj ponownie w lepszym oświetleniu i z bliższej odległości."
  );
}

export function buildPhotoQualityLimitationNote(
  assessment: PhotoQualityAssessment,
): string | null {
  if (assessment.status !== "warning") return null;
  const issue = assessment.issues.find((i) => i.level === "warning");
  return (
    issue?.message ??
    "Jakość zdjęcia jest niska — wynik analizy może być mniej precyzyjny."
  );
}
