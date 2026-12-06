import { describe, it, expect } from "vitest";
import { Route as RootRoute } from "@/routes/__root";

type LdObject = Record<string, unknown> & {
  "@context"?: string;
  "@type"?: string | string[];
  "@id"?: string;
  "@graph"?: LdObject[];
};

function getRootBlocks(): LdObject[] {
  const head = RootRoute.options.head?.({} as never) ?? {};
  const scripts = (head as { scripts?: { type?: string; children?: string }[] }).scripts ?? [];
  return scripts
    .filter((s) => s.type === "application/ld+json" && typeof s.children === "string")
    .map((s) => JSON.parse(s.children as string) as LdObject);
}

function flatten(blocks: LdObject[]): LdObject[] {
  return blocks.flatMap((b) => (Array.isArray(b["@graph"]) ? b["@graph"]! : [b]));
}

describe("Root (__root) Organization JSON-LD", () => {
  const blocks = getRootBlocks();
  const nodes = flatten(blocks);
  const byType = (t: string) =>
    nodes.find((b) => ([] as string[]).concat(b["@type"] as string | string[]).includes(t));

  it("emits at least one JSON-LD block", () => {
    expect(blocks.length).toBeGreaterThan(0);
  });

  it("every top-level block has @context = schema.org", () => {
    for (const b of blocks) expect(b["@context"]).toBe("https://schema.org");
  });

  it("serializes safely: no </script>, valid JSON round-trip", () => {
    const head = RootRoute.options.head?.({} as never) ?? {};
    const scripts = (head as { scripts?: { type?: string; children?: string }[] }).scripts ?? [];
    for (const s of scripts) {
      if (s.type !== "application/ld+json") continue;
      expect(s.children).toBeTypeOf("string");
      expect(s.children!).not.toMatch(/<\/script/i);
      expect(() => JSON.parse(s.children!)).not.toThrow();
    }
  });

  it("contains an Organization node with required props", () => {
    const org = byType("Organization");
    expect(org, "Organization node missing in root JSON-LD").toBeDefined();
    expect(org!.name).toBeTypeOf("string");
    expect((org!.name as string).length).toBeGreaterThan(0);
    expect(org!.url).toMatch(/^https?:\/\//);
    expect(org!["@id"]).toBeTruthy();
    expect(org!.logo).toMatch(/^https?:\/\//);
    expect(org!.description).toBeTypeOf("string");
  });

  it("Organization @id is canonical and reused by WebSite.publisher", () => {
    const org = byType("Organization")!;
    const site = byType("WebSite");
    if (site) {
      const publisher = site.publisher as { "@id"?: string } | undefined;
      expect(publisher?.["@id"]).toBe(org["@id"]);
    }
  });

  it("does NOT set a canonical link at root (leaf-only per head-meta rules)", () => {
    const head = RootRoute.options.head?.({} as never) ?? {};
    const links = (head as { links?: Array<{ rel?: string }> }).links ?? [];
    expect(links.find((l) => l.rel === "canonical")).toBeUndefined();
  });

  it("@id values across @graph nodes are unique", () => {
    const ids = nodes.map((n) => n["@id"]).filter(Boolean) as string[];
    expect(new Set(ids).size).toBe(ids.length);
  });
});
