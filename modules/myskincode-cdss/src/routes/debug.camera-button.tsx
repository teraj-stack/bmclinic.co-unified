import { createFileRoute } from "@tanstack/react-router";
import eyeIcon from "@/assets/msc/eye-icon.png.asset.json";

/**
 * Izolowana podstrona do wizualnych testów regresyjnych przycisku „Włącz aparat".
 * Renderuje przycisk w 3 stanach (idle/busy/disabled) bez wymagań dot.
 * autoryzacji ani uprawnień do kamery, aby Playwright mógł stabilnie
 * porównywać zrzuty ekranu na breakpointach mobile/desktop.
 *
 * Tło: domyślnie tło aplikacji. Można nadpisać przez `?bg=<id>`,
 * gdzie `<id>` to klucz z `BG_PRESETS` (zsynchronizowane z `/debug/icons`).
 * Pozwala to złapać regresje kontrastu na różnych powierzchniach
 * (white, black, brand red, iOS gradient, checker…).
 */
export const Route = createFileRoute("/debug/camera-button")({
  validateSearch: (s: Record<string, unknown>) => ({
    bg: typeof s.bg === "string" ? s.bg : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Debug — Camera button visual" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: DebugCameraButtonPage,
});

/**
 * Presety teł — zsynchronizowane z `BG_OPTIONS` w `/debug/icons`.
 * Trzymane lokalnie, żeby uniknąć zależności komponentu debugowego
 * od drugiego komponentu debugowego.
 */
type BgPreset = { id: string; label: string; style: React.CSSProperties };
const BG_PRESETS: Record<string, BgPreset> = {
  app: { id: "app", label: "App (sapphire)", style: { background: "hsl(var(--background))" } },
  card: { id: "card", label: "Card", style: { background: "hsl(var(--card))" } },
  white: { id: "white", label: "White", style: { background: "#ffffff" } },
  black: { id: "black", label: "Black", style: { background: "#000000" } },
  gray: { id: "gray", label: "Gray 200", style: { background: "#e5e7eb" } },
  brand: { id: "brand", label: "Brand red", style: { background: "#dc2626" } },
  ios: {
    id: "ios",
    label: "iOS wallpaper",
    style: { background: "linear-gradient(135deg,#1e3a8a,#0ea5e9)" },
  },
  checker: {
    id: "checker",
    label: "Checker",
    style: {
      backgroundImage:
        "linear-gradient(45deg,#bbb 25%,transparent 25%,transparent 75%,#bbb 75%),linear-gradient(45deg,#bbb 25%,transparent 25%,transparent 75%,#bbb 75%)",
      backgroundSize: "16px 16px",
      backgroundPosition: "0 0,8px 8px",
      backgroundColor: "#fff",
    },
  },
};

function CameraButton({
  busy = false,
  disabled = false,
  testId,
}: {
  busy?: boolean;
  disabled?: boolean;
  testId: string;
}) {
  return (
    <button
      type="button"
      disabled={disabled || busy}
      aria-label={busy ? "Uruchamiam aparat" : "Włącz aparat"}
      title={busy ? "Uruchamiam…" : "Włącz aparat"}
      data-testid={testId}
      className="group relative inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-visible rounded-full border border-primary/40 bg-background p-[3px] shadow-sm ring-1 ring-primary/20 transition hover:ring-2 hover:ring-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-60 sm:h-14 sm:w-14 sm:p-1"
    >
      <img
        src={eyeIcon.url}
        alt=""
        style={{
          transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
          transitionDuration: "600ms",
          transitionProperty: "transform, filter",
          filter:
            "drop-shadow(0 4px 10px rgba(0,0,0,0.45)) drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
        }}
        className={`h-full w-full rounded-full object-cover object-center will-change-transform ${
          busy
            ? ""
            : "group-hover:-rotate-12 group-hover:scale-125 group-focus-visible:-rotate-12 group-focus-visible:scale-125"
        }`}
        draggable={false} loading="lazy" decoding="async"
      />
    </button>
  );
}


function DebugCameraButtonPage() {
  const { bg } = Route.useSearch();
  const preset = (bg && BG_PRESETS[bg]) || BG_PRESETS.app;

  return (
    <div className="min-h-screen bg-background p-6">
      <h1 className="mb-2 text-xl font-semibold">Camera button — visual regression harness</h1>
      <p className="mb-4 text-sm text-muted-foreground">
        Przełącz tło: <code>?bg=app|card|white|black|gray|brand|ios|checker</code>. Aktywny preset:{" "}
        <strong data-testid="active-bg">{preset.label}</strong>.
      </p>

      {/* Kontener z tłem presetu — analogicznie do kontekstów UI w /debug/icons.
          Stała szerokość/wysokość: deterministyczne ramki snapshotów Playwrighta. */}
      <div
        data-testid="camera-button-grid"
        data-bg={preset.id}
        style={preset.style}
        className="flex w-[420px] flex-wrap items-center gap-8 rounded-2xl border p-6"
      >
        <div className="flex flex-col items-center gap-2">
          <CameraButton testId="cam-btn-idle" />
          <span className="rounded bg-black/40 px-1 text-xs text-white">idle</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <CameraButton busy testId="cam-btn-busy" />
          <span className="rounded bg-black/40 px-1 text-xs text-white">busy</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <CameraButton disabled testId="cam-btn-disabled" />
          <span className="rounded bg-black/40 px-1 text-xs text-white">disabled</span>
        </div>
      </div>
    </div>
  );
}
