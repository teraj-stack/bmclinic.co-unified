import { describe, it, expect } from "vitest";
import { ARCH_DOCS } from "@/lib/architektura-docs";
import { Route as DocRoute } from "@/routes/_authenticated/architektura.$slug";

type Head = {
  meta?: Array<{ name?: string; content?: string; title?: string }>;
  scripts?: Array<{ type?: string; children?: string }>;
};

function headFor(slug: string): Head {
  const doc = ARCH_DOCS.find((d) => d.slug === slug)!;
  const head = (DocRoute.options.head as (ctx: unknown) => Head) ?? (() => ({}));
  return head({ params: { slug }, loaderData: { doc } });
}

describe("/architektura/$slug — Article JSON-LD per doc", () => {
  it.each(ARCH_DOCS.map((d) => [d.slug, d.title] as const))(
    "%s emits valid Article JSON-LD",
    (slug, title) => {
      const head = headFor(slug);
      const ld = (head.scripts ?? []).find(
        (s) => s.type === "application/ld+json",
      );
      expect(ld, `${slug}: missing ld+json`).toBeDefined();
      expect(ld!.children!, `${slug}: contains </script`).not.toMatch(/<\/script/i);

      const parsed = JSON.parse(ld!.children!) as Record<string, unknown>;
      expect(parsed["@context"]).toBe("https://schema.org");
      expect(parsed["@type"]).toBe("Article");
      expect(parsed.headline).toBe(title);
      expect(parsed.identifier).toBe(slug);
      expect(parsed.url).toBe(`https://myskincode.dev/architektura/${slug}`);
      expect(parsed.mainEntityOfPage).toBe(parsed.url);
      expect(typeof parsed.description).toBe("string");
      expect((parsed.description as string).length).toBeGreaterThan(10);
      expect(parsed.datePublished).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(parsed.dateModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(typeof parsed.keywords).toBe("string");
      expect((parsed.keywords as string).length).toBeGreaterThan(0);
      expect(parsed.inLanguage).toBe("pl-PL");

      // noindex must still be set for the protected route.
      const robots = head.meta?.find((m) => m.name === "robots")?.content;
      expect(robots).toMatch(/noindex/);
    },
  );
});
