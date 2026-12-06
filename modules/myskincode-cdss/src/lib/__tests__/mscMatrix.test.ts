import { describe, expect, it } from "vitest";
import {
  MSC_GRADES,
  MSC_PHENOTYPE_CATALOG,
  MSC_PHENOTYPE_CODES,
  buildMscCodeFromAnalysis,
  describeMscCodeForPatient,
  formatMscCode,
  inferMscGradeFromCharacteristics,
  parseMscCode,
  resolvePhenotypeFromSkinType,
  type MscCodeSpec,
  type MscPhenotypeCode,
} from "../mscMatrix";

// ---------------------------------------------------------------------------
// Catalog invariants — protect the coding contract from drift
// ---------------------------------------------------------------------------

describe("MSC-MATRIX catalog", () => {
  it("contains exactly the nine phenotype codes the product needs", () => {
    expect(MSC_PHENOTYPE_CODES).toEqual([
      "SEB",
      "XER",
      "VAS",
      "AGE",
      "OIL",
      "MIX",
      "NOR",
      "CIC",
      "REM",
    ]);
  });

  it("covers all four MSC grades", () => {
    expect(MSC_GRADES).toEqual(["G0", "G1", "G2", "G3"]);
  });

  it("assigns a Latin name and Polish label to every phenotype", () => {
    for (const code of MSC_PHENOTYPE_CODES) {
      const entry = MSC_PHENOTYPE_CATALOG[code];
      expect(entry.latinName.length).toBeGreaterThan(3);
      expect(entry.plLabel.length).toBeGreaterThan(3);
      expect(entry.plSummary.length).toBeGreaterThan(20);
    }
  });

  it("marks NOR and REM as the only phenotypes that allow G0", () => {
    const allowingZero = MSC_PHENOTYPE_CODES.filter(
      (code: MscPhenotypeCode) => MSC_PHENOTYPE_CATALOG[code].allowsGradeZero
    );
    expect(allowingZero.sort()).toEqual(["NOR", "REM"]);
  });
});

// ---------------------------------------------------------------------------
// Mapping supportedSkinType ↔ MSC phenotype
// ---------------------------------------------------------------------------

describe("resolvePhenotypeFromSkinType", () => {
  const pairs: Array<[Parameters<typeof resolvePhenotypeFromSkinType>[0], MscPhenotypeCode]> = [
    ["dry", "XER"],
    ["oily", "OIL"],
    ["combination", "MIX"],
    ["normal", "NOR"],
    ["seborrhoeic", "SEB"],
    ["vascular_reactive", "VAS"],
    ["mature_sagging", "AGE"],
    ["scarred", "CIC"],
    ["remodeled", "REM"],
  ];
  for (const [skinType, expected] of pairs) {
    it(`maps ${skinType} → ${expected}`, () => {
      expect(resolvePhenotypeFromSkinType(skinType)).toBe(expected);
    });
  }
});

// ---------------------------------------------------------------------------
// Grade inference from observed characteristics
// ---------------------------------------------------------------------------

describe("inferMscGradeFromCharacteristics", () => {
  it("returns G0 for NOR with no observed defects", () => {
    expect(
      inferMscGradeFromCharacteristics({
        phenotype: "NOR",
        characteristics: [],
      })
    ).toBe("G0");
  });

  it("returns G0 for REM (post-procedure maintenance) with no defects", () => {
    expect(
      inferMscGradeFromCharacteristics({
        phenotype: "REM",
        characteristics: [],
      })
    ).toBe("G0");
  });

  it("returns G1 for phenotypes without G0 when there are no characteristics", () => {
    expect(
      inferMscGradeFromCharacteristics({
        phenotype: "SEB",
        characteristics: [],
      })
    ).toBe("G1");
    expect(
      inferMscGradeFromCharacteristics({
        phenotype: "XER",
        characteristics: [],
      })
    ).toBe("G1");
  });

  it("jumps straight to G3 when any characteristic has high severity", () => {
    expect(
      inferMscGradeFromCharacteristics({
        phenotype: "SEB",
        characteristics: [
          { key: "comedonal_congestion", severity: "high" },
          { key: "redness", severity: "low" },
        ],
      })
    ).toBe("G3");
  });

  it("returns G2 when two or more medium characteristics present", () => {
    expect(
      inferMscGradeFromCharacteristics({
        phenotype: "SEB",
        characteristics: [
          { key: "shine", severity: "medium" },
          { key: "visible_pores", severity: "medium" },
          { key: "texture_irregularity", severity: "low" },
        ],
      })
    ).toBe("G2");
  });

  it("escalates a single medium barrier-impairment signal to G2", () => {
    expect(
      inferMscGradeFromCharacteristics({
        phenotype: "XER",
        characteristics: [{ key: "barrier_impairment", severity: "medium" }],
      })
    ).toBe("G2");
  });

  it("stays at G1 for a single non-barrier medium signal", () => {
    expect(
      inferMscGradeFromCharacteristics({
        phenotype: "SEB",
        characteristics: [{ key: "shine", severity: "medium" }],
      })
    ).toBe("G1");
  });
});

// ---------------------------------------------------------------------------
// Round-trip encoding ↔ parsing
// ---------------------------------------------------------------------------

describe("formatMscCode / parseMscCode", () => {
  it("formats a primary-only code as MSC-XXX-Gn", () => {
    expect(
      formatMscCode({ primary: { phenotype: "SEB", grade: "G2" } })
    ).toBe("MSC-SEB-G2");
  });

  it("formats multi-phenotype code with a slash separator", () => {
    expect(
      formatMscCode({
        primary: { phenotype: "SEB", grade: "G2" },
        secondary: { phenotype: "VAS", grade: "G1" },
      })
    ).toBe("MSC-SEB-G2/VAS-G1");
  });

  it("round-trips a primary-only code through parse → format", () => {
    const raw = "MSC-XER-G3";
    const parsed = parseMscCode(raw);
    expect(parsed).toEqual({ primary: { phenotype: "XER", grade: "G3" } });
    expect(formatMscCode(parsed as MscCodeSpec)).toBe(raw);
  });

  it("round-trips a multi-phenotype code", () => {
    const raw = "MSC-AGE-G2/CIC-G1";
    const parsed = parseMscCode(raw);
    expect(parsed).toEqual({
      primary: { phenotype: "AGE", grade: "G2" },
      secondary: { phenotype: "CIC", grade: "G1" },
    });
    expect(formatMscCode(parsed as MscCodeSpec)).toBe(raw);
  });

  it("accepts lowercase input and normalises output", () => {
    expect(parseMscCode("msc-nor-g0")).toEqual({
      primary: { phenotype: "NOR", grade: "G0" },
    });
  });

  it("returns null for malformed input", () => {
    for (const bad of ["", "MSC", "MSC-", "MSC-XXX-G2", "MSC-SEB-G9", "MSC-SEB-G2 VAS-G1", "123"]) {
      expect(parseMscCode(bad)).toBeNull();
    }
  });
});

// ---------------------------------------------------------------------------
// End-to-end encoder
// ---------------------------------------------------------------------------

describe("buildMscCodeFromAnalysis", () => {
  it("builds MSC-NOR-G0 for baseline skin with no observed defects", () => {
    const spec = buildMscCodeFromAnalysis({
      skinType: "normal",
      characteristics: [],
    });
    expect(formatMscCode(spec!)).toBe("MSC-NOR-G0");
  });

  it("builds MSC-SEB-G3 when AI reports high severity on a seborrhoeic patient", () => {
    const spec = buildMscCodeFromAnalysis({
      skinType: "seborrhoeic",
      characteristics: [
        { key: "comedonal_congestion", severity: "high" },
        { key: "shine", severity: "medium" },
      ],
    });
    expect(formatMscCode(spec!)).toBe("MSC-SEB-G3");
  });

  it("carries a secondary phenotype through to the formatted code", () => {
    const spec = buildMscCodeFromAnalysis({
      skinType: "seborrhoeic",
      characteristics: [{ key: "shine", severity: "medium" }],
      secondary: { phenotype: "VAS", grade: "G1" },
    });
    expect(formatMscCode(spec!)).toBe("MSC-SEB-G1/VAS-G1");
  });

  it("returns null for an unknown skin type string (defensive branch)", () => {
    const spec = buildMscCodeFromAnalysis({
      skinType: "??" as unknown as Parameters<typeof buildMscCodeFromAnalysis>[0]["skinType"],
      characteristics: [],
    });
    expect(spec).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// Patient-facing copy
// ---------------------------------------------------------------------------

describe("describeMscCodeForPatient", () => {
  it("composes a code + Polish label description", () => {
    expect(
      describeMscCodeForPatient({ primary: { phenotype: "SEB", grade: "G2" } })
    ).toMatch(/MSC-SEB-G2 — Łojotokowa/);
  });

  it("mentions the secondary phenotype in the narrative", () => {
    const description = describeMscCodeForPatient({
      primary: { phenotype: "SEB", grade: "G2" },
      secondary: { phenotype: "VAS", grade: "G1" },
    });
    expect(description).toMatch(/współistniejący czynnik: Naczynkowo-reaktywna/);
  });
});
