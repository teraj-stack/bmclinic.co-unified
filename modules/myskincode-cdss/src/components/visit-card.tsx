import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { toast } from "sonner";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from "recharts";
import { inferMSC, severityScore, type Reaction } from "@/lib/msc-grade";
// exportVisitCardPdf jest importowany dynamicznie w handlerze, żeby jspdf/qrcode
// nie trafiały do głównego chunka strony wizyt.

interface VisitCardProps {
  visitId: string;
  clientName: string;
  createdAt: string;
  protocolName?: string | null;
  parametersNotes?: string;
  reactionImmediate: Reaction | null;
  reaction10min: Reaction | null;
  reaction20min: Reaction | null;
  shareToken?: string | null;
}

const GRADE_COLORS: Record<string, string> = {
  G0: "hsl(var(--muted-foreground))",
  G1: "oklch(0.78 0.12 95)", // amber
  G2: "oklch(0.7 0.18 50)", // orange
  G3: "oklch(0.62 0.22 25)", // red
};

export function VisitCard({
  visitId,
  clientName,
  createdAt,
  protocolName,
  parametersNotes,
  reactionImmediate,
  reaction10min,
  reaction20min,
  shareToken,
}: VisitCardProps) {
  const [qrUrl, setQrUrl] = useState<string | null>(null);

  const msc = inferMSC([reactionImmediate, reaction10min, reaction20min]);
  const prevMsc = inferMSC([reactionImmediate]); // "poprzednia reakcja" = śródzabiegowa

  const chartData = [
    {
      slot: "0 min",
      Rumień: reactionImmediate?.redness ?? 0,
      Zblednięcie: reactionImmediate?.blanching ?? 0,
      Obrzęk: reactionImmediate?.edema ? 1 : 0,
      total: severityScore(reactionImmediate),
    },
    {
      slot: "10 min",
      Rumień: reaction10min?.redness ?? 0,
      Zblednięcie: reaction10min?.blanching ?? 0,
      Obrzęk: reaction10min?.edema ? 1 : 0,
      total: severityScore(reaction10min),
    },
    {
      slot: "20 min",
      Rumień: reaction20min?.redness ?? 0,
      Zblednięcie: reaction20min?.blanching ?? 0,
      Obrzęk: reaction20min?.edema ? 1 : 0,
      total: severityScore(reaction20min),
    },
  ];

  // QR payload — kompaktowy JSON z datą, danymi zabiegu i reakcjami
  const qrPayload = {
    v: 1,
    id: visitId,
    date: createdAt,
    client: clientName,
    protocol: protocolName ?? null,
    notes: parametersNotes ?? null,
    msc: msc.code,
    prev_msc: prevMsc.code,
    reactions: {
      "0min": reactionImmediate,
      "10min": reaction10min,
      "20min": reaction20min,
    },
    ...(shareToken ? { share: shareToken } : {}),
  };

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(JSON.stringify(qrPayload), {
      errorCorrectionLevel: "M",
      margin: 1,
      width: 256,
      color: { dark: "#0a0a0a", light: "#ffffff" },
    })
      .then((url) => {
        if (!cancelled) setQrUrl(url);
      })
      .catch((e) => console.error("QR generation failed", e));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(qrPayload)]);

  const [exporting, setExporting] = useState(false);
  const handleExportPdf = async () => {
    try {
      setExporting(true);
      const { exportVisitCardPdf } = await import("@/lib/visit-card-pdf");
      await exportVisitCardPdf({
        visitId,
        clientName,
        createdAt,
        protocolName,
        parametersNotes,
        reactionImmediate,
        reaction10min,
        reaction20min,
        shareToken,
      });
      toast.success("Pobrano kartę wizyty PDF");
    } catch (e) {
      console.error("PDF export failed", e);
      toast.error("Nie udało się wygenerować PDF");
    } finally {
      setExporting(false);
    }
  };

  const gradeColor = GRADE_COLORS[msc.grade] ?? GRADE_COLORS.G1;

  return (
    <section className="mt-8 print:mt-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg">Karta wizyty</h2>
        <button
          onClick={handleExportPdf}
          disabled={exporting}
          className="rounded-md border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 disabled:opacity-50"
        >
          {exporting ? "Generowanie…" : "Pobierz PDF"}
        </button>
      </div>
      <div className="mt-3 rounded-lg border-2 border-primary/30 bg-card p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-primary">
              MySkinCode · Karta zabiegu
            </div>
            <h3 className="mt-1 font-display text-xl gold-gradient">{clientName}</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {protocolName ?? "bez protokołu"} ·{" "}
              {new Date(createdAt).toLocaleString("pl-PL")}
            </p>
          </div>
          <div
            className="rounded-md border px-3 py-2 text-right"
            style={{ borderColor: gradeColor }}
          >
            <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
              Kod MSC
            </div>
            <div className="font-mono text-base font-bold" style={{ color: gradeColor }}>
              {msc.code}
            </div>
            <div className="text-[10px] text-muted-foreground">{msc.label}</div>
          </div>
        </div>

        {/* Wykres reakcji skóry w czasie */}
        <div className="mt-5">
          <div className="text-xs uppercase tracking-wide text-muted-foreground">
            Zaawansowanie zmian skórnych (0 / 10 / 20 min)
          </div>
          <div className="mt-2 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="slot"
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                />
                <YAxis
                  domain={[0, 6]}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <ReferenceLine y={3} stroke={GRADE_COLORS.G2} strokeDasharray="2 4" />
                <ReferenceLine y={4} stroke={GRADE_COLORS.G3} strokeDasharray="2 4" />
                <Bar dataKey="Rumień" fill="oklch(0.62 0.22 25)" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Zblednięcie" fill="oklch(0.78 0.05 250)" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Obrzęk" fill="oklch(0.7 0.18 50)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-1 text-[10px] text-muted-foreground">
            Linie odniesienia: G2 (3), G3 (4) wg MSC-MATRIX V2.
          </p>
        </div>

        {/* Reakcja bezpośrednio po zabiegu + QR */}
        <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto]">
          <div className="rounded-md border border-border bg-background p-3">
            <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
              Reakcja bezpośrednio po zabiegu (0 min)
            </div>
            {reactionImmediate ? (
              <>
                <div className="mt-2 grid grid-cols-3 gap-2 text-center text-xs">
                  <Metric label="Rumień" value={`${reactionImmediate.redness}/5`} />
                  <Metric label="Zblednięcie" value={`${reactionImmediate.blanching}/5`} />
                  <Metric
                    label="Obrzęk"
                    value={reactionImmediate.edema ? "Tak" : "Nie"}
                    highlight={reactionImmediate.edema}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
                    Stopień wstępny
                  </span>
                  <span
                    className="font-mono text-xs font-bold"
                    style={{ color: GRADE_COLORS[prevMsc.grade] }}
                  >
                    {prevMsc.code}
                  </span>
                </div>
                {reactionImmediate.notes && (
                  <p className="mt-2 whitespace-pre-wrap text-xs text-foreground">
                    {reactionImmediate.notes}
                  </p>
                )}
              </>
            ) : (
              <p className="mt-2 text-xs text-muted-foreground">Brak zapisu.</p>
            )}
          </div>

          <div className="flex flex-col items-center justify-center rounded-md border border-border bg-background p-3">
            {qrUrl ? (
              <img
                src={qrUrl}
                alt={`Kod QR karty wizyty ${msc.code}`}
                className="h-32 w-32" loading="lazy" decoding="async"
              />
            ) : (
              <div className="h-32 w-32 animate-pulse rounded bg-muted" />
            )}
            <div className="mt-1 text-center text-[10px] uppercase tracking-wide text-muted-foreground">
              Skan: data · zabieg · reakcje
            </div>
          </div>
        </div>

        <p className="mt-4 text-[10px] text-muted-foreground">
          {msc.description}
        </p>
      </div>
    </section>
  );
}

function Metric({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="rounded-sm bg-muted/40 px-2 py-1.5">
      <div className="text-[9px] uppercase tracking-wide text-muted-foreground">{label}</div>
      <div className={`mt-0.5 text-sm font-semibold ${highlight ? "text-primary" : "text-foreground"}`}>
        {value}
      </div>
    </div>
  );
}
