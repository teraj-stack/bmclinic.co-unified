import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { HUB_TO_FAQ_SLUG } from "@/components/HubFaqPageLayout";

export type NdYagHubSlug =
  | "/wiedza/nd-yag-technologia"
  | "/wiedza/nd-yag-melasma"
  | "/wiedza/nd-yag-naczynka"
  | "/wiedza/nd-yag-parametry"
  | "/wiedza/nd-yag-porownanie";

export type Cl300HubSlug =
  | "/wiedza/cl300-depilacja-ciemnych-fototypow"
  | "/wiedza/cl300-ustawienia-parametrow"
  | "/wiedza/cl300-vs-gentlemax-pro"
  | "/wiedza/cl300-laser-na-przebarwienia-melasma";

export type PrzebarwieniaHubSlug = "/wiedza/laser-na-przebarwienia";

export type LaseryHubSlug =
  | "/wiedza/laser-ipl-fototerapia"
  | "/wiedza/laser-ktp-pdl-naczyniowy"
  | "/wiedza/laser-tulowy-1927-vs-co2"
  | "/wiedza/laser-pikosekundowy-el950";

export type HubRouteSlug =
  | NdYagHubSlug
  | Cl300HubSlug
  | PrzebarwieniaHubSlug
  | LaseryHubSlug;

export interface NdYagClusterLink {
  to: HubRouteSlug;
  label: string;
  shortDesc: string;
}

export const ND_YAG_CLUSTERS: readonly NdYagClusterLink[] = [
  {
    to: "/wiedza/nd-yag-technologia",
    label: "Technologia",
    shortDesc: "Fizyka 1064 nm, chromofory, penetracja i impuls 0,1 ms.",
  },
  {
    to: "/wiedza/nd-yag-melasma",
    label: "Melasma",
    shortDesc: "Dual Toning, komponenta naczyniowa i profilaktyka PIH.",
  },
  {
    to: "/wiedza/nd-yag-naczynka",
    label: "Naczynka",
    shortDesc: "Teleangiektazje twarzy 1–3 ms, rumień i żyły nóg 10–30 ms.",
  },
  {
    to: "/wiedza/nd-yag-parametry",
    label: "Parametry",
    shortDesc: "Impuls 0,1–300 ms, plamka 3–24 mm, fluencja i chłodzenie.",
  },
  {
    to: "/wiedza/nd-yag-porownanie",
    label: "Porównanie",
    shortDesc: "Nd:YAG CL300 vs 755 nm, IPL, KTP/PDL i klasyczne systemy.",
  },
];

export const CL300_CLUSTERS: readonly NdYagClusterLink[] = [
  {
    to: "/wiedza/cl300-depilacja-ciemnych-fototypow",
    label: "Depilacja IV–VI",
    shortDesc: "Bezpieczna epilacja ciemnych fototypów falą 1064 nm Nd:YAG.",
  },
  {
    to: "/wiedza/cl300-ustawienia-parametrow",
    label: "Ustawienia parametrów",
    shortDesc: "Dobór 755/1064 nm, plamek 3–24 mm, impulsu i fluencji.",
  },
  {
    to: "/wiedza/cl300-vs-gentlemax-pro",
    label: "CL300 vs GentleMax Pro",
    shortDesc: "Porównanie obu platform 755/1064 nm, impulsu i chłodzenia.",
  },
  {
    to: "/wiedza/cl300-laser-na-przebarwienia-melasma",
    label: "Przebarwienia i melasma",
    shortDesc: "Laser Nd:YAG 1064 nm i 755 nm na melasmę, przebarwienia i PIH.",
  },
];

export const PRZEBARWIENIA_CLUSTERS: readonly NdYagClusterLink[] = [
  {
    to: "/wiedza/laser-na-przebarwienia",
    label: "Laser na przebarwienia",
    shortDesc: "Przegląd technologii (Pico, tulowy 1927 nm, CL300 755/1064 nm), tabela parametrów i FAQ.",
  },
  {
    to: "/wiedza/cl300-laser-na-przebarwienia-melasma",
    label: "CL300: melasma i PIH",
    shortDesc: "Protokoły Nd:YAG 1064 nm i 755 nm dla melasmy oraz przebarwień pozapalnych.",
  },
  {
    to: "/wiedza/nd-yag-melasma",
    label: "Nd:YAG: Dual Toning",
    shortDesc: "Wyciszenie komponenty naczyniowej i zapalnej w ostudzie falą 1064 nm.",
  },
  {
    to: "/wiedza/cl300-ustawienia-parametrow",
    label: "Parametry CL300",
    shortDesc: "Dobór długości fali, plamki 3–24 mm, impulsu 0,1–300 ms i fluencji.",
  },
  {
    to: "/wiedza/nd-yag-porownanie",
    label: "Porównanie technologii",
    shortDesc: "Nd:YAG 1064 nm vs aleksandryt 755 nm, IPL oraz KTP/PDL.",
  },
];

export const LASERY_CLUSTERS: readonly NdYagClusterLink[] = [
  {
    to: "/wiedza/laser-ipl-fototerapia",
    label: "IPL / fototerapia",
    shortDesc: "Światło 400–1200 nm, 9 filtrów 430–750 nm, rumień, fotoodmładzanie i przeciwwskazania.",
  },
  {
    to: "/wiedza/laser-ktp-pdl-naczyniowy",
    label: "KTP 532 / PDL 595 vs Nd:YAG",
    shortDesc: "Dobór lasera naczyniowego na teleangiektazje, rumień, trądzik różowaty i żyły nóg.",
  },
  {
    to: "/wiedza/laser-tulowy-1927-vs-co2",
    label: "Tulowy 1927 nm vs CO₂",
    shortDesc: "Laser tulowy 1927 nm i Er:YAG-glass 1550 nm vs ablacyjny CO₂: efekty i gojenie.",
  },
  {
    to: "/wiedza/laser-pikosekundowy-el950",
    label: "Pikosekundowy EL950",
    shortDesc: "Efekt fotomechaniczny 532/755/1064 nm na przebarwienia, blizny i tatuaże.",
  },
];

export interface HubSubsection {
  title: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}

export interface HubTable {
  caption?: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
}

export interface HubSection {
  id: string;
  title: string;
  intro?: string;
  paragraphs?: readonly string[];
  subsections?: readonly HubSubsection[];
  table?: HubTable;
  callout?: { title: string; text: string };
}

export interface HubFaqItem {
  question: string;
  answer: string;
}

export interface HubSource {
  title: string;
  url: string;
  note?: string;
}

interface NdYagHubLayoutProps {
  currentPath: HubRouteSlug;
  eyebrow: string;
  title: string;
  lead: string;
  sections: readonly HubSection[];
  faq: readonly HubFaqItem[];
  sources?: readonly HubSource[];
  visualSlot?: ReactNode;
  clusters?: readonly NdYagClusterLink[];
  clustersNavLabel?: string;
  relatedTitle?: string;
}

export const HUB_SITE_URL = "https://myskincode.dev";

export function buildNdYagHubHead(opts: {
  path: HubRouteSlug;
  title: string;
  description: string;
  breadcrumbName: string;
}) {
  const url = `${HUB_SITE_URL}${opts.path}`;
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { property: "og:title", content: opts.title },
      { property: "og:description", content: opts.description },
      { property: "og:url", content: url },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: opts.title },
      { name: "twitter:description", content: opts.description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: opts.title,
          description: opts.description,
          inLanguage: "pl-PL",
          author: { "@type": "Organization", name: "Bujok Medical" },
          publisher: { "@type": "Organization", name: "Bujok Medical" },
          mainEntityOfPage: url,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Strona główna", item: `${HUB_SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Wiedza", item: `${HUB_SITE_URL}/wiedza` },
            { "@type": "ListItem", position: 3, name: opts.breadcrumbName, item: url },
          ],
        }),
      },
    ],
  };
}

export function NdYagHubLayout({
  currentPath,
  eyebrow,
  title,
  lead,
  sections,
  faq,
  sources,
  visualSlot,
  clusters = ND_YAG_CLUSTERS,
  clustersNavLabel = "Klastry Nd:YAG",
  relatedTitle = "Pozostałe huby klastra Nd:YAG",
}: NdYagHubLayoutProps) {
  const otherHubs = clusters.filter((item) => item.to !== currentPath);

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <nav aria-label="Ścieżka nawigacji" className="mb-6 text-xs text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link to="/" className="hover:text-primary">Strona główna</Link>
          </li>
          <li aria-hidden="true" className="opacity-60">/</li>
          <li>
            <Link to="/wiedza" className="hover:text-primary">Wiedza</Link>
          </li>
          <li aria-hidden="true" className="opacity-60">/</li>
          <li aria-current="page" className="text-foreground">{eyebrow}</li>
        </ol>
      </nav>

      <header className="mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
        <h1 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{lead}</p>

        <nav aria-label={clustersNavLabel} className="mt-6 flex flex-wrap gap-2">
          {clusters.map((hub) => {
            const active = hub.to === currentPath;
            return (
              <Link
                key={hub.to}
                to={hub.to}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-primary/50"
                }`}
              >
                {hub.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <nav aria-label="Spis treści" className="mb-10 rounded-xl border border-border bg-card p-4 sm:p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Na tej stronie</p>
        <ol className="mt-2.5 grid gap-1.5 text-sm sm:grid-cols-2">
          {sections.map((section, idx) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="text-foreground transition hover:text-primary">
                {idx + 1}. {section.title}
              </a>
            </li>
          ))}
          <li>
            <a href="#faq" className="text-foreground transition hover:text-primary">
              {sections.length + 1}. Najczęstsze pytania (FAQ)
            </a>
          </li>
        </ol>
      </nav>

      {visualSlot}

      <div className="space-y-12">
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24">
            <h2 className="font-display text-2xl text-foreground sm:text-3xl">{section.title}</h2>
            {section.intro && (
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{section.intro}</p>
            )}
            {section.paragraphs && (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {section.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            )}

            {section.subsections && (
              <div className="mt-6 space-y-6">
                {section.subsections.map((sub) => (
                  <div key={sub.title}>
                    <h3 className="text-lg font-medium text-foreground sm:text-xl">{sub.title}</h3>
                    <div className="mt-2 space-y-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {sub.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                    {sub.bullets && (
                      <ul className="mt-3 ml-5 list-disc space-y-1.5 text-sm text-muted-foreground sm:text-base">
                        {sub.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}

            {section.table && (
              <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-card">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  {section.table.caption && (
                    <caption className="border-b border-border px-4 py-2.5 text-left text-xs text-muted-foreground">
                      {section.table.caption}
                    </caption>
                  )}
                  <thead>
                    <tr className="border-b border-border bg-muted/40">
                      {section.table.headers.map((h) => (
                        <th key={h} className="px-4 py-2.5 font-medium text-foreground">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row, rowIdx) => (
                      <tr key={rowIdx} className="border-b border-border/60 last:border-b-0">
                        {row.map((cell, cellIdx) => (
                          <td
                            key={cellIdx}
                            className={`px-4 py-2.5 align-top ${
                              cellIdx === 0 ? "font-medium text-foreground" : "text-muted-foreground"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {section.callout && (
              <aside className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-4 sm:p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  {section.callout.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-foreground">{section.callout.text}</p>
              </aside>
            )}
          </section>
        ))}

        <section id="faq" className="scroll-mt-24">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl text-foreground sm:text-3xl">Najczęstsze pytania (FAQ)</h2>
            <Link
              to={HUB_TO_FAQ_SLUG[currentPath]}
              className="text-xs font-medium text-primary hover:underline"
            >
              Otwórz osobną stronę FAQ →
            </Link>
          </div>
          <div className="mt-5 space-y-3">
            {faq.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-border bg-card open:border-primary/40"
              >
                <summary className="cursor-pointer list-none px-4 py-3.5 text-sm font-medium text-foreground sm:px-5 sm:text-base">
                  <span className="flex items-center justify-between gap-4">
                    <span>{item.question}</span>
                    <span className="text-primary transition group-open:rotate-45" aria-hidden="true">+</span>
                  </span>
                </summary>
                <div className="border-t border-border/60 px-4 py-3.5 text-sm leading-relaxed text-muted-foreground sm:px-5">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>

      {sources && sources.length > 0 && (
        <section aria-labelledby="hub-sources" className="mt-12 rounded-xl border border-border bg-card p-5">
          <h2 id="hub-sources" className="font-display text-xl text-foreground sm:text-2xl">
            Źródła i punkt odniesienia
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Źródła wyselekcjonowane na podstawie wyników Firecrawl. Parametry konkretnej wersji urządzenia zawsze wymagają potwierdzenia w instrukcji producenta.
          </p>
          <ul className="mt-4 space-y-3">
            {sources.map((source) => (
              <li key={source.url} className="text-sm">
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary hover:underline"
                >
                  {source.title} ↗
                </a>
                {source.note && <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{source.note}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-label={relatedTitle} className="mt-14 border-t border-border pt-10">
        <h2 className="font-display text-xl text-foreground sm:text-2xl">{relatedTitle}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {otherHubs.map((hub) => (
            <Link
              key={hub.to}
              to={hub.to}
              className="rounded-xl border border-border bg-card p-4 transition hover:border-primary/50"
            >
              <div className="font-medium text-foreground">{hub.label} →</div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{hub.shortDesc}</p>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/cl300"
            className="inline-flex items-center rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
          >
            Kalkulator parametrów CL300 →
          </Link>
          <Link
            to="/cl300-opis"
            className="inline-flex items-center rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/50"
          >
            Pełny opis platformy CL300
          </Link>
          <Link
            to="/wiedza"
            className="inline-flex items-center rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/50"
          >
            ← Baza wiedzy
          </Link>
        </div>
      </section>
    </main>
  );
}