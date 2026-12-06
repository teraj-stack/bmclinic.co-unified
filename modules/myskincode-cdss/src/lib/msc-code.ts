// Walidacja składni kodów MSC-MATRIX V2.
// Format: MSC-[FENOTYP]-[STOPIEŃ] lub MSC-[FENOTYP]-[STOPIEŃ]/[FENOTYP]-[STOPIEŃ]
// Referencja: src/routes/msc-matrix.tsx

import { z } from "zod";

export const MSC_PHENOTYPES = [
  "SEB", "XER", "VAS", "AGE", "OIL", "MIX", "NOR", "CIC", "REM",
] as const;
export type MscPhenotype = (typeof MSC_PHENOTYPES)[number];

export const MSC_GRADES = ["G0", "G1", "G2", "G3"] as const;
export type MscGrade = (typeof MSC_GRADES)[number];

/** Fenotypy, które dopuszczają stopień G0. */
const G0_ALLOWED: ReadonlySet<MscPhenotype> = new Set(["NOR", "REM"]);
/** NOR występuje wyłącznie w G0 (baseline). */
const NOR_ONLY_G0 = true;

/** Kanoniczny opis oczekiwanego formatu — używany we wszystkich komunikatach błędu. */
export const MSC_EXPECTED_FORMAT =
  "MSC-[FENOTYP]-[STOPIEŃ] lub MSC-[FENOTYP]-[STOPIEŃ]/[FENOTYP]-[STOPIEŃ]";
/** Przykład poprawnego kodu pojedynczego. */
export const MSC_EXAMPLE_SINGLE = "MSC-SEB-G2";
/** Przykład poprawnego kodu multi-fenotyp. */
export const MSC_EXAMPLE_MULTI = "MSC-SEB-G2/VAS-G1";

export interface MscSegment {
  phenotype: MscPhenotype;
  grade: MscGrade;
}

export interface MscCode {
  primary: MscSegment;
  secondary: MscSegment | null;
  /** Znormalizowana, kanoniczna postać kodu (UPPERCASE, bez spacji). */
  canonical: string;
}

/** Lokalizacja problemu w (znormalizowanym) wejściu. */
export interface MscErrorLocation {
  /** Indeks początku problematycznego fragmentu w znormalizowanym wejściu (0-indexed). */
  start: number;
  /** Długość problematycznego fragmentu (>= 1). */
  length: number;
  /** Wycinek z wejścia (dla wygody, np. logów). */
  snippet: string;
  /** Wskaźnik ASCII (np. „MSC-ZZZ-G2\n    ^^^") do umieszczenia w komunikacie. */
  pointer: string;
}

interface MscErrorBase {
  /** Opis oczekiwanego formatu. */
  expectedFormat: string;
  /** Przykład poprawnej postaci, najbliższej intencji użytkownika. */
  example: string;
  /** Lokalizacja problemu — gdy znana. */
  location?: MscErrorLocation;
}

export type MscValidationError =
  | (MscErrorBase & { kind: "empty"; message: string })
  | (MscErrorBase & { kind: "format"; message: string })
  | (MscErrorBase & { kind: "prefix"; message: string })
  | (MscErrorBase & { kind: "phenotype"; message: string; value: string })
  | (MscErrorBase & { kind: "grade"; message: string; value: string })
  | (MscErrorBase & {
      kind: "grade_not_allowed";
      message: string;
      phenotype: MscPhenotype;
      grade: MscGrade;
    })
  | (MscErrorBase & {
      kind: "duplicate_phenotype";
      message: string;
      phenotype: MscPhenotype;
    })
  | (MscErrorBase & { kind: "too_many_segments"; message: string });

export type MscParseResult =
  | { ok: true; code: MscCode }
  | { ok: false; errors: MscValidationError[] };

const MSC_REGEX = /^MSC-([A-Z]{2,4})-(G[0-9])(?:\/([A-Z]{2,4})-(G[0-9]))?$/;

function isPhenotype(v: string): v is MscPhenotype {
  return (MSC_PHENOTYPES as readonly string[]).includes(v);
}
function isGrade(v: string): v is MscGrade {
  return (MSC_GRADES as readonly string[]).includes(v);
}

/** Zbuduj wskaźnik typu „MSC-ZZZ-G2\n    ^^^" pokazujący problematyczny zakres. */
function buildLocation(raw: string, start: number, length: number): MscErrorLocation {
  const safeStart = Math.max(0, Math.min(start, raw.length));
  const safeLen = Math.max(1, Math.min(length, Math.max(1, raw.length - safeStart)));
  const caret = " ".repeat(safeStart) + "^".repeat(safeLen);
  return {
    start: safeStart,
    length: safeLen,
    snippet: raw.slice(safeStart, safeStart + safeLen),
    pointer: `${raw}\n${caret}`,
  };
}

/** Najbliższy fenotyp (Levenshtein ≤ 2) — do podpowiedzi „czy chodziło o…". */
function suggestPhenotype(input: string): MscPhenotype | null {
  let best: { p: MscPhenotype; d: number } | null = null;
  for (const p of MSC_PHENOTYPES) {
    const d = levenshtein(input, p);
    if (d === 0) return p;
    if (d <= 2 && (!best || d < best.d)) best = { p, d };
  }
  return best?.p ?? null;
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  const dp = Array.from({ length: m + 1 }, (_, i) => i);
  for (let j = 1; j <= n; j++) {
    let prev = dp[0];
    dp[0] = j;
    for (let i = 1; i <= m; i++) {
      const tmp = dp[i];
      dp[i] = a[i - 1] === b[j - 1]
        ? prev
        : 1 + Math.min(prev, dp[i - 1], dp[i]);
      prev = tmp;
    }
  }
  return dp[m];
}

function suffix(example: string): string {
  return ` Oczekiwany format: ${MSC_EXPECTED_FORMAT}. Przykład: ${example}.`;
}

/** Zwraca offsety segmentu w `raw` (po prefiksie MSC-). */
function segmentOffsets(raw: string, segmentIndex: 0 | 1): { phenoStart: number; gradeStart: number } | null {
  // raw zaczyna się od "MSC-". Segment 0: po "MSC-". Segment 1: po pierwszym "/".
  if (segmentIndex === 0) {
    const phenoStart = 4; // długość "MSC-"
    const dash = raw.indexOf("-", phenoStart);
    return dash > 0 ? { phenoStart, gradeStart: dash + 1 } : null;
  }
  const slash = raw.indexOf("/");
  if (slash < 0) return null;
  const phenoStart = slash + 1;
  const dash = raw.indexOf("-", phenoStart);
  return dash > 0 ? { phenoStart, gradeStart: dash + 1 } : null;
}

function validateSegment(
  phenotypeRaw: string,
  gradeRaw: string,
  segmentIndex: 0 | 1,
  raw: string,
  errors: MscValidationError[],
): MscSegment | null {
  let phenotype: MscPhenotype | null = null;
  let grade: MscGrade | null = null;

  const offsets = segmentOffsets(raw, segmentIndex);
  const phenoLoc = offsets
    ? buildLocation(raw, offsets.phenoStart, phenotypeRaw.length)
    : undefined;
  const gradeLoc = offsets
    ? buildLocation(raw, offsets.gradeStart, gradeRaw.length)
    : undefined;
  const role = segmentIndex === 0 ? "primary" : "secondary";

  if (!isPhenotype(phenotypeRaw)) {
    const hint = suggestPhenotype(phenotypeRaw);
    const example = hint
      ? `MSC-${hint}-${gradeRaw && isGrade(gradeRaw) && gradeRaw !== "G0" ? gradeRaw : "G2"}`
      : MSC_EXAMPLE_SINGLE;
    errors.push({
      kind: "phenotype",
      value: phenotypeRaw,
      location: phenoLoc,
      expectedFormat: MSC_EXPECTED_FORMAT,
      example,
      message:
        `Nieznany fenotyp „${phenotypeRaw}" w segmencie ${role} (pozycja ${(phenoLoc?.start ?? 0) + 1}). ` +
        `Dozwolone: ${MSC_PHENOTYPES.join(", ")}.` +
        (hint ? ` Czy chodziło o „${hint}"?` : "") +
        suffix(example),
    });
  } else {
    phenotype = phenotypeRaw;
  }

  if (!isGrade(gradeRaw)) {
    const example = phenotype ? `MSC-${phenotype}-G2` : MSC_EXAMPLE_SINGLE;
    errors.push({
      kind: "grade",
      value: gradeRaw,
      location: gradeLoc,
      expectedFormat: MSC_EXPECTED_FORMAT,
      example,
      message:
        `Nieznany stopień „${gradeRaw}" w segmencie ${role} (pozycja ${(gradeLoc?.start ?? 0) + 1}). ` +
        `Dozwolone: ${MSC_GRADES.join(", ")}.` +
        suffix(example),
    });
  } else {
    grade = gradeRaw;
  }

  if (!phenotype || !grade) return null;

  if (grade === "G0" && !G0_ALLOWED.has(phenotype)) {
    const example = `MSC-${phenotype}-G2`;
    errors.push({
      kind: "grade_not_allowed",
      phenotype,
      grade,
      location: gradeLoc,
      expectedFormat: MSC_EXPECTED_FORMAT,
      example,
      message:
        `Stopień G0 jest zarezerwowany dla NOR i REM, a otrzymano ${phenotype}-G0 ` +
        `(segment ${role}, pozycja ${(gradeLoc?.start ?? 0) + 1}). ` +
        `Dla ${phenotype} użyj G1, G2 lub G3.` +
        suffix(example),
    });
    return null;
  }
  if (NOR_ONLY_G0 && phenotype === "NOR" && grade !== "G0") {
    const example = "MSC-NOR-G0";
    errors.push({
      kind: "grade_not_allowed",
      phenotype,
      grade,
      location: gradeLoc,
      expectedFormat: MSC_EXPECTED_FORMAT,
      example,
      message:
        `Fenotyp NOR występuje wyłącznie w G0 (baseline), a otrzymano NOR-${grade} ` +
        `(segment ${role}, pozycja ${(gradeLoc?.start ?? 0) + 1}).` +
        suffix(example),
    });
    return null;
  }

  return { phenotype, grade };
}

/**
 * Parsuje i waliduje kod MSC. Wejście jest najpierw normalizowane
 * (trim + UPPERCASE), więc `msc-seb-g2` jest akceptowane.
 */
export function parseMscCode(input: unknown): MscParseResult {
  const errors: MscValidationError[] = [];

  if (typeof input !== "string") {
    return {
      ok: false,
      errors: [{
        kind: "empty",
        expectedFormat: MSC_EXPECTED_FORMAT,
        example: MSC_EXAMPLE_SINGLE,
        message: "Kod MSC musi być tekstem." + suffix(MSC_EXAMPLE_SINGLE),
      }],
    };
  }
  const raw = input.trim().toUpperCase();
  if (raw.length === 0) {
    return {
      ok: false,
      errors: [{
        kind: "empty",
        expectedFormat: MSC_EXPECTED_FORMAT,
        example: MSC_EXAMPLE_SINGLE,
        message: "Kod MSC nie może być pusty." + suffix(MSC_EXAMPLE_SINGLE),
      }],
    };
  }
  if (!raw.startsWith("MSC-")) {
    // Wskazujemy pierwszy znak, który powinien być początkiem prefiksu.
    const loc = buildLocation(raw, 0, Math.min(4, raw.length));
    return {
      ok: false,
      errors: [{
        kind: "prefix",
        location: loc,
        expectedFormat: MSC_EXPECTED_FORMAT,
        example: MSC_EXAMPLE_SINGLE,
        message:
          'Kod MSC musi zaczynać się od prefiksu „MSC-" (pozycja 1). ' +
          `Otrzymano „${raw.slice(0, Math.min(8, raw.length))}".` +
          suffix(MSC_EXAMPLE_SINGLE),
      }],
    };
  }

  if ((raw.match(/\//g)?.length ?? 0) > 1) {
    // Wskaż drugi ukośnik.
    const first = raw.indexOf("/");
    const second = raw.indexOf("/", first + 1);
    const loc = buildLocation(raw, second, 1);
    return {
      ok: false,
      errors: [{
        kind: "too_many_segments",
        location: loc,
        expectedFormat: MSC_EXPECTED_FORMAT,
        example: MSC_EXAMPLE_MULTI,
        message:
          `Kod MSC dopuszcza maksymalnie dwa fenotypy (primary/secondary); ` +
          `nadmiarowy „/" na pozycji ${loc.start + 1}.` +
          suffix(MSC_EXAMPLE_MULTI),
      }],
    };
  }

  const match = MSC_REGEX.exec(raw);
  if (!match) {
    // Spróbuj wskazać pierwszy znak naruszający strukturę (poza prefiksem MSC-).
    // Najprościej: pokaż pełny kod z wskaźnikiem od końca prefiksu do końca wejścia.
    const loc = buildLocation(raw, 4, Math.max(1, raw.length - 4));
    return {
      ok: false,
      errors: [{
        kind: "format",
        location: loc,
        expectedFormat: MSC_EXPECTED_FORMAT,
        example: MSC_EXAMPLE_SINGLE,
        message:
          `Nieprawidłowy format po prefiksie „MSC-" (pozycja ${loc.start + 1}).` +
          suffix(MSC_EXAMPLE_SINGLE),
      }],
    };
  }

  const [, p1, g1, p2, g2] = match;
  const primary = validateSegment(p1, g1, 0, raw, errors);
  const secondary = p2 && g2 ? validateSegment(p2, g2, 1, raw, errors) : null;

  if (primary && secondary && primary.phenotype === secondary.phenotype) {
    const offsets = segmentOffsets(raw, 1);
    const loc = offsets
      ? buildLocation(raw, offsets.phenoStart, secondary.phenotype.length)
      : undefined;
    const example = `MSC-${primary.phenotype}-${primary.grade}/VAS-G1`;
    errors.push({
      kind: "duplicate_phenotype",
      phenotype: primary.phenotype,
      location: loc,
      expectedFormat: MSC_EXPECTED_FORMAT,
      example,
      message:
        `Primary i secondary nie mogą używać tego samego fenotypu (${primary.phenotype})` +
        (loc ? ` — duplikat na pozycji ${loc.start + 1}.` : ".") +
        suffix(example),
    });
  }

  if (errors.length > 0 || !primary) {
    return { ok: false, errors };
  }

  const canonical = secondary
    ? `MSC-${primary.phenotype}-${primary.grade}/${secondary.phenotype}-${secondary.grade}`
    : `MSC-${primary.phenotype}-${primary.grade}`;

  return { ok: true, code: { primary, secondary, canonical } };
}

/** Szybkie sprawdzenie poprawności bez zwracania szczegółów błędu. */
export function isValidMscCode(input: unknown): boolean {
  return parseMscCode(input).ok;
}

/** Sformatuj listę błędów do pojedynczego komunikatu (np. dla toasta). */
export function formatMscErrors(errors: MscValidationError[]): string {
  return errors.map((e) => e.message).join(" ");
}

/**
 * Szczegółowy, wielolinijkowy raport z wskaźnikami pozycji — np. dla
 * developer-tools / loga walidacji formularza.
 */
export function formatMscErrorsDetailed(errors: MscValidationError[]): string {
  return errors
    .map((e) => {
      const head = e.message;
      const ptr = e.location?.pointer ? `\n${e.location.pointer}` : "";
      return `${head}${ptr}`;
    })
    .join("\n\n");
}

/**
 * Schemat Zod do użycia w formularzach modułu analizy.
 * Zwraca znormalizowaną, kanoniczną postać kodu.
 */
export const mscCodeSchema = z
  .string({ message: "Kod MSC jest wymagany." })
  .trim()
  .min(1, { message: "Kod MSC nie może być pusty." })
  .max(32, { message: "Kod MSC jest zbyt długi (max 32 znaki)." })
  .transform((val, ctx) => {
    const result = parseMscCode(val);
    if (!result.ok) {
      ctx.addIssue({
        code: "custom",
        message: formatMscErrors(result.errors),
      });
      return z.NEVER;
    }
    return result.code.canonical;
  });
