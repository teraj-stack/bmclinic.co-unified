import { describe, expect, it } from "vitest";
import { hiTechDeviceSeedCatalog } from "../hiTechDeviceCatalog";
import { supportedSkinTypes, type SupportedSkinType } from "../skinAnalysisConfig";

type DeviceSlug = (typeof hiTechDeviceSeedCatalog)[number]["slug"];

const getDevice = (slug: DeviceSlug) => {
  const device = hiTechDeviceSeedCatalog.find(
    (d: (typeof hiTechDeviceSeedCatalog)[number]) => d.slug === slug
  );
  if (!device) throw new Error(`seed catalog missing device: ${slug}`);
  return device;
};

describe("hiTechDeviceSeedCatalog — clinical skin type coverage", () => {
  const expectedCoverage: Array<[string, string[]]> = [
    ["cold-plasma-cap", ["seborrhoeic", "vascular_reactive", "scarred", "remodeled"]],
    ["led-photobiomodulation-pbm", ["seborrhoeic", "vascular_reactive", "scarred", "remodeled", "mature_sagging"]],
    ["carboxytherapy-co2", ["mature_sagging", "remodeled"]],
    ["nd-yag-long-pulse-1064", ["vascular_reactive"]],
    ["nd-yag-picosecond-1064", ["scarred"]],
    ["erbium-thulium-hybrid-1550-1927", ["scarred", "mature_sagging", "seborrhoeic"]],
    ["rf-microneedling-secret-2", ["mature_sagging", "scarred", "remodeled"]],
    ["hifu-focused-ultrasound", ["mature_sagging"]],
  ];

  for (const [slug, expected] of expectedCoverage) {
    it(`device ${slug} covers clinical types ${JSON.stringify(expected)}`, () => {
      const device = getDevice(slug as DeviceSlug);
      for (const skinType of expected) {
        expect(device.suitableSkinTypes).toContain(skinType as SupportedSkinType);
      }
    });
  }

  it("every device keeps at least one of the four historical cosmetic types for backward compatibility", () => {
    const legacy = new Set(["dry", "oily", "combination", "normal"]);
    for (const device of hiTechDeviceSeedCatalog) {
      const overlap = device.suitableSkinTypes.filter((t: SupportedSkinType) => legacy.has(t));
      expect(
        overlap.length,
        `device ${device.slug} must still cover at least one legacy type`
      ).toBeGreaterThan(0);
    }
  });

  it("every listed skin type is a member of the supportedSkinTypes enum", () => {
    const enumSet = new Set<string>(supportedSkinTypes);
    for (const device of hiTechDeviceSeedCatalog) {
      for (const skinType of device.suitableSkinTypes) {
        expect(enumSet.has(skinType), `${device.slug}: unknown skin type ${skinType}`).toBe(true);
      }
    }
  });

  it("at least one device covers each of the five new clinical types", () => {
    const newTypes = [
      "seborrhoeic",
      "vascular_reactive",
      "mature_sagging",
      "scarred",
      "remodeled",
    ] as const;

    for (const clinical of newTypes) {
      const covering = hiTechDeviceSeedCatalog.filter(
        (d: (typeof hiTechDeviceSeedCatalog)[number]) =>
          (d.suitableSkinTypes as readonly string[]).includes(clinical)
      );
      expect(
        covering.length,
        `no Hi-Tech device in seed catalog covers clinical type ${clinical}`
      ).toBeGreaterThan(0);
    }
  });
});
