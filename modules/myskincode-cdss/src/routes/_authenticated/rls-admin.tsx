import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { listRlsTable, type RlsAdminTable, type RlsAdminResult } from "@/lib/rls-admin.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const Route = createFileRoute("/_authenticated/rls-admin")({
  component: RlsAdminPage,
});

const TABS: { value: RlsAdminTable; label: string; searchLabel: string }[] = [
  { value: "consultation_shares", label: "Consultation shares", searchLabel: "share_token" },
  {
    value: "patient_qualification_intakes",
    label: "Patient qualification intakes",
    searchLabel: "risk_level",
  },
  {
    value: "photo_quality_audit_entries",
    label: "Photo quality audit",
    searchLabel: "request_id",
  },
];

function RlsAdminPage() {
  const { isAdmin, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !isAdmin) navigate({ to: "/visits" });
  }, [loading, isAdmin, navigate]);

  return (
    <div className="container mx-auto max-w-6xl space-y-6 p-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">RLS — podgląd tabel</h1>
        <p className="text-sm text-muted-foreground">
          Każde zapytanie idzie przez Data API z tokenem bieżącego użytkownika, więc liczba
          zwróconych wierszy = to, co naprawdę widzi RLS.
        </p>
      </header>

      <Tabs defaultValue={TABS[0].value} className="w-full">
        <TabsList>
          {TABS.map((t) => (
            <TabsTrigger key={t.value} value={t.value}>
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {TABS.map((t) => (
          <TabsContent key={t.value} value={t.value} className="mt-4">
            <TableViewer table={t.value} searchLabel={t.searchLabel} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function TableViewer({
  table,
  searchLabel,
}: {
  table: RlsAdminTable;
  searchLabel: string;
}) {
  const fetchRows = useServerFn(listRlsTable);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(20);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [data, setData] = useState<RlsAdminResult | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setBusy(true);
    fetchRows({ data: { table, page, pageSize, search: search || undefined } })
      .then((res) => {
        if (!cancelled) setData(res as RlsAdminResult);
      })
      .catch((e: Error) => {
        if (!cancelled) toast.error(`Błąd RLS/zapytania`, { description: e.message });
      })
      .finally(() => {
        if (!cancelled) setBusy(false);
      });
    return () => {
      cancelled = true;
    };
  }, [fetchRows, table, page, pageSize, search]);

  const columns = useMemo(
    () => (data?.rows[0] ? Object.keys(data.rows[0]) : []),
    [data?.rows],
  );

  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <Input
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              setPage(1);
              setSearch(searchInput.trim());
            }
          }}
          placeholder={`Filtruj po ${searchLabel} (Enter)`}
          className="max-w-xs"
        />
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            setPage(1);
            setSearch(searchInput.trim());
          }}
        >
          Szukaj
        </Button>
        {search && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearchInput("");
              setSearch("");
              setPage(1);
            }}
          >
            Wyczyść
          </Button>
        )}
        <div className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
          {data && (
            <Badge variant={data.rlsScope === "admin" ? "default" : "secondary"}>
              RLS: {data.rlsScope}
            </Badge>
          )}
          <span>
            {data ? `${data.total} wierszy` : busy ? "Ładowanie…" : "—"}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={!data || data.rows.length === 0}
            onClick={() => {
              if (!data) return;
              downloadCsv(table, columns, data.rows, data.page, search);
            }}
          >
            Eksport CSV
          </Button>
        </div>
      </div>

      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.length === 0 ? (
                <TableHead>—</TableHead>
              ) : (
                columns.map((c) => <TableHead key={c}>{c}</TableHead>)
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {!data || data.rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={Math.max(1, columns.length)} className="text-center text-muted-foreground py-8">
                  {busy ? "Ładowanie…" : "Brak wierszy (RLS może filtrować)."}
                </TableCell>
              </TableRow>
            ) : (
              data.rows.map((row, i) => (
                <TableRow key={(row.id as string) ?? i}>
                  {columns.map((c) => (
                    <TableCell key={c} className="font-mono text-xs">
                      {formatCell(row[c])}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">
          Strona {data?.page ?? page} z {totalPages}
        </span>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={busy || page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Poprzednia
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={busy || page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Następna
          </Button>
        </div>
      </div>
    </div>
  );
}

function formatCell(value: unknown): string {
  if (value === null || value === undefined) return "—";
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function csvEscape(value: unknown): string {
  const s = formatCell(value);
  if (s === "—") return "";
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function downloadCsv(
  table: string,
  columns: string[],
  rows: Array<{ [k: string]: unknown }>,
  page: number,
  search: string,
) {
  const header = columns.join(",");
  const body = rows.map((r) => columns.map((c) => csvEscape(r[c])).join(",")).join("\n");
  const csv = "\ufeff" + header + "\n" + body + "\n";
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const suffix = search ? `_q-${search.replace(/[^a-z0-9]/gi, "_").slice(0, 30)}` : "";
  a.href = url;
  a.download = `${table}_p${page}${suffix}_${stamp}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

