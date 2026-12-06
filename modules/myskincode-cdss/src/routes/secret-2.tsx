import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useMemo, useRef, useState } from "react";
import deviceAsset from "@/assets/secret/secret-2-device.jpg.asset.json";
import deviceAssetAvif from "@/assets/secret/secret-2-device.jpg.avif.asset.json";
import deviceAssetWebp from "@/assets/secret/secret-2-device.jpg.webp.asset.json";
import microRfAsset from "@/assets/secret/micro-rf.jpg.asset.json";
import { PictureCdn } from "@/components/PictureCdn";
import { seoMeta } from "@/lib/seo";
import { supabase } from "@/integrations/supabase/client";
import { getSecret2PdfSignedUrl, getSecret2PdfSignedUrlForAuth } from "@/lib/secret-pdf.functions";
import microRfAsset__avif from "@/assets/secret/micro-rf.jpg.avif.asset.json";
import microRfAsset__webp from "@/assets/secret/micro-rf.jpg.webp.asset.json";

const PDF_SIZE_KB = Math.round(211053 / 1024);

const TOC: ReadonlyArray<readonly [string, string]> = [
  ["wprowadzenie", "Wprowadzenie do FMRF"],
  ["biofizyka", "Fizyka i biofizyka fali RF"],
  ["histologia", "Termoliza objętościowa i histologia"],
  ["neokolageneza", "Neokolageneza i remodeling ECM"],
  ["architektura", "Architektura systemu i głowice"],
  ["igly", "Igły izolowane vs nieizolowane"],
  ["smartcure", "Moduł SmartCure (monopolarny)"],
  ["parametry", "Głębokość, czas, natężenie"],
  ["protokoly", "Protokoły EBM"],
  ["ipl", "Synergia z IPL"],
  ["bezpieczenstwo", "Bezpieczeństwo i przeciwwskazania"],
  ["podsumowanie", "Podsumowanie"],
];

const _seo = seoMeta("/secret-2", "article");

export const Route = createFileRoute("/secret-2")({
  head: () => ({
    meta: [
      { title: "Secret 2.0 — Frakcyjna radiofrekwencja mikroigłowa | Bujok Medical" },
      {
        name: "description",
        content:
          "Secret 2.0 (Ilooda) — bipolarna i monopolarna radiofrekwencja mikroigłowa: biofizyka, protokoły kliniczne, igły izolowane vs nieizolowane, SmartCure.",
      },
      { property: "og:title", content: "Secret 2.0 — Frakcyjna radiofrekwencja mikroigłowa" },
      {
        property: "og:description",
        content:
          "Zastosowanie kliniczne i biologia tkankowa zaawansowanej radiofrekwencji mikroigłowej Secret 2.0 w medycynie estetycznej.",
      },
      { property: "og:image", content: deviceAsset.url },
      { property: "og:type", content: "article" },
      ..._seo.meta,
    ],
    links: _seo.links,
  }),
  component: Secret2Page,
});

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      data-secret2-section
      data-match={id ? undefined : "true"}
      className="scroll-mt-24 border-t border-border/60 py-12 sm:py-16"
    >
      {eyebrow && (
        <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-primary">{eyebrow}</p>
      )}
      <h2 className="font-display text-2xl font-light sm:text-3xl md:text-4xl">{title}</h2>
      <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-foreground/85 sm:text-base">
        {children}
      </div>
    </section>
  );
}

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Curated multi-word / domain terms that should always be suggestable
const CURATED_TERMS: ReadonlyArray<string> = [
  "SmartCure",
  "subcyzja RF",
  "igły izolowane",
  "igły nieizolowane",
  "fototyp IV–VI",
  "neokolageneza",
  "kolagen typu I",
  "kolagen typu III",
  "elastyna",
  "FMRF",
  "bipolarna RF",
  "monopolarna RF",
  "teleangiektazje",
  "hiperhidroza",
  "trądzik",
  "rozstępy",
  "blizny atroficzne",
  "lifting",
  "Step-down",
  "IPL",
  "rumień",
  "obrzęk",
  "PIH",
  "termoliza",
  "histologia",
  "głębokość",
  "natężenie",
  "64-pin",
  "25-pin",
  "kaniule",
  "Subcision",
  "HSP",
  "MMP",
  "stacking passes",
  "remodeling",
  "fibroblasty",
  "ECM",
  "kwas traneksamowy",
  "hydrochinon",
];

const STOPWORDS = new Set(
  [
    "oraz","także","tylko","może","można","które","która","który","którego","której","których",
    "jest","są","być","mają","tego","tych","tym","tej","temu","jako","przy","przed","pod","nad",
    "lub","czy","jak","bez","nie","tak","się","też","ten","ta","to","te","że","aby","gdy","gdzie",
    "więc","ale","niż","oraz","czyli","dla","oraz","poza","cała","cały","całej","całych","mln",
    "min","sek","godz","oraz","jest","oraz","nawet","bardzo","raczej","wcale","jednak","podczas",
    "zwykle","często","rzadko","zwłaszcza","głównie","około","mniej","więcej","wzdłuż",
    "pomiędzy","powyżej","poniżej","ponieważ","dzięki","wskutek","wobec","wraz","wśród",
  ].map(normalize),
);

type IndexEntry = { term: string; norm: string; ids: Set<string>; count: number };


function Secret2Page() {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const [copying, setCopying] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [isAuthed, setIsAuthed] = useState<boolean | null>(null);
  // Cache of the last generated signed URL — reused while still valid.
  const signedUrlCache = useRef<{ url: string; expiresAt: number } | null>(null);
  const requestSignedUrl = useServerFn(getSecret2PdfSignedUrl);
  const requestSignedUrlForAuth = useServerFn(getSecret2PdfSignedUrlForAuth);
  const [matches, setMatches] = useState<Set<string>>(() => new Set(TOC.map(([id]) => id)));
  const [index, setIndex] = useState<IndexEntry[]>([]);
  const [showSug, setShowSug] = useState(false);
  const [activeSug, setActiveSug] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const trimmed = query.trim();
  const active = trimmed.length >= 2;

  // Track auth state for gating PDF actions
  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (mounted) setIsAuthed(!!data.session);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) setIsAuthed(!!session);
    });
    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);


  // Build keyword index from rendered content (once after mount)
  useEffect(() => {
    const map = new Map<string, IndexEntry>();
    const add = (raw: string, id: string) => {
      const term = raw.trim();
      if (!term) return;
      const norm = normalize(term);
      if (norm.length < 3) return;
      if (STOPWORDS.has(norm)) return;
      const existing = map.get(norm);
      if (existing) {
        existing.ids.add(id);
        existing.count += 1;
        // prefer the longer/cased original
        if (term.length > existing.term.length) existing.term = term;
      } else {
        map.set(norm, { term, norm, ids: new Set([id]), count: 1 });
      }
    };

    // 1) curated terms — attach to sections where they appear
    for (const [id] of TOC) {
      const el = document.getElementById(id);
      if (!el) continue;
      const hayN = normalize(el.textContent ?? "");
      for (const t of CURATED_TERMS) {
        if (hayN.includes(normalize(t))) add(t, id);
      }
    }

    // 2) auto-extract significant tokens from each section
    const TOKEN_RE = /[\p{L}][\p{L}\d-]{4,}/gu; // letters incl. PL, min len 5
    for (const [id] of TOC) {
      const el = document.getElementById(id);
      if (!el) continue;
      const text = el.textContent ?? "";
      const seenInSection = new Set<string>();
      for (const m of text.matchAll(TOKEN_RE)) {
        const tok = m[0];
        const norm = normalize(tok);
        if (norm.length < 5) continue;
        if (STOPWORDS.has(norm)) continue;
        if (/^\d+$/.test(tok)) continue;
        if (seenInSection.has(norm)) {
          const e = map.get(norm);
          if (e) e.count += 1;
          continue;
        }
        seenInSection.add(norm);
        add(tok, id);
      }
    }

    setIndex(Array.from(map.values()));
  }, []);

  const suggestions = useMemo(() => {
    if (trimmed.length < 1) return [];
    const q = normalize(trimmed);
    const starts: IndexEntry[] = [];
    const incl: IndexEntry[] = [];
    for (const e of index) {
      if (e.norm === q) continue;
      if (e.norm.startsWith(q)) starts.push(e);
      else if (e.norm.includes(q)) incl.push(e);
    }
    const byScore = (a: IndexEntry, b: IndexEntry) =>
      b.count - a.count || a.term.length - b.term.length || a.term.localeCompare(b.term, "pl");
    starts.sort(byScore);
    incl.sort(byScore);
    return [...starts, ...incl].slice(0, 8);
  }, [trimmed, index]);

  // Reset active suggestion when list changes
  useEffect(() => {
    setActiveSug(0);
  }, [trimmed]);

  // Close suggestions on outside click
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!wrapRef.current) return;
      if (!wrapRef.current.contains(e.target as Node)) setShowSug(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const pickSuggestion = (entry: IndexEntry) => {
    setQuery(entry.term);
    setShowSug(false);
    // jump to first section that contains the term
    requestAnimationFrame(() => {
      const firstId = TOC.find(([id]) => entry.ids.has(id))?.[0];
      if (firstId) document.getElementById(firstId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };


  useEffect(() => {
    if (!active) {
      setMatches(new Set(TOC.map(([id]) => id)));
      // clear highlights
      document.querySelectorAll("[data-secret2-section] mark.s2-hit").forEach((el) => {
        const p = el.parentNode;
        if (!p) return;
        p.replaceChild(document.createTextNode(el.textContent ?? ""), el);
        p.normalize();
      });
      return;
    }
    const q = normalize(trimmed);
    const next = new Set<string>();
    // clear previous highlights first
    document.querySelectorAll("[data-secret2-section] mark.s2-hit").forEach((el) => {
      const p = el.parentNode;
      if (!p) return;
      p.replaceChild(document.createTextNode(el.textContent ?? ""), el);
      p.normalize();
    });
    for (const [id, label] of TOC) {
      const el = document.getElementById(id);
      if (!el) continue;
      const haystack = normalize(`${label} ${el.textContent ?? ""}`);
      if (haystack.includes(q)) {
        next.add(id);
        // highlight occurrences in text nodes
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
          acceptNode: (node) => {
            if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
            const parent = node.parentElement;
            if (!parent) return NodeFilter.FILTER_REJECT;
            if (parent.closest("mark.s2-hit")) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
          },
        });
        const targets: Text[] = [];
        let n = walker.nextNode();
        while (n) {
          targets.push(n as Text);
          n = walker.nextNode();
        }
        for (const t of targets) {
          const original = t.nodeValue ?? "";
          const normOrig = normalize(original);
          let idx = normOrig.indexOf(q);
          if (idx === -1) continue;
          const frag = document.createDocumentFragment();
          let cursor = 0;
          while (idx !== -1) {
            if (idx > cursor) frag.appendChild(document.createTextNode(original.slice(cursor, idx)));
            const mark = document.createElement("mark");
            mark.className = "s2-hit";
            mark.textContent = original.slice(idx, idx + q.length);
            frag.appendChild(mark);
            cursor = idx + q.length;
            idx = normOrig.indexOf(q, cursor);
          }
          if (cursor < original.length) frag.appendChild(document.createTextNode(original.slice(cursor)));
          t.parentNode?.replaceChild(frag, t);
        }
      }
    }
    setMatches(next);
  }, [trimmed, active]);

  const filteredToc = useMemo(
    () => (active ? TOC.filter(([id]) => matches.has(id)) : TOC),
    [active, matches],
  );

  const jumpToFirst = () => {
    const first = TOC.find(([id]) => matches.has(id));
    if (first) {
      document.getElementById(first[0])?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6">
      <style>{`
        mark.s2-hit { background: hsl(var(--primary) / 0.35); color: inherit; border-radius: 2px; padding: 0 1px; }
        [data-secret2-section][data-match="false"] { display: none; }
      `}</style>
      {/* Hero */}
      <section className="pt-12 sm:pt-16">
        <p className="text-[10px] uppercase tracking-[0.3em] text-primary">
          Ilooda · Frakcyjna RF mikroigłowa
        </p>
        <h1 className="mt-3 font-display text-3xl font-light sm:text-4xl md:text-5xl">
          Secret 2.0 — zastosowanie kliniczne i biologia tkankowa zaawansowanej radiofrekwencji
          mikroigłowej
        </h1>
        <p className="mt-5 max-w-3xl text-base text-muted-foreground sm:text-lg">
          Bipolarna RF 2 MHz + monopolarny moduł SmartCure 4 MHz, igły złocone izolowane i
          nieizolowane, głowice 25- i 64-pin, kaniulowane elektrody do subcyzji i termokoagulacji.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {isAuthed === null ? (
            <span className="inline-flex h-[42px] w-56 animate-pulse rounded-full bg-card/40" aria-hidden="true" />
          ) : isAuthed ? (
            <>
              <button
                type="button"
                disabled={downloading}
                onClick={async () => {
                  setDownloadError(null);
                  setDownloading(true);
                  try {
                    const result = await requestSignedUrlForAuth();
                    // Otwieramy świeży short-lived URL w nowej karcie — nigdy
                    // nie hardkodujemy publicznej ścieżki PDF w bundle.
                    window.open(result.signedUrl, "_blank", "noopener,noreferrer");
                  } catch (err) {
                    setDownloadError(
                      err instanceof Error ? err.message : "Nie udało się pobrać pliku.",
                    );
                  } finally {
                    setDownloading(false);
                  }
                }}
                className="inline-flex items-center gap-2 rounded-full border border-primary/60 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-primary transition hover:bg-primary hover:text-primary-foreground disabled:cursor-wait disabled:opacity-60"
              >
                <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3v12" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M5 21h14" />
                </svg>
                {downloading ? "Generuję link…" : "Pobierz pełny tekst (PDF)"}
              </button>
              <button
                type="button"
                disabled={copying}
                onClick={async () => {
                  setCopyError(null);
                  setCopying(true);
                  try {
                    // Reuse cached signed URL if it has at least 15 s left,
                    // otherwise request a fresh one from the server.
                    const cached = signedUrlCache.current;
                    const now = Date.now();
                    let url: string;
                    if (cached && cached.expiresAt - now > 15_000) {
                      url = cached.url;
                    } else {
                      const result = await requestSignedUrl();
                      signedUrlCache.current = {
                        url: result.signedUrl,
                        expiresAt: result.expiresAt,
                      };
                      url = result.signedUrl;
                    }

                    try {
                      await navigator.clipboard.writeText(url);
                    } catch {
                      const ta = document.createElement("textarea");
                      ta.value = url;
                      ta.style.position = "fixed";
                      ta.style.opacity = "0";
                      document.body.appendChild(ta);
                      ta.select();
                      try {
                        document.execCommand("copy");
                      } finally {
                        document.body.removeChild(ta);
                      }
                    }
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 2500);
                  } catch (err) {
                    signedUrlCache.current = null;
                    setCopyError(
                      err instanceof Error
                        ? err.message
                        : "Nie udało się wygenerować linku.",
                    );
                  } finally {
                    setCopying(false);
                  }
                }}
                aria-live="polite"
                className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/40 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-foreground/80 transition hover:border-primary/60 hover:text-primary disabled:cursor-wait disabled:opacity-60"
              >
                {copying ? (
                  <>
                    <svg aria-hidden="true" className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M21 12a9 9 0 1 1-6.2-8.55" />
                    </svg>
                    Generuję…
                  </>
                ) : copied ? (
                  <>
                    <svg aria-hidden="true" className="h-4 w-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Skopiowano (ważny 5 min)
                  </>
                ) : (
                  <>
                    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="9" width="11" height="11" rx="2" />
                      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                    </svg>
                    Skopiuj tymczasowy link
                  </>
                )}
              </button>
              <span className="text-[11px] text-muted-foreground">
                {PDF_SIZE_KB} KB · link ważny 5 min
              </span>
              {downloadError && (
                <span role="alert" className="basis-full text-[11px] text-destructive">
                  {downloadError}
                </span>
              )}
              {copyError && (
                <span role="alert" className="basis-full text-[11px] text-destructive">
                  {copyError}
                </span>
              )}
            </>
          ) : (
            <>
              <Link
                to="/login"
                search={{ redirect: "/secret-2" } as never}
                className="inline-flex items-center gap-2 rounded-full border border-primary/60 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-primary transition hover:bg-primary hover:text-primary-foreground"
              >
                <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="10" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                Zaloguj się, aby pobrać PDF
              </Link>
              <span className="text-[11px] text-muted-foreground">
                Pełny tekst ({PDF_SIZE_KB} KB) dostępny dla zalogowanych użytkowników.
              </span>
            </>
          )}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="overflow-hidden rounded-xl gold-border bg-card">
            <PictureCdn
              fallback={deviceAsset}
              avif={deviceAssetAvif}
              webp={deviceAssetWebp}
              alt="Platforma Secret 2.0 — konsola z głowicą"
              className="h-full w-full object-contain bg-white"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className="overflow-hidden rounded-xl gold-border bg-card">
            <PictureCdn
        fallback={microRfAsset}
        avif={microRfAsset__avif}
        webp={microRfAsset__webp}
              alt="Głowice mikroigłowe Secret 2.0: 25-pin izolowana, 25-pin nieizolowana, 64-pin izolowana"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Search */}
      <div ref={wrapRef} className="sticky top-2 z-20 mt-10">
        <div className="rounded-xl border border-primary/40 bg-background/90 p-3 backdrop-blur-md shadow-lg sm:p-4">
          <label htmlFor="s2-search" className="sr-only">
            Wyszukaj w treści
          </label>
          <div className="flex items-center gap-2">
            <svg
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-primary"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
            <input
              ref={inputRef}
              id="s2-search"
              type="search"
              role="combobox"
              aria-expanded={showSug && suggestions.length > 0}
              aria-controls="s2-suggestions"
              aria-autocomplete="list"
              aria-activedescendant={
                showSug && suggestions.length > 0 ? `s2-sug-${activeSug}` : undefined
              }
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSug(true);
              }}
              onFocus={() => setShowSug(true)}
              onKeyDown={(e) => {
                const open = showSug && suggestions.length > 0;
                if (e.key === "ArrowDown" && open) {
                  e.preventDefault();
                  setActiveSug((i) => (i + 1) % suggestions.length);
                } else if (e.key === "ArrowUp" && open) {
                  e.preventDefault();
                  setActiveSug((i) => (i - 1 + suggestions.length) % suggestions.length);
                } else if (e.key === "Tab" && open) {
                  e.preventDefault();
                  pickSuggestion(suggestions[activeSug]);
                } else if (e.key === "Enter") {
                  e.preventDefault();
                  if (open) pickSuggestion(suggestions[activeSug]);
                  else jumpToFirst();
                } else if (e.key === "Escape") {
                  if (showSug) setShowSug(false);
                  else setQuery("");
                }
              }}
              placeholder="Szukaj: np. SmartCure, izolowane, PIH, 64-pin…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setShowSug(false);
                  inputRef.current?.focus();
                }}
                className="text-[10px] uppercase tracking-wider text-muted-foreground hover:text-primary"
              >
                Wyczyść
              </button>
            )}
          </div>

          {showSug && suggestions.length > 0 && (
            <ul
              id="s2-suggestions"
              role="listbox"
              className="mt-2 max-h-72 overflow-auto rounded-lg border border-border/60 bg-background/95 text-sm shadow-md"
            >
              {suggestions.map((s, i) => {
                const q = normalize(trimmed);
                const normTerm = s.norm;
                const idx = normTerm.indexOf(q);
                const before = idx >= 0 ? s.term.slice(0, idx) : s.term;
                const mid = idx >= 0 ? s.term.slice(idx, idx + trimmed.length) : "";
                const after = idx >= 0 ? s.term.slice(idx + trimmed.length) : "";
                return (
                  <li
                    key={s.norm}
                    id={`s2-sug-${i}`}
                    role="option"
                    aria-selected={i === activeSug}
                    onMouseEnter={() => setActiveSug(i)}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      pickSuggestion(s);
                    }}
                    className={`flex cursor-pointer items-center justify-between gap-3 px-3 py-2 ${
                      i === activeSug ? "bg-primary/15 text-foreground" : "text-foreground/85"
                    }`}
                  >
                    <span className="truncate">
                      {before}
                      <span className="font-semibold text-primary">{mid}</span>
                      {after}
                    </span>
                    <span className="shrink-0 text-[10px] uppercase tracking-wider text-muted-foreground">
                      {s.ids.size} {s.ids.size === 1 ? "sekcja" : "sekcji"}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}

          {active && (
            <p
              role="status"
              aria-live="polite"
              className="mt-2 text-xs text-muted-foreground"
            >
              {matches.size === 0 ? (
                <>Brak wyników dla „{trimmed}".</>
              ) : (
                <>
                  Znaleziono w {matches.size} {matches.size === 1 ? "sekcji" : "sekcjach"}.{" "}
                  <button
                    type="button"
                    onClick={jumpToFirst}
                    className="text-primary underline underline-offset-2 hover:opacity-80"
                  >
                    Przejdź do pierwszej
                  </button>
                </>
              )}
            </p>
          )}
        </div>
      </div>


      {/* TOC */}
      <nav aria-label="Spis treści" className="mt-6 rounded-xl border border-border/60 bg-card/40 p-5 text-sm">
        <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-primary">
          {active ? "Wyniki" : "Spis treści"}
        </p>
        {filteredToc.length === 0 ? (
          <p className="text-muted-foreground">Brak dopasowań.</p>
        ) : (
          <ol className="grid gap-2 sm:grid-cols-2">
            {filteredToc.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="text-foreground/80 underline-offset-4 hover:text-primary hover:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ol>
        )}
      </nav>

      <Section id="wprowadzenie" eyebrow="01" title="Wprowadzenie do frakcyjnej RF mikroigłowej">
        <p>
          Współczesna medycyna estetyczna kieruje się ku procedurom minimalnie inwazyjnym o
          optymalnych rezultatach i krótkiej rekonwalescencji. Frakcyjna radiofrekwencja
          mikroigłowa (FMRF) — w odróżnieniu od laserów zależnych od chromoforów (woda,
          melanina, oksyhemoglobina) — działa niezależnie od koloru tkanki. Pozwala to na
          przewidywalne, głębokie i bezpieczne dostarczanie energii do skóry właściwej także u
          pacjentów o fototypach IV–VI, u których metody świetlne niosą wysokie ryzyko PIH.
        </p>
        <p>
          System <strong>Secret 2.0</strong> firmy <strong>Ilooda</strong> łączy klasyczną
          bipolarną RF mikroigłową (2 MHz) ze zintegrowanym modułem monopolarnym SmartCure
          (4 MHz). Architektura systemu daje trójwymiarową kontrolę celowanego uszkodzenia
          termicznego: niezależnie reguluje się głębokość wkłucia, czas trwania impulsu i
          szczytowe natężenie energii (RF intensity). Zestaw głowic obejmuje kartridże 25- i
          64-pin (w wariancie izolowanym i nieizolowanym) oraz pojedyncze igły kaniulowe do
          termokoagulacji i subcyzji.
        </p>
      </Section>

      <Section id="biofizyka" eyebrow="02" title="Fizyka i biofizyka fali radiowej">
        <p>
          Mechanizmem działania jest precyzyjnie kontrolowana reakcja elektrotermiczna.
          Prąd o radiowej częstotliwości wymusza oscylację dipolowych cząsteczek wody
          (2 MHz w trybie bipolarnym, 4 MHz w monopolarnym SmartCure). Tarcie międzycząsteczkowe
          jest bezpośrednio przekształcane w ciepło w procesie ogrzewania dielektrycznego.
        </p>
        <div className="rounded-lg border border-primary/40 bg-card/60 p-4 font-mono text-sm">
          E = I² × R × T
          <p className="mt-2 font-sans text-xs text-muted-foreground">
            E — energia cieplna (J), I — natężenie prądu, R — impedancja tkanki, T — czas impulsu
            (ms).
          </p>
        </div>
        <p>
          Złote, ostro zakończone igły wprowadza elektronicznie sterowany silnik krokowy,
          zapewniając płynny ruch bez „szarpania" typowego dla mechanizmów sprężynowych.
          Głębokość regulowana co 0,1 mm w zakresie <strong>0,5–3,5 mm</strong>.
        </p>
        <p>
          Impedancja tkanek nie jest stała: warstwa rogowa naskórka wykazuje ekstremalnie
          wysoki opór (niemal izolator), natomiast warstwy brodawkowata i siateczkowata
          skóry właściwej, bogato uwodnione, łatwo przewodzą prąd (krew ~0,7 S/m, tkanka
          tłuszczowa ~0,03 S/m). W trakcie impulsu impedancja maleje wraz z ruchliwością
          jonów, a po przekroczeniu 90–100°C dochodzi do desykacji, która gwałtownie podnosi
          opór i samoograniczająco przerywa przepływ prądu — to wbudowany biologiczny
          mechanizm obronny FMRF.
        </p>
      </Section>

      <Section id="histologia" eyebrow="03" title="Termoliza objętościowa i analiza histologiczna">
        <p>
          Wokół każdej emitującej igły formuje się centralny rdzeń trwałej koagulacji,
          otoczony szerszą strefą stymulacji termicznej bez martwicy. Geometria kartridży
          (25-pin do precyzji, 64-pin do dużych obszarów) zapobiega nakładaniu się sąsiednich
          pól („bulk heating") i gwarantuje równomierną termolizę frakcyjną.
        </p>
        <p>
          Badania histologiczne <em>ex vivo</em> (świńska skóra brzuszna, barwienie H&amp;E)
          wykazały niemal doskonałą korelację (Pearson r = 0,976; p &lt; 0,05) między
          energią na igłę (EPN) a objętością skoagulowanej tkanki.
        </p>

        <div className="overflow-x-auto rounded-lg border border-border/60">
          <table className="w-full text-sm">
            <thead className="bg-card/60 text-xs uppercase tracking-wider text-primary">
              <tr>
                <th className="px-3 py-2 text-left">Energia (mJ)</th>
                <th className="px-3 py-2 text-left">Średnia objętość koagulacji (mm³)</th>
                <th className="px-3 py-2 text-left">SD (±)</th>
                <th className="px-3 py-2 text-left">Charakterystyka strefy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {[
                ["20", "0,033", "0,012", "Wąski rdzeń, minimalna strefa"],
                ["40", "0,076", "0,032", "Kształt elipsoidalny"],
                ["60", "0,173", "0,063", "Szerokie ognisko koagulacji"],
                ["80", "0,288", "0,320", "Masywna koagulacja"],
                ["100", "0,353", "0,173", "Drastyczne poszerzenie strefy"],
              ].map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (
                    <td key={i} className="px-3 py-2 tabular-nums">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground">
          Pięciokrotny wzrost energii (20 → 100 mJ) daje ponad dziesięciokrotny wzrost
          objętości koagulacji. Pomiędzy strefami zachowane są zdrowe „mostki" komórkowe
          kluczowe dla reepitelializacji.
        </p>
      </Section>

      <Section id="neokolageneza" eyebrow="04" title="Neokolageneza i remodeling macierzy zewnątrzkomórkowej">
        <p>
          <strong>Faza zapalna (0–7 dni):</strong> temperatura &gt; 65°C rozrywa wiązania
          wodorowe w potrójnej helisie kolagenu — natychmiastowe obkurczenie włókien daje
          wczesne uczucie napięcia skóry. Uwalniają się cytokiny, HSP, TGF-β; aktywują
          fibroblasty, ruszają makrofagi i neoangiogeneza.
        </p>
        <p>
          <strong>Faza proliferacyjna (2.–4. tydzień):</strong> hipertroficzne fibroblasty
          syntetyzują tkankę ziarninową (głównie kolagen typu III). Klinicznie — lepsze
          nawilżenie i tekstura. Populacja komórek macierzystych pozostaje stabilna; wzrost
          kolagenu opiera się na intensyfikacji metabolizmu istniejących fibroblastów.
        </p>
        <p>
          <strong>Faza przebudowy (1. miesiąc – &gt; 6 miesięcy):</strong> metaloproteinazy
          macierzy (MMP) sukcesywnie zastępują kolagen III dojrzałym, prawidłowo
          usieciowanym kolagenem typu I. Wyniki serii zabiegów FMRF (zwłaszcza łączonych
          z falami akustycznymi/HIFES): wzrost gęstości kolagenu w skórze właściwej do{" "}
          <strong>~40%</strong>, elastyny <strong>~130%</strong>, endogennego HA{" "}
          <strong>&gt; 200%</strong>. Szczyt efektu — 3–6 miesięcy po ostatniej sesji.
        </p>
      </Section>

      <Section id="architektura" eyebrow="05" title="Architektura systemu i konfiguracja głowic">
        <p>
          Dwukanałowy silnik o wysokiej kulturze pracy, moc do 20 W dla procedur
          bipolarnych (tolerancja ±20%), częstotliwości 2 MHz lub 4 MHz.
        </p>
        <ul className="space-y-3">
          <li>
            <strong>Głowica 25-pin (5×5):</strong> precyzja w okolicach oczu, ust, blizn
            potrądzikowych i bruzd nosowo-wargowych. Pole 7,8 × 7,8 mm (~1 cm²).
          </li>
          <li>
            <strong>Głowica 64-pin (8×8):</strong> duże powierzchnie — policzki, żuchwa,
            szyja, dekolt, brzuch, rozstępy. Pole 15 × 15 mm; cała twarz i szyja w ok. 20 min.
          </li>
        </ul>
        <p>
          Powłoki <strong>złote</strong> — wysoka biokompatybilność, minimum mikro-odczynów
          alergicznych (w odróżnieniu od stopów niklu/stali), optymalne przewodnictwo i
          dłuższa żywotność krawędzi penetrującej.
        </p>
      </Section>

      <Section id="igly" eyebrow="06" title="Igły izolowane vs nieizolowane — fizyka rozkładu ciepła">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-xl border border-border/60 bg-card/40 p-5">
            <h3 className="font-display text-lg">Nieizolowane (Non-Insulated)</h3>
            <p className="mt-2 text-sm">
              Energia emitowana wzdłuż całego trzonu — strefa cylindryczna obejmująca naskórek,
              warstwy brodawkowatą i siateczkowatą.
            </p>
            <p className="mt-3 text-sm">
              <strong>Wskazania:</strong> resurfacing, poszerzone pory, zmarszczki
              fotostarzeniowe, płytkie ubytki potrądzikowe (fototypy I–III). Dobry efekt
              elektrokoagulacji kapilar — minimalne krwawienie śródzabiegowe.
            </p>
            <p className="mt-3 text-sm text-destructive/90">
              <strong>Ryzyko:</strong> oparzenia powierzchowne, silny rumień, masywny obrzęk,
              wysokie ryzyko PIH u fototypów IV–VI.
            </p>
          </article>

          <article className="rounded-xl border border-primary/40 bg-card/40 p-5">
            <h3 className="font-display text-lg">Izolowane (Insulated)</h3>
            <p className="mt-2 text-sm">
              Powłoka teflonowa pozostawia przewodzącą tylko dystalną końcówkę (~0,3 mm).
              Energia deponowana wyłącznie u podstawy — głęboka, kulista/elipsoidalna strefa
              koagulacji z całkowitym ominięciem naskórka.
            </p>
            <p className="mt-3 text-sm">
              <strong>Wskazania:</strong> głęboki lifting wolumetryczny, owal twarzy, szyja,
              linia żuchwy, fototypy IV–VI, strefy periorbitalne i okołoustne.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              <strong>Ograniczenie:</strong> punktowy charakter wymaga techniki multi-pass dla
              defektów pełnościennych.
            </p>
          </article>
        </div>
      </Section>

      <Section id="smartcure" eyebrow="07" title="Moduł SmartCure — termokoagulacja monopolarna i subcyzja RF">
        <p>
          Elektrody jednoigłowe (1-pin), częstotliwość do 4 MHz, moc szczytowa do 45 W przy
          500 Ω, ciągły impuls 100–3000 ms (z podkładką uziemiającą).
        </p>
        <ul className="space-y-3">
          <li>
            <strong>Teleangiektazje / pajączki:</strong> elektroda K3i (0,075 mm), w pełni
            izolowana — wewnętrzne zamknięcie naczynia bez uszkodzenia naskórka.
          </li>
          <li>
            <strong>Trądzik czynny:</strong> igły AC-01/AC-04 (izolowane do 1,5 mm) wprowadzane
            bezpośrednio w ropień — termoablacja mieszka i gruczołu łojowego.
          </li>
          <li>
            <strong>Subcyzja RF:</strong> tępe kaniule 27G/19G Nokor — mechaniczne cięcie pasm
            zwłóknień połączone z denaturacją końcówek włókien (brak wtórnego zrostu).
          </li>
        </ul>
      </Section>

      <Section id="parametry" eyebrow="08" title="Głębokość, czas impulsu, natężenie">
        <p>
          <strong>Głębokość (Needle Depth, 0,5–3,5 mm co 0,1 mm).</strong> Czoło i skronie ~1,5
          mm; jarzma i dolne policzki &gt; 2,0 mm; rynienka podnosowa i okolice okołoustne ~0,5
          mm; podbródek/obwisła tkanka — do 3,5 mm.
        </p>
        <p>
          <strong>Czas trwania impulsu (50–950 ms).</strong> Wydłużenie sprzyja powolnej
          „inkubacji" temperatury — lifting i napięcie. Krótkie ~100 ms koncentrują energię —
          rozbijanie zbitej tkanki bliznowatej u pacjentów z niską tolerancją cieplną.
        </p>
        <p>
          <strong>Natężenie (RF Intensity).</strong> U pacjentów z ryzykiem PIH — redukcja mocy
          z kompensacją wydłużonym czasem (do ~800 ms) dla „miękkiej", objętościowej aplikacji.
        </p>
      </Section>

      <Section id="protokoly" eyebrow="09" title="Protokoły kliniczne (EBM)">
        <h3 className="font-display text-xl">1. Blizny atroficzne, rozstępy, tekstura</h3>
        <p>
          Głębokość 1,5–2,5 mm; technika <em>stacking passes</em> z 50% overlap; igły
          nieizolowane u fototypów I–III (kontrolowane wypalenie ujść i zwłóknień); w
          skrajnych przypadkach Subcision RF (kaniule 19G/27G SmartCure). 3–4 sesje co 4–6
          tygodni; redukcja nawrotów wykwitów krostkowych o 70–80% w leczonym obszarze.
        </p>

        <h3 className="mt-6 font-display text-xl">2. Lifting twarzy, wolumetria, owal</h3>
        <p>
          Wyłącznie igły izolowane. Głęboka praca 1,5–3,5 mm z łagodnym uwalnianiem energii
          (setki ms) — „shrinkage" HSP bez zwęglenia.{" "}
          <strong>Technika 3D „Step-down"</strong>: minimum 3 passes, każdy płycej o 0,1–0,5
          mm — przestrzenna siatka elipsoid koagulacyjnych w całej grubości warstwy
          łącznotkankowej. Efekt narasta przez kilka tygodni do ~6 miesięcy.
        </p>

        <div className="mt-6 overflow-x-auto rounded-lg border border-border/60">
          <table className="w-full text-sm">
            <thead className="bg-card/60 text-xs uppercase tracking-wider text-primary">
              <tr>
                <th className="px-3 py-2 text-left">Parametr</th>
                <th className="px-3 py-2 text-left">Blizny / tekstura</th>
                <th className="px-3 py-2 text-left">Face lifting</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              <tr><td className="px-3 py-2">Typ igły</td><td className="px-3 py-2">Nieizolowana (I–III)</td><td className="px-3 py-2">Izolowana (każdy fototyp)</td></tr>
              <tr><td className="px-3 py-2">Głębokość</td><td className="px-3 py-2">1,0–2,5 mm</td><td className="px-3 py-2">3D Step-down do 3,5 mm</td></tr>
              <tr><td className="px-3 py-2">Moc impulsu</td><td className="px-3 py-2">Agresywna, krótka</td><td className="px-3 py-2">Średnia, wydłużona</td></tr>
              <tr><td className="px-3 py-2">Czas (ms)</td><td className="px-3 py-2">Krótkie (ablacja)</td><td className="px-3 py-2">Wydłużone (inkubacja)</td></tr>
              <tr><td className="px-3 py-2">Overlap pól</td><td className="px-3 py-2">Do 50%</td><td className="px-3 py-2">Standardowy, siatkowany</td></tr>
              <tr><td className="px-3 py-2">Cel biologiczny</td><td className="px-3 py-2">Przerwanie pasm zwłóknień</td><td className="px-3 py-2">Wybuch kolagenu III → I</td></tr>
            </tbody>
          </table>
        </div>

        <h3 className="mt-6 font-display text-xl">3. Hiperhidroza pachowa</h3>
        <p>
          Mapowanie testem Minora. Głębokość 2,5–3,0 mm; wysoka moc (Level 6–9); długi czas
          140–180 ms. Ekstremalna zawartość wody w kłębkach (~99%) wymusza skok tarcia
          dielektrycznego — „ugotowanie" gruczołu z ominięciem uboższych w wodę torebek
          włosowych. Zwykle 2 sesje miesięczne; trwałe efekty &gt; 6 miesięcy potwierdzone
          histologicznie.
        </p>
      </Section>

      <Section id="ipl" eyebrow="10" title="Synergia z IPL — kolejność ma znaczenie">
        <p>
          Sekwencja hybrydowa <strong>IPL → Secret RF</strong>. IPL zawsze pierwszy — gdy
          bariera naskórka jest nienaruszona, melanina jest celowana selektywnie bez ryzyka
          masywnych przegrzań.
        </p>
        <p>
          <strong>Odwrotna kolejność (RF → IPL) jest niebezpieczna:</strong> otwarte
          mikrokanały po nakłuciach „wciągają" wiązkę IPL (500–1200 nm) głęboko, do splotów
          naczyniowych i mieszków — ciężki rumień, nadpalenia i przedłużone stany ropne.
          Standard: 15–20 min IPL → 15 min chłodzenie/maska → FMRF.
        </p>
      </Section>

      <Section id="bezpieczenstwo" eyebrow="11" title="Bezpieczeństwo, przeciwwskazania, prewencja">
        <p>
          <strong>Przeciwwskazania bezwzględne:</strong> rozrusznik serca i inne aktywne
          implanty elektromagnetyczne, czynna opryszczka/zakażenia, ciężka immunosupresja
          (HIV w stadium z osłabieniem reparacji), nowotworowe osłabienia barier komórkowych.
        </p>
        <p>
          <strong>Standardowy przebieg:</strong> łagodny obrzęk i rumień 20–72 h; po
          agresywnych głowicach — drobne mikrostrupki (zakaz drapania!), osłona okluzyjna
          (Aquaphor/wazelina). Odstawienie alkoholu i aspiryny zmniejsza pozabiegowe sińce i
          przedłużony erythema.
        </p>
        <p>
          <strong>Fototypy IV–VI — protokół prewencji PIH:</strong>
        </p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>Bezwzględnie igły izolowane (punkt energii poniżej splotów melanocytów).</li>
          <li>Niskie poziomy mocy (&lt; Level 4), kompensacja długim czasem (~800 ms).</li>
          <li>
            Tygodnie przed zabiegiem — hydrochinon i/lub kwas traneksamowy w dawkach
            medycznych dla wyciszenia melanogenezy.
          </li>
        </ol>
      </Section>

      <Section id="podsumowanie" eyebrow="12" title="Podsumowanie">
        <p>
          Secret 2.0 to platforma łącząca bipolarną FMRF (2 MHz) i monopolarny SmartCure
          (4 MHz, do 45 W) z pełną kontrolą głębokości, czasu i mocy oraz pełnym wachlarzem
          głowic — od 25- i 64-pin (izolowane i nieizolowane, złocone) po kaniule
          jednoigłowe. Trójwymiarowa technika „Step-down", świadomy dobór izolacji igieł i
          dyscyplina parametrów przekładają się na bezpieczne efekty histologiczne: wzrost
          kolagenu, elastyny i HA utrzymujący się do 6 miesięcy po serii zabiegów — bez
          inwazyjnej chirurgii.
        </p>
        <p className="text-xs text-muted-foreground">
          Materiał edukacyjny dla profesjonalistów. Nie zastępuje kwalifikacji medycznej do
          zabiegu i indywidualnej oceny pacjenta.
        </p>
      </Section>

      <div className="border-t border-border/60 py-10">
        <Link
          to="/"
          className="text-sm uppercase tracking-[0.3em] text-primary hover:underline"
        >
          ← Powrót do katalogu urządzeń
        </Link>
      </div>
    </main>
  );
}
