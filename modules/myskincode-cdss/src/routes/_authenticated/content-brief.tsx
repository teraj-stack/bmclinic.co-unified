// Content brief builder — wpisz klaster fraz, otrzymujesz brief:
// H1, H2/H3, FAQ (snippet-ready), luki treściowe, sugerowane linki.
// Wewnętrznie: SERP TOP (Semrush → fallback Firecrawl) + scrape najwyższych
// stron (Firecrawl) + Lovable AI (Gemini) syntezuje brief.

import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import {
  requireAdminFn,
  classifyAdminGuardError,
} from "@/lib/admin-guard.functions";
import { ForbiddenView, UnauthenticatedView } from "@/routes/msc-matrix";
import {
  buildContentBriefFn,
  type ContentBrief,
} from "@/lib/content-brief.functions";
import { Button } from "@/components/ui/button";
import { CL300_CONTENT_BRIEF_PRESETS } from "@/lib/cl300-content-briefs";

type Guard = "ok" | "unauthenticated" | "forbidden" | "unknown";

const DATABASES: { code: string; label: string }[] = [
  { code: "pl", label: "Polska (pl)" },
  { code: "us", label: "USA (us)" },
  { code: "uk", label: "Wielka Brytania (uk)" },
  { code: "de", label: "Niemcy (de)" },
  { code: "fr", label: "Francja (fr)" },
  { code: "es", label: "Hiszpania (es)" },
  { code: "it", label: "Włochy (it)" },
];

const EXAMPLE_CLUSTER = `laser CL300 melasma
CL300 nd yag ustawienia
nd yag laser for melasma
ustawienia lasera aleksandrytowego melasma
melasma treatment laser settings`;

export const Route = createFileRoute("/_authenticated/content-brief")({
  ssr: false,
  loader: async (): Promise<{ guard: Guard }> => {
    try {
      const res = await requireAdminFn();
      if (res.ok) return { guard: "ok" };
      return { guard: res.reason };
    } catch (err) {
      return { guard: classifyAdminGuardError(err) };
    }
  },
  component: ContentBriefGuarded,
  pendingComponent: () => (
    <main className="mx-auto flex min-h-[50vh] max-w-3xl items-center justify-center px-4 py-16">
      <p className="text-sm text-muted-foreground">Sprawdzanie uprawnień…</p>
    </main>
  ),
  errorComponent: () => (
    <main className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Błąd</p>
      <h1 className="mt-3 text-2xl font-semibold">Nie udało się załadować kreatora briefów</h1>
    </main>
  ),
  notFoundComponent: () => (
    <main className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="text-2xl font-semibold">Nie znaleziono strony</h1>
    </main>
  ),
  head: () => ({
    meta: [
      { title: "Content brief builder — klaster fraz → brief SEO" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
});

function ContentBriefGuarded() {
  const { guard } = Route.useLoaderData();
  if (guard === "unauthenticated") return <UnauthenticatedView />;
  if (guard === "forbidden") return <ForbiddenView />;
  return <ContentBriefView />;
}

function ContentBriefView() {
  const buildBrief = useServerFn(buildContentBriefFn);
  const [presetId, setPresetId] = useState("");
  const [cluster, setCluster] = useState("");
  const [phrasesText, setPhrasesText] = useState(EXAMPLE_CLUSTER);
  const [database, setDatabase] = useState("pl");
  const [scrapeCount, setScrapeCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [brief, setBrief] = useState<ContentBrief | null>(null);
  const selectedPreset = CL300_CONTENT_BRIEF_PRESETS.find((preset) => preset.id === presetId);

  function loadPreset(id: string) {
    setPresetId(id);
    const preset = CL300_CONTENT_BRIEF_PRESETS.find((item) => item.id === id);
    if (!preset) return;
    setCluster(preset.cluster);
    setPhrasesText(preset.phrases.join("\n"));
    setBrief(null);
    setError(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBrief(null);
    const phrases = phrasesText
      .split(/\r?\n/)
      .map(l => l.trim())
      .filter(Boolean);
    if (phrases.length === 0) {
      setError("Podaj przynajmniej jedną frazę klastra (jedna na linię).");
      return;
    }
    setLoading(true);
    try {
      const res = await buildBrief({
        data: { cluster, phrases, database, scrapeCount },
      });
      setBrief(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <header className="mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Narzędzia SEO</p>
        <h1 className="mt-1 text-3xl font-semibold">Content brief builder</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Wpisz nazwę klastra i frazy (jedna na linię). Zbieramy TOP SERP-y (Semrush →
          fallback Firecrawl), scrapujemy nagłówki najwyżej rankujących stron i budujemy
          brief: H1, H2/H3, FAQ pod featured snippet, luki wobec konkurencji.
        </p>
      </header>

      <section aria-labelledby="cl300-presets" className="mb-5 rounded-lg border bg-muted/30 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <label className="w-full max-w-xl text-sm">
            <span id="cl300-presets" className="mb-1 block font-medium">Gotowe huby CL300</span>
            <select
              aria-label="Gotowe huby CL300"
              value={presetId}
              onChange={(event) => loadPreset(event.target.value)}
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
            >
              <option value="">Wybierz hub, aby wczytać klaster i frazy…</option>
              {CL300_CONTENT_BRIEF_PRESETS.map((preset) => (
                <option key={preset.id} value={preset.id}>{preset.label}</option>
              ))}
            </select>
          </label>
          {selectedPreset && (
            <Link
              to={selectedPreset.targetPath}
              className="text-sm font-medium text-primary hover:underline"
            >
              Otwórz docelowy hub →
            </Link>
          )}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Preset wczytuje frazy dla opublikowanego huba. Możesz je zmienić przed pobraniem SERP-ów i briefu z Firecrawl.
        </p>
      </section>

      <form onSubmit={handleSubmit} className="rounded-lg border bg-card p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm">
            <span className="mb-1 block font-medium">Nazwa klastra (opcjonalnie)</span>
            <input
              type="text"
              value={cluster}
              onChange={(e) => setCluster(e.target.value)}
              placeholder="np. CL300 — melasma"
              className="w-full rounded-md border px-3 py-2 text-sm"
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium">Baza SERP</span>
            <select
              value={database}
              onChange={(e) => setDatabase(e.target.value)}
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
            >
              {DATABASES.map((d) => (
                <option key={d.code} value={d.code}>{d.label}</option>
              ))}
            </select>
          </label>
        </div>

        <label className="mt-4 block text-sm">
          <span className="mb-1 block font-medium">
            Frazy klastra <span className="text-muted-foreground">(jedna na linię, do 15)</span>
          </span>
          <textarea
            value={phrasesText}
            onChange={(e) => setPhrasesText(e.target.value)}
            rows={7}
            className="w-full rounded-md border px-3 py-2 font-mono text-xs"
            placeholder="fraza 1&#10;fraza 2&#10;fraza 3"
          />
        </label>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          <label className="text-sm">
            <span className="mr-2 font-medium">Ile stron scrapować:</span>
            <select
              value={scrapeCount}
              onChange={(e) => setScrapeCount(Number(e.target.value))}
              className="rounded-md border bg-background px-2 py-1 text-sm"
            >
              {[3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <Button type="submit" disabled={loading}>
            {loading ? "Buduję brief… (30–60 s)" : "Zbuduj brief"}
          </Button>
        </div>

        {error && (
          <div role="alert" className="mt-4 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </div>
        )}
      </form>

      {brief && <BriefView brief={brief} />}
    </main>
  );
}

function BriefView({ brief }: { brief: ContentBrief }) {
  return (
    <section className="mt-8 space-y-6">
      {/* Nagłówek */}
      <div className="rounded-lg border bg-muted/30 p-5">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Klaster</p>
        <h2 className="mt-1 text-2xl font-semibold">{brief.cluster}</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Field label="H1" value={brief.h1} />
          <Field label="Intent" value={brief.primary_intent} />
          <Field label="Meta title" value={brief.meta_title} hint={`${brief.meta_title.length} znaków`} />
          <Field label="Meta description" value={brief.meta_description} hint={`${brief.meta_description.length} znaków`} />
          <Field label="Grupa docelowa" value={brief.audience} full />
        </div>
        {brief.warnings.length > 0 && (
          <ul className="mt-4 space-y-1 text-xs text-amber-700">
            {brief.warnings.map((w, i) => <li key={i}>⚠ {w}</li>)}
          </ul>
        )}
      </div>

      {/* Sekcje H2/H3 */}
      <div className="rounded-lg border p-5">
        <h3 className="text-lg font-semibold">Struktura treści (H2 → H3)</h3>
        <ol className="mt-4 space-y-4">
          {brief.sections.map((s, i) => (
            <li key={i} className="rounded-md border-l-4 border-primary/60 bg-muted/20 p-3">
              <p className="text-xs font-mono text-muted-foreground">H2 · {i + 1}</p>
              <p className="text-base font-semibold">{s.h2}</p>
              {s.intent && <p className="mt-1 text-xs text-muted-foreground">Intencja: {s.intent}</p>}
              {s.h3s.length > 0 && (
                <div className="mt-2">
                  <p className="text-[11px] uppercase tracking-wide text-muted-foreground">H3</p>
                  <ul className="mt-1 space-y-0.5 text-sm">
                    {s.h3s.map((h, j) => <li key={j} className="pl-3">↳ {h}</li>)}
                  </ul>
                </div>
              )}
              {s.bullets.length > 0 && (
                <div className="mt-2">
                  <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Do pokrycia</p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm">
                    {s.bullets.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>

      {/* FAQ pod snippet */}
      <div className="rounded-lg border p-5">
        <h3 className="text-lg font-semibold">FAQ — pod featured snippet</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Zalecenie: odpowiedź 40–55 słów, jeden akapit, dopasowana do formatu Google.
        </p>
        <div className="mt-4 space-y-3">
          {brief.faqs.map((f, i) => {
            const words = f.answer.trim().split(/\s+/).length;
            return (
              <details key={i} className="rounded-md border bg-muted/20 p-3 text-sm" open={i < 3}>
                <summary className="cursor-pointer font-medium">{f.question}</summary>
                <p className="mt-2 whitespace-pre-line text-muted-foreground">{f.answer}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {words} słów {words >= 40 && words <= 55 ? "✓ snippet-ready" : "· dopasuj do 40–55"}
                </p>
              </details>
            );
          })}
        </div>
      </div>

      {/* Encje + luki + linki */}
      <div className="grid gap-4 md:grid-cols-3">
        <ListCard title="Encje / terminy" items={brief.entities} />
        <ListCard title="Luki wobec konkurencji" items={brief.content_gaps} accent="amber" />
        <ListCard title="Sugerowane linki wewn." items={brief.internal_links} />
      </div>

      {/* Źródła */}
      <div className="rounded-lg border p-5">
        <h3 className="text-lg font-semibold">
          Fragmenty z najwyżej rankujących stron
          <span className="ml-2 text-xs font-normal text-muted-foreground">
            ({brief.sources.length} źródeł)
          </span>
        </h3>
        {brief.sources.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            Nie udało się zescrapować żadnej ze stron TOP. Brief oparty na frazach klastra.
          </p>
        ) : (
          <ul className="mt-4 space-y-4">
            {brief.sources.map((s, i) => (
              <li key={i} className="border-t pt-3 first:border-t-0 first:pt-0">
                <p className="text-sm font-semibold">{s.domain}</p>
                {s.title && <p className="text-xs italic text-muted-foreground">„{s.title}"</p>}
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-xs text-primary hover:underline break-all"
                >
                  {s.url}
                </a>
                {s.headings.length > 0 && (
                  <ul className="mt-2 space-y-0.5 text-xs text-muted-foreground">
                    {s.headings.slice(0, 10).map((h, j) => (
                      <li key={j}>• {h}</li>
                    ))}
                    {s.headings.length > 10 && (
                      <li className="italic">…+{s.headings.length - 10} kolejnych nagłówków</li>
                    )}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        Wygenerowano: {new Date(brief.fetched_at).toLocaleString()} · Baza SERP: {brief.database} ·
        Frazy: {brief.phrases.length}
      </p>
    </section>
  );
}

function Field({ label, value, hint, full }: { label: string; value: string; hint?: string; full?: boolean }) {
  return (
    <div className={full ? "sm:col-span-2" : undefined}>
      <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-sm font-medium">{value || "—"}</p>
      {hint && <p className="text-[10px] text-muted-foreground">{hint}</p>}
    </div>
  );
}

function ListCard({ title, items, accent }: { title: string; items: string[]; accent?: "amber" }) {
  return (
    <div className={`rounded-lg border p-4 ${accent === "amber" ? "bg-amber-50/50" : ""}`}>
      <h4 className="text-sm font-semibold">{title}</h4>
      {items.length === 0 ? (
        <p className="mt-2 text-xs text-muted-foreground">—</p>
      ) : (
        <ul className="mt-2 space-y-1 text-sm">
          {items.map((it, i) => <li key={i}>• {it}</li>)}
        </ul>
      )}
    </div>
  );
}
