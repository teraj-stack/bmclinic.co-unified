import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/debug/icons")({
  head: () => ({
    meta: [
      { title: "Debug — Icons preview" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: DebugIconsPage,
});

type IconEntry = {
  name: string;
  size: number;
  path: string;
  purpose?: string;
};

const PNG_ICONS: IconEntry[] = [
  { name: "icon-16.png", size: 16, path: "/icons/icon-16.png", purpose: "favicon (small)" },
  { name: "icon-32.png", size: 32, path: "/icons/icon-32.png", purpose: "favicon" },
  { name: "icon-48.png", size: 48, path: "/icons/icon-48.png", purpose: "favicon (Windows)" },
  { name: "icon-96.png", size: 96, path: "/icons/icon-96.png", purpose: "shortcut" },
  { name: "apple-touch-icon.png", size: 180, path: "/icons/apple-touch-icon.png", purpose: "iOS home screen" },
  { name: "icon-192.png", size: 192, path: "/icons/icon-192.png", purpose: "PWA (Android)" },
  { name: "icon-256.png", size: 256, path: "/icons/icon-256.png", purpose: "PWA" },
  { name: "icon-384.png", size: 384, path: "/icons/icon-384.png", purpose: "PWA" },
  { name: "icon-512.png", size: 512, path: "/icons/icon-512.png", purpose: "PWA splash" },
];

const FAVICON = { name: "favicon.ico", path: "/favicon.ico" };

type BgOption = { id: string; label: string; value: string };
const BG_OPTIONS: BgOption[] = [
  { id: "app", label: "App (sapphire)", value: "hsl(var(--background))" },
  { id: "card", label: "Card", value: "hsl(var(--card))" },
  { id: "white", label: "White", value: "#ffffff" },
  { id: "black", label: "Black", value: "#000000" },
  { id: "gray", label: "Gray 200", value: "#e5e7eb" },
  { id: "brand", label: "Brand red", value: "#dc2626" },
  { id: "ios", label: "iOS wallpaper", value: "linear-gradient(135deg,#1e3a8a,#0ea5e9)" },
  { id: "checker", label: "Checker", value: "checker" },
];

function bgStyle(value: string): React.CSSProperties {
  if (value === "checker") {
    return {
      backgroundImage:
        "linear-gradient(45deg,#bbb 25%,transparent 25%,transparent 75%,#bbb 75%),linear-gradient(45deg,#bbb 25%,transparent 25%,transparent 75%,#bbb 75%)",
      backgroundSize: "16px 16px",
      backgroundPosition: "0 0,8px 8px",
      backgroundColor: "#fff",
    };
  }
  if (value.startsWith("linear-gradient")) return { backgroundImage: value };
  return { backgroundColor: value };
}

function GridOverlay({ show, size }: { show: boolean; size: number }) {
  if (!show) return null;
  // Center cross + safe area (10% padding) + rule-of-thirds
  const pad = size * 0.1;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="pointer-events-none absolute inset-0"
      style={{ mixBlendMode: "difference" }}
    >
      {/* safe area */}
      <rect
        x={pad}
        y={pad}
        width={size - pad * 2}
        height={size - pad * 2}
        fill="none"
        stroke="#ff3b30"
        strokeWidth={Math.max(1, size / 256)}
        strokeDasharray={`${size / 32} ${size / 32}`}
      />
      {/* center cross */}
      <line x1={size / 2} y1={0} x2={size / 2} y2={size} stroke="#22d3ee" strokeWidth={Math.max(0.5, size / 512)} />
      <line x1={0} y1={size / 2} x2={size} y2={size / 2} stroke="#22d3ee" strokeWidth={Math.max(0.5, size / 512)} />
      {/* thirds */}
      <line x1={size / 3} y1={0} x2={size / 3} y2={size} stroke="#a3e635" strokeWidth={Math.max(0.5, size / 1024)} opacity={0.6} />
      <line x1={(size * 2) / 3} y1={0} x2={(size * 2) / 3} y2={size} stroke="#a3e635" strokeWidth={Math.max(0.5, size / 1024)} opacity={0.6} />
      <line x1={0} y1={size / 3} x2={size} y2={size / 3} stroke="#a3e635" strokeWidth={Math.max(0.5, size / 1024)} opacity={0.6} />
      <line x1={0} y1={(size * 2) / 3} x2={size} y2={(size * 2) / 3} stroke="#a3e635" strokeWidth={Math.max(0.5, size / 1024)} opacity={0.6} />
      {/* circle (iOS-like crop hint) */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size / 2 - pad / 2}
        fill="none"
        stroke="#facc15"
        strokeWidth={Math.max(0.5, size / 512)}
        strokeDasharray={`${size / 24} ${size / 24}`}
        opacity={0.7}
      />
    </svg>
  );
}

function DebugIconsPage() {
  const v = Date.now();
  const bust = (p: string) => `${p}?v=${v}`;
  const [showGrid, setShowGrid] = useState(false);
  const [bgId, setBgId] = useState<string>("app");
  const [customBg, setCustomBg] = useState<string>("#0ea5e9");
  const [useCustom, setUseCustom] = useState(false);

  const activeBg = useCustom ? customBg : (BG_OPTIONS.find((b) => b.id === bgId)?.value ?? "transparent");
  const ctxStyle = bgStyle(activeBg);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-6 py-10 space-y-10">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">Icons — debug preview</h1>
          <p className="text-sm text-muted-foreground">
            Wszystkie warianty wygenerowane przez{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">scripts/generate-icons.mjs</code>.
            Strona jest <code className="rounded bg-muted px-1.5 py-0.5 text-xs">noindex</code>.
          </p>
        </header>

        {/* Controls */}
        <section className="rounded-lg border bg-card p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={showGrid}
                onChange={(e) => setShowGrid(e.target.checked)}
                className="h-4 w-4"
              />
              Nakładka siatki (centrowanie, safe area, kadr okrągły)
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={useCustom}
                onChange={(e) => setUseCustom(e.target.checked)}
                className="h-4 w-4"
              />
              Własny kolor
            </label>
            {useCustom && (
              <input
                type="color"
                value={customBg}
                onChange={(e) => setCustomBg(e.target.value)}
                className="h-8 w-12 cursor-pointer rounded border bg-transparent"
                aria-label="custom background color"
              />
            )}
          </div>
          {!useCustom && (
            <div className="flex flex-wrap gap-2">
              {BG_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBgId(opt.id)}
                  className={`rounded-md border px-3 py-1.5 text-xs transition ${
                    bgId === opt.id ? "border-primary ring-2 ring-primary/40" : "border-border hover:border-primary/60"
                  }`}
                >
                  <span
                    className="mr-2 inline-block h-3 w-3 rounded-sm align-middle border"
                    style={bgStyle(opt.value)}
                  />
                  {opt.label}
                </button>
              ))}
            </div>
          )}
          <p className="text-xs text-muted-foreground">
            Tło dotyczy kontekstów UI poniżej. Siatka rysuje środek (cyan), reguła trójpodziału (zielony),
            safe area 10% (czerwony) i okrąg kadrujący (żółty). Tryb mieszania <code>difference</code> robi
            siatkę widoczną na dowolnym tle.
          </p>
        </section>

        {/* UI context */}
        <section className="space-y-4">
          <h2 className="text-xl font-medium">W kontekście UI</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Browser tab mock */}
            <div className="rounded-lg border bg-card p-4">
              <div className="mb-3 text-xs font-medium text-muted-foreground">Karta przeglądarki</div>
              <div className="flex items-center gap-2 rounded-md border px-3 py-2" style={ctxStyle}>
                <div className="relative">
                  <img src={bust(FAVICON.path)} alt="favicon" width={16} height={16} className="shrink-0 block" loading="lazy" decoding="async" />
                  <GridOverlay show={showGrid} size={16} />
                </div>
                <span className="truncate text-sm" style={{ color: "inherit", mixBlendMode: "difference" }}>
                  myskincode.app
                </span>
              </div>
            </div>

            {/* App header mock */}
            <div className="rounded-lg border bg-card p-4">
              <div className="mb-3 text-xs font-medium text-muted-foreground">Nagłówek aplikacji</div>
              <div className="flex items-center gap-3 rounded-md border px-3 py-2" style={ctxStyle}>
                <div className="relative">
                  <img src={bust("/icons/icon-48.png")} alt="logo" width={32} height={32} className="rounded block" loading="lazy" decoding="async" />
                  <GridOverlay show={showGrid} size={32} />
                </div>
              </div>
            </div>

            {/* iOS home screen mock */}
            <div className="rounded-lg border bg-card p-4">
              <div className="mb-3 text-xs font-medium text-muted-foreground">iOS — ekran główny</div>
              <div className="flex flex-col items-center gap-2 rounded-md border p-4" style={ctxStyle}>
                <div className="relative">
                  <img
                    src={bust("/icons/apple-touch-icon.png")}
                    alt="apple-touch-icon"
                    width={60}
                    height={60}
                    className="rounded-[14px] shadow block" loading="lazy" decoding="async"
                  />
                  <GridOverlay show={showGrid} size={60} />
                </div>
              </div>
            </div>

            {/* PWA install mock */}
            <div className="rounded-lg border bg-card p-4">
              <div className="mb-3 text-xs font-medium text-muted-foreground">PWA — instalacja (Android)</div>
              <div className="flex items-center gap-3 rounded-md border p-3" style={ctxStyle}>
                <div className="relative">
                  <img src={bust("/icons/icon-192.png")} alt="pwa" width={48} height={48} className="rounded-xl block" loading="lazy" decoding="async" />
                  <GridOverlay show={showGrid} size={48} />
                </div>
              </div>
            </div>

            {/* Splash mock */}
            <div className="rounded-lg border bg-card p-4 sm:col-span-2">
              <div className="mb-3 text-xs font-medium text-muted-foreground">PWA — splash 512</div>
              <div className="flex h-40 items-center justify-center rounded-md border" style={ctxStyle}>
                <div className="relative">
                  <img src={bust("/icons/icon-512.png")} alt="splash" width={96} height={96} className="rounded-2xl block" loading="lazy" decoding="async" />
                  <GridOverlay show={showGrid} size={96} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Grid of all sizes at native size */}
        <section className="space-y-4">
          <h2 className="text-xl font-medium">Wszystkie warianty (1:1)</h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {PNG_ICONS.map((icon) => {
              const display = Math.min(icon.size, 128);
              return (
                <figure key={icon.name} className="rounded-lg border bg-card p-4">
                  <div
                    className="flex h-[140px] items-center justify-center rounded-md border"
                    style={ctxStyle}
                  >
                    <div className="relative" style={{ width: display, height: display }}>
                      <img
                        src={bust(icon.path)}
                        alt={icon.name}
                        width={display}
                        height={display}
                        style={{ display: "block", imageRendering: icon.size <= 48 ? "pixelated" : "auto" }} loading="lazy" decoding="async"
                      />
                      <GridOverlay show={showGrid} size={display} />
                    </div>
                  </div>
                  <figcaption className="mt-3 space-y-0.5">
                    <div className="flex items-center justify-between text-sm">
                      <code className="font-medium">{icon.name}</code>
                      <span className="text-muted-foreground">{icon.size}×{icon.size}</span>
                    </div>
                    {icon.purpose && <div className="text-xs text-muted-foreground">{icon.purpose}</div>}
                    <a
                      href={icon.path}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-primary underline-offset-2 hover:underline"
                    >
                      {icon.path}
                    </a>
                  </figcaption>
                </figure>
              );
            })}

            {/* favicon.ico */}
            <figure className="rounded-lg border bg-card p-4">
              <div className="flex h-[140px] items-center justify-center rounded-md border" style={ctxStyle}>
                <div className="relative" style={{ width: 48, height: 48 }}>
                  <img src={bust(FAVICON.path)} alt="favicon.ico" width={48} height={48} className="block" loading="lazy" decoding="async" />
                  <GridOverlay show={showGrid} size={48} />
                </div>
              </div>
              <figcaption className="mt-3 space-y-0.5">
                <div className="flex items-center justify-between text-sm">
                  <code className="font-medium">favicon.ico</code>
                  <span className="text-muted-foreground">16,32,48</span>
                </div>
                <div className="text-xs text-muted-foreground">multi-size ICO</div>
                <a
                  href={FAVICON.path}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-primary underline-offset-2 hover:underline"
                >
                  {FAVICON.path}
                </a>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Comparison strip */}
        <section className="space-y-4">
          <h2 className="text-xl font-medium">Skala obok siebie</h2>
          <div className="flex flex-wrap items-end gap-6 rounded-lg border p-6" style={ctxStyle}>
            {PNG_ICONS.map((icon) => (
              <div key={icon.name} className="flex flex-col items-center gap-2">
                <div className="relative" style={{ width: icon.size, height: icon.size }}>
                  <img
                    src={bust(icon.path)}
                    alt={icon.name}
                    width={icon.size}
                    height={icon.size}
                    style={{ display: "block", imageRendering: icon.size <= 48 ? "pixelated" : "auto" }} loading="lazy" decoding="async"
                  />
                  <GridOverlay show={showGrid} size={icon.size} />
                </div>
                <span className="text-xs text-muted-foreground">{icon.size}px</span>
              </div>
            ))}
          </div>
        </section>

        <footer className="text-xs text-muted-foreground">
          Pliki serwowane z <code>public/</code>. Regeneracja:{" "}
          <code className="rounded bg-muted px-1.5 py-0.5">bun run scripts/generate-icons.mjs</code>{" "}
          (dodaj <code>--force</code>, by ominąć cache).
        </footer>
      </div>
    </div>
  );
}
