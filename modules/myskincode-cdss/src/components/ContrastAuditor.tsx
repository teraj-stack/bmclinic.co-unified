import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { auditContrast, type AuditSummary, type ContrastIssue } from "@/lib/contrast-audit";

const OUTLINE_ATTR = "data-contrast-audit-flag";
const HISTORY_KEY = "contrast-audit-history-v1";
const HISTORY_LIMIT = 25;

type HistoryEntry = {
  at: number;
  path: string;
  total: number;
  aaa: number;
  aa: number;
  aaLarge: number;
  fail: number;
  theme: string; // signature of theme tokens
};

type HistoryMap = Record<string, HistoryEntry[]>;

function loadHistory(): HistoryMap {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as HistoryMap;
  } catch {
    return {};
  }
}

function saveHistory(h: HistoryMap) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(h));
  } catch {
    /* ignore */
  }
}

function themeSignature(): string {
  const cs = getComputedStyle(document.documentElement);
  const vars = [
    "--background",
    "--foreground",
    "--primary",
    "--primary-foreground",
    "--muted",
    "--muted-foreground",
    "--border",
    "--accent",
    "--card",
  ];
  return vars.map((v) => cs.getPropertyValue(v).trim()).join("|");
}

function applyHighlight(issues: ContrastIssue[], enabled: boolean) {
  document.querySelectorAll(`[${OUTLINE_ATTR}]`).forEach((el) => {
    (el as HTMLElement).style.outline = "";
    (el as HTMLElement).style.outlineOffset = "";
    el.removeAttribute(OUTLINE_ATTR);
  });
  if (!enabled) return;
  for (const i of issues) {
    const el = i.element as HTMLElement;
    if (!el.isConnected) continue;
    el.setAttribute(OUTLINE_ATTR, i.rating);
    el.style.outline = i.rating === "FAIL" ? "2px dashed #ef4444" : "2px dashed #f59e0b";
    el.style.outlineOffset = "2px";
  }
}

export function ContrastAuditor() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"current" | "history">("current");
  const [highlight, setHighlight] = useState(false);
  const [summary, setSummary] = useState<AuditSummary | null>(null);
  const [history, setHistory] = useState<HistoryMap>({});
  const [currentPath, setCurrentPath] = useState<string>("/");
  const debounceRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
    setHistory(loadHistory());
    setCurrentPath(window.location.pathname);
  }, []);

  const run = () => {
    if (typeof window === "undefined") return;
    const s = auditContrast();
    const path = window.location.pathname;
    setCurrentPath(path);
    setSummary(s);
    // Persist history per page
    const entry: HistoryEntry = {
      at: s.scannedAt,
      path,
      total: s.total,
      aaa: s.aaa,
      aa: s.aa,
      aaLarge: s.aaLarge,
      fail: s.fail,
      theme: themeSignature(),
    };
    setHistory((prev) => {
      const list = prev[path] ? [...prev[path]] : [];
      const last = list[list.length - 1];
      // Deduplicate identical consecutive scans (same theme & counts within 2s)
      if (
        last &&
        last.theme === entry.theme &&
        last.total === entry.total &&
        last.aaa === entry.aaa &&
        last.aa === entry.aa &&
        last.aaLarge === entry.aaLarge &&
        last.fail === entry.fail &&
        entry.at - last.at < 2000
      ) {
        return prev;
      }
      list.push(entry);
      while (list.length > HISTORY_LIMIT) list.shift();
      const next = { ...prev, [path]: list };
      saveHistory(next);
      return next;
    });
  };

  const runDebounced = (delay = 350) => {
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(run, delay);
  };

  useEffect(() => {
    if (!mounted) return;
    runDebounced(500);
    const unsub = router.subscribe("onResolved", () => runDebounced(400));
    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router, mounted]);

  useEffect(() => {
    if (!mounted) return;
    const target = document.documentElement;
    const obs = new MutationObserver(() => runDebounced(250));
    obs.observe(target, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
    obs.observe(document.head, { childList: true, subtree: true });
    return () => obs.disconnect();
  }, [mounted]);

  useEffect(() => {
    if (!summary) return;
    applyHighlight(summary.issues, highlight && open && tab === "current");
    return () => applyHighlight([], false);
  }, [summary, highlight, open, tab]);

  const pct = useMemo(() => {
    if (!summary || summary.total === 0) return { aa: 0, aaa: 0, fail: 0 };
    const passAA = summary.aaa + summary.aa + summary.aaLarge;
    return {
      aa: Math.round((passAA / summary.total) * 100),
      aaa: Math.round((summary.aaa / summary.total) * 100),
      fail: Math.round((summary.fail / summary.total) * 100),
    };
  }, [summary]);

  const badgeColor = !summary
    ? "bg-slate-500"
    : summary.fail > 0
      ? "bg-red-600"
      : pct.aaa >= 90
        ? "bg-emerald-600"
        : "bg-amber-500";

  const pageHistory = history[currentPath] ?? [];

  const clearHistoryForPage = () => {
    setHistory((prev) => {
      const next = { ...prev };
      delete next[currentPath];
      saveHistory(next);
      return next;
    });
  };

  const exportHistory = () => {
    const blob = new Blob([JSON.stringify(history, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `contrast-audit-${new Date().toISOString().slice(0, 19)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!mounted) return null;

  return (
    <div
      data-contrast-auditor="ui"
      className="fixed bottom-4 right-4 z-[9999] font-sans"
      style={{ colorScheme: "dark" }}
    >
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium text-white shadow-lg ${badgeColor}`}
          title="Audyt kontrastu WCAG"
        >
          <span>A11y</span>
          {summary && (
            <span className="rounded-full bg-black/30 px-2 py-0.5 text-[10px]">
              {summary.fail} FAIL · AA {pct.aa}% · AAA {pct.aaa}%
            </span>
          )}
        </button>
      ) : (
        <div
          data-contrast-auditor="ui"
          className="w-[380px] max-h-[75vh] overflow-hidden rounded-xl border border-white/10 bg-slate-950/95 text-slate-100 shadow-2xl backdrop-blur"
        >
          <header className="flex items-center justify-between border-b border-white/10 px-3 py-2">
            <div className="flex items-center gap-2">
              <span className={`inline-block h-2 w-2 rounded-full ${badgeColor}`} />
              <h3 className="text-sm font-semibold">Audyt kontrastu</h3>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={run}
                className="rounded-md border border-white/15 px-2 py-1 text-[11px] hover:bg-white/5"
              >
                Skanuj
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md border border-white/15 px-2 py-1 text-[11px] hover:bg-white/5"
              >
                ×
              </button>
            </div>
          </header>

          <div className="flex border-b border-white/10 text-[11px]">
            <button
              type="button"
              onClick={() => setTab("current")}
              className={`flex-1 px-3 py-2 ${tab === "current" ? "bg-white/5 text-white" : "text-slate-400 hover:text-white"}`}
            >
              Bieżący skan
            </button>
            <button
              type="button"
              onClick={() => setTab("history")}
              className={`flex-1 px-3 py-2 ${tab === "history" ? "bg-white/5 text-white" : "text-slate-400 hover:text-white"}`}
            >
              Historia ({pageHistory.length})
            </button>
          </div>

          <div className="px-3 py-1 text-[10px] text-slate-500 truncate" title={currentPath}>
            {currentPath}
          </div>

          {tab === "current" ? (
            !summary ? (
              <div className="p-4 text-xs text-slate-400">Skanuję stronę…</div>
            ) : (
              <>
                <div className="grid grid-cols-4 gap-2 border-b border-white/10 px-3 py-3 text-center text-[11px]">
                  <Stat label="Elementów" value={summary.total} tone="slate" />
                  <Stat label="AAA" value={summary.aaa} tone="emerald" />
                  <Stat label="AA" value={summary.aa + summary.aaLarge} tone="sky" />
                  <Stat label="FAIL" value={summary.fail} tone="red" />
                </div>

                <div className="flex items-center justify-between px-3 py-2 text-[11px] text-slate-300">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={highlight}
                      onChange={(e) => setHighlight(e.target.checked)}
                    />
                    Podświetl problemy
                  </label>
                  <span className="text-slate-500">
                    {new Date(summary.scannedAt).toLocaleTimeString("pl-PL")}
                  </span>
                </div>

                <ul className="max-h-[40vh] space-y-1 overflow-auto px-2 pb-3 text-[11px]">
                  {summary.issues.length === 0 && (
                    <li className="px-2 py-3 text-center text-emerald-400">Brak problemów AA. ✓</li>
                  )}
                  {summary.issues.slice(0, 60).map((i, idx) => (
                    <li
                      key={idx}
                      className={`rounded-md border p-2 ${
                        i.rating === "FAIL"
                          ? "border-red-500/40 bg-red-500/10"
                          : "border-amber-500/40 bg-amber-500/10"
                      }`}
                      onMouseEnter={() => {
                        const el = i.element as HTMLElement;
                        if (el?.isConnected) el.scrollIntoView({ block: "center", behavior: "smooth" });
                      }}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
                        <span>{i.selector}</span>
                        <span>
                          {i.ratio.toFixed(2)}:1 · {i.rating} · ≥{i.required}
                        </span>
                      </div>
                      <div className="mt-1 line-clamp-2 text-slate-100">{i.text || "—"}</div>
                      <div className="mt-1 flex items-center gap-2 text-[10px] text-slate-400">
                        <span
                          className="inline-block h-3 w-3 rounded-sm border border-white/20"
                          style={{ background: i.fg }}
                        />
                        <span>fg</span>
                        <span
                          className="inline-block h-3 w-3 rounded-sm border border-white/20"
                          style={{ background: i.bg }}
                        />
                        <span>bg</span>
                        <span className="ml-auto">
                          {i.fontPx}px {i.bold ? "bold" : ""}
                        </span>
                      </div>
                    </li>
                  ))}
                  {summary.issues.length > 60 && (
                    <li className="px-2 py-1 text-center text-slate-500">
                      +{summary.issues.length - 60} kolejnych pominięto
                    </li>
                  )}
                </ul>
              </>
            )
          ) : (
            <>
              <div className="flex items-center justify-between px-3 py-2 text-[11px] text-slate-300">
                <span className="text-slate-400">
                  Maks. {HISTORY_LIMIT} wpisów · zapisane lokalnie
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={exportHistory}
                    className="rounded-md border border-white/15 px-2 py-1 text-[10px] hover:bg-white/5"
                  >
                    Eksport JSON
                  </button>
                  <button
                    type="button"
                    onClick={clearHistoryForPage}
                    className="rounded-md border border-red-500/40 px-2 py-1 text-[10px] text-red-300 hover:bg-red-500/10"
                  >
                    Wyczyść stronę
                  </button>
                </div>
              </div>

              {pageHistory.length === 0 ? (
                <div className="p-4 text-center text-xs text-slate-400">
                  Brak historii dla tej strony. Kliknij „Skanuj", aby zapisać pierwszy wpis.
                </div>
              ) : (
                <ul className="max-h-[48vh] space-y-1 overflow-auto px-2 pb-3 text-[11px]">
                  {[...pageHistory].reverse().map((e, idx, arr) => {
                    const prev = arr[idx + 1];
                    const failDelta = prev ? e.fail - prev.fail : 0;
                    const aaaDelta = prev ? e.aaa - prev.aaa : 0;
                    const themeChanged = prev && prev.theme !== e.theme;
                    return (
                      <li
                        key={e.at}
                        className="rounded-md border border-white/10 bg-white/5 p-2"
                      >
                        <div className="flex items-center justify-between text-[10px] text-slate-400">
                          <span>
                            {new Date(e.at).toLocaleString("pl-PL", {
                              hour12: false,
                              dateStyle: "short",
                              timeStyle: "medium",
                            })}
                          </span>
                          {themeChanged && (
                            <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-[9px] text-sky-300">
                              Zmiana motywu
                            </span>
                          )}
                        </div>
                        <div className="mt-1 grid grid-cols-4 gap-2 text-center">
                          <Mini label="Σ" value={e.total} />
                          <Mini label="AAA" value={e.aaa} tone="emerald" delta={aaaDelta} />
                          <Mini label="AA" value={e.aa + e.aaLarge} tone="sky" />
                          <Mini label="FAIL" value={e.fail} tone="red" delta={failDelta} invertGood />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: number; tone: "slate" | "emerald" | "sky" | "red" }) {
  const colors: Record<string, string> = {
    slate: "text-slate-200",
    emerald: "text-emerald-400",
    sky: "text-sky-400",
    red: "text-red-400",
  };
  return (
    <div>
      <div className={`text-lg font-semibold ${colors[tone]}`}>{value}</div>
      <div className="text-[10px] uppercase tracking-wide text-slate-500">{label}</div>
    </div>
  );
}

function Mini({
  label,
  value,
  tone = "slate",
  delta,
  invertGood = false,
}: {
  label: string;
  value: number;
  tone?: "slate" | "emerald" | "sky" | "red";
  delta?: number;
  invertGood?: boolean;
}) {
  const colors: Record<string, string> = {
    slate: "text-slate-200",
    emerald: "text-emerald-300",
    sky: "text-sky-300",
    red: "text-red-300",
  };
  const showDelta = typeof delta === "number" && delta !== 0;
  const good = invertGood ? (delta ?? 0) < 0 : (delta ?? 0) > 0;
  return (
    <div>
      <div className={`text-sm font-semibold ${colors[tone]}`}>{value}</div>
      <div className="flex items-center justify-center gap-1 text-[9px] uppercase tracking-wide text-slate-500">
        <span>{label}</span>
        {showDelta && (
          <span className={good ? "text-emerald-400" : "text-red-400"}>
            {delta! > 0 ? "+" : ""}
            {delta}
          </span>
        )}
      </div>
    </div>
  );
}
