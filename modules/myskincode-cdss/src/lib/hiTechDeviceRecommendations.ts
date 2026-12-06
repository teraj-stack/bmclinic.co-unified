import type { HiTechDeviceSeed } from "./hiTechDeviceCatalog";
import type { SupportedSkinType } from "./skinAnalysisConfig";
import { observedCharacteristicCatalog } from "./skinAnalysisConfig";
import type { ObservedCharacteristicKey } from "./hiTechDeviceCatalog";

/**
 * Catalog record shape consumed by the recommender. In the original Drizzle
 * project this was `HiTechDeviceCatalogRecord` from `./db` (a select row +
 * joined `laserKnowledge`). For TanStack/Lovable we keep the same field
 * surface but derive it from the seed type so the recommender works
 * directly against either DB rows or the in-memory seed catalog.
 */
export type HiTechDeviceCatalogRecord = Omit<
  HiTechDeviceSeed,
  "isProfessionalOnly"
> & {
  id: number;
  isProfessionalOnly: boolean;
  laserKnowledge: unknown | null;
};

export type AnalysisObservedCharacteristicInput = {
  key: ObservedCharacteristicKey;
};

export type HiTechSelectionInput = {
  skinType: SupportedSkinType;
  observedCharacteristics: AnalysisObservedCharacteristicInput[];
};

export type RecommendedHiTechDevice = {
  key: string;
  label: string;
  reason: string;
  positioning: string;
  caution: string;
  technologyFamily: string;
  deviceMode: string | null;
  mechanismSummary: string;
  primaryBenefits: string[];
  supportiveSkinProfiles: string[];
  downtimeProfile: HiTechDeviceCatalogRecord["downtimeProfile"];
  invasivenessLevel: HiTechDeviceCatalogRecord["invasivenessLevel"];
  evidenceConfidence: HiTechDeviceCatalogRecord["evidenceConfidence"];
  sourceDocuments: string[];
  isProfessionalOnly: boolean;
  laserKnowledge: HiTechDeviceCatalogRecord["laserKnowledge"];
};

const observedCharacteristicLabelMap = Object.fromEntries(
  observedCharacteristicCatalog.map(item => [item.key, item.label])
) as Record<ObservedCharacteristicKey, string>;

const combinationSupportKeys: ObservedCharacteristicKey[] = [
  "texture_irregularity",
  "visible_pores",
  "comedonal_congestion",
];

const drySupportKeys: ObservedCharacteristicKey[] = ["barrier_impairment"];
const oilySupportKeys: ObservedCharacteristicKey[] = ["comedonal_congestion"];

/**
 * Technology-family affinity for the five new clinical skin types.
 *
 * Admins can still override the ranking per-device via `suitableSkinTypes` in
 * AdminHiTechCatalog. This map acts as a safety net so that the five new types
 * get *some* sensible ranking against the seeded catalog even before admin
 * records are updated to declare compatibility explicitly.
 *
 * Values are matched case-insensitively against `device.technologyFamily`
 * (Polish strings like "laser", "radiofrekwencja", "plazma", "fototerapia",
 * "karboksyterapia", "ultradźwięki").
 */
const technologyFamilyAffinity: Partial<Record<SupportedSkinType, string[]>> = {
  seborrhoeic: ["plazma", "fototerapia"],
  vascular_reactive: ["laser", "fototerapia"],
  mature_sagging: ["ultradźwięki", "radiofrekwencja"],
  scarred: ["laser", "radiofrekwencja"],
  remodeled: ["fototerapia", "karboksyterapia"],
};

const normalizeFamily = (family: string): string =>
  family.toLowerCase().trim();

function unique<T>(values: T[]) {
  return values.filter((value, index) => values.indexOf(value) === index);
}

export function scoreHiTechDevice(
  device: HiTechDeviceCatalogRecord,
  input: HiTechSelectionInput
) {
  const observedKeys = input.observedCharacteristics.map(c => c.key);
  const matchedCharacteristics = unique(
    device.suitableCharacteristics.filter(key => observedKeys.includes(key))
  );
  const matchedSkinType = device.suitableSkinTypes.includes(input.skinType);

  let score = device.rankingWeight;
  score += matchedCharacteristics.length * 2.25;
  if (matchedSkinType) score += 1.25;

  if (
    input.skinType === "combination" &&
    combinationSupportKeys.some(key => matchedCharacteristics.includes(key))
  ) {
    score += 0.75;
  }
  if (input.skinType === "dry" && drySupportKeys.some(key => matchedCharacteristics.includes(key))) {
    score += 0.5;
  }
  if (input.skinType === "oily" && oilySupportKeys.some(key => matchedCharacteristics.includes(key))) {
    score += 0.5;
  }
  if (input.skinType === "normal" && device.evidenceConfidence === "strong") {
    score += 0.25;
  }

  const affinityFamilies = technologyFamilyAffinity[input.skinType];
  if (affinityFamilies && affinityFamilies.length > 0) {
    const deviceFamily = normalizeFamily(device.technologyFamily);
    if (affinityFamilies.some(fam => deviceFamily.includes(fam))) {
      score += 1.0;
    }
  }

  if (
    input.skinType === "remodeled" &&
    device.invasivenessLevel === "high" &&
    !matchedSkinType
  ) {
    score -= 1.5;
  }

  return { score, matchedSkinType, matchedCharacteristics };
}

export function buildHiTechReason(
  device: HiTechDeviceCatalogRecord,
  matchedCharacteristics: ObservedCharacteristicKey[]
) {
  if (matchedCharacteristics.length === 0) {
    return `${device.recommendationCopy} Ostateczna kwalifikacja wymaga jednak konsultacji i doboru parametrów przez specjalistę.`;
  }
  const readableCharacteristics = matchedCharacteristics.map(
    key => observedCharacteristicLabelMap[key] ?? key
  );
  return `${device.recommendationCopy} W tym przypadku technologia może być omawiana ze specjalistą szczególnie ze względu na: ${readableCharacteristics.join(", ")}.`;
}

export function selectRecommendedHiTechDevices(
  catalog: HiTechDeviceCatalogRecord[],
  input: HiTechSelectionInput,
  limit = 3
): RecommendedHiTechDevice[] {
  return catalog
    .map(device => {
      const { score, matchedCharacteristics } = scoreHiTechDevice(device, input);
      return { device, score, matchedCharacteristics };
    })
    .filter(item => item.score > 0)
    .sort((left, right) => right.score - left.score)
    .slice(0, limit)
    .map(({ device, matchedCharacteristics }) => ({
      key: device.slug,
      label: device.displayName,
      reason: buildHiTechReason(device, matchedCharacteristics),
      positioning: device.positioning,
      caution: device.caution,
      technologyFamily: device.technologyFamily,
      deviceMode: device.deviceMode,
      mechanismSummary: device.mechanismSummary,
      primaryBenefits: device.primaryBenefits,
      supportiveSkinProfiles: device.supportiveSkinProfiles,
      downtimeProfile: device.downtimeProfile,
      invasivenessLevel: device.invasivenessLevel,
      evidenceConfidence: device.evidenceConfidence,
      sourceDocuments: device.sourceDocuments,
      isProfessionalOnly: device.isProfessionalOnly,
      laserKnowledge: device.laserKnowledge,
    }));
}
