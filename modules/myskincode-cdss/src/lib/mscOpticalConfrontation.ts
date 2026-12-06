import { parseMscCode, type MscGrade, type MscPhenotype } from "./msc-code";
import { MSC_PHENOTYPE_CATALOG, MSC_GRADE_CATALOG } from "./mscMatrix";
import { validateMscPlan, type MscWarning } from "./msc-validation";

/**
 * Autorski silnik optycznej konfrontacji obrazu z 3 podstawowymi parametrami MySkinCode (MSC-MATRIX)
 * oraz automatycznego przypisania procedur medycznych BM Clinic / Bujok Medical.
 *
 * Założenia fizyczno-kliniczne (wg dokumentacji dr. Jana Bujoka):
 *  1. Kalibracja białą kartką w jednorodnym oświetleniu gabinetowym (σ/μ < 8%, D50–D65)
 *     wyznacza wzmocnienia kanałów RGB (gR, gG, gB), uniezależniając pomiar CIELAB od barwy lampy.
 *  2. Zbliżenie MAKRO na skórę ocenia stopień keratynizacji / złuszczania / suchości (BHL / TEWL)
 *     poprzez macierz GLCM (kontrast + jednorodność wg triage_engine.py), gęstość jasnych mikro-łusek
 *     rogowych (deskwamacja parakeratotyczna vs tłuste łuski łojotokowe) oraz luminancję L*.
 *  3. Trzy podstawowe parametry sczytywane przez aparat kodują bezpośrednio MySkinCode
 *     (`MSC-[FENOTYP]-[G0..G3]` + opcjonalny `/[DRUGI_FENOTYP]-[G1..G3]`) i uruchamiają
 *     przypisane do kodu procedury medyczne (CAP, Tulowy 1927/1550 nm, CL300 Nd:YAG, PicoKing,
 *     Secret 2.0 RF, HIFU SMAS, IPL, LED PBM, karboksyterapia, LADD+PRP).
 */

export const WHITE_CARD_STORAGE_KEY = "msc:whiteCardCalibration.v1";

export interface WhiteCardCalibration {
  capturedAt: number;
  meanR: number;
  meanG: number;
  meanB: number;
  luminanceY: number;
  cctKelvin: number;
  /** Wskaźnik niejednorodności oświetlenia σ(Y)/μ(Y) w % — cel gabinetowy: ≤ 8%. */
  uniformityCvPct: number;
  /** Odchylenie barwne ΔE względem neutralnej bieli D65 po korekcji. */
  residualDeltaE: number;
  gains: {
    red: number;
    green: number;
    blue: number;
  };
  lightingHomogeneous: boolean;
  verdict: "calibrated" | "acceptable" | "uneven";
  summary: string;
}

export type ScaleMorphology =
  | "brak"
  | "drobne_suche"
  | "parakeratotyczne_blaszki"
  | "tluste_lojotokowe";

export interface MacroKeratinizationReadout {
  /** Znormalizowany indeks keratynizacji / złuszczania / suchości 0–100. */
  keratinizationIndex: number;
  /** Procent powierzchni ROI pokryty mikropłatkami / łuskami rogowymi. */
  desquamationFlakePct: number;
  /** Kontrast GLCM (szorstkość naskórkowa; próg XER w triage_engine ≥ 35). */
  glcmContrast: number;
  /** Jednorodność GLCM (0–1; próg rozbicia struktury ≤ 0.55). */
  glcmHomogeneity: number;
  /** Średnia jasność CIELAB L* (0–100; spadek L* ≤ 56 sugeruje matowość / utratę turgoru). */
  meanLStar: number;
  /** Procent gładkiego odbicia lustrzanego filmu łojowego (różnicuje XER od SEB/OIL). */
  sebumSpecularPct: number;
  /** Rozpoznana morfologia złuszczania na zbliżeniu makro. */
  scaleMorphology: ScaleMorphology;
  scaleLabelPl: string;
  /** Szacowane ryzyko przeznaskórkowej utraty wody (TEWL / uszkodzenia BHL). */
  tewlBarrierLabel: string;
  /** Stopień osi keratynizacji G0–G3. */
  grade: MscGrade;
  /** Czy pomiar pochodzi z dedykowanego zdjęcia zbliżenia makro (zalecane klinicznie). */
  fromDedicatedMacroShot: boolean;
}

export interface ThreeMscParameters {
  /** PARAMETR 1: Keratynizacja, złuszczanie i bariera hydrolipidowa (zbliżenie makro). */
  keratinization: {
    id: "KER";
    title: string;
    subtitle: string;
    score: number; // 0-100
    grade: MscGrade;
    statusLabel: string;
    metrics: MacroKeratinizationReadout;
    clinicalInterpretation: string;
  };
  /** PARAMETR 2: Reaktywność naczyniowa, rumień (CIELAB a*) i teleangiektazje. */
  vascular: {
    id: "VAS";
    title: string;
    subtitle: string;
    score: number; // 0-100
    grade: MscGrade;
    statusLabel: string;
    labAMean: number;
    labAP95: number;
    rgIndex: number;
    telangiectasiaRatio: number;
    estimatedCea: 0 | 1 | 2 | 3 | 4;
    peakZonePl: string;
    clinicalInterpretation: string;
  };
  /** PARAMETR 3: Struktura skóry właściwej, gruczoły łojowe (SER/pory) i dyschromia (b* / ITA°). */
  structure: {
    id: "STR";
    title: string;
    subtitle: string;
    score: number; // 0-100
    grade: MscGrade;
    statusLabel: string;
    dominantSubAxis: "sebum_pores" | "dyschromia_ageing" | "scars_matrix" | "balanced";
    sebumPoreScore: number;
    dyschromiaScore: number;
    scarWrinkleReliefScore: number;
    labBMean: number;
    labBP95: number;
    itaAngleDeg: number;
    zonalTvsCheekDelta: number;
    clinicalInterpretation: string;
  };
}

export interface AssignedMedicalProcedure {
  stepOrder: number;
  phaseTitle: string;
  deviceId: "cap" | "tulowy" | "cl300" | "picoking" | "secret" | "ipl" | "led" | "hifu_carboxy";
  procedureName: string;
  clinicalParameters: string;
  biophysicalMechanism: string;
  clinicLink?: string;
}

export interface ChecklistConfrontationInput {
  wiek?: number;
  swiad?: number;
  rumienCEA?: number;
  lokalizacje?: string[];
  objawy?: string[];
  fillers?: "yes" | "no" | null;
}

export interface OpticalMscConfrontationResult {
  code: string;
  primary: {
    phenotype: MscPhenotype;
    grade: MscGrade;
    plLabel: string;
    gradeLabel: string;
  };
  secondary: {
    phenotype: MscPhenotype;
    grade: MscGrade;
    plLabel: string;
    gradeLabel: string;
  } | null;
  confidence: number;
  calibratedWithWhiteCard: boolean;
  calibrationSummary: string;
  hasDedicatedMacroShot: boolean;
  threeParameters: ThreeMscParameters;
  confrontationFindings: string[];
  assignedProcedures: AssignedMedicalProcedure[];
  homeCareBarrierRules: string[];
  safetyWarnings: MscWarning[];
  fillerExclusionApplied: boolean;
}

const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
const round1 = (v: number): number => Math.round(v * 10) / 10;
const round2 = (v: number): number => Math.round(v * 100) / 100;

function srgbToLinear(c255: number): number {
  const x = clamp(c255, 0, 255) / 255;
  return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
}

function labF(t: number): number {
  return t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
}

/** Konwersja sRGB (0..255) → pełne CIELAB (L*, a*, b*) względem bieli D65. */
export function rgbToLab(r: number, g: number, b: number): { L: number; a: number; b: number } {
  const rl = srgbToLinear(r);
  const gl = srgbToLinear(g);
  const bl = srgbToLinear(b);

  const x = (0.4124564 * rl + 0.3575761 * gl + 0.1804375 * bl) / 0.95047;
  const y = 0.2126729 * rl + 0.7151522 * gl + 0.072175 * bl;
  const z = (0.0193339 * rl + 0.119192 * gl + 0.9503041 * bl) / 1.08883;

  const fx = labF(x);
  const fy = labF(y);
  const fz = labF(z);

  return {
    L: 116 * fy - 16,
    a: 500 * (fx - fy),
    b: 200 * (fy - fz),
  };
}

function estimateCCT(r: number, g: number, b: number): number {
  const R = srgbToLinear(r);
  const G = srgbToLinear(g);
  const B = srgbToLinear(b);
  const X = 0.4124564 * R + 0.3575761 * G + 0.1804375 * B;
  const Y = 0.2126729 * R + 0.7151522 * G + 0.072175 * B;
  const Z = 0.0193339 * rlSafe(R, G, B, Z_COEFFS);
  const sum = X + Y + Z || 1e-9;
  const x = X / sum;
  const y = Y / sum;
  const n = (x - 0.332) / (0.1858 - y || 1e-9);
  const cct = 449 * n ** 3 + 3525 * n ** 2 + 6823.3 * n + 5520.33;
  return Math.round(clamp(cct, 1800, 15000));
}

const Z_COEFFS = [0.0193339, 0.119192, 0.9503041] as const;
function rlSafe(R: number, G: number, B: number, c: readonly [number, number, number]): number {
  return (c[0] * R + c[1] * G + c[2] * B) / 0.0193339;
}

function percentile(sorted: Float32Array | number[], p: number): number {
  if (sorted.length === 0) return 0;
  const idx = clamp(Math.floor((sorted.length - 1) * p), 0, sorted.length - 1);
  return sorted[idx];
}

/**
 * Wyznacza parametry kalibracji z kadru białej kartki przy jednorodnym oświetleniu gabinetowym.
 */
export function extractWhiteCardCalibrationFromRgba(
  rgba: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
): WhiteCardCalibration {
  const x0 = Math.floor(width * 0.22);
  const y0 = Math.floor(height * 0.22);
  const rw = Math.max(4, Math.floor(width * 0.56));
  const rh = Math.max(4, Math.floor(height * 0.56));

  let sR = 0, sG = 0, sB = 0, sY = 0, sY2 = 0, n = 0;
  for (let row = 0; row < rh; row++) {
    const sy = y0 + row;
    for (let col = 0; col < rw; col++) {
      const idx = (sy * width + (x0 + col)) * 4;
      const r = rgba[idx], g = rgba[idx + 1], b = rgba[idx + 2];
      const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      sR += r; sG += g; sB += b;
      sY += y; sY2 += y * y;
      n++;
    }
  }
  const denom = Math.max(1, n);
  const meanR = sR / denom;
  const meanG = sG / denom;
  const meanB = sB / denom;
  const meanY = sY / denom;
  const stdY = Math.sqrt(Math.max(0, sY2 / denom - meanY * meanY));
  const uniformityCvPct = meanY > 1 ? (stdY / meanY) * 100 : 100;
  const cctKelvin = estimateCCT(meanR, meanG, meanB);

  // Wzmocnienia kanałów normalizujące białą kartkę do neutralnej szarości (R=G=B)
  const rawGainR = meanG / Math.max(12, meanR);
  const rawGainB = meanG / Math.max(12, meanB);
  const gainR = round2(clamp(rawGainR, 0.72, 1.38));
  const gainB = round2(clamp(rawGainB, 0.72, 1.38));

  const corrLab = rgbToLab(clamp(meanR * gainR, 0, 255), meanG, clamp(meanB * gainB, 0, 255));
  const residualDeltaE = round2(Math.hypot(corrLab.a, corrLab.b));

  const lightingHomogeneous = uniformityCvPct <= 9.5 && meanY >= 145 && meanY <= 246;
  const verdict: WhiteCardCalibration["verdict"] =
    lightingHomogeneous && residualDeltaE <= 3.0
      ? "calibrated"
      : uniformityCvPct <= 15 && meanY >= 115
        ? "acceptable"
        : "uneven";

  const summary =
    verdict === "calibrated"
      ? `Skalibrowano białą kartką (jednorodne światło σ/μ=${uniformityCvPct.toFixed(1)}%, ${cctKelvin} K, ΔE=${residualDeltaE.toFixed(2)}, wzmocnienia R×${gainR}/B×${gainB}).`
      : verdict === "acceptable"
        ? `Kalibracja warunkowa (σ/μ=${uniformityCvPct.toFixed(1)}%, ${cctKelvin} K, wzmocnienia R×${gainR}/B×${gainB}) — wyrównaj światło lampy dla wyższej precyzji.`
        : `Oświetlenie niejednorodne lub zbyt ciemne na białej kartce (σ/μ=${uniformityCvPct.toFixed(1)}%, Y=${meanY.toFixed(0)}) — włącz jednorodne światło gabinetowe.`;

  return {
    capturedAt: Date.now(),
    meanR: round1(meanR),
    meanG: round1(meanG),
    meanB: round1(meanB),
    luminanceY: round1(meanY),
    cctKelvin,
    uniformityCvPct: round1(uniformityCvPct),
    residualDeltaE,
    gains: { red: gainR, green: 1, blue: gainB },
    lightingHomogeneous,
    verdict,
    summary,
  };
}

export function saveWhiteCardCalibration(cal: WhiteCardCalibration): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(WHITE_CARD_STORAGE_KEY, JSON.stringify(cal));
    window.dispatchEvent(new CustomEvent("msc:white-card-calibrated", { detail: cal }));
  } catch {
    /* ignore */
  }
}

export function loadWhiteCardCalibration(): WhiteCardCalibration | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(WHITE_CARD_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as WhiteCardCalibration;
    if (!parsed || typeof parsed.capturedAt !== "number") return null;
    // Ważność kalibracji sesji gabinetowej: 12 godzin
    if (Date.now() - parsed.capturedAt > 12 * 3600_000) return null;
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Analiza zbliżenia MAKRO skóry pod kątem stopnia keratynizacji, złuszczania (deskwamacji) i suchości (BHL).
 */
export function analyzeMacroKeratinizationRgba(
  rgba: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
  options?: {
    gains?: { red: number; green: number; blue: number };
    fromDedicatedMacroShot?: boolean;
  },
): MacroKeratinizationReadout {
  const gR = options?.gains?.red ?? 1;
  const gG = options?.gains?.green ?? 1;
  const gB = options?.gains?.blue ?? 1;

  // Wybieramy centralne 64% zbliżenia (obszar o najwyższej ostrości optycznej obiektywu)
  const x0 = Math.floor(width * 0.18);
  const y0 = Math.floor(height * 0.18);
  const rw = Math.max(8, Math.floor(width * 0.64));
  const rh = Math.max(8, Math.floor(height * 0.64));

  // Limit rozdzielczości roboczej do ~320x320, by zachować mikro-łuski korneocytów (1 piksel ≈ 0.08–0.15 mm!)
  const maxSide = 320;
  const step = Math.max(1, Math.floor(Math.max(rw, rh) / maxSide));
  const sw = Math.max(8, Math.floor(rw / step));
  const sh = Math.max(8, Math.floor(rh / step));

  const Lmap = new Float32Array(sw * sh);
  const Bmap = new Float32Array(sw * sh);
  const chromaMap = new Float32Array(sw * sh);
  const qGray = new Uint8Array(sw * sh); // 32 poziomy do macierzy GLCM

  let sumL = 0;
  for (let r = 0; r < sh; r++) {
    const sy = y0 + r * step;
    for (let c = 0; c < sw; c++) {
      const sx = x0 + c * step;
      const idx = (sy * width + sx) * 4;
      const rc = clamp(rgba[idx] * gR, 0, 255);
      const gc = clamp(rgba[idx + 1] * gG, 0, 255);
      const bc = clamp(rgba[idx + 2] * gB, 0, 255);
      const lab = rgbToLab(rc, gc, bc);
      const p = r * sw + c;
      Lmap[p] = lab.L;
      Bmap[p] = lab.b;
      chromaMap[p] = Math.hypot(lab.a, lab.b);
      qGray[p] = clamp(Math.floor((lab.L / 100) * 31), 0, 31);
      sumL += lab.L;
    }
  }

  const total = sw * sh;
  const meanLStar = sumL / Math.max(1, total);

  // Obliczamy GLCM (kontrast i jednorodność w skali odpowiadającej triage_engine.py)
  let glcmContrastRaw = 0;
  let glcmHomogSum = 0;
  let pairs = 0;

  // Jednocześnie liczymy mikropłatki złuszczania (jasne krawędzie korneocytów ΔL > +3.6 bez gładkiego połysku)
  // oraz gładki połysk łojowy (sebumSpecular)
  let dryFlakePixels = 0;
  let yellowishScalePixels = 0;
  let sebumSpecularPixels = 0;
  let innerCount = 0;

  for (let r = 2; r < sh - 2; r++) {
    for (let c = 2; c < sw - 2; c++) {
      const p = r * sw + c;
      const qCenter = qGray[p];
      const qRight = qGray[p + 1];
      const qDown = qGray[p + sw];

      const d1 = (qCenter - qRight) * 4; // skalowanie do rozpiętości 0..128 jak w 7-bit GLCM
      const d2 = (qCenter - qDown) * 4;
      glcmContrastRaw += 0.5 * (d1 * d1 + d2 * d2);
      glcmHomogSum += 0.5 * (1 / (1 + Math.abs(qCenter - qRight)) + 1 / (1 + Math.abs(qCenter - qDown)));
      pairs++;

      // Średnia lokalna z pierścienia 5x5 wokół piksela
      const localMeanL =
        (Lmap[p - 2 * sw] +
          Lmap[p + 2 * sw] +
          Lmap[p - 2] +
          Lmap[p + 2] +
          Lmap[p - sw - 1] +
          Lmap[p - sw + 1] +
          Lmap[p + sw - 1] +
          Lmap[p + sw + 1]) /
        8;

      const deltaL = Lmap[p] - localMeanL;
      // Gradient ostrości krawędzi łuski
      const grad =
        Math.abs(Lmap[p] - Lmap[p - 1]) +
        Math.abs(Lmap[p] - Lmap[p + 1]) +
        Math.abs(Lmap[p] - Lmap[p - sw]) +
        Math.abs(Lmap[p] - Lmap[p + sw]);

      innerCount++;

      // Odblask filmu łojowego: bardzo wysokie L*, niski lokalny gradient szorstkości wewnątrz plamki lub wysoka jasność > 83
      if (Lmap[p] > 81 && deltaL > 5.5 && grad < 18 && chromaMap[p] < 16) {
        sebumSpecularPixels++;
      } else if (deltaL >= 3.4 && grad >= 10.5 && Lmap[p] > 35) {
        // Zrogowaciały mikropłatek / uniesiona krawędź korneocytu rozpraszająca światło
        if (Bmap[p] >= 18.5 && sebumSpecularPixels > innerCount * 0.01) {
          yellowishScalePixels++;
        } else {
          dryFlakePixels++;
        }
      }
    }
  }

  const glcmContrast = round1(glcmContrastRaw / Math.max(1, pairs));
  const glcmHomogeneity = round2(glcmHomogSum / Math.max(1, pairs));
  const totalFlakePixels = dryFlakePixels + yellowishScalePixels;
  const desquamationFlakePct = round2((totalFlakePixels / Math.max(1, innerCount)) * 100);
  const sebumSpecularPct = round2((sebumSpecularPixels / Math.max(1, innerCount)) * 100);

  // Składowe indeksu keratynizacji (0–100):
  //  - gęstość mikropłatków złuszczania (0..12% -> 0..100)
  //  - kontrast GLCM (8..52 -> 0..100)
  //  - spadek jednorodności GLCM (0.82..0.42 -> 0..100)
  //  - matowość / utrata turgoru (L* < 62 dokłada komponentę suchości BHL)
  const flakeScore = clamp((desquamationFlakePct / 10.5) * 100, 0, 100);
  const contrastScore = clamp(((glcmContrast - 8) / 42) * 100, 0, 100);
  const inhomogScore = clamp(((0.80 - glcmHomogeneity) / 0.36) * 100, 0, 100);
  const dullnessBonus = meanLStar < 58 ? clamp(((58 - meanLStar) / 18) * 18, 0, 18) : 0;

  const keratinizationIndex = round1(
    clamp(0.46 * flakeScore + 0.30 * contrastScore + 0.24 * inhomogScore + dullnessBonus, 0, 100),
  );

  let grade: MscGrade = "G0";
  if (keratinizationIndex >= 64 || desquamationFlakePct >= 8.5) grade = "G3";
  else if (keratinizationIndex >= 38 || (glcmContrast >= 35 && glcmHomogeneity <= 0.56)) grade = "G2";
  else if (keratinizationIndex >= 18 || desquamationFlakePct >= 2.2) grade = "G1";

  let scaleMorphology: ScaleMorphology = "brak";
  let scaleLabelPl = "Brak widocznego złuszczania — warstwa rogowa zwarta";
  if (grade !== "G0") {
    if (sebumSpecularPct >= 2.6 || yellowishScalePixels > dryFlakePixels * 0.65) {
      scaleMorphology = "tluste_lojotokowe";
      scaleLabelPl = "Złuszczanie tłuste / hiperkeratoza retencyjna ujść mieszków (profil SEB)";
    } else if (grade === "G3" || desquamationFlakePct >= 5.5) {
      scaleMorphology = "parakeratotyczne_blaszki";
      scaleLabelPl = "Łuszczenie parakeratotyczne / blaszki z inaktywacją korneodesmosomów (profil XER)";
    } else {
      scaleMorphology = "drobne_suche";
      scaleLabelPl = "Drobnopłatkowe pylenie naskórka i mikroszorstkość (wczesny deficyt BHL)";
    }
  }

  const tewlBarrierLabel =
    grade === "G3"
      ? "Krytyczny wzrost TEWL — popękana bariera BHL (ryzyko aktywacji NLRP3, zakaz ablacji)"
      : grade === "G2"
        ? "Podwyższony TEWL — zaburzona spójność cementu międzykomórkowego BHL"
        : grade === "G1"
          ? "Łagodne odwodnienie warstwy rogowej — wskazana restytucja ceramidów / NMF"
          : "Bariera hydrolipidowa (BHL) szczelna, normohydratacja";

  return {
    keratinizationIndex,
    desquamationFlakePct,
    glcmContrast,
    glcmHomogeneity,
    meanLStar: round1(meanLStar),
    sebumSpecularPct,
    scaleMorphology,
    scaleLabelPl,
    tewlBarrierLabel,
    grade,
    fromDedicatedMacroShot: Boolean(options?.fromDedicatedMacroShot),
  };
}

/**
 * Generuje obraz podglądu lupy makro (dataURL) z nałożoną mapą detekcji mikropłatków keratynizacji (cyjan = sucha łuska, bursztyn = czop łojowo-rogowy).
 */
export function buildMacroKeratinizationOverlayDataUrl(
  sourceCanvas: HTMLCanvasElement,
  gains?: { red: number; green: number; blue: number },
): string {
  const out = document.createElement("canvas");
  const size = 360;
  out.width = size;
  out.height = size;
  const ctx = out.getContext("2d");
  if (!ctx) return sourceCanvas.toDataURL("image/jpeg", 0.9);

  // Wycinamy centralny kwadrat 1:1 (zbliżenie makro)
  const sw = sourceCanvas.width;
  const sh = sourceCanvas.height;
  const cropSide = Math.max(32, Math.floor(Math.min(sw, sh) * 0.42));
  const sx = Math.floor((sw - cropSide) / 2);
  const sy = Math.floor((sh - cropSide) / 2);

  ctx.drawImage(sourceCanvas, sx, sy, cropSide, cropSide, 0, 0, size, size);
  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  const gR = gains?.red ?? 1;
  const gG = gains?.green ?? 1;
  const gB = gains?.blue ?? 1;

  const lum = new Float32Array(size * size);
  const bCh = new Float32Array(size * size);
  for (let i = 0, p = 0; i < d.length; i += 4, p++) {
    const r = clamp(d[i] * gR, 0, 255);
    const g = clamp(d[i + 1] * gG, 0, 255);
    const b = clamp(d[i + 2] * gB, 0, 255);
    d[i] = r; d[i + 1] = g; d[i + 2] = b;
    const lab = rgbToLab(r, g, b);
    lum[p] = lab.L;
    bCh[p] = lab.b;
  }

  for (let r = 2; r < size - 2; r++) {
    for (let c = 2; c < size - 2; c++) {
      const p = r * size + c;
      const localMean =
        (lum[p - 2 * size] + lum[p + 2 * size] + lum[p - 2] + lum[p + 2]) * 0.25;
      const delta = lum[p] - localMean;
      const grad = Math.abs(lum[p] - lum[p - 1]) + Math.abs(lum[p] - lum[p - size]);
      if (delta >= 3.8 && grad >= 6.5 && lum[p] > 35) {
        const idx = p * 4;
        if (bCh[p] >= 19) {
          // Złuszczanie łojotokowe / hiperkeratoza ujść — bursztynowy znacznik
          d[idx] = 251;
          d[idx + 1] = 191;
          d[idx + 2] = 36;
        } else {
          // Suche mikropłatki parakeratotyczne (XER) — jasny cyjan kliniczny
          d[idx] = 34;
          d[idx + 1] = 211;
          d[idx + 2] = 238;
        }
      }
    }
  }

  ctx.putImageData(img, 0, 0);
  return out.toDataURL("image/jpeg", 0.92);
}

const ZONE_LABELS_PL: Record<string, string> = {
  forehead: "czoło (strefa T)",
  leftCheek: "lewy policzek",
  rightCheek: "prawy policzek",
  center: "grzbiet i skrzydełka nosa (strefa T)",
  chin: "broda",
};

const ZONE_BOXES: Record<string, { x: number; y: number; w: number; h: number }> = {
  forehead: { x: 0.25, y: 0.12, w: 0.50, h: 0.20 },
  leftCheek: { x: 0.14, y: 0.38, w: 0.24, h: 0.28 },
  rightCheek: { x: 0.62, y: 0.38, w: 0.24, h: 0.28 },
  center: { x: 0.36, y: 0.34, w: 0.28, h: 0.30 },
  chin: { x: 0.30, y: 0.68, w: 0.40, h: 0.18 },
};

function sampleZoneSummary(
  rgba: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
  box: { x: number; y: number; w: number; h: number },
  gR: number,
  gG: number,
  gB: number,
) {
  const x0 = clamp(Math.floor(width * box.x), 0, Math.max(0, width - 4));
  const y0 = clamp(Math.floor(height * box.y), 0, Math.max(0, height - 4));
  const rw = clamp(Math.floor(width * box.w), 4, width - x0);
  const rh = clamp(Math.floor(height * box.h), 4, height - y0);
  const step = Math.max(1, Math.floor(Math.max(rw, rh) / 96));

  const aVals: number[] = [];
  const bVals: number[] = [];
  let sumL = 0, sumA = 0, sumB = 0, sumRG = 0;
  let shineCount = 0, darkPoreCount = 0, shadowPitCount = 0, linearVessels = 0;

  const sw = Math.max(4, Math.floor(rw / step));
  const sh = Math.max(4, Math.floor(rh / step));
  const aGrid = new Float32Array(sw * sh);
  const lGrid = new Float32Array(sw * sh);

  for (let r = 0; r < sh; r++) {
    const sy = y0 + r * step;
    for (let c = 0; c < sw; c++) {
      const sx = x0 + c * step;
      const idx = (sy * width + sx) * 4;
      const rc = clamp(rgba[idx] * gR, 0, 255);
      const gc = clamp(rgba[idx + 1] * gG, 0, 255);
      const bc = clamp(rgba[idx + 2] * gB, 0, 255);
      const lab = rgbToLab(rc, gc, bc);
      const p = r * sw + c;
      aGrid[p] = lab.a;
      lGrid[p] = lab.L;
      if (lab.L >= 18 && lab.L <= 96) {
        aVals.push(lab.a);
        bVals.push(lab.b);
        sumL += lab.L;
        sumA += lab.a;
        sumB += lab.b;
        sumRG += (rc - gc) / (rc + gc + 1);
      }
      if (lab.L >= 82 && Math.hypot(lab.a, lab.b) <= 17) shineCount++;
    }
  }

  for (let r = 1; r < sh - 1; r++) {
    for (let c = 1; c < sw - 1; c++) {
      const p = r * sw + c;
      const locL = (lGrid[p - 1] + lGrid[p + 1] + lGrid[p - sw] + lGrid[p + sw]) * 0.25;
      const dL = locL - lGrid[p];
      if (dL >= 5.5 && dL <= 14) darkPoreCount++;
      else if (dL > 14) shadowPitCount++;

      // Detekcja liniowych pasm naczyniowych (anizotropia osi a*: silny skok w jednym kierunku, ciągłość w prostopadłym)
      const daX = Math.abs(2 * aGrid[p] - aGrid[p - 1] - aGrid[p + 1]);
      const daY = Math.abs(2 * aGrid[p] - aGrid[p - sw] - aGrid[p + sw]);
      if (aGrid[p] >= 14 && Math.max(daX, daY) >= 4.2 && Math.min(daX, daY) <= 2.2) {
        linearVessels++;
      }
    }
  }

  aVals.sort((x, y) => x - y);
  bVals.sort((x, y) => x - y);
  const n = Math.max(1, aVals.length);
  const inner = Math.max(1, (sw - 2) * (sh - 2));

  return {
    LMean: sumL / n,
    aMean: sumA / n,
    bMean: sumB / n,
    aP95: percentile(aVals, 0.95),
    bP95: percentile(bVals, 0.95),
    rgMean: sumRG / n,
    shinePct: (shineCount / (sw * sh)) * 100,
    porePct: (darkPoreCount / inner) * 100,
    scarPitPct: (shadowPitCount / inner) * 100,
    telangiectasiaRatio: linearVessels / inner,
  };
}

/**
 * Przypisuje konkretne procedury medyczne BM Clinic / Bujok Medical do wyznaczonego kodu MySkinCode.
 */
export function getAssignedProceduresForMscCode(
  primary: { phenotype: MscPhenotype; grade: MscGrade },
  secondary: { phenotype: MscPhenotype; grade: MscGrade } | null,
  fillers: "yes" | "no" | null = null,
): {
  procedures: AssignedMedicalProcedure[];
  homeCareRules: string[];
  fillerExclusionApplied: boolean;
} {
  const hasVascularModifier =
    primary.phenotype === "VAS" || secondary?.phenotype === "VAS";
  const hasXerosisBarrierModifier =
    primary.phenotype === "XER" || secondary?.phenotype === "XER";
  const excludePico = fillers === "yes";
  let fillerExclusionApplied = excludePico;

  const procedures: AssignedMedicalProcedure[] = [];
  const homeCareRules: string[] = [];

  // Krok przygotowawczy bariery jeśli współistnieje XER >= G2 przy innym primary
  if (primary.phenotype !== "XER" && secondary?.phenotype === "XER" && (secondary.grade === "G2" || secondary.grade === "G3")) {
    procedures.push({
      stepOrder: 1,
      phaseTitle: "Faza 0 — Restytucja bariery BHL przed zabiegami energetycznymi",
      deviceId: "cap",
      procedureName: "Zimna Plazma Atmosferyczna (CAP — plazmoporacja) + LED PBM 660/850 nm",
      clinicalParameters: "CAP tryb non-invasive 1×/tydz. × 2–3 sesje + LED 660/850 nm (20 min) + okluzja ceramidowa",
      biophysicalMechanism: "Wyciszenie inflammasomu NLRP3 i uszczelnienie TEWL przed włączeniem procedury kierunkowej (reguła R3_XER_BARRIER).",
      clinicLink: "/led",
    });
  }

  const nextStep = () => procedures.length + 1;

  switch (primary.phenotype) {
    case "XER": {
      homeCareRules.push(
        "Ceramidy + cholesterol + WKT w proporcji fizjologicznej 3:1:1 oraz wielocząsteczkowy kwas hialuronowy.",
        "Okluzja lipidowa (np. dimetikon medyczny) wieczorem dla zablokowania TEWL; mycie wyłącznie syndetem pH 4,5–5,5.",
        "Bezwzględny zakaz pełnej ablacji laserowej, agresywnych kwasów AHA i alkoholu denaturowanego.",
      );
      if (primary.grade === "G1") {
        procedures.push(
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 1 — Plazmoporacja i infuzja BHL bez szoku termicznego",
            deviceId: "cap",
            procedureName: "Zimna plazma CAP (plazmoporacja) + infuzja NMF / ceramidów",
            clinicalParameters: "PlasmaPro PS30 (Hyper Plasma, poziom energii 2–3, tryb ciągły) 1×/tydz. × 4 sesje",
            biophysicalMechanism: "Przejściowe rozluźnienie E-kadheryn otwiera kanały hydrofilowe w stratum corneum dla HA i ceramidów bez igieł.",
          },
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 2 — Fotobiomodulacja bariery",
            deviceId: "led",
            procedureName: "LED PBM 660 nm + 850 nm NIR",
            clinicalParameters: "660 nm + 850 nm, 15–20 min, 1×/tydz. × 6 sesji",
            biophysicalMechanism: "Stymulacja fibroblastów i syntezy lipidów naskórkowych bez naruszania warstwy rogowej.",
            clinicLink: "/led",
          },
        );
      } else if (primary.grade === "G2") {
        procedures.push(
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 1 — Kontrolowana mikro-deskwamacja parakeratotyczna",
            deviceId: "tulowy",
            procedureName: "Laser tulowy 1927 nm (sub-ablacja ultra-low) + medyczna okluzja",
            clinicalParameters: "1927 nm, tryb nieinwazyjny / delikatny frakcyjny: 5–8 W, 1,0 ms, 5–8 mJ, odstęp 1,0 mm",
            biophysicalMechanism: "Mechaniczna ewakuacja zalegających korneocytów (przy nieaktywnych korneodesmosomach) z natychmiastową okluzją blokującą TEWL.",
            clinicLink: "/tulowy",
          },
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 2 — Modulacja zapalenia BHL",
            deviceId: "cap",
            procedureName: "CAP non-invasive + LED 630 / 660 / 850 nm",
            clinicalParameters: "CAP 1×/tydz. × 4 + LED 20 min po każdej sesji",
            biophysicalMechanism: "Modulacja immunologiczna bez dysbiozy i odbudowa płaszcza hydrolipidowego.",
            clinicLink: "/led",
          },
        );
      } else {
        procedures.push(
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 1 — Wygaszenie inflammasomu NLRP3",
            deviceId: "cap",
            procedureName: "Zimna Plazma Atmosferyczna (CAP) — protokół barierowy",
            clinicalParameters: "CAP Hyper/Ozone low-energy (poziom 2), 1×/tydz. × 3–4 sesje przed laserem",
            biophysicalMechanism: "Wycisza ukryte mikro-zapalenia (NLRP3) na popękanej barierze bez uszkadzania naskórka.",
          },
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 2 — LADD (Laser-Assisted Drug Delivery) z PRP",
            deviceId: "tulowy",
            procedureName: "Laser tulowy 1927 nm (LADD) + osocze bogatopłytkowe PRP (TGF-β)",
            clinicalParameters: "1927 nm: 5–6 W, 1,0 ms, 5–6 mJ (płytkie mikro-kanaliki ~200 µm) + aplikacja autologicznego PRP + maska chłodząca",
            biophysicalMechanism: "Mikro-kanaliki 1927 nm dostarczają czynniki wzrostu TGF-β bezpośrednio do warstwy podstawnej bez pełnej ablacji.",
            clinicLink: "/tulowy",
          },
        );
      }
      break;
    }

    case "SEB": {
      homeCareRules.push(
        "Oczyszczanie fizjologiczne pH 5,0 + niacynamid 4–5% + kwas salicylowy (BHA 1–2%) strefowo.",
        "Unikać ciężkich, okluzyjnych filtrów na bazie olejów roślinnych (triglicerydy są pożywką dla lipaz Malassezia!).",
        "Przy izotretynoinie doustnej obowiązuje min. 6-miesięczny okres karencji przed procedurami laserowymi.",
      );
      if (primary.grade === "G1") {
        procedures.push(
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 1 — Dekontaminacja biofilmu i odblokowanie ujść mieszków",
            deviceId: "cap",
            procedureName: "Zimna Plazma CAP + LED PBM 470 nm (fotoinaktywacja porfiryn)",
            clinicalParameters: "CAP 1×/tydz. + LED 470 nm (120 W, 15 min) × 4 sesje",
            biophysicalMechanism: "RONS z plazmy oraz światło 470 nm niszczą C. acnes i Malassezia przez wzbudzenie porfiryn bez antybiotyku.",
            clinicLink: "/led",
          },
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 2 — Sub-ablacyjna ewakuacja hiperkeratozy retencyjnej",
            deviceId: "tulowy",
            procedureName: "Laser tulowy 1927 nm (tryb sebostatyczny)",
            clinicalParameters: "1927 nm: 5–8 W, 1,0 ms, 5–8 mJ, odstęp 1,0 mm co 3–4 tyg.",
            biophysicalMechanism: "Odblokowuje zaczopowane ujścia mieszków włosowych (~200 µm) i redukuje PIH (melanin shuttle).",
            clinicLink: "/tulowy",
          },
        );
      } else if (primary.grade === "G2") {
        procedures.push({
          stepOrder: nextStep(),
          phaseTitle: "Etap 1 — Sterylizacja aktywnego zapalenia grudkowo-krostkowego",
          deviceId: hasVascularModifier ? "cap" : "ipl",
          procedureName: hasVascularModifier
            ? "CAP non-invasive + LED 470 / 630 nm (pominięto IPL 430 nm ze względu na oś VAS)"
            : "CAP non-invasive + IPL BM14 filtr 430 nm + LED 470/630 nm",
          clinicalParameters: hasVascularModifier
            ? "CAP + LED 470/630 nm 1×/tydz. × 4–6 sesji z chłodzeniem kontaktowym"
            : "CAP 1×/tydz. + IPL filtr 430 nm × 4 sesje + LED 470/630 nm",
          biophysicalMechanism: "Redukcja aktywności lipaz Malassezia i wygaszenie nacieku okołomieszkowego przed pracą na gruczołach.",
          clinicLink: "/platforma-laserowa",
        });
        if (!excludePico) {
          procedures.push({
            stepOrder: nextStep(),
            phaseTitle: "Etap 2 — Peeling węglowy + koagulacja gruczołów łojowych (obniżenie SER)",
            deviceId: "picoking",
            procedureName: "PicoKing 1064 nm Carbon Peel (Hollywood Peel) + frakcyjny Er:Glass 1550 nm",
            clinicalParameters: "PicoKing 1064 nm Carbon (500–900 mJ, 2–4 Hz) + Tulowy/Er:Glass 1550 nm (8–10 W, 1,0 ms)",
            biophysicalMechanism: "Efekt fotomechaniczny na węglu oczyszcza czopy rogowo-łojowe, a 1550 nm obkurcza termicznie gruczoły łojowe (60–70 °C).",
            clinicLink: "/pico",
          });
        } else {
          fillerExclusionApplied = true;
          procedures.push({
            stepOrder: nextStep(),
            phaseTitle: "Etap 2 — Obniżenie SER bez pikosekundy (bezpieczne przy HA / botoksie)",
            deviceId: "tulowy",
            procedureName: "Laser hybrydowy 1927 / 1550 nm (tryb kontrolujący łojotok)",
            clinicalParameters: "1927/1550 nm non-invasive / frakcyjny: 5–8 W, 1,0 ms, interwał 14–30 dni",
            biophysicalMechanism: "Zastępuje PicoKing przy wypełniaczach — reguluje sebostazę i zwęża pory bez ryzyka fragmentacji implantu HA.",
            clinicLink: "/tulowy",
          });
        }
      } else {
        procedures.push(
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 1 — Wyciszenie biofilmu przed przebudową macierzy (reguła R4)",
            deviceId: "cap",
            procedureName: "CAP + LED 470 / 630 nm (4–6 tygodni przygotowania)",
            clinicalParameters: "1 sesja/tydz. × 4–6 tyg. do pełnego ustąpienia krost zapalnych",
            biophysicalMechanism: "Zapobiega rozsiewowi C. acnes / Malassezia wzdłuż kanałów podczas późniejszej radiofrekwencji mikroigłowej.",
          },
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 2 — Przebudowa blizn i gruczołów łojowych",
            deviceId: "secret",
            procedureName: "Secret 2.0 RF mikroigłowa + frakcyjny Er:Glass 1550 nm / karboksyterapia",
            clinicalParameters: "Secret 2.0 RF (1500–2000 µm, 2/4 MHz) × 3 co 6 tyg. + Er:Glass 1550 nm (10 W / 1,4 ms / 14 mJ)",
            biophysicalMechanism: "Rozrywa włóknik (efekt Bohra CO2 + RF) i wymusza głęboką neokolagenezę bez ryzyka PIH pełnej ablacji.",
            clinicLink: "/secret-2",
          },
        );
      }
      break;
    }

    case "VAS": {
      homeCareRules.push(
        "Kwas azelainowy 10–15%, niacynamid, wąkrota azjatycka, rutyna oraz mineralny SPF 50+ przez cały rok.",
        "Unikać sauny, gorących kąpieli, alkoholu, ostrych przypraw i gwałtownych zmian temperatury przez min. 72 h po zabiegu.",
        "Zakaz zabiegów silnie termicznych przed zamknięciem i stabilizacją reaktywnego łożyska naczyniowego (reguła R2_VAS_THERMAL).",
      );
      if (primary.grade === "G1") {
        procedures.push(
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 1 — Wyciszenie tlenkiem azotu (NO) i fotobiomodulacja 630 nm",
            deviceId: "led",
            procedureName: "CAP low-energy + LED PBM 630 nm",
            clinicalParameters: "LED 630 nm (15–20 min) + CAP Hyper low × 4–6 sesji",
            biophysicalMechanism: "Redukcja neurogennego zapalenia naczyń i rumienia napadowego (PIE / flushing).",
            clinicLink: "/led",
          },
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 2 — Selektywna fototermoliza mikrosieci naczyniowej",
            deviceId: "cl300",
            procedureName: "CL300 Nd:YAG 1064 nm (FRAC3 / sub-ms) lub IPL filtr 560 nm",
            clinicalParameters: "Nd:YAG 1064 nm sub-ms lub IPL 560 nm z ciągłym chłodzeniem kontaktowym (1–2 sesje)",
            biophysicalMechanism: "Selektywnie koaguluje powierzchowną mikrosieć bez globalnego przegrzania tła (brak efektu rebound).",
            clinicLink: "/cl300",
          },
        );
      } else if (primary.grade === "G2") {
        procedures.push(
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 1 — Przygotowanie bariery naczyniowej",
            deviceId: "cap",
            procedureName: "CAP + LED PBM 630 nm",
            clinicalParameters: "1×/tydz. przez 3–4 tygodnie przed zamknięciem naczyń",
            biophysicalMechanism: "Obniża reaktywność śródbłonka i przygotowuje naskórek do energii lasera naczyniowego.",
            clinicLink: "/led",
          },
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 2 — Transmuralne zamykanie teleangiektazji (CL300 Long-Pulse)",
            deviceId: "cl300",
            procedureName: "CL300 Nd:YAG 1064 nm Long-Pulse + chłodzenie szafirowe",
            clinicalParameters: "1064 nm, spot 3–6 mm, impuls 10–30 ms (dopasowany do TRT naczynia), pojedyncze przejście, chłodzenie szafirowe × 2–3 sesje co 6 tyg.",
            biophysicalMechanism: "Impuls milisekundowy zamyka ścianę teleangiektazji bez purpury i bez przegrzania melaniny naskórkowej.",
            clinicLink: "/cl300",
          },
        );
      } else {
        procedures.push(
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 1 — Zamknięcie głównych pni naczyniowych",
            deviceId: "cl300",
            procedureName: "CL300 Nd:YAG 1064 nm Long-Pulse z chłodzeniem szafirowym",
            clinicalParameters: "1064 nm, spot 3–6 mm, impuls 15–40 ms, konserwatywna fluencja z testem plamkowym × 3 sesje",
            biophysicalMechanism: "Eliminuje patologiczny przeciek naczyniowy i stazy żylne w obrębie twarzy.",
            clinicLink: "/cl300",
          },
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 2 — Pogrubienie macierzy ECM fizycznie przykrywającej naczynia",
            deviceId: "tulowy",
            procedureName: "Frakcyjny Er:Glass 1550 nm (parametry naczyniowe obniżone o 20%)",
            clinicalParameters: "1550 nm: 8–9 W, wydłużony impuls 1,2–1,5 ms, odstęp 0,8 mm + LED 850 nm",
            biophysicalMechanism: "Neokolageneza zagęszcza ścieńczałą skórę właściwą, usztywnia łożysko naczyniowe i trwale obniża rumień utrwalony.",
            clinicLink: "/tulowy",
          },
        );
      }
      break;
    }

    case "AGE": {
      homeCareRules.push(
        "Rano antyoksydacja (witamina C 10–15%) + fotoprotekcja SPF 50+; wieczorem retinoid miejscowy (retinal 0,05–0,1%) w dni bez zabiegów + peptydy i ceramidy.",
        " przy współistniejących dyschromiach (wysokie b* / niski kąt ITA°) bezwzględny zakaz ekspozycji UV przez min. 6 tygodni.",
      );
      if (primary.grade === "G1") {
        procedures.push({
          stepOrder: nextStep(),
          phaseTitle: "Etap 1 — Odnowa blasku (specular reflection) i korekta kąta ITA°",
          deviceId: "tulowy",
          procedureName: "Laser tulowy 1927 nm + Nd:YAG 1064 nm PIANO (bulk heating)",
          clinicalParameters: "1927 nm (6–8 W, 1,0 ms, 6–8 mJ) + CL300 1064 nm tryb odmładzający (42–45 °C) × 3–4 sesje",
          biophysicalMechanism: "1927 nm uruchamia melanin shuttle (usuwa drobne dyschromie), a PIANO biostymuluje fibroblasty bez rekonwalescencji.",
          clinicLink: "/tulowy",
        });
      } else if (primary.grade === "G2") {
        procedures.push({
          stepOrder: nextStep(),
          phaseTitle: "Etap 1 — Hybrydowy remodeling kolagenu (HSP47) i wyrównanie kolorytu",
          deviceId: "tulowy",
          procedureName: "Laser hybrydowy frakcyjny 1550 nm + 1927 nm",
          clinicalParameters: "1550 nm (9–10 W, 1,0 ms) + 1927 nm (6–8 W, 1,0 ms), max 2 przejścia co 30–45 dni × 3 sesje",
          biophysicalMechanism: "1550 nm indukuje białko szokowe HSP47 (wymiana kolagenu III → I), a 1927 nm wygładza naskórek i usuwa plamy soczewicowate.",
          clinicLink: "/tulowy",
        });
        if (!excludePico) {
          procedures.push({
            stepOrder: nextStep(),
            phaseTitle: "Etap 2 — Selektywna praca na lentigines / przebarwieniach (oddzielna sesja)",
            deviceId: "picoking",
            procedureName: "PicoKing EL950 Honeycomb 755 nm / punktowo 532 nm",
            clinicalParameters: "Honeycomb 755 nm (600 mJ, 3–6 Hz) lub 532 nm spot 2–4 mm (100–250 mJ) w odstępie ≥ 3 tyg. od RF/frakcji",
            biophysicalMechanism: "Fotomechaniczne rozbicie melaniny (350 ps) bez kumulacji ciepła.",
            clinicLink: "/pico",
          });
        } else {
          fillerExclusionApplied = true;
          procedures.push({
            stepOrder: nextStep(),
            phaseTitle: "Etap 2 — Lifting radiofrekwencją mikroigłową (bezpieczny przy HA / botoksie)",
            deviceId: "secret",
            procedureName: "Secret 2.0 RF microneedling",
            clinicalParameters: "Głębokość 1500–2500 µm, 2/4 MHz × 3 sesje co 6–8 tyg. + LED 850 nm",
            biophysicalMechanism: "Punktowa koagulacja w skórze właściwej napina owal bez fotomechanicznej fragmentacji wypełniacza HA.",
            clinicLink: "/secret-2",
          });
        }
      } else {
        procedures.push(
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 1 — Wektorowy lifting powięzi SMAS",
            deviceId: "hifu_carboxy",
            procedureName: "HIFU (kartridże 4,5 mm SMAS + 3,0 mm) + Secret 2.0 RF (2000–3000 µm)",
            clinicalParameters: "HIFU TCP 65 °C na powięzi SMAS + Secret 2.0 RF w separacji czasowej 4–6 tyg.",
            biophysicalMechanism: "Fizyczne skrócenie włókien powięziowych SMAS i zagęszczenie głębokiej skóry właściwej przy ptozie grawitacyjnej.",
            clinicLink: "/HIFU",
          },
          {
            stepOrder: nextStep(),
            phaseTitle: "Etap 2 — Resurfacing powierzchniowy i konsolidacja",
            deviceId: "tulowy",
            procedureName: "Laser hybrydowy 1550/1927 nm + LED PBM 850 nm NIR",
            clinicalParameters: "Tryb ślizgowy / frakcyjny 6–10 W co 30–45 dni + LED 850 nm między sesjami",
            biophysicalMechanism: "Odnawia ścieńczały naskórek i zamyka proces przebudowy do fazy MSC-REM-G0.",
            clinicLink: "/tulowy",
          },
        );
      }
      break;
    }

    case "OIL": {
      homeCareRules.push(
        "Lekkie emulsje niekomedogenne, niacynamid 5%, kwas salicylowy 1–2% wieczorem na strefę T, lekki SPF 50.",
      );
      if (!excludePico) {
        procedures.push({
          stepOrder: nextStep(),
          phaseTitle: "Etap 1 — Sebostaza i obkurczenie rozszerzonych porów",
          deviceId: "picoking",
          procedureName: "PicoKing EL950 — Carbon Peel (Hollywood Peel 1064 nm) + LED 470 nm",
          clinicalParameters: "Głowica carbon_peel 1064 nm (500–1000 mJ, 2–4 Hz) co 2–3 tyg. × 4 sesje + LED 470 nm",
          biophysicalMechanism: " Odparowanie lotionu węglowego oczyszcza ujścia gruczołów łojowych, reguluje sebum i prewencyjnie hamuje kolonizację Malassezia.",
          clinicLink: "/pico",
        });
      } else {
        fillerExclusionApplied = true;
        procedures.push({
          stepOrder: nextStep(),
          phaseTitle: "Etap 1 — Sebostaza nieinwazyjna (bezpieczna przy HA / botoksie)",
          deviceId: "tulowy",
          procedureName: "Laser tulowo-erbowy 1927/1550 nm (tryb nieinwazyjny kontroli sebum) + LED 470 nm",
          clinicalParameters: "5 W, 1,0 ms, 5 mJ, dystans 1,0 mm co 10–14 dni × 6 sesji",
          biophysicalMechanism: "Reguluje aktywność gruczołów łojowych i zwęża pory bez impulsu pikosekundowego.",
          clinicLink: "/tulowy",
        });
      }
      break;
    }

    case "MIX": {
      homeCareRules.push(
        "Pielęgnacja ściśle strefowa: strefa T — lekki niacynamid + BHA 1–2%; policzki — krem barierowy z ceramidami i skwalanem.",
      );
      procedures.push(
        {
          stepOrder: nextStep(),
          phaseTitle: "Etap 1 — Terapia strefowa (sebostaza strefy T + plazmoporacja policzków)",
          deviceId: "tulowy",
          procedureName: "Laser tulowy 1927 nm (strefa T) + CAP plazmoporacja ceramidowa (policzki)",
          clinicalParameters: "Strefa T: 1927 nm 5–6 W / 1 ms; Policzki: CAP non-invasive + ampułka ceramidowa + LED 630/660 nm full-face",
          biophysicalMechanism: "Równoczesna normalizacja łojotoku środkowej części twarzy i uszczelnienie suchej bariery na policzkach.",
          clinicLink: "/tulowy",
        },
      );
      break;
    }

    case "CIC": {
      homeCareRules.push(
        "Łagodne mycie, niacynamid 5%, kwas azelainowy na PIE/PIH w dnie blizn, miejscowy retinoid w fazie przebudowy (zakaz izotretynoiny doustnej!) + SPF 50+.",
      );
      procedures.push(
        {
          stepOrder: nextStep(),
          phaseTitle: "Etap 1 — Przygotowanie tkanki i rozluźnienie zrostów",
          deviceId: "cap",
          procedureName: "Zimna Plazma CAP + karboksyterapia śródskórna pod blizny",
          clinicalParameters: "CAP × 3–4 sesje + depozyty CO2 pod dno blizn zanikowych (rolling / boxcar)",
          biophysicalMechanism: "Modulacja metaloproteinaz (MMP), wygaszenie PIE oraz mechaniczne podcięcie włóknika z efektem Bohra.",
        },
        {
          stepOrder: nextStep(),
          phaseTitle: "Etap 2 — Głęboka przebudowa kolagenu w dnie blizn",
          deviceId: "secret",
          procedureName: "Secret 2.0 RF mikroigłowa (SmartCure) + frakcyjny Er:Glass 1550 nm",
          clinicalParameters:
            primary.grade === "G3"
              ? "Secret 2.0 RF 2000–3000 µm × 4 co 6–8 tyg. + Er:Glass 1550 nm (10 W, 1,4 ms, 14 mJ, odstęp 0,5 mm)"
              : "Secret 2.0 RF 1000–1500 µm × 3 co 6 tyg. + Er:Glass 1550 nm (10 W, 1,0 ms, 10 mJ, odstęp 0,8 mm)",
          biophysicalMechanism: "Koagulacja frakcyjna na głębokości 1,0–3,0 mm wymusza przebudowę macierzy bez długiej rekonwalescencji.",
          clinicLink: "/secret-2",
        },
      );
      break;
    }

    case "NOR":
    case "REM":
    default: {
      homeCareRules.push(
        "Faza równowagi / utrzymania rezultatu (MSC-NOR-G0 / MSC-REM-G0): delikatne oczyszczanie, ceramidy, witamina C 5–10%, codzienna fotoprotekcja SPF 50+.",
        primary.phenotype === "REM"
          ? "Przez 4–6 tygodni po zakończeniu serii zabiegowej nie włączaj silnych retinoidów ani kwasów złuszczających."
          : "Priorytetem jest ochrona bariery BHL i fotoprewencja — zabiegi ablacyjne nie mają uzasadnienia klinicznego.",
      );
      procedures.push({
        stepOrder: nextStep(),
        phaseTitle: "Protokół podtrzymujący (Maintenance)",
        deviceId: "led",
        procedureName: "LED PBM 660 nm + 850 nm NIR (biostymulacja podtrzymująca)",
        clinicalParameters: "660/850 nm, 20 min, 1 sesja co 3–4 tygodnie",
        biophysicalMechanism: "Podtrzymuje aktywność mitochondrialną fibroblastów i szczelność bariery hydrolipidowej bez stresu termicznego.",
        clinicLink: "/led",
      });
      break;
    }
  }

  // Jeśli secondary = VAS, dopisujemy jawny modyfikator naczyniowy do wszystkich kroków termicznych
  if (secondary?.phenotype === "VAS") {
    homeCareRules.unshift(
      `MODYFIKATOR ${secondary.phenotype}-${secondary.grade}: przy każdym kroku laserowym obowiązuje ciągłe chłodzenie szafirowe/kontaktowe, redukcja mocy o 20–30% i wydłużony czas impulsu.`,
    );
  }
  if (excludePico) {
    homeCareRules.unshift(
      "WYWIAD HA / BOTOKS = TAK: wykluczono laser pikosekundowy (ryzyko fragmentacji i spływu implantu HA oraz dezaktywacji toksyny botulinowej); bezpieczne technologie warstwowe: Laser tulowy 1927 nm (~0,1–0,3 mm), Secret 2.0 RF, HIFU SMAS.",
    );
  }
  if (hasXerosisBarrierModifier && primary.phenotype !== "XER") {
    homeCareRules.unshift(
      "MODYFIKATOR BARIEROWY (XER): po każdej sesji obowiązkowa medyczna maska chłodząca i okluzja ceramidowa blokująca TEWL.",
    );
  }

  return { procedures, homeCareRules, fillerExclusionApplied };
}

/**
 * Główna funkcja: konfrontuje obraz główny + zbliżenie makro skóry z 3 podstawowymi parametrami
 * autorskiego systemu MySkinCode (MSC-MATRIX) oraz checklistą kliniczną.
 */
export function computeOpticalMscConfrontation(input: {
  overviewRgba: Uint8ClampedArray | Uint8Array;
  overviewWidth: number;
  overviewHeight: number;
  macroRgba?: Uint8ClampedArray | Uint8Array | null;
  macroWidth?: number;
  macroHeight?: number;
  calibration?: WhiteCardCalibration | null;
  checklist?: ChecklistConfrontationInput;
}): OpticalMscConfrontationResult {
  const cal = input.calibration ?? null;
  const gR = cal?.gains.red ?? 1;
  const gG = cal?.gains.green ?? 1;
  const gB = cal?.gains.blue ?? 1;

  // 1. Próbkowanie 5 stref twarzy z obrazu głównego
  const zones = {
    forehead: sampleZoneSummary(input.overviewRgba, input.overviewWidth, input.overviewHeight, ZONE_BOXES.forehead, gR, gG, gB),
    leftCheek: sampleZoneSummary(input.overviewRgba, input.overviewWidth, input.overviewHeight, ZONE_BOXES.leftCheek, gR, gG, gB),
    rightCheek: sampleZoneSummary(input.overviewRgba, input.overviewWidth, input.overviewHeight, ZONE_BOXES.rightCheek, gR, gG, gB),
    center: sampleZoneSummary(input.overviewRgba, input.overviewWidth, input.overviewHeight, ZONE_BOXES.center, gR, gG, gB),
    chin: sampleZoneSummary(input.overviewRgba, input.overviewWidth, input.overviewHeight, ZONE_BOXES.chin, gR, gG, gB),
  };

  // 2. PARAMETR 1 — Keratynizacja / złuszczanie / suchość (z dedykowanego zbliżenia makro albo centralnego wycinka policzka/centrum 1:1)
  const hasDedicatedMacroShot = Boolean(input.macroRgba && input.macroWidth && input.macroHeight);
  const macroMetrics = hasDedicatedMacroShot
    ? analyzeMacroKeratinizationRgba(input.macroRgba!, input.macroWidth!, input.macroHeight!, {
        gains: { red: gR, green: gG, blue: gB },
        fromDedicatedMacroShot: true,
      })
    : analyzeMacroKeratinizationRgba(input.overviewRgba, input.overviewWidth, input.overviewHeight, {
        gains: { red: gR, green: gG, blue: gB },
        fromDedicatedMacroShot: false,
      });

  // 3. PARAMETR 2 — Oś Naczyniowa / Rumień (CIELAB a*, a*_p95, teleangiektazje)
  const zoneEntries = Object.entries(zones);
  let peakZoneKey = "leftCheek";
  let peakAP95 = -999;
  for (const [k, z] of zoneEntries) {
    if (z.aP95 > peakAP95) {
      peakAP95 = z.aP95;
      peakZoneKey = k;
    }
  }
  const meanA =
    (zones.leftCheek.aMean + zones.rightCheek.aMean + zones.center.aMean + zones.forehead.aMean + zones.chin.aMean) / 5;
  const meanRG =
    (zones.leftCheek.rgMean + zones.rightCheek.rgMean + zones.center.rgMean) / 3;
  const maxTelang = Math.max(zones.leftCheek.telangiectasiaRatio, zones.rightCheek.telangiectasiaRatio, zones.center.telangiectasiaRatio);

  const vascularScore = round1(
    clamp(
      0.50 * clamp(((peakAP95 - 9) / 22) * 100, 0, 100) +
        0.30 * clamp(((meanA - 5) / 16) * 100, 0, 100) +
        0.20 * clamp((maxTelang / 0.22) * 100, 0, 100),
      0,
      100,
    ),
  );

  let estimatedCea: 0 | 1 | 2 | 3 | 4 = 0;
  if (vascularScore >= 78 || peakAP95 >= 29) estimatedCea = 4;
  else if (vascularScore >= 58 || peakAP95 >= 24) estimatedCea = 3;
  else if (vascularScore >= 40 || peakAP95 >= 19.5) estimatedCea = 2;
  else if (vascularScore >= 22 || peakAP95 >= 14.5) estimatedCea = 1;

  let vascularGrade: MscGrade = "G0";
  if (estimatedCea >= 3 && vascularScore >= 68) vascularGrade = "G3";
  else if (estimatedCea >= 2 || (peakAP95 >= 20 && maxTelang >= 0.14)) vascularGrade = "G2";
  else if (estimatedCea >= 1) vascularGrade = "G1";

  // 4. PARAMETR 3 — Struktura, Sebum/Pory i Dyschromia (b*, ITA°, relief blizn/zmarszczek, strefa T vs policzki)
  const tZoneShine = Math.max(zones.forehead.shinePct, zones.center.shinePct, zones.chin.shinePct);
  const cheekShine = 0.5 * (zones.leftCheek.shinePct + zones.rightCheek.shinePct);
  const maxPorePct = Math.max(zones.center.porePct, zones.forehead.porePct, zones.leftCheek.porePct, zones.rightCheek.porePct);
  const sebumPoreScore = round1(
    clamp(0.55 * clamp((tZoneShine / 8.5) * 100, 0, 100) + 0.45 * clamp((maxPorePct / 14) * 100, 0, 100), 0, 100),
  );

  const meanL = (zones.leftCheek.LMean + zones.rightCheek.LMean + zones.forehead.LMean) / 3;
  const meanB = (zones.leftCheek.bMean + zones.rightCheek.bMean + zones.forehead.bMean) / 3;
  const maxBP95 = Math.max(zones.leftCheek.bP95, zones.rightCheek.bP95, zones.forehead.bP95);
  const itaAngleDeg = round1((Math.atan2(meanL - 50, Math.max(0.5, meanB)) * 180) / Math.PI);
  const bSpread = Math.max(0, maxBP95 - meanB);
  const dyschromiaScore = round1(
    clamp(0.6 * clamp(((bSpread - 3.5) / 12) * 100, 0, 100) + 0.4 * clamp(((maxBP95 - 16) / 18) * 100, 0, 100), 0, 100),
  );

  const maxScarPit = Math.max(zones.leftCheek.scarPitPct, zones.rightCheek.scarPitPct, zones.chin.scarPitPct, zones.forehead.scarPitPct);
  const scarWrinkleReliefScore = round1(clamp((maxScarPit / 6.5) * 100, 0, 100));
  const zonalTvsCheekDelta = round1(tZoneShine - cheekShine);

  const structureScore = round1(Math.max(sebumPoreScore, dyschromiaScore, scarWrinkleReliefScore));
  let structureGrade: MscGrade = "G0";
  if (structureScore >= 68) structureGrade = "G3";
  else if (structureScore >= 40) structureGrade = "G2";
  else if (structureScore >= 20) structureGrade = "G1";

  let dominantSubAxis: ThreeMscParameters["structure"]["dominantSubAxis"] = "balanced";
  if (structureScore >= 20) {
    if (scarWrinkleReliefScore >= sebumPoreScore && scarWrinkleReliefScore >= dyschromiaScore && scarWrinkleReliefScore >= 32) {
      dominantSubAxis = "scars_matrix";
    } else if (sebumPoreScore >= dyschromiaScore) {
      dominantSubAxis = "sebum_pores";
    } else {
      dominantSubAxis = "dyschromia_ageing";
    }
  }

  // 5. Konfrontacja 3 parametrów obrazu z checklistą objawów → wyznaczenie kodu MySkinCode
  const cl = input.checklist ?? {};
  const objawySet = new Set((cl.objawy ?? []).map((s) => s.toLowerCase()));
  const confrontationFindings: string[] = [];

  // Uwzględnienie silnych sygnałów klinicznych z wywiadu przy konfrontacji z obrazem
  const ageNum = cl.wiek ?? 0;
  const ceaReported = cl.rumienCEA ?? 0;
  const effectiveVascularScore = Math.max(vascularScore, ceaReported * 21);
  const effectiveVascularGrade: MscGrade =
    ceaReported >= 4
      ? "G3"
      : ceaReported === 3 && vascularGrade === "G1"
        ? "G2"
        : vascularGrade;

  // Wybór kandydata PRIMARY i SECONDARY spośród osi MSC-MATRIX
  const candidates: Array<{ phenotype: MscPhenotype; score: number; grade: MscGrade; reason: string }> = [];

  // Kandydat XER vs SEB z Parametru 1 (Keratynizacja / Złuszczanie)
  if (macroMetrics.keratinizationIndex >= 20 || objawySet.has("łuszczenie") || objawySet.has("szorstkość") || objawySet.has("ściągnięcie")) {
    if (
      macroMetrics.scaleMorphology === "tluste_lojotokowe" ||
      (sebumPoreScore >= 36 && (macroMetrics.keratinizationIndex >= 22 || effectiveVascularScore >= 32 || objawySet.has("grudki") || objawySet.has("krosty")))
    ) {
      const sebScore = Math.max(macroMetrics.keratinizationIndex, sebumPoreScore) + (objawySet.has("grudki") || objawySet.has("krosty") ? 14 : 6);
      const sebGrade: MscGrade = sebScore >= 68 ? "G3" : sebScore >= 40 ? "G2" : "G1";
      candidates.push({
        phenotype: "SEB",
        score: sebScore,
        grade: sebGrade,
        reason: `Zbliżenie makro wykazuje hiperkeratozę/złuszczanie (${macroMetrics.desquamationFlakePct}% mikropłatków) współistniejące z aktywnością łojową (SER ${sebumPoreScore}/100) — odróżnia to SEB od zwykłej cery tłustej (OIL).`,
      });
    } else {
      const xerScore = Math.max(
        macroMetrics.keratinizationIndex,
        objawySet.has("łuszczenie") || objawySet.has("ściągnięcie") ? 42 : 0,
      );
      const xerGrade: MscGrade =
        macroMetrics.grade !== "G0" ? macroMetrics.grade : xerScore >= 40 ? "G2" : "G1";
      candidates.push({
        phenotype: "XER",
        score: xerScore,
        grade: xerGrade,
        reason: `Zbliżenie makro wykazuje suchą keratynizację (${macroMetrics.keratinizationIndex}/100, GLCM contrast ${macroMetrics.glcmContrast}, jednorodność ${macroMetrics.glcmHomogeneity}, L*=${macroMetrics.meanLStar}) przy niskim filmie łojowym (${macroMetrics.sebumSpecularPct}%) → uszkodzenie BHL / wzrost TEWL.`,
      });
    }
  }

  // Kandydat VAS z Parametru 2
  if (effectiveVascularScore >= 24 || objawySet.has("teleangiektazje") || objawySet.has("flushing")) {
    const vasG: MscGrade =
      effectiveVascularGrade !== "G0" ? effectiveVascularGrade : effectiveVascularScore >= 45 ? "G2" : "G1";
    candidates.push({
      phenotype: "VAS",
      score: effectiveVascularScore + (objawySet.has("teleangiektazje") ? 8 : 0),
      grade: vasG,
      reason: `Oś naczyniowa rejestruje CIELAB a*_p95=${round1(peakAP95)} w strefie „${ZONE_LABELS_PL[peakZoneKey]}" (CEA≈${estimatedCea}, wskaźnik liniowych teleangiektazji ${(maxTelang * 100).toFixed(1)}%).`,
    });
  }

  // Kandydaci z Parametru 3: CIC, AGE, OIL, MIX
  if (scarWrinkleReliefScore >= 38 && ageNum < 44 && !objawySet.has("wiotkość")) {
    const cicG: MscGrade = scarWrinkleReliefScore >= 68 ? "G3" : scarWrinkleReliefScore >= 45 ? "G2" : "G1";
    candidates.push({
      phenotype: "CIC",
      score: scarWrinkleReliefScore,
      grade: cicG,
      reason: `Wysoki mikro-relief cieni strukturalnych (${scarWrinkleReliefScore}/100) wskazuje na architektoniczne zagłębienia / blizny.`,
    });
  }

  if (ageNum >= 40 || dyschromiaScore >= 36 || objawySet.has("wiotkość") || objawySet.has("zmarszczki statyczne") || objawySet.has("przebarwienia")) {
    const ageScore = Math.max(dyschromiaScore, scarWrinkleReliefScore * 0.85) + (ageNum >= 42 ? 12 : 0) + (objawySet.has("wiotkość") ? 12 : 0);
    if (ageScore >= 26) {
      const ageG: MscGrade = ageScore >= 68 ? "G3" : ageScore >= 42 ? "G2" : "G1";
      candidates.push({
        phenotype: "AGE",
        score: ageScore,
        grade: ageG,
        reason: `Oś fotostarzenia i dyschromii wykazuje b*_p95=${round1(maxBP95)} (kąt ITA°=${itaAngleDeg}°, dyschromia ${dyschromiaScore}/100).`,
      });
    }
  }

  if (sebumPoreScore >= 28 && macroMetrics.keratinizationIndex < 24 && effectiveVascularScore < 34) {
    if (zonalTvsCheekDelta >= 2.2 && macroMetrics.keratinizationIndex >= 14) {
      candidates.push({
        phenotype: "MIX",
        score: sebumPoreScore + 5,
        grade: sebumPoreScore >= 48 ? "G2" : "G1",
        reason: `Wyraźny gradient strefowy: połysk strefy T przewyższa policzki o +${zonalTvsCheekDelta}% przy subtelnym przesuszeniu obwodowym.`,
      });
    } else {
      candidates.push({
        phenotype: "OIL",
        score: sebumPoreScore,
        grade: sebumPoreScore >= 65 ? "G3" : sebumPoreScore >= 40 ? "G2" : "G1",
        reason: `Podwyższony połysk sebum i widoczność porów (${sebumPoreScore}/100) bez złuszczania i bez komponenty zapalnej.`,
      });
    }
  }

  candidates.sort((a, b) => b.score - a.score);

  let primaryPheno: MscPhenotype = "NOR";
  let primaryGrade: MscGrade = "G0";
  let secondarySpec: { phenotype: MscPhenotype; grade: MscGrade } | null = null;

  if (candidates.length > 0 && candidates[0].score >= 22) {
    primaryPheno = candidates[0].phenotype;
    primaryGrade = candidates[0].grade;
    confrontationFindings.push(`Oś wiodąca (${primaryPheno}-${primaryGrade}): ${candidates[0].reason}`);

    const runnerUp = candidates.find((c) => c.phenotype !== primaryPheno && c.score >= 25);
    if (runnerUp && primaryPheno !== "NOR") {
      secondarySpec = { phenotype: runnerUp.phenotype, grade: runnerUp.grade };
      confrontationFindings.push(
        `Oś współistniejąca (${runnerUp.phenotype}-${runnerUp.grade}): ${runnerUp.reason}`,
      );
    }
  } else {
    confrontationFindings.push(
      "Wszystkie 3 parametry optyczne mieszczą się w granicach równowagi fizjologicznej (niska keratynizacja, brak rumienia patologicznego i jednorodna struktura) → kod bazowy MSC-NOR-G0.",
    );
  }

  // Konfrontacja rozbieżności między obrazem z aparatu a deklaracją w formularzu
  if (macroMetrics.keratinizationIndex >= 35 && !objawySet.has("łuszczenie") && !objawySet.has("szorstkość")) {
    confrontationFindings.push(
      `Konfrontacja makro vs wywiad: pacjentka nie zaznaczyła łuszczenia, lecz zbliżenie makro ujawniło subkliniczną deskwamację (${macroMetrics.desquamationFlakePct}% mikropłatków, GLCM=${macroMetrics.glcmContrast}) — uwzględniono ochronę BHL w kodzie i procedurach.`,
    );
  } else if (macroMetrics.keratinizationIndex < 18 && (objawySet.has("łuszczenie") || objawySet.has("szorstkość"))) {
    confrontationFindings.push(
      hasDedicatedMacroShot
        ? "Konfrontacja makro vs wywiad: zgłoszono subiektywną szorstkość/ściągnięcie przy umiarkowanym obrazie łusek — wczesny sygnał wzrostu TEWL (prodrom XER)."
        : "Wskazówka akwizycji: zgłoszono łuszczenie — wykonaj dedykowane zdjęcie w kroku „Zbliżenie MAKRO (8–15 cm)”, aby uchwycić drobne korneocyty w pełnej rozdzielczości.",
    );
  }

  if (Math.abs(estimatedCea - ceaReported) >= 2 && cl.rumienCEA !== undefined) {
    confrontationFindings.push(
      `Konfrontacja naczyniowa: aparat odczytał a*_p95=${round1(peakAP95)} (CEA≈${estimatedCea}), podczas gdy w skali klinicznej zaznaczono CEA=${ceaReported} — uwzględniono wyższy próg bezpieczeństwa naczyniowego.`,
    );
  }

  // Walidacja składni przez oficjalny parser MSC-MATRIX
  const rawCandidate = secondarySpec
    ? `MSC-${primaryPheno}-${primaryGrade}/${secondarySpec.phenotype}-${secondarySpec.grade}`
    : `MSC-${primaryPheno}-${primaryGrade}`;
  const parsed = parseMscCode(rawCandidate);
  const canonicalCode = parsed.ok ? parsed.code.canonical : `MSC-${primaryPheno}-${primaryGrade === "G0" && primaryPheno !== "NOR" && primaryPheno !== "REM" ? "G1" : primaryGrade}`;

  const { procedures, homeCareRules, fillerExclusionApplied } = getAssignedProceduresForMscCode(
    { phenotype: primaryPheno, grade: primaryGrade },
    secondarySpec,
    cl.fillers ?? null,
  );

  // Walidacja bezpieczeństwa kombinacji urządzeń przez oficjalny silnik reguł R1–R7
  const planForValidation = {
    primary: { phenotype: primaryPheno, grade: primaryGrade },
    secondary: secondarySpec,
    devicePlan: procedures
      .filter((p) => p.deviceId !== "hifu_carboxy" && p.deviceId !== "tulowy")
      .map((p) => ({
        deviceId: p.deviceId,
        deviceName: p.procedureName,
        rationale: p.biophysicalMechanism,
        parameters: p.clinicalParameters,
      })),
  };
  const safetyWarnings = validateMscPlan(planForValidation);

  const confidenceBase = 0.68 + (cal ? 0.14 : 0) + (hasDedicatedMacroShot ? 0.12 : 0);
  const confidence = round2(clamp(confidenceBase, 0.55, 0.96));

  const threeParameters: ThreeMscParameters = {
    keratinization: {
      id: "KER",
      title: "1. Keratynizacja, złuszczanie i suchość (BHL)",
      subtitle: "Zbliżenie makro naskórka · GLCM + gęstość łusek + L*",
      score: macroMetrics.keratinizationIndex,
      grade: macroMetrics.grade,
      statusLabel: macroMetrics.scaleLabelPl,
      metrics: macroMetrics,
      clinicalInterpretation: macroMetrics.tewlBarrierLabel,
    },
    vascular: {
      id: "VAS",
      title: "2. Reaktywność naczyniowa i rumień (CEA / a*)",
      subtitle: "Kalibrowana oś hemoglobiny CIELAB a* + teleangiektazje",
      score: vascularScore,
      grade: vascularGrade,
      statusLabel:
        vascularGrade === "G0"
          ? "Łożysko naczyniowe wyciszone (CEA 0)"
          : `Rumień kliniczny CEA ≈ ${estimatedCea} (${ZONE_LABELS_PL[peakZoneKey]})`,
      labAMean: round1(meanA),
      labAP95: round1(peakAP95),
      rgIndex: round2(meanRG),
      telangiectasiaRatio: round2(maxTelang),
      estimatedCea,
      peakZonePl: ZONE_LABELS_PL[peakZoneKey],
      clinicalInterpretation:
        vascularGrade === "G0"
          ? "Brak cech wazodylatacji wymagających ograniczenia energii termicznej."
          : "Wykryto aktywny chromofor oksyhemoglobiny — wskazane chłodzenie szafirowe i kontrola TRT naczyń.",
    },
    structure: {
      id: "STR",
      title: "3. Struktura macierzy, sebum/pory i dyschromia",
      subtitle: "SER (połysk łojowy) · kąt pigmentacji ITA° / b* · mikro-relief blizn",
      score: structureScore,
      grade: structureGrade,
      statusLabel:
        dominantSubAxis === "sebum_pores"
          ? `Dominuje aktywność gruczołów łojowych i porów (${sebumPoreScore}/100)`
          : dominantSubAxis === "dyschromia_ageing"
            ? `Dominuje dyschromia melaninowa / fotostarzenie (${dyschromiaScore}/100, ITA° ${itaAngleDeg}°)`
            : dominantSubAxis === "scars_matrix"
              ? `Dominują defekty architektoniczne macierzy / blizny (${scarWrinkleReliefScore}/100)`
              : "Jednorodny koloryt i architektura skóry właściwej",
      dominantSubAxis,
      sebumPoreScore,
      dyschromiaScore,
      scarWrinkleReliefScore,
      labBMean: round1(meanB),
      labBP95: round1(maxBP95),
      itaAngleDeg,
      zonalTvsCheekDelta,
      clinicalInterpretation:
        dominantSubAxis === "sebum_pores"
          ? "Wskazana redukcja SER i oczyszczenie ujść mieszków (1927 nm / Hollywood Peel / 1550 nm)."
          : dominantSubAxis === "dyschromia_ageing"
            ? "Wskazany melanin shuttle (1927 nm) oraz remodeling kolagenu HSP47 (1550 nm / RF)."
            : dominantSubAxis === "scars_matrix"
              ? "Wskazana przebudowa kolagenu w dnie zagłębień (Secret 2.0 RF / Er:Glass 1550 nm)."
              : "Struktura skóry właściwej nie wymaga agresywnego remodelingu.",
    },
  };

  return {
    code: canonicalCode,
    primary: {
      phenotype: primaryPheno,
      grade: primaryGrade,
      plLabel: MSC_PHENOTYPE_CATALOG[primaryPheno].plLabel,
      gradeLabel: MSC_GRADE_CATALOG[primaryGrade].plLabel,
    },
    secondary: secondarySpec
      ? {
          phenotype: secondarySpec.phenotype,
          grade: secondarySpec.grade,
          plLabel: MSC_PHENOTYPE_CATALOG[secondarySpec.phenotype].plLabel,
          gradeLabel: MSC_GRADE_CATALOG[secondarySpec.grade].plLabel,
        }
      : null,
    confidence,
    calibratedWithWhiteCard: Boolean(cal),
    calibrationSummary: cal
      ? cal.summary
      : "Brak aktywnej kalibracji białą kartką — wykonaj pomiar białej kartki w jednorodnym oświetleniu gabinetowym, aby uniezależnić odczyt rumienia (a*) i pigmentacji (b*) od barwy lampy.",
    hasDedicatedMacroShot,
    threeParameters,
    confrontationFindings,
    assignedProcedures: procedures,
    homeCareBarrierRules: homeCareRules,
    safetyWarnings,
    fillerExclusionApplied,
  };
}
