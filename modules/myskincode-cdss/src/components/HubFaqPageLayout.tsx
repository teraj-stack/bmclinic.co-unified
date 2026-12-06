import { Link } from "@tanstack/react-router";
import {
  HUB_SITE_URL,
  type HubFaqItem,
  type HubRouteSlug,
} from "@/components/NdYagHubLayout";

export type HubFaqRouteSlug =
  | "/wiedza/nd-yag-technologia-faq"
  | "/wiedza/nd-yag-melasma-faq"
  | "/wiedza/nd-yag-naczynka-faq"
  | "/wiedza/nd-yag-parametry-faq"
  | "/wiedza/nd-yag-porownanie-faq"
  | "/wiedza/cl300-depilacja-ciemnych-fototypow-faq"
  | "/wiedza/cl300-ustawienia-parametrow-faq"
  | "/wiedza/cl300-vs-gentlemax-pro-faq"
  | "/wiedza/cl300-laser-na-przebarwienia-melasma-faq"
  | "/wiedza/laser-na-przebarwienia-faq"
  | "/wiedza/laser-ipl-fototerapia-faq"
  | "/wiedza/laser-ktp-pdl-naczyniowy-faq"
  | "/wiedza/laser-tulowy-1927-vs-co2-faq"
  | "/wiedza/laser-pikosekundowy-el950-faq";

export const HUB_TO_FAQ_SLUG: Record<HubRouteSlug, HubFaqRouteSlug> = {
  "/wiedza/nd-yag-technologia": "/wiedza/nd-yag-technologia-faq",
  "/wiedza/nd-yag-melasma": "/wiedza/nd-yag-melasma-faq",
  "/wiedza/nd-yag-naczynka": "/wiedza/nd-yag-naczynka-faq",
  "/wiedza/nd-yag-parametry": "/wiedza/nd-yag-parametry-faq",
  "/wiedza/nd-yag-porownanie": "/wiedza/nd-yag-porownanie-faq",
  "/wiedza/cl300-depilacja-ciemnych-fototypow": "/wiedza/cl300-depilacja-ciemnych-fototypow-faq",
  "/wiedza/cl300-ustawienia-parametrow": "/wiedza/cl300-ustawienia-parametrow-faq",
  "/wiedza/cl300-vs-gentlemax-pro": "/wiedza/cl300-vs-gentlemax-pro-faq",
  "/wiedza/cl300-laser-na-przebarwienia-melasma": "/wiedza/cl300-laser-na-przebarwienia-melasma-faq",
  "/wiedza/laser-na-przebarwienia": "/wiedza/laser-na-przebarwienia-faq",
  "/wiedza/laser-ipl-fototerapia": "/wiedza/laser-ipl-fototerapia-faq",
  "/wiedza/laser-ktp-pdl-naczyniowy": "/wiedza/laser-ktp-pdl-naczyniowy-faq",
  "/wiedza/laser-tulowy-1927-vs-co2": "/wiedza/laser-tulowy-1927-vs-co2-faq",
  "/wiedza/laser-pikosekundowy-el950": "/wiedza/laser-pikosekundowy-el950-faq",
};

export interface HubFaqPageConfig {
  path: HubFaqRouteSlug;
  hubPath: HubRouteSlug;
  hubLabel: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  clusterGroup: "nd-yag" | "cl300" | "przebarwienia" | "lasery";
  faq: readonly HubFaqItem[];
}

interface SiblingFaqLink {
  to: HubFaqRouteSlug;
  label: string;
}

const SIBLING_FAQ_LINKS: Record<HubFaqPageConfig["clusterGroup"], readonly SiblingFaqLink[]> = {
  "nd-yag": [
    { to: "/wiedza/nd-yag-technologia-faq", label: "FAQ: Nd:YAG technologia" },
    { to: "/wiedza/nd-yag-melasma-faq", label: "FAQ: Nd:YAG melasma" },
    { to: "/wiedza/nd-yag-naczynka-faq", label: "FAQ: Nd:YAG naczynka" },
    { to: "/wiedza/nd-yag-parametry-faq", label: "FAQ: Nd:YAG parametry" },
    { to: "/wiedza/nd-yag-porownanie-faq", label: "FAQ: Nd:YAG porównanie" },
  ],
  cl300: [
    { to: "/wiedza/cl300-depilacja-ciemnych-fototypow-faq", label: "FAQ: Depilacja IV–VI" },
    { to: "/wiedza/cl300-ustawienia-parametrow-faq", label: "FAQ: Parametry CL300" },
    { to: "/wiedza/cl300-vs-gentlemax-pro-faq", label: "FAQ: CL300 vs GentleMax Pro" },
    { to: "/wiedza/cl300-laser-na-przebarwienia-melasma-faq", label: "FAQ: CL300 przebarwienia" },
  ],
  przebarwienia: [
    { to: "/wiedza/laser-na-przebarwienia-faq", label: "FAQ: Laser na przebarwienia" },
    { to: "/wiedza/cl300-laser-na-przebarwienia-melasma-faq", label: "FAQ: CL300 melasma i PIH" },
    { to: "/wiedza/nd-yag-melasma-faq", label: "FAQ: Nd:YAG melasma" },
    { to: "/wiedza/cl300-ustawienia-parametrow-faq", label: "FAQ: Parametry CL300" },
  ],
  lasery: [
    { to: "/wiedza/laser-ipl-fototerapia-faq", label: "FAQ: IPL / fototerapia" },
    { to: "/wiedza/laser-ktp-pdl-naczyniowy-faq", label: "FAQ: KTP / PDL / Nd:YAG" },
    { to: "/wiedza/laser-tulowy-1927-vs-co2-faq", label: "FAQ: Tulowy 1927 vs CO₂" },
    { to: "/wiedza/laser-pikosekundowy-el950-faq", label: "FAQ: Pikosekundowy EL950" },
  ],
};

export function buildHubFaqHead(cfg: HubFaqPageConfig) {
  const url = `${HUB_SITE_URL}${cfg.path}`;
  const hubUrl = `${HUB_SITE_URL}${cfg.hubPath}`;
  return {
    meta: [
      { title: cfg.metaTitle },
      { name: "description", content: cfg.metaDescription },
      { property: "og:title", content: cfg.metaTitle },
      { property: "og:description", content: cfg.metaDescription },
      { property: "og:url", content: url },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: cfg.metaTitle },
      { name: "twitter:description", content: cfg.metaDescription },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: cfg.h1,
          description: cfg.metaDescription,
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
            { "@type": "ListItem", position: 3, name: cfg.hubLabel, item: hubUrl },
            { "@type": "ListItem", position: 4, name: "FAQ", item: url },
          ],
        }),
      },
    ],
  };
}

export function HubFaqPageLayout({ config }: { config: HubFaqPageConfig }) {
  const siblings = SIBLING_FAQ_LINKS[config.clusterGroup].filter((item) => item.to !== config.path);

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
          <li>
            <Link to={config.hubPath} className="hover:text-primary">{config.hubLabel}</Link>
          </li>
          <li aria-hidden="true" className="opacity-60">/</li>
          <li aria-current="page" className="text-foreground">FAQ</li>
        </ol>
      </nav>

      <header className="mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-primary">{config.eyebrow}</p>
        <h1 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">{config.h1}</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{config.lead}</p>
        <div className="mt-5">
          <Link
            to={config.hubPath}
            className="inline-flex items-center rounded-lg border border-border bg-card px-4 py-2 text-xs font-medium text-foreground transition hover:border-primary/50"
          >
            ← Wróć do pełnego przewodnika: {config.hubLabel}
          </Link>
        </div>
      </header>

      <section aria-label="Pytania i odpowiedzi" className="space-y-4">
        {config.faq.map((item, idx) => (
          <article key={item.question} id={`pytanie-${idx + 1}`} className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <h2 className="text-base font-medium text-foreground sm:text-lg">
              {idx + 1}. {item.question}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">{item.answer}</p>
          </article>
        ))}
      </section>

      <section aria-label="Powiązane strony FAQ" className="mt-12 border-t border-border pt-8">
        <h2 className="font-display text-xl text-foreground sm:text-2xl">Pozostałe strony FAQ w tym klastrze</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {siblings.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground transition hover:border-primary/50"
            >
              {item.label} →
            </Link>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={config.hubPath}
            className="inline-flex items-center rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
          >
            Pełny przewodnik: {config.hubLabel} →
          </Link>
          <Link
            to="/cl300"
            className="inline-flex items-center rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/50"
          >
            Kalkulator parametrów CL300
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