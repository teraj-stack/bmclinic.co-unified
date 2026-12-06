import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import hollywoodPeel from "@/assets/effects/hollywood-peel.png.asset.json";
import hifu from "@/assets/effects/hifu.png.asset.json";
import ipl from "@/assets/effects/ipl.png.asset.json";
import pico from "@/assets/effects/pico.png.asset.json";
import plasma13 from "@/assets/effects/plasma-13.png.asset.json";
import plasma8 from "@/assets/effects/plasma-8.png.asset.json";
import plazmaEfekty from "@/assets/effects/plazma-efekty.png.asset.json";
import tulowyEfekty from "@/assets/effects/tulowy-efekty.png.asset.json";

const EFFECT_GALLERY = [
  { src: hollywoodPeel.url, title: "Efekty — Hollywood peel" },
  { src: hifu.url, title: "Efekty — HIFU" },
  { src: ipl.url, title: "Efekty — IPL" },
  { src: pico.url, title: "Pico — efekty" },
  { src: plasma13.url, title: "Plasma 13" },
  { src: plasma8.url, title: "Plasma 8" },
  { src: plazmaEfekty.url, title: "Plazma — efekty" },
  { src: tulowyEfekty.url, title: "Tułowy — efekty" },
];

export const Route = createFileRoute("/_authenticated/compare")({
  head: () => ({
    meta: [
      { title: "Porównywanie efektów — Bujok Medical" },
      {
        name: "description",
        content:
          "Porównaj dwie wizyty lub zestawy ustawień obok siebie i oceń różnice w parametrach oraz reakcjach skóry.",
      },
    ],
  }),
  component: ComparePage,
});

interface VisitRow {
  id: string;
  client_name: string;
  created_at: string;
  client_notes: string | null;
  parameters: Record<string, unknown> | null;
  reaction_immediate: Record<string, unknown> | null;
  reaction_10min: Record<string, unknown> | null;
  reaction_20min: Record<string, unknown> | null;
  protocols?: { name: string } | null;
}

interface VisitListItem {
  id: string;
  client_name: string;
  created_at: string;
  protocols?: { name: string } | null;
}

function fmtDate(d: string) {
  return new Date(d).toLocaleString("pl-PL");
}

function flatten(obj: unknown, prefix = ""): Record<string, string> {
  const out: Record<string, string> = {};
  if (obj === null || obj === undefined) return out;
  if (typeof obj !== "object") {
    out[prefix || "value"] = String(obj);
    return out;
  }
  for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v === null || v === undefined || v === "") continue;
    if (typeof v === "object" && !Array.isArray(v)) {
      Object.assign(out, flatten(v, key));
    } else if (Array.isArray(v)) {
      if (v.length > 0) out[key] = v.map((x) => (typeof x === "object" ? JSON.stringify(x) : String(x))).join(", ");
    } else {
      out[key] = String(v);
    }
  }
  return out;
}

interface DiffRow {
  key: string;
  a: string | null;
  b: string | null;
  same: boolean;
}

function diffMaps(a: Record<string, string>, b: Record<string, string>): DiffRow[] {
  const keys = Array.from(new Set([...Object.keys(a), ...Object.keys(b)])).sort();
  return keys.map((key) => {
    const av = a[key] ?? null;
    const bv = b[key] ?? null;
    return { key, a: av, b: bv, same: av === bv };
  });
}

function VisitPicker({
  label,
  visits,
  value,
  onChange,
  otherId,
}: {
  label: string;
  visits: VisitListItem[];
  value: string;
  onChange: (id: string) => void;
  otherId: string;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-wide text-muted-foreground">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
      >
        <option value="">— wybierz wizytę —</option>
        {visits.map((v) => (
          <option key={v.id} value={v.id} disabled={v.id === otherId}>
            {v.client_name} · {v.protocols?.name ?? "bez protokołu"} · {fmtDate(v.created_at)}
          </option>
        ))}
      </select>
    </label>
  );
}

function SidePanel({ visit, title }: { visit: VisitRow | null; title: string }) {
  if (!visit) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-card/40 p-6 text-center text-xs text-muted-foreground">
        {title}: wybierz wizytę z listy powyżej.
      </div>
    );
  }
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-base text-foreground">{visit.client_name}</h3>
        <span className="text-xs text-muted-foreground">{fmtDate(visit.created_at)}</span>
      </div>
      <div className="mt-1 text-xs text-muted-foreground">
        {visit.protocols?.name ?? "bez protokołu"}
      </div>
      {visit.client_notes && (
        <p className="mt-2 whitespace-pre-wrap text-xs text-foreground/80">{visit.client_notes}</p>
      )}
      <Link
        to="/visits/$id"
        params={{ id: visit.id }}
        className="mt-3 inline-block text-xs text-primary underline-offset-4 hover:underline"
      >
        Otwórz wizytę →
      </Link>
    </div>
  );
}

function DiffTable({ title, rows }: { title: string; rows: DiffRow[] }) {
  if (rows.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card/40 px-4 py-3 text-xs text-muted-foreground">
        {title}: brak danych do porównania.
      </div>
    );
  }
  const diffCount = rows.filter((r) => !r.same).length;
  return (
    <section className="rounded-lg border border-border bg-card">
      <header className="flex items-center justify-between border-b border-border px-4 py-2 text-xs">
        <span className="font-medium text-foreground">{title}</span>
        <span className="text-muted-foreground">
          różnic: <span className={diffCount > 0 ? "text-primary" : "text-muted-foreground"}>{diffCount}</span> / {rows.length}
        </span>
      </header>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead className="text-muted-foreground">
            <tr className="border-b border-border">
              <th className="px-3 py-2 text-left font-medium">Parametr</th>
              <th className="px-3 py-2 text-left font-medium">A</th>
              <th className="px-3 py-2 text-left font-medium">B</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr
                key={r.key}
                className={`border-b border-border/50 last:border-0 ${
                  r.same ? "" : "bg-primary/5"
                }`}
              >
                <td className="px-3 py-2 align-top text-muted-foreground">{r.key}</td>
                <td className={`px-3 py-2 align-top ${r.same ? "text-foreground/70" : "text-foreground font-medium"}`}>
                  {r.a ?? <span className="text-muted-foreground italic">—</span>}
                </td>
                <td className={`px-3 py-2 align-top ${r.same ? "text-foreground/70" : "text-foreground font-medium"}`}>
                  {r.b ?? <span className="text-muted-foreground italic">—</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

type Mode = "visits" | "settings";

function parseSettings(input: string): { map: Record<string, string>; error: string | null } {
  const trimmed = input.trim();
  if (!trimmed) return { map: {}, error: null };
  // Try JSON first
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    try {
      const obj = JSON.parse(trimmed);
      return { map: flatten(obj), error: null };
    } catch (e) {
      return { map: {}, error: e instanceof Error ? `Nieprawidłowy JSON: ${e.message}` : "Nieprawidłowy JSON" };
    }
  }
  // Otherwise parse `key: value` / `key = value` per line
  const map: Record<string, string> = {};
  const lines = trimmed.split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#") || line.startsWith("//")) continue;
    const m = line.match(/^([^:=]+)[:=]\s*(.*)$/);
    if (!m) {
      return { map: {}, error: `Nieprawidłowa linia: "${line}". Użyj formatu klucz: wartość lub JSON.` };
    }
    const key = m[1].trim();
    const value = m[2].trim();
    if (key) map[key] = value;
  }
  return { map, error: null };
}

const SETTINGS_PLACEHOLDER = `Energia: 1.2 J/cm²
Częstotliwość: 5 Hz
Średnica: 7 mm
Przejścia: 2

lub JSON:
{ "energia": "1.2 J/cm²", "hz": 5 }`;

function ComparePage() {
  const [mode, setMode] = useState<Mode>("visits");
  const [visits, setVisits] = useState<VisitListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [aId, setAId] = useState("");
  const [bId, setBId] = useState("");
  const [visitA, setVisitA] = useState<VisitRow | null>(null);
  const [visitB, setVisitB] = useState<VisitRow | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [settingsAName, setSettingsAName] = useState("Zestaw A");
  const [settingsBName, setSettingsBName] = useState("Zestaw B");
  const [settingsAText, setSettingsAText] = useState("");
  const [settingsBText, setSettingsBText] = useState("");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [naturalRatio, setNaturalRatio] = useState(1);

  const ZOOM_MIN = 1;
  const ZOOM_MAX = Math.max(5, Math.ceil(naturalRatio));
  const ZOOM_STEP = 0.25;
  const clampZoom = (z: number) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(z * 100) / 100));
  const zoomIn = () => setZoom((z) => clampZoom(z + ZOOM_STEP));
  const zoomOut = () => setZoom((z) => clampZoom(z - ZOOM_STEP));
  const zoomReset = () => setZoom(1);
  const isActualSize = Math.abs(zoom - naturalRatio) < 0.01 && naturalRatio > 1.01;
  const toggleActualSize = () => {
    if (naturalRatio <= 1.01) { setZoom(1); return; }
    setZoom((z) => (Math.abs(z - naturalRatio) < 0.01 ? 1 : clampZoom(naturalRatio)));
  };

  const recomputeNaturalRatio = () => {
    const img = imgRef.current;
    if (!img || !img.naturalWidth) return;
    // Measure the rendered (fit) size at current zoom, then back out fit-size.
    const rect = img.getBoundingClientRect();
    const currentScale = zoom || 1;
    const fitWidth = rect.width / currentScale;
    if (fitWidth > 0) setNaturalRatio(img.naturalWidth / fitWidth);
  };

  useEffect(() => {
    setZoom(1);
    setNaturalRatio(1);
  }, [lightboxIdx]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      else if (e.key === "ArrowRight") setLightboxIdx((i) => (i === null ? i : (i + 1) % EFFECT_GALLERY.length));
      else if (e.key === "ArrowLeft") setLightboxIdx((i) => (i === null ? i : (i - 1 + EFFECT_GALLERY.length) % EFFECT_GALLERY.length));
      else if (e.key === "+" || e.key === "=") { e.preventDefault(); zoomIn(); }
      else if (e.key === "-" || e.key === "_") { e.preventDefault(); zoomOut(); }
      else if (e.key === "0" || e.key.toLowerCase() === "f") { e.preventDefault(); zoomReset(); }
      else if (e.key === "1") { e.preventDefault(); toggleActualSize(); }
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [lightboxIdx, naturalRatio, zoom]);


  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from("visits")
        .select("id, client_name, created_at, protocols(name)")
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) toast.error("Nie udało się wczytać wizyt");
      setVisits((data as unknown as VisitListItem[]) ?? []);
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    const loadVisit = async (id: string): Promise<VisitRow | null> => {
      if (!id) return null;
      const { data, error } = await supabase
        .from("visits")
        .select(
          "id, client_name, created_at, client_notes, parameters, reaction_immediate, reaction_10min, reaction_20min, protocols(name)"
        )
        .eq("id", id)
        .maybeSingle();
      if (error) {
        toast.error("Nie udało się wczytać wizyty");
        return null;
      }
      return (data as unknown as VisitRow) ?? null;
    };
    let cancelled = false;
    (async () => {
      setLoadingDetail(true);
      const [a, b] = await Promise.all([loadVisit(aId), loadVisit(bId)]);
      if (cancelled) return;
      setVisitA(a);
      setVisitB(b);
      setLoadingDetail(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [aId, bId]);

  const paramsDiff = useMemo(
    () => diffMaps(flatten(visitA?.parameters ?? {}), flatten(visitB?.parameters ?? {})),
    [visitA, visitB]
  );
  const reactionDiff = useMemo(() => {
    const a = {
      ...flatten(visitA?.reaction_immediate ?? {}, "natychmiast"),
      ...flatten(visitA?.reaction_10min ?? {}, "10min"),
      ...flatten(visitA?.reaction_20min ?? {}, "20min"),
    };
    const b = {
      ...flatten(visitB?.reaction_immediate ?? {}, "natychmiast"),
      ...flatten(visitB?.reaction_10min ?? {}, "10min"),
      ...flatten(visitB?.reaction_20min ?? {}, "20min"),
    };
    return diffMaps(a, b);
  }, [visitA, visitB]);

  const swap = () => {
    if (mode === "visits") {
      setAId(bId);
      setBId(aId);
    } else {
      setSettingsAText(settingsBText);
      setSettingsBText(settingsAText);
      const nameA = settingsAName;
      setSettingsAName(settingsBName);
      setSettingsBName(nameA);
    }
  };
  const clear = () => {
    if (mode === "visits") {
      setAId("");
      setBId("");
    } else {
      setSettingsAText("");
      setSettingsBText("");
    }
  };

  const parsedA = useMemo(() => parseSettings(settingsAText), [settingsAText]);
  const parsedB = useMemo(() => parseSettings(settingsBText), [settingsBText]);
  const settingsDiff = useMemo(
    () => diffMaps(parsedA.map, parsedB.map),
    [parsedA, parsedB]
  );

  const hasVisitData = !!visitA || !!visitB;
  const hasSettingsData = settingsAText.trim() !== "" || settingsBText.trim() !== "";


  return (
    <main className="mx-auto max-w-6xl px-4 py-8 pb-32">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl gold-gradient">Porównywanie efektów</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Porównaj dwie wizyty albo dwa dowolne zestawy ustawień — różnice są podświetlane.
          </p>
        </div>
        <Link
          to="/visits"
          className="rounded-md border border-border px-3 py-2 text-xs text-muted-foreground hover:text-primary"
        >
          ← Wizyty
        </Link>
      </div>

      <div className="mt-6 inline-flex rounded-md border border-border bg-card p-1 text-xs">
        {(["visits", "settings"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded px-3 py-1.5 transition ${
              mode === m
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-primary"
            }`}
          >
            {m === "visits" ? "Wizyty z bazy" : "Własne ustawienia"}
          </button>
        ))}
      </div>

      {mode === "visits" ? (
        <>
          <section className="mt-4 rounded-lg border border-border bg-card p-4">
            {loading ? (
              <p className="text-center text-sm text-muted-foreground">Ładowanie wizyt…</p>
            ) : visits.length < 2 ? (
              <p className="text-center text-sm text-muted-foreground">
                Potrzebujesz przynajmniej dwóch wizyt, aby coś porównać.{" "}
                <Link to="/visits/new" className="text-primary underline-offset-4 hover:underline">
                  Dodaj nową wizytę
                </Link>
                .
              </p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                <VisitPicker label="Wizyta A" visits={visits} value={aId} onChange={setAId} otherId={bId} />
                <VisitPicker label="Wizyta B" visits={visits} value={bId} onChange={setBId} otherId={aId} />
              </div>
            )}
            {(aId || bId) && (
              <div className="mt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={swap}
                  disabled={!aId || !bId}
                  className="rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-primary disabled:opacity-50"
                >
                  ⇄ Zamień miejscami
                </button>
                <button
                  type="button"
                  onClick={clear}
                  className="rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-destructive hover:border-destructive/40"
                >
                  Wyczyść
                </button>
              </div>
            )}
          </section>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <SidePanel visit={visitA} title="Wizyta A" />
            <SidePanel visit={visitB} title="Wizyta B" />
          </div>

          <div className="mt-6 space-y-4">
            {loadingDetail && (
              <p className="text-center text-sm text-muted-foreground">Wczytywanie danych wizyt…</p>
            )}
            {!loadingDetail && hasVisitData && (
              <>
                <DiffTable title="Parametry zabiegu" rows={paramsDiff} />
                <DiffTable title="Reakcje skóry (natychmiast / 10 min / 20 min)" rows={reactionDiff} />
              </>
            )}
            {!loadingDetail && !hasVisitData && (
              <p className="rounded-lg border border-dashed border-border bg-card/40 p-8 text-center text-sm text-muted-foreground">
                Wybierz dwie wizyty, aby zobaczyć porównanie obok siebie.
              </p>
            )}
          </div>
        </>
      ) : (
        <>
          <section className="mt-4 rounded-lg border border-border bg-card p-4">
            <p className="text-xs text-muted-foreground">
              Wklej parametry w formacie <code className="rounded bg-muted px-1">klucz: wartość</code> (po jednej w linii) lub jako JSON. Linie zaczynające się od <code className="rounded bg-muted px-1">#</code> są pomijane.
            </p>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {([
                {
                  name: settingsAName,
                  setName: setSettingsAName,
                  text: settingsAText,
                  setText: setSettingsAText,
                  parsed: parsedA,
                  label: "A",
                },
                {
                  name: settingsBName,
                  setName: setSettingsBName,
                  text: settingsBText,
                  setText: setSettingsBText,
                  parsed: parsedB,
                  label: "B",
                },
              ] as const).map((side) => (
                <div key={side.label}>
                  <label className="block">
                    <span className="text-xs uppercase tracking-wide text-muted-foreground">
                      Nazwa zestawu {side.label}
                    </span>
                    <input
                      value={side.name}
                      onChange={(e) => side.setName(e.target.value)}
                      className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                    />
                  </label>
                  <label className="mt-3 block">
                    <span className="text-xs uppercase tracking-wide text-muted-foreground">
                      Ustawienia {side.label}
                    </span>
                    <textarea
                      value={side.text}
                      onChange={(e) => side.setText(e.target.value)}
                      rows={8}
                      placeholder={SETTINGS_PLACEHOLDER}
                      aria-invalid={!!side.parsed.error}
                      className={`mt-1 w-full rounded-md border bg-background px-3 py-2 font-mono text-xs ${
                        side.parsed.error ? "border-destructive" : "border-border"
                      }`}
                    />
                  </label>
                  {side.parsed.error ? (
                    <p className="mt-1 text-xs text-destructive" role="alert">
                      {side.parsed.error}
                    </p>
                  ) : (
                    <p className="mt-1 text-xs text-muted-foreground">
                      Sparsowano kluczy: {Object.keys(side.parsed.map).length}
                    </p>
                  )}
                </div>
              ))}
            </div>
            {hasSettingsData && (
              <div className="mt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={swap}
                  className="rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-primary"
                >
                  ⇄ Zamień miejscami
                </button>
                <button
                  type="button"
                  onClick={clear}
                  className="rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-destructive hover:border-destructive/40"
                >
                  Wyczyść
                </button>
              </div>
            )}
          </section>

          <div className="mt-6">
            {hasSettingsData && !parsedA.error && !parsedB.error ? (
              <DiffTable
                title={`Porównanie: ${settingsAName || "A"} ↔ ${settingsBName || "B"}`}
                rows={settingsDiff}
              />
            ) : (
              <p className="rounded-lg border border-dashed border-border bg-card/40 p-8 text-center text-sm text-muted-foreground">
                {parsedA.error || parsedB.error
                  ? "Popraw błędy w polach powyżej, aby zobaczyć porównanie."
                  : "Wpisz parametry w obu polach, aby zobaczyć porównanie."}
              </p>
            )}
          </div>
        </>
      )}
      <section className="mt-12">
        <h2 className="font-display text-xl gold-gradient">Galeria efektów — zdjęcia referencyjne</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Przykładowe efekty zabiegów (przed / po) dla różnych technologii.
        </p>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {EFFECT_GALLERY.map((item, idx) => (
            <figure key={item.src} className="overflow-hidden rounded-lg border border-border bg-card">
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="block w-full text-left transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={`Powiększ: ${item.title}`}
              >
                <img src={item.src} alt={item.title} loading="lazy" className="block w-full h-auto" decoding="async" />
              </button>
              <figcaption className="border-t border-border px-3 py-2 text-xs text-muted-foreground">
                {item.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={EFFECT_GALLERY[lightboxIdx].title}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4"
        >
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setLightboxIdx(null); }}
            aria-label="Zamknij"
            className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-sm text-white hover:bg-black/80"
          >
            ✕
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setLightboxIdx((i) => (i === null ? i : (i - 1 + EFFECT_GALLERY.length) % EFFECT_GALLERY.length)); }}
            aria-label="Poprzednie"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/50 px-3 py-2 text-white hover:bg-black/80"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setLightboxIdx((i) => (i === null ? i : (i + 1) % EFFECT_GALLERY.length)); }}
            aria-label="Następne"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/50 px-3 py-2 text-white hover:bg-black/80"
          >
            ›
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => { e.preventDefault(); if (e.deltaY < 0) zoomIn(); else zoomOut(); }}
            className={`max-h-[80vh] max-w-[95vw] overflow-auto ${zoom > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
          >
            <img
              ref={imgRef}
              src={EFFECT_GALLERY[lightboxIdx].src}
              alt={EFFECT_GALLERY[lightboxIdx].title}
              onLoad={recomputeNaturalRatio}
              style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
              className="block max-h-[80vh] max-w-[95vw] object-contain transition-transform duration-150"
              onDoubleClick={toggleActualSize}
              draggable={false} loading="lazy" decoding="async"
            />
          </div>
          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-3 flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-2 py-1 text-white"
          >
            <button
              type="button"
              onClick={zoomOut}
              disabled={zoom <= ZOOM_MIN}
              aria-label="Pomniejsz (-)"
              className="rounded-full px-2 py-1 text-sm hover:bg-white/10 disabled:opacity-40"
            >
              −
            </button>
            <button
              type="button"
              onClick={zoomReset}
              aria-label="Reset zoom (0)"
              className="min-w-[3.5rem] rounded-full px-2 py-1 text-xs tabular-nums hover:bg-white/10"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={zoomIn}
              disabled={zoom >= ZOOM_MAX}
              aria-label="Powiększ (+)"
              className="rounded-full px-2 py-1 text-sm hover:bg-white/10 disabled:opacity-40"
            >
              +
            </button>
            <span className="mx-1 h-4 w-px bg-white/20" aria-hidden />
            <button
              type="button"
              onClick={zoomReset}
              aria-label="Dopasuj do ekranu (F)"
              title="Dopasuj do ekranu (F)"
              className="rounded-full px-3 py-1 text-xs hover:bg-white/10"
            >
              ⤢ Dopasuj
            </button>
            <button
              type="button"
              onClick={toggleActualSize}
              aria-label="100% rozmiaru (1)"
              title="100% rozmiaru (1)"
              aria-pressed={isActualSize}
              className={`rounded-full px-3 py-1 text-xs hover:bg-white/10 ${isActualSize ? "bg-white/15" : ""}`}
            >
              1:1
            </button>
          </div>
          <p className="mt-2 text-center text-sm text-white/90">
            {EFFECT_GALLERY[lightboxIdx].title}
            <span className="ml-2 text-white/50">({lightboxIdx + 1} / {EFFECT_GALLERY.length})</span>
          </p>
          <p className="mt-1 text-center text-[10px] uppercase tracking-wider text-white/40">
            + / − zoom · 0 / F dopasuj · 1 = 1:1 · ← → nawigacja · Esc zamknij
          </p>
        </div>
      )}
    </main>
  );
}
