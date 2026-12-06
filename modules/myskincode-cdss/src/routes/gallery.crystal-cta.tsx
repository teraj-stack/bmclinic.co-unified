import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/gallery/crystal-cta")({
  component: CrystalCtaGallery,
  head: () => ({
    meta: [
      { title: "Crystal CTA — galeria stanów" },
      {
        name: "description",
        content:
          "Galeria stanów przycisku crystal-cta dla Link i button: normal, hover, focus-visible, disabled, loading.",
      },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
});

type ForceState = "none" | "hover" | "focus";

const baseClass =
  "crystal-cta relative inline-flex items-center justify-center overflow-hidden rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(16,185,129,0.55),inset_0_1px_0_rgba(255,255,255,0.35)] ring-1 ring-emerald-300/40 transition active:scale-[0.985]";

const baseStyle = {
  backgroundImage:
    "linear-gradient(135deg, #064e3b 0%, #047857 35%, #10b981 65%, #34d399 100%)",
} as const;

function CtaLayers() {
  return (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50 mix-blend-screen"
        style={{
          backgroundImage:
            "linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.28) 50%, transparent 65%)",
        }}
      />
      <span
        aria-hidden
        className="crystal-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 mix-blend-screen"
        style={{
          backgroundImage:
            "linear-gradient(115deg, transparent 0%, rgba(255,255,255,0.65) 50%, transparent 100%)",
          filter: "blur(2px)",
        }}
      />
      <span
        aria-hidden
        className="crystal-flash pointer-events-none absolute inset-0 mix-blend-screen"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, rgba(167,243,208,0.9) 0%, rgba(52,211,153,0.4) 35%, transparent 70%)",
        }}
      />
    </>
  );
}

function Cell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border/60 bg-card/40 p-5">
      <div>
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <div className="flex min-h-[80px] items-center justify-center rounded-lg bg-background/40 p-4">
        {children}
      </div>
    </div>
  );
}

function StaticRow({
  label,
  render,
}: {
  label: string;
  render: (forced: ForceState) => React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <h2 className="text-base font-semibold">{label}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Cell title="Normal" description="Stan domyślny — bez interakcji.">
          {render("none")}
        </Cell>
        <Cell title="Hover (wymuszony)" description='data-force="hover" — sheen przelatuje.'>
          {render("hover")}
        </Cell>
        <Cell title="Focus-visible (wymuszony)" description='data-force="focus" — pierścień + sheen.'>
          {render("focus")}
        </Cell>
      </div>
    </section>
  );
}

function CrystalCtaGallery() {
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const [linkDisabled, setLinkDisabled] = useState(false);
  const [linkLoading, setLinkLoading] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-10">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">
          Gallery
        </p>
        <h1 className="mt-2 text-3xl font-semibold">Crystal CTA — stany</h1>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          Wszystkie warianty przycisku z klasą <code>.crystal-cta</code> dla
          elementów <code>&lt;button&gt;</code> oraz{" "}
          <code>&lt;Link&gt;</code> (TanStack Router). Statyczne tile używają
          atrybutu <code>data-force</code> do wymuszania hover/focus bez
          interakcji, sekcja interaktywna ma przełączniki dla disabled i
          loading.
        </p>
      </header>

      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/60 bg-card/40 p-4">
        <div>
          <p className="text-sm font-semibold">Symulacja prefers-reduced-motion</p>
          <p className="text-xs text-muted-foreground">
            Włącza klasę <code>.crystal-reduced-motion</code> tylko w obrębie tej
            galerii — wszystkie animacje sheen/flash zostają wyłączone, dzięki
            czemu szybko zweryfikujesz stan disabled i loading bez zmiany ustawień OS.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 text-xs">
          <input
            type="checkbox"
            checked={reducedMotion}
            onChange={(e) => setReducedMotion(e.target.checked)}
          />
          reduced-motion
        </label>
      </div>

      <div
        className={reducedMotion ? "crystal-reduced-motion space-y-12" : "space-y-12"}
        aria-label={
          reducedMotion
            ? "Galeria w trybie prefers-reduced-motion (symulacja)"
            : undefined
        }
      >

      {/* BUTTON — static */}
      <StaticRow
        label="<button> — stany statyczne"
        render={(forced) => (
          <button
            type="button"
            data-force={forced === "none" ? undefined : forced}
            className={baseClass}
            style={baseStyle}
          >
            <CtaLayers />
            <span className="relative">Akcja przycisku</span>
          </button>
        )}
      />

      {/* LINK — static */}
      <div className="mt-12">
        <StaticRow
          label="<Link> — stany statyczne"
          render={(forced) => (
            <Link
              to="/"
              data-force={forced === "none" ? undefined : forced}
              className={baseClass}
              style={baseStyle}
            >
              <CtaLayers />
              <span className="relative">Przejdź dalej</span>
            </Link>
          )}
        />
      </div>

      {/* Interactive */}
      <section className="mt-16 space-y-6">
        <h2 className="text-base font-semibold">Interaktywne — disabled / loading</h2>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Button controls */}
          <div className="rounded-xl border border-border/60 bg-card/40 p-5">
            <h3 className="text-sm font-semibold">&lt;button&gt;</h3>
            <div className="mt-4 flex flex-wrap gap-4 text-xs">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={btnDisabled}
                  onChange={(e) => setBtnDisabled(e.target.checked)}
                />
                disabled
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={btnLoading}
                  onChange={(e) => setBtnLoading(e.target.checked)}
                />
                aria-busy / loading
              </label>
            </div>
            <div className="mt-5 flex min-h-[80px] items-center justify-center rounded-lg bg-background/40 p-4">
              <button
                type="button"
                disabled={btnDisabled || btnLoading}
                aria-busy={btnLoading}
                className={baseClass}
                style={baseStyle}
              >
                <CtaLayers />
                <span className="relative">
                  {btnLoading ? "Generuję..." : "Wygeneruj PDF"}
                </span>
              </button>
            </div>
          </div>

          {/* Link controls */}
          <div className="rounded-xl border border-border/60 bg-card/40 p-5">
            <h3 className="text-sm font-semibold">&lt;Link&gt;</h3>
            <div className="mt-4 flex flex-wrap gap-4 text-xs">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={linkDisabled}
                  onChange={(e) => setLinkDisabled(e.target.checked)}
                />
                aria-disabled
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={linkLoading}
                  onChange={(e) => setLinkLoading(e.target.checked)}
                />
                aria-busy / loading
              </label>
            </div>
            <div className="mt-5 flex min-h-[80px] items-center justify-center rounded-lg bg-background/40 p-4">
              <Link
                to="/msc-matrix"
                aria-disabled={linkDisabled || linkLoading}
                aria-busy={linkLoading}
                tabIndex={linkDisabled || linkLoading ? -1 : 0}
                onClick={(e) => {
                  if (linkDisabled || linkLoading) e.preventDefault();
                }}
                className={baseClass}
                style={baseStyle}
              >
                <CtaLayers />
                <span className="relative">
                  {linkLoading ? "Ładowanie..." : "Zobacz MSC-MATRIX"}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      </div>



      <p className="mt-10 text-xs text-muted-foreground">
        Pełna dokumentacja:{" "}
        <code>docs/crystal-cta.md</code>. Strona z atrybutem{" "}
        <code>noindex</code>.
      </p>
    </main>
  );
}
