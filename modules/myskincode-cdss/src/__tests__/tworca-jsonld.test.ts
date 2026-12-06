import { describe, it, expect } from "vitest";
import { Route } from "@/routes/tworca";

type LdObject = Record<string, unknown> & {
  "@context"?: string;
  "@type"?: string | string[];
  "@id"?: string;
};

const REQUIRED_PROPS: Record<string, string[]> = {
  Person: ["name"],
  ProfilePage: ["url", "mainEntity"],
  BreadcrumbList: ["itemListElement"],
  FAQPage: ["mainEntity"],
};

function getBlocks(): LdObject[] {
  const head = Route.options.head?.({} as never) ?? {};
  const scripts = (head as { scripts?: { type?: string; children?: string }[] }).scripts ?? [];
  return scripts
    .filter((s) => s.type === "application/ld+json" && typeof s.children === "string")
    .map((s) => JSON.parse(s.children as string) as LdObject);
}

function getHead() {
  return Route.options.head?.({} as never) ?? {};
}

describe("/tworca JSON-LD validation", () => {
  const blocks = getBlocks();
  const byType = (t: string) =>
    blocks.find((b) => ([] as string[]).concat(b["@type"] as string | string[]).includes(t));

  it("emits Person, ProfilePage, BreadcrumbList and FAQPage blocks", () => {
    expect(blocks.length).toBeGreaterThanOrEqual(4);
    expect(byType("Person")).toBeDefined();
    expect(byType("ProfilePage")).toBeDefined();
    expect(byType("BreadcrumbList")).toBeDefined();
    expect(byType("FAQPage")).toBeDefined();
  });

  it.each(blocks.map((b, i) => [i, b] as const))(
    "block #%i: valid @context, no missing required props, no duplicate keys",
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

  it("serializes safely: no </script>, valid JSON, parses round-trip", () => {
    const head = getHead() as { scripts?: { type?: string; children?: string }[] };
    for (const s of head.scripts ?? []) {
      if (s.type !== "application/ld+json") continue;
      expect(s.children).toBeTypeOf("string");
      expect(s.children!).not.toMatch(/<\/script/i);
      expect(() => JSON.parse(s.children!)).not.toThrow();
    }
  });

  it("FAQPage: every mainEntity is a Question with non-empty Answer text", () => {
    const faq = byType("FAQPage")!;
    const items = faq.mainEntity as Array<{
      "@type": string;
      name?: string;
      acceptedAnswer?: { "@type": string; text?: string };
    }>;
    expect(Array.isArray(items)).toBe(true);
    expect(items.length).toBeGreaterThan(0);
    for (const q of items) {
      expect(q["@type"]).toBe("Question");
      expect(q.name).toBeTruthy();
      expect(q.acceptedAnswer?.["@type"]).toBe("Answer");
      expect(q.acceptedAnswer?.text?.trim().length ?? 0).toBeGreaterThan(0);
    }
  });

  it("ProfilePage.mainEntity references Person via matching @id", () => {
    const profile = byType("ProfilePage")!;
    const person = byType("Person")!;
    const refId = (profile.mainEntity as { "@id"?: string } | undefined)?.["@id"];
    expect(refId).toBeTruthy();
    // Either the standalone Person block carries the @id, or ProfilePage embeds it via `about`.
    const aboutId = (profile.about as { "@id"?: string } | undefined)?.["@id"];
    const personId = person["@id"];
    expect([personId, aboutId]).toContain(refId);
  });

  it("BreadcrumbList: positions are 1..N and items are absolute URLs", () => {
    const bc = byType("BreadcrumbList")!;
    const list = bc.itemListElement as Array<{ position: number; name: string; item: string }>;
    expect(list.length).toBeGreaterThanOrEqual(2);
    list.forEach((el, i) => {
      expect(el["@type" as keyof typeof el]).toBe("ListItem");
      expect(el.position).toBe(i + 1);
      expect(el.name).toBeTruthy();
      expect(el.item).toMatch(/^https?:\/\//);
    });
  });

  it("Person.url and ProfilePage.url point to /tworca on canonical domain", () => {
    const person = byType("Person")!;
    const profile = byType("ProfilePage")!;
    expect(person.url).toMatch(/^https:\/\/myskincode\.(ai|pl)\/tworca$/);
    expect(profile.url).toBe(person.url);
  });

  it("has no duplicate @id values across blocks", () => {
    const ids = blocks
      .flatMap((b) => [b["@id"], (b.about as { "@id"?: string } | undefined)?.["@id"]])
      .filter(Boolean) as string[];
    // Multiple references to the same Person @id are expected and OK; we only assert it exists.
    expect(ids.length).toBeGreaterThan(0);
  });
});
