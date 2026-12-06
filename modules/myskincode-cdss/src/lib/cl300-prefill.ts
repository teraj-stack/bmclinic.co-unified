import type { BodyArea, Phototype, Recommendation, TreatmentType } from "./cl300-recommend";

const KEY = "bujok.cl300.visitPrefill.v1";

export interface CL300Prefill {
  clientName?: string;
  phototype: Phototype;
  area: BodyArea;
  treatment: TreatmentType;
  recommendation: Recommendation;
  pulseMs?: number;
  photo?: string; // data URL JPEG
  savedAt: string;
}

const TREATMENT_LABELS: Record<TreatmentType, string> = {
  "hair-fine": "Depilacja — włos cienki",
  "hair-medium": "Depilacja — włos średni",
  "hair-coarse": "Depilacja — włos gruby",
  "telangiectasia": "Teleangiektazje twarzy",
  "leg-veins": "Naczynia kończyn dolnych",
  "hemangioma": "Naczyniaki",
  "onychomycosis": "Grzybica paznokci",
  "rejuvenation": "Odmładzanie / fotoodmładzanie",
};

const AREA_LABELS: Record<BodyArea, string> = {
  "face": "Twarz",
  "upper-lip": "Wąsik / broda",
  "axilla": "Pachy",
  "bikini": "Bikini",
  "arms": "Ramiona",
  "legs": "Nogi",
  "trunk": "Tułów",
  "back": "Plecy",
};

export function savePrefill(data: Omit<CL300Prefill, "savedAt">) {
  if (typeof window === "undefined") return;
  const payload: CL300Prefill = { ...data, savedAt: new Date().toISOString() };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(payload));
  } catch (err) {
    console.warn("CL300 prefill save failed", err);
  }
}

export function readPrefill(): CL300Prefill | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CL300Prefill;
  } catch {
    return null;
  }
}

export function clearPrefill() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
}

export function formatPrefillNotes(p: CL300Prefill): string {
  const r = p.recommendation;
  const lines = [
    `CL300 · ${AREA_LABELS[p.area]} · ${TREATMENT_LABELS[p.treatment]} · Fototyp ${p.phototype}`,
    `Fala: ${r.wavelength}`,
    `Plamka: ${r.spotSize}`,
    `Fluencja: ${r.fluence}`,
    `Impuls: ${typeof p.pulseMs === "number" ? `${String(p.pulseMs).replace(".", ",")} ms (zakres ${r.pulseWidth})` : r.pulseWidth}`,
    `Częstotliwość: ${r.frequency}`,
    `Chłodzenie: ${r.cooling}`,
  ];
  if (r.notes?.length) lines.push("", "Uwagi:", ...r.notes.map((n) => `• ${n}`));
  return lines.join("\n");
}
