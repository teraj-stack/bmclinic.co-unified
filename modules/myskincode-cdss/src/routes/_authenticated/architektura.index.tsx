import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ARCH_DOCS, filterArchDocs, getArchTags } from "@/lib/architektura-docs";
import { Highlight, getHighlightTerms } from "@/lib/highlight";

export const Route = createFileRoute("/_authenticated/architektura/")({
  head: () => ({
    meta: [
      { title: "Architektura systemu — MySkinCode" },
      {
        name: "description",
        content:
          "Wewnętrzna dokumentacja techniczna platformy MySkinCode (foto-pipeline, MSC-MATRIX V2, historia pacjentki, multi-provider LLM, voice coaching, MediaPipe).",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ArchitekturaIndex,
});

function ArchitekturaIndex() {
  const [query, setQuery] = useState("");
  const [activeTags, setActiveTags] = useState<string[]>([]);

  const tags = useMemo(() => getArchTags(), []);
  const results = useMemo(
    () => filterArchDocs(ARCH_DOCS, { query, tags: activeTags }),
    [query, activeTags],
  );
  const terms = useMemo(() => getHighlightTerms(query), [query]);

  const toggleTag = (t: string) => {
    setActiveTags((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
    );
  };

  const clearAll = () => {
    setQuery("");
    setActiveTags([]);
  };

  const hasFilters = query.trim() !== "" || activeTags.length > 0;

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-8 sm:mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Dokumentacja wewnętrzna
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl">Architektura MySkinCode</h1>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Komplet not technicznych do platformy: standaryzacja zdjęć, taksonomia MSC-MATRIX V2,
          historia pacjentki, multi-provider LLM, voice coaching, MediaPipe i detekcja kosmetyków.
          Treść dostępna tylko po zalogowaniu, nieindeksowana w wyszukiwarkach.
        </p>
      </header>

      <section className="mb-6 space-y-3" aria-label="Filtry dokumentów">
        <label className="block">
          <span className="sr-only">Szukaj w dokumentach</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Szukaj po tytule, opisie, tagu lub słowie kluczowym…"
            className="w-full rounded-lg border border-border/60 bg-card px-4 py-2.5 text-sm outline-none transition focus:border-primary/60 focus:ring-1 focus:ring-primary/40"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2">
          {tags.map((t) => {
            const active = activeTags.includes(t);
            return (
              <button
                key={t}
                type="button"
                onClick={() => toggleTag(t)}
                aria-pressed={active}
                className={
                  "rounded-full border px-3 py-1 text-xs transition " +
                  (active
                    ? "border-primary bg-primary/15 text-primary"
                    : "border-border/60 text-muted-foreground hover:border-primary/50 hover:text-foreground")
                }
              >
                {t}
              </button>
            );
          })}
          {hasFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="ml-auto text-xs text-muted-foreground underline-offset-2 hover:text-primary hover:underline"
            >
              Wyczyść filtry
            </button>
          )}
        </div>

        <p className="text-xs text-muted-foreground" aria-live="polite">
          {results.length} z {ARCH_DOCS.length} dokumentów
        </p>
      </section>

      {results.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border/60 px-6 py-10 text-center text-sm text-muted-foreground">
          Brak dokumentów pasujących do filtrów.
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {results.map((d) => (
            <li key={d.slug}>
              <Link
                to="/architektura/$slug"
                params={{ slug: d.slug }}
                className="group block rounded-xl border border-border/60 bg-card p-5 transition hover:border-primary/50 hover:shadow-sm"
              >
                <span className="inline-block rounded-full border border-border/60 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
                  <Highlight text={d.tag} terms={terms} />
                </span>
                <h2 className="mt-3 font-display text-lg group-hover:text-primary">
                  <Highlight text={d.title} terms={terms} />
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  <Highlight text={d.summary} terms={terms} />
                </p>
                {d.keywords.length > 0 && (
                  <p className="mt-2 text-[11px] text-muted-foreground/80">
                    {d.keywords.slice(0, 4).map((k, i) => (
                      <span key={k}>
                        {i > 0 && " · "}
                        <Highlight text={k} terms={terms} />
                      </span>
                    ))}
                  </p>
                )}
                <span className="mt-3 inline-block text-xs text-primary opacity-0 transition group-hover:opacity-100">
                  Otwórz →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
