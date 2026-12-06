import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import video1 from "@/assets/symulator/symulator-1.mp4.asset.json";
import video2 from "@/assets/symulator/symulator-2.mp4.asset.json";
import video3 from "@/assets/symulator/symulator-3.mp4.asset.json";
import video4 from "@/assets/symulator/symulator-4.mp4.asset.json";
import video5 from "@/assets/symulator/symulator-5.mp4.asset.json";
import video6 from "@/assets/symulator/symulator-6.mp4.asset.json";
import video7 from "@/assets/symulator/pico-1064.mp4.asset.json";
import video8 from "@/assets/symulator/pico-1064nm.mp4.asset.json";
import video9 from "@/assets/symulator/pico-1064-frakcja.mp4.asset.json";

export const Route = createFileRoute("/symulator")({
  head: () => ({
    meta: [
      { title: "Symulator parametrów — Bujok Medical" },
      { name: "description", content: "Filmy poglądowe pokazujące obsługę urządzeń i przebieg zabiegów Bujok Medical." },
      { property: "og:title", content: "Symulator parametrów — Bujok Medical" },
      { property: "og:description", content: "Animacje z opisami prezentujące obsługę urządzeń Bujok Medical." },
      { property: "og:url", content: "https://myskincode.dev/symulator" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://myskincode.dev/symulator" }],
  }),

  component: SymulatorPage,
});

const WAVELENGTHS = ["755", "532", "1064"] as const;
type Wavelength = (typeof WAVELENGTHS)[number];

const VIDEOS: { src: string; caption?: string }[] = [
  { src: video1.url },
  { src: video2.url },
  { src: video3.url },
  { src: video4.url },
  { src: video5.url },
  { src: video6.url, caption: "Laser frakcyjny 1920 nm + 1540 nm" },
  { src: video7.url, caption: "Laser pikosekundowy 1064 nm" },
  { src: video8.url, caption: "Laser pikosekundowy 1064 nm" },
  { src: video9.url, caption: "Laser pikosekundowy 1064 nm — tryb frakcyjny" },
];

function SymulatorPage() {
  const [wavelength, setWavelength] = useState<Wavelength>("755");
  const caption = `Laser pikosekunkowy ${wavelength} nm`;
  const [extra, setExtra] = useState<{ src: string; caption: string }[]>([]);

  useEffect(() => {
    (supabase as any)
      .from("symulator_videos")
      .select("url,caption,sort_order")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true })
      .then(({ data }: { data: { url: string; caption: string }[] | null }) => {
        if (data) setExtra(data.map((d) => ({ src: d.url, caption: d.caption })));
      });
  }, []);
  const allVideos = [...VIDEOS, ...extra];

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold sm:text-4xl">Symulator parametrów</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Animacje poglądowe prezentujące obsługę urządzeń i przebieg wybranych zabiegów.
        </p>
      </header>

      <div className="mb-8 rounded-xl border border-border bg-card p-4">
        <fieldset>
          <legend className="text-sm font-medium">Długość fali</legend>
          <p className="mt-1 text-xs text-muted-foreground">
            Wybór automatycznie aktualizuje podpisy wszystkich filmów poniżej.
          </p>
          <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Długość fali">
            {WAVELENGTHS.map((w) => {
              const active = wavelength === w;
              return (
                <button
                  key={w}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setWavelength(w)}
                  className={
                    "rounded-lg border px-3 py-1.5 text-sm transition-colors " +
                    (active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background hover:bg-muted")
                  }
                >
                  {w} nm
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <section className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {allVideos.map((v, i) => (
          <figure key={i} className="space-y-3">
            <video
              src={v.src}
              controls
              playsInline
              preload="metadata"
              className="w-full rounded-xl border border-border bg-black"
            />
            <figcaption className="text-sm font-medium">{v.caption ?? caption}</figcaption>
          </figure>
        ))}
      </section>

      <p className="mt-8 text-xs text-muted-foreground">
        Materiały mają charakter informacyjny. Ostateczne parametry zabiegu ustala operator po ocenie skóry i wywiadzie.
      </p>
    </main>
  );
}
