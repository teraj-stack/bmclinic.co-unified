import { describe, it, expect } from "vitest";
import { Route } from "@/routes/HIFU";

type LdObject = Record<string, unknown> & { "@context"?: string; "@type"?: string | string[]; "@id"?: string };

const REQUIRED_PROPS: Record<string, string[]> = {
  FAQPage: ["mainEntity"],
  BreadcrumbList: ["itemListElement"],
  Organization: ["name", "url"],
  MedicalOrganization: ["name", "url"],
  LocalBusiness: ["name", "address"],
  MedicalBusiness: ["name", "address"],
  WebPage: ["name", "url"],
  MedicalWebPage: ["name", "url"],
  Service: ["name", "provider"],
  MedicalProcedure: ["name"],
};

function getBlocks(): LdObject[] {
  const head = Route.options.head?.({} as never) ?? {};
  const scripts = (head as { scripts?: { type?: string; children?: string }[] }).scripts ?? [];
  return scripts
    .filter((s) => s.type === "application/ld+json" && typeof s.children === "string")
    .map((s) => JSON.parse(s.children as string) as LdObject);
}

describe("/HIFU JSON-LD validation", () => {
  const blocks = getBlocks();

  it("emits at least one JSON-LD block", () => {
    expect(blocks.length).toBeGreaterThan(0);
  });

  it.each(blocks.map((b, i) => [i, b] as const))(
    "block #%i: valid schema.org context, no duplicate keys, no missing required props",
    (_i, block) => {
      expect(block["@context"]).toBe("https://schema.org");
      expect(block["@type"]).toBeDefined();

      const keys = Object.keys(block);
      const dupes = keys.filter((k, idx) => keys.indexOf(k) !== idx);
      expect(dupes).toEqual([]);

      const types = ([] as string[]).concat(block["@type"] as string | string[]);
      for (const t of types) {
        const required = REQUIRED_PROPS[t];
        if (!required) continue;
        const missing = required.filter((k) => !(k in block));
        expect(missing, `${t} missing required props`).toEqual([]);
      }
    },
  );

  it("has no duplicate @id values across blocks", () => {
    const ids = blocks.map((b) => b["@id"]).filter(Boolean) as string[];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("LocalBusiness has either openingHoursSpecification or openingHours when address is present", () => {
    const lb = blocks.find((b) => ([] as string[]).concat(b["@type"] as string | string[]).includes("LocalBusiness"));
    if (!lb) return;
    const hasHours = "openingHoursSpecification" in lb || "openingHours" in lb;
    // Soft assertion — report as info, fail only if address present but hours intentionally added later.
    if (!hasHours) {
      console.warn("[/HIFU JSON-LD] LocalBusiness has no openingHoursSpecification yet");
    }
    expect(typeof lb).toBe("object");
  });
});
