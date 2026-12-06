import { describe, expect, it } from "vitest";
import type { HiTechDeviceCatalogRecord } from "../hiTechDeviceRecommendations";
import {
  scoreHiTechDevice,
  selectRecommendedHiTechDevices,
} from "../hiTechDeviceRecommendations";

const makeDevice = (
  overrides: Partial<HiTechDeviceCatalogRecord> & {
    slug: string;
    technologyFamily: string;
  }
): HiTechDeviceCatalogRecord =>
  ({
    id: 0,
    displayName: overrides.displayName ?? overrides.slug,
    deviceMode: null,
    positioning: "",
    mechanismSummary: "",
    recommendationCopy: "",
    caution: "",
    primaryBenefits: [],
    supportiveSkinProfiles: [],
    suitableCharacteristics: [],
    suitableSkinTypes: [],
    downtimeProfile: "minimal",
    invasivenessLevel: "low",
    evidenceConfidence: "moderate",
    sourceDocuments: [],
    rankingWeight: 1,
    isProfessionalOnly: true,
    laserKnowledge: null,
    ...overrides,
  } as unknown as HiTechDeviceCatalogRecord);

describe("scoreHiTechDevice — technology-family affinity for new types", () => {
  it("boosts plasma over unrelated families for seborrhoeic skin", () => {
    const plasma = makeDevice({ slug: "cold-plasma", technologyFamily: "plazma" });
    const ndyag = makeDevice({ slug: "nd-yag", technologyFamily: "laser" });

    const plasmaScore = scoreHiTechDevice(plasma, { skinType: "seborrhoeic", observedCharacteristics: [] }).score;
    const ndyagScore = scoreHiTechDevice(ndyag, { skinType: "seborrhoeic", observedCharacteristics: [] }).score;

    expect(plasmaScore).toBeGreaterThan(ndyagScore);
  });

  it("prefers laser (Nd:YAG) and phototherapy for vascular_reactive skin", () => {
    const laser = makeDevice({ slug: "ndyag", technologyFamily: "laser" });
    const led = makeDevice({ slug: "led", technologyFamily: "fototerapia" });
    const hifu = makeDevice({ slug: "hifu", technologyFamily: "ultradźwięki" });

    const laserScore = scoreHiTechDevice(laser, { skinType: "vascular_reactive", observedCharacteristics: [] }).score;
    const ledScore = scoreHiTechDevice(led, { skinType: "vascular_reactive", observedCharacteristics: [] }).score;
    const hifuScore = scoreHiTechDevice(hifu, { skinType: "vascular_reactive", observedCharacteristics: [] }).score;

    expect(laserScore).toBeGreaterThan(hifuScore);
    expect(ledScore).toBeGreaterThan(hifuScore);
  });

  it("prefers HIFU and RF microneedling for mature_sagging skin", () => {
    const hifu = makeDevice({ slug: "hifu", technologyFamily: "ultradźwięki" });
    const rf = makeDevice({ slug: "rf-microneedling", technologyFamily: "radiofrekwencja" });
    const plasma = makeDevice({ slug: "plasma", technologyFamily: "plazma" });

    const hifuScore = scoreHiTechDevice(hifu, { skinType: "mature_sagging", observedCharacteristics: [] }).score;
    const rfScore = scoreHiTechDevice(rf, { skinType: "mature_sagging", observedCharacteristics: [] }).score;
    const plasmaScore = scoreHiTechDevice(plasma, { skinType: "mature_sagging", observedCharacteristics: [] }).score;

    expect(hifuScore).toBeGreaterThan(plasmaScore);
    expect(rfScore).toBeGreaterThan(plasmaScore);
  });

  it("prefers laser and RF microneedling for scarred skin", () => {
    const pico = makeDevice({ slug: "pico", technologyFamily: "laser" });
    const rf = makeDevice({ slug: "rf-mn", technologyFamily: "radiofrekwencja" });
    const carbo = makeDevice({ slug: "carbo", technologyFamily: "karboksyterapia" });

    const picoScore = scoreHiTechDevice(pico, { skinType: "scarred", observedCharacteristics: [] }).score;
    const rfScore = scoreHiTechDevice(rf, { skinType: "scarred", observedCharacteristics: [] }).score;
    const carboScore = scoreHiTechDevice(carbo, { skinType: "scarred", observedCharacteristics: [] }).score;

    expect(picoScore).toBeGreaterThan(carboScore);
    expect(rfScore).toBeGreaterThan(carboScore);
  });

  it("penalizes high-invasiveness devices for remodeled skin (maintenance phase)", () => {
    const invasiveLaser = makeDevice({
      slug: "invasive-laser",
      technologyFamily: "laser",
      invasivenessLevel: "high",
    });
    const led = makeDevice({
      slug: "led-pbm",
      technologyFamily: "fototerapia",
      invasivenessLevel: "low",
    });

    const invasiveScore = scoreHiTechDevice(invasiveLaser, { skinType: "remodeled", observedCharacteristics: [] }).score;
    const ledScore = scoreHiTechDevice(led, { skinType: "remodeled", observedCharacteristics: [] }).score;

    expect(invasiveScore).toBeLessThan(ledScore);
  });

  it("does not penalize high-invasiveness device for remodeled when admin opted the record in", () => {
    const explicit = makeDevice({
      slug: "opt-in",
      technologyFamily: "laser",
      invasivenessLevel: "high",
      suitableSkinTypes: ["remodeled"],
    });
    const generic = makeDevice({
      slug: "generic",
      technologyFamily: "laser",
      invasivenessLevel: "high",
    });

    const explicitScore = scoreHiTechDevice(explicit, { skinType: "remodeled", observedCharacteristics: [] }).score;
    const genericScore = scoreHiTechDevice(generic, { skinType: "remodeled", observedCharacteristics: [] }).score;

    expect(explicitScore).toBeGreaterThan(genericScore);
  });
});

describe("selectRecommendedHiTechDevices — top pick per new type", () => {
  const catalog: HiTechDeviceCatalogRecord[] = [
    makeDevice({ slug: "plasma", technologyFamily: "plazma" }),
    makeDevice({ slug: "led", technologyFamily: "fototerapia" }),
    makeDevice({ slug: "ndyag", technologyFamily: "laser" }),
    makeDevice({ slug: "rf-microneedling", technologyFamily: "radiofrekwencja" }),
    makeDevice({ slug: "hifu", technologyFamily: "ultradźwięki" }),
    makeDevice({ slug: "carbo", technologyFamily: "karboksyterapia" }),
  ];

  it.each([
    ["seborrhoeic", /plasma|led/],
    ["vascular_reactive", /ndyag|led/],
    ["mature_sagging", /hifu|rf-microneedling/],
    ["scarred", /ndyag|rf-microneedling/],
    ["remodeled", /led|carbo/],
  ] as const)("top recommendation for %s matches %p", (skinType, pattern) => {
    const result = selectRecommendedHiTechDevices(catalog, {
      skinType,
      observedCharacteristics: [],
    });
    expect(result[0]?.key).toMatch(pattern);
  });
});
