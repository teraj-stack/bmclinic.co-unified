/**
 * Pure TypeScript pixel-level skin & photo quality metrics.
 *
 * Computes both central ROI and 5-zone regional skin metrics (forehead,
 * leftCheek, rightCheek, chin, center) so localized erythema flare-ups on
 * cheeks, forehead, or jawline are never diluted by a central-only average.
 */

export type SkinZoneKey = "forehead" | "leftCheek" | "rightCheek" | "chin" | "center";

export type ZonePixelMetrics = {
  erythemaIndex: number;
  labAStar: number;
  textureIndex: number;
};

export type SkinPixelMetrics = {
  /** Normalized 0-100 erythema index derived from CIELAB a* and (R-G)/(R+G). */
  erythemaIndex: number;
  /** Mean CIELAB a* (+a* = red/hemoglobin axis) across valid skin ROI pixels. */
  labAStar: number;
  /** Normalized red-green difference (R - G) / (R + G + 1) in [-1, 1]. */
  rgNormalized: number;
  /** Normalized 0-100 micro-texture / pore roughness index in the skin ROI. */
  textureIndex: number;
  /** Raw Laplacian variance (sharpness & high-frequency surface micro-relief). */
  laplacianVariance: number;
  /** Mean Rec.709 luminance (0-255) inside the evaluated ROI. */
  luminanceMean: number;
  /** Whether MySkinCode Color Card channel gains were applied before sampling. */
  colorCalibrated: boolean;
  /** Number of valid skin pixels sampled inside the ROI. */
  roiSampleCount: number;
  /** Per-zone metrics across the full face so peripheral erythema flares are captured. */
  zones?: Record<SkinZoneKey, ZonePixelMetrics>;
  /** Zone showing the highest erythema index. */
  peakZone?: SkinZoneKey;
  /** Highest regional erythema index (0-100) across the 5 face zones. */
  peakErythemaIndex?: number;
  /** Highest regional texture index (0-100) across the 5 face zones. */
  peakTextureIndex?: number;
};

export type ImageHeaderInfo = {
  format: "png" | "jpeg" | "webp";
  width: number;
  height: number;
};

export type DecodedRgbaImage = {
  data: Uint8Array;
  width: number;
  height: number;
};

export type SharpnessAndContrastMetrics = {
  sharpness: number;
  meanLuminance: number;
  contrast: number;
};

export type ComputeSkinRoiMetricsOptions = {
  roi?: { x: number; y: number; width: number; height: number };
  colorCardGains?: Partial<{ red: number; green: number; blue: number }>;
  colorCalibrated?: boolean;
};

const round2 = (v: number): number => Math.round(v * 100) / 100;
const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));

function srgbChannelToLinear(c255: number): number {
  const c = c255 / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function labF(t: number): number {
  return t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
}

/** Convert sRGB (0..255) to CIELAB a* (D65 reference white). */
export function rgbToLabAStar(r: number, g: number, b: number): number {
  const rl = srgbChannelToLinear(r);
  const gl = srgbChannelToLinear(g);
  const bl = srgbChannelToLinear(b);

  const x = (0.4124564 * rl + 0.3575761 * gl + 0.1804375 * bl) / 0.95047;
  const y = 0.2126729 * rl + 0.7151522 * gl + 0.072175 * bl;
  return 500 * (labF(x) - labF(y));
}

export function inspectImageHeaderFromBuffer(
  buffer: Buffer | Uint8Array,
): ImageHeaderInfo | null {
  const len = buffer.byteLength;
  if (len < 12) return null;

  const u16be = (o: number) => (buffer[o] << 8) | buffer[o + 1];
  const u16le = (o: number) => buffer[o] | (buffer[o + 1] << 8);
  const u24le = (o: number) => buffer[o] | (buffer[o + 1] << 8) | (buffer[o + 2] << 16);
  const u32be = (o: number) =>
    ((buffer[o] << 24) >>> 0) + (buffer[o + 1] << 16) + (buffer[o + 2] << 8) + buffer[o + 3];

  if (
    len >= 24 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    const width = u32be(16);
    const height = u32be(20);
    if (width > 0 && height > 0) return { format: "png", width, height };
  }

  if (buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset + 4 < len) {
      if (buffer[offset] !== 0xff) {
        offset++;
        continue;
      }
      while (offset < len && buffer[offset] === 0xff) offset++;
      if (offset >= len) break;
      const marker = buffer[offset++];
      if ((marker >= 0xd0 && marker <= 0xd9) || marker === 0x01 || marker === 0x00) {
        continue;
      }
      if (offset + 2 > len) break;
      const segLen = u16be(offset);
      if (segLen < 2 || offset + segLen > len) break;
      const isSof =
        (marker >= 0xc0 && marker <= 0xc3) ||
        (marker >= 0xc5 && marker <= 0xc7) ||
        (marker >= 0xc9 && marker <= 0xcb) ||
        (marker >= 0xcd && marker <= 0xcf);
      if (isSof && offset + 7 <= len) {
        const height = u16be(offset + 3);
        const width = u16be(offset + 5);
        if (width > 0 && height > 0) return { format: "jpeg", width, height };
      }
      offset += segLen;
    }
  }

  if (
    len >= 30 &&
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46 &&
    buffer[8] === 0x57 &&
    buffer[9] === 0x45 &&
    buffer[10] === 0x42 &&
    buffer[11] === 0x50
  ) {
    const chunk = String.fromCharCode(buffer[12], buffer[13], buffer[14], buffer[15]);
    if (chunk === "VP8X" && len >= 30) {
      const width = 1 + u24le(24);
      const height = 1 + u24le(27);
      if (width > 0 && height > 0) return { format: "webp", width, height };
    }
    if (chunk === "VP8 " && len >= 30) {
      const width = u16le(26) & 0x3fff;
      const height = u16le(28) & 0x3fff;
      if (width > 0 && height > 0) return { format: "webp", width, height };
    }
    if (chunk === "VP8L" && len >= 25) {
      const b0 = buffer[21];
      const b1 = buffer[22];
      const b2 = buffer[23];
      const b3 = buffer[24];
      const width = 1 + (b0 | ((b1 & 0x3f) << 8));
      const height = 1 + (((b1 & 0xc0) >> 6) | (b2 << 2) | ((b3 & 0x0f) << 10));
      if (width > 0 && height > 0) return { format: "webp", width, height };
    }
  }

  return null;
}

export function computeLaplacianSharpnessAndContrast(
  rgba: Uint8Array | Uint8ClampedArray,
  width: number,
  height: number,
): SharpnessAndContrastMetrics {
  if (width < 4 || height < 4 || rgba.byteLength < width * height * 4) {
    return { sharpness: 0, meanLuminance: 0, contrast: 0 };
  }

  const x0 = Math.floor(width * 0.2);
  const y0 = Math.floor(height * 0.2);
  const rw = Math.max(4, Math.floor(width * 0.6));
  const rh = Math.max(4, Math.floor(height * 0.6));

  const gray = new Float32Array(rw * rh);
  let sumY = 0;
  let sumY2 = 0;

  for (let row = 0; row < rh; row++) {
    const sy = y0 + row;
    for (let col = 0; col < rw; col++) {
      const sx = x0 + col;
      const idx = (sy * width + sx) * 4;
      const y = 0.2126 * rgba[idx] + 0.7152 * rgba[idx + 1] + 0.0722 * rgba[idx + 2];
      gray[row * rw + col] = y;
      sumY += y;
      sumY2 += y * y;
    }
  }

  const count = rw * rh;
  const meanY = sumY / count;
  const contrast = Math.sqrt(Math.max(0, sumY2 / count - meanY * meanY));

  let sumLap = 0;
  let sumLap2 = 0;
  let lapCount = 0;
  for (let row = 1; row < rh - 1; row++) {
    for (let col = 1; col < rw - 1; col++) {
      const i = row * rw + col;
      const lap = 4 * gray[i] - gray[i - 1] - gray[i + 1] - gray[i - rw] - gray[i + rw];
      sumLap += lap;
      sumLap2 += lap * lap;
      lapCount++;
    }
  }

  const meanLap = lapCount > 0 ? sumLap / lapCount : 0;
  const sharpness = lapCount > 0 ? Math.max(0, sumLap2 / lapCount - meanLap * meanLap) : 0;

  return {
    sharpness: round2(sharpness),
    meanLuminance: round2(meanY),
    contrast: round2(contrast),
  };
}

function sampleSingleBoxMetrics(
  rgba: Uint8Array | Uint8ClampedArray,
  width: number,
  height: number,
  roi: { x: number; y: number; width: number; height: number },
  gR: number,
  gG: number,
  gB: number,
) {
  const x0 = clamp(Math.floor(width * roi.x), 0, Math.max(0, width - 4));
  const y0 = clamp(Math.floor(height * roi.y), 0, Math.max(0, height - 4));
  const rw = clamp(Math.floor(width * roi.width), 4, width - x0);
  const rh = clamp(Math.floor(height * roi.height), 4, height - y0);

  const gray = new Float32Array(rw * rh);
  let sumAStar = 0;
  let sumRG = 0;
  let sumLum = 0;
  let validCount = 0;

  let fallbackAStar = 0;
  let fallbackRG = 0;
  let fallbackLum = 0;
  const totalPixels = rw * rh;

  for (let row = 0; row < rh; row++) {
    const sy = y0 + row;
    for (let col = 0; col < rw; col++) {
      const sx = x0 + col;
      const idx = (sy * width + sx) * 4;
      const r = clamp(rgba[idx] * gR, 0, 255);
      const g = clamp(rgba[idx + 1] * gG, 0, 255);
      const b = clamp(rgba[idx + 2] * gB, 0, 255);
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      gray[row * rw + col] = lum;

      const aStar = rgbToLabAStar(r, g, b);
      const rgNorm = (r - g) / (r + g + 1);

      fallbackAStar += aStar;
      fallbackRG += rgNorm;
      fallbackLum += lum;

      if (lum >= 28 && lum <= 248) {
        sumAStar += aStar;
        sumRG += rgNorm;
        sumLum += lum;
        validCount++;
      }
    }
  }

  const useValid = validCount >= Math.min(32, Math.floor(totalPixels * 0.2));
  const denom = useValid ? validCount : Math.max(1, totalPixels);
  const meanAStar = (useValid ? sumAStar : fallbackAStar) / denom;
  const meanRG = (useValid ? sumRG : fallbackRG) / denom;
  const meanLum = (useValid ? sumLum : fallbackLum) / denom;

  const aStarScore = clamp(((meanAStar - 2) / 26) * 100, 0, 100);
  const rgScore = clamp(((meanRG + 0.02) / 0.26) * 100, 0, 100);
  const erythemaIndex = round2(0.65 * aStarScore + 0.35 * rgScore);

  let sumLap = 0;
  let sumLap2 = 0;
  let lapCount = 0;
  let localVarSum = 0;

  for (let row = 1; row < rh - 1; row++) {
    for (let col = 1; col < rw - 1; col++) {
      const i = row * rw + col;
      const c = gray[i];
      const l = gray[i - 1];
      const r = gray[i + 1];
      const u = gray[i - rw];
      const d = gray[i + rw];
      const lap = 4 * c - l - r - u - d;
      sumLap += lap;
      sumLap2 += lap * lap;
      const localMean = (c + l + r + u + d) / 5;
      localVarSum += Math.abs(c - localMean);
      lapCount++;
    }
  }

  const meanLap = lapCount > 0 ? sumLap / lapCount : 0;
  const lapVar = lapCount > 0 ? Math.max(0, sumLap2 / lapCount - meanLap * meanLap) : 0;
  const meanAbsLocal = lapCount > 0 ? localVarSum / lapCount : 0;

  const lapComponent = clamp((Math.sqrt(lapVar) / 38) * 100, 0, 100);
  const reliefComponent = clamp((meanAbsLocal / 14) * 100, 0, 100);
  const textureIndex = round2(0.6 * lapComponent + 0.4 * reliefComponent);

  return {
    erythemaIndex,
    labAStar: round2(meanAStar),
    rgNormalized: round2(meanRG),
    textureIndex,
    laplacianVariance: round2(lapVar),
    luminanceMean: round2(meanLum),
    roiSampleCount: useValid ? validCount : totalPixels,
  };
}

const FACE_ZONE_ROIS: Record<SkinZoneKey, { x: number; y: number; width: number; height: number }> = {
  forehead: { x: 0.25, y: 0.12, width: 0.50, height: 0.22 },
  leftCheek: { x: 0.14, y: 0.38, width: 0.24, height: 0.28 },
  rightCheek: { x: 0.62, y: 0.38, width: 0.24, height: 0.28 },
  center: { x: 0.36, y: 0.34, width: 0.28, height: 0.32 },
  chin: { x: 0.30, y: 0.68, width: 0.40, height: 0.20 },
};

/**
 * Compute quantitative pixel-level erythema (CIELAB a* + normalized R-G)
 * and micro-texture / pore roughness metrics across both the central ROI
 * and 5 distinct facial regions (forehead, leftCheek, rightCheek, center, chin).
 */
export function computeSkinRoiMetrics(
  rgba: Uint8Array | Uint8ClampedArray,
  width: number,
  height: number,
  options: ComputeSkinRoiMetricsOptions = {},
): SkinPixelMetrics {
  const gR = options.colorCardGains?.red ?? 1;
  const gG = options.colorCardGains?.green ?? 1;
  const gB = options.colorCardGains?.blue ?? 1;
  const calibrated = Boolean(
    options.colorCalibrated ??
      (options.colorCardGains &&
        (Math.abs(gR - 1) > 0.005 || Math.abs(gG - 1) > 0.005 || Math.abs(gB - 1) > 0.005)),
  );

  const mainRoi = options.roi ?? { x: 0.18, y: 0.16, width: 0.64, height: 0.68 };
  const main = sampleSingleBoxMetrics(rgba, width, height, mainRoi, gR, gG, gB);

  const zones = {} as Record<SkinZoneKey, ZonePixelMetrics>;
  let peakZone: SkinZoneKey = "center";
  let peakErythemaIndex = -1;
  let peakTextureIndex = -1;

  (Object.keys(FACE_ZONE_ROIS) as SkinZoneKey[]).forEach((zoneKey) => {
    const zMetrics = sampleSingleBoxMetrics(rgba, width, height, FACE_ZONE_ROIS[zoneKey], gR, gG, gB);
    zones[zoneKey] = {
      erythemaIndex: zMetrics.erythemaIndex,
      labAStar: zMetrics.labAStar,
      textureIndex: zMetrics.textureIndex,
    };
    if (zMetrics.erythemaIndex > peakErythemaIndex) {
      peakErythemaIndex = zMetrics.erythemaIndex;
      peakZone = zoneKey;
    }
    if (zMetrics.textureIndex > peakTextureIndex) {
      peakTextureIndex = zMetrics.textureIndex;
    }
  });

  return {
    ...main,
    colorCalibrated: calibrated,
    zones,
    peakZone,
    peakErythemaIndex,
    peakTextureIndex,
  };
}

export async function decodeImageBufferToRgba(
  buffer: Buffer | Uint8Array,
  maxSide = 256,
): Promise<DecodedRgbaImage | null> {
  try {
    const mod = await import("sharp");
    const sharp = mod.default;
    const { data, info } = await sharp(Buffer.from(buffer))
      .rotate()
      .resize({ width: maxSide, height: maxSide, fit: "inside", withoutEnlargement: true })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    return {
      data: new Uint8Array(data.buffer, data.byteOffset, data.byteLength),
      width: info.width,
      height: info.height,
    };
  } catch {
    return null;
  }
}
