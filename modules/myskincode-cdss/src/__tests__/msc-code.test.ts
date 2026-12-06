import { describe, it, expect } from "vitest";
import {
  parseMscCode,
  isValidMscCode,
  mscCodeSchema,
  MSC_PHENOTYPES,
} from "@/lib/msc-code";

describe("parseMscCode — poprawne formaty", () => {
  it("parsuje pojedynczy fenotyp", () => {
    const r = parseMscCode("MSC-SEB-G2");
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.code.primary).toEqual({ phenotype: "SEB", grade: "G2" });
      expect(r.code.secondary).toBeNull();
      expect(r.code.canonical).toBe("MSC-SEB-G2");
    }
  });

  it("parsuje multi-fenotyp primary/secondary", () => {
    const r = parseMscCode("MSC-SEB-G2/VAS-G1");
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.code.primary).toEqual({ phenotype: "SEB", grade: "G2" });
      expect(r.code.secondary).toEqual({ phenotype: "VAS", grade: "G1" });
      expect(r.code.canonical).toBe("MSC-SEB-G2/VAS-G1");
    }
  });

  it("normalizuje wejście (trim + uppercase)", () => {
    const r = parseMscCode("  msc-xer-g2/rem-g0  ");
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.code.canonical).toBe("MSC-XER-G2/REM-G0");
  });

  it("akceptuje NOR-G0 i REM-G0 (G0 zarezerwowane dla NOR/REM)", () => {
    expect(parseMscCode("MSC-NOR-G0").ok).toBe(true);
    expect(parseMscCode("MSC-REM-G0").ok).toBe(true);
  });

  it("akceptuje REM we wszystkich stopniach G0-G3", () => {
    for (const g of ["G0", "G1", "G2", "G3"]) {
      expect(parseMscCode(`MSC-REM-${g}`).ok).toBe(true);
    }
  });

  it("akceptuje każdy fenotyp poza NOR w G1-G3", () => {
    for (const p of MSC_PHENOTYPES) {
      if (p === "NOR") continue;
      for (const g of ["G1", "G2", "G3"]) {
        expect(parseMscCode(`MSC-${p}-${g}`).ok).toBe(true);
      }
    }
  });

  it("przykłady multi-fenotyp z dokumentacji MSC-MATRIX V2", () => {
    for (const code of [
      "MSC-AGE-G2/CIC-G1",
      "MSC-XER-G2/REM-G0",
      "MSC-OIL-G1/MIX-G1",
      "MSC-CIC-G3/VAS-G1",
    ]) {
      expect(parseMscCode(code).ok).toBe(true);
    }
  });
});

describe("parseMscCode — błędne formaty", () => {
  it("odrzuca puste / nietekstowe wejście", () => {
    expect(parseMscCode("").ok).toBe(false);
    expect(parseMscCode("   ").ok).toBe(false);
    expect(parseMscCode(null).ok).toBe(false);
    expect(parseMscCode(undefined).ok).toBe(false);
    expect(parseMscCode(42).ok).toBe(false);
  });

  it("odrzuca brak prefiksu MSC-", () => {
    const r = parseMscCode("SEB-G2");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors[0].kind).toBe("prefix");
  });

  it("odrzuca niepoprawny format strukturalny", () => {
    for (const bad of ["MSC-SEB", "MSC--G2", "MSC-SEB-G2-X", "MSC-SEB G2", "MSC-SEB-G2/"]) {
      const r = parseMscCode(bad);
      expect(r.ok, `expected fail for ${bad}`).toBe(false);
    }
  });

  it("odrzuca nieznany fenotyp", () => {
    const r = parseMscCode("MSC-ZZZ-G2");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.some((e) => e.kind === "phenotype")).toBe(true);
  });

  it("odrzuca nieznany stopień", () => {
    const r = parseMscCode("MSC-SEB-G9");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.some((e) => e.kind === "grade")).toBe(true);
  });

  it("odrzuca G0 dla fenotypu innego niż NOR/REM", () => {
    const r = parseMscCode("MSC-SEB-G0");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.some((e) => e.kind === "grade_not_allowed")).toBe(true);
  });

  it("odrzuca NOR w stopniu innym niż G0", () => {
    const r = parseMscCode("MSC-NOR-G2");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.some((e) => e.kind === "grade_not_allowed")).toBe(true);
  });

  it("odrzuca duplikat fenotypu primary/secondary", () => {
    const r = parseMscCode("MSC-SEB-G2/SEB-G1");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.some((e) => e.kind === "duplicate_phenotype")).toBe(true);
  });

  it("odrzuca więcej niż dwa segmenty", () => {
    const r = parseMscCode("MSC-SEB-G2/VAS-G1/CIC-G1");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors[0].kind).toBe("too_many_segments");
  });

  it("propaguje błąd segmentu secondary", () => {
    const r = parseMscCode("MSC-SEB-G2/ZZZ-G1");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.some((e) => e.kind === "phenotype")).toBe(true);
  });
});

describe("isValidMscCode", () => {
  it("zwraca boolean zgodnie z parseMscCode", () => {
    expect(isValidMscCode("MSC-SEB-G2")).toBe(true);
    expect(isValidMscCode("MSC-SEB-G2/VAS-G1")).toBe(true);
    expect(isValidMscCode("MSC-NOR-G2")).toBe(false);
    expect(isValidMscCode("śmieci")).toBe(false);
  });
});

describe("mscCodeSchema (Zod)", () => {
  it("zwraca kanoniczną postać przy poprawnym kodzie", () => {
    const r = mscCodeSchema.safeParse("  msc-seb-g2/vas-g1 ");
    expect(r.success).toBe(true);
    if (r.success) expect(r.data).toBe("MSC-SEB-G2/VAS-G1");
  });

  it("zwraca błąd Zod przy pustym wejściu", () => {
    const r = mscCodeSchema.safeParse("");
    expect(r.success).toBe(false);
  });

  it("zwraca błąd Zod przy nieznanym fenotypie", () => {
    const r = mscCodeSchema.safeParse("MSC-ZZZ-G2");
    expect(r.success).toBe(false);
    if (!r.success) {
      const msg = r.error.issues.map((i) => i.message).join(" ");
      expect(msg).toMatch(/fenotyp/i);
    }
  });

  it("zwraca błąd Zod przy G0 dla niedozwolonego fenotypu", () => {
    const r = mscCodeSchema.safeParse("MSC-SEB-G0");
    expect(r.success).toBe(false);
  });

  it("odrzuca zbyt długi ciąg (limit 32 znaki)", () => {
    const r = mscCodeSchema.safeParse("MSC-SEB-G2/VAS-G1" + "X".repeat(64));
    expect(r.success).toBe(false);
  });
});

describe("parseMscCode — przypadki brzegowe (whitespace, case, znaki specjalne)", () => {
  it("akceptuje mixed-case i przywraca kanoniczną postać UPPERCASE", () => {
    for (const v of ["msc-seb-g2", "Msc-Seb-G2", "mSc-sEb-g2", "MSC-seb-G2"]) {
      const r = parseMscCode(v);
      expect(r.ok, v).toBe(true);
      if (r.ok) expect(r.code.canonical).toBe("MSC-SEB-G2");
    }
  });

  it("akceptuje zewnętrzne whitespace (spacje, taby, newline, CR)", () => {
    for (const v of ["\tMSC-SEB-G2\t", "\nMSC-SEB-G2\n", " \r\n MSC-SEB-G2 \r\n "]) {
      expect(parseMscCode(v).ok, JSON.stringify(v)).toBe(true);
    }
  });

  it("odrzuca whitespace wewnątrz kodu", () => {
    for (const v of [
      "MSC -SEB-G2",
      "MSC- SEB-G2",
      "MSC-SEB -G2",
      "MSC-SEB- G2",
      "MSC-SEB-G2 /VAS-G1",
      "MSC-SEB-G2/ VAS-G1",
      "MSC-S EB-G2",
      "MSC\tSEB-G2",
    ]) {
      expect(parseMscCode(v).ok, v).toBe(false);
    }
  });

  it("odrzuca niełamliwą spację (NBSP, U+00A0) w środku kodu", () => {
    expect(parseMscCode("MSC-SEB\u00A0G2").ok).toBe(false);
    expect(parseMscCode("MSC-SEB-G2\u00A0/VAS-G1").ok).toBe(false);
  });

  it("toleruje NBSP na krawędziach poprzez trim", () => {
    // String.prototype.trim usuwa Unicode whitespace, w tym NBSP.
    const r = parseMscCode("\u00A0MSC-SEB-G2\u00A0");
    expect(r.ok).toBe(true);
  });

  it("odrzuca znaki specjalne i interpunkcję", () => {
    for (const v of [
      "MSC_SEB_G2",
      "MSC.SEB.G2",
      "MSC:SEB:G2",
      "MSC-SEB-G2;",
      "MSC-SEB-G2.",
      "MSC-SEB-G2!",
      "MSC-SEB-G2?",
      "MSC-SEB-G2,VAS-G1",
      "MSC-SEB-G2\\VAS-G1",
      "MSC-SEB-G2|VAS-G1",
      "MSC-SEB-G2+VAS-G1",
      "MSC-SEB-G2&VAS-G1",
      "MSC–SEB–G2", // en-dash zamiast myślnika
      "MSC—SEB—G2", // em-dash
      "MSC-SEB-G2/VAS-G1/",
      "/MSC-SEB-G2",
    ]) {
      expect(parseMscCode(v).ok, v).toBe(false);
    }
  });

  it("odrzuca cyfry / Unicode w nazwie fenotypu", () => {
    for (const v of ["MSC-S3B-G2", "MSC-SE1-G2", "MSC-SĘB-G2", "MSC-СЕБ-G2", "MSC-S-G2"]) {
      expect(parseMscCode(v).ok, v).toBe(false);
    }
  });

  it("odrzuca wieloznakowe / błędne stopnie", () => {
    for (const v of ["MSC-SEB-GG2", "MSC-SEB-G10", "MSC-SEB-G", "MSC-SEB-2", "MSC-SEB-Grade2"]) {
      expect(parseMscCode(v).ok, v).toBe(false);
    }
  });

  it("odrzuca emoji / znaki kontrolne", () => {
    for (const v of ["MSC-SEB-G2🔥", "MSC-SEB-G2\u0000", "MSC-\u200BSEB-G2"]) {
      expect(parseMscCode(v).ok, v).toBe(false);
    }
  });

  it("odrzuca podwójne ukośniki i puste segmenty", () => {
    for (const v of ["MSC-SEB-G2//VAS-G1", "MSC-SEB-G2/", "MSC-/VAS-G1"]) {
      expect(parseMscCode(v).ok, v).toBe(false);
    }
  });

  it("odrzuca prefiks niepełny / zniekształcony", () => {
    for (const v of ["MS-SEB-G2", "MSCC-SEB-G2", "MSC SEB-G2"]) {
      expect(parseMscCode(v).ok, v).toBe(false);
    }
  });
});
