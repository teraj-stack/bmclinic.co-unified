'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { evaluateChfFluidRisk } from '@/lib/chfFluidRiskEngine';
import Wound3DViewport, { type Render3DMode } from '@/components/healing/Wound3DViewport';
import {
  CURVATURE_PRESETS,
  buildWoundModelFromCameraFrame,
  buildWoundModelFromDepthCloud,
  type AnatomicalCurvaturePreset,
  type Wound3DModelResult,
} from '@/lib/woundVolumetry3D';

type ScanMode = 'skin' | 'wound' | 'retention';
type RetentionZone = 'calf_left' | 'calf_right' | 'waist';
type RetentionSlot = 'morning' | 'evening';
type CheckState = 'ready' | 'warning' | 'blocked';
type WbPreset = 'auto' | 'daylight' | 'tungsten' | 'fluorescent' | 'card';

interface WbConfig {
  preset: WbPreset;
  gainR: number;
  gainG: number;
  gainB: number;
  tempShift: number;
  cardCalibratedAt: string | null;
}

const DEFAULT_WB: WbConfig = {
  preset: 'auto',
  gainR: 1,
  gainG: 1,
  gainB: 1,
  tempShift: 0,
  cardCalibratedAt: null,
};

interface LiveGate {
  overall: CheckState;
  score: number;
  lighting: { state: CheckState; luma: number; label: string };
  whiteBalance: { state: CheckState; cast: 'neutral' | 'warm' | 'cool' | 'mixed'; label: string };
  sharpness: { state: CheckState; value: number; label: string };
  distance: { state: CheckState; fillPct: number; label: string };
  tip: string;
}

interface SkinMetrics {
  sebum: number;
  hydration: number;
  barrier: number;
  erythema: number;
  melanin: number;
  texture: number;
  mscCode: string;
  phenotypeSummary: string;
}

interface WoundMetrics {
  colorRybIndex: number;
  necrosisPct: number;
  fibrinPct: number;
  granulationPct: number;
  perfusionIndex: number;
  smoothness: number;
  edgeContraction: number;
  moistureSpecular: number;
  opticalReliefMm: number;
  whi: number;
  cei: number;
}

interface RetentionReading {
  id: string;
  timestamp: string;
  zone: RetentionZone;
  slot: RetentionSlot;
  widthRatioPct: number;
  estimatedCircumferenceCm: number;
  estimatedSegmentVolumeCm3: number;
  calibratedWithCard: boolean;
  weightKg?: number;
}

interface QrPayload {
  ok: boolean;
  url: string;
  svg: string;
  isPublicHost?: boolean;
}

const RETENTION_STORAGE_KEY = 'bmclinic_retention_readings_v1';
const SAVED_SCANS_STORAGE_KEY = 'bmclinic_scanner_history_v1';

interface SavedScanRecord {
  id: string;
  timestamp: string;
  mode: ScanMode;
  framesAveraged: number;
  summary: string;
  volumeMm3?: number;
  maxDepthMm?: number;
  openAreaCm2?: number;
  mscCode?: string;
}

const ZONE_LABELS: Record<RetentionZone, string> = {
  calf_left: 'Łydka lewa (poniżej kolana)',
  calf_right: 'Łydka prawa (poniżej kolana)',
  waist: 'Talia (nad grzebieniem biodrowym)',
};

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function applyWhiteBalance(src: ImageData, wb: WbConfig): ImageData {
  const shift = wb.tempShift / 100; // -0.4 .. +0.4
  const mulR = wb.gainR * (1 + shift * 0.55);
  const mulG = wb.gainG;
  const mulB = wb.gainB * (1 - shift * 0.55);
  if (Math.abs(mulR - 1) < 0.005 && Math.abs(mulG - 1) < 0.005 && Math.abs(mulB - 1) < 0.005) {
    return src;
  }
  const out = new Uint8ClampedArray(src.data.length);
  const d = src.data;
  for (let i = 0; i < d.length; i += 4) {
    out[i] = clamp(Math.round(d[i] * mulR), 0, 255);
    out[i + 1] = clamp(Math.round(d[i + 1] * mulG), 0, 255);
    out[i + 2] = clamp(Math.round(d[i + 2] * mulB), 0, 255);
    out[i + 3] = d[i + 3];
  }
  return new ImageData(out, src.width, src.height);
}

function computeVonKriesGainsFromCenterCard(raw: ImageData): { gainR: number; gainG: number; gainB: number } {
  const { data, width, height } = raw;
  const x0 = Math.floor(width * 0.36);
  const x1 = Math.floor(width * 0.64);
  const y0 = Math.floor(height * 0.36);
  const y1 = Math.floor(height * 0.64);
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  let cnt = 0;
  for (let y = y0; y < y1; y += 2) {
    for (let x = x0; x < x1; x += 2) {
      const i = (y * width + x) * 4;
      sumR += data[i];
      sumG += data[i + 1];
      sumB += data[i + 2];
      cnt++;
    }
  }
  if (cnt === 0) return { gainR: 1, gainG: 1, gainB: 1 };
  const mR = Math.max(25, sumR / cnt);
  const mG = Math.max(25, sumG / cnt);
  const mB = Math.max(25, sumB / cnt);
  const gray = (mR + mG + mB) / 3;
  return {
    gainR: Number(clamp(gray / mR, 0.65, 1.55).toFixed(3)),
    gainG: Number(clamp(gray / mG, 0.65, 1.55).toFixed(3)),
    gainB: Number(clamp(gray / mB, 0.65, 1.55).toFixed(3)),
  };
}

function analyzeFrameForLiveGate(imgData: ImageData): LiveGate {
  const { data, width, height } = imgData;
  // Analyze center ROI (50% x 60%) for subject + border for background
  const x0 = Math.floor(width * 0.25);
  const x1 = Math.floor(width * 0.75);
  const y0 = Math.floor(height * 0.2);
  const y1 = Math.floor(height * 0.8);

  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  let sumLuma = 0;
  let clippedHigh = 0;
  let clippedLow = 0;
  let roiCount = 0;

  let edgeEnergy = 0;
  let edgeSamples = 0;
  let fgPixels = 0;

  // Estimate background luma from corners
  let bgLumaSum = 0;
  let bgCount = 0;
  for (let y = 2; y < height - 2; y += 6) {
    for (let x = 2; x < width - 2; x += 6) {
      const inRoi = x >= x0 && x <= x1 && y >= y0 && y <= y1;
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      if (!inRoi) {
        bgLumaSum += luma;
        bgCount++;
      }
    }
  }
  const bgLuma = bgCount > 0 ? bgLumaSum / bgCount : 80;

  for (let y = y0; y < y1 - 2; y += 2) {
    for (let x = x0; x < x1 - 2; x += 2) {
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      sumR += r;
      sumG += g;
      sumB += b;
      sumLuma += luma;
      if (luma > 242) clippedHigh++;
      if (luma < 22) clippedLow++;
      roiCount++;

      // Distinct from background (contrast / framing check)
      if (Math.abs(luma - bgLuma) > 16 || (r > 70 && r > b * 1.08)) {
        fgPixels++;
      }

      // Laplacian / gradient sharpness proxy
      const idxR = (y * width + (x + 2)) * 4;
      const idxD = ((y + 2) * width + x) * 4;
      const lumaR = 0.299 * data[idxR] + 0.587 * data[idxR + 1] + 0.114 * data[idxR + 2];
      const lumaD = 0.299 * data[idxD] + 0.587 * data[idxD + 1] + 0.114 * data[idxD + 2];
      edgeEnergy += Math.abs(luma - lumaR) + Math.abs(luma - lumaD);
      edgeSamples++;
    }
  }

  const meanLuma = roiCount > 0 ? sumLuma / roiCount : 0;
  const meanR = roiCount > 0 ? sumR / roiCount : 128;
  const meanG = roiCount > 0 ? sumG / roiCount : 128;
  const meanB = roiCount > 0 ? sumB / roiCount : 128;
  const highPct = roiCount > 0 ? (clippedHigh / roiCount) * 100 : 0;
  const lowPct = roiCount > 0 ? (clippedLow / roiCount) * 100 : 0;
  const sharpnessVal = edgeSamples > 0 ? Math.round((edgeEnergy / edgeSamples) * 3.2) : 0;
  const fillPct = roiCount > 0 ? Math.round((fgPixels / roiCount) * 100) : 0;

  // 1. Lighting check
  let lightState: CheckState = 'ready';
  let lightLabel = `OK (${Math.round(meanLuma)} lm)`;
  if (meanLuma < 58 || lowPct > 35) {
    lightState = 'blocked';
    lightLabel = 'Za ciemno — podejdź do okna';
  } else if (meanLuma > 218 || highPct > 22) {
    lightState = 'blocked';
    lightLabel = 'Prześwietlone — unikaj ostrej lampy';
  } else if (meanLuma < 78 || meanLuma > 200) {
    lightState = 'warning';
    lightLabel = meanLuma < 78 ? 'Lekko ciemno' : 'Lekko jasno';
  }

  // 2. White balance / color cast check
  const rbDiff = meanR - meanB;
  const rgDiff = meanR - meanG;
  let wbState: CheckState = 'ready';
  let cast: 'neutral' | 'warm' | 'cool' | 'mixed' = 'neutral';
  let wbLabel = 'Neutralny (OK)';
  if (rbDiff > 68 && rgDiff > 32) {
    cast = 'warm';
    wbState = 'blocked';
    wbLabel = 'Za ciepłe / żółte światło';
  } else if (meanB - meanR > 26) {
    cast = 'cool';
    wbState = 'blocked';
    wbLabel = 'Za zimne / niebieskie światło';
  } else if (rbDiff > 52) {
    cast = 'warm';
    wbState = 'warning';
    wbLabel = 'Lekko ciepły odcień';
  } else if (meanB - meanR > 14) {
    cast = 'cool';
    wbState = 'warning';
    wbLabel = 'Lekko chłodny odcień';
  }

  // 3. Sharpness check
  let sharpState: CheckState = 'ready';
  let sharpLabel = `Ostre (${sharpnessVal})`;
  if (sharpnessVal < 14) {
    sharpState = 'blocked';
    sharpLabel = 'Rozmazane — ustabilizuj telefon';
  } else if (sharpnessVal < 22) {
    sharpState = 'warning';
    sharpLabel = 'Średnia ostrość';
  }

  // 4. Distance / framing check
  let distState: CheckState = 'ready';
  let distLabel = `Dobry dystans (${fillPct}% kadru)`;
  if (fillPct < 24) {
    distState = 'blocked';
    distLabel = 'Za daleko — przysuń aparat';
  } else if (fillPct > 97 && sharpnessVal < 18) {
    distState = 'blocked';
    distLabel = 'Za blisko — odsuń o 10 cm';
  } else if (fillPct < 36) {
    distState = 'warning';
    distLabel = 'Podejdź lekko bliżej';
  }

  const states = [lightState, wbState, sharpState, distState];
  const overall: CheckState = states.includes('blocked')
    ? 'blocked'
    : states.includes('warning')
      ? 'warning'
      : 'ready';

  const score = Math.round(
    states.reduce((acc, s) => acc + (s === 'ready' ? 25 : s === 'warning' ? 16 : 5), 0),
  );

  let tip = 'Warunki idealne — możesz wykonać powtarzalny pomiar.';
  if (lightState === 'blocked') tip = lightLabel;
  else if (wbState === 'blocked') tip = `${wbLabel} — ustaw się przy świetle dziennym lub przyłóż białą kartę.`;
  else if (sharpState === 'blocked') tip = 'Trzymaj telefon nieruchomo 25–35 cm od skóry, aby złapać ostrość.';
  else if (distState === 'blocked') tip = distLabel;
  else if (overall === 'warning') tip = 'Warunki akceptowalne — drobna korekta światła poprawi dokładność.';

  return {
    overall,
    score,
    lighting: { state: lightState, luma: Math.round(meanLuma), label: lightLabel },
    whiteBalance: { state: wbState, cast, label: wbLabel },
    sharpness: { state: sharpState, value: sharpnessVal, label: sharpLabel },
    distance: { state: distState, fillPct, label: distLabel },
    tip,
  };
}

function analyzeSkinPixels(imgData: ImageData): SkinMetrics {
  const { data, width, height } = imgData;
  const x0 = Math.floor(width * 0.25);
  const x1 = Math.floor(width * 0.75);
  const y0 = Math.floor(height * 0.2);
  const y1 = Math.floor(height * 0.8);

  let count = 0;
  let specular = 0;
  let sumRedExcess = 0;
  let sumLuma = 0;
  let sumLumaSq = 0;
  let highFreq = 0;

  for (let y = y0; y < y1 - 1; y += 2) {
    for (let x = x0; x < x1 - 1; x += 2) {
      const i = (y * width + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      sumLuma += luma;
      sumLumaSq += luma * luma;
      if (luma > 215 && Math.max(r, g, b) - Math.min(r, g, b) < 28) specular++;
      // Erythema index (normalized R - G excess)
      const redExcess = Math.max(0, r - g * 0.88 - b * 0.12);
      sumRedExcess += redExcess;

      const ir = (y * width + (x + 1)) * 4;
      const lumaR = 0.299 * data[ir] + 0.587 * data[ir + 1] + 0.114 * data[ir + 2];
      highFreq += Math.abs(luma - lumaR);
      count++;
    }
  }

  const meanLuma = count > 0 ? sumLuma / count : 130;
  const variance = count > 0 ? Math.max(0, sumLumaSq / count - meanLuma * meanLuma) : 400;
  const stdDev = Math.sqrt(variance);
  const specPct = count > 0 ? (specular / count) * 100 : 5;
  const avgRed = count > 0 ? sumRedExcess / count : 25;
  const avgHF = count > 0 ? highFreq / count : 8;

  const sebum = clamp(Math.round(24 + specPct * 4.2), 12, 95);
  const erythema = clamp(Math.round((avgRed / 65) * 100), 10, 95);
  const melanin = clamp(Math.round(((220 - meanLuma) / 140) * 65 + (stdDev / 55) * 35), 10, 95);
  const texture = clamp(Math.round(100 - avgHF * 3.1), 18, 96);
  const barrier = clamp(Math.round(92 - erythema * 0.35 - Math.abs(sebum - 38) * 0.35), 25, 96);
  const hydration = clamp(Math.round(45 + barrier * 0.42 - avgHF * 1.1), 22, 94);

  let phenotype = 'BAL';
  let summary = 'Zrównoważony profil naskórkowy';
  if (erythema >= 62) {
    phenotype = 'VAS';
    summary = 'Profil naczyniowo-rumieniowy (wrażliwa bariera)';
  } else if (sebum >= 58) {
    phenotype = 'SEB';
    summary = 'Wzmożona aktywność łojowa / strefa połysku';
  } else if (hydration <= 48 || barrier <= 52) {
    phenotype = 'XER';
    summary = 'Obniżone uwodnienie i osłabiona bariera BHL';
  } else if (melanin >= 62) {
    phenotype = 'PIG';
    summary = 'Nierównomierny rozkład melaniny / fotouszkodzenie';
  }

  const severity = Math.max(erythema, melanin, 100 - barrier, 100 - hydration);
  const grade = severity >= 75 ? 'G3' : severity >= 58 ? 'G2' : severity >= 42 ? 'G1' : 'G0';

  return {
    sebum,
    hydration,
    barrier,
    erythema,
    melanin,
    texture,
    mscCode: `MSC-${phenotype}-${grade}`,
    phenotypeSummary: summary,
  };
}

function analyzeWoundPixels(imgData: ImageData): WoundMetrics {
  const { data, width, height } = imgData;
  const x0 = Math.floor(width * 0.28);
  const x1 = Math.floor(width * 0.72);
  const y0 = Math.floor(height * 0.25);
  const y1 = Math.floor(height * 0.75);

  let total = 0;
  let darkNecrosis = 0;
  let yellowFibrin = 0;
  let pinkGranulation = 0;
  let specularWet = 0;
  let blueCyanosis = 0;
  let edgeGrad = 0;
  let lumaSum = 0;

  for (let y = y0; y < y1 - 1; y += 2) {
    for (let x = x0; x < x1 - 1; x += 2) {
      const i = (y * width + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      lumaSum += luma;

      if (luma < 52) darkNecrosis++;
      else if (r > 135 && g > 115 && b < 110 && Math.abs(r - g) < 42) yellowFibrin++;
      else if (r > g * 1.15 && r > b * 1.12) pinkGranulation++;

      if (luma > 212 && Math.max(r, g, b) - Math.min(r, g, b) < 30) specularWet++;
      if (b > g * 1.04 && r < 140) blueCyanosis++;

      const ir = (y * width + (x + 1)) * 4;
      const lumaR = 0.299 * data[ir] + 0.587 * data[ir + 1] + 0.114 * data[ir + 2];
      edgeGrad += Math.abs(luma - lumaR);
      total++;
    }
  }

  const classified = Math.max(1, darkNecrosis + yellowFibrin + pinkGranulation);
  const necrosisPct = Math.round((darkNecrosis / classified) * 100);
  const fibrinPct = Math.round((yellowFibrin / classified) * 100);
  const granulationPct = Math.max(0, 100 - necrosisPct - fibrinPct);

  const colorRybIndex = clamp(Math.round(granulationPct * 0.92 + fibrinPct * 0.45), 5, 98);
  const perfusionIndex = clamp(Math.round(52 + (pinkGranulation / Math.max(1, total)) * 40 - (blueCyanosis / Math.max(1, total)) * 85), 10, 96);
  const avgGrad = total > 0 ? edgeGrad / total : 10;
  const smoothness = clamp(Math.round(95 - avgGrad * 2.8), 12, 96);
  const moistureSpecular = clamp(Math.round(28 + (specularWet / Math.max(1, total)) * 220), 10, 95);
  const edgeContraction = clamp(Math.round(35 + smoothness * 0.45 - necrosisPct * 0.25), 12, 92);
  const meanLuma = total > 0 ? lumaSum / total : 120;
  const opticalReliefMm = Number((((125 - meanLuma) / 35) * 2.2).toFixed(1));

  const whi = clamp(
    Math.round(colorRybIndex * 0.35 + smoothness * 0.2 + edgeContraction * 0.25 + (100 - Math.abs(moistureSpecular - 48)) * 0.2),
    5,
    99,
  );
  const cei = clamp(Math.round(perfusionIndex * 0.55 + smoothness * 0.25 + (100 - necrosisPct) * 0.2), 5, 99);

  return {
    colorRybIndex,
    necrosisPct,
    fibrinPct,
    granulationPct,
    perfusionIndex,
    smoothness,
    edgeContraction,
    moistureSpecular,
    opticalReliefMm,
    whi,
    cei,
  };
}

function analyzeRetentionSilhouette(
  imgData: ImageData,
  zone: RetentionZone,
  calibratedWithCard: boolean,
): { widthRatioPct: number; estimatedCircumferenceCm: number; estimatedSegmentVolumeCm3: number } {
  const { data, width, height } = imgData;
  // Measure horizontal silhouette spans across middle band (y = 35%..65%)
  const yStart = Math.floor(height * 0.35);
  const yEnd = Math.floor(height * 0.65);

  // Corner background reference color
  const bgR = (data[0] + data[(width - 1) * 4]) / 2;
  const bgG = (data[1] + data[(width - 1) * 4 + 1]) / 2;
  const bgB = (data[2] + data[(width - 1) * 4 + 2]) / 2;

  let spanSum = 0;
  let rows = 0;
  for (let y = yStart; y < yEnd; y += 3) {
    let left = width;
    let right = 0;
    for (let x = 4; x < width - 4; x += 2) {
      const idx = (y * width + x) * 4;
      const dr = Math.abs(data[idx] - bgR);
      const dg = Math.abs(data[idx + 1] - bgG);
      const db = Math.abs(data[idx + 2] - bgB);
      if (dr + dg + db > 52) {
        if (x < left) left = x;
        if (x > right) right = x;
      }
    }
    if (right > left + width * 0.12) {
      spanSum += (right - left) / width;
      rows++;
    }
  }

  const widthRatio = rows > 0 ? clamp(spanSum / rows, 0.18, 0.88) : 0.42;
  const widthRatioPct = Math.round(widthRatio * 100);

  // Calibrated cylindrical segment estimate:
  // Standard framing width ~26 cm for calf (at 45 cm) or ~58 cm for waist (at 95 cm)
  const frameRealWidthCm = zone === 'waist' ? 58 : 26;
  const diameterCm = widthRatio * frameRealWidthCm * (calibratedWithCard ? 1.0 : 1.02);
  const circumferenceCm = Number((Math.PI * diameterCm).toFixed(1));
  const segmentHeightCm = zone === 'waist' ? 18 : 22;
  const radiusCm = diameterCm / 2;
  const volumeCm3 = Math.round(Math.PI * radiusCm * radiusCm * segmentHeightCm);

  return {
    widthRatioPct,
    estimatedCircumferenceCm: circumferenceCm,
    estimatedSegmentVolumeCm3: volumeCm3,
  };
}

function RadarSvg({
  values,
  compact = false,
}: {
  values: { label: string; value: number }[];
  compact?: boolean;
}) {
  const cx = 120;
  const cy = 112;
  const r = 70;
  const n = values.length;
  const pts = values.map((item, idx) => {
    const angle = (Math.PI * 2 * idx) / n - Math.PI / 2;
    const dist = (clamp(item.value, 5, 100) / 100) * r;
    return {
      x: cx + Math.cos(angle) * dist,
      y: cy + Math.sin(angle) * dist,
      lx: cx + Math.cos(angle) * (r + 22),
      ly: cy + Math.sin(angle) * (r + 22),
      label: item.label,
      value: item.value,
    };
  });
  const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <svg
      viewBox="0 0 240 224"
      className={compact ? 'w-full max-w-[200px] sm:max-w-[235px] mx-auto' : 'w-full max-w-[230px] sm:max-w-[255px] mx-auto'}
    >
      {[0.33, 0.66, 1].map((scale) => (
        <circle
          key={scale}
          cx={cx}
          cy={cy}
          r={r * scale}
          fill="none"
          stroke="rgba(148,163,184,0.25)"
          strokeDasharray={scale < 1 ? '3 3' : undefined}
        />
      ))}
      {pts.map((p, i) => (
        <line key={i} x1={cx} y1={cy} x2={cx + Math.cos((Math.PI * 2 * i) / n - Math.PI / 2) * r} y2={cy + Math.sin((Math.PI * 2 * i) / n - Math.PI / 2) * r} stroke="rgba(148,163,184,0.2)" />
      ))}
      <polygon points={poly} fill="rgba(56,189,248,0.26)" stroke="#38bdf8" strokeWidth="2" />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="3.5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
          <text
            x={p.lx}
            y={p.ly}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-slate-200 text-[9px] font-medium"
          >
            {p.label} ({p.value})
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function ClinicalQuickScanner({
  embedded = false,
  initialMode = 'skin',
}: {
  embedded?: boolean;
  initialMode?: ScanMode;
} = {}) {
  const router = useRouter();
  const [mode, setMode] = useState<ScanMode>(initialMode);
  const [liveRetention, setLiveRetention] = useState<{
    widthRatioPct: number;
    estimatedCircumferenceCm: number;
    estimatedSegmentVolumeCm3: number;
  } | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || embedded) return;
    const raw = (new URLSearchParams(window.location.search).get('mode') || '').toLowerCase();
    if (raw === 'wound' || raw === 'rany') setMode('wound');
    else if (raw === 'retention' || raw === 'obrzek' || raw === 'obrzeki') setMode('retention');
    else if (raw === 'skin' || raw === 'skora') setMode('skin');
  }, [embedded]);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [showColorCardGuide, setShowColorCardGuide] = useState(true);
  const [allowManualOverride, setAllowManualOverride] = useState(false);

  const [liveGate, setLiveGate] = useState<LiveGate | null>(null);
  const [capturedUrl, setCapturedUrl] = useState<string | null>(null);
  const [skinResult, setSkinResult] = useState<SkinMetrics | null>(null);
  const [woundResult, setWoundResult] = useState<WoundMetrics | null>(null);

  // Wystandaryzowane nagrywanie (3 s · uśrednianie 6 klatek) i trwały zapis pomiarów
  const [recordingPhase, setRecordingPhase] = useState<'idle' | 'recording' | 'saved'>('idle');
  const [recordingStep, setRecordingStep] = useState(0);
  const [savedScans, setSavedScans] = useState<SavedScanRecord[]>([]);
  const [lastSavedNotice, setLastSavedNotice] = useState<string | null>(null);
  const recordTimerRef = useRef<number | null>(null);
  const recordFramesRef = useRef<Uint8ClampedArray[]>([]);

  // Realny balans bieli obrazu (Von Kries + presety + suwak temperatury)
  const [wbConfig, setWbConfig] = useState<WbConfig>(DEFAULT_WB);
  const [wbPanelOpen, setWbPanelOpen] = useState(false);

  // Widok 3D LiDAR (chmura punktów + siatka trójkątna + punkt ZERO) bezpośrednio w trybie Rany
  const [wound3DModel, setWound3DModel] = useState<Wound3DModelResult | null>(null);
  const [wound3DRenderMode, setWound3DRenderMode] = useState<Render3DMode>('both');
  const [woundShowZero, setWoundShowZero] = useState(true);
  const [woundCurvature, setWoundCurvature] = useState<AnatomicalCurvaturePreset>('calf');
  const [depthLoading, setDepthLoading] = useState(false);
  const [depthError, setDepthError] = useState<string | null>(null);
  const live3DTickRef = useRef(0);

  const [retentionZone, setRetentionZone] = useState<RetentionZone>('calf_right');
  const [retentionSlot, setRetentionSlot] = useState<RetentionSlot>(() =>
    new Date().getHours() < 14 ? 'morning' : 'evening',
  );
  const [retentionReadings, setRetentionReadings] = useState<RetentionReading[]>([]);
  const [retentionWeightKg, setRetentionWeightKg] = useState<string>('');

  const [qrOpen, setQrOpen] = useState(false);
  const [qrData, setQrData] = useState<QrPayload | null>(null);
  const [qrLoading, setQrLoading] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Load saved retention & standardized scan history
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(RETENTION_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as RetentionReading[];
        if (Array.isArray(parsed)) setRetentionReadings(parsed);
      }
      const rawScans = window.localStorage.getItem(SAVED_SCANS_STORAGE_KEY);
      if (rawScans) {
        const parsedScans = JSON.parse(rawScans) as SavedScanRecord[];
        if (Array.isArray(parsedScans)) setSavedScans(parsedScans);
      }
    } catch {}
  }, []);

  const persistScanRecord = useCallback((record: SavedScanRecord) => {
    setSavedScans((prev) => {
      const next = [record, ...prev].slice(0, 30);
      try {
        window.localStorage.setItem(SAVED_SCANS_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
    const hhmm = new Date(record.timestamp).toLocaleTimeString('pl-PL', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setRecordingPhase('saved');
    setLastSavedNotice(`Zapisano (${hhmm}) · ${record.summary}`);
  }, []);

  const cancelStandardRecording = useCallback(() => {
    if (recordTimerRef.current !== null) {
      window.clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
    recordFramesRef.current = [];
    setRecordingStep(0);
    setRecordingPhase('idle');
  }, []);

  const stopCamera = useCallback(() => {
    cancelStandardRecording();
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }, [cancelStandardRecording]);

  const startCamera = useCallback(async (facing: 'environment' | 'user') => {
    setCameraError(null);
    stopCamera();
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setCameraError('Przeglądarka nie udostępnia kamery na żywo — możesz wgrać zdjęcie z telefonu poniżej.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: facing },
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
      setCameraActive(true);
    } catch {
      setCameraError('Brak zgody na kamerę lub brak kamery w tym urządzeniu — użyj przycisku „Wybierz zdjęcie” lub zeskanuj kod QR telefonem.');
    }
  }, [stopCamera]);

  // Open camera automatically only on standalone page; in embedded mode user clicks "Włącz kamerę"
  useEffect(() => {
    if (!embedded) {
      void startCamera(facingMode);
    }
    return () => stopCamera();
  }, [embedded, facingMode, startCamera, stopCamera]);

  // Real-time 4 Hz pixel quality gate + Von Kries WB + live telemetry + live 3D wound mesh/pointcloud
  useEffect(() => {
    if (!cameraActive || capturedUrl) return;
    const timer = window.setInterval(() => {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (!video || !canvas || video.videoWidth < 64) return;
      const w = 240;
      const h = Math.max(160, Math.round((video.videoHeight / video.videoWidth) * w));
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(video, 0, 0, w, h);
      const rawImg = ctx.getImageData(0, 0, w, h);
      const imgData = applyWhiteBalance(rawImg, wbConfig);
      setLiveGate(analyzeFrameForLiveGate(imgData));
      if (mode === 'skin') {
        setSkinResult(analyzeSkinPixels(imgData));
      } else if (mode === 'wound') {
        setWoundResult(analyzeWoundPixels(imgData));
        live3DTickRef.current += 1;
        if (live3DTickRef.current % 3 === 1) {
          setWound3DModel(
            buildWoundModelFromCameraFrame(
              imgData.data,
              w,
              h,
              woundCurvature,
              70,
              1,
              0.2,
              'camera_single_frame',
            ),
          );
        }
      } else {
        setLiveRetention(analyzeRetentionSilhouette(imgData, retentionZone, showColorCardGuide));
      }
    }, 260);
    return () => window.clearInterval(timer);
  }, [cameraActive, capturedUrl, mode, retentionZone, showColorCardGuide, wbConfig, woundCurvature]);

  const handleCalibrateWhiteCard = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.videoWidth < 64) return;
    const w = 240;
    const h = Math.max(160, Math.round((video.videoHeight / video.videoWidth) * w));
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, w, h);
    const raw = ctx.getImageData(0, 0, w, h);
    const gains = computeVonKriesGainsFromCenterCard(raw);
    setWbConfig({
      preset: 'card',
      ...gains,
      tempShift: 0,
      cardCalibratedAt: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    });
  }, []);

  const applyWbPreset = useCallback((preset: Exclude<WbPreset, 'card'>) => {
    if (preset === 'tungsten') {
      setWbConfig({ preset, gainR: 0.84, gainG: 0.98, gainB: 1.24, tempShift: 0, cardCalibratedAt: null });
    } else if (preset === 'fluorescent') {
      setWbConfig({ preset, gainR: 1.16, gainG: 1.0, gainB: 0.85, tempShift: 0, cardCalibratedAt: null });
    } else if (preset === 'daylight') {
      setWbConfig({ preset, gainR: 1.02, gainG: 1.0, gainB: 0.98, tempShift: 0, cardCalibratedAt: null });
    } else {
      setWbConfig(DEFAULT_WB);
    }
  }, []);

  const handleLoadDepthSenderCloud = useCallback(async () => {
    setDepthLoading(true);
    setDepthError(null);
    try {
      const stRes = await fetch('/api/depth-sender/status', { cache: 'no-store' });
      const st = await stRes.json();
      const sessionId = st?.latestFrameMeta?.sessionId || st?.savedSessions?.[0]?.id;
      if (!sessionId) {
        setDepthError('Brak klatki z iOS DepthSender na porcie TCP 9876 — uruchom strumień lub użyj podglądu 3D z kamery.');
        return;
      }
      const pcRes = await fetch(
        `/api/depth-sender/frame?session=${encodeURIComponent(sessionId)}&frame=0&kind=pointcloud&step=4`,
        { cache: 'no-store' },
      );
      if (!pcRes.ok) {
        setDepthError('Nie udało się pobrać chmury punktów DepthSender.');
        return;
      }
      const pc = await pcRes.json();
      const model = buildWoundModelFromDepthCloud(pc.points || [], woundCurvature, 8);
      if (!model) {
        setDepthError('Za mało punktów głębi w odebranej klatce DepthSender.');
        return;
      }
      setWound3DModel(model);
      setWoundResult({
        colorRybIndex: model.params6.colorRybIndex,
        necrosisPct: model.params6.necrosisPct,
        fibrinPct: model.params6.fibrinPct,
        granulationPct: model.params6.granulationPct,
        perfusionIndex: model.params6.perfusionIndex,
        smoothness: model.params6.smoothness,
        edgeContraction: model.params6.edgeContraction,
        moistureSpecular: model.params6.moistureSpecular,
        opticalReliefMm: model.params6.opticalReliefMm,
        whi: model.params6.whi,
        cei: model.params6.cei,
      });
    } catch {
      setDepthError('Błąd połączenia z lokalnym mostkiem /api/depth-sender.');
    } finally {
      setDepthLoading(false);
    }
  }, [woundCurvature]);

  const runAnalysisOnImageData = useCallback(
    (imgData: ImageData, previewDataUrl: string, framesAveraged = 1) => {
      setCapturedUrl(previewDataUrl);
      const nowIso = new Date().toISOString();
      if (mode === 'skin') {
        const skin = analyzeSkinPixels(imgData);
        setSkinResult(skin);
        persistScanRecord({
          id: `scan_${Date.now()}`,
          timestamp: nowIso,
          mode: 'skin',
          framesAveraged,
          mscCode: skin.mscCode,
          summary: `${skin.mscCode} · Sebum ${skin.sebum}% · Nawilż. ${skin.hydration}% · Rumień ${skin.erythema}`,
        });
      } else if (mode === 'wound') {
        const wound = analyzeWoundPixels(imgData);
        const model3d = buildWoundModelFromCameraFrame(
          imgData.data,
          imgData.width,
          imgData.height,
          woundCurvature,
          70,
          framesAveraged,
          framesAveraged > 1 ? 0.45 : 0.2,
          framesAveraged > 1 ? 'iphone_safari_imu_ellipsoidal' : 'camera_single_frame',
        );
        setWoundResult(wound);
        setWound3DModel(model3d);
        persistScanRecord({
          id: `scan_${Date.now()}`,
          timestamp: nowIso,
          mode: 'wound',
          framesAveraged,
          volumeMm3: model3d.volumeMm3,
          maxDepthMm: model3d.maxDepthMm,
          openAreaCm2: model3d.openAreaCm2,
          summary: `Obj. ${model3d.volumeMm3} mm³ (${model3d.volumeMl} ml) · Głęb. ${model3d.maxDepthMm} mm · Pole ${model3d.openAreaCm2} cm²`,
        });
      } else {
        const res = analyzeRetentionSilhouette(imgData, retentionZone, showColorCardGuide);
        const parsedWeight = Number.parseFloat(retentionWeightKg.replace(',', '.'));
        const entry: RetentionReading = {
          id: `ret_${Date.now()}`,
          timestamp: nowIso,
          zone: retentionZone,
          slot: retentionSlot,
          ...res,
          calibratedWithCard: showColorCardGuide,
          weightKg: Number.isFinite(parsedWeight) && parsedWeight > 20 && parsedWeight < 300 ? parsedWeight : undefined,
        };
        setRetentionReadings((prev) => {
          const next = [entry, ...prev].slice(0, 40);
          try {
            window.localStorage.setItem(RETENTION_STORAGE_KEY, JSON.stringify(next));
          } catch {}
          return next;
        });
        persistScanRecord({
          id: `scan_${Date.now()}`,
          timestamp: nowIso,
          mode: 'retention',
          framesAveraged,
          summary: `${ZONE_LABELS[retentionZone].split(' ')[0]} · ~${res.estimatedCircumferenceCm} cm · ${res.estimatedSegmentVolumeCm3} cm³`,
        });
      }
    },
    [mode, retentionZone, retentionSlot, showColorCardGuide, retentionWeightKg, woundCurvature, persistScanRecord],
  );

  /**
   * Wystandaryzowane nagrywanie 3-sekundowe:
   * zbiera 6 stabilnych klatek (co 450 ms), uśrednia piksele RGB (redukcja szumu i odblasków),
   * liczy finalny model 3D / parametry skóry i trwale zapisuje wynik w historii.
   */
  const startStandardRecording = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.videoWidth < 64) return;
    if (recordTimerRef.current !== null) return;

    const w = 420;
    const h = Math.max(280, Math.round((video.videoHeight / video.videoWidth) * w));
    const TARGET_FRAMES = 6;

    recordFramesRef.current = [];
    setLastSavedNotice(null);
    setRecordingPhase('recording');
    setRecordingStep(0);

    const grabFrame = () => {
      const v = videoRef.current;
      const c = canvasRef.current;
      if (!v || !c || v.videoWidth < 64) {
        cancelStandardRecording();
        return;
      }
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      if (!ctx) {
        cancelStandardRecording();
        return;
      }
      ctx.drawImage(v, 0, 0, w, h);
      const balanced = applyWhiteBalance(ctx.getImageData(0, 0, w, h), wbConfig);
      recordFramesRef.current.push(new Uint8ClampedArray(balanced.data));
      const count = recordFramesRef.current.length;
      setRecordingStep(count);

      if (count >= TARGET_FRAMES) {
        if (recordTimerRef.current !== null) {
          window.clearInterval(recordTimerRef.current);
          recordTimerRef.current = null;
        }
        const frames = recordFramesRef.current;
        const len = frames[0].length;
        const merged = new Uint8ClampedArray(len);
        for (let i = 0; i < len; i++) {
          let sum = 0;
          for (let f = 0; f < frames.length; f++) sum += frames[f][i];
          merged[i] = Math.round(sum / frames.length);
        }
        const averagedImg = new ImageData(merged, w, h);
        ctx.putImageData(averagedImg, 0, 0);
        const previewUrl = c.toDataURL('image/jpeg', 0.88);
        setLiveGate(analyzeFrameForLiveGate(averagedImg));
        recordFramesRef.current = [];
        runAnalysisOnImageData(averagedImg, previewUrl, TARGET_FRAMES);
      }
    };

    grabFrame();
    recordTimerRef.current = window.setInterval(grabFrame, 450);
  }, [wbConfig, cancelStandardRecording, runAnalysisOnImageData]);

  const handleCapturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.videoWidth < 64) return;
    const w = 480;
    const h = Math.max(320, Math.round((video.videoHeight / video.videoWidth) * w));
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, w, h);
    const balanced = applyWhiteBalance(ctx.getImageData(0, 0, w, h), wbConfig);
    ctx.putImageData(balanced, 0, 0);
    const previewUrl = canvas.toDataURL('image/jpeg', 0.88);
    setLiveGate(analyzeFrameForLiveGate(balanced));
    runAnalysisOnImageData(balanced, previewUrl, 1);
  };

  const handleUploadPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const src = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const w = 480;
        const h = Math.max(320, Math.round((img.height / img.width) * w));
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, w, h);
        const balanced = applyWhiteBalance(ctx.getImageData(0, 0, w, h), wbConfig);
        ctx.putImageData(balanced, 0, 0);
        const balancedUrl = canvas.toDataURL('image/jpeg', 0.88);
        setLiveGate(analyzeFrameForLiveGate(balanced));
        runAnalysisOnImageData(balanced, balancedUrl);
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  };

  const openQrModal = async () => {
    setQrOpen(true);
    if (qrData) return;
    setQrLoading(true);
    try {
      const res = await fetch('/api/mobile-qr?path=/skaner');
      const json = (await res.json()) as QrPayload;
      if (json.ok) setQrData(json);
    } finally {
      setQrLoading(false);
    }
  };

  // Compute morning vs evening volume delta for active retention zone
  const retentionDelta = useMemo(() => {
    const forZone = retentionReadings.filter((r) => r.zone === retentionZone);
    const latestMorning = forZone.find((r) => r.slot === 'morning');
    const latestEvening = forZone.find((r) => r.slot === 'evening');
    if (!latestMorning || !latestEvening) return { latestMorning, latestEvening, deltaPct: null, deltaCm3: null };
    const deltaCm3 = latestEvening.estimatedSegmentVolumeCm3 - latestMorning.estimatedSegmentVolumeCm3;
    const deltaPct = Number(((deltaCm3 / Math.max(1, latestMorning.estimatedSegmentVolumeCm3)) * 100).toFixed(1));
    return { latestMorning, latestEvening, deltaPct, deltaCm3 };
  }, [retentionReadings, retentionZone]);

  const chfAssessment = useMemo(
    () =>
      evaluateChfFluidRisk(
        retentionReadings.map((r) => ({
          id: r.id,
          timestamp: r.timestamp,
          zone: r.zone,
          slot: r.slot,
          volumeMl: r.estimatedSegmentVolumeCm3,
          circumferenceCm: r.estimatedCircumferenceCm,
          weightKg: r.weightKg,
        })),
      ),
    [retentionReadings],
  );

  const shutterUnlocked = !liveGate || liveGate.overall !== 'blocked' || allowManualOverride;

  const hudPillTone = (state: CheckState) =>
    state === 'ready'
      ? 'border-emerald-400/60 bg-emerald-950/60 text-emerald-100'
      : state === 'warning'
        ? 'border-amber-300/65 bg-amber-950/65 text-amber-100'
        : 'border-rose-400/70 bg-rose-950/70 text-rose-100';

  const wbActiveLabel =
    wbConfig.preset === 'card'
      ? `Karta (${wbConfig.cardCalibratedAt ?? 'OK'})`
      : wbConfig.preset === 'tungsten'
        ? 'Żarówka 3200K'
        : wbConfig.preset === 'fluorescent'
          ? 'LED 6500K'
          : wbConfig.preset === 'daylight'
            ? 'Dzień 5500K'
            : wbConfig.tempShift !== 0
              ? `Temp ${wbConfig.tempShift > 0 ? `+${wbConfig.tempShift}` : wbConfig.tempShift}`
              : 'Auto';

  const handleGoBack = useCallback(() => {
    stopCamera();
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/prowadzenie-gojenia');
    }
  }, [router, stopCamera]);

  return (
    <div
      className={
        embedded
          ? 'rounded-[28px] border border-[#334e68]/80 text-slate-100 p-3 sm:p-5 shadow-[0_24px_60px_-16px_rgba(5,11,20,0.65)]'
          : 'min-h-[100dvh] text-slate-100 pb-8'
      }
      style={{
        background: 'linear-gradient(180deg, #102a43 0%, #09192d 46%, #050b14 100%)',
      }}
    >
      <canvas ref={canvasRef} className="hidden" />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleUploadPhoto}
        className="hidden"
      />

      {/* Ultrakompaktowy pasek pełnoekranowy (1 linia 38px — zostawia cały ekran iPhone 16 Pro dla Kamery + Wykresu/3D) */}
      <div
        className={
          embedded
            ? 'mb-2.5 flex flex-wrap items-center justify-between gap-1.5 border-b border-[#334e68]/55 pb-2.5'
            : 'mx-auto flex max-w-5xl items-center justify-between gap-1.5 px-2 pt-[max(6px,env(safe-area-inset-top))] pb-1.5'
        }
      >
        <div className="flex items-center gap-1.5 min-w-0">
          {!embedded && (
            <button
              type="button"
              onClick={handleGoBack}
              className="shrink-0 rounded-full border border-[#486581]/80 bg-[#0b1f36]/90 px-2.5 py-1 text-[11px] font-bold text-slate-100 hover:bg-[#1e3a5f] cursor-pointer"
              title="Wróć (albo przesuń 2 palcami poziomo)"
            >
              ← Wróć
            </button>
          )}
          <div className="inline-flex items-center rounded-full border border-white/12 bg-[#071527]/90 p-0.5 text-[11px]">
            {[
              { id: 'skin' as const, label: 'Skóra' },
              { id: 'wound' as const, label: 'Rany 3D' },
              { id: 'retention' as const, label: 'Retencja' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setMode(tab.id);
                  setCapturedUrl(null);
                }}
                className={`rounded-full px-2.5 py-1 font-bold transition cursor-pointer ${
                  mode === tab.id
                    ? 'bg-sky-400 text-slate-950 shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {!cameraActive && (
            <button
              type="button"
              onClick={() => void startCamera(facingMode)}
              className="rounded-full bg-sky-400 px-2.5 py-1 text-[10.5px] font-extrabold text-slate-950 hover:bg-sky-300 cursor-pointer"
            >
              Kamera
            </button>
          )}
          <button
            type="button"
            onClick={() => void openQrModal()}
            className="rounded-full border border-sky-400/45 bg-[#102a43] px-2.5 py-1 text-[10.5px] font-semibold text-sky-200 hover:bg-[#1b3a5c] cursor-pointer"
          >
            QR
          </button>
          <a
            href="/myskincode-ai/index.html"
            className="hidden sm:inline-flex rounded-full border border-[#486581]/70 bg-[#102a43]/85 px-2.5 py-1 text-[10.5px] font-medium text-slate-200 hover:bg-[#1b3a5c]"
          >
            MySkinCode AI ↗
          </a>
        </div>
      </div>

      <div className={embedded ? 'space-y-3' : 'mx-auto max-w-6xl px-2 sm:px-4 space-y-2.5'}>
        {/* Główny układ: na iPhone 1-ekranowy stos; na iPad / tablecie (md+) i desktopie wygodny podział 2-kolumnowy */}
        <div className="grid gap-2.5 md:gap-4 md:grid-cols-[1.08fr_0.92fr]">
          {/* LEWA (na mobile: 1-ekranowy stos Kamera + Wykres/3D): */}
          <section className="rounded-2xl sm:rounded-3xl border border-[#334e68]/60 bg-[#081629]/90 p-2 sm:p-4 space-y-2">
            {mode === 'retention' && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-cyan-400/25 bg-cyan-500/10 p-3 text-xs">
                <div className="flex flex-wrap gap-1.5">
                  {(['calf_right', 'calf_left', 'waist'] as RetentionZone[]).map((z) => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => setRetentionZone(z)}
                      className={`rounded-lg px-2.5 py-1 font-semibold ${
                        retentionZone === z ? 'bg-cyan-400 text-slate-950' : 'bg-white/10 text-slate-200'
                      }`}
                    >
                      {z === 'calf_right' ? 'Łydka P' : z === 'calf_left' ? 'Łydka L' : 'Talia'}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['morning', 'evening'] as RetentionSlot[]).map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setRetentionSlot(slot)}
                      className={`rounded-lg px-2.5 py-1 font-semibold ${
                        retentionSlot === slot ? 'bg-amber-300 text-slate-950' : 'bg-white/10 text-slate-200'
                      }`}
                    >
                      {slot === 'morning' ? '☀️ Rano (po przebudzeniu)' : '🌙 Wieczór (przed snem)'}
                    </button>
                  ))}
                  <input
                    type="number"
                    step="0.1"
                    min="25"
                    max="250"
                    value={retentionWeightKg}
                    onChange={(e) => setRetentionWeightKg(e.target.value)}
                    placeholder="Waga kg (opc.)"
                    aria-label="Masa ciała w kilogramach (opcjonalnie)"
                    className="w-28 rounded-lg border border-white/20 bg-slate-950/70 px-2 py-1 text-xs text-white placeholder:text-slate-400"
                  />
                </div>
              </div>
            )}

            {/* Okno kamery — wysokość dopasowana do 1 ekranu iPhone 16 Pro (36dvh), aby wykres/3D stał bezpośrednio pod nim */}
            <div
              className={`relative overflow-hidden rounded-xl sm:rounded-2xl border border-[#334e68]/70 bg-[#040911] ${
                mode === 'skin' || mode === 'wound'
                  ? 'h-[35dvh] min-h-[190px] max-h-[250px] sm:h-auto sm:max-h-none sm:aspect-[4/3]'
                  : 'aspect-[16/11] sm:aspect-[4/3]'
              }`}
            >
              {!cameraActive && !capturedUrl && !cameraError && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#061224]/94 p-4 text-center space-y-2.5">
                  <p className="text-xs sm:text-sm font-semibold text-slate-100 max-w-sm">
                    Kamera gotowa — odczyt MSC-MATRIX, 6 parametrów rany, 3D LiDAR (chmura + siatka) i balansu bieli na żywo.
                  </p>
                  <button
                    type="button"
                    onClick={() => void startCamera(facingMode)}
                    className="rounded-full bg-sky-400 px-5 py-2 text-xs sm:text-sm font-bold text-slate-950 hover:bg-sky-300 cursor-pointer shadow-lg"
                  >
                    Włącz kamerę i odczyt na żywo
                  </button>
                </div>
              )}

              {/* GÓRNY PASEK HUD NAŁOŻONY NA KAMERĘ: przezroczyste wskaźniki jakości + Wyłącz kamerę */}
              {cameraActive && !capturedUrl && (
                <div className="absolute inset-x-2 top-2 z-20 flex items-start justify-between gap-1.5">
                  {liveGate ? (
                    <div className="flex flex-wrap items-center gap-1 max-w-[74%]">
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-bold backdrop-blur-md ${hudPillTone(liveGate.lighting.state)}`}
                      >
                        Światło: {liveGate.lighting.state === 'ready' ? 'OK' : liveGate.lighting.luma < 78 ? 'Ciemno' : 'Jasno'}
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-bold backdrop-blur-md ${hudPillTone(liveGate.whiteBalance.state)}`}
                      >
                        WB: {liveGate.whiteBalance.state === 'ready' ? 'OK' : liveGate.whiteBalance.cast === 'warm' ? 'Ciepłe' : 'Zimne'}
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-bold backdrop-blur-md ${hudPillTone(liveGate.sharpness.state)}`}
                      >
                        Ostrość: {liveGate.sharpness.state === 'ready' ? 'OK' : liveGate.sharpness.value}
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-bold backdrop-blur-md ${hudPillTone(liveGate.distance.state)}`}
                      >
                        Dystans: {liveGate.distance.state === 'ready' ? 'OK' : `${liveGate.distance.fillPct}%`}
                      </span>
                    </div>
                  ) : (
                    <span className="rounded-full bg-[#0a192f]/75 border border-sky-400/50 px-2 py-0.5 text-[10px] font-bold text-sky-200 backdrop-blur-md">
                      ● LIVE 4 Hz
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={stopCamera}
                    className="shrink-0 rounded-full bg-rose-600/95 border border-rose-200/75 px-2.5 py-0.5 text-[10px] font-extrabold text-white hover:bg-rose-500 cursor-pointer shadow"
                  >
                    Wyłącz ✕
                  </button>
                </div>
              )}

              {capturedUrl ? (
                <img src={capturedUrl} alt="Zarejestrowany kadr kliniczny" className="h-full w-full object-cover" />
              ) : (
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  autoPlay
                  className="h-full w-full object-cover"
                />
              )}

              {/* Nakładka prowadzenia kadru + dolny przezroczysty pasek statusu (nie wypycha wykresu pod ekran!) */}
              {!capturedUrl && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div
                    className={`border-2 border-dashed transition-colors ${
                      mode === 'retention' ? 'h-[70%] w-[44%] rounded-3xl' : 'h-[62%] w-[52%] rounded-[48%]'
                    } ${
                      liveGate?.overall === 'ready'
                        ? 'border-emerald-400/90'
                        : liveGate?.overall === 'warning'
                          ? 'border-amber-300/85'
                          : 'border-rose-400/85'
                    }`}
                  />
                  {liveGate && cameraActive && (
                    <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#050b14]/65 px-2.5 py-1 text-[10px] text-slate-100 backdrop-blur-md">
                      <span className="truncate">
                        <strong className="text-sky-300">{liveGate.score}/100</strong> · {liveGate.tip}
                      </span>
                      {showColorCardGuide && (
                        <span className="shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[9.5px] font-semibold text-sky-200">
                          Karta 85,6×54
                        </span>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Pasek postępu standardowego nagrywania 3s (6 klatek) nałożony na środek kadru */}
              {recordingPhase === 'recording' && (
                <div className="pointer-events-none absolute inset-x-3 top-1/2 z-30 -translate-y-1/2 rounded-2xl border border-amber-300/75 bg-[#050b14]/88 px-3.5 py-2.5 backdrop-blur-md text-center shadow-xl">
                  <div className="text-xs font-extrabold text-amber-200">
                    ⏺ NAGRYWANIE SKANU ({recordingStep}/6 klatek) — trzymaj stabilnie…
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
                      style={{ width: `${Math.round((recordingStep / 6) * 100)}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Potwierdzenie trwałego zapisu pomiaru */}
              {capturedUrl && lastSavedNotice && (
                <div className="absolute inset-x-2 bottom-2 z-20 rounded-xl border border-emerald-400/75 bg-emerald-950/90 px-2.5 py-1.5 text-[10.5px] font-bold text-emerald-100 backdrop-blur-md text-center shadow">
                  ✓ {lastSavedNotice}
                </div>
              )}

              {cameraError && !capturedUrl && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/90 p-5 text-center">
                  <p className="max-w-sm text-xs sm:text-sm text-slate-200">{cameraError}</p>
                  <div className="mt-3 flex flex-wrap justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="rounded-xl bg-sky-400 px-3.5 py-2 text-xs font-bold text-slate-950"
                    >
                      Wybierz zdjęcie
                    </button>
                    <button
                      type="button"
                      onClick={() => void openQrModal()}
                      className="rounded-xl border border-white/25 px-3.5 py-2 text-xs font-semibold text-white"
                    >
                      Otwórz na telefonie (QR)
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* W trybie SKÓRA: wykres MSC-MATRIX BEZPOŚREDNIO pod obrazem z aparatu na telefonie (na tablecie md+ w prawej kolumnie) */}
            {mode === 'skin' && (
              <div className="md:hidden rounded-xl border border-[#334e68]/65 bg-[#061325]/92 px-2.5 py-2">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-bold text-sky-100">
                    Analiza Skóry · MSC-MATRIX
                  </span>
                  {skinResult ? (
                    <span className="rounded-full border border-sky-400/45 bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-200">
                      {skinResult.mscCode}
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-400">Odczyt live…</span>
                  )}
                </div>
                {skinResult ? (
                  <div className="grid grid-cols-[1fr_auto] items-center gap-2">
                    <RadarSvg
                      compact
                      values={[
                        { label: 'Sebum', value: skinResult.sebum },
                        { label: 'Nawilż.', value: skinResult.hydration },
                        { label: 'Bariera', value: skinResult.barrier },
                        { label: 'Rumień', value: skinResult.erythema },
                        { label: 'Melanina', value: skinResult.melanin },
                        { label: 'Gładkość', value: skinResult.texture },
                      ]}
                    />
                    <div className="space-y-1 text-[10px] min-w-[104px]">
                      {[
                        ['Sebum', `${skinResult.sebum}%`],
                        ['Nawilż.', `${skinResult.hydration}%`],
                        ['Bariera', `${skinResult.barrier}`],
                        ['Rumień', `${skinResult.erythema}`],
                        ['Melanina', `${skinResult.melanin}`],
                        ['Gładkość', `${skinResult.texture}`],
                      ].map(([k, v]) => (
                        <div key={k} className="flex items-center justify-between gap-2 rounded-md bg-white/[0.04] px-2 py-0.5">
                          <span className="text-slate-400">{k}</span>
                          <strong className="font-mono text-white">{v}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="py-5 text-center text-[11px] text-slate-400">
                    Włącz kamerę — wykres (Sebum, Nawilżenie, Bariera, Rumień, Melanina, Gładkość) pojawi się na żywo tutaj.
                  </div>
                )}
              </div>
            )}

            {/* W trybie RANY: widok 3D LiDAR (chmura + siatka) BEZPOŚREDNIO pod obrazem kamery — oba na 1 ekranie telefonu */}
            {mode === 'wound' && (
              <div className="space-y-1.5">
                <Wound3DViewport
                  model={wound3DModel}
                  renderMode={wound3DRenderMode}
                  showZeroSurface={woundShowZero}
                  onChangeRenderMode={setWound3DRenderMode}
                  onToggleZeroSurface={setWoundShowZero}
                  compact
                  tightMobile
                  darkTheme
                  livePreview={cameraActive && !capturedUrl && Boolean(wound3DModel)}
                  scanQualityBadge={
                    liveGate
                      ? {
                          state: liveGate.overall,
                          text:
                            liveGate.overall === 'ready'
                              ? `SKAN PRAWIDŁOWY (${liveGate.score}/100)`
                              : `KORYGUJ (${liveGate.score}/100): ${liveGate.tip}`,
                        }
                      : undefined
                  }
                  onRequestCamera={!cameraActive ? () => void startCamera(facingMode) : undefined}
                  onRequestDepthSender={() => void handleLoadDepthSenderCloud()}
                  depthLoading={depthLoading}
                />
              </div>
            )}

            {/* Wystandaryzowany pasek nagrywania i zapisu (jednoznaczny protokół: Nagraj 3s / Nowy skan + WB + Przód/Tył) */}
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {!capturedUrl ? (
                  recordingPhase === 'recording' ? (
                    <button
                      type="button"
                      onClick={cancelStandardRecording}
                      className="rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-rose-500 cursor-pointer"
                    >
                      ■ Przerwij ({recordingStep}/6)
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        disabled={!cameraActive || !shutterUnlocked}
                        onClick={startStandardRecording}
                        className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                          shutterUnlocked && cameraActive
                            ? 'bg-emerald-400 text-slate-950 hover:bg-emerald-300 cursor-pointer shadow'
                            : 'bg-[#102a43] text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        {shutterUnlocked ? '⏺ Nagraj i zapisz (3s)' : 'Popraw światło / kadr'}
                      </button>
                      <button
                        type="button"
                        disabled={!cameraActive || !shutterUnlocked}
                        onClick={handleCapturePhoto}
                        className="rounded-xl border border-sky-400/45 bg-sky-500/15 px-2.5 py-2 text-xs font-bold text-sky-100 hover:bg-sky-500/25 disabled:opacity-40 cursor-pointer"
                        title="Natychmiastowy zapis pojedynczej klatki"
                      >
                        1 kadr
                      </button>
                    </>
                  )
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setCapturedUrl(null);
                      setRecordingPhase('idle');
                      setLastSavedNotice(null);
                    }}
                    className="rounded-xl bg-sky-400 px-3.5 py-2 text-xs font-extrabold text-slate-950 hover:bg-sky-300 cursor-pointer"
                  >
                    ↺ Nowy skan
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setWbPanelOpen((v) => !v)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer transition ${
                    wbPanelOpen || wbConfig.preset !== 'auto' || wbConfig.tempShift !== 0
                      ? 'border-sky-400/70 bg-sky-500/20 text-sky-100'
                      : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                  }`}
                >
                  Balans bieli: {wbActiveLabel}
                </button>

                <button
                  type="button"
                  onClick={() => setFacingMode((f) => (f === 'environment' ? 'user' : 'environment'))}
                  className="rounded-xl border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-semibold hover:bg-white/10 cursor-pointer"
                >
                  {facingMode === 'environment' ? 'Przód' : 'Tył'}
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="rounded-xl border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-semibold hover:bg-white/10 cursor-pointer"
                >
                  Zdjęcie
                </button>
              </div>

              <div className="flex items-center gap-2.5 text-[10.5px] text-slate-400">
                <label className="inline-flex items-center gap-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showColorCardGuide}
                    onChange={(e) => setShowColorCardGuide(e.target.checked)}
                  />
                  <span>Karta</span>
                </label>
                <label className="inline-flex items-center gap-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={allowManualOverride}
                    onChange={(e) => setAllowManualOverride(e.target.checked)}
                  />
                  <span>Odblokuj</span>
                </label>
              </div>
            </div>

            {/* Rozwijany panel kalibracji balansu bieli obrazu (Von Kries z karty + presety + suwak temperatury) */}
            {wbPanelOpen && (
              <div className="rounded-2xl border border-sky-400/40 bg-[#0b1f36]/95 p-3 space-y-2.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-sky-100">
                    Kalibracja balansu bieli obrazu (Von Kries RGB)
                  </span>
                  <span className="font-mono text-[10.5px] text-sky-300">
                    R×{wbConfig.gainR.toFixed(2)} · G×{wbConfig.gainG.toFixed(2)} · B×{wbConfig.gainB.toFixed(2)}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    disabled={!cameraActive}
                    onClick={handleCalibrateWhiteCard}
                    className="rounded-lg bg-sky-400 px-3 py-1.5 text-[11px] font-bold text-slate-950 hover:bg-sky-300 disabled:opacity-45 cursor-pointer"
                  >
                    Kalibruj z białej karty (środek kadru)
                  </button>
                  {(
                    [
                      ['auto', 'Auto'],
                      ['daylight', 'Dzień 5500K'],
                      ['tungsten', 'Żarówka 3200K'],
                      ['fluorescent', 'LED 6500K'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => applyWbPreset(id)}
                      className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer ${
                        wbConfig.preset === id
                          ? 'border-sky-300 bg-sky-500/25 text-white'
                          : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="text-[10.5px] text-sky-200 shrink-0">Chłodniej</span>
                  <input
                    type="range"
                    min={-40}
                    max={40}
                    step={2}
                    value={wbConfig.tempShift}
                    onChange={(e) =>
                      setWbConfig((prev) => ({
                        ...prev,
                        tempShift: Number(e.target.value),
                      }))
                    }
                    aria-label="Korekta temperatury barwowej balansu bieli"
                    className="flex-1 accent-sky-400"
                  />
                  <span className="text-[10.5px] text-amber-200 shrink-0">Cieplej</span>
                  <span className="w-10 text-right font-mono text-[10.5px] text-white">
                    {wbConfig.tempShift > 0 ? `+${wbConfig.tempShift}` : wbConfig.tempShift}
                  </span>
                </div>
              </div>
            )}
          </section>

          {/* PRAWA: Realne wyniki telemetrii (bez makiet, odczyt LIVE 4 Hz) */}
          <section className="rounded-3xl border border-[#334e68]/65 bg-[#081629]/90 p-4 space-y-4">
            {mode === 'retention' && liveRetention && !capturedUrl && cameraActive && (
              <div className="rounded-2xl border border-sky-400/40 bg-[#102a43]/90 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-sky-200">
                  Odczyt na żywo ({retentionZone === 'calf_left' ? 'Łydka L' : retentionZone === 'calf_right' ? 'Łydka P' : 'Talia'}):
                </span>
                <span className="font-mono font-bold text-white">
                  {liveRetention.estimatedCircumferenceCm} cm · {liveRetention.estimatedSegmentVolumeCm3} cm³ ({liveRetention.widthRatioPct}%)
                </span>
              </div>
            )}
            {mode === 'skin' && (
              <>
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold">Analiza Skóry · MSC-MATRIX V2</h2>
                  {skinResult && (
                    <span className="rounded-full border border-sky-400/40 bg-sky-500/15 px-3 py-1 font-mono text-xs font-bold text-sky-200">
                      {skinResult.mscCode}
                    </span>
                  )}
                </div>

                {skinResult ? (
                  <div className="space-y-4">
                    <p className="text-xs text-slate-300">{skinResult.phenotypeSummary}</p>
                    <div className="hidden md:block">
                      <RadarSvg
                        values={[
                          { label: 'Sebum', value: skinResult.sebum },
                          { label: 'Nawilż.', value: skinResult.hydration },
                          { label: 'Bariera', value: skinResult.barrier },
                          { label: 'Rumień', value: skinResult.erythema },
                          { label: 'Melanina', value: skinResult.melanin },
                          { label: 'Gładkość', value: skinResult.texture },
                        ]}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {[
                        ['Sebum / Połysk', `${skinResult.sebum}%`],
                        ['Nawilżenie opt.', `${skinResult.hydration}%`],
                        ['Bariera BHL', `${skinResult.barrier}/100`],
                        ['Rumień / Naczynia', `${skinResult.erythema}/100`],
                        ['Melanina / Pigment', `${skinResult.melanin}/100`],
                        ['Gładkość / Pory', `${skinResult.texture}/100`],
                      ].map(([k, v]) => (
                        <div key={k} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 flex justify-between">
                          <span className="text-slate-400">{k}</span>
                          <strong className="text-white">{v}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-white/15 p-6 text-center text-xs text-slate-400">
                    Wykonaj zdjęcie twarzy lub skóry przy zielonej ramce — system wyliczy 6 optycznych wskaźników i kod MSC-MATRIX z realnych pikseli obrazu.
                  </div>
                )}
              </>
            )}

            {mode === 'wound' && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-semibold">Rany 3D · LiDAR (Chmura + Siatka) & 6 param.</h2>
                  {woundResult && (
                    <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-200">
                      WHI {woundResult.whi} · CEI {woundResult.cei}
                    </span>
                  )}
                </div>

                {/* Wybór krzywizny anatomicznej powierzchni ZERO + przycisk DepthSender */}
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex flex-wrap gap-1">
                    {CURVATURE_PRESETS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setWoundCurvature(p.id)}
                        className={`rounded-lg border px-2 py-1 text-[10.5px] font-semibold cursor-pointer ${
                          woundCurvature === p.id
                            ? 'border-sky-400 bg-sky-500/20 text-white'
                            : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        {p.label.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleLoadDepthSenderCloud()}
                    disabled={depthLoading}
                    className="rounded-lg border border-cyan-400/50 bg-[#102a43] px-2.5 py-1 text-[10.5px] font-bold text-cyan-200 hover:bg-[#1b3a5c] cursor-pointer disabled:opacity-55"
                  >
                    {depthLoading ? 'Pobieram LiDAR…' : 'Wczytaj LiDAR (DepthSender)'}
                  </button>
                </div>

                {depthError && (
                  <div className="rounded-xl border border-amber-400/45 bg-amber-950/50 px-3 py-2 text-[11px] text-amber-100">
                    {depthError}
                  </div>
                )}

                {wound3DModel && (
                  <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                    <div className="rounded-xl border border-sky-400/30 bg-[#102a43]/75 px-2.5 py-1.5">
                      <div className="text-[10px] text-[#9fb3c8]">Objętość ubytku</div>
                      <strong className="font-mono text-white">
                        {wound3DModel.volumeMm3} mm³ ({wound3DModel.volumeMl} ml)
                      </strong>
                    </div>
                    <div className="rounded-xl border border-rose-400/30 bg-[#102a43]/75 px-2.5 py-1.5">
                      <div className="text-[10px] text-[#9fb3c8]">Głębokość maks.</div>
                      <strong className="font-mono text-white">
                        {wound3DModel.maxDepthMm} mm (śr. {wound3DModel.meanDepthMm})
                      </strong>
                    </div>
                    <div className="rounded-xl border border-emerald-400/30 bg-[#102a43]/75 px-2.5 py-1.5">
                      <div className="text-[10px] text-[#9fb3c8]">Otwarcie rany</div>
                      <strong className="font-mono text-white">{wound3DModel.openAreaCm2} cm²</strong>
                    </div>
                  </div>
                )}

                {woundResult ? (
                  <div className="space-y-3 text-xs">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                      <div className="mb-1.5 font-semibold text-slate-200">1. Skala RYB (Segmentacja barwna tkanek)</div>
                      <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-800">
                        <div style={{ width: `${woundResult.necrosisPct}%` }} className="bg-slate-600" title="Martwica" />
                        <div style={{ width: `${woundResult.fibrinPct}%` }} className="bg-amber-400" title="Włóknik" />
                        <div style={{ width: `${woundResult.granulationPct}%` }} className="bg-rose-400" title="Ziarnina" />
                      </div>
                      <div className="mt-1.5 flex justify-between text-[11px] text-slate-300">
                        <span>Martwica: {woundResult.necrosisPct}%</span>
                        <span>Włóknik: {woundResult.fibrinPct}%</span>
                        <span>Ziarnina: {woundResult.granulationPct}%</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {[
                        ['Indeks RYB', `${woundResult.colorRybIndex}/100`],
                        ['Perfuzja / Utlenowanie', `${woundResult.perfusionIndex}%`],
                        ['Gładkość pow.', `${woundResult.smoothness}%`],
                        ['Kontrakcja brzegów', `${woundResult.edgeContraction}%`],
                        ['Wilgotność / Wysięk', `${woundResult.moistureSpecular}%`],
                        ['Optyczny relief*', `${woundResult.opticalReliefMm} mm`],
                      ].map(([k, v]) => (
                        <div key={k} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 flex justify-between">
                          <span className="text-slate-400">{k}</span>
                          <strong className="text-white">{v}</strong>
                        </div>
                      ))}
                    </div>
                    <p className="text-[10.5px] text-slate-400">
                      *Safari iOS nie udostępnia surowej matrycy LiDAR w JS: w przeglądarce model 3D liczy się na żywo z pikseli kamery względem krzywej ZERO, a surową chmurę LiDAR (mm) pobierzesz przyciskiem „Wczytaj LiDAR (DepthSender)”.
                    </p>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-white/15 p-4 text-center text-xs text-slate-400">
                    Włącz kamerę lub wgraj zdjęcie — 6 parametrów RYB/WHI/CEI oraz model 3D (chmura punktów i siatka trójkątna) aktualizują się na żywo.
                  </div>
                )}
              </>
            )}

            {mode === 'retention' && (
              <>
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold">Retencja Płynów · Rano vs Wieczór</h2>
                  <span className="rounded-full bg-cyan-500/15 border border-cyan-400/35 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200">
                    {ZONE_LABELS[retentionZone]}
                  </span>
                </div>

                <div className="rounded-2xl border border-cyan-400/30 bg-cyan-500/10 p-3.5 space-y-2 text-xs">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-black/35 p-2.5">
                      <div className="text-[10px] text-slate-400">☀️ Ostatni pomiar RANO</div>
                      <div className="mt-1 text-base font-bold text-white">
                        {retentionDelta.latestMorning ? `${retentionDelta.latestMorning.estimatedSegmentVolumeCm3} cm³` : 'Brak'}
                      </div>
                      {retentionDelta.latestMorning && (
                        <div className="text-[10px] text-slate-400">
                          Obwód ~{retentionDelta.latestMorning.estimatedCircumferenceCm} cm
                        </div>
                      )}
                    </div>
                    <div className="rounded-xl bg-black/35 p-2.5">
                      <div className="text-[10px] text-slate-400">🌙 Ostatni pomiar WIECZÓR</div>
                      <div className="mt-1 text-base font-bold text-white">
                        {retentionDelta.latestEvening ? `${retentionDelta.latestEvening.estimatedSegmentVolumeCm3} cm³` : 'Brak'}
                      </div>
                      {retentionDelta.latestEvening && (
                        <div className="text-[10px] text-slate-400">
                          Obwód ~{retentionDelta.latestEvening.estimatedCircumferenceCm} cm
                        </div>
                      )}
                    </div>
                  </div>

                  {retentionDelta.deltaPct !== null ? (
                    <div
                      className={`rounded-xl px-3 py-2 font-semibold ${
                        retentionDelta.deltaPct >= 6
                          ? 'bg-rose-500/25 text-rose-200 border border-rose-400/40'
                          : retentionDelta.deltaPct >= 3
                            ? 'bg-amber-500/25 text-amber-200 border border-amber-400/40'
                            : 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                      }`}
                    >
                      Dobowa zmiana objętości: {retentionDelta.deltaPct > 0 ? '+' : ''}
                      {retentionDelta.deltaPct}% ({retentionDelta.deltaCm3 && retentionDelta.deltaCm3 > 0 ? '+' : ''}
                      {retentionDelta.deltaCm3} cm³) —{' '}
                      {retentionDelta.deltaPct >= 6
                        ? 'istotny przyrost wieczorny (skonsultuj retencję / USG Doppler)'
                        : retentionDelta.deltaPct >= 3
                          ? 'umiarkowany obrzęk wieczorny — obserwuj trend'
                          : 'stabilna objętość tkanek'}
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-300">
                      Wykonaj pomiar <strong>rano</strong> i <strong>wieczorem</strong> z tej samej odległości na jednolitym tle, aby automatycznie wyliczyć dobowy przyrost objętości tkanek.
                    </p>
                  )}
                </div>

                {/* Ocena ryzyka zaostrzenia przewlekłej niewydolności serca (CHF) */}
                <div
                  className={`rounded-2xl border p-3.5 space-y-2.5 text-xs ${
                    chfAssessment.riskLevel === 'red'
                      ? 'border-rose-400/55 bg-rose-500/15'
                      : chfAssessment.riskLevel === 'yellow'
                        ? 'border-amber-400/50 bg-amber-500/15'
                        : chfAssessment.riskLevel === 'green'
                          ? 'border-emerald-400/40 bg-emerald-500/10'
                          : 'border-white/15 bg-white/[0.03]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-semibold text-white">Ryzyko zaostrzenia CHF (T_AM / T_PM)</div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        chfAssessment.riskLevel === 'red'
                          ? 'bg-rose-400 text-slate-950'
                          : chfAssessment.riskLevel === 'yellow'
                            ? 'bg-amber-300 text-slate-950'
                            : chfAssessment.riskLevel === 'green'
                              ? 'bg-emerald-400 text-slate-950'
                              : 'bg-white/15 text-slate-200'
                      }`}
                    >
                      {chfAssessment.riskLabelPl}
                    </span>
                  </div>

                  {chfAssessment.unilateralAsymmetryFlag && chfAssessment.asymmetryPct !== null && (
                    <div className="rounded-xl border border-rose-400/60 bg-rose-950/60 px-3 py-2 text-[11px] font-semibold text-rose-100">
                      ⚠️ Flaga różnicowa (wyklucz DVT): asymetria podudzi {chfAssessment.asymmetryPct}% (większa strona: {chfAssessment.asymmetrySidePl}). Nagły obrzęk jednostronny wymaga pilnej oceny naczyniowej.
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="rounded-xl bg-black/35 px-2.5 py-2">
                      <div className="text-[10px] text-slate-400">Kumulacja poranna (ΔV_AM)</div>
                      <div className="font-mono font-bold text-white">
                        {chfAssessment.morningCumulationPct !== null
                          ? `${chfAssessment.morningCumulationPct > 0 ? '+' : ''}${chfAssessment.morningCumulationPct}% (${chfAssessment.morningCumulationMl && chfAssessment.morningCumulationMl > 0 ? '+' : ''}${chfAssessment.morningCumulationMl} ml)`
                          : 'Brak bazy'}
                      </div>
                    </div>
                    <div className="rounded-xl bg-black/35 px-2.5 py-2">
                      <div className="text-[10px] text-slate-400">Nocna rezolucja (R_noc)</div>
                      <div className="font-mono font-bold text-white">
                        {chfAssessment.overnightResolutionPct !== null ? `${chfAssessment.overnightResolutionPct}%` : 'Wymaga pary PM→AM'}
                      </div>
                    </div>
                    <div className="rounded-xl bg-black/35 px-2.5 py-2">
                      <div className="text-[10px] text-slate-400">Asymetria L / P</div>
                      <div className="font-mono font-bold text-white">
                        {chfAssessment.asymmetryPct !== null ? `${chfAssessment.asymmetryPct}%` : 'Zeskanuj obie łydki'}
                      </div>
                    </div>
                    <div className="rounded-xl bg-black/35 px-2.5 py-2">
                      <div className="text-[10px] text-slate-400">Masa (72h) / Talia</div>
                      <div className="font-mono font-bold text-white">
                        {chfAssessment.weightDelta72hKg !== null
                          ? `${chfAssessment.weightDelta72hKg > 0 ? '+' : ''}${chfAssessment.weightDelta72hKg} kg`
                          : chfAssessment.waistDeltaPct !== null
                            ? `Talia ${chfAssessment.waistDeltaPct > 0 ? '+' : ''}${chfAssessment.waistDeltaPct}%`
                            : 'Brak danych'}
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-200 leading-relaxed">
                    {chfAssessment.clinicalSummaryPl} <strong>{chfAssessment.recommendedActionPl}</strong>
                  </p>

                  {chfAssessment.triggersPl.length > 0 && (
                    <ul className="space-y-1 text-[11px] text-slate-200 list-disc pl-4">
                      {chfAssessment.triggersPl.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}

                  <p className="text-[10px] text-slate-400">{chfAssessment.mdrDisclaimerPl}</p>
                </div>

                {retentionReadings.length > 0 && (
                  <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1 text-[11px]">
                    {retentionReadings.slice(0, 8).map((r) => (
                      <div
                        key={r.id}
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
                      >
                        <span>
                          {r.slot === 'morning' ? '☀️ Rano' : '🌙 Wieczór'} · {ZONE_LABELS[r.zone].split(' ')[0]}
                        </span>
                        <span className="font-mono text-slate-200">
                          {r.estimatedSegmentVolumeCm3} cm³ (~{r.estimatedCircumferenceCm} cm)
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                  <p className="text-[11px] text-slate-400">
                    Pomiar opiera się na kalibrowanej szerokości sylwetki z tej samej odległości (prosty dla starszego pacjenta — bez skanowania 3D VR). Do bezwzględnych pomiarów 3D z sensora LiDAR iPhone potrzebna będzie natywna aplikacja iOS (ARKit).
                  </p>
                </>
              )}

            {/* Zapisane pomiary (historia ustandaryzowanych nagrań w pamięci urządzenia) */}
            {savedScans.length > 0 && (
              <div className="rounded-2xl border border-emerald-400/30 bg-[#0b1f36]/80 p-3 space-y-1.5 text-[11px]">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-200">
                    Zapisane skany ({savedScans.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSavedScans([]);
                      try {
                        window.localStorage.removeItem(SAVED_SCANS_STORAGE_KEY);
                      } catch {}
                    }}
                    className="text-[10px] text-slate-400 hover:text-rose-300 cursor-pointer"
                  >
                    Wyczyść
                  </button>
                </div>
                <div className="space-y-1 max-h-36 overflow-y-auto pr-0.5">
                  {savedScans.slice(0, 6).map((s) => (
                    <div
                      key={s.id}
                      className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.04] px-2.5 py-1.5"
                    >
                      <span className="truncate text-slate-200">
                        <strong className="text-sky-300">
                          {s.mode === 'wound' ? 'Rana 3D' : s.mode === 'skin' ? 'Skóra' : 'Retencja'}
                        </strong>{' '}
                        ({s.framesAveraged} kl.) · {s.summary}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-slate-400">
                        {new Date(s.timestamp).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Modal QR do bezpośredniego parowania telefonu */}
      {qrOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setQrOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl border border-white/15 bg-slate-900 p-6 text-center space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold text-white">Połącz telefon z Skanerem</h3>
            <p className="text-xs text-slate-300">
              Zeskanuj kod aparatem iPhone lub Android — otworzy się od razu ekran kamery bez logowania i kreatorów.
            </p>
            <div className="mx-auto flex h-56 w-56 items-center justify-center rounded-2xl bg-white p-3">
              {qrLoading ? (
                <span className="text-xs text-slate-600">Generuję kod QR…</span>
              ) : qrData?.svg ? (
                <div className="h-full w-full [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: qrData.svg }} />
              ) : (
                <span className="text-xs text-rose-600">Nie udało się pobrać QR</span>
              )}
            </div>
            {qrData?.url && (
              <div className="rounded-xl bg-black/40 px-3 py-2 font-mono text-[11px] text-sky-300 break-all">
                {qrData.url}
              </div>
            )}
            <button
              type="button"
              onClick={() => setQrOpen(false)}
              className="w-full rounded-xl bg-white/10 py-2.5 text-xs font-semibold text-white hover:bg-white/20"
            >
              Zamknij
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
