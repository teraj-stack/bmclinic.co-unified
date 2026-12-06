import { describe, expect, it } from "vitest";
import {
  buildNdYagHubHead,
  HUB_SITE_URL,
  LASERY_CLUSTERS,
} from "@/components/NdYagHubLayout";
import {
  buildHubFaqHead,
  HUB_TO_FAQ_SLUG,
} from "@/components/HubFaqPageLayout";
import {
  LASER_IPL_FAQ,
  LASER_KTP_PDL_FAQ,
  LASER_PIKOSEKUNDOWY_FAQ,
  LASER_TULOWY_VS_CO2_FAQ,
} from "@/lib/hub-faq-lasery";

describe("Nowe huby laserowe (IPL, KTP/PDL, Tulowy vs CO2, Pico EL950)", () => {
  it("HUB_SITE_URL wskazuje na https://myskincode.dev", () => {
    expect(HUB_SITE_URL).toBe("https://myskincode.dev");
  });

  it("każdy z 4 nowych hubów w LASERY_CLUSTERS ma przypisaną stronę FAQ i kanoniczny URL", () => {
    expect(LASERY_CLUSTERS).toHaveLength(4);
    for (const hub of LASERY_CLUSTERS) {
      expect(HUB_TO_FAQ_SLUG[hub.to]).toBe(`${hub.to}-faq`);
      const head = buildNdYagHubHead({
        path: hub.to,
        title: hub.label,
        description: hub.shortDesc,
        breadcrumbName: hub.label,
      });
      expect(head.links).toEqual([
        { rel: "canonical", href: `https://myskincode.dev${hub.to}` },
      ]);
    }
  });

  it("wszystkie 4 konfiguracje FAQ mają co najmniej 5 pytań i samowskazujący canonical", () => {
    const configs = [
      LASER_IPL_FAQ,
      LASER_KTP_PDL_FAQ,
      LASER_TULOWY_VS_CO2_FAQ,
      LASER_PIKOSEKUNDOWY_FAQ,
    ];
    for (const cfg of configs) {
      expect(cfg.faq.length).toBeGreaterThanOrEqual(5);
      const head = buildHubFaqHead(cfg);
      expect(head.links).toEqual([
        { rel: "canonical", href: `https://myskincode.dev${cfg.path}` },
      ]);
    }
  });
});