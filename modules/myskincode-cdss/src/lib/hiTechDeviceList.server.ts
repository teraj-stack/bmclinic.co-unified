/**
 * Adapter that exposes the in-memory Hi-Tech device catalog as the
 * `HiTechDeviceCatalogRecord[]` shape expected by the recommender. In the
 * MySQL/Drizzle source this was a DB query; here the catalog is a
 * code-resident seed (see `hiTechDeviceCatalog.ts`).
 */

import { hiTechDeviceSeedCatalog } from "./hiTechDeviceCatalog";
import type { HiTechDeviceCatalogRecord } from "./hiTechDeviceRecommendations";

export async function listHiTechDevices(): Promise<HiTechDeviceCatalogRecord[]> {
  return hiTechDeviceSeedCatalog.map((seed, index) => ({
    ...seed,
    id: index + 1,
    isProfessionalOnly: Boolean(seed.isProfessionalOnly),
    laserKnowledge: null,
  }));
}
