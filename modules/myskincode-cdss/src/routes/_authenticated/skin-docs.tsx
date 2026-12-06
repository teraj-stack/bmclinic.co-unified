import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { DEVICE_TAGS, TREATMENT_TYPES } from "@/lib/skin-doc-filters";
import { getHighlightTerms, Highlight } from "@/lib/highlight";
import { searchSkinDocuments } from "@/lib/skin-docs.functions";


const SORT_KEYS = ["relevance", "created_desc", "created_asc", "name_asc", "name_desc"] as const;
const PAGE_SIZES = [10, 25, 50, 100] as const;

const skinDocsSearchSchema = z.object({
  q: fallback(z.string(), "").default(""),
  mode: fallback(z.enum(["and", "or"]), "and").default("and"),
  types: fallback(z.array(z.string()), []).default([]),
  devices: fallback(z.array(z.string()), []).default([]),
  sort: fallback(z.enum(SORT_KEYS), "created_desc").default("created_desc"),
  size: fallback(z.number().int().refine((n) => (PAGE_SIZES as readonly number[]).includes(n)), 10).default(10),
  page: fallback(z.number().int().min(1), 1).default(1),
});

export const Route = createFileRoute("/_authenticated/skin-docs")({
  validateSearch: zodValidator(skinDocsSearchSchema),
  component: SkinDocsPage,
});

interface DocRow {
  id: string;
  title: string;
  description: string | null;
  storage_path: string;
  file_name: string;
  mime_type: string | null;
  size_bytes: number | null;
  created_at: string;
}

const BUCKET = "skin-docs";
const MAX_SIZE = 20 * 1024 * 1024; // 20MB
const ALLOWED_EXTENSIONS = [
  "pdf",
  "doc",
  "docx",
  "txt",
  "md",
  "png",
  "jpg",
  "jpeg",
  "webp",
  "heic",
];
const ALLOWED_MIME_PREFIXES = ["image/"];
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "text/markdown",
]);

function getExt(name: string) {
  const i = name.lastIndexOf(".");
  return i >= 0 ? name.slice(i + 1).toLowerCase() : "";
}

function isAllowedFile(file: File) {
  const ext = getExt(file.name);
  if (ext && ALLOWED_EXTENSIONS.includes(ext)) return true;
  const type = (file.type || "").toLowerCase();
  if (ALLOWED_MIME_TYPES.has(type)) return true;
  if (ALLOWED_MIME_PREFIXES.some((p) => type.startsWith(p))) return true;
  return false;
}

function formatSize(b: number | null) {
  if (!b) return "—";
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / 1024 / 1024).toFixed(1)} MB`;
}

interface SelectedFile {
  id: string;
  file: File;
  error: string | null;
}

function SkinDocsPage() {
  const { user } = useAuth();
  const [docs, setDocs] = useState<DocRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selected, setSelected] = useState<SelectedFile[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  const [totalCount, setTotalCount] = useState<number | null>(null);
  const [searching, setSearching] = useState(false);

  type SortKey = (typeof SORT_KEYS)[number];
  // Hydrate from URL on first render so shared links restore state.
  const initialSearch = Route.useSearch();
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch.q);
  const [searchMode, setSearchMode] = useState<"and" | "or">(initialSearch.mode);
  const [activeTypes, setActiveTypes] = useState<string[]>(initialSearch.types);
  const [activeDevices, setActiveDevices] = useState<string[]>(initialSearch.devices);
  const [sortBy, setSortBy] = useState<SortKey>(initialSearch.sort);
  const [pageSize, setPageSize] = useState<number>(initialSearch.size);
  const [page, setPage] = useState<number>(initialSearch.page);

  const navigate = useNavigate({ from: Route.fullPath });

  // Reset to page 1 whenever the result set or its ordering changes.
  useEffect(() => {
    setPage(1);
  }, [searchQuery, searchMode, activeTypes, activeDevices, sortBy, pageSize]);

  // Mirror state to the URL (omit defaults to keep links short and clean).
  useEffect(() => {
    void navigate({
      search: () => {
        const next: Record<string, unknown> = {};
        const q = searchQuery.trim();
        if (q) next.q = q;
        if (searchMode !== "and") next.mode = searchMode;
        if (activeTypes.length) next.types = activeTypes;
        if (activeDevices.length) next.devices = activeDevices;
        if (sortBy !== "created_desc") next.sort = sortBy;
        if (pageSize !== 10) next.size = pageSize;
        if (page !== 1) next.page = page;
        return next as never;
      },
      replace: true,
    });
  }, [navigate, searchQuery, searchMode, activeTypes, activeDevices, sortBy, pageSize, page]);

  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const fallbackTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  const tryExecCopy = (url: string): boolean => {
    try {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.left = "0";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, url.length);
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  };

  const handleCopyLink = async () => {
    const url = window.location.href;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        toast.success("Skopiowano link do wyników");
        return;
      }
      throw new Error("clipboard-unavailable");
    } catch {
      if (tryExecCopy(url)) {
        toast.success("Skopiowano link do wyników");
        return;
      }
      setFallbackUrl(url);
      toast.error("Nie udało się skopiować automatycznie", {
        description: "Skopiuj link ręcznie z okna, które się otworzyło.",
      });
    }
  };

  const handleFallbackCopy = () => {
    if (!fallbackUrl) return;
    const ta = fallbackTextareaRef.current;
    if (ta) {
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, fallbackUrl.length);
    }
    if (tryExecCopy(fallbackUrl)) {
      toast.success("Skopiowano link do wyników");
      setFallbackUrl(null);
    } else {
      toast.error("Nadal nie udało się skopiować — użyj Ctrl/Cmd+C");
    }
  };

  const [isResetting, setIsResetting] = useState(false);

  const handleResetDefaults = () => {
    setConfirmState({
      title: "Przywrócić stronę główną?",
      description:
        "Wyszukiwanie, tryb dopasowania, filtry typu i urządzeń, sortowanie oraz paginacja zostaną zresetowane do wartości domyślnych.",
      confirmLabel: "Przywróć",
      onConfirm: () => {
        setIsResetting(true);
        // Subtelne opóźnienie, aby użytkownik zauważył animację resetu.
        window.setTimeout(() => {
          setSearchQuery("");
          setSearchMode("and");
          setActiveTypes([]);
          setActiveDevices([]);
          setSortBy("created_desc");
          setPageSize(10);
          setPage(1);
          toast.success("Przywrócono domyślny widok");
          window.setTimeout(() => setIsResetting(false), 250);
        }, 350);
      },
    });
  };






  const toggleId = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    id: string,
  ) =>
    setter((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const filtersActive =
    searchQuery.trim().length > 0 || activeTypes.length > 0 || activeDevices.length > 0;

  const searchDocsFn = useServerFn(searchSkinDocuments);
  // Unified highlight: tokens from the free-text query PLUS the keyword set
  // behind every active treatment-type and device filter. This mirrors the
  // server's match logic (search AND (typeOR) AND (deviceOR)) so the user
  // sees a <mark> on every term the backend actually scored against —
  // whether it came from a phrase word or from a filter chip.
  const highlightTerms = useMemo(() => {
    const fromSearch = getHighlightTerms(searchQuery);
    const fromTypes = activeTypes.flatMap(
      (id) => TREATMENT_TYPES.find((t) => t.id === id)?.keywords ?? [],
    );
    const fromDevices = activeDevices.flatMap(
      (id) => DEVICE_TAGS.find((d) => d.id === id)?.keywords ?? [],
    );
    return getHighlightTerms(
      [...fromSearch, ...fromTypes, ...fromDevices].join(" "),
    );
  }, [searchQuery, activeTypes, activeDevices]);

  // Relevance score: count substring hits across title (×3), file_name (×2),
  // description (×1) for every highlight term. With no terms, score is 0 and
  // we fall back to created_at desc to keep order stable.
  const scoreDoc = (d: DocRow, terms: string[]): number => {
    if (terms.length === 0) return 0;
    const t = d.title.toLowerCase();
    const f = d.file_name.toLowerCase();
    const desc = (d.description ?? "").toLowerCase();
    let s = 0;
    for (const term of terms) {
      const q = term.toLowerCase();
      if (!q) continue;
      const count = (haystack: string) => {
        if (!haystack) return 0;
        let n = 0;
        let i = 0;
        while ((i = haystack.indexOf(q, i)) !== -1) {
          n++;
          i += q.length;
        }
        return n;
      };
      s += count(t) * 3 + count(f) * 2 + count(desc);
    }
    return s;
  };

  const sortedDocs = useMemo(() => {
    const arr = [...docs];
    const collator = new Intl.Collator("pl", { sensitivity: "base", numeric: true });
    switch (sortBy) {
      case "relevance": {
        const cache = new Map<string, number>();
        const sc = (d: DocRow) => {
          let v = cache.get(d.id);
          if (v === undefined) {
            v = scoreDoc(d, highlightTerms);
            cache.set(d.id, v);
          }
          return v;
        };
        arr.sort((a, b) => {
          const diff = sc(b) - sc(a);
          if (diff !== 0) return diff;
          return b.created_at.localeCompare(a.created_at);
        });
        break;
      }
      case "created_asc":
        arr.sort((a, b) => a.created_at.localeCompare(b.created_at));
        break;
      case "created_desc":
        arr.sort((a, b) => b.created_at.localeCompare(a.created_at));
        break;
      case "name_asc":
        arr.sort((a, b) => collator.compare(a.file_name, b.file_name));
        break;
      case "name_desc":
        arr.sort((a, b) => collator.compare(b.file_name, a.file_name));
        break;
    }
    return arr;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [docs, sortBy, highlightTerms]);


  const ALLOWED_LABEL = "PDF, DOC, DOCX, TXT, MD, PNG, JPG, JPEG, WEBP, HEIC";




  const validateFile = (f: File): string | null => {
    const ext = getExt(f.name);
    const extLabel = ext ? `.${ext}` : "bez rozszerzenia";
    const typeLabel = f.type || "nieznany typ MIME";
    if (f.size === 0) {
      return `Plik jest pusty (0 B). Wymagany rozmiar: 1 B – 20 MB. Dozwolone formaty: ${ALLOWED_LABEL}.`;
    }
    if (f.size > MAX_SIZE) {
      return `${formatSize(f.size)} przekracza limit 20 MB (maks. ${formatSize(MAX_SIZE)}). Zmniejsz plik lub podziel go na mniejsze części.`;
    }
    if (!isAllowedFile(f)) {
      return `Nieobsługiwany format: ${extLabel} (${typeLabel}). Limit: 20 MB / plik. Dozwolone formaty: ${ALLOWED_LABEL}.`;
    }
    return null;
  };

  const handleFileChange = () => {
    const incoming = Array.from(fileRef.current?.files ?? []);
    if (incoming.length === 0) return;
    setSelected((prev) => {
      const dedup = [...prev];
      for (const f of incoming) {
        const exists = dedup.some(
          (s) => s.file.name === f.name && s.file.size === f.size && s.file.lastModified === f.lastModified
        );
        if (!exists) {
          dedup.push({ id: crypto.randomUUID(), file: f, error: validateFile(f) });
        }
      }
      return dedup;
    });
    if (fileRef.current) fileRef.current.value = "";
  };

  const [confirmState, setConfirmState] = useState<{
    title: string;
    description: string;
    confirmLabel: string;
    onConfirm: () => void | Promise<void>;
  } | null>(null);

  const removeSelected = (id: string) => {
    const item = selected.find((s) => s.id === id);
    if (!item) return;
    setConfirmState({
      title: "Usunąć plik z listy?",
      description: `"${item.file.name}" zostanie usunięty z listy do wysłania. Możesz go ponownie wybrać przez pole "Pliki".`,
      confirmLabel: "Usuń",
      onConfirm: () => {
        setSelected((prev) => prev.filter((s) => s.id !== id));
        toast.success(`Usunięto "${item.file.name}" z listy`);
      },
    });
  };

  const clearSelected = () => {
    if (selected.length === 0) return;
    setConfirmState({
      title: selected.length === 1 ? "Usunąć plik z listy?" : "Wyczyścić listę plików?",
      description:
        selected.length === 1
          ? `"${selected[0].file.name}" zostanie usunięty z listy do wysłania.`
          : `Wszystkie ${selected.length} plików zostanie usunięte z listy do wysłania.`,
      confirmLabel: selected.length === 1 ? "Usuń" : "Wyczyść",
      onConfirm: () => {
        setSelected([]);
        toast.success("Lista plików wyczyszczona");
      },
    });
  };

  const errorCount = selected.filter((s) => s.error).length;
  const validCount = selected.length - errorCount;

  const refreshTotal = async () => {
    const { count } = await supabase
      .from("skin_documents")
      .select("id", { count: "exact", head: true });
    setTotalCount(count ?? 0);
  };

  const runSearch = async (opts?: { showSpinner?: boolean }) => {
    if (opts?.showSpinner ?? false) setSearching(true);
    try {
      const rows = await searchDocsFn({
        data: {
          search: searchQuery,
          searchMode,
          treatmentTypeIds: activeTypes,
          deviceIds: activeDevices,
          limit: 200,
        },
      });
      setDocs(rows as DocRow[]);
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Nie udało się wczytać dokumentów");
    } finally {
      setLoading(false);
      setSearching(false);
    }
  };

  // Initial load + reload whenever filters change (debounced).
  useEffect(() => {
    const t = setTimeout(() => {
      void runSearch({ showSpinner: filtersActive });
    }, filtersActive ? 250 : 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, searchMode, activeTypes, activeDevices]);

  useEffect(() => {
    void refreshTotal();
  }, []);

  const load = () => {
    void runSearch();
    void refreshTotal();
  };


  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (selected.length === 0) {
      toast.error("Wybierz przynajmniej jeden plik");
      return;
    }
    if (errorCount > 0) {
      toast.error(
        `${errorCount} ${errorCount === 1 ? "plik nie spełnia" : "plików nie spełnia"} walidacji — usuń je z listy lub popraw.`
      );
      return;
    }
    const files = selected.map((s) => s.file);
    const baseTitle = title.trim();
    const desc = description.trim() || null;
    try {
      setUploading(true);
      let ok = 0;
      let failed = 0;
      for (const file of files) {
        const ext = file.name.includes(".") ? file.name.split(".").pop() : "";
        const objectName = `${user.id}/${crypto.randomUUID()}${ext ? "." + ext : ""}`;
        const fileTitle =
          files.length === 1
            ? baseTitle || file.name
            : baseTitle
              ? `${baseTitle} — ${file.name}`
              : file.name;
        const { error: upErr } = await supabase.storage
          .from(BUCKET)
          .upload(objectName, file, {
            contentType: file.type || "application/octet-stream",
            upsert: false,
          });
        if (upErr) {
          console.error(upErr);
          failed++;
          continue;
        }
        const { error: insErr } = await supabase.from("skin_documents").insert({
          owner_id: user.id,
          title: fileTitle,
          description: desc,
          storage_path: objectName,
          file_name: file.name,
          mime_type: file.type || null,
          size_bytes: file.size,
        });
        if (insErr) {
          await supabase.storage.from(BUCKET).remove([objectName]);
          console.error(insErr);
          failed++;
          continue;
        }
        ok++;
      }
      if (ok > 0) toast.success(`Wgrano ${ok} ${ok === 1 ? "plik" : "plików"}`);
      if (failed > 0) toast.error(`Nie udało się wgrać ${failed} plików`);
      setTitle("");
      setDescription("");
      if (fileRef.current) fileRef.current.value = "";
      setSelected([]);
      load();
    } catch (err: unknown) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Nie udało się wgrać plików");
    } finally {
      setUploading(false);
    }
  };

  const handleDownload = async (doc: DocRow) => {
    const { data, error } = await supabase.storage
      .from(BUCKET)
      .createSignedUrl(doc.storage_path, 60, { download: doc.file_name });
    if (error || !data?.signedUrl) {
      toast.error("Nie udało się pobrać pliku");
      return;
    }
    window.open(data.signedUrl, "_blank");
  };

  const retryingRef = useRef<Set<string>>(new Set());

  const performDelete = async (
    doc: DocRow,
    opts?: { toastId?: string | number; isRetry?: boolean }
  ) => {
    const toastId = opts?.toastId;
    if (opts?.isRetry) {
      if (retryingRef.current.has(doc.id)) return;
      retryingRef.current.add(doc.id);
      if (toastId !== undefined) {
        toast.loading(`Ponowna próba usuwania "${doc.title}"…`, { id: toastId });
      }
    }

    const errorToast = (title: string, description?: string) => {
      toast.error(title, {
        id: toastId,
        description,
        action: {
          label: "Spróbuj ponownie",
          onClick: (e) => {
            if (retryingRef.current.has(doc.id)) {
              e?.preventDefault?.();
              return;
            }
            const newId = toastId ?? `del-${doc.id}-${Date.now()}`;
            performDelete(doc, { toastId: newId, isRetry: true });
          },
        },
      });
    };

    try {
      const { error: sErr } = await supabase.storage.from(BUCKET).remove([doc.storage_path]);
      if (sErr) {
        errorToast(`Błąd usuwania pliku "${doc.title}"`, sErr.message);
        return;
      }
      const { error: dErr } = await supabase.from("skin_documents").delete().eq("id", doc.id);
      if (dErr) {
        errorToast(`Błąd usuwania wpisu "${doc.title}"`, dErr.message);
        return;
      }
      toast.success("Dokument usunięty", { id: toastId });
      setDocs((d) => d.filter((x) => x.id !== doc.id));
      setTotalCount((n) => (n == null ? n : Math.max(0, n - 1)));
    } catch (err) {
      console.error(err);
      errorToast(
        err instanceof Error ? `Nie udało się usunąć: ${err.message}` : "Nie udało się usunąć"
      );
    } finally {
      if (opts?.isRetry) retryingRef.current.delete(doc.id);
    }
  };

  const handleDelete = (doc: DocRow) => {
    setConfirmState({
      title: "Usunąć dokument?",
      description: `Dokument "${doc.title}" zostanie trwale usunięty z bazy wiedzy.`,
      confirmLabel: "Usuń",
      onConfirm: () => performDelete(doc),
    });
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 pb-32">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl gold-gradient">Opisy skóry</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Prywatna biblioteka dokumentów — widoczna wyłącznie dla Ciebie. Pomaga ustalać parametry protokołów.
          </p>
        </div>
        <Link
          to="/visits"
          className="rounded-md border border-border px-3 py-2 text-xs text-muted-foreground hover:text-primary"
        >
          ← Wizyty
        </Link>
      </div>

      <form
        onSubmit={handleUpload}
        className="mt-6 rounded-lg border border-border bg-card p-4 space-y-3"
      >
        <div>
          <label className="text-xs uppercase tracking-wide text-muted-foreground">Tytuł</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="np. Skóra trądzikowa — fototyp III"
            className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-wide text-muted-foreground">
            Opis (opcjonalnie)
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-wide text-muted-foreground">
            Pliki (opis urządzenia + zdjęcia, do 20 MB każdy)
          </label>
          <input
            ref={fileRef}
            type="file"
            multiple
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx,.txt,.md,.png,.jpg,.jpeg,.webp,.heic"
            aria-invalid={errorCount > 0}
            aria-describedby={errorCount > 0 ? "file-errors-summary" : undefined}
            className={`mt-1 block w-full text-sm text-muted-foreground file:mr-3 file:rounded-md file:border-0 file:bg-primary file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-primary-foreground ${
              errorCount > 0 ? "ring-1 ring-destructive rounded-md" : ""
            }`}
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Możesz wybierać pliki wielokrotnie — będą dopisywane do listy poniżej. Usuń pojedyncze pozycje przed wysłaniem.
          </p>

          {selected.length > 0 && (
            <div className="mt-3 rounded-md border border-border bg-background/40">
              <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2 text-xs">
                <span className="text-muted-foreground">
                  Wybrane pliki: <span className="text-foreground">{selected.length}</span>
                  {errorCount > 0 && (
                    <span className="ml-2 text-destructive">
                      ({errorCount} z błędem, {validCount} gotowych)
                    </span>
                  )}
                </span>
                <button
                  type="button"
                  onClick={clearSelected}
                  className="rounded-md border border-border px-2 py-1 text-[11px] text-muted-foreground hover:text-destructive hover:border-destructive/40"
                >
                  Wyczyść wszystkie
                </button>
              </div>
              <ul className="divide-y divide-border">
                {selected.map((s) => (
                  <li key={s.id} className="flex items-start justify-between gap-3 px-3 py-2 text-xs">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-medium text-foreground">{s.file.name}</span>
                        <span className="shrink-0 text-muted-foreground">
                          {formatSize(s.file.size)}
                        </span>
                        {s.error ? (
                          <span className="shrink-0 rounded-sm bg-destructive/15 px-1.5 py-0.5 text-[10px] font-medium text-destructive">
                            BŁĄD
                          </span>
                        ) : (
                          <span className="shrink-0 rounded-sm bg-primary/15 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                            OK
                          </span>
                        )}
                      </div>
                      {s.error && (
                        <p className="mt-1 text-destructive" role="alert">
                          {s.error}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeSelected(s.id)}
                      aria-label={`Usuń ${s.file.name} z listy`}
                      className="shrink-0 rounded-md border border-border px-2 py-1 text-[11px] text-muted-foreground hover:text-destructive hover:border-destructive/40"
                    >
                      Usuń
                    </button>
                  </li>
                ))}
              </ul>
              {errorCount > 0 && (
                <div
                  id="file-errors-summary"
                  className="border-t border-border px-3 py-2 text-[11px] text-muted-foreground"
                >
                  Limit: 20 MB / plik. Dozwolone formaty: {ALLOWED_LABEL}.
                </div>
              )}
            </div>
          )}
        </div>
        <button
          type="submit"
          disabled={uploading || selected.length === 0 || errorCount > 0}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          {uploading
            ? "Wgrywanie…"
            : validCount > 0
              ? `Dodaj do bazy wiedzy (${validCount})`
              : "Dodaj do bazy wiedzy"}
        </button>
      </form>

      <div className="mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-lg">Moje dokumenty</h2>
          {!loading && (totalCount ?? 0) > 0 && (
            <span className="text-xs text-muted-foreground">
              {searching
                ? "Szukam…"
                : filtersActive
                  ? `${docs.length} z ${totalCount ?? docs.length}`
                  : `${totalCount ?? docs.length} dokumentów`}
            </span>
          )}
        </div>

        {!loading && (totalCount ?? 0) > 0 && (
          <fieldset
            disabled={isResetting}
            aria-busy={isResetting}
            className="mt-3 min-w-0 space-y-3 rounded-lg border border-border bg-card p-3 disabled:cursor-wait"
          >
            <div>
              <label htmlFor="docs-search" className="sr-only">
                Szukaj po nazwie lub opisie
              </label>
              <input
                id="docs-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Szukaj po nazwie, opisie lub nazwie pliku…"
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
              />
              {(() => {
                const tokens = searchQuery.trim().split(/\s+/).filter(Boolean);
                const multi = tokens.length > 1;
                return (
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                    <span>Dopasowanie frazy:</span>
                    <div
                      role="radiogroup"
                      aria-label="Tryb dopasowania frazy"
                      className="inline-flex overflow-hidden rounded-md border border-border"
                    >
                      {(["and", "or"] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          role="radio"
                          aria-checked={searchMode === m}
                          onClick={() => setSearchMode(m)}
                          className={`px-2 py-1 text-[11px] font-medium transition ${
                            searchMode === m
                              ? "bg-primary/15 text-primary"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {m === "and" ? "Wszystkie słowa (AND)" : "Dowolne słowo (OR)"}
                        </button>
                      ))}
                    </div>
                    {multi && (
                      <span className="basis-full sm:basis-auto sm:ml-auto">
                        {searchMode === "and"
                          ? "Każde słowo musi wystąpić — wszystkie trafienia są podświetlane."
                          : "Wystarczy jedno trafienie — podświetlane jest każde słowo, które wystąpi."}
                      </span>
                    )}
                  </div>
                );
              })()}
            </div>

            <div>
              <div className="text-[11px] uppercase tracking-wide text-muted-foreground">
                Typ zabiegu
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {TREATMENT_TYPES.map((t) => {
                  const active = activeTypes.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => toggleId(setActiveTypes, t.id)}
                      aria-pressed={active}
                      className={`rounded-full border px-2.5 py-1 text-xs transition ${
                        active
                          ? "border-primary bg-primary/15 text-primary"
                          : "border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-[11px] uppercase tracking-wide text-muted-foreground">
                Urządzenie
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {DEVICE_TAGS.map((d) => {
                  const active = activeDevices.includes(d.id);
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => toggleId(setActiveDevices, d.id)}
                      aria-pressed={active}
                      className={`rounded-full border px-2.5 py-1 text-xs transition ${
                        active
                          ? "border-primary bg-primary/15 text-primary"
                          : "border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {filtersActive && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveTypes([]);
                    setActiveDevices([]);
                  }}
                  className="rounded-md border border-border px-2 py-1 text-[11px] text-muted-foreground hover:text-foreground"
                >
                  Wyczyść filtry
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3 text-[11px] text-muted-foreground">
              <label htmlFor="docs-sort">Sortuj:</label>
              <select
                id="docs-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="rounded-md border border-border bg-background px-2 py-1 text-[11px] text-foreground"
              >
                <option value="relevance" disabled={highlightTerms.length === 0}>
                  Trafność{highlightTerms.length === 0 ? " (wpisz frazę lub wybierz filtr)" : ""}
                </option>
                <option value="created_desc">Data dodania — od najnowszych</option>
                <option value="created_asc">Data dodania — od najstarszych</option>
                <option value="name_asc">Nazwa pliku — A→Z</option>
                <option value="name_desc">Nazwa pliku — Z→A</option>
              </select>
              <button
                type="button"
                onClick={handleCopyLink}
                title="Skopiuj adres URL z aktualnymi filtrami, sortowaniem i stroną"
                className="ml-auto rounded-md border border-border px-2 py-1 text-[11px] text-foreground hover:bg-muted"
              >
                Kopiuj link
              </button>
              <button
                type="button"
                onClick={handleResetDefaults}
                disabled={isResetting}
                title="Zresetuj wyszukiwanie, filtry, sortowanie i paginację do domyślnych"
                aria-busy={isResetting}
                className="inline-flex items-center gap-1.5 rounded-md border border-border px-2 py-1 text-[11px] text-foreground hover:bg-muted disabled:opacity-60"
              >
                {isResetting && (
                  <span
                    aria-hidden="true"
                    className="inline-block h-3 w-3 animate-spin rounded-full border border-current border-t-transparent"
                  />
                )}
                {isResetting ? "Przywracanie…" : "Przywróć stronę główną"}
              </button>
            </div>
          </fieldset>
        )}

        <fieldset
          disabled={isResetting}
          aria-busy={isResetting}
          className={`relative min-w-0 border-0 p-0 m-0 transition-opacity duration-300 disabled:cursor-wait ${isResetting ? "opacity-40" : "opacity-100"}`}
        >
          {isResetting && (
            <div
              role="status"
              aria-live="assertive"
              className="absolute inset-0 z-20 flex items-start justify-center bg-background/70 backdrop-blur-sm animate-fade-in"
            >
              <div className="mt-10 flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground shadow-lg">
                <span
                  aria-hidden="true"
                  className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                />
                Resetowanie…
              </div>
            </div>
          )}
        {loading ? (
          <p className="mt-6 text-center text-sm text-muted-foreground">Ładowanie…</p>
        ) : (totalCount ?? 0) === 0 ? (
          <p className="mt-6 text-center text-sm text-muted-foreground">Brak dokumentów.</p>
        ) : docs.length === 0 ? (
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Brak dokumentów pasujących do filtrów.
          </p>
        ) : (
          (() => {
            const total = sortedDocs.length;
            const totalPages = Math.max(1, Math.ceil(total / pageSize));
            const safePage = Math.min(page, totalPages);
            const start = (safePage - 1) * pageSize;
            const end = Math.min(start + pageSize, total);
            const pageDocs = sortedDocs.slice(start, end);
            return (
              <>
                <ul className="mt-3 space-y-2">
                  {pageDocs.map((d) => (
                    <li
                      key={d.id}
                      className="rounded-lg border border-border bg-card px-4 py-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="truncate font-medium text-foreground">
                            <Highlight text={d.title} terms={highlightTerms} />
                          </div>
                          <div className="mt-0.5 truncate text-xs text-muted-foreground">
                            <Highlight text={d.file_name} terms={highlightTerms} /> ·{" "}
                            {formatSize(d.size_bytes)} ·{" "}
                            {new Date(d.created_at).toLocaleString("pl-PL")}
                          </div>
                          {d.description && (
                            <p className="mt-2 whitespace-pre-wrap text-xs text-foreground/80">
                              <Highlight text={d.description} terms={highlightTerms} />
                            </p>
                          )}
                        </div>

                        <div className="flex shrink-0 gap-2">
                          <button
                            onClick={() => handleDownload(d)}
                            className="rounded-md border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20"
                          >
                            Pobierz
                          </button>
                          <button
                            onClick={() => handleDelete(d)}
                            className="rounded-md border border-destructive/40 px-3 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/10"
                          >
                            Usuń
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <nav
                  aria-label="Paginacja dokumentów"
                  className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground"
                >
                  <div>
                    {total === 0
                      ? "0 dokumentów"
                      : `${start + 1}–${end} z ${total}`}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <label htmlFor="docs-page-size">Na stronę:</label>
                    <select
                      id="docs-page-size"
                      value={pageSize}
                      onChange={(e) => setPageSize(Number(e.target.value))}
                      className="rounded-md border border-border bg-background px-2 py-1 text-xs text-foreground"
                    >
                      {[10, 25, 50, 100].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setPage(1)}
                        disabled={safePage <= 1}
                        className="rounded-md border border-border px-2 py-1 text-xs text-foreground disabled:cursor-not-allowed disabled:opacity-40 hover:bg-muted"
                        aria-label="Pierwsza strona"
                      >
                        «
                      </button>
                      <button
                        type="button"
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={safePage <= 1}
                        className="rounded-md border border-border px-2 py-1 text-xs text-foreground disabled:cursor-not-allowed disabled:opacity-40 hover:bg-muted"
                        aria-label="Poprzednia strona"
                      >
                        ‹
                      </button>
                      <span className="px-2" aria-live="polite">
                        Strona {safePage} z {totalPages}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        disabled={safePage >= totalPages}
                        className="rounded-md border border-border px-2 py-1 text-xs text-foreground disabled:cursor-not-allowed disabled:opacity-40 hover:bg-muted"
                        aria-label="Następna strona"
                      >
                        ›
                      </button>
                      <button
                        type="button"
                        onClick={() => setPage(totalPages)}
                        disabled={safePage >= totalPages}
                        className="rounded-md border border-border px-2 py-1 text-xs text-foreground disabled:cursor-not-allowed disabled:opacity-40 hover:bg-muted"
                        aria-label="Ostatnia strona"
                      >
                        »
                      </button>
                    </div>
                    </div>
                </nav>
              </>
            );
          })()
        )}
        </fieldset>
      </div>


      {confirmState && (
        <ConfirmDialog
          title={confirmState.title}
          description={confirmState.description}
          confirmLabel={confirmState.confirmLabel}
          onCancel={() => setConfirmState(null)}
          onConfirm={async () => {
            const fn = confirmState.onConfirm;
            setConfirmState(null);
            try {
              await fn();
            } catch (err) {
              console.error(err);
              toast.error(
                err instanceof Error ? `Nie udało się usunąć: ${err.message}` : "Nie udało się usunąć"
              );
            }
          }}
        />
      )}

      {fallbackUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="copy-fallback-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setFallbackUrl(null);
          }}
        >
          <div className="w-full max-w-lg rounded-lg border border-border bg-background p-5 shadow-lg">
            <h2 id="copy-fallback-title" className="text-base font-semibold text-foreground">
              Skopiuj link ręcznie
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Przeglądarka zablokowała automatyczne kopiowanie. Zaznacz tekst i naciśnij Ctrl/Cmd+C.
            </p>
            <textarea
              ref={fallbackTextareaRef}
              readOnly
              value={fallbackUrl}
              onFocus={(e) => e.currentTarget.select()}
              autoFocus
              rows={3}
              className="mt-3 w-full resize-none rounded-md border border-border bg-muted/30 p-2 font-mono text-xs text-foreground"
            />
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setFallbackUrl(null)}
                className="rounded-md border border-border px-3 py-1.5 text-sm text-foreground hover:bg-muted"
              >
                Zamknij
              </button>
              <button
                type="button"
                onClick={handleFallbackCopy}
                className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Spróbuj skopiować
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function ConfirmDialog({
  title,
  description,
  confirmLabel,
  onCancel,
  onConfirm,
}: {
  title: string;
  description: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    cancelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
      aria-describedby="confirm-desc"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 px-4 backdrop-blur-sm"
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-lg border border-border bg-card p-5 shadow-lg"
      >
        <h3 id="confirm-title" className="font-display text-base text-foreground">
          {title}
        </h3>
        <p id="confirm-desc" className="mt-2 text-sm text-muted-foreground">
          {description}
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            className="rounded-md border border-border px-3 py-1.5 text-sm text-foreground hover:bg-muted"
          >
            Anuluj
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-md bg-destructive px-3 py-1.5 text-sm font-medium text-destructive-foreground hover:opacity-90"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
