import { createFileRoute, Link } from "@tanstack/react-router";
import { MobileQrCard } from "@/components/myskincode/MobileQrCard";

export const Route = createFileRoute("/myskincode")({
  head: () => ({
    meta: [
      { title: "MySkinCode — diagnoza skóry z aparatu telefonu" },
      {
        name: "description",
        content:
          "MySkinCode — wstępne rozpoznanie stanu skóry ze zdjęcia z telefonu, oparte na fenotypach MSC-MATRIX. Zaloguj się, aby uruchomić narzędzie.",
      },
      { property: "og:title", content: "MySkinCode — diagnoza skóry z aparatu telefonu" },
      {
        property: "og:description",
        content:
          "Zrób zdjęcie skóry telefonem i otrzymaj wstępne rozpoznanie MSC z linkami do protokołów zabiegowych.",
      },
      { property: "og:url", content: "https://myskincode.dev/myskincode" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://myskincode.dev/myskincode" }],
  }),
  component: MySkinCodeLanding,
});

function MySkinCodeLanding() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 pb-20">
      <section className="pt-12 sm:pt-20 text-center">
        <div className="mb-4 flex justify-center"><a href="http://localhost:3000/admin" className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/55 bg-amber-400/15 px-3.5 py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-400/25 transition">← Wróć do Panelu Admina BM Clinic</a></div>
        <p className="text-[10px] uppercase tracking-[0.3em] text-primary">MySkinCode</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-light">
          Wstępne rozpoznanie stanu skóry ze zdjęcia z telefonu
        </h1>
        <p className="mt-5 text-base text-muted-foreground">
          Zrób zdjęcie wybranej strefy twarzy, uzupełnij krótką checklistę objawów —
          MySkinCode zaproponuje wstępny kod MSC i przekieruje do dalszych etapów
          protokołów zabiegowych (laser, RF, IPL, LED, plan naczyniowy).
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
          <Link
            to="/myskincode-tool"
            className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Otwórz narzędzie (wymaga logowania)
          </Link>
          <Link
            to="/msc"
            className="crystal-cta group relative inline-flex items-center justify-center overflow-hidden rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(16,185,129,0.55),inset_0_1px_0_rgba(255,255,255,0.35)] ring-1 ring-emerald-300/40 transition hover:shadow-[0_10px_28px_-6px_rgba(16,185,129,0.7),inset_0_1px_0_rgba(255,255,255,0.45)] active:scale-[0.985]"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #064e3b 0%, #047857 35%, #10b981 65%, #34d399 100%)",
            }}
          >
            {/* Static crystal facet sheen */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-50 mix-blend-screen"
              style={{
                backgroundImage:
                  "linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.28) 50%, transparent 65%)",
              }}
            />
            {/* Animated sweeping sheen on hover */}
            <span
              aria-hidden
              className="crystal-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 mix-blend-screen"
              style={{
                backgroundImage:
                  "linear-gradient(115deg, transparent 0%, rgba(255,255,255,0.65) 50%, transparent 100%)",
                filter: "blur(2px)",
              }}
            />
            {/* Flash burst on click */}
            <span
              aria-hidden
              className="crystal-flash pointer-events-none absolute inset-0 mix-blend-screen"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 50%, rgba(167,243,208,0.9) 0%, rgba(52,211,153,0.4) 35%, transparent 70%)",
              }}
            />
            <span className="relative">Zobacz MSC-MATRIX</span>
          </Link>
        </div>
      </section>

      <section className="mt-10">
        <MobileQrCard targetPath="/myskincode-tool" />
      </section>

      <section className="mt-12 grid gap-6 sm:grid-cols-3">
        <Card title="1. Zdjęcie z aparatu" desc="Otwórz aparat telefonu, sfotografuj policzek, nos lub czoło w naturalnym świetle." />
        <Card title="2. Checklist objawów" desc="Świąd, rumień (CEA), lokalizacje, wyzwalacze — 30 sekund." />
        <Card title="3. Wynik + protokoły" desc="Kod MSC (np. VAS-G2) i sugerowane ścieżki zabiegowe gotowe do otwarcia." />
      </section>

      <p className="mt-12 text-center text-xs text-muted-foreground">
        Narzędzie wspomagające (CDSS). Nie diagnozuje chorób. Ostateczna decyzja należy do
        wykwalifikowanego operatora.
      </p>
    </main>
  );
}

function Card({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl border bg-card p-5">
      <h2 className="font-display text-lg">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}
