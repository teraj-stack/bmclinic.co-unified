// MSC-MATRIX V2 — wyprowadzenie stopnia zaawansowania zmian skórnych
// z reakcji skóry rejestrowanej w slotach 0/10/20 minut.
// Referencja: MSC-MATRIX V2 (MySkinCode) — fenotyp REM po zabiegu,
// stopień G0-G3 wg nasilenia reakcji.

export interface Reaction {
  redness: number; // 0..5
  blanching: number; // 0..5
  edema?: boolean;
  notes?: string;
}

export type Grade = "G0" | "G1" | "G2" | "G3";

export interface MSCInference {
  code: string; // np. MSC-REM-G1
  grade: Grade;
  phenotype: "REM";
  severity: number; // 0..6 — surowy wskaźnik nasilenia
  label: string;
  description: string;
}

const GRADE_LABEL: Record<Grade, string> = {
  G0: "Równowaga / utrzymanie",
  G1: "Łagodne zmiany",
  G2: "Umiarkowane zmiany",
  G3: "Wyraźne / utrwalone zmiany",
};

const GRADE_DESC: Record<Grade, string> = {
  G0: "Brak istotnej reakcji — skóra w fazie utrzymania po zabiegu.",
  G1: "Łagodny rumień lub przejściowe zblednięcie — typowa reakcja śródzabiegowa.",
  G2: "Umiarkowany rumień/obrzęk — wymaga łagodnej rutyny i fotoprotekcji.",
  G3: "Wyraźna reakcja zapalna lub obrzęk — eskalacja chłodzenia i regeneracji.",
};

export function severityScore(r: Reaction | null | undefined): number {
  if (!r) return 0;
  return Math.max(r.redness ?? 0, r.blanching ?? 0) + (r.edema ? 1 : 0);
}

export function inferGrade(r: Reaction | null | undefined): Grade {
  const s = severityScore(r);
  if (s >= 4) return "G3";
  if (s === 3) return "G2";
  if (s >= 1) return "G1";
  return "G0";
}

export function inferMSC(reactions: Array<Reaction | null | undefined>): MSCInference {
  // Bierzemy maksymalne nasilenie z dostępnych slotów (0/10/20 min)
  const peak = reactions.reduce<Reaction | null>((acc, r) => {
    if (!r) return acc;
    if (!acc) return r;
    return severityScore(r) > severityScore(acc) ? r : acc;
  }, null);
  const grade = inferGrade(peak);
  return {
    code: `MSC-REM-${grade}`,
    grade,
    phenotype: "REM",
    severity: severityScore(peak),
    label: GRADE_LABEL[grade],
    description: GRADE_DESC[grade],
  };
}
