import { describe, expect, it } from "vitest";
import {
  buildSkinAnalysisSystemPrompt,
  photoGuidelines,
  skincareRecommendationCatalog,
  skinAnalysisOutputSchema,
  supportedSkinTypeClinicalCues,
  supportedSkinTypeLabels,
  supportedSkinTypes,
} from "../skinAnalysisConfig";

describe("supportedSkinTypes — 9 clinical classes", () => {
  it("contains both the cosmetic baseline and the five clinical extensions", () => {
    expect(supportedSkinTypes).toEqual([
      "dry",
      "oily",
      "combination",
      "normal",
      "seborrhoeic",
      "vascular_reactive",
      "mature_sagging",
      "scarred",
      "remodeled",
    ]);
  });

  it("exposes a Polish label for every type", () => {
    for (const key of supportedSkinTypes) {
      expect(supportedSkinTypeLabels[key]).toBeTruthy();
      expect(supportedSkinTypeLabels[key].length).toBeGreaterThan(3);
    }
  });

  it("exposes a clinical cue for every type", () => {
    for (const key of supportedSkinTypes) {
      expect(supportedSkinTypeClinicalCues[key]).toBeTruthy();
    }
  });
});

describe("skinAnalysisOutputSchema", () => {
  it("mirrors the 9-value enum in the JSON schema description", () => {
    const typeEnum = (
      (skinAnalysisOutputSchema.schema as {
        properties: { skinType: { enum: readonly string[] } };
      }).properties.skinType.enum
    );
    expect(typeEnum).toEqual(supportedSkinTypes);
  });
});

describe("buildSkinAnalysisSystemPrompt", () => {
  const prompt = buildSkinAnalysisSystemPrompt();

  it("lists every supported skin type with its clinical cue", () => {
    for (const key of supportedSkinTypes) {
      expect(prompt).toContain(`- ${key}:`);
    }
  });

  it("includes explicit differentiators for close-sounding pairs", () => {
    expect(prompt).toMatch(/Różnicowanie oily vs seborrhoeic/i);
    expect(prompt).toMatch(/Różnicowanie mature_sagging vs remodeled/i);
  });

  it("forbids aggressive recommendations for remodeled skin", () => {
    expect(prompt).toMatch(/remodeled.*nie sugeruj silnych aktywów/i);
  });

  it("reminds the model of the morning / 30-minutes-post-wash / no-cosmetics capture protocol", () => {
    expect(prompt).toMatch(/rano po przebudzeniu/i);
    expect(prompt).toMatch(/30 minut po umyciu/i);
    expect(prompt).toMatch(/bez nało[żz]onych kosmetyk/i);
  });
});

describe("photoGuidelines", () => {
  it("tells the user to photograph in the morning", () => {
    expect(photoGuidelines.some((line: string) => /rano/i.test(line))).toBe(true);
  });

  it("tells the user to wait ~30 minutes after washing", () => {
    expect(photoGuidelines.some((line: string) => /30 minut/i.test(line))).toBe(true);
  });

  it("tells the user to apply no cosmetics before the shot", () => {
    expect(
      photoGuidelines.some((line: string) => /nie nak[ł]adaj.*kosmetyk/i.test(line))
    ).toBe(true);
  });
});

describe("skincareRecommendationCatalog — per new clinical type", () => {
  it.each([
    "seborrhoeic_balance",
    "vascular_calming",
    "mature_firming",
    "scar_texture_support",
    "post_procedure_maintenance",
  ] as const)("contains a recommendation bundle for %s", key => {
    const catalog = skincareRecommendationCatalog as Record<
      string,
      { title: string; reason: string; howToApply: string }
    >;
    expect(catalog[key]).toBeDefined();
    expect(catalog[key].title).toBeTruthy();
    expect(catalog[key].reason.length).toBeGreaterThan(40);
    expect(catalog[key].howToApply.length).toBeGreaterThan(40);
  });
});
