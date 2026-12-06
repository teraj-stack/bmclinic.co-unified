import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { savePdfErrorReport } from "@/lib/pdf-error-reports.functions";
import { DEVICES } from "@/lib/msc-devices";
import type { VascularPlan } from "@/lib/vascular-plan.functions";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Download, Eye } from "lucide-react";
import {
  exportVascularPlanPdf,
  getTemplateInclusion,
  getVascularPlanPdfBlobUrl,
  PDF_TEMPLATE_DESCRIPTIONS,
  PDF_TEMPLATE_LABELS,
  TEMPLATE_SECTIONS,
  type VascularPdfTemplate,
} from "@/lib/vascular-plan-pdf";

function deviceName(id: string) {
  return DEVICES.find((d) => d.id === id)?.name ?? id;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-border bg-card p-4 sm:p-5">
      <h2 className="font-display text-lg gold-gradient">{title}</h2>
      <div className="mt-3 space-y-2 text-sm leading-relaxed">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  if (!items?.length) return <p className="text-xs text-muted-foreground">—</p>;
  return (
    <ul className="list-disc space-y-1 pl-5">
      {items.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ul>
  );
}

type PreviewSlot = { url: string | null; pages: number; filename: string };

function PreviewPane({
  label,
  slot,
  selector,
  showSelector,
  loading,
}: {
  label: string;
  slot: PreviewSlot;
  selector: React.ReactNode;
  showSelector: boolean;
  loading: boolean;
}) {
  return (
    <div className="flex flex-col gap-2 rounded-md border border-border bg-background/40 p-2">
      <div className="flex flex-wrap items-end gap-2">
        {showSelector ? (
          selector
        ) : (
          <div className="text-xs font-medium text-muted-foreground">{label}</div>
        )}
        <div className="ml-auto text-xs text-muted-foreground">
          {slot.pages} {slot.pages === 1 ? "strona" : "stron"}
        </div>
      </div>
      {slot.url && !loading ? (
        <iframe
          src={slot.url}
          title={label}
          className="h-[65vh] w-full rounded border border-border bg-background"
        />
      ) : (
        <div className="flex h-[65vh] flex-col items-center justify-center gap-3 rounded border border-dashed border-border bg-background/60 text-xs text-muted-foreground">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" aria-hidden />
          <span>{loading ? "Generuję podgląd PDF…" : "—"}</span>
        </div>
      )}
    </div>
  );
}

function DiffPanel({
  templateA,
  templateB,
  pagesA,
  pagesB,
}: {
  templateA: VascularPdfTemplate;
  templateB: VascularPdfTemplate;
  pagesA: number;
  pagesB: number;
}) {
  const incA = getTemplateInclusion(templateA);
  const incB = getTemplateInclusion(templateB);

  const rows = TEMPLATE_SECTIONS.map((s) => {
    const inA = incA[s.key];
    const inB = incB[s.key];
    let status: "same" | "onlyA" | "onlyB" | "missing" = "same";
    if (inA && inB) status = "same";
    else if (inA && !inB) status = "onlyA";
    else if (!inA && inB) status = "onlyB";
    else status = "missing";
    return { ...s, inA, inB, status };
  });

  const onlyA = rows.filter((r) => r.status === "onlyA").length;
  const onlyB = rows.filter((r) => r.status === "onlyB").length;
  const same = rows.filter((r) => r.status === "same").length;
  const pageDelta = pagesB - pagesA;

  return (
    <div className="rounded-md border border-border bg-card/40 p-3 text-xs">
      <div className="mb-2 flex flex-wrap items-center gap-3">
        <span className="font-medium text-foreground">Różnice szablonów</span>
        <span className="rounded bg-muted px-2 py-0.5 text-muted-foreground">
          A: {PDF_TEMPLATE_LABELS[templateA]} · {pagesA} {pagesA === 1 ? "str." : "str."}
        </span>
        <span className="rounded bg-muted px-2 py-0.5 text-muted-foreground">
          B: {PDF_TEMPLATE_LABELS[templateB]} · {pagesB} {pagesB === 1 ? "str." : "str."}
        </span>
        <span className="text-muted-foreground">
          Δ stron: <span className="font-medium text-foreground">{pageDelta >= 0 ? `+${pageDelta}` : pageDelta}</span>
          {" · "}wspólne: {same} · tylko A: {onlyA} · tylko B: {onlyB}
        </span>
      </div>

      <div className="overflow-hidden rounded border border-border">
        <table className="w-full border-collapse text-left">
          <thead className="bg-muted/40 text-muted-foreground">
            <tr>
              <th className="px-2 py-1.5 font-medium">Sekcja</th>
              <th className="w-20 px-2 py-1.5 text-center font-medium">A</th>
              <th className="w-20 px-2 py-1.5 text-center font-medium">B</th>
              <th className="w-32 px-2 py-1.5 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const rowClass =
                r.status === "onlyA"
                  ? "bg-amber-500/10"
                  : r.status === "onlyB"
                    ? "bg-emerald-500/10"
                    : r.status === "missing"
                      ? "bg-muted/30 text-muted-foreground"
                      : "";
              const cell = (on: boolean) => (
                <span className={on ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"}>
                  {on ? "✓" : "—"}
                </span>
              );
              const statusLabel =
                r.status === "onlyA"
                  ? "Tylko A (usunięte w B)"
                  : r.status === "onlyB"
                    ? "Tylko B (dodane w B)"
                    : r.status === "missing"
                      ? "Brak w obu"
                      : "Bez zmian";
              return (
                <tr key={r.key} className={`border-t border-border ${rowClass}`}>
                  <td className="px-2 py-1.5">{r.label}</td>
                  <td className="px-2 py-1.5 text-center">{cell(r.inA)}</td>
                  <td className="px-2 py-1.5 text-center">{cell(r.inB)}</td>
                  <td className="px-2 py-1.5">{statusLabel}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function VascularPlanView({ code, plan }: { code: string; plan: VascularPlan }) {
  const [template, setTemplate] = useState<VascularPdfTemplate>("full");
  const [templateB, setTemplateB] = useState<VascularPdfTemplate>("short");
  const [compare, setCompare] = useState(false);
  const [showDiff, setShowDiff] = useState(false);
  const templates: VascularPdfTemplate[] = ["short", "standard", "full"];

  const [previewOpen, setPreviewOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  type PreviewErrorInfo = {
    message: string;
    name: string;
    stack: string;
    stage: string;
    timestamp: string;
  };
  const [previewError, setPreviewError] = useState<PreviewErrorInfo | null>(null);
  const [copiedDiag, setCopiedDiag] = useState(false);
  const [savedReport, setSavedReport] = useState<{ id: string; createdAt: string } | null>(null);
  const [savingReport, setSavingReport] = useState(false);
  const [saveReportError, setSaveReportError] = useState<string | null>(null);
  const saveReportFn = useServerFn(savePdfErrorReport);

  function buildDiagPayload(err: PreviewErrorInfo) {
    return {
      source: "vascular-plan-pdf",
      code,
      stage: err.stage,
      errorName: err.name,
      errorMessage: err.message,
      errorStack: err.stack,
      userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "",
      context: {
        templateA: template,
        templateB,
        compare,
        showDiff,
        timestamp: err.timestamp,
        url: typeof window !== "undefined" ? window.location.href : "",
      },
    };
  }

  function downloadDiagFile(err: PreviewErrorInfo) {
    const payload = { ...buildDiagPayload(err), savedReportId: savedReport?.id ?? null };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pdf-error-${code}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function sendDiagToBackend(err: PreviewErrorInfo) {
    setSavingReport(true);
    setSaveReportError(null);
    try {
      const payload = buildDiagPayload(err);
      const res = await saveReportFn({ data: payload });
      setSavedReport(res);
    } catch (e) {
      setSaveReportError(e instanceof Error ? e.message : String(e));
    } finally {
      setSavingReport(false);
    }
  }


  type Slot = { url: string | null; pages: number; filename: string };
  const empty: Slot = { url: null, pages: 0, filename: "" };
  const [slotA, setSlotA] = useState<Slot>(empty);
  const [slotB, setSlotB] = useState<Slot>(empty);
  const urlsRef = useRef<string[]>([]);

  function revokeAll() {
    for (const u of urlsRef.current) URL.revokeObjectURL(u);
    urlsRef.current = [];
  }

  async function buildSlot(t: VascularPdfTemplate): Promise<Slot> {
    const { url, pages, filename } = await getVascularPlanPdfBlobUrl(code, plan, t);
    urlsRef.current.push(url);
    return { url, pages, filename };
  }

  async function regenerate() {
    setPreviewError(null);
    setSavedReport(null);
    setSaveReportError(null);
    setRefreshing(true);
    let stage = "init";
    try {
      revokeAll();
      stage = `buildSlot(A:${template})`;
      const a = await buildSlot(template);
      setSlotA(a);
      if (compare) {
        stage = `buildSlot(B:${templateB})`;
        setSlotB(await buildSlot(templateB));
      } else {
        setSlotB(empty);
      }
    } catch (e) {
      const err = e instanceof Error ? e : new Error(String(e));
      setPreviewError({
        message: err.message || "Nie udało się wygenerować podglądu PDF.",
        name: err.name || "Error",
        stack: err.stack ?? "(brak stack trace)",
        stage,
        timestamp: new Date().toISOString(),
      });
      setSlotA(empty);
      setSlotB(empty);
      // eslint-disable-next-line no-console
      console.error("[VascularPlanView] PDF preview failed", { stage, error: err });
    } finally {
      setRefreshing(false);
    }
  }

  function openPreview() {
    setPreviewOpen(true);
    void regenerate();
  }

  // Debounced auto-refresh on template / plan / compare changes.
  const planKey = JSON.stringify(plan);
  useEffect(() => {
    if (!previewOpen) return;
    const t = setTimeout(() => {
      void regenerate();
    }, 200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [template, templateB, compare, planKey, code, previewOpen]);

  useEffect(() => () => revokeAll(), []);

  function TemplateSelect({
    value,
    onChange,
    label,
  }: {
    value: VascularPdfTemplate;
    onChange: (v: VascularPdfTemplate) => void;
    label: string;
  }) {
    return (
      <div className="flex-1 min-w-[180px]">
        <label className="mb-1 block text-xs text-muted-foreground">{label}</label>
        <Select value={value} onValueChange={(v) => onChange(v as VascularPdfTemplate)}>
          <SelectTrigger className="h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {templates.map((t) => (
              <SelectItem key={t} value={t}>
                <span className="font-medium">{PDF_TEMPLATE_LABELS[t]}</span>
                <span className="ml-2 text-xs text-muted-foreground">
                  — {PDF_TEMPLATE_DESCRIPTIONS[t]}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-end gap-2 rounded-lg border border-border bg-card/40 p-3">
        <TemplateSelect value={template} onChange={setTemplate} label="Szablon PDF" />
        <Button type="button" variant="outline" size="sm" onClick={openPreview}>
          <Eye className="mr-2 h-4 w-4" />
          Podgląd PDF
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => exportVascularPlanPdf(code, plan, template)}
        >
          <Download className="mr-2 h-4 w-4" />
          Eksport PDF
        </Button>
      </div>

      <Dialog
        open={previewOpen}
        onOpenChange={(o) => {
          setPreviewOpen(o);
          if (!o) {
            revokeAll();
            setSlotA(empty);
            setSlotB(empty);
          }
        }}
      >
        <DialogContent className="max-w-[95vw] sm:max-w-[95vw]">
          <DialogHeader>
            <DialogTitle className="flex flex-wrap items-center gap-3">
              <span>Podgląd PDF</span>
              {refreshing && (
                <span className="text-xs font-normal text-primary">• odświeżanie…</span>
              )}
              <label className="ml-auto flex items-center gap-2 text-xs font-normal text-muted-foreground">
                <Switch checked={compare} onCheckedChange={setCompare} />
                Tryb porównania
              </label>
              {compare && (
                <label className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
                  <Switch checked={showDiff} onCheckedChange={setShowDiff} />
                  Pokaż różnice
                </label>
              )}
            </DialogTitle>
          </DialogHeader>

          {previewError && (
            <div className="space-y-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex-1">
                  Nie udało się wygenerować podglądu PDF: <span className="font-medium">{previewError.message}</span>
                </span>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={async () => {
                    const diag = [
                      `[VascularPlanView PDF preview error]`,
                      `time: ${previewError.timestamp}`,
                      `stage: ${previewError.stage}`,
                      `template A: ${template}`,
                      `template B: ${templateB} (compare=${compare})`,
                      `code: ${code}`,
                      `userAgent: ${typeof navigator !== "undefined" ? navigator.userAgent : "n/a"}`,
                      `error: ${previewError.name}: ${previewError.message}`,
                      ``,
                      `stack:`,
                      previewError.stack,
                    ].join("\n");
                    try {
                      await navigator.clipboard.writeText(diag);
                      setCopiedDiag(true);
                      setTimeout(() => setCopiedDiag(false), 1500);
                    } catch {
                      // ignore — clipboard may be blocked
                    }
                  }}
                >
                  {copiedDiag ? "Skopiowano ✓" : "Kopiuj diagnostykę"}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => void regenerate()}
                  disabled={refreshing}
                >
                  {refreshing ? "Ponawiam…" : "Spróbuj ponownie"}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => downloadDiagFile(previewError)}
                >
                  Pobierz JSON
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => void sendDiagToBackend(previewError)}
                  disabled={savingReport || !!savedReport}
                >
                  {savingReport
                    ? "Wysyłam…"
                    : savedReport
                      ? "Wysłano ✓"
                      : "Wyślij do backendu"}
                </Button>
              </div>
              {savedReport && (
                <div className="text-xs text-muted-foreground">
                  Zgłoszenie zapisane: <code className="font-mono">{savedReport.id}</code> · {new Date(savedReport.createdAt).toLocaleString("pl-PL")}
                </div>
              )}
              {saveReportError && (
                <div className="text-xs text-destructive">
                  Nie udało się zapisać w backendzie: {saveReportError}
                </div>
              )}
              <details className="text-xs">
                <summary className="cursor-pointer text-destructive/80 hover:text-destructive">
                  Szczegóły techniczne ({previewError.name} · etap: {previewError.stage})
                </summary>
                <pre className="mt-2 max-h-48 overflow-auto whitespace-pre-wrap rounded border border-destructive/30 bg-background/60 p-2 font-mono text-[11px] leading-snug text-foreground/80">
{previewError.stack}
                </pre>
              </details>
            </div>
          )}

          {compare && showDiff && (
            <DiffPanel
              templateA={template}
              templateB={templateB}
              pagesA={slotA.pages}
              pagesB={slotB.pages}
            />
          )}

          <div className={`grid gap-3 ${compare ? "md:grid-cols-2" : "grid-cols-1"}`}>
            <PreviewPane
              label={`A — ${PDF_TEMPLATE_LABELS[template]}`}
              slot={slotA}
              loading={refreshing}
              selector={
                <TemplateSelect value={template} onChange={setTemplate} label="Szablon A" />
              }
              showSelector={compare}
            />
            {compare && (
              <PreviewPane
                label={`B — ${PDF_TEMPLATE_LABELS[templateB]}`}
                slot={slotB}
                loading={refreshing}
                selector={
                  <TemplateSelect value={templateB} onChange={setTemplateB} label="Szablon B" />
                }
                showSelector
              />
            )}
          </div>


          <DialogFooter className="flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setPreviewOpen(false);
                revokeAll();
                setSlotA(empty);
                setSlotB(empty);
              }}
            >
              Zamknij
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => exportVascularPlanPdf(code, plan, template)}
            >
              <Download className="mr-2 h-4 w-4" />
              Pobierz A ({slotA.filename || "PDF"})
            </Button>
            {compare && (
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => exportVascularPlanPdf(code, plan, templateB)}
              >
                <Download className="mr-2 h-4 w-4" />
                Pobierz B ({slotB.filename || "PDF"})
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>




      <Section title={`Diagnoza ${code}`}>
        <p>{plan.diagnosis}</p>
        <p className="text-muted-foreground">{plan.pathophysiology}</p>
      </Section>

      {plan.malasseziaProtocol ? (
        <Section title="Eradykacja Malassezia (warunek wstępny)">
          <p>{plan.malasseziaProtocol}</p>
        </Section>
      ) : null}

      <Section title="Protokół zabiegowy">
        {plan.protocol.length === 0 ? (
          <p className="text-xs text-muted-foreground">Brak faz — sprawdź wybrane urządzenia.</p>
        ) : (
          <ol className="space-y-4">
            {plan.protocol.map((stage, i) => (
              <li key={i} className="rounded-md border border-border/60 bg-background p-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-medium text-foreground">{stage.name}</h3>
                  <span className="text-xs text-muted-foreground">{stage.timing}</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Cel: {stage.goal}</p>
                {stage.devices.length > 0 && (
                  <ul className="mt-3 space-y-2">
                    {stage.devices.map((d, j) => (
                      <li key={j} className="rounded border border-border/40 bg-card/60 p-2 text-xs">
                        <div className="font-medium text-foreground">{deviceName(d.deviceId)}</div>
                        <div className="mt-1"><span className="text-muted-foreground">Parametry:</span> {d.parameters}</div>
                        <div className="mt-0.5"><span className="text-muted-foreground">Uzasadnienie:</span> {d.rationale}</div>
                        <div className="mt-0.5"><span className="text-muted-foreground">Sekwencja:</span> {d.sequence}</div>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        )}
      </Section>

      <div className="grid gap-4 md:grid-cols-2">
        <Section title="Post-Care 0–72h"><Bullets items={plan.postCare.phase72h} /></Section>
        <Section title="Post-Care tydz. 1–4"><Bullets items={plan.postCare.week1to4} /></Section>
        <Section title="Post-Care tydz. 5–12"><Bullets items={plan.postCare.week5to12} /></Section>
        <Section title="Profilaktyka długoterminowa"><Bullets items={plan.postCare.longTerm} /></Section>
      </div>

      {plan.substitutions.length > 0 && (
        <Section title="Machine Matrix — zamienniki"><Bullets items={plan.substitutions} /></Section>
      )}
      {plan.contraindications.length > 0 && (
        <Section title="Przeciwwskazania"><Bullets items={plan.contraindications} /></Section>
      )}
      {plan.redFlags.length > 0 && (
        <Section title="Czerwone flagi pozabiegowe"><Bullets items={plan.redFlags} /></Section>
      )}
    </div>
  );
}
