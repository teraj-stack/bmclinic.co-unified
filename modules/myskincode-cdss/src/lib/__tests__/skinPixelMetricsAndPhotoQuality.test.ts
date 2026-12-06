import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { assessPhotoQualityFromBuffer } from "../photoQuality";
import { computeSkinAnalysisDelta, extractSnapshotFromPersistedAnalysisJson } from "../skinAnalysisComparison";
import {
  computeSkinRoiMetrics,
  inspectImageHeaderFromBuffer,
  rgbToLabAStar,
} from "../skinPixelMetrics";

function makeSyntheticRgba(
  width: number,
  height: number,
  pixelFn: (x: number, y: number) => [number, number, number],
): Uint8Array {
  const out = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const [r, g, b] = pixelFn(x, y);
      const i = (y * width + x) * 4;
      out[i] = r;
      out[i + 1] = g;
      out[i + 2] = b;
      out[i + 3] = 255;
    }
  }
  return out;
}

describe("skinPixelMetrics", () => {
  it("computes higher erythemaIndex and labAStar for redder skin ROI", () => {
    const calm = makeSyntheticRgba(120, 120, () => [205, 175, 155]);
    const inflamed = makeSyntheticRgba(120, 120, () => [225, 145, 138]);

    const mCalm = computeSkinRoiMetrics(calm, 120, 120);
    const mInflamed = computeSkinRoiMetrics(inflamed, 120, 120);

    expect(rgbToLabAStar(225, 145, 138)).toBeGreaterThan(rgbToLabAStar(205, 175, 155));
    expect(mInflamed.labAStar).toBeGreaterThan(mCalm.labAStar);
    expect(mInflamed.rgNormalized).toBeGreaterThan(mCalm.rgNormalized);
    expect(mInflamed.erythemaIndex).toBeGreaterThan(mCalm.erythemaIndex + 15);
  });

  it("computes higher textureIndex and laplacianVariance for micro-textured skin vs smoothed skin", () => {
    const smooth = makeSyntheticRgba(120, 120, () => [195, 165, 145]);
    const textured = makeSyntheticRgba(120, 120, (x, y) => {
      const pore = (x % 3 === 0 && y % 3 === 0) ? -22 : ((x + y) % 2 === 0 ? 10 : -8);
      return [
        Math.max(0, Math.min(255, 195 + pore)),
        Math.max(0, Math.min(255, 165 + pore)),
        Math.max(0, Math.min(255, 145 + pore)),
      ];
    });

    const mSmooth = computeSkinRoiMetrics(smooth, 120, 120);
    const mTextured = computeSkinRoiMetrics(textured, 120, 120);

    expect(mTextured.laplacianVariance).toBeGreaterThan(mSmooth.laplacianVariance + 100);
    expect(mTextured.textureIndex).toBeGreaterThan(mSmooth.textureIndex + 25);
  });

  it("applies Color Card gains and marks colorCalibrated=true", () => {
    const raw = makeSyntheticRgba(80, 80, () => [220, 160, 145]);
    const uncal = computeSkinRoiMetrics(raw, 80, 80);
    const cal = computeSkinRoiMetrics(raw, 80, 80, {
      colorCardGains: { red: 0.85, green: 1.05, blue: 1.0 },
      colorCalibrated: true,
    });
    expect(uncal.colorCalibrated).toBe(false);
    expect(cal.colorCalibrated).toBe(true);
    expect(cal.erythemaIndex).toBeLessThan(uncal.erythemaIndex);
  });
});

  it("detects localized erythema flare on leftCheek even when center is calm", () => {
    const cheekFlare = makeSyntheticRgba(160, 160, (x, y) => {
      const inLeftCheek = x >= 20 && x <= 62 && y >= 58 && y <= 108;
      return inLeftCheek ? [235, 130, 128] : [202, 178, 162];
    });
    const m = computeSkinRoiMetrics(cheekFlare, 160, 160);
    expect(m.peakZone).toBe("leftCheek");
    expect(m.peakErythemaIndex).toBeGreaterThan(m.zones!.center.erythemaIndex + 25);
  });

describe("photoQuality server-side sharpness & dimension verification", () => {
  it("parses PNG dimensions and blocks images smaller than 240px", async () => {
    const smallRgba = makeSyntheticRgba(160, 160, (x, y) => [
      180 + ((x * 7 + y * 13) % 40),
      150 + ((x * 5 + y * 11) % 35),
      135 + ((x * 3 + y * 7) % 30),
    ]);
    const buf = await sharp(Buffer.from(smallRgba), {
      raw: { width: 160, height: 160, channels: 4 },
    })
      .png()
      .toBuffer();

    // Ensure buffer exceeds 4KB byte check so dimension check is exercised
    const padded = buf.byteLength < 4500 ? Buffer.concat([buf, Buffer.alloc(4500 - buf.byteLength)]) : buf;
    expect(inspectImageHeaderFromBuffer(padded)).toEqual({ format: "png", width: 160, height: 160 });

    const res = await assessPhotoQualityFromBuffer(padded);
    expect(res.status).toBe("blocked");
    expect(res.issues.some((i) => i.key === "image_resolution_too_low")).toBe(true);
  });

  it("blocks overly blurred or beauty-smoothed uploads via Laplacian sharpness", async () => {
    const blurredRgba = makeSyntheticRgba(520, 520, (x, y) => {
      // Very smooth low-frequency gradient simulating heavy blur/beauty filter
      const v = Math.round(140 + 20 * Math.sin(x / 60) + 15 * Math.cos(y / 60));
      return [v + 25, v, v - 15];
    });
    const pngBuf = await sharp(Buffer.from(blurredRgba), {
      raw: { width: 520, height: 520, channels: 4 },
    })
      .png()
      .toBuffer();

    const res = await assessPhotoQualityFromBuffer(pngBuf);
    expect(res.status).toBe("blocked");
    expect(res.metrics?.sharpness).toBeLessThan(18);
    expect(res.issues.some((i) => i.key === "image_too_blurry")).toBe(true);
  });

  it("accepts sharp, well-lit 520x520 PNG uploads with high Laplacian sharpness", async () => {
    const sharpRgba = makeSyntheticRgba(520, 520, (x, y) => {
      // Multi-scale realistic skin shading + crisp pore/texture edges that survive 240px sampling
      const macro = Math.round(18 * Math.sin(x / 35) + 14 * Math.cos(y / 35));
      const pore = (Math.floor(x / 5) + Math.floor(y / 5)) % 2 === 0 ? 18 : -18;
      return [
        Math.max(0, Math.min(255, 192 + macro + pore)),
        Math.max(0, Math.min(255, 160 + macro + pore)),
        Math.max(0, Math.min(255, 144 + macro + pore)),
      ];
    });
    const pngBuf = await sharp(Buffer.from(sharpRgba), {
      raw: { width: 520, height: 520, channels: 4 },
    })
      .png()
      .toBuffer();

    const res = await assessPhotoQualityFromBuffer(pngBuf);
    expect(res.status).toBe("ok");
    expect(res.metrics?.sharpness).toBeGreaterThanOrEqual(45);
    expect(res.metrics?.width).toBe(520);
    expect(res.metrics?.height).toBe(520);
  });
});

describe("skinAnalysisComparison quantitative pixel deltas", () => {
  it("captures erythema & texture improvement even when coarse severity stays 'medium'", () => {
    const before = {
      skinType: "vascular_reactive",
      confidence: 0.85,
      observedCharacteristics: [{ key: "redness", severity: "medium" as const, zone: "cheeks" }],
      pixelMetrics: {
        erythemaIndex: 62.0,
        labAStar: 18.2,
        rgNormalized: 0.14,
        textureIndex: 52.0,
        laplacianVariance: 240,
        luminanceMean: 165,
        colorCalibrated: true,
        roiSampleCount: 15000,
      },
    };
    const after = {
      skinType: "vascular_reactive",
      confidence: 0.86,
      observedCharacteristics: [{ key: "redness", severity: "medium" as const, zone: "cheeks" }],
      pixelMetrics: {
        erythemaIndex: 45.0,
        labAStar: 13.5,
        rgNormalized: 0.09,
        textureIndex: 38.0,
        laplacianVariance: 170,
        luminanceMean: 168,
        colorCalibrated: true,
        roiSampleCount: 15000,
      },
    };

    const delta = computeSkinAnalysisDelta({ before, after });
    expect(delta.characteristicChanges.severityShifted).toHaveLength(0);
    expect(delta.pixelMetricChanges).not.toBeNull();
    expect(delta.pixelMetricChanges?.erythemaDelta).toBe(-17);
    expect(delta.pixelMetricChanges?.erythemaPctChange).toBe(-27.42);
    expect(delta.pixelMetricChanges?.erythemaTrend).toBe("improved");
    expect(delta.pixelMetricChanges?.textureDelta).toBe(-14);
    expect(delta.pixelMetricChanges?.textureTrend).toBe("improved");
    expect(delta.pixelMetricChanges?.colorCalibrationMismatch).toBe(false);
    expect(delta.humanSummary).toMatch(/Rumień ROI.*poprawa o 27\.4%/);
    expect(delta.humanSummary).toMatch(/Tekstura ROI.*wygładzenie o 26\.9%/);
  });

  it("extracts pixelMetrics from persisted analysisJson", () => {
    const raw = JSON.stringify({
      analysis: {
        skinType: "combination",
        confidence: 0.82,
        observedCharacteristics: [],
        pixelMetrics: {
          erythemaIndex: 41.5,
          labAStar: 12.4,
          rgNormalized: 0.08,
          textureIndex: 33.2,
          laplacianVariance: 145.6,
          luminanceMean: 171,
          colorCalibrated: true,
          roiSampleCount: 12000,
        },
      },
    });
    const snap = extractSnapshotFromPersistedAnalysisJson(raw);
    expect(snap?.pixelMetrics?.erythemaIndex).toBe(41.5);
    expect(snap?.pixelMetrics?.colorCalibrated).toBe(true);
  });
});
