import { createFileRoute, Link } from "@tanstack/react-router";
import hifu from "@/assets/effects/hifu.png.asset.json";
import hollywood from "@/assets/effects/hollywood-peel.png.asset.json";
import ipl from "@/assets/effects/ipl.png.asset.json";
import pico from "@/assets/effects/pico.png.asset.json";
import plasma13 from "@/assets/effects/plasma-13.png.asset.json";
import plasma8 from "@/assets/effects/plasma-8.png.asset.json";
import plazmaEfekty from "@/assets/effects/plazma-efekty.png.asset.json";
import tulowyEfekty from "@/assets/effects/tulowy-efekty.png.asset.json";

import ledBefore from "@/assets/led/led-before.png.asset.json";
import ledAfter from "@/assets/led/led-after.png.asset.json";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

export const Route = createFileRoute("/compares")({
  head: () => ({
    meta: [
      { title: "Porównanie efektów zabiegów — Bujok Medical" },
      {
        name: "description",
        content:
          "Zdjęcia przed i po dla zabiegów: Pico, Plasma, Tulowy, HIFU, IPL i Hollywood Peel.",
      },
      { property: "og:title", content: "Efekty zabiegów — przed i po" },
      {
        property: "og:description",
        content: "Porównanie efektów zabiegów Bujok Medical na zdjęciach przed/po.",
      },
      { property: "og:url", content: "https://myskincode.dev/compares" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://myskincode.dev/compares" }],
  }),

  component: ComparesPage,
});

type EffectGroup = {
  slug: string;
  device: string;
  href?: string;
  images: { url: string; alt: string }[];
};

const GROUPS: EffectGroup[] = [
  {
    slug: "pico",
    device: "Pico EL950",
    href: "/pico",
    images: [{ url: pico.url, alt: "Pico — przed i po" }],
  },
  {
    slug: "plasma",
    device: "Plasma Fusion",
    href: "/plasma",
    images: [
      { url: plazmaEfekty.url, alt: "Plazma — przed i po" },
      { url: plasma13.url, alt: "Plazma — regeneracja kolagenu" },
      { url: plasma8.url, alt: "Plazma — leczenie trądziku" },
    ],
  },
  {
    slug: "tulowy",
    device: "Tulowy 1927 nm",
    href: "/tulowy",
    images: [{ url: tulowyEfekty.url, alt: "Tulowy — przed i po" }],
  },
  {
    slug: "led",
    device: "Lampa LED",
    href: "/led",
    images: [{ url: ledAfter.url, alt: "LED Therapy — przed i po" }],
  },
  {
    slug: "hifu",
    device: "HIFU",
    images: [{ url: hifu.url, alt: "HIFU — przed i po" }],
  },
  {
    slug: "ipl",
    device: "IPL",
    images: [{ url: ipl.url, alt: "IPL — przed i po" }],
  },
  {
    slug: "hollywood",
    device: "Hollywood Peel",
    images: [{ url: hollywood.url, alt: "Hollywood Peel — przed i po" }],
  },
];

function ComparesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-10">
        <h1 className="font-display text-3xl sm:text-4xl">Efekty zabiegów</h1>
      </header>

      <div className="space-y-12">
        {GROUPS.map((g) => (
          <section key={g.slug} id={g.slug} className="scroll-mt-20">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl">{g.device}</h2>
              {g.href && (
                <Link to={g.href} className="text-sm text-primary hover:underline">
                  Zobacz urządzenie →
                </Link>
              )}
            </div>

            {g.slug === "led" ? (
              <BeforeAfterSlider
                beforeUrl={ledBefore.url}
                afterUrl={ledAfter.url}
                beforeAlt="LED Therapy — przed"
                afterAlt="LED Therapy — po"
                className="max-w-2xl"
              />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {g.images.map((img, i) => (
                  <img
                    key={i}
                    src={img.url}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full rounded-xl border border-border/60 bg-card" decoding="async"
                  />
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}

