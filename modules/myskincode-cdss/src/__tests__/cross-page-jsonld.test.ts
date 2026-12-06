import { describe, it, expect } from "vitest";

/**
 * Cross-page JSON-LD validation.
 *
 * Imports every public route module + the root layout, extracts every
 * `application/ld+json` script returned by `head()`, and asserts each
 * block is well-formed and safe to render via SSR.
 *
 * Source of truth for the route list mirrors scripts/validate-seo.mjs
 * (PUBLIC_ROUTES). Keep in sync when adding new shareable pages.
 */

type LdObject = Record<string, unknown> & {
  "@context"?: string;
  "@type"?: string | string[];
  "@id"?: string;
  "@graph"?: LdObject[];
};

type RouteLike = {
  options?: { head?: (ctx: never) => unknown };
};

const PUBLIC_ROUTE_MODULES: Record<string, () => Promise<{ Route: RouteLike }>> = {
  "/": () => import("@/routes/index"),
  "/cl300": () => import("@/routes/cl300"),
  "/compares": () => import("@/routes/compares"),
  "/pico": () => import("@/routes/pico"),
  "/plasma": () => import("@/routes/plasma"),
  "/renaissance": () => import("@/routes/renaissance"),
  "/symulator": () => import("@/routes/symulator"),
  "/tulowy": () => import("@/routes/tulowy"),
  "/tulowy/konsultacja": () => import("@/routes/tulowy.konsultacja"),
  "/tworca": () => import("@/routes/tworca"),
  "/wiedza": () => import("@/routes/wiedza.index"),
  "/wiedza/cl300-depilacja-ciemnych-fototypow": () => import("@/routes/wiedza.cl300-depilacja-ciemnych-fototypow"),
  "/wiedza/cl300-ustawienia-parametrow": () => import("@/routes/wiedza.cl300-ustawienia-parametrow"),
  "/wiedza/cl300-vs-gentlemax-pro": () => import("@/routes/wiedza.cl300-vs-gentlemax-pro"),
  "/wiedza/cl300-laser-na-przebarwienia-melasma": () => import("@/routes/wiedza.cl300-laser-na-przebarwienia-melasma"),
  "/wiedza/laser-na-przebarwienia": () => import("@/routes/wiedza.laser-na-przebarwienia"),
  "/wiedza/nd-yag-technologia-faq": () => import("@/routes/wiedza.nd-yag-technologia-faq"),
  "/wiedza/nd-yag-melasma-faq": () => import("@/routes/wiedza.nd-yag-melasma-faq"),
  "/wiedza/nd-yag-naczynka-faq": () => import("@/routes/wiedza.nd-yag-naczynka-faq"),
  "/wiedza/nd-yag-parametry-faq": () => import("@/routes/wiedza.nd-yag-parametry-faq"),
  "/wiedza/nd-yag-porownanie-faq": () => import("@/routes/wiedza.nd-yag-porownanie-faq"),
  "/wiedza/cl300-depilacja-ciemnych-fototypow-faq": () => import("@/routes/wiedza.cl300-depilacja-ciemnych-fototypow-faq"),
  "/wiedza/cl300-ustawienia-parametrow-faq": () => import("@/routes/wiedza.cl300-ustawienia-parametrow-faq"),
  "/wiedza/cl300-vs-gentlemax-pro-faq": () => import("@/routes/wiedza.cl300-vs-gentlemax-pro-faq"),
  "/wiedza/cl300-laser-na-przebarwienia-melasma-faq": () => import("@/routes/wiedza.cl300-laser-na-przebarwienia-melasma-faq"),
  "/wiedza/laser-na-przebarwienia-faq": () => import("@/routes/wiedza.laser-na-przebarwienia-faq"),
  "/wiedza/ladd-prp": () => import("@/routes/wiedza.ladd-prp"),
  "/wiedza/malassezia-chromofory": () => import("@/routes/wiedza.malassezia-chromofory"),
  "/wiedza/malassezia-lojotok-wlosy": () => import("@/routes/wiedza.malassezia-lojotok-wlosy"),
};

function getHead(route: RouteLike): { scripts?: { type?: string; children?: string }[] } {
  return (route.options?.head?.({} as never) ?? {}) as {
    scripts?: { type?: string; children?: string }[];
  };
}

function getJsonLdBlocks(route: RouteLike): LdObject[] {
  const head = getHead(route);
  return (head.scripts ?? [])
    .filter((s) => s.type === "application/ld+json" && typeof s.children === "string")
    .map((s) => JSON.parse(s.children as string) as LdObject);
}

function flatten(blocks: LdObject[]): LdObject[] {
  return blocks.flatMap((b) => (Array.isArray(b["@graph"]) ? b["@graph"]! : [b]));
}

function hasType(nodes: LdObject[], t: string): boolean {
  return nodes.some((n) =>
    ([] as string[]).concat(n["@type"] as string | string[]).includes(t),
  );
}

describe("Cross-page JSON-LD SSR validation", () => {
  it("root layout emits Organization + WebSite via @graph", async () => {
    const { Route } = await import("@/routes/__root");
    const nodes = flatten(getJsonLdBlocks(Route));
    expect(hasType(nodes, "Organization"), "root missing Organization").toBe(true);
    expect(hasType(nodes, "WebSite"), "root missing WebSite").toBe(true);
  });

  it.each(Object.entries(PUBLIC_ROUTE_MODULES))(
    "%s: every JSON-LD block is parseable, safe and well-typed",
    async (path, loader) => {
      const { Route } = await loader();
      const head = getHead(Route);
      const scripts = head.scripts ?? [];

      for (const s of scripts) {
        if (s.type !== "application/ld+json") continue;

        // SSR safety: serialized strings must not break out of <script>.
        expect(s.children, `${path}: empty ld+json`).toBeTypeOf("string");
        expect(s.children!, `${path}: ld+json contains </script`).not.toMatch(/<\/script/i);

        // Must be valid JSON.
        let parsed: LdObject;
        expect(
          () => {
            parsed = JSON.parse(s.children!) as LdObject;
          },
          `${path}: ld+json failed to parse`,
        ).not.toThrow();

        // Required schema.org shape.
        parsed = JSON.parse(s.children!) as LdObject;
        expect(parsed["@context"], `${path}: missing @context`).toBe("https://schema.org");

        const nodes = Array.isArray(parsed["@graph"]) ? parsed["@graph"]! : [parsed];
        for (const n of nodes) {
          expect(n["@type"], `${path}: node missing @type`).toBeDefined();
        }
      }
    },
  );

  it("/tworca exposes Person + ProfilePage + BreadcrumbList + FAQPage", async () => {
    const { Route } = await import("@/routes/tworca");
    const nodes = flatten(getJsonLdBlocks(Route));
    for (const t of ["Person", "ProfilePage", "BreadcrumbList", "FAQPage"]) {
      expect(hasType(nodes, t), `/tworca missing ${t}`).toBe(true);
    }
  });

  it("every public route declares canonical + og:url that self-reference", async () => {
    for (const [path, loader] of Object.entries(PUBLIC_ROUTE_MODULES)) {
      const { Route } = await loader();
      const head = (Route.options?.head?.({} as never) ?? {}) as {
        meta?: Array<{ property?: string; name?: string; content?: string }>;
        links?: Array<{ rel?: string; href?: string }>;
      };
      const canonical = head.links?.find((l) => l.rel === "canonical")?.href;
      const ogUrl = head.meta?.find((m) => m.property === "og:url")?.content;

      expect(canonical, `${path}: missing canonical`).toBeTruthy();
      expect(ogUrl, `${path}: missing og:url`).toBeTruthy();
      expect(canonical, `${path}: canonical !== og:url`).toBe(ogUrl);

      // Self-reference: URL path must end with the route path (allowing trailing index).
      const expectedSuffix = path === "/" ? "/" : path;
      expect(canonical, `${path}: canonical doesn't self-reference`).toMatch(
        new RegExp(`${expectedSuffix.replace(/[/.]/g, "\\$&")}$`),
      );
    }
  });
});
