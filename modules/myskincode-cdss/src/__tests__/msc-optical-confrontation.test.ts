import { describe, expect, it } from "vitest";
import { orientationToUpVector, computePlaneDeviation } from "@/components/myskincode/CameraGuides";
import {
  extractWhiteCardCalibrationFromRgba,
  analyzeMacroKeratinizationRgba,
  computeOpticalMscConfrontation,
} from "@/lib/mscOpticalConfrontation";
import { isValidMscCode } from "@/lib/msc-code";

describe("LevelBubble 3D orientation math (vertical face vs horizontal table)", () => {
  it("reads 0° deviation when phone is held vertically in front of face (beta=90°, even with gimbal gamma swings)", () => {
    for (const gamma of [0, 35, -75, 85]) {
      const u = orientationToUpVector(90, gamma);
      const dev = computePlaneDeviation(u, [0, 1, 0]);
      expect(dev.totalDeg).toBeLessThan(0.5);
    }
  });

  it("reads ~15° pitch deviation when phone is tilted 15° from vertical face plane (beta=75°, gamma=0°)", () => {
    const u = orientationToUpVector(75, 0);
    const dev = computePlaneDeviation(u, [0, 1, 0]);
    expect(Math.round(dev.totalDeg)).toBe(15);
  });

  it("reads 0° deviation in horizontal mode when phone is flat over couch/card (beta=0°, gamma=0°)", () => {
    const u = orientationToUpVector(0, 0);
    const dev = computePlaneDeviation(u, [0, 0, 1]);
    expect(dev.totalDeg).toBeLessThan(0.1);
  });
});

describe("3-Parameter MySkinCode Optical Confrontation & Procedure Mapping", () => {
  it("calibrates warm lamp cast on white card to neutral D65 gains", () => {
    const w = 64, h = 64;
    const rgba = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < rgba.length; i += 4) {
      rgba[i] = 228;     // warm R
      rgba[i + 1] = 205; // G
      rgba[i + 2] = 182; // low B
      rgba[i + 3] = 255;
    }
    const cal = extractWhiteCardCalibrationFromRgba(rgba, w, h);
    expect(cal.lightingHomogeneous).toBe(true);
    expect(cal.gains.red).toBeLessThan(1);
    expect(cal.gains.blue).toBeGreaterThan(1);
    expect(cal.residualDeltaE).toBeLessThan(2.5);
  });

  it("detects parakeratotic desquamation flakes in macro close-up and maps to valid MSC-XER code + barrier procedures", () => {
    const w = 96, h = 96;
    const overview = new Uint8ClampedArray(w * h * 4);
    const macro = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        overview[idx] = 158;
        overview[idx + 1] = 138;
        overview[idx + 2] = 128;
        overview[idx + 3] = 255;

        // Dry matte base + bright parakeratotic micro-flakes every few pixels
        const isFlake = (x % 5 === 0 && y % 4 === 0) || (x % 7 === 1 && y % 6 === 2);
        const delta = isFlake ? 52 : ((x + y) % 2 === 0 ? -8 : 4);
        macro[idx] = Math.min(250, 138 + delta);
        macro[idx + 1] = Math.min(250, 126 + delta);
        macro[idx + 2] = Math.min(250, 122 + delta);
        macro[idx + 3] = 255;
      }
    }

    const ker = analyzeMacroKeratinizationRgba(macro, w, h, { fromDedicatedMacroShot: true });
    expect(ker.keratinizationIndex).toBeGreaterThan(25);
    expect(ker.desquamationFlakePct).toBeGreaterThan(2);

    const conf = computeOpticalMscConfrontation({
      overviewRgba: overview,
      overviewWidth: w,
      overviewHeight: h,
      macroRgba: macro,
      macroWidth: w,
      macroHeight: h,
      checklist: { fillers: "no" },
    });

    expect(isValidMscCode(conf.code)).toBe(true);
    expect(conf.primary.phenotype).toBe("XER");
    expect(conf.assignedProcedures.length).toBeGreaterThan(0);
  });

  it("excludes picosecond PicoKing procedure when patient reports HA fillers / botox", () => {
    const w = 64, h = 64;
    const overview = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        const shine = x % 4 === 0 && y % 4 === 0 ? 75 : 0;
        overview[idx] = Math.min(255, 175 + shine);
        overview[idx + 1] = Math.min(255, 150 + shine);
        overview[idx + 2] = Math.min(255, 138 + shine);
        overview[idx + 3] = 255;
      }
    }
    const conf = computeOpticalMscConfrontation({
      overviewRgba: overview,
      overviewWidth: w,
      overviewHeight: h,
      checklist: { wiek: 46, objawy: ["wiotkość", "przebarwienia"], fillers: "yes" },
    });
    expect(isValidMscCode(conf.code)).toBe(true);
    expect(conf.assignedProcedures.some((p) => p.deviceId === "picoking")).toBe(false);
    expect(conf.fillerExclusionApplied).toBe(true);
  });
});
