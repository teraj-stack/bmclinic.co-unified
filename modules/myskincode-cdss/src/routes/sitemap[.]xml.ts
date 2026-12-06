import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://myskincode.dev";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/myskincode", changefreq: "monthly", priority: "0.8" },
          { path: "/HIFU", changefreq: "monthly", priority: "0.8" },
          { path: "/platforma-laserowa", changefreq: "monthly", priority: "0.8" },
          { path: "/cl300", changefreq: "monthly", priority: "0.8" },
          { path: "/cl300-opis", changefreq: "monthly", priority: "0.7" },
          { path: "/led", changefreq: "monthly", priority: "0.8" },
          { path: "/msc", changefreq: "monthly", priority: "0.8" },
          { path: "/msc-matrix", changefreq: "monthly", priority: "0.8" },
          { path: "/pico", changefreq: "monthly", priority: "0.8" },
          { path: "/plasma", changefreq: "monthly", priority: "0.8" },
          { path: "/renaissance", changefreq: "monthly", priority: "0.8" },
          { path: "/tulowy", changefreq: "monthly", priority: "0.8" },
          { path: "/secret-2", changefreq: "monthly", priority: "0.8" },
          { path: "/tulowy/konsultacja", changefreq: "monthly", priority: "0.7" },
          { path: "/symulator", changefreq: "monthly", priority: "0.7" },
          { path: "/compares", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza", changefreq: "weekly", priority: "0.7" },
          { path: "/wiedza/ladd-prp", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza/malassezia-chromofory", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza/malassezia-lojotok-wlosy", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza/prawdziwa-przyczyna-wiotkosci-skory", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza/laserowe-usuwanie-tatuazu", changefreq: "monthly", priority: "0.7" },
          { path: "/wiedza/nd-yag-technologia", changefreq: "monthly", priority: "0.7" },
          { path: "/wiedza/nd-yag-melasma", changefreq: "monthly", priority: "0.7" },
          { path: "/wiedza/nd-yag-naczynka", changefreq: "monthly", priority: "0.7" },
          { path: "/wiedza/nd-yag-parametry", changefreq: "monthly", priority: "0.7" },
          { path: "/wiedza/nd-yag-porownanie", changefreq: "monthly", priority: "0.7" },
          { path: "/wiedza/cl300-depilacja-ciemnych-fototypow", changefreq: "monthly", priority: "0.7" },
          { path: "/wiedza/cl300-ustawienia-parametrow", changefreq: "monthly", priority: "0.7" },
          { path: "/wiedza/cl300-vs-gentlemax-pro", changefreq: "monthly", priority: "0.7" },
          { path: "/wiedza/cl300-laser-na-przebarwienia-melasma", changefreq: "monthly", priority: "0.7" },
          { path: "/wiedza/laser-na-przebarwienia", changefreq: "monthly", priority: "0.8" },
          { path: "/wiedza/laser-ipl-fototerapia", changefreq: "monthly", priority: "0.8" },
          { path: "/wiedza/laser-ktp-pdl-naczyniowy", changefreq: "monthly", priority: "0.8" },
          { path: "/wiedza/laser-tulowy-1927-vs-co2", changefreq: "monthly", priority: "0.8" },
          { path: "/wiedza/laser-pikosekundowy-el950", changefreq: "monthly", priority: "0.8" },
          { path: "/wiedza/nd-yag-technologia-faq", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza/nd-yag-melasma-faq", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza/nd-yag-naczynka-faq", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza/nd-yag-parametry-faq", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza/nd-yag-porownanie-faq", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza/cl300-depilacja-ciemnych-fototypow-faq", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza/cl300-ustawienia-parametrow-faq", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza/cl300-vs-gentlemax-pro-faq", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza/cl300-laser-na-przebarwienia-melasma-faq", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza/laser-na-przebarwienia-faq", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza/laser-ipl-fototerapia-faq", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza/laser-ktp-pdl-naczyniowy-faq", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza/laser-tulowy-1927-vs-co2-faq", changefreq: "monthly", priority: "0.6" },
          { path: "/wiedza/laser-pikosekundowy-el950-faq", changefreq: "monthly", priority: "0.6" },
          { path: "/tworca", changefreq: "monthly", priority: "0.7" },
          { path: "/login", changefreq: "yearly", priority: "0.2" },

        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
