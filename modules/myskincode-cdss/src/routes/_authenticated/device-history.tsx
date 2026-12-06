/**
 * Podstrona /device-history — globalna historia ustawień urządzeń.
 *
 * Pozwala dodać nowy wpis (formularz) i przegląda się historię (lista) bez
 * powiązania z konkretną wizytą. Wpisy mogą mieć opcjonalne `visit_id`
 * wybierane wtedy w innym widoku (karta wizyty).
 */
import { useState } from "react";
import { createFileRoute, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

import { DeviceSettingsForm } from "@/components/device-settings/DeviceSettingsForm";
import { DeviceSettingsHistory } from "@/components/device-settings/DeviceSettingsHistory";

export const Route = createFileRoute("/_authenticated/device-history")({
  head: () => ({
    meta: [
      { title: "Historia ustawień urządzeń" },
      {
        name: "description",
        content:
          "Zapisuj ustawienia urządzeń CL300, PICO i Plasma wraz z opisem i powiązanymi zdjęciami.",
      },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  errorComponent: ({ error, reset }: ErrorComponentProps) => (
    <RouteError
      message={error instanceof Error ? error.message : String(error)}
      onRetry={reset}
    />
  ),
  notFoundComponent: () => (
    <main className="mx-auto max-w-3xl p-6 text-sm text-muted-foreground">
      Nie znaleziono strony.
    </main>
  ),
  component: DeviceHistoryPage,
});

function RouteError({ message, onRetry }: { message: string; onRetry: () => void }) {
  const router = useRouter();
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-xl font-semibold">Wystąpił błąd</h1>
      <p className="mt-2 text-sm text-muted-foreground">{message}</p>
      <button
        type="button"
        className="mt-4 rounded-md border px-3 py-1.5 text-sm"
        onClick={() => {
          onRetry();
          void router.invalidate();
        }}
      >
        Spróbuj ponownie
      </button>
    </main>
  );
}

function DeviceHistoryPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-4 sm:p-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Historia ustawień urządzeń</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Dodawaj wpisy z parametrami urządzeń (CL300, PICO, Plasma), opisem i powiązanymi
          zdjęciami. Wpisy są prywatne dla Twojego konta.
        </p>
      </header>

      <section aria-label="Nowy wpis">
        <h2 className="mb-2 text-lg font-medium">Nowy wpis</h2>
        <DeviceSettingsForm onCreated={() => setRefreshKey((k) => k + 1)} />
      </section>

      <section aria-label="Historia">
        <h2 className="mb-2 text-lg font-medium">Twoja historia</h2>
        <DeviceSettingsHistory refreshKey={refreshKey} />
      </section>
    </main>
  );
}
