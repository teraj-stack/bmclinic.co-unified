import { describe, expect, it } from "vitest";
import {
  buildColorCardCalibrationPromptSection,
  buildSkinAnalysisSystemPrompt,
} from "../skinAnalysisConfig";

describe("buildColorCardCalibrationPromptSection", () => {
  it("returns an empty string when no calibration block is supplied", () => {
    expect(buildColorCardCalibrationPromptSection(undefined)).toBe("");
    expect(buildColorCardCalibrationPromptSection(null)).toBe("");
  });

  it("warns the model when the card was not detected", () => {
    const section = buildColorCardCalibrationPromptSection({
      detected: false,
      status: "skipped",
    });
    expect(section).toMatch(/REFERENCJA KOLORYSTYCZNA/);
    expect(section).toMatch(/nie wykryto/i);
    expect(section).toMatch(/analysisLimitations/);
  });

  it("tells the model the card is present and the image is colour-calibrated", () => {
    const section = buildColorCardCalibrationPromptSection({
      detected: true,
      applied: true,
      status: "applied",
      score: 82,
      correctionStrength: 0.43,
      gains: { red: 1.05, green: 0.98, blue: 0.93 },
    });
    expect(section).toMatch(/MySkinCode Color Card/);
    expect(section).toMatch(/82\/100/);
    expect(section).toMatch(/43%/);
    expect(section).toMatch(/R×1\.05/);
    expect(section).toMatch(/skalibrowan[ay]/i);
    // Safety clause must always be present.
    expect(section).toMatch(/nie przypisuj pewności klinicznej/i);
  });

  it("flags detected-but-not-applied state so the model weights colour hints moderately", () => {
    const section = buildColorCardCalibrationPromptSection({
      detected: true,
      applied: false,
      status: "available",
      score: 58,
    });
    expect(section).toMatch(/Karta jest widoczna/);
    expect(section).toMatch(/nie została zastosowana/);
    expect(section).not.toMatch(/43%/);
  });

  it("omits gain parenthetical when gains are absent", () => {
    const section = buildColorCardCalibrationPromptSection({
      detected: true,
      applied: true,
      status: "applied",
      score: 77,
      correctionStrength: 0.35,
    });
    expect(section).not.toMatch(/wzmocnienia:/);
    expect(section).toMatch(/35%/);
  });
});

describe("buildSkinAnalysisSystemPrompt — calibration integration", () => {
  it("is backward compatible when no calibration is passed", () => {
    const prompt = buildSkinAnalysisSystemPrompt();
    expect(prompt).not.toMatch(/REFERENCJA KOLORYSTYCZNA/);
  });

  it("injects the calibration section when calibration is supplied", () => {
    const prompt = buildSkinAnalysisSystemPrompt({
      detected: true,
      applied: true,
      status: "applied",
      score: 91,
      correctionStrength: 0.5,
      gains: { red: 1.04, green: 0.99, blue: 0.97 },
    });
    expect(prompt).toMatch(/REFERENCJA KOLORYSTYCZNA/);
    expect(prompt).toMatch(/91\/100/);
    // Existing prompt content is preserved — the calibration section is appended, not substituted.
    expect(prompt).toMatch(/jesteś ostrożnym asystentem/i);
    expect(prompt).toMatch(/rano po przebudzeniu/i);
  });

  it("injects the not-detected warning when the card is missing", () => {
    const prompt = buildSkinAnalysisSystemPrompt({
      detected: false,
      status: "skipped",
    });
    expect(prompt).toMatch(/nie wykryto/i);
    expect(prompt).toMatch(/jesteś ostrożnym asystentem/i);
  });
});
