import { describe, expect, it } from "vitest";
import {
  computeSkinAnalysisDelta,
  daysBetween,
  extractSnapshotFromPersistedAnalysisJson,
  type AnalysisCharacteristicSnapshot,
  type SkinAnalysisSnapshot,
} from "../skinAnalysisComparison";

const makeSnapshot = (
  overrides: Partial<SkinAnalysisSnapshot> & { skinType?: string; confidence?: number } = {}
): SkinAnalysisSnapshot => ({
  skinType: overrides.skinType ?? "dry",
  confidence: overrides.confidence ?? 0.8,
  summary: overrides.summary,
  observedCharacteristics: overrides.observedCharacteristics,
  advancedTreatments: overrides.advancedTreatments,
});

const c = (
  key: string,
  severity: "low" | "medium" | "high",
  zone = "cheeks",
  label?: string
): AnalysisCharacteristicSnapshot => ({ key, severity, zone, label });

// ---------------------------------------------------------------------------
// daysBetween
// ---------------------------------------------------------------------------

describe("daysBetween", () => {
  it("returns 0 for the same moment", () => {
    const t = "2026-04-01T10:00:00.000Z";
    expect(daysBetween(t, t)).toBe(0);
  });

  it("returns positive full-day counts regardless of direction", () => {
    const a = "2026-04-01T10:00:00.000Z";
    const b = "2026-04-08T10:00:00.000Z";
    expect(daysBetween(a, b)).toBe(7);
    expect(daysBetween(b, a)).toBe(7);
  });

  it("rounds to the nearest full day across a sub-day difference", () => {
    const a = "2026-04-01T10:00:00.000Z";
    const b = "2026-04-02T16:00:00.000Z"; // 30h = 1.25d → rounds to 1
    expect(daysBetween(a, b)).toBe(1);
  });

  it("returns NaN for unparseable inputs", () => {
    expect(daysBetween("not a date", new Date())).toBeNaN();
  });
});

// ---------------------------------------------------------------------------
// computeSkinAnalysisDelta
// ---------------------------------------------------------------------------

describe("computeSkinAnalysisDelta", () => {
  it("detects no change for identical snapshots", () => {
    const snap = makeSnapshot({
      observedCharacteristics: [c("redness", "medium", "cheeks", "Zaczerwienienie")],
      advancedTreatments: [{ key: "cold_plasma", label: "Zimna plazma" }],
    });
    const delta = computeSkinAnalysisDelta({ before: snap, after: snap });
    expect(delta.skinTypeChange).toBeNull();
    expect(delta.characteristicChanges.appeared).toHaveLength(0);
    expect(delta.characteristicChanges.disappeared).toHaveLength(0);
    expect(delta.characteristicChanges.severityShifted).toHaveLength(0);
    expect(delta.advancedTreatmentChanges.added).toHaveLength(0);
    expect(delta.advancedTreatmentChanges.removed).toHaveLength(0);
    expect(delta.confidenceDelta).toBe(0);
    expect(delta.humanSummary).toMatch(/brak istotnych zmian/i);
  });

  it("detects a primary skin-type shift", () => {
    const before = makeSnapshot({ skinType: "oily" });
    const after = makeSnapshot({ skinType: "seborrhoeic" });
    const delta = computeSkinAnalysisDelta({ before, after });
    expect(delta.skinTypeChange).toEqual({ from: "oily", to: "seborrhoeic" });
    expect(delta.humanSummary).toMatch(/z 'oily' na 'seborrhoeic'/);
  });

  it("picks up a newly-appeared characteristic", () => {
    const before = makeSnapshot({
      observedCharacteristics: [c("redness", "medium")],
    });
    const after = makeSnapshot({
      observedCharacteristics: [
        c("redness", "medium"),
        c("vascular_reactivity", "high", "cheeks", "Reaktywność naczyniowa"),
      ],
    });
    const delta = computeSkinAnalysisDelta({ before, after });
    expect(delta.characteristicChanges.appeared).toHaveLength(1);
    expect(delta.characteristicChanges.appeared[0].identity.key).toBe("vascular_reactivity");
    expect(delta.humanSummary).toMatch(/Nowe cechy/);
  });

  it("picks up a disappeared characteristic", () => {
    const before = makeSnapshot({
      observedCharacteristics: [c("dry_patches", "medium", "cheeks", "Przesuszenia")],
    });
    const after = makeSnapshot({
      observedCharacteristics: [],
    });
    const delta = computeSkinAnalysisDelta({ before, after });
    expect(delta.characteristicChanges.disappeared).toHaveLength(1);
    expect(delta.characteristicChanges.disappeared[0].identity.key).toBe("dry_patches");
    expect(delta.humanSummary).toMatch(/ustąpiły/i);
  });

  it("detects a severity shift on the same identity", () => {
    const before = makeSnapshot({
      observedCharacteristics: [c("redness", "high", "cheeks", "Zaczerwienienie")],
    });
    const after = makeSnapshot({
      observedCharacteristics: [c("redness", "medium", "cheeks", "Zaczerwienienie")],
    });
    const delta = computeSkinAnalysisDelta({ before, after });
    expect(delta.characteristicChanges.severityShifted).toHaveLength(1);
    const shift = delta.characteristicChanges.severityShifted[0];
    expect(shift.before).toBe("high");
    expect(shift.after).toBe("medium");
    expect(shift.severityDelta).toBe(-1);
    expect(delta.humanSummary).toMatch(/Poprawa:/);
  });

  it("treats the same characteristic key in different zones as distinct", () => {
    const before = makeSnapshot({
      observedCharacteristics: [c("redness", "high", "cheeks")],
    });
    const after = makeSnapshot({
      observedCharacteristics: [c("redness", "high", "cheeks"), c("redness", "medium", "forehead")],
    });
    const delta = computeSkinAnalysisDelta({ before, after });
    expect(delta.characteristicChanges.appeared).toHaveLength(1);
    expect(delta.characteristicChanges.appeared[0].identity.zone).toBe("forehead");
  });

  it("reports advanced-treatment additions and removals", () => {
    const before = makeSnapshot({
      advancedTreatments: [
        { key: "cold_plasma", label: "Zimna plazma" },
        { key: "phototherapy", label: "Fototerapia" },
      ],
    });
    const after = makeSnapshot({
      advancedTreatments: [
        { key: "phototherapy", label: "Fototerapia" },
        { key: "rf_microneedling", label: "RF mikroigłowa" },
      ],
    });
    const delta = computeSkinAnalysisDelta({ before, after });
    expect(delta.advancedTreatmentChanges.added.map(t => t.key)).toEqual([
      "rf_microneedling",
    ]);
    expect(delta.advancedTreatmentChanges.removed.map(t => t.key)).toEqual([
      "cold_plasma",
    ]);
    expect(delta.humanSummary).toMatch(/Nowe propozycje hi-tech/);
    expect(delta.humanSummary).toMatch(/Zniknęły/);
  });

  it("reports confidence delta with sign and magnitude", () => {
    const before = makeSnapshot({ confidence: 0.6 });
    const after = makeSnapshot({ confidence: 0.85 });
    const delta = computeSkinAnalysisDelta({ before, after });
    expect(delta.confidenceDelta).toBeCloseTo(0.25, 2);
    expect(delta.humanSummary).toMatch(/wzrosła o 25/);
  });

  it("warns on dropping confidence", () => {
    const before = makeSnapshot({ confidence: 0.9 });
    const after = makeSnapshot({ confidence: 0.55 });
    const delta = computeSkinAnalysisDelta({ before, after });
    expect(delta.confidenceDelta).toBeCloseTo(-0.35, 2);
    expect(delta.humanSummary).toMatch(/spadła/);
    expect(delta.humanSummary).toMatch(/zweryfikować jakość zdjęcia/);
  });

  it("includes the time window when both timestamps are supplied", () => {
    const delta = computeSkinAnalysisDelta({
      before: makeSnapshot(),
      after: makeSnapshot({
        observedCharacteristics: [c("redness", "medium")],
      }),
      beforeCreatedAt: "2026-01-01T12:00:00.000Z",
      afterCreatedAt: "2026-04-01T12:00:00.000Z",
    });
    expect(delta.timeBetweenDays).toBe(90);
    expect(delta.humanSummary).toMatch(/90 dni/);
  });
});

// ---------------------------------------------------------------------------
// extractSnapshotFromPersistedAnalysisJson
// ---------------------------------------------------------------------------

describe("extractSnapshotFromPersistedAnalysisJson", () => {
  it("unwraps the real persisted envelope `{ analysis: {...} }`", () => {
    const payload = JSON.stringify({
      analysis: {
        skinType: "dry",
        confidence: 0.82,
        observedCharacteristics: [
          { key: "dry_patches", severity: "medium", zone: "cheeks" },
        ],
      },
      legalConsentSnapshot: {},
    });
    const snapshot = extractSnapshotFromPersistedAnalysisJson(payload);
    expect(snapshot?.skinType).toBe("dry");
    expect(snapshot?.observedCharacteristics?.[0].key).toBe("dry_patches");
  });

  it("accepts a bare analysis object (no `analysis` wrapper)", () => {
    const payload = JSON.stringify({ skinType: "oily", confidence: 0.5 });
    const snapshot = extractSnapshotFromPersistedAnalysisJson(payload);
    expect(snapshot?.skinType).toBe("oily");
  });

  it("returns null on malformed JSON", () => {
    expect(extractSnapshotFromPersistedAnalysisJson("{broken")).toBeNull();
  });

  it("returns null when skinType or confidence is missing", () => {
    expect(
      extractSnapshotFromPersistedAnalysisJson(
        JSON.stringify({ analysis: { skinType: "dry" } })
      )
    ).toBeNull();
    expect(
      extractSnapshotFromPersistedAnalysisJson(
        JSON.stringify({ analysis: { confidence: 0.5 } })
      )
    ).toBeNull();
  });

  it("filters invalid characteristic items without throwing", () => {
    const payload = JSON.stringify({
      analysis: {
        skinType: "dry",
        confidence: 0.5,
        observedCharacteristics: [
          { key: "valid", severity: "low" },
          { key: "badSeverity", severity: "unknown" },
          { severity: "high" }, // missing key
          null,
        ],
      },
    });
    const snapshot = extractSnapshotFromPersistedAnalysisJson(payload);
    expect(snapshot?.observedCharacteristics).toHaveLength(1);
    expect(snapshot?.observedCharacteristics?.[0].key).toBe("valid");
  });
});
