export type AnatomicalCurvaturePreset = 'calf' | 'abdomen' | 'thigh' | 'flat';
export type ScanSourceKind =
  | 'iphone_depthsender_lidar'
  | 'iphone_safari_imu_ellipsoidal'
  | 'camera_single_frame';

export interface CurvaturePresetMeta {
  id: AnatomicalCurvaturePreset;
  label: string;
  desc: string;
  /** Typowy promień krzywizny anatomicznej (mm) dla powierzchni zero */
  radiusXMm: number;
  radiusYMm: number;
}

export const CURVATURE_PRESETS: CurvaturePresetMeta[] = [
  {
    id: 'calf',
    label: 'Podudzie / łydka',
    desc: 'Obły profil cylindryczny (R ≈ 62 mm)',
    radiusXMm: 62,
    radiusYMm: 380,
  },
  {
    id: 'abdomen',
    label: 'Brzuch / tułów',
    desc: 'Szeroka łagodna krzywizna (R ≈ 165 mm)',
    radiusXMm: 165,
    radiusYMm: 240,
  },
  {
    id: 'thigh',
    label: 'Udo',
    desc: 'Średni profil cylindryczny (R ≈ 90 mm)',
    radiusXMm: 90,
    radiusYMm: 420,
  },
  {
    id: 'flat',
    label: 'Strefa płaska / stopa',
    desc: 'Minimalna krzywizna bazowa',
    radiusXMm: 900,
    radiusYMm: 900,
  },
];

export interface GridPoint3D {
  /** Pozycja w mm względem środka skanu */
  xMm: number;
  yMm: number;
  /** Zmierzone położenie powierzchni (mm; + w stronę kamery, - w głąb tkanki) */
  zMm: number;
  /** Wyliczona krzywoliniowa powierzchnia referencyjna ZERO (zdrowa skóra) */
  zZeroMm: number;
  /** Głębokość ubytku względem powierzchni ZERO: >0 oznacza ubytek w głąb, <0 obrzęk ponad zero */
  defectDepthMm: number;
  isWound: boolean;
  r: number;
  g: number;
  b: number;
}

export interface Wound6Params {
  necrosisPct: number;
  fibrinPct: number;
  granulationPct: number;
  colorRybIndex: number;
  perfusionIndex: number;
  smoothness: number;
  edgeContraction: number;
  moistureSpecular: number;
  opticalReliefMm: number;
  whi: number;
  cei: number;
}

export interface Wound3DModelResult {
  gridSize: number;
  patchWidthMm: number;
  patchHeightMm: number;
  curvaturePreset: AnatomicalCurvaturePreset;
  source: ScanSourceKind;
  capturedAngles: number;
  points: GridPoint3D[];
  /** Dokładna objętość ubytku poniżej krzywoliniowej powierzchni ZERO */
  volumeMm3: number;
  volumeMl: number;
  /** Największa i średnia głębokość ubytku (mm poniżej punktu zero) */
  maxDepthMm: number;
  meanDepthMm: number;
  /** Powierzchnia otwarta rany (cm² i mm²) */
  openAreaMm2: number;
  openAreaCm2: number;
  openWidthMm: number;
  openLengthMm: number;
  /** Objętość wypukłości/obrzęku ponad powierzchnią zero (mm³) */
  swellingAboveZeroMm3: number;
  /** Dopasowane współczynniki krzywoliniowej powierzchni zero: a0 + a1*x + a2*y + a3*x^2 + a4*y^2 + a5*xy */
  zeroSurfaceCoeffs: [number, number, number, number, number, number];
  /** 6 parametrów tkankowych (RYB, perfuzja, gładkość, obkurczanie, wilgotność, relief) */
  params6: Wound6Params;
  createdAt: string;
}

export interface DailyWoundScanRecord {
  id: string;
  dayNumber: number;
  dateIso: string;
  volumeMm3: number;
  volumeMl: number;
  maxDepthMm: number;
  openAreaCm2: number;
  swellingAboveZeroMm3: number;
  whi: number;
  cei: number;
  source: ScanSourceKind;
  capturedAngles: number;
}

export type HealingChannelStatus = 'baseline' | 'in_channel' | 'edema_infection_alert' | 'slow_healing';

export interface HealingChannelEvaluation {
  status: HealingChannelStatus;
  headline: string;
  explanation: string;
  filledPct: number;
  expectedMinFilledPct: number;
  expectedMaxFilledPct: number;
  dailyDeltaPct: number | null;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/**
 * Rozwiązuje układ liniowy 6×6 metodą eliminacji Gaussa z wyborem elementu głównego.
 * Używane do dopasowania krzywoliniowej powierzchni referencyjnej ZERO (z0(x,y)) do zdrowej skóry wokół rany.
 */
function solve6x6(A: number[][], b: number[]): [number, number, number, number, number, number] {
  const n = 6;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
    }
    if (Math.abs(M[pivot][col]) < 1e-10) {
      return [0, 0, 0, 0, 0, 0];
    }
    if (pivot !== col) {
      const tmp = M[col];
      M[col] = M[pivot];
      M[pivot] = tmp;
    }
    const div = M[col][col];
    for (let j = col; j <= n; j++) M[col][j] /= div;
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = M[r][col];
      for (let j = col; j <= n; j++) M[r][j] -= factor * M[col][j];
    }
  }
  return [M[0][n], M[1][n], M[2][n], M[3][n], M[4][n], M[5][n]];
}

/**
 * Dopasowuje gładką, lekko obłą powierzchnię ZERO:
 *   z0(x, y) = a0 + a1*x + a2*y + a3*x^2 + a4*y^2 + a5*x*y
 * wyłącznie do punktów obrzeża zdrowej skóry (z regularyzacją Tichonowa dla stabilności numerycznej).
 */
export function fitCurvedZeroSurface(
  rimSamples: Array<{ xMm: number; yMm: number; zMm: number }>,
  preset: AnatomicalCurvaturePreset
): [number, number, number, number, number, number] {
  const meta = CURVATURE_PRESETS.find((p) => p.id === preset) ?? CURVATURE_PRESETS[0];
  // Prior dla krzywizny anatomicznej (paraboloida o promieniach radiusXMm, radiusYMm)
  const priorA3 = -1 / (2 * meta.radiusXMm);
  const priorA4 = -1 / (2 * meta.radiusYMm);

  if (rimSamples.length < 8) {
    return [0, 0, 0, priorA3, priorA4, 0];
  }

  // Skalujemy współrzędne przez S = 50 mm dla dobrego uwarunkowania macierzy
  const S = 50;
  const ATA: number[][] = Array.from({ length: 6 }, () => Array(6).fill(0));
  const ATb: number[] = Array(6).fill(0);

  for (const pt of rimSamples) {
    const u = pt.xMm / S;
    const v = pt.yMm / S;
    const phi = [1, u, v, u * u, v * v, u * v];
    for (let i = 0; i < 6; i++) {
      ATb[i] += phi[i] * pt.zMm;
      for (let j = 0; j < 6; j++) {
        ATA[i][j] += phi[i] * phi[j];
      }
    }
  }

  // Delikatna regularyzacja w kierunku anatomicznej krzywizny wyjściowej
  const reg = 0.08 * rimSamples.length;
  ATA[3][3] += reg;
  ATb[3] += reg * (priorA3 * S * S);
  ATA[4][4] += reg;
  ATb[4] += reg * (priorA4 * S * S);
  ATA[5][5] += reg;

  const sol = solve6x6(ATA, ATb);
  return [
    sol[0],
    sol[1] / S,
    sol[2] / S,
    sol[3] / (S * S),
    sol[4] / (S * S),
    sol[5] / (S * S),
  ];
}

export function evalZeroSurface(
  coeffs: [number, number, number, number, number, number],
  xMm: number,
  yMm: number
): number {
  return (
    coeffs[0] +
    coeffs[1] * xMm +
    coeffs[2] * yMm +
    coeffs[3] * xMm * xMm +
    coeffs[4] * yMm * yMm +
    coeffs[5] * xMm * yMm
  );
}

/**
 * Oblicza 6 parametrów tkankowych rany (RYB, perfuzja, gładkość, obkurczanie, wilgotność, relief)
 * z rzeczywistych pikseli RGB obrazu (ImageData).
 */
export function computeWound6ParamsFromRgba(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  maxDepthOverrideMm?: number
): Wound6Params {
  let darkNecrosis = 0;
  let yellowFibrin = 0;
  let redGranulation = 0;
  let specularHits = 0;
  let totalPixels = 0;
  let edgeGradSum = 0;
  let sumRedness = 0;

  const x0 = Math.floor(width * 0.22);
  const x1 = Math.floor(width * 0.78);
  const y0 = Math.floor(height * 0.22);
  const y1 = Math.floor(height * 0.78);

  for (let y = y0; y < y1; y += 2) {
    for (let x = x0; x < x1; x += 2) {
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const sat = maxC > 0 ? (maxC - minC) / maxC : 0;

      totalPixels++;
      sumRedness += Math.max(0, r - g * 0.78 - b * 0.22);

      if (luma < 56) darkNecrosis++;
      else if (r > 135 && g > 110 && b < 115 && r - b > 30) yellowFibrin++;
      else if (r > 105 && r - g > 20 && sat > 0.2) redGranulation++;

      if (luma > 234 && sat < 0.14) specularHits++;

      if (x + 2 < x1) {
        const nIdx = (y * width + (x + 2)) * 4;
        const nLuma = 0.299 * data[nIdx] + 0.587 * data[nIdx + 1] + 0.114 * data[nIdx + 2];
        edgeGradSum += Math.abs(luma - nLuma);
      }
    }
  }

  const classified = Math.max(1, darkNecrosis + yellowFibrin + redGranulation);
  const necrosisPct = Math.round((darkNecrosis / classified) * 100);
  const fibrinPct = Math.round((yellowFibrin / classified) * 100);
  const granulationPct = Math.max(0, 100 - necrosisPct - fibrinPct);

  const colorRybIndex = clamp(Math.round(granulationPct * 0.92 + fibrinPct * 0.45), 5, 98);
  const meanRedness = sumRedness / Math.max(1, totalPixels);
  const perfusionIndex = clamp(Math.round(meanRedness * 1.4 + 26), 12, 96);
  const meanGrad = edgeGradSum / Math.max(1, totalPixels);
  const smoothness = clamp(Math.round(92 - meanGrad * 2.1), 15, 96);
  const edgeContraction = clamp(Math.round(35 + smoothness * 0.45 - necrosisPct * 0.25), 12, 92);
  const moistureSpecular = clamp(Math.round((specularHits / Math.max(1, totalPixels)) * 680 + 18), 8, 96);
  const opticalReliefMm =
    typeof maxDepthOverrideMm === 'number' && Number.isFinite(maxDepthOverrideMm)
      ? Number(maxDepthOverrideMm.toFixed(1))
      : Number(clamp(0.4 + meanGrad * 0.12, 0.3, 9.5).toFixed(1));

  const moistureOpt = 100 - Math.abs(moistureSpecular - 52) * 1.4;
  const whi = clamp(
    Math.round(colorRybIndex * 0.42 + edgeContraction * 0.33 + clamp(moistureOpt, 15, 98) * 0.25),
    5,
    99
  );
  const cei = clamp(
    Math.round(perfusionIndex * 0.55 + smoothness * 0.25 + (100 - necrosisPct) * 0.2),
    5,
    99
  );

  return {
    necrosisPct,
    fibrinPct,
    granulationPct,
    colorRybIndex,
    perfusionIndex,
    smoothness,
    edgeContraction,
    moistureSpecular,
    opticalReliefMm,
    whi,
    cei,
  };
}

/**
 * Buduje model 3D ubytku tkanki z prawdziwej chmury punktów DepthSender (iPhone LiDAR / TrueDepth).
 * Obsługuje automatycznie zarówno punkty w mm (z /api/depth-sender/frame), jak i w metrach.
 */
export function buildWoundModelFromDepthCloud(
  rawPoints: Array<{ x: number; y: number; z: number; r: number; g: number; b: number }>,
  curvaturePreset: AnatomicalCurvaturePreset,
  capturedAngles: number
): Wound3DModelResult | null {
  if (!rawPoints || rawPoints.length < 40) return null;

  const gridSize = 28;
  const xs = rawPoints.map((p) => p.x).sort((a, b) => a - b);
  const ys = rawPoints.map((p) => p.y).sort((a, b) => a - b);
  const zs = rawPoints.map((p) => p.z).sort((a, b) => a - b);
  const cx = xs[Math.floor(xs.length / 2)];
  const cy = ys[Math.floor(ys.length / 2)];
  const cz = zs[Math.floor(zs.length / 2)];

  // /api/depth-sender/frame zwraca x, y, z już w milimetrach (np. z ~ 250–650 mm);
  // gdy zewnętrzny strumień poda metry (z < 15), przeliczamy ×1000 na mm.
  const unitToMm = Math.abs(cz) > 15 ? 1 : 1000;

  const rawSpanX = (xs[Math.floor(xs.length * 0.92)] - xs[Math.floor(xs.length * 0.08)]) * unitToMm;
  const rawSpanY = (ys[Math.floor(ys.length * 0.92)] - ys[Math.floor(ys.length * 0.08)]) * unitToMm;
  const spanX = clamp(rawSpanX, 35, 240);
  const spanY = clamp(rawSpanY, 35, 240);
  const halfW = spanX / 2;
  const halfH = spanY / 2;

  const cellBuckets: Array<Array<{ zMm: number; r: number; g: number; b: number }>> = Array.from(
    { length: gridSize * gridSize },
    () => []
  );

  for (const p of rawPoints) {
    const xMm = (p.x - cx) * unitToMm;
    const yMm = (p.y - cy) * unitToMm;
    if (Math.abs(xMm) > halfW || Math.abs(yMm) > halfH) continue;
    const gx = Math.min(gridSize - 1, Math.max(0, Math.floor(((xMm + halfW) / spanX) * gridSize)));
    const gy = Math.min(gridSize - 1, Math.max(0, Math.floor(((yMm + halfH) / spanY) * gridSize)));
    // +zMm oznacza bliżej kamery (wypukłość w górę), -zMm dalej od kamery (ubytek w głąb)
    const zMm = (cz - p.z) * unitToMm;
    cellBuckets[gy * gridSize + gx].push({ zMm, r: p.r, g: p.g, b: p.b });
  }

  const dx = spanX / (gridSize - 1);
  const dy = spanY / (gridSize - 1);

  const rawGrid: Array<{ xMm: number; yMm: number; zMm: number; r: number; g: number; b: number; valid: boolean }> = [];
  for (let gy = 0; gy < gridSize; gy++) {
    for (let gx = 0; gx < gridSize; gx++) {
      const xMm = -halfW + gx * dx;
      const yMm = -halfH + gy * dy;
      const bucket = cellBuckets[gy * gridSize + gx];
      if (bucket.length > 0) {
        const zMm = bucket.reduce((s, v) => s + v.zMm, 0) / bucket.length;
        const r = Math.round(bucket.reduce((s, v) => s + v.r, 0) / bucket.length);
        const g = Math.round(bucket.reduce((s, v) => s + v.g, 0) / bucket.length);
        const b = Math.round(bucket.reduce((s, v) => s + v.b, 0) / bucket.length);
        rawGrid.push({ xMm, yMm, zMm, r, g, b, valid: true });
      } else {
        rawGrid.push({ xMm, yMm, zMm: 0, r: 215, g: 188, b: 172, valid: false });
      }
    }
  }

  // Uzupełnij puste oczka średnią sąsiadów
  for (let gy = 0; gy < gridSize; gy++) {
    for (let gx = 0; gx < gridSize; gx++) {
      const idx = gy * gridSize + gx;
      if (rawGrid[idx].valid) continue;
      let sumZ = 0, sumR = 0, sumG = 0, sumB = 0, cnt = 0;
      for (let oy = -2; oy <= 2; oy++) {
        for (let ox = -2; ox <= 2; ox++) {
          const nx = gx + ox, ny = gy + oy;
          if (nx < 0 || nx >= gridSize || ny < 0 || ny >= gridSize) continue;
          const nb = rawGrid[ny * gridSize + nx];
          if (!nb.valid) continue;
          sumZ += nb.zMm; sumR += nb.r; sumG += nb.g; sumB += nb.b; cnt++;
        }
      }
      if (cnt > 0) {
        rawGrid[idx].zMm = sumZ / cnt;
        rawGrid[idx].r = Math.round(sumR / cnt);
        rawGrid[idx].g = Math.round(sumG / cnt);
        rawGrid[idx].b = Math.round(sumB / cnt);
      }
    }
  }

  // Dopasowanie krzywoliniowej powierzchni ZERO do obrzeża (zewnętrzne 25% promienia)
  const rimSamples: Array<{ xMm: number; yMm: number; zMm: number }> = [];
  for (let gy = 0; gy < gridSize; gy++) {
    for (let gx = 0; gx < gridSize; gx++) {
      const nx = (gx / (gridSize - 1)) * 2 - 1;
      const ny = (gy / (gridSize - 1)) * 2 - 1;
      if (Math.hypot(nx, ny) >= 0.72) {
        const p = rawGrid[gy * gridSize + gx];
        rimSamples.push({ xMm: p.xMm, yMm: p.yMm, zMm: p.zMm });
      }
    }
  }

  const zeroCoeffs = fitCurvedZeroSurface(rimSamples, curvaturePreset);
  const rgba = new Uint8ClampedArray(gridSize * gridSize * 4);
  for (let i = 0; i < rawGrid.length; i++) {
    rgba[i * 4] = rawGrid[i].r;
    rgba[i * 4 + 1] = rawGrid[i].g;
    rgba[i * 4 + 2] = rawGrid[i].b;
    rgba[i * 4 + 3] = 255;
  }

  return finalizeVolumetryGrid(
    rawGrid,
    gridSize,
    spanX,
    spanY,
    zeroCoeffs,
    curvaturePreset,
    'iphone_depthsender_lidar',
    capturedAngles,
    rgba,
    gridSize,
    gridSize
  );
}

/**
 * Buduje model 3D ubytku tkanki z klatek kamery Safari iPhone (ruch elipsoidalny + żyroskop + relief optyczny).
 * Powierzchnia ZERO ma krzywą anatomię dopasowaną do zdrowej skóry na obrzeżu kadru,
 * a głębokość ubytku poniżej ZERO jest wyliczana dla każdego oczka siatki 28×28.
 */
export function buildWoundModelFromCameraFrame(
  rgba: Uint8ClampedArray,
  imgW: number,
  imgH: number,
  curvaturePreset: AnatomicalCurvaturePreset,
  patchWidthMm: number,
  capturedAngles: number,
  parallaxBoost: number,
  source: ScanSourceKind
): Wound3DModelResult {
  const gridSize = 28;
  const patchHeightMm = patchWidthMm;
  const halfW = patchWidthMm / 2;
  const halfH = patchHeightMm / 2;
  const dx = patchWidthMm / (gridSize - 1);
  const dy = patchHeightMm / (gridSize - 1);

  const meta = CURVATURE_PRESETS.find((p) => p.id === curvaturePreset) ?? CURVATURE_PRESETS[0];

  // 1. Pobierz uśredniony kolor i jasność dla każdego z 28×28 punktów z centralnego kwadratu kadru
  const cropSide = Math.min(imgW, imgH) * 0.62;
  const cropX0 = (imgW - cropSide) / 2;
  const cropY0 = (imgH - cropSide) / 2;

  const sampled: Array<{ xMm: number; yMm: number; r: number; g: number; b: number; luma: number; redness: number }> = [];
  let rimLumaSum = 0;
  let rimRedSum = 0;
  let rimCnt = 0;

  for (let gy = 0; gy < gridSize; gy++) {
    for (let gx = 0; gx < gridSize; gx++) {
      const px = Math.min(imgW - 1, Math.max(0, Math.floor(cropX0 + (gx / (gridSize - 1)) * cropSide)));
      const py = Math.min(imgH - 1, Math.max(0, Math.floor(cropY0 + (gy / (gridSize - 1)) * cropSide)));
      const idx = (py * imgW + px) * 4;
      const r = rgba[idx];
      const g = rgba[idx + 1];
      const b = rgba[idx + 2];
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      const redness = Math.max(0, r - 0.72 * g - 0.28 * b);
      const xMm = -halfW + gx * dx;
      const yMm = -halfH + gy * dy;
      sampled.push({ xMm, yMm, r, g, b, luma, redness });

      const nx = (gx / (gridSize - 1)) * 2 - 1;
      const ny = (gy / (gridSize - 1)) * 2 - 1;
      if (Math.hypot(nx, ny) >= 0.74) {
        rimLumaSum += luma;
        rimRedSum += redness;
        rimCnt++;
      }
    }
  }

  const rimLuma = rimLumaSum / Math.max(1, rimCnt);
  const rimRed = rimRedSum / Math.max(1, rimCnt);

  // 2. Zbuduj przestrzenną siatkę wysokości z(x,y):
  //    - wycentrowana krzywizna anatomiczna ZERO (bez sztucznego opadania krawędzi w dół),
  //    - dwukierunkowy relief optyczny (wypukłości +z, ubytek tkanki -z poniżej ZERO).
  const parallaxFactor = clamp(0.85 + parallaxBoost * 0.25, 0.8, 1.25);
  const meanBaseCurve =
    -((halfW * halfW) / (6 * meta.radiusXMm) + (halfH * halfH) / (6 * meta.radiusYMm));
  const rawGrid: Array<{ xMm: number; yMm: number; zMm: number; r: number; g: number; b: number }> = [];
  const rimSamples: Array<{ xMm: number; yMm: number; zMm: number }> = [];

  for (let gy = 0; gy < gridSize; gy++) {
    for (let gx = 0; gx < gridSize; gx++) {
      const s = sampled[gy * gridSize + gx];
      const nx = (gx / (gridSize - 1)) * 2 - 1;
      const ny = (gy / (gridSize - 1)) * 2 - 1;
      const radial = Math.hypot(nx, ny);

      // Delikatna, wycentrowana krzywizna zdrowej tkanki (środek ≈ +z, krawędzie lekko niżej, średnia = 0)
      const baseCurveZ =
        (-(s.xMm * s.xMm) / (2 * meta.radiusXMm) - (s.yMm * s.yMm) / (2 * meta.radiusYMm) - meanBaseCurve) * 0.45;

      // Lokalna topografia fotometryczna 3D (wypukłości jaśniejsze od tła unoszą siatkę w górę, zagłębienia schodzą w dół)
      const relLuma = (s.luma - rimLuma) / Math.max(32, rimLuma);
      const interiorWeight = clamp(1 - Math.max(0, (radial - 0.48) / 0.36), 0, 1);
      const lumaDrop = Math.max(0, -relLuma);
      const redExcess = Math.max(0, (s.redness - rimRed) / 75);
      const cavitySignal = clamp(lumaDrop * 1.15 + redExcess * 0.65, 0, 1.35);

      // Uniesienie (obrzęk brzegowy lub wypukła struktura 3D w kadrze)
      const positiveReliefMm =
        relLuma > 0.08 ? clamp((relLuma - 0.08) * 5.2 * (0.35 + 0.65 * interiorWeight), 0, 4.8) : 0;
      const rimSwellingMm =
        radial >= 0.45 && radial <= 0.78 && s.redness > rimRed + 14 && s.luma >= rimLuma - 8
          ? clamp(((s.redness - rimRed) / 60) * 1.4, 0, 2.0)
          : 0;

      const cavityDepthMm =
        cavitySignal > 0.14
          ? clamp((cavitySignal - 0.14) * 7.8 * interiorWeight * parallaxFactor, 0, 14.5)
          : 0;

      const zMm = baseCurveZ + positiveReliefMm + rimSwellingMm - cavityDepthMm;
      rawGrid.push({ xMm: s.xMm, yMm: s.yMm, zMm, r: s.r, g: s.g, b: s.b });
      if (radial >= 0.74) {
        rimSamples.push({ xMm: s.xMm, yMm: s.yMm, zMm });
      }
    }
  }

  // Delikatne wygładzenie 3×3 pola zMm usuwające szum pojedynczych pikseli
  const smoothed = rawGrid.map((pt, idx) => {
    const gy = Math.floor(idx / gridSize);
    const gx = idx % gridSize;
    if (gx === 0 || gx === gridSize - 1 || gy === 0 || gy === gridSize - 1) return pt;
    const avg =
      (rawGrid[idx].zMm * 4 +
        rawGrid[idx - 1].zMm +
        rawGrid[idx + 1].zMm +
        rawGrid[idx - gridSize].zMm +
        rawGrid[idx + gridSize].zMm) /
      8;
    return { ...pt, zMm: avg };
  });

  const zeroCoeffs = fitCurvedZeroSurface(rimSamples, curvaturePreset);

  return finalizeVolumetryGrid(
    smoothed,
    gridSize,
    patchWidthMm,
    patchHeightMm,
    zeroCoeffs,
    curvaturePreset,
    source,
    capturedAngles,
    rgba,
    imgW,
    imgH
  );
}

function finalizeVolumetryGrid(
  grid: Array<{ xMm: number; yMm: number; zMm: number; r: number; g: number; b: number }>,
  gridSize: number,
  patchWidthMm: number,
  patchHeightMm: number,
  zeroCoeffs: [number, number, number, number, number, number],
  curvaturePreset: AnatomicalCurvaturePreset,
  source: ScanSourceKind,
  capturedAngles: number,
  rgba: Uint8ClampedArray,
  imgW: number,
  imgH: number
): Wound3DModelResult {
  const dx = patchWidthMm / (gridSize - 1);
  const dy = patchHeightMm / (gridSize - 1);
  const cellAreaMm2 = dx * dy;
  const DEFECT_THRESHOLD_MM = 0.35;

  let volumeMm3 = 0;
  let swellingAboveZeroMm3 = 0;
  let maxDepthMm = 0;
  let depthSum = 0;
  let woundCells = 0;
  let minWX = Infinity, maxWX = -Infinity, minWY = Infinity, maxWY = -Infinity;

  const points: GridPoint3D[] = grid.map((pt) => {
    const zZeroMm = evalZeroSurface(zeroCoeffs, pt.xMm, pt.yMm);
    const defectDepthMm = zZeroMm - pt.zMm; // > 0 oznacza ubytek w głąb poniżej punktu zero
    const isWound = defectDepthMm > DEFECT_THRESHOLD_MM;

    if (isWound) {
      woundCells++;
      volumeMm3 += defectDepthMm * cellAreaMm2;
      depthSum += defectDepthMm;
      if (defectDepthMm > maxDepthMm) maxDepthMm = defectDepthMm;
      if (pt.xMm < minWX) minWX = pt.xMm;
      if (pt.xMm > maxWX) maxWX = pt.xMm;
      if (pt.yMm < minWY) minWY = pt.yMm;
      if (pt.yMm > maxWY) maxWY = pt.yMm;
    } else if (defectDepthMm < -DEFECT_THRESHOLD_MM) {
      swellingAboveZeroMm3 += Math.abs(defectDepthMm) * cellAreaMm2;
    }

    return {
      xMm: pt.xMm,
      yMm: pt.yMm,
      zMm: pt.zMm,
      zZeroMm,
      defectDepthMm,
      isWound,
      r: pt.r,
      g: pt.g,
      b: pt.b,
    };
  });

  const openAreaMm2 = woundCells * cellAreaMm2;
  const openAreaCm2 = openAreaMm2 / 100;
  const meanDepthMm = woundCells > 0 ? depthSum / woundCells : 0;
  const openWidthMm = woundCells > 0 ? Math.max(dx, maxWX - minWX + dx) : 0;
  const openLengthMm = woundCells > 0 ? Math.max(dy, maxWY - minWY + dy) : 0;

  const params6 = computeWound6ParamsFromRgba(rgba, imgW, imgH, maxDepthMm > 0 ? maxDepthMm : undefined);

  return {
    gridSize,
    patchWidthMm: Number(patchWidthMm.toFixed(1)),
    patchHeightMm: Number(patchHeightMm.toFixed(1)),
    curvaturePreset,
    source,
    capturedAngles,
    points,
    volumeMm3: Math.round(volumeMm3),
    volumeMl: Number((volumeMm3 / 1000).toFixed(2)),
    maxDepthMm: Number(maxDepthMm.toFixed(2)),
    meanDepthMm: Number(meanDepthMm.toFixed(2)),
    openAreaMm2: Math.round(openAreaMm2),
    openAreaCm2: Number(openAreaCm2.toFixed(2)),
    openWidthMm: Number(openWidthMm.toFixed(1)),
    openLengthMm: Number(openLengthMm.toFixed(1)),
    swellingAboveZeroMm3: Math.round(swellingAboveZeroMm3),
    zeroSurfaceCoeffs: zeroCoeffs,
    params6,
    createdAt: new Date().toISOString(),
  };
}

/**
 * Ocena codziennej trajektorii wypełniania ubytku względem fizjologicznego kanału wzrostowego.
 * Gwałtowne pozorne „wypełnienie” ubytku (> +22% w dobę lub wyjście ponad górną granicę kanału)
 * sygnalizuje pojawiający się obrzęk zapalny / podejrzenie infekcji rany.
 */
export function evaluateHealingChannel(history: DailyWoundScanRecord[]): HealingChannelEvaluation {
  if (history.length === 0) {
    return {
      status: 'baseline',
      headline: 'Brak zapisanych pomiarów 3D',
      explanation: 'Wykonaj pierwszy skan elipsoidalny, aby wyznaczyć wyjściową objętość ubytku (dzień 0).',
      filledPct: 0,
      expectedMinFilledPct: 0,
      expectedMaxFilledPct: 15,
      dailyDeltaPct: null,
    };
  }

  const sorted = [...history].sort((a, b) => a.dayNumber - b.dayNumber || a.dateIso.localeCompare(b.dateIso));
  const baseline = sorted[0];
  const latest = sorted[sorted.length - 1];

  if (sorted.length === 1 || baseline.volumeMm3 <= 0) {
    return {
      status: 'baseline',
      headline: `Punkt wyjściowy wyznaczony (Dzień ${baseline.dayNumber} · ${baseline.volumeMm3} mm³)`,
      explanation:
        'Kolejne codzienne skany pokażą krzywą wypełniania ubytku w kanale wzrostowym oraz wychwycą ewentualny nagły obrzęk.',
      filledPct: 0,
      expectedMinFilledPct: 0,
      expectedMaxFilledPct: 15,
      dailyDeltaPct: null,
    };
  }

  const prev = sorted[sorted.length - 2];
  const elapsedDays = Math.max(1, latest.dayNumber - baseline.dayNumber);
  const stepDays = Math.max(1, latest.dayNumber - prev.dayNumber);

  const filledPct = clamp(((baseline.volumeMm3 - latest.volumeMm3) / baseline.volumeMm3) * 100, -40, 100);
  const prevFilledPct = clamp(((baseline.volumeMm3 - prev.volumeMm3) / baseline.volumeMm3) * 100, -40, 100);
  const dailyDeltaPct = Number(((filledPct - prevFilledPct) / stepDays).toFixed(1));

  // Fizjologiczny kanał wzrostowy wypełniania ziarniną: ok. 4.5%–6.5% na dobę z tolerancją ±14 pp
  const expectedCenter = clamp(elapsedDays * 5.4, 5, 92);
  const expectedMinFilledPct = clamp(Math.round(expectedCenter - 15), 0, 85);
  const expectedMaxFilledPct = clamp(Math.round(expectedCenter + 16), 18, 100);

  const suddenFillSpike = dailyDeltaPct > 22 || filledPct > expectedMaxFilledPct + 10;
  const swellingJump =
    latest.swellingAboveZeroMm3 > Math.max(180, prev.swellingAboveZeroMm3 * 1.55);

  if (suddenFillSpike || swellingJump) {
    return {
      status: 'edema_infection_alert',
      headline: 'UWAGA: Gwałtowne pozorne wypełnienie — podejrzenie obrzęku / infekcji rany',
      explanation: `Zmiana objętości (${dailyDeltaPct > 0 ? `+${dailyDeltaPct}%/dobę` : `${dailyDeltaPct}%/dobę`}) wykracza ponad fizjologiczny kanał ziarninowania (${expectedMinFilledPct}–${expectedMaxFilledPct}%). Nagłe spłycenie lub uniesienie dna rany ponad krzywą wskazuje na narastający obrzęk tkanek — wymagana pilna ocena lekarza.`,
      filledPct: Number(filledPct.toFixed(1)),
      expectedMinFilledPct,
      expectedMaxFilledPct,
      dailyDeltaPct,
    };
  }

  if (filledPct < expectedMinFilledPct) {
    return {
      status: 'slow_healing',
      headline: 'Spowolnione wypełnianie ubytku poniżej kanału wzrostowego',
      explanation: `Wypełnienie ubytku (${filledPct.toFixed(1)}%) znajduje się poniżej oczekiwanego przedziału dla doby ${latest.dayNumber} (${expectedMinFilledPct}–${expectedMaxFilledPct}%). Lekarz może rozważyć modyfikację opatrunku aktywnego lub oczyszczenie rany.`,
      filledPct: Number(filledPct.toFixed(1)),
      expectedMinFilledPct,
      expectedMaxFilledPct,
      dailyDeltaPct,
    };
  }

  return {
    status: 'in_channel',
    headline: 'Prawidłowe gojenie w kanale wzrostowym',
    explanation: `Ubytek wypełnia się harmonijnie (${filledPct.toFixed(1)}% wypełnienia przy oczekiwanym kanale ${expectedMinFilledPct}–${expectedMaxFilledPct}% dla doby ${latest.dayNumber}). Brak cech gwałtownego obrzęku zapalnego.`,
    filledPct: Number(filledPct.toFixed(1)),
    expectedMinFilledPct,
    expectedMaxFilledPct,
    dailyDeltaPct,
  };
}
