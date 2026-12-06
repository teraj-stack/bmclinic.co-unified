import { createFileRoute, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { getLegendCollapsed, setLegendCollapsed } from "@/lib/legend-pref.functions";
import { getAnalyticsConsent, setAnalyticsConsent, CONSENT_EVENT, type ConsentStatus } from "@/lib/analytics";
import { useEffect, useState } from "react";

const LEGEND_PREF_KEY = ["user-prefs", "legend-collapsed"] as const;

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({ meta: [{ title: "Ustawienia – Profil" }] }),
  component: SettingsPage,
  errorComponent: ({ error, reset }: ErrorComponentProps) => {
    const router = useRouter();
    return (
      <div className="mx-auto max-w-2xl p-6">
        <h1 className="text-xl font-semibold">Nie udało się wczytać ustawień</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error instanceof Error ? error.message : String(error)}</p>
        <button
          type="button"
          onClick={() => { reset(); router.invalidate(); }}
          className="mt-4 rounded-md border border-border px-3 py-1.5 text-sm hover:bg-muted"
        >Spróbuj ponownie</button>
      </div>
    );
  },
  notFoundComponent: () => <div className="p-6">Nie znaleziono strony.</div>,
});

function SettingsPage() {
  const queryClient = useQueryClient();
  const getPref = useServerFn(getLegendCollapsed);
  const setPref = useServerFn(setLegendCollapsed);

  const { data: pref, isLoading } = useQuery({
    queryKey: LEGEND_PREF_KEY,
    queryFn: () => getPref(),
    staleTime: 5 * 60 * 1000,
  });
  const collapsed = pref?.collapsed ?? false;

  const toggleMutation = useMutation({
    mutationFn: (next: boolean) => setPref({ data: { collapsed: next } }),
    onMutate: async (next) => {
      await queryClient.cancelQueries({ queryKey: LEGEND_PREF_KEY });
      const prev = queryClient.getQueryData<{ collapsed: boolean }>(LEGEND_PREF_KEY);
      queryClient.setQueryData(LEGEND_PREF_KEY, { collapsed: next });
      return { prev };
    },
    onError: (_e, _n, ctx) => {
      if (ctx?.prev) queryClient.setQueryData(LEGEND_PREF_KEY, ctx.prev);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: LEGEND_PREF_KEY });
    },
  });

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Ustawienia</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Preferencje wyglądu i zachowania interfejsu — zapisywane w Twoim profilu.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Wykresy i wizualizacje</CardTitle>
          <CardDescription>
            Domyślny stan legendy faz pod wykresem przebiegu objawów skórnych (SymptomFlareCurve).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-start justify-between gap-4 rounded-md border border-border p-3">
            <div className="min-w-0 space-y-0.5">
              <Label htmlFor="legend-collapsed" className="text-sm font-medium">
                Domyślnie zwijaj legendę faz
              </Label>
              <p className="text-xs text-muted-foreground">
                Po włączeniu kafelki legendy (zaostrzenie, szczyt, wyciszenie) są ukryte do momentu rozwinięcia.
              </p>
            </div>
            <Switch
              id="legend-collapsed"
              checked={collapsed}
              disabled={isLoading || toggleMutation.isPending}
              onCheckedChange={(v) => toggleMutation.mutate(Boolean(v))}
            />
          </div>
        </CardContent>
      </Card>

      <AnalyticsConsentCard />
    </div>
  );
}

function AnalyticsConsentCard() {
  const [status, setStatus] = useState<ConsentStatus>("unset");
  useEffect(() => {
    setStatus(getAnalyticsConsent());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<ConsentStatus>).detail;
      setStatus(detail ?? getAnalyticsConsent());
    };
    window.addEventListener(CONSENT_EVENT, onChange as EventListener);
    return () => window.removeEventListener(CONSENT_EVENT, onChange as EventListener);
  }, []);

  const label =
    status === "granted" ? "Włączona" : status === "denied" ? "Wyłączona" : "Nie ustawiono";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Analityka i prywatność (RODO)</CardTitle>
        <CardDescription>
          Plausible Analytics — anonimowe, bez ciasteczek, bez danych osobowych.
          Liczymy odsłony i zdarzenia kamery/synchronizacji, żeby naprawiać błędy szybciej.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="rounded-md border border-border p-3 text-sm">
          Aktualny status: <span className="font-medium">{label}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setAnalyticsConsent("granted")}
            disabled={status === "granted"}
            className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
          >
            Włącz analitykę
          </button>
          <button
            type="button"
            onClick={() => setAnalyticsConsent("denied")}
            disabled={status === "denied"}
            className="rounded-md border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted disabled:opacity-50"
          >
            Wyłącz analitykę
          </button>
          <button
            type="button"
            onClick={() => setAnalyticsConsent("unset")}
            className="rounded-md border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted"
          >
            Zresetuj wybór
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
