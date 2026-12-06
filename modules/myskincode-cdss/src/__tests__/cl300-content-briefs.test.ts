import { describe, expect, it } from "vitest";
import { CL300_CONTENT_BRIEF_PRESETS } from "@/lib/cl300-content-briefs";

const EXPECTED_HUBS = [
  ["depilacja", "/wiedza/cl300-depilacja-ciemnych-fototypow"],
  ["parametry", "/wiedza/cl300-ustawienia-parametrow"],
  ["porownanie", "/wiedza/cl300-vs-gentlemax-pro"],
  ["melasma", "/wiedza/cl300-laser-na-przebarwienia-melasma"],
] as const;

const ROUTE_LOADERS = {
  depilacja: () => import("@/routes/wiedza.cl300-depilacja-ciemnych-fototypow"),
  parametry: () => import("@/routes/wiedza.cl300-ustawienia-parametrow"),
  porownanie: () => import("@/routes/wiedza.cl300-vs-gentlemax-pro"),
  melasma: () => import("@/routes/wiedza.cl300-laser-na-przebarwienia-melasma"),
} as const;

describe("Presety briefów CL300", () => {
  it("zawiera wszystkie huby CL300 z docelowymi adresami", () => {
    expect(CL300_CONTENT_BRIEF_PRESETS.map(({ id, targetPath }) => [id, targetPath])).toEqual(EXPECTED_HUBS);
  });

  it.each(CL300_CONTENT_BRIEF_PRESETS)("$label ma kompletny klaster i pięć niepowtarzalnych fraz", (preset) => {
    expect(preset.cluster.trim().length).toBeGreaterThan(0);
    expect(preset.phrases).toHaveLength(5);
    expect(new Set(preset.phrases).size).toBe(5);
    for (const phrase of preset.phrases) expect(phrase.trim().length).toBeGreaterThan(10);
  });
});

describe("Metadane hubów CL300", () => {
  it.each(CL300_CONTENT_BRIEF_PRESETS)("$label ma title, description i zgodne OG", async (preset) => {
    const { Route } = await ROUTE_LOADERS[preset.id]();
    const head = Route.options.head?.({} as never) as {
      meta?: Array<{ title?: string; name?: string; property?: string; content?: string }>;
    };
    const title = head.meta?.find((item) => item.title)?.title ?? "";
    const description = head.meta?.find((item) => item.name === "description")?.content ?? "";
    const ogTitle = head.meta?.find((item) => item.property === "og:title")?.content;
    const ogDescription = head.meta?.find((item) => item.property === "og:description")?.content;

    expect(title.length).toBeGreaterThan(20);
    expect(title.length).toBeLessThanOrEqual(60);
    expect(description.length).toBeGreaterThan(80);
    expect(description.length).toBeLessThanOrEqual(155);
    expect(ogTitle).toBe(title);
    expect(ogDescription).toBe(description);
  });
});
