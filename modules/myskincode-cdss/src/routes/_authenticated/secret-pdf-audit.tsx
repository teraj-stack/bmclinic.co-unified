import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/_authenticated/secret-pdf-audit")({
  component: SecretPdfAuditPage,
});

type AuditRow = {
  id: string;
  created_at: string;
  user_id: string | null;
  admin_check: "ok" | "forbidden" | "unknown" | "skipped";
  bucket: string;
  object_path: string;
  success: boolean;
  error_code: string | null;
  ip_address: string | null;
  user_agent: string | null;
};

type Filters = {
  userId: string;
  bucket: string;
  success: "all" | "true" | "false";
  adminCheck: "all" | "ok" | "forbidden" | "unknown" | "skipped";
  errorCode: string;
  from: string; // YYYY-MM-DD
  to: string;   // YYYY-MM-DD
};

const PAGE_SIZE = 100;

async function fetchAudit(filters: Filters): Promise<AuditRow[]> {
  let q = supabase
    .from("secret_pdf_audit_log")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(PAGE_SIZE);

  const userId = filters.userId.trim();
  if (userId) q = q.eq("user_id", userId);

  const bucket = filters.bucket.trim();
  if (bucket) q = q.eq("bucket", bucket);

  if (filters.success !== "all") q = q.eq("success", filters.success === "true");
  if (filters.adminCheck !== "all") q = q.eq("admin_check", filters.adminCheck);

  const errorCode = filters.errorCode.trim();
  if (errorCode) {
    if (errorCode === "__null__") q = q.is("error_code", null);
    else q = q.eq("error_code", errorCode);
  }

  if (filters.from) q = q.gte("created_at", new Date(filters.from + "T00:00:00").toISOString());
  if (filters.to) q = q.lte("created_at", new Date(filters.to + "T23:59:59.999").toISOString());

  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return (data ?? []) as AuditRow[];
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("pl-PL", { hour12: false });
}

function SecretPdfAuditPage() {
  const { isAdmin } = useAuth();
  const [filters, setFilters] = useState<Filters>({
    userId: "",
    bucket: "",
    success: "all",
    adminCheck: "all",
    errorCode: "",
    from: "",
    to: "",
  });
  const [applied, setApplied] = useState<Filters>(filters);

  const query = useQuery({
    queryKey: ["secret-pdf-audit", applied],
    queryFn: () => fetchAudit(applied),
    enabled: isAdmin,
  });

  const summary = useMemo(() => {
    const rows = query.data ?? [];
    return {
      total: rows.length,
      ok: rows.filter((r) => r.success).length,
      fail: rows.filter((r) => !r.success).length,
    };
  }, [query.data]);

  if (!isAdmin) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-12">
        <p className="text-sm text-muted-foreground">Dostęp tylko dla administratora.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 pb-32">
      <h1 className="font-display text-2xl gold-gradient">Audyt — Signed URL (secret_pdf_audit_log)</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Każde żądanie podpisanego URL do chronionego PDF. Maks. {PAGE_SIZE} ostatnich wpisów po filtrze. Tokeny nie są logowane.
      </p>

      <form
        className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
        onSubmit={(e) => {
          e.preventDefault();
          setApplied(filters);
        }}
      >
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          <span>user_id</span>
          <input
            type="text"
            value={filters.userId}
            onChange={(e) => setFilters({ ...filters, userId: e.target.value })}
            placeholder="uuid"
            className="rounded-md border border-border/60 bg-background px-3 py-2 text-sm font-mono"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          <span>bucket</span>
          <input
            type="text"
            value={filters.bucket}
            onChange={(e) => setFilters({ ...filters, bucket: e.target.value })}
            placeholder="secret-docs"
            className="rounded-md border border-border/60 bg-background px-3 py-2 text-sm"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          <span>success</span>
          <select
            value={filters.success}
            onChange={(e) => setFilters({ ...filters, success: e.target.value as Filters["success"] })}
            className="rounded-md border border-border/60 bg-background px-3 py-2 text-sm"
          >
            <option value="all">wszystkie</option>
            <option value="true">tylko sukces</option>
            <option value="false">tylko błędy</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          <span>admin_check</span>
          <select
            value={filters.adminCheck}
            onChange={(e) => setFilters({ ...filters, adminCheck: e.target.value as Filters["adminCheck"] })}
            className="rounded-md border border-border/60 bg-background px-3 py-2 text-sm"
          >
            <option value="all">wszystkie</option>
            <option value="ok">ok</option>
            <option value="forbidden">forbidden (zabronione)</option>
            <option value="unknown">unknown</option>
            <option value="skipped">skipped (non-admin)</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          <span>error_code</span>
          <select
            value={filters.errorCode}
            onChange={(e) => setFilters({ ...filters, errorCode: e.target.value })}
            className="rounded-md border border-border/60 bg-background px-3 py-2 text-sm font-mono"
          >
            <option value="">wszystkie</option>
            <option value="__null__">(brak — sukces)</option>
            <option value="ADMIN_GUARD_FORBIDDEN">ADMIN_GUARD_FORBIDDEN</option>
            <option value="ADMIN_GUARD_UNKNOWN">ADMIN_GUARD_UNKNOWN</option>
            <option value="SIGNED_URL_FAILED">SIGNED_URL_FAILED</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          <span>od</span>
          <input
            type="date"
            value={filters.from}
            onChange={(e) => setFilters({ ...filters, from: e.target.value })}
            className="rounded-md border border-border/60 bg-background px-3 py-2 text-sm"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          <span>do</span>
          <input
            type="date"
            value={filters.to}
            onChange={(e) => setFilters({ ...filters, to: e.target.value })}
            className="rounded-md border border-border/60 bg-background px-3 py-2 text-sm"
          />
        </label>
        <div className="flex items-end gap-2 sm:col-span-2 lg:col-span-5">
          <button
            type="submit"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Zastosuj
          </button>
          <button
            type="button"
            onClick={() => {
              const empty: Filters = { userId: "", bucket: "", success: "all", adminCheck: "all", errorCode: "", from: "", to: "" };
              setFilters(empty);
              setApplied(empty);
            }}
            className="rounded-md border border-border/60 px-4 py-2 text-sm text-muted-foreground hover:text-primary"
          >
            Wyczyść
          </button>
          <span className="ml-auto text-xs text-muted-foreground">
            {query.isFetching ? "Ładowanie…" : `${summary.total} wpisów · ${summary.ok} OK · ${summary.fail} błędów`}
          </span>
        </div>
      </form>

      {query.isError && (
        <p className="mt-4 rounded-md border border-red-500/40 bg-red-500/5 p-3 text-sm text-red-300">
          {(query.error as Error).message}
        </p>
      )}

      <div className="mt-6 overflow-auto rounded-md border border-border/60">
        <table className="w-full min-w-[1100px] text-xs">
          <thead className="bg-card/40 text-left uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-3 py-2">Czas</th>
              <th className="px-3 py-2">user_id</th>
              <th className="px-3 py-2">admin</th>
              <th className="px-3 py-2">bucket</th>
              <th className="px-3 py-2">object_path</th>
              <th className="px-3 py-2">success</th>
              <th className="px-3 py-2">error_code</th>
              <th className="px-3 py-2">ip</th>
              <th className="px-3 py-2">user_agent</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40">
            {(query.data ?? []).map((r) => (
              <tr key={r.id} className={r.success ? "" : "bg-red-500/5"}>
                <td className="whitespace-nowrap px-3 py-2 font-mono">{formatDate(r.created_at)}</td>
                <td className="px-3 py-2 font-mono break-all">{r.user_id ?? "—"}</td>
                <td className="px-3 py-2">
                  <span
                    className={
                      r.admin_check === "ok"
                        ? "rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-300"
                        : r.admin_check === "skipped"
                          ? "rounded bg-sky-500/10 px-2 py-0.5 text-sky-300"
                          : r.admin_check === "forbidden"
                            ? "rounded bg-amber-500/10 px-2 py-0.5 text-amber-300"
                            : "rounded bg-red-500/10 px-2 py-0.5 text-red-300"
                    }
                  >
                    {r.admin_check}
                  </span>
                </td>
                <td className="px-3 py-2">{r.bucket}</td>
                <td className="px-3 py-2 break-all">{r.object_path}</td>
                <td className="px-3 py-2">{r.success ? "✓" : "✗"}</td>
                <td className="px-3 py-2 font-mono">{r.error_code ?? "—"}</td>
                <td className="px-3 py-2 font-mono">{r.ip_address ?? "—"}</td>
                <td className="px-3 py-2 max-w-[260px] truncate" title={r.user_agent ?? ""}>
                  {r.user_agent ?? "—"}
                </td>
              </tr>
            ))}
            {!query.isFetching && (query.data?.length ?? 0) === 0 && (
              <tr>
                <td colSpan={9} className="px-3 py-8 text-center text-muted-foreground">
                  Brak wpisów dla wybranych filtrów.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
