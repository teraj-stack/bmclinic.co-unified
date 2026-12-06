/**
 * Pure comparison algorithm for patient history — Faza 1 + Quantitative ROI Pixel Metrics.
 *
 * Takes two skin-analysis snapshots (parsed `analysisJson` from a
 * `consultationShares` row) and produces a structured delta describing what
 * changed between the visits, combining:
 *   - Quantitative pixel-level ROI deltas (`pixelMetricChanges`: erythema index
 *     from CIELAB a* + (R-G)/(R+G), and micro-texture/pore roughness index)
 *   - Qualitative LLM characteristic shifts (`characteristicChanges`)
 *
 * Deliberately free of DB / network / date-library dependencies. Every
 * function here is pure and individually unit-testable.
 */

import type { SkinPixelMetrics } from "./skinPixelMetrics";

export type { SkinPixelMetrics };

// ---------------------------------------------------------------------------
// Structural types mirroring the persisted analysis payload.
//
// Kept LOOSE so we can parse arbitrary versions of analysisJson without
// breaking when the schema evolves. Everything we actually need is extracted
// defensively with narrowing helpers.
// ---------------------------------------------------------------------------

export type ObservedCharacteristicSeverity = "low" | "medium" | "high";

export type AnalysisCharacteristicSnapshot = {
  key: string;
  label?: string;
  severity: ObservedCharacteristicSeverity;
  zone?: string;
  evidence?: string;
};

export type AnalysisAdvancedTreatmentSnapshot = {
  key: string;
  label?: string;
};

export type SkinAnalysisSnapshot = {
  skinType: string;
  confidence: number;
  summary?: string;
  observedCharacteristics?: AnalysisCharacteristicSnapshot[];
  advancedTreatments?: AnalysisAdvancedTreatmentSnapshot[];
  pixelMetrics?: SkinPixelMetrics | null;
};

// ---------------------------------------------------------------------------
// Output types
// ---------------------------------------------------------------------------

export type CharacteristicIdentity = { key: string; zone: string };

export type CharacteristicSeverityShift = {
  identity: CharacteristicIdentity;
  before: ObservedCharacteristicSeverity;
  after: ObservedCharacteristicSeverity;
  /** `-1 | +1 | +2` etc. — signed distance on the ordinal severity scale. */
  severityDelta: number;
  label: string | undefined;
};

export type CharacteristicAppearance = {
  identity: CharacteristicIdentity;
  severity: ObservedCharacteristicSeverity;
  label: string | undefined;
};

export type CharacteristicChanges = {
  appeared: CharacteristicAppearance[];
  disappeared: CharacteristicAppearance[];
  severityShifted: CharacteristicSeverityShift[];
};

export type AdvancedTreatmentChanges = {
  added: Array<{ key: string; label: string | undefined }>;
  removed: Array<{ key: string; label: string | undefined }>;
};

export type PixelMetricTrend = "improved" | "worsened" | "stable";

export type PixelMetricChanges = {
  before: SkinPixelMetrics;
  after: SkinPixelMetrics;
  /** Signed difference `after.erythemaIndex - before.erythemaIndex` (negative = improvement). */
  erythemaDelta: number;
  /** Signed percentage change relative to `before.erythemaIndex`. */
  erythemaPctChange: number | null;
  /** Signed change in raw CIELAB a* (`after.labAStar - before.labAStar`). */
  labAStarDelta: number;
  /** Signed difference `after.textureIndex - before.textureIndex` (negative = smoother skin). */
  textureDelta: number;
  /** Signed percentage change relative to `before.textureIndex`. */
  texturePctChange: number | null;
  erythemaTrend: PixelMetricTrend;
  textureTrend: PixelMetricTrend;
  /** True when one capture used MySkinCode Color Card calibration and the other did not. */
  colorCalibrationMismatch: boolean;
};

export type SkinAnalysisComparison = {
  skinTypeChange: { from: string; to: string } | null;
  characteristicChanges: CharacteristicChanges;
  pixelMetricChanges: PixelMetricChanges | null;
  confidenceDelta: number;
  timeBetweenDays: number | null;
  advancedTreatmentChanges: AdvancedTreatmentChanges;
  humanSummary: string;
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const SEVERITY_SCALE: Record<ObservedCharacteristicSeverity, number> = {
  low: 0,
  medium: 1,
  high: 2,
};

const PIXEL_TREND_ABS_THRESHOLD = 3.0;
const PIXEL_TREND_PCT_THRESHOLD = 5.0;

const normalizeZone = (zone: string | undefined): string =>
  zone && zone.trim().length > 0 ? zone.trim() : "unknown";

const identityKey = (key: string, zone: string | undefined): string =>
  `${key}::${normalizeZone(zone)}`;

/** Round to 2 decimal places for stable test assertions. */
const round2 = (value: number): number => Math.round(value * 100) / 100;

function computePctChange(beforeVal: number, afterVal: number): number | null {
  if (!Number.isFinite(beforeVal) || Math.abs(beforeVal) < 0.01) return null;
  return round2(((afterVal - beforeVal) / beforeVal) * 100);
}

function classifyReductionTrend(delta: number, pctChange: number | null): PixelMetricTrend {
  const significantAbs = Math.abs(delta) >= PIXEL_TREND_ABS_THRESHOLD;
  const significantPct = pctChange !== null && Math.abs(pctChange) >= PIXEL_TREND_PCT_THRESHOLD;
  if (!significantAbs && !significantPct) return "stable";
  return delta < 0 ? "improved" : "worsened";
}

function diffPixelMetrics(
  before: SkinPixelMetrics | null | undefined,
  after: SkinPixelMetrics | null | undefined,
): PixelMetricChanges | null {
  if (!before || !after) return null;
  const erythemaDelta = round2(after.erythemaIndex - before.erythemaIndex);
  const erythemaPctChange = computePctChange(before.erythemaIndex, after.erythemaIndex);
  const labAStarDelta = round2(after.labAStar - before.labAStar);
  const textureDelta = round2(after.textureIndex - before.textureIndex);
  const texturePctChange = computePctChange(before.textureIndex, after.textureIndex);

  return {
    before,
    after,
    erythemaDelta,
    erythemaPctChange,
    labAStarDelta,
    textureDelta,
    texturePctChange,
    erythemaTrend: classifyReductionTrend(erythemaDelta, erythemaPctChange),
    textureTrend: classifyReductionTrend(textureDelta, texturePctChange),
    colorCalibrationMismatch: before.colorCalibrated !== after.colorCalibrated,
  };
}

/**
 * Build a lookup from identity (key+zone) to the characteristic snapshot.
 * When the same identity appears twice in the input (shouldn't happen but
 * the schema doesn't enforce it), the later one wins — matches the
 * last-write-wins semantics users would expect from JSON.
 */
function indexCharacteristics(
  characteristics: AnalysisCharacteristicSnapshot[] | undefined
): Map<string, AnalysisCharacteristicSnapshot> {
  const map = new Map<string, AnalysisCharacteristicSnapshot>();
  if (!characteristics) return map;
  for (const c of characteristics) {
    if (!c.key) continue;
    map.set(identityKey(c.key, c.zone), c);
  }
  return map;
}

function diffCharacteristics(
  before: SkinAnalysisSnapshot,
  after: SkinAnalysisSnapshot
): CharacteristicChanges {
  const beforeMap = indexCharacteristics(before.observedCharacteristics);
  const afterMap = indexCharacteristics(after.observedCharacteristics);

  const appeared: CharacteristicAppearance[] = [];
  const disappeared: CharacteristicAppearance[] = [];
  const severityShifted: CharacteristicSeverityShift[] = [];

  for (const [id, item] of afterMap) {
    const earlier = beforeMap.get(id);
    if (!earlier) {
      appeared.push({
        identity: { key: item.key, zone: normalizeZone(item.zone) },
        severity: item.severity,
        label: item.label,
      });
      continue;
    }
    if (earlier.severity !== item.severity) {
      severityShifted.push({
        identity: { key: item.key, zone: normalizeZone(item.zone) },
        before: earlier.severity,
        after: item.severity,
        severityDelta: SEVERITY_SCALE[item.severity] - SEVERITY_SCALE[earlier.severity],
        label: item.label ?? earlier.label,
      });
    }
  }

  for (const [id, item] of beforeMap) {
    if (!afterMap.has(id)) {
      disappeared.push({
        identity: { key: item.key, zone: normalizeZone(item.zone) },
        severity: item.severity,
        label: item.label,
      });
    }
  }

  return { appeared, disappeared, severityShifted };
}

function diffAdvancedTreatments(
  before: SkinAnalysisSnapshot,
  after: SkinAnalysisSnapshot
): AdvancedTreatmentChanges {
  const beforeSet = new Map<string, string | undefined>(
    (before.advancedTreatments ?? []).map(t => [t.key, t.label])
  );
  const afterSet = new Map<string, string | undefined>(
    (after.advancedTreatments ?? []).map(t => [t.key, t.label])
  );

  const added: AdvancedTreatmentChanges["added"] = [];
  const removed: AdvancedTreatmentChanges["removed"] = [];

  for (const [key, label] of afterSet) {
    if (!beforeSet.has(key)) added.push({ key, label });
  }
  for (const [key, label] of beforeSet) {
    if (!afterSet.has(key)) removed.push({ key, label });
  }

  return { added, removed };
}

/** Full days between two moments. Order doesn't matter (always positive). */
export function daysBetween(a: Date | string | number, b: Date | string | number): number {
  const aMs = new Date(a).getTime();
  const bMs = new Date(b).getTime();
  if (!Number.isFinite(aMs) || !Number.isFinite(bMs)) return Number.NaN;
  return Math.abs(Math.round((bMs - aMs) / (24 * 60 * 60 * 1000)));
}

// ---------------------------------------------------------------------------
// Human-readable summary
// ---------------------------------------------------------------------------

function formatZoneForProse(zone: string): string {
  const map: Record<string, string> = {
    forehead: "na czole",
    nose: "na nosie",
    chin: "na brodzie",
    t_zone: "w strefie T",
    cheeks: "na policzkach",
    jawline: "wzdłuż linii żuchwy",
    full_face: "na całej twarzy",
    unknown: "",
  };
  return map[zone] ?? "";
}

function buildHumanSummary(
  comparison: Omit<SkinAnalysisComparison, "humanSummary">
): string {
  const fragments: string[] = [];

  if (comparison.timeBetweenDays !== null) {
    fragments.push(
      comparison.timeBetweenDays === 0
        ? "Porównanie dwóch analiz z tego samego dnia."
        : `Porównanie obejmuje zmiany w ciągu ${comparison.timeBetweenDays} ${
            comparison.timeBetweenDays === 1 ? "dnia" : "dni"
          }.`
    );
  }

  if (comparison.skinTypeChange) {
    fragments.push(
      `Dominujący typ skóry zmienił się z '${comparison.skinTypeChange.from}' na '${comparison.skinTypeChange.to}'.`
    );
  }

  const px = comparison.pixelMetricChanges;
  if (px) {
    if (px.erythemaTrend === "improved") {
      const pctTxt = px.erythemaPctChange !== null ? ` o ${Math.abs(px.erythemaPctChange).toFixed(1)}%` : "";
      fragments.push(
        `Rumień ROI (CIELAB a*/R-G): poprawa${pctTxt} (indeks ${px.before.erythemaIndex.toFixed(1)} → ${px.after.erythemaIndex.toFixed(1)}).`
      );
    } else if (px.erythemaTrend === "worsened") {
      const pctTxt = px.erythemaPctChange !== null ? ` o ${Math.abs(px.erythemaPctChange).toFixed(1)}%` : "";
      fragments.push(
        `Rumień ROI (CIELAB a*/R-G): wzrost${pctTxt} (indeks ${px.before.erythemaIndex.toFixed(1)} → ${px.after.erythemaIndex.toFixed(1)}).`
      );
    }

    if (px.textureTrend === "improved") {
      const pctTxt = px.texturePctChange !== null ? ` o ${Math.abs(px.texturePctChange).toFixed(1)}%` : "";
      fragments.push(
        `Tekstura ROI: wygładzenie${pctTxt} (indeks ${px.before.textureIndex.toFixed(1)} → ${px.after.textureIndex.toFixed(1)}).`
      );
    } else if (px.textureTrend === "worsened") {
      const pctTxt = px.texturePctChange !== null ? ` o ${Math.abs(px.texturePctChange).toFixed(1)}%` : "";
      fragments.push(
        `Tekstura ROI: wzrost nierówności${pctTxt} (indeks ${px.before.textureIndex.toFixed(1)} → ${px.after.textureIndex.toFixed(1)}).`
      );
    }

    if (px.colorCalibrationMismatch) {
      fragments.push(
        "Uwaga: tylko jedno z ujęć było skalibrowane kartą Color Card — interpretuj deltę rumienia ostrożnie."
      );
    }
  }

  const shifts = comparison.characteristicChanges.severityShifted;
  if (shifts.length > 0) {
    const improved = shifts.filter(s => s.severityDelta < 0);
    const worsened = shifts.filter(s => s.severityDelta > 0);
    if (improved.length > 0) {
      const labels = improved
        .map(s => `${s.label ?? s.identity.key}${formatZoneForProse(s.identity.zone) ? ` ${formatZoneForProse(s.identity.zone)}` : ""}`)
        .join(", ");
      fragments.push(`Poprawa: ${labels}.`);
    }
    if (worsened.length > 0) {
      const labels = worsened
        .map(s => `${s.label ?? s.identity.key}${formatZoneForProse(s.identity.zone) ? ` ${formatZoneForProse(s.identity.zone)}` : ""}`)
        .join(", ");
      fragments.push(`Nasilenie: ${labels}.`);
    }
  }

  const appeared = comparison.characteristicChanges.appeared;
  if (appeared.length > 0) {
    const labels = appeared.map(a => a.label ?? a.identity.key).join(", ");
    fragments.push(`Nowe cechy: ${labels}.`);
  }
  const disappeared = comparison.characteristicChanges.disappeared;
  if (disappeared.length > 0) {
    const labels = disappeared.map(d => d.label ?? d.identity.key).join(", ");
    fragments.push(`Cechy które ustąpiły: ${labels}.`);
  }

  if (comparison.advancedTreatmentChanges.added.length > 0) {
    const labels = comparison.advancedTreatmentChanges.added
      .map(t => t.label ?? t.key)
      .join(", ");
    fragments.push(`Nowe propozycje hi-tech: ${labels}.`);
  }
  if (comparison.advancedTreatmentChanges.removed.length > 0) {
    const labels = comparison.advancedTreatmentChanges.removed
      .map(t => t.label ?? t.key)
      .join(", ");
    fragments.push(`Zniknęły wcześniej proponowane hi-tech: ${labels}.`);
  }

  const confidence = comparison.confidenceDelta;
  if (Math.abs(confidence) >= 0.05) {
    fragments.push(
      confidence > 0
        ? `Pewność AI wzrosła o ${Math.round(confidence * 100)} punktów.`
        : `Pewność AI spadła o ${Math.round(Math.abs(confidence) * 100)} punktów — warto zweryfikować jakość zdjęcia.`
    );
  }

  if (fragments.length === 0) {
    return "Analizy są do siebie bardzo podobne — brak istotnych zmian klinicznych w tym oknie czasowym.";
  }

  return fragments.join(" ");
}

// ---------------------------------------------------------------------------
// Main entry point
// ---------------------------------------------------------------------------

export function computeSkinAnalysisDelta(input: {
  before: SkinAnalysisSnapshot;
  after: SkinAnalysisSnapshot;
  beforeCreatedAt?: Date | string | number | null;
  afterCreatedAt?: Date | string | number | null;
}): SkinAnalysisComparison {
  const skinTypeChange =
    input.before.skinType !== input.after.skinType
      ? { from: input.before.skinType, to: input.after.skinType }
      : null;

  const characteristicChanges = diffCharacteristics(input.before, input.after);
  const pixelMetricChanges = diffPixelMetrics(input.before.pixelMetrics, input.after.pixelMetrics);
  const advancedTreatmentChanges = diffAdvancedTreatments(input.before, input.after);
  const confidenceDelta = round2(input.after.confidence - input.before.confidence);

  let timeBetweenDays: number | null = null;
  if (input.beforeCreatedAt && input.afterCreatedAt) {
    const days = daysBetween(input.beforeCreatedAt, input.afterCreatedAt);
    if (Number.isFinite(days)) timeBetweenDays = days;
  }

  const partial: Omit<SkinAnalysisComparison, "humanSummary"> = {
    skinTypeChange,
    characteristicChanges,
    pixelMetricChanges,
    confidenceDelta,
    timeBetweenDays,
    advancedTreatmentChanges,
  };

  return {
    ...partial,
    humanSummary: buildHumanSummary(partial),
  };
}

// ---------------------------------------------------------------------------
// Safe JSON parsing for the persisted analysisJson shape
// ---------------------------------------------------------------------------

/**
 * Best-effort narrow of an arbitrary JSON blob into a SkinAnalysisSnapshot.
 * Returns null if the blob doesn't have the minimum fields needed for
 * meaningful comparison (skinType + confidence).
 */
export function extractSnapshotFromPersistedAnalysisJson(
  raw: string
): SkinAnalysisSnapshot | null {
  try {
    const parsed = JSON.parse(raw) as unknown;
    return narrowToSnapshot(parsed);
  } catch {
    return null;
  }
}

function narrowPixelMetrics(raw: unknown): SkinPixelMetrics | null {
  if (!raw || typeof raw !== "object") return null;
  const m = raw as Record<string, unknown>;
  if (
    typeof m.erythemaIndex !== "number" ||
    typeof m.labAStar !== "number" ||
    typeof m.rgNormalized !== "number" ||
    typeof m.textureIndex !== "number" ||
    typeof m.laplacianVariance !== "number" ||
    typeof m.luminanceMean !== "number"
  ) {
    return null;
  }
  return {
    erythemaIndex: m.erythemaIndex,
    labAStar: m.labAStar,
    rgNormalized: m.rgNormalized,
    textureIndex: m.textureIndex,
    laplacianVariance: m.laplacianVariance,
    luminanceMean: m.luminanceMean,
    colorCalibrated: Boolean(m.colorCalibrated),
    roiSampleCount: typeof m.roiSampleCount === "number" ? m.roiSampleCount : 0,
  };
}

function narrowToSnapshot(value: unknown): SkinAnalysisSnapshot | null {
  if (!value || typeof value !== "object") return null;
  const obj = value as Record<string, unknown>;

  // The consultation pipeline persists the analysis result under
  // `analysis`, so unwrap that layer if present.
  const candidate =
    obj.analysis && typeof obj.analysis === "object"
      ? (obj.analysis as Record<string, unknown>)
      : obj;

  const skinType = typeof candidate.skinType === "string" ? candidate.skinType : null;
  const confidence = typeof candidate.confidence === "number" ? candidate.confidence : null;
  if (!skinType || confidence === null) return null;

  const observedCharacteristics = Array.isArray(candidate.observedCharacteristics)
    ? (candidate.observedCharacteristics as unknown[]).flatMap(item => {
        if (!item || typeof item !== "object") return [];
        const c = item as Record<string, unknown>;
        const key = typeof c.key === "string" ? c.key : null;
        const severity = typeof c.severity === "string" ? c.severity : null;
        if (!key || !severity || !(severity in SEVERITY_SCALE)) return [];
        return [
          {
            key,
            severity: severity as ObservedCharacteristicSeverity,
            label: typeof c.label === "string" ? c.label : undefined,
            zone: typeof c.zone === "string" ? c.zone : undefined,
            evidence: typeof c.evidence === "string" ? c.evidence : undefined,
          },
        ];
      })
    : undefined;

  const advancedTreatments = Array.isArray(candidate.advancedTreatments)
    ? (candidate.advancedTreatments as unknown[]).flatMap(item => {
        if (!item || typeof item !== "object") return [];
        const t = item as Record<string, unknown>;
        const key = typeof t.key === "string" ? t.key : null;
        if (!key) return [];
        return [{ key, label: typeof t.label === "string" ? t.label : undefined }];
      })
    : undefined;

  const pixelMetrics = narrowPixelMetrics(candidate.pixelMetrics ?? obj.pixelMetrics);

  return {
    skinType,
    confidence,
    summary: typeof candidate.summary === "string" ? candidate.summary : undefined,
    observedCharacteristics,
    advancedTreatments,
    pixelMetrics,
  };
}

// Exported for tests that want to poke individual reducers without going
// through the full pipeline.
export const __internal = {
  diffCharacteristics,
  diffPixelMetrics,
  diffAdvancedTreatments,
  buildHumanSummary,
  indexCharacteristics,
  SEVERITY_SCALE,
};
