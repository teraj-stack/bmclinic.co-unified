import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { generateMscCode } from "@/lib/msc-generate.functions";
import { DEVICES } from "@/lib/msc-devices";
import { useDeviceBrands, resolveBrand } from "@/hooks/use-device-brands";


import {
  FENOTYP_HINTS,
  LUSZCZENIE,
  GRUDKI,
  TELEANGIEKTAZJE,
  RUMIEN_CEA,
  LOKALIZACJE,
  WYZWALACZE,
  getCharakterystyczne,
  getProdromalne,
} from "@/lib/msc-symptoms";
import {
  validateMscSymptoms,
  reportMscSymptomIssues,
} from "@/lib/msc-symptoms-validate";
import {
  validateMscPlan,
  highestSeverity,
  deviceNamesOf,
  type MscWarning,
} from "@/lib/msc-validation";
import { useAuth } from "@/lib/auth-context";
import { Link } from "@tanstack/react-router";

type Result = Awaited<ReturnType<typeof generateMscCode>>;

/**
 * Widoczny placeholder dla brakującej / pustej etykiety z `msc-symptoms`.
 * Eksportowany, żeby testy integracyjne mogły asercjować jego obecność.
 */
export const MSC_EMPTY_LABEL = "(brak etykiety — uzupełnij msc-symptoms)";

const SEVERITY_STYLE: Record<MscWarning["severity"], { wrap: string; chip: string; label: string }> = {
  critical: { wrap: "border-destructive/50 bg-destructive/10", chip: "bg-destructive/20 text-destructive", label: "Krytyczne" },
  warning: { wrap: "border-amber-400/40 bg-amber-400/5", chip: "bg-amber-400/20 text-amber-300", label: "Ostrzeżenie" },
  info: { wrap: "border-border/60 bg-card/40", chip: "bg-muted/40 text-muted-foreground", label: "Info" },
};

interface Structured {
  fenotypHint: string;
  wiek: string;
  swiad: number;
  rumienCEA: number;
  luszczenie: string;
  grudki: string;
  teleangiektazje: string;
  lokalizacje: string[];
  charakterystyczne: string[];
  prodromalne: string[];
  wyzwalacze: string[];
  uwagi: string;
}

const INITIAL: Structured = {
  fenotypHint: "unknown",
  wiek: "",
  swiad: 0,
  rumienCEA: 0,
  luszczenie: "brak",
  grudki: "brak",
  teleangiektazje: "brak",
  lokalizacje: [],
  charakterystyczne: [],
  prodromalne: [],
  wyzwalacze: [],
  uwagi: "",
};

function toggle<T>(arr: T[], v: T): T[] {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
}

export function MscGenerator() {
  const run = useServerFn(generateMscCode);
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [s, setS] = useState<Structured>(INITIAL);
  const [deviceIds, setDeviceIds] = useState<string[]>([]);
  const brandOverrides = useDeviceBrands();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [ackWarnings, setAckWarnings] = useState(false);
  const [pdfPreview, setPdfPreview] = useState<{ url: string; filename: string; pageCount: number } | null>(null);
  const [pdfPage, setPdfPage] = useState(1);
  const [pdfLoading, setPdfLoading] = useState(false);
  const PDF_ZOOM_STORAGE_KEY = "msc:pdfPreviewZoom";
  const PDF_ZOOM_DEFAULT = 1;
  const [pdfZoom, setPdfZoom] = useState<number>(() => {
    if (typeof window === "undefined") return PDF_ZOOM_DEFAULT;
    const raw = window.localStorage.getItem(PDF_ZOOM_STORAGE_KEY);
    const n = raw ? Number(raw) : NaN;
    return Number.isFinite(n) && n >= 0.5 && n <= 3 ? n : PDF_ZOOM_DEFAULT;
  });

  // Persist zoom changes across sessions.
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(PDF_ZOOM_STORAGE_KEY, String(pdfZoom));
  }, [pdfZoom]);

  // Reset to default each time the modal is (re)opened.
  useEffect(() => {
    if (pdfPreview) {
      setPdfZoom(PDF_ZOOM_DEFAULT);
      setPdfPage(1);
    }
  }, [pdfPreview]);

  useEffect(() => {
    return () => {
      setPdfPreview((prev) => {
        if (prev) URL.revokeObjectURL(prev.url);
        return null;
      });
    };
  }, []);




  // Walidacja bazy wiedzy `msc-symptoms` — raz na mount. Każda pusta /
  // whitespace'owa etykieta jest logowana do konsoli (error), żeby
  // regresja danych nie przeszła niezauważona. UI dodatkowo renderuje
  // placeholder przez helper `lbl()` (poniżej).
  useEffect(() => {
    reportMscSymptomIssues(validateMscSymptoms());
  }, []);

  const warnings = useMemo<MscWarning[]>(
    () => (result ? validateMscPlan(result) : []),
    [result],
  );
  const topSeverity = highestSeverity(warnings);
  const needsAck = topSeverity === "critical";
  const canConfirm = !needsAck || ackWarnings;
  const firstAlt = warnings.find((w) => w.alternatives.length > 0)?.alternatives[0];

  // Dynamicznie ładuj objawy z bazy wiedzy dla wybranego fenotypu
  const charakterystyczneOpts = useMemo(() => getCharakterystyczne(s.fenotypHint), [s.fenotypHint]);
  const prodromalneOpts = useMemo(() => getProdromalne(s.fenotypHint), [s.fenotypHint]);

  function update<K extends keyof Structured>(key: K, value: Structured[K]) {
    setS((prev) => ({ ...prev, [key]: value }));
  }
  function toggleDevice(id: string) {
    setDeviceIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  async function runGeneration(payload: Structured, ids: string[]) {
    setError(null);
    setResult(null);
    setConfirmed(false);
    setAckWarnings(false);
    setLoading(true);
    try {
      const structured = {
        ...payload,
        wiek: payload.wiek ? Number(payload.wiek) : undefined,
      };
      const res = await run({ data: { structured, deviceIds: ids } });
      setResult(res);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Nieznany błąd.";
      if (msg.includes("429")) setError("Limit zapytań osiągnięty — spróbuj ponownie za chwilę.");
      else if (msg.includes("402")) setError("Wyczerpano kredyty AI w workspace.");
      else setError(msg);
    } finally {
      setLoading(false);
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    await runGeneration(s, deviceIds);
  }

  async function applyAlternative(ids: string[]) {
    setDeviceIds(ids);
    await runGeneration(s, ids);
  }

  const chipBtn = (active: boolean) =>
    `rounded-full border px-3 py-1 text-xs transition ${
      active ? "border-primary/60 bg-primary/10 text-primary" : "border-border/60 text-muted-foreground hover:border-primary/40"
    }`;
  // Każda etykieta z `msc-symptoms` musi być widoczna w UI. Pusta lub
  // wybrakowana wartość NIE jest cicho pomijana — komponent renderuje
  // wyraźny placeholder z `data-empty-label`, dzięki czemu regresja
  // (np. literówka albo usunięcie wpisu z bazy wiedzy) jest natychmiast
  // widoczna w interfejsie i wyłapuje ją test integracyjny
  // `src/__tests__/msc-symptoms-missing-label.test.tsx`.
  const lbl = (s: string | null | undefined) =>
    !s || s.trim() === "" ? MSC_EMPTY_LABEL : s;

  if (!authLoading && !isAuthenticated) {
    return (
      <section id="generator" className="mb-12 scroll-mt-24">
        <h2 className="font-display text-2xl gold-gradient">Generator kodu MSC</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Generator AI dostępny po zalogowaniu — chroni budżet AI gabinetu przed nadużyciem.
        </p>
        <div className="mt-5 rounded-xl border border-border/60 bg-card/40 p-6">
          <p className="text-sm text-foreground/90">
            Zaloguj się jako operator gabinetu, aby wygenerować kod MSC-MATRIX V2 i plan urządzeń.
          </p>
          <Link
            to="/login"
            className="mt-4 inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Zaloguj się
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section id="generator" className="mb-12 scroll-mt-24">
      <h2 className="font-display text-2xl gold-gradient">Generator kodu MSC</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Zaznacz strukturalne objawy (świąd, łuszczenie, grudki, lokalizacja) i prodromy z bazy wiedzy.
        AI standaryzuje wejście i zwróci kod MSC-MATRIX V2 oraz plan urządzeń.
      </p>


      <form onSubmit={onSubmit} className="mt-5 space-y-5">
        {/* Wstępny fenotyp + wiek */}
        <div className="grid gap-3 sm:grid-cols-[2fr_1fr]">
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-wider text-muted-foreground">
              Wstępna sugestia fenotypu
            </span>
            <select
              value={s.fenotypHint}
              onChange={(e) => {
                update("fenotypHint", e.target.value);
                update("charakterystyczne", []);
                update("prodromalne", []);
              }}
              className="w-full rounded-lg border border-border/60 bg-card/40 p-2 text-sm"
            >
              {FENOTYP_HINTS.map((f, i) => (
                <option key={`${i}-${f.value}`} value={f.value}>
                  {lbl(f.label)} — {lbl(f.hint)}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-wider text-muted-foreground">Wiek (lat)</span>
            <input
              type="number"
              min={1}
              max={120}
              value={s.wiek}
              onChange={(e) => update("wiek", e.target.value)}
              className="w-full rounded-lg border border-border/60 bg-card/40 p-2 text-sm"
              placeholder="np. 42"
            />
          </label>
        </div>

        {/* CEA */}
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-wider text-muted-foreground">Rumień (skala CEA)</span>
            <select
              value={s.rumienCEA}
              onChange={(e) => update("rumienCEA", Number(e.target.value))}
              className="w-full rounded-lg border border-border/60 bg-card/40 p-2 text-sm"
            >
              {RUMIEN_CEA.map((r, i) => <option key={`${i}-${r.value}`} value={r.value}>{lbl(r.label)}</option>)}
            </select>
          </label>
        </div>


        {/* Łuszczenie / Grudki / Teleangiektazje */}
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-wider text-muted-foreground">Łuszczenie</span>
            <select value={s.luszczenie} onChange={(e) => update("luszczenie", e.target.value)}
              className="w-full rounded-lg border border-border/60 bg-card/40 p-2 text-sm">
              {LUSZCZENIE.map((o, i) => <option key={`${i}-${o.value}`} value={o.value}>{lbl(o.label)}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-wider text-muted-foreground">Grudki / krosty</span>
            <select value={s.grudki} onChange={(e) => update("grudki", e.target.value)}
              className="w-full rounded-lg border border-border/60 bg-card/40 p-2 text-sm">
              {GRUDKI.map((o, i) => <option key={`${i}-${o.value}`} value={o.value}>{lbl(o.label)}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-wider text-muted-foreground">Teleangiektazje</span>
            <select value={s.teleangiektazje} onChange={(e) => update("teleangiektazje", e.target.value)}
              className="w-full rounded-lg border border-border/60 bg-card/40 p-2 text-sm">
              {TELEANGIEKTAZJE.map((o, i) => <option key={`${i}-${o.value}`} value={o.value}>{lbl(o.label)}</option>)}
            </select>
          </label>
        </div>

        {/* Lokalizacje */}
        <fieldset className="rounded-xl border border-border/60 bg-card/40 p-4">
          <legend className="px-1 text-xs uppercase tracking-wider text-muted-foreground">
            Lokalizacja zmian ({s.lokalizacje.length})
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {LOKALIZACJE.map((l, i) => (
              <button key={`${i}-${l}`} type="button"
                onClick={() => update("lokalizacje", toggle(s.lokalizacje, l))}
                className={chipBtn(s.lokalizacje.includes(l))}>{lbl(l)}</button>
            ))}
          </div>
        </fieldset>

        {/* Objawy charakterystyczne (z bazy wiedzy per fenotyp) */}
        {charakterystyczneOpts.length > 0 && (
          <fieldset className="rounded-xl border border-border/60 bg-card/40 p-4">
            <legend className="px-1 text-xs uppercase tracking-wider text-muted-foreground">
              Objawy charakterystyczne dla {s.fenotypHint} ({s.charakterystyczne.length})
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {charakterystyczneOpts.map((o, i) => (
                <button key={`${i}-${o}`} type="button"
                  onClick={() => update("charakterystyczne", toggle(s.charakterystyczne, o))}
                  className={chipBtn(s.charakterystyczne.includes(o))}>{lbl(o)}</button>
              ))}
            </div>
          </fieldset>
        )}

        {/* Objawy prodromalne */}
        {prodromalneOpts.length > 0 && (
          <fieldset className="rounded-xl border border-amber-400/30 bg-amber-400/5 p-4">
            <legend className="px-1 text-xs uppercase tracking-wider text-amber-300">
              Objawy prodromalne (zwiastuny zaostrzeń) — {s.prodromalne.length}
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {prodromalneOpts.map((o, i) => (
                <button key={`${i}-${o}`} type="button"
                  onClick={() => update("prodromalne", toggle(s.prodromalne, o))}
                  className={chipBtn(s.prodromalne.includes(o))}>{lbl(o)}</button>
              ))}
            </div>
          </fieldset>
        )}





        {/* Urządzenia */}
        <fieldset className="rounded-xl border border-border/60 bg-card/40 p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <legend className="font-display text-sm text-foreground">
              Urządzenia dostępne w gabinecie
              <span className="ml-2 text-xs text-muted-foreground">({deviceIds.length}/{DEVICES.length})</span>
            </legend>
            <div className="flex gap-2">
              <button type="button" onClick={() => setDeviceIds(DEVICES.map((d) => d.id))}
                className="text-xs text-muted-foreground hover:text-primary">Zaznacz wszystkie</button>
              <span className="text-xs text-muted-foreground">·</span>
              <button type="button" onClick={() => setDeviceIds([])}
                className="text-xs text-muted-foreground hover:text-primary">Wyczyść</button>
            </div>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {DEVICES.map((d) => {
              const checked = deviceIds.includes(d.id);
              const brand = resolveBrand(d.id, d.brand, brandOverrides);
              return (
                <label key={d.id}
                  className={`flex cursor-pointer gap-3 rounded-lg border p-3 text-sm transition ${
                    checked ? "border-primary/60 bg-primary/5" : "border-border/60 hover:border-primary/40"
                  }`}>
                  <input type="checkbox" checked={checked} onChange={() => toggleDevice(d.id)}
                    className="mt-1 accent-primary" />
                  <span className="flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-medium text-foreground">{d.name}</span>
                      {brand?.logoUrl && (
                        <img
                          src={brand.logoUrl}
                          alt={brand.name}
                          title={brand.name}
                          className="h-4 w-auto shrink-0 opacity-70"
                          loading="lazy" decoding="async"
                        />
                      )}
                    </span>
                    <span className="block text-xs text-muted-foreground">{d.short}</span>
                  </span>

                </label>
              );
            })}

          </div>
        </fieldset>

        <div className="flex flex-wrap items-center gap-2">
          <button type="submit" disabled={loading}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50">
            {loading ? "Analizuję…" : "Wygeneruj kod MSC"}
          </button>
        </div>
      </form>



      {error && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"
        >
          {error}
        </div>
      )}

      {result && (
        <article
          className={`mt-6 rounded-xl border p-5 ${
            confirmed
              ? "border-primary/60 bg-primary/5"
              : "border-dashed border-primary/40 bg-card/60"
          }`}
          aria-live="polite"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] ${
                confirmed
                  ? "bg-primary/15 text-primary"
                  : "bg-muted/40 text-muted-foreground"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  confirmed ? "bg-primary" : "bg-amber-400"
                }`}
              />
              {confirmed ? "Zatwierdzono" : "Podgląd — wymaga zatwierdzenia"}
            </span>
            {!confirmed && (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmed(true)}
                  disabled={!canConfirm}
                  title={!canConfirm ? "Potwierdź zapoznanie się z krytycznymi ostrzeżeniami." : undefined}
                  className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Zatwierdź kod
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setResult(null);
                    setConfirmed(false);
                    setAckWarnings(false);
                  }}
                  className="rounded-lg border border-border/60 px-3 py-1.5 text-xs text-muted-foreground hover:border-primary/40 hover:text-foreground"
                >
                  Odrzuć
                </button>
              </div>
            )}
            {confirmed && (
              <button
                type="button"
                onClick={() => setConfirmed(false)}
                className="rounded-lg border border-border/60 px-3 py-1.5 text-xs text-muted-foreground hover:border-primary/40 hover:text-foreground"
              >
                Wróć do podglądu
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <code className="font-mono text-2xl text-primary">{result.code}</code>
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={pdfLoading}
                onClick={async () => {
                  setPdfLoading(true);
                  try {
                    const { generateMscDiagnosticPdf } = await import("@/lib/msc-diagnostic-pdf");
                    const doc = await generateMscDiagnosticPdf(result);
                    const safeCode = result.code.replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "");
                    const d = new Date();
                    const pad = (n: number) => String(n).padStart(2, "0");
                    const stamp = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
                    const filename = `msc-diagnosis-${safeCode}-${stamp}.pdf`;
                    const blob = doc.output("blob");
                    const url = URL.createObjectURL(blob);
                    const pageCount = doc.getNumberOfPages();
                    setPdfPage(1);
                    setPdfPreview((prev) => {
                      if (prev) URL.revokeObjectURL(prev.url);
                      return { url, filename, pageCount };
                    });
                  } catch (e) {
                    console.error("[MscGenerator] PDF export failed", e);
                    toast.error("Nie udało się wygenerować PDF", {
                      description: e instanceof Error ? e.message : "Spróbuj ponownie za chwilę.",
                    });
                  } finally {
                    setPdfLoading(false);
                  }
                }}
                className="rounded-lg border border-primary/40 px-3 py-1.5 text-xs text-primary hover:bg-primary/10 disabled:opacity-50"
              >
                {pdfLoading ? "Generuję…" : "Podgląd PDF"}
              </button>


              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                Sugestia AI
              </span>
            </div>
          </div>


          {warnings.length > 0 && (
            <div className="mt-4 space-y-2">

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-sm text-foreground">
                    Walidacja planu ({warnings.length})
                  </h3>
                  {topSeverity && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${SEVERITY_STYLE[topSeverity].chip}`}
                    >
                      {SEVERITY_STYLE[topSeverity].label}
                    </span>
                  )}
                </div>
                {firstAlt && !confirmed && (
                  <button
                    type="button"
                    onClick={() => applyAlternative(firstAlt.deviceIds)}
                    disabled={loading}
                    className="rounded-lg border border-primary/50 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 disabled:cursor-not-allowed disabled:opacity-50"
                    title={`Zastosuj: ${deviceNamesOf(firstAlt.deviceIds).join(", ")}`}
                  >
                    {loading ? "Przegenerowuję…" : "Zastosuj 1. alternatywę"}
                  </button>
                )}
              </div>
              <ul className="space-y-2">
                {warnings.map((w) => (
                  <li
                    key={w.id}
                    className={`rounded-lg border p-3 text-sm ${SEVERITY_STYLE[w.severity].wrap}`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-medium text-foreground">{w.title}</span>
                      <span className="flex items-center gap-2">
                        <code className="rounded bg-muted/40 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                          {w.ruleId}
                        </code>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider ${SEVERITY_STYLE[w.severity].chip}`}
                        >
                          {SEVERITY_STYLE[w.severity].label}
                        </span>
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{w.message}</p>

                    <details className="mt-2 text-xs text-muted-foreground">
                      <summary className="cursor-pointer hover:text-foreground">
                        Reguła i wykrycie
                      </summary>
                      <div className="mt-2 space-y-1 rounded-md bg-background/40 p-2">
                        <p>
                          <span className="font-medium text-foreground/80">Reguła: </span>
                          {w.rule}
                        </p>
                        <p>
                          <span className="font-medium text-foreground/80">Wykryto: </span>
                          {w.trigger}
                        </p>
                        {w.deviceIds.length > 0 && (
                          <p>
                            <span className="font-medium text-foreground/80">Urządzenia objęte: </span>
                            {deviceNamesOf(w.deviceIds).join(", ")}
                          </p>
                        )}
                      </div>
                    </details>

                    {w.alternatives.length > 0 && (
                      <div className="mt-3 rounded-md border border-border/40 bg-background/40 p-2">
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                          Alternatywy w tej samej sekwencji MSC
                        </p>
                        <ol className="mt-2 space-y-2 text-xs">
                          {w.alternatives.map((alt, i) => (
                            <li key={i} className="rounded-md border border-border/40 bg-card/40 p-2">
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <div className="flex flex-wrap gap-1">
                                  {deviceNamesOf(alt.deviceIds).map((n) => (
                                    <span
                                      key={n}
                                      className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] text-primary"
                                    >
                                      {n}
                                    </span>
                                  ))}
                                </div>
                                {!confirmed && (
                                  <button
                                    type="button"
                                    onClick={() => applyAlternative(alt.deviceIds)}
                                    disabled={loading}
                                    className="shrink-0 rounded-md border border-primary/40 px-2 py-1 text-[10px] font-medium text-primary hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-50"
                                  >
                                    Zastosuj
                                  </button>
                                )}
                              </div>
                              <p className="mt-1 text-muted-foreground">{alt.rationale}</p>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
              {needsAck && !confirmed && (
                <label className="mt-2 flex cursor-pointer items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm text-foreground">
                  <input
                    type="checkbox"
                    checked={ackWarnings}
                    onChange={(e) => setAckWarnings(e.target.checked)}
                    className="mt-0.5 accent-destructive"
                  />
                  <span>
                    Potwierdzam, że zapoznałam/em się z krytycznymi przeciwwskazaniami i biorę
                    odpowiedzialność za finalną decyzję kliniczną.
                  </span>
                </label>
              )}
            </div>
          )}

          <p className="mt-3 text-sm text-foreground/90">{result.rationale}</p>

          {result.reasoning && result.reasoning.trim() && (
            <div className="mt-4 rounded-lg border border-primary/30 bg-primary/5 p-3">
              <h3 className="font-display text-sm text-primary">
                Dlaczego ten kod — uzasadnienie diagnostyczne
              </h3>
              <p className="mt-2 whitespace-pre-line text-sm text-foreground/90">
                {result.reasoning}
              </p>
            </div>
          )}

          {result.causalChain && result.causalChain.length > 0 && (
            <div className="mt-4">
              <h3 className="font-display text-sm text-foreground">
                Tok przyczynowo-skutkowy
              </h3>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
                {result.causalChain.map((step, i) => (
                  <li key={i} className="leading-relaxed">{step}</li>
                ))}
              </ol>
            </div>
          )}

          {result.pathognomonic && result.pathognomonic.length > 0 && (
            <div className="mt-4">
              <h3 className="font-display text-sm text-foreground">
                Objawy patognomoniczne / rozstrzygające
              </h3>
              <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground">
                {result.pathognomonic.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          )}

          {result.features.length > 0 && (
            <div className="mt-4">
              <h3 className="font-display text-sm text-foreground">Kluczowe cechy</h3>
              <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground">
                {result.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          )}

          {result.recommendations.length > 0 && (
            <div className="mt-4">
              <h3 className="font-display text-sm text-foreground">Proponowane kierunki</h3>
              <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground">
                {result.recommendations.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          )}

          {result.devicePlan.length > 0 && (
            <div className="mt-5">
              <h3 className="font-display text-sm text-foreground">
                Plan urządzeniowy ({result.devicePlan.length})
              </h3>
              <div className="mt-3 grid gap-3">
                {result.devicePlan.map((d) => {
                  const contraindicated = /przeciwwskazan/i.test(d.rationale);
                  return (
                    <div
                      key={d.deviceId}
                      className={`rounded-lg border p-4 ${
                        contraindicated
                          ? "border-destructive/40 bg-destructive/5"
                          : "border-border/60 bg-card/40"
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-display text-base text-foreground">{d.deviceName}</span>
                        <span className="text-xs uppercase tracking-wider text-muted-foreground">
                          {d.category}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">{d.sequence}</p>
                      <p className="mt-2 text-sm">
                        <span className="font-medium text-foreground">Parametry: </span>
                        <span className="text-foreground/90">{d.parameters}</span>
                      </p>
                      <p className="mt-2 text-sm text-muted-foreground">{d.rationale}</p>
                      <details className="mt-2 text-xs text-muted-foreground">
                        <summary className="cursor-pointer hover:text-foreground">
                          Pełna specyfikacja urządzenia
                        </summary>
                        <ul className="mt-2 space-y-1 pl-4">
                          {d.params.map((p, i) => (
                            <li key={i}>
                              <span className="text-foreground/80">{p.label}:</span> {p.value}
                            </li>
                          ))}
                        </ul>
                      </details>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </article>
      )}

      {pdfPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Podgląd PDF"
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
          onClick={() => {
            URL.revokeObjectURL(pdfPreview.url);
            setPdfPreview(null);
          }}
        >
          <div
            className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-border/60 bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-border/60 px-4 py-2">
              <div className="min-w-0">
                <h3 className="truncate text-sm font-semibold">Podgląd PDF</h3>
                <p className="truncate text-xs text-muted-foreground">{pdfPreview.filename}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 rounded-lg border border-border/60 px-1 py-0.5">
                  <button
                    type="button"
                    onClick={() => setPdfZoom((z) => Math.max(0.5, +(z - 0.25).toFixed(2)))}
                    disabled={pdfZoom <= 0.5}
                    aria-label="Pomniejsz"
                    className="rounded px-2 py-0.5 text-sm text-muted-foreground hover:bg-muted/40 hover:text-foreground disabled:opacity-40"
                  >
                    −
                  </button>
                  <button
                    type="button"
                    onClick={() => setPdfZoom(1)}
                    aria-label="Resetuj zoom"
                    className="min-w-[3rem] rounded px-1 py-0.5 text-xs tabular-nums text-muted-foreground hover:bg-muted/40 hover:text-foreground"
                  >
                    {Math.round(pdfZoom * 100)}%
                  </button>
                  <button
                    type="button"
                    onClick={() => setPdfZoom((z) => Math.min(3, +(z + 0.25).toFixed(2)))}
                    disabled={pdfZoom >= 3}
                    aria-label="Powiększ"
                    className="rounded px-2 py-0.5 text-sm text-muted-foreground hover:bg-muted/40 hover:text-foreground disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setPdfZoom(1)}
                  aria-label="Dopasuj do szerokości"
                  title="Dopasuj do szerokości"
                  className="rounded-lg border border-border/60 px-2 py-1 text-xs text-muted-foreground hover:border-primary/40 hover:text-foreground"
                >
                  Dopasuj do szerokości
                </button>
                <div className="flex items-center gap-1 rounded-lg border border-border/60 px-1 py-0.5">
                  <button
                    type="button"
                    onClick={() => setPdfPage((p) => Math.max(1, p - 1))}
                    disabled={pdfPage <= 1}
                    aria-label="Poprzednia strona"
                    className="rounded px-2 py-0.5 text-sm text-muted-foreground hover:bg-muted/40 hover:text-foreground disabled:opacity-40"
                  >
                    ‹
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={pdfPreview.pageCount}
                    value={pdfPage}
                    onChange={(e) => {
                      const n = Number(e.target.value);
                      if (Number.isFinite(n)) {
                        setPdfPage(Math.min(pdfPreview.pageCount, Math.max(1, Math.floor(n))));
                      }
                    }}
                    aria-label="Numer strony"
                    className="w-10 rounded bg-transparent px-1 py-0.5 text-center text-xs tabular-nums text-foreground outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <span className="px-1 text-xs tabular-nums text-muted-foreground">
                    / {pdfPreview.pageCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPdfPage((p) => Math.min(pdfPreview.pageCount, p + 1))}
                    disabled={pdfPage >= pdfPreview.pageCount}
                    aria-label="Następna strona"
                    className="rounded px-2 py-0.5 text-sm text-muted-foreground hover:bg-muted/40 hover:text-foreground disabled:opacity-40"
                  >
                    ›
                  </button>
                </div>
                <input
                  type="range"
                  min={50}
                  max={300}
                  step={5}
                  value={Math.round(pdfZoom * 100)}
                  onChange={(e) => setPdfZoom(+(Number(e.target.value) / 100).toFixed(2))}
                  aria-label="Suwak powiększenia podglądu PDF"
                  className="h-1 w-32 cursor-pointer accent-primary"
                />
                <a
                  href={pdfPreview.url}
                  download={pdfPreview.filename}
                  className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20"
                >
                  Pobierz
                </a>
                <button
                  type="button"
                  onClick={() => {
                    URL.revokeObjectURL(pdfPreview.url);
                    setPdfPreview(null);
                    setPdfZoom(1);
                  }}
                  className="rounded-lg border border-border/60 px-3 py-1.5 text-xs text-muted-foreground hover:border-primary/40 hover:text-foreground"
                >
                  Zamknij
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto bg-white">
              <iframe
                key={pdfPage}
                src={`${pdfPreview.url}#page=${pdfPage}&view=FitH`}
                title="Podgląd PDF"
                style={{
                  width: `${100 / pdfZoom}%`,
                  height: `${100 / pdfZoom}%`,
                  transform: `scale(${pdfZoom})`,
                  transformOrigin: "top left",
                  border: 0,
                }}
              />
            </div>

          </div>
        </div>
      )}
    </section>
  );

}
