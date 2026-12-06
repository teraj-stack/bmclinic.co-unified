import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";
import { analyzeSkinImageFn, type AnalyzeSkinImageOutput } from "@/lib/skinAnalysis.functions";
import {
  listSkinAnalysisSessionsFn,
  getSkinAnalysisSessionFn,
  type SkinAnalysisSessionSummary,
} from "@/lib/skinAnalysisHistory.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { ALLOWED_PHOTO_ACCEPT, isAllowedPhotoType } from "@/lib/photo-types";
import {
  generateSkinAnalysisReportFn,
  type SkinAnalysisReportResult,
} from "@/lib/skinAnalysisReport.functions";

export const Route = createFileRoute("/_authenticated/skin-analysis")({
  head: () => ({
    meta: [
      { title: "Analiza skóry AI — MySkinCode" },
      { name: "description", content: "Wgraj zdjęcie i uruchom konsultacyjną analizę AI skóry." },
    ],
  }),
  component: SkinAnalysisPage,
});

type Stage = "idle" | "reading" | "uploading" | "analyzing" | "done" | "error";

const STAGE_LABEL: Record<Stage, string> = {
  idle: "Wybierz zdjęcie, aby rozpocząć.",
  reading: "Wczytywanie obrazu…",
  uploading: "Przygotowywanie obrazu…",
  analyzing: "Analiza AI w toku (do ~30 s)…",
  done: "Gotowe.",
  error: "Wystąpił błąd.",
};

const STAGE_PROGRESS: Record<Stage, number> = {
  idle: 0,
  reading: 15,
  uploading: 35,
  analyzing: 70,
  done: 100,
  error: 100,
};

const POLICY_VERSION = "2026-06-24";

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error("Nie udało się odczytać pliku."));
    reader.readAsDataURL(file);
  });
}

function SkinAnalysisPage() {
  const analyze = useServerFn(analyzeSkinImageFn);
  const listSessions = useServerFn(listSkinAnalysisSessionsFn);
  const getSession = useServerFn(getSkinAnalysisSessionFn);
  const generateReport = useServerFn(generateSkinAnalysisReportFn);
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [consultConsent, setConsultConsent] = useState(false);
  const [sensitiveConsent, setSensitiveConsent] = useState(false);
  const [stage, setStage] = useState<Stage>("idle");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeSkinImageOutput | null>(null);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [report, setReport] = useState<SkinAnalysisReportResult | null>(null);

  const sessionsQuery = useQuery({
    queryKey: ["skin-analysis-sessions"],
    queryFn: () => listSessions(),
  });

  const detailQuery = useQuery({
    queryKey: ["skin-analysis-session", selectedSessionId],
    queryFn: () => getSession({ data: { id: selectedSessionId! } }),
    enabled: !!selectedSessionId,
  });

  useEffect(() => {
    if (detailQuery.data) {
      setResult({
        analysis: detailQuery.data.analysis!,
        imageUrl: detailQuery.data.imageUrl ?? "",
        photoGuidelines: [],
        sessionId: detailQuery.data.id,
      });
      setError(detailQuery.data.errorMessage ?? null);
      setStage(detailQuery.data.status === "completed" ? "done" : "error");
      if (detailQuery.data.imageUrl) setPreviewUrl(detailQuery.data.imageUrl);
      setReport(null);
    }
  }, [detailQuery.data]);

  const onSelectFile = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!isAllowedPhotoType(file.type)) {
      toast.error("Nieobsługiwany format. Użyj JPEG, PNG lub WebP.");
      return;
    }
    setStage("reading");
    setError(null);
    setResult(null);
    try {
      const dataUrl = await fileToDataUrl(file);
      setPreviewUrl(dataUrl);
      setFileName(file.name);
      setStage("idle");
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setStage("error");
    }
  }, []);

  const onAnalyze = useCallback(async () => {
    if (!previewUrl) {
      toast.error("Najpierw wybierz zdjęcie.");
      return;
    }
    if (!consultConsent || !sensitiveConsent) {
      toast.error("Wymagane są obie zgody.");
      return;
    }
    setError(null);
    setResult(null);
    setStage("uploading");

    const consentIntro =
      "Analiza ma charakter konsultacyjny (CDSS) i nie zastępuje diagnozy lekarskiej.";
    const consentChecklist = [
      "Rozumiem konsultacyjny charakter analizy AI.",
      "Wyrażam zgodę na przetwarzanie wizerunku jako danej szczególnej kategorii.",
    ];

    try {
      setStage("analyzing");
      const out = await analyze({
        data: {
          imageDataUrl: previewUrl,
          source: "upload",
          consents: {
            consultationSupportConfirmed: true,
            sensitiveDataProcessingConfirmed: true,
            policyVersion: POLICY_VERSION,
            legalSnapshot: {
              policyVersion: POLICY_VERSION,
              acceptedAt: Date.now(),
              hideUntil: null,
              rememberFor30Days: false,
              consultationSupportConfirmed: true,
              sensitiveDataProcessingConfirmed: true,
              consentIntro,
              consentChecklist,
              primaryConsentLabel: "Potwierdzam konsultacyjny charakter analizy AI.",
              sensitiveDataConsentLabel:
                "Wyrażam zgodę na przetwarzanie wizerunku twarzy jako danych szczególnej kategorii (RODO art. 9).",
            },
          },
        },
      });
      setResult(out);
      setSelectedSessionId(null);
      queryClient.invalidateQueries({ queryKey: ["skin-analysis-sessions"] });
      setStage("done");
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
      setStage("error");
      toast.error(msg);
    }
  }, [analyze, consultConsent, previewUrl, sensitiveConsent]);

  const onReset = useCallback(() => {
    setPreviewUrl(null);
    setFileName(null);
    setResult(null);
    setError(null);
    setStage("idle");
    setReport(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, []);

  const [pdfBusy, setPdfBusy] = useState(false);
  const onGenerateReport = useCallback(async () => {
    const sessionId = result?.sessionId;
    if (!sessionId) {
      toast.error("Brak identyfikatora sesji — uruchom analizę ponownie.");
      return;
    }
    setPdfBusy(true);
    try {
      const out = await generateReport({ data: { sessionId } });
      setReport(out);
      toast.success("Raport PDF wygenerowany.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Nie udało się wygenerować raportu.");
    } finally {
      setPdfBusy(false);
    }
  }, [generateReport, result?.sessionId]);

  const onCopyShareLink = useCallback(async () => {
    if (!report?.signedUrl) return;
    try {
      await navigator.clipboard.writeText(report.signedUrl);
      toast.success("Link skopiowany do schowka.");
    } catch {
      toast.error("Nie udało się skopiować linku.");
    }
  }, [report?.signedUrl]);

  const [rowPdfState, setRowPdfState] = useState<
    Record<string, { status: "idle" | "loading" | "error" | "done"; error?: string }>
  >({});
  const pdfCancelRef = useRef<Record<string, boolean>>({});

  const onCancelRowReport = useCallback((sessionId: string) => {
    pdfCancelRef.current[sessionId] = true;
    setRowPdfState((prev) => ({ ...prev, [sessionId]: { status: "idle" } }));
    toast.message("Anulowano generowanie raportu PDF.");
  }, []);

  const onGenerateRowReport = useCallback(
    async (sessionId: string, opts: { refresh?: boolean } = {}) => {
      pdfCancelRef.current[sessionId] = false;
      setRowPdfState((prev) => ({ ...prev, [sessionId]: { status: "loading" } }));
      try {
        if (opts.refresh) {
          await queryClient.invalidateQueries({ queryKey: ["skin-analysis-sessions"] });
          await queryClient.invalidateQueries({ queryKey: ["skin-analysis-session", sessionId] });
          await queryClient.refetchQueries({
            queryKey: ["skin-analysis-session", sessionId],
            exact: true,
          });
        }
        if (pdfCancelRef.current[sessionId]) return;
        const out = await generateReport({ data: { sessionId } });
        if (pdfCancelRef.current[sessionId]) return;
        if (typeof window !== "undefined") {
          window.open(out.signedUrl, "_blank", "noopener,noreferrer");
        }
        if (selectedSessionId === sessionId) setReport(out);
        setRowPdfState((prev) => ({ ...prev, [sessionId]: { status: "done" } }));
        toast.success(
          opts.refresh
            ? "Raport PDF wygenerowany ponownie z najnowszymi danymi."
            : "Raport PDF otwarty w nowej karcie.",
        );
      } catch (err) {
        if (pdfCancelRef.current[sessionId]) return;
        const msg = err instanceof Error ? err.message : "Nie udało się wygenerować raportu.";
        setRowPdfState((prev) => ({ ...prev, [sessionId]: { status: "error", error: msg } }));
        toast.error(msg);
      }
    },
    [generateReport, queryClient, selectedSessionId],
  );


  const busy = stage === "reading" || stage === "uploading" || stage === "analyzing";
  const progress = STAGE_PROGRESS[stage];

  return (
    <main className="container mx-auto max-w-3xl space-y-6 p-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Analiza skóry AI</h1>
        <p className="text-sm text-muted-foreground">
          Wybierz zdjęcie twarzy lub urządzenia i uruchom analizę. Wynik ma charakter
          konsultacyjny (CDSS) — nie zastępuje diagnozy lekarskiej.
        </p>
      </header>

      <section className="space-y-4 rounded-lg border bg-card p-5">
        <div className="space-y-2">
          <Label htmlFor="skin-photo">Zdjęcie (JPEG / PNG / WebP, max 8 MB)</Label>
          <Input
            id="skin-photo"
            ref={fileInputRef}
            type="file"
            accept={ALLOWED_PHOTO_ACCEPT}
            onChange={onSelectFile}
            disabled={busy}
          />
          {fileName && (
            <p className="text-xs text-muted-foreground">Wybrano: {fileName}</p>
          )}
        </div>

        {previewUrl && (
          <div className="overflow-hidden rounded-md border bg-muted">
            <img
              src={previewUrl}
              alt="Podgląd wybranego zdjęcia"
              className="max-h-80 w-full object-contain" loading="lazy" decoding="async"
            />
          </div>
        )}

        <div className="space-y-3 rounded-md border bg-muted/40 p-4">
          <label className="flex items-start gap-3 text-sm">
            <Checkbox
              checked={consultConsent}
              onCheckedChange={(v) => setConsultConsent(v === true)}
              disabled={busy}
            />
            <span>
              Rozumiem, że analiza ma charakter <strong>konsultacyjny</strong> (CDSS)
              i nie zastępuje diagnozy lekarskiej.
            </span>
          </label>
          <label className="flex items-start gap-3 text-sm">
            <Checkbox
              checked={sensitiveConsent}
              onCheckedChange={(v) => setSensitiveConsent(v === true)}
              disabled={busy}
            />
            <span>
              Wyrażam zgodę na przetwarzanie wizerunku jako <strong>danej szczególnej
              kategorii</strong> (RODO art. 9).
            </span>
          </label>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            onClick={onAnalyze}
            disabled={!previewUrl || !consultConsent || !sensitiveConsent || busy}
          >
            {busy ? "Pracuję…" : "Uruchom analizę"}
          </Button>
          <Button type="button" variant="outline" onClick={onReset} disabled={busy}>
            Wyczyść
          </Button>
        </div>

        {stage !== "idle" && (
          <div className="space-y-1" aria-live="polite">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{STAGE_LABEL[stage]}</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className={`h-full transition-all duration-500 ${
                  stage === "error" ? "bg-destructive" : "bg-primary"
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </div>
        )}
      </section>

      {result && (
        <section className="space-y-4 rounded-lg border bg-card p-5">
          <header className="flex items-baseline justify-between gap-3">
            <h2 className="text-xl font-semibold">Wynik analizy</h2>
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground">
                Pewność: {Math.round(result.analysis.confidence * 100)}%
              </span>
              <Button
                size="sm"
                variant="outline"
                onClick={onGenerateReport}
                disabled={pdfBusy || !result.sessionId}
                title={!result.sessionId ? "Brak zapisanej sesji" : undefined}
              >
                {pdfBusy ? "Generuję…" : report ? "Wygeneruj ponownie" : "Generuj PDF + link"}
              </Button>
            </div>
          </header>

          {report && (
            <div className="space-y-2 rounded-md border border-primary/30 bg-primary/5 p-3 text-sm">
              <p className="font-medium">Raport PDF gotowy</p>
              <p className="text-xs text-muted-foreground">
                Link wygasa: {new Date(report.signedUrlExpiresAt).toLocaleString("pl-PL")}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={report.signedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded border bg-background px-3 py-1 text-xs hover:bg-muted"
                >
                  Otwórz / pobierz
                </a>
                <Button size="sm" variant="ghost" onClick={onCopyShareLink}>
                  Kopiuj link
                </Button>
              </div>
              <p className="break-all rounded bg-muted/40 p-2 text-xs text-muted-foreground">
                {report.signedUrl}
              </p>
            </div>
          )}

          <div>
            <p className="text-sm text-muted-foreground">Typ skóry</p>
            <p className="text-lg font-medium">{result.analysis.skinType}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Podsumowanie</p>
            <p className="text-sm">{result.analysis.summary}</p>
          </div>

          {result.analysis.pixelMetrics && (
            <div className="space-y-2 rounded-md border bg-muted/20 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium">Ilościowe metryki pikselowe ROI</p>
                <span className="rounded-full border px-2 py-0.5 text-[11px] text-muted-foreground">
                  {result.analysis.pixelMetrics.colorCalibrated
                    ? "Skalibrowane Color Card"
                    : "Bez kalibracji barwnej"}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <div className="rounded border bg-background/60 p-2.5 text-xs">
                  <p className="text-muted-foreground">Indeks rumienia (CIELAB a* / R−G)</p>
                  <p className="mt-0.5 text-base font-semibold tabular-nums">
                    {result.analysis.pixelMetrics.erythemaIndex.toFixed(1)} / 100
                  </p>
                  <p className="text-[11px] text-muted-foreground tabular-nums">
                    a* = {result.analysis.pixelMetrics.labAStar.toFixed(2)} · (R−G)/(R+G) ={" "}
                    {result.analysis.pixelMetrics.rgNormalized.toFixed(3)}
                  </p>
                </div>
                <div className="rounded border bg-background/60 p-2.5 text-xs">
                  <p className="text-muted-foreground">Indeks tekstury i porów ROI</p>
                  <p className="mt-0.5 text-base font-semibold tabular-nums">
                    {result.analysis.pixelMetrics.textureIndex.toFixed(1)} / 100
                  </p>
                  <p className="text-[11px] text-muted-foreground tabular-nums">
                    Laplacian = {result.analysis.pixelMetrics.laplacianVariance.toFixed(1)}
                  </p>
                </div>
                <div className="rounded border bg-background/60 p-2.5 text-xs">
                  <p className="text-muted-foreground">Szczyt rumienia (strefa)</p>
                  <p className="mt-0.5 text-base font-semibold tabular-nums">
                    {(result.analysis.pixelMetrics.peakErythemaIndex ?? result.analysis.pixelMetrics.erythemaIndex).toFixed(1)} / 100
                  </p>
                  <p className="text-[11px] text-muted-foreground tabular-nums">
                    Strefa: {result.analysis.pixelMetrics.peakZone ?? "center"} · Y={result.analysis.pixelMetrics.luminanceMean.toFixed(0)}
                  </p>
                </div>
              </div>
              {result.analysis.pixelMetrics.zones && (
                <div className="grid grid-cols-2 gap-1.5 pt-1 text-[11px] sm:grid-cols-5">
                  {(
                    [
                      ["forehead", "Czoło"],
                      ["leftCheek", "L. policzek"],
                      ["center", "Środek"],
                      ["rightCheek", "P. policzek"],
                      ["chin", "Broda"],
                    ] as const
                  ).map(([zKey, zLabel]) => {
                    const z = result.analysis.pixelMetrics!.zones![zKey];
                    const isPeak = result.analysis.pixelMetrics!.peakZone === zKey;
                    return (
                      <div
                        key={zKey}
                        className={`rounded border px-2 py-1 ${isPeak ? "border-primary/60 bg-primary/10 font-medium" : "bg-background/40 text-muted-foreground"}`}
                      >
                        <div>{zLabel}</div>
                        <div className="tabular-nums">R:{z.erythemaIndex.toFixed(0)} · T:{z.textureIndex.toFixed(0)}</div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {result.analysis.observedCharacteristics.length > 0 && (
            <div>
              <p className="mb-1 text-sm text-muted-foreground">Obserwacje</p>
              <ul className="space-y-1 text-sm">
                {result.analysis.observedCharacteristics.map((c, i) => (
                  <li key={i} className="rounded border bg-muted/30 p-2">
                    <div className="font-medium">
                      {c.label}{" "}
                      <span className="text-xs text-muted-foreground">
                        ({c.severity}, {c.zone})
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground">{c.evidence}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.analysis.routineRecommendations.length > 0 && (
            <div>
              <p className="mb-1 text-sm text-muted-foreground">Rekomendacje pielęgnacyjne</p>
              <ol className="list-decimal space-y-2 pl-5 text-sm">
                {result.analysis.routineRecommendations.map((r, i) => (
                  <li key={i}>
                    <strong>{r.title}.</strong> {r.reason}{" "}
                    <em className="text-muted-foreground">{r.howToApply}</em>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {result.analysis.cautionNotes.length > 0 && (
            <div>
              <p className="mb-1 text-sm text-muted-foreground">Środki ostrożności</p>
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {result.analysis.cautionNotes.map((n, i) => <li key={i}>{n}</li>)}
              </ul>
            </div>
          )}

          {result.analysis.analysisLimitations.length > 0 && (
            <div>
              <p className="mb-1 text-sm text-muted-foreground">Ograniczenia analizy</p>
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {result.analysis.analysisLimitations.map((n, i) => <li key={i}>{n}</li>)}
              </ul>
            </div>
          )}

          {result.analysis.advancedTreatments.length > 0 && (
            <div>
              <p className="mb-1 text-sm text-muted-foreground">Sugerowane technologie hi-tech</p>
              <ul className="space-y-2 text-sm">
                {result.analysis.advancedTreatments.map((t) => (
                  <li key={t.key} className="rounded border bg-muted/30 p-2">
                    <div className="font-medium">{t.label}</div>
                    <div className="text-xs">{t.reason}</div>
                    <div className="text-xs text-muted-foreground">{t.caution}</div>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-muted-foreground">
                {result.analysis.advancedTreatmentsDisclaimer}
              </p>
            </div>
          )}

          {result.photoGuidelines.length > 0 && (
            <details className="text-xs text-muted-foreground">
              <summary className="cursor-pointer">Wskazówki fotograficzne</summary>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {result.photoGuidelines.map((g, i) => <li key={i}>{g}</li>)}
              </ul>
            </details>
          )}
        </section>
      )}
      <section className="space-y-3 rounded-lg border bg-card p-5">
        <header className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Historia sesji</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => sessionsQuery.refetch()}
            disabled={sessionsQuery.isFetching}
          >
            Odśwież
          </Button>
        </header>
        {sessionsQuery.isLoading ? (
          <p className="text-sm text-muted-foreground">Wczytywanie…</p>
        ) : (sessionsQuery.data?.length ?? 0) === 0 ? (
          <p className="text-sm text-muted-foreground">Brak wcześniejszych analiz.</p>
        ) : (
          <ul className="divide-y rounded border">
            {sessionsQuery.data?.map((s: SkinAnalysisSessionSummary) => {
              const isActive = s.id === selectedSessionId;
              const rowState = rowPdfState[s.id] ?? { status: "idle" as const };
              const canGeneratePdf = s.status === "completed";
              return (
                <li key={s.id} className={isActive ? "bg-muted" : ""}>
                  <div className="flex items-start justify-between gap-3 p-3 text-sm">
                    <button
                      type="button"
                      onClick={() => setSelectedSessionId(s.id)}
                      className="flex-1 space-y-0.5 text-left hover:opacity-80"
                    >
                      <div className="font-medium">
                        {s.skinType ?? "—"}{" "}
                        {s.confidence != null && (
                          <span className="text-xs text-muted-foreground">
                            ({Math.round(s.confidence * 100)}%)
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(s.createdAt).toLocaleString("pl-PL")} · {s.source}
                      </div>
                      {s.errorMessage && (
                        <div className="text-xs text-destructive">{s.errorMessage}</div>
                      )}
                      {rowState.status === "error" && rowState.error && (
                        <div className="text-xs text-destructive">PDF: {rowState.error}</div>
                      )}
                    </button>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span
                        className={`rounded px-2 py-0.5 text-xs ${
                          s.status === "completed"
                            ? "bg-primary/10 text-primary"
                            : "bg-destructive/10 text-destructive"
                        }`}
                      >
                        {s.status}
                      </span>
                      {canGeneratePdf && (
                        <div className="flex flex-col items-end gap-1">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              onGenerateRowReport(s.id, {
                                refresh: rowState.status === "error",
                              })
                            }
                            disabled={rowState.status === "loading"}
                          >
                            {rowState.status === "loading"
                              ? "Generuję…"
                              : rowState.status === "error"
                                ? "Spróbuj ponownie"
                                : "PDF"}
                          </Button>
                          {rowState.status === "loading" && (
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              onClick={() => onCancelRowReport(s.id)}
                            >
                              Anuluj
                            </Button>
                          )}
                          {rowState.status === "done" && (
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              onClick={() => onGenerateRowReport(s.id, { refresh: true })}
                            >
                              Wygeneruj jeszcze raz
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}
