import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { getPlasmaVisitPublic } from "@/lib/plasma.functions";

export const Route = createFileRoute("/p/$id/$token")({
  head: () => ({
    meta: [
      { title: "Karta pacjenta — Plasma Fusion" },
      { name: "description", content: "Karta zabiegu Plasma Fusion — podsumowanie wizyty." },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: PublicCardPage,
});

const AREA_LABELS: Record<string, string> = {
  acne: "Trądzik",
  collagen: "Kolagen",
  repair: "Naprawa",
  pigmentation: "Przebarwienia",
  other: "Inne",
};

type CardData = Awaited<ReturnType<typeof getPlasmaVisitPublic>>;

function PublicCardPage() {
  const { id, token } = Route.useParams();
  const fetcher = useServerFn(getPlasmaVisitPublic);
  const [data, setData] = useState<CardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetcher({ data: { id, token } })
      .then((res) => {
        if (!cancelled) {
          setData(res);
          setLoading(false);
        }
      })
      .catch((e: unknown) => {
        if (!cancelled) {
          console.error("Public card load failed", e);
          setErr("Nie udało się załadować karty");
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [id, fetcher]);

  if (loading) {
    return <main className="p-12 text-center text-sm text-muted-foreground">Ładowanie karty…</main>;
  }
  if (err) {
    return <main className="p-12 text-center text-sm text-destructive">{err}</main>;
  }
  if (!data?.visit) {
    return (
      <main className="p-12 text-center">
        <p className="text-sm text-muted-foreground">Karta nie istnieje lub została usunięta.</p>
        <Link to="/" className="mt-4 inline-block text-sm text-primary underline-offset-4 hover:underline">
          ← Strona główna
        </Link>
      </main>
    );
  }

  const v = data.visit;
  const p = v.parameters;

  return (
    <main className="mx-auto max-w-xl px-4 py-8 pb-24">
      <div className="rounded-lg border-2 border-primary/30 bg-card p-5 shadow-sm">
        <div className="text-[10px] uppercase tracking-[0.3em] text-primary">
          Bujok Medical · Plasma Fusion
        </div>
        <h1 className="mt-2 font-display text-2xl gold-gradient">{v.client_name}</h1>
        <p className="mt-1 text-xs text-muted-foreground">
          Karta zabiegu · {new Date(v.created_at).toLocaleString("pl-PL")}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          <Row k="Tryb" v={p.mode === "body" ? "Ciało" : p.mode === "face" ? "Twarz" : "—"} />
          <Row k="Intensywność" v={p.intensity ? `${p.intensity}/10` : "—"} />
          <Row k="Przejść" v={p.passes ?? "—"} />
          <Row k="Czas" v={p.duration_min ? `${p.duration_min} min` : "—"} />
          <Row k="Sonoforeza" v={p.sonoforesis ? "Tak" : "Nie"} />
          <Row k="LADD" v={p.ladd?.performed ? "Tak" : "Nie"} highlight={p.ladd?.performed} />
        </dl>

        {p.areas && p.areas.length > 0 && (
          <div className="mt-4">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">Obszary</div>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {p.areas.map((a) => (
                <span key={a} className="rounded-full bg-muted px-2.5 py-0.5 text-xs">
                  {AREA_LABELS[a] ?? a}
                </span>
              ))}
            </div>
          </div>
        )}

        {p.cosmetics && (
          <div className="mt-4">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">Kosmetyki</div>
            <p className="mt-1 text-sm">{p.cosmetics}</p>
          </div>
        )}

        {p.ladd?.performed && p.ladd?.notes && (
          <div className="mt-4 rounded-md bg-primary/10 p-3">
            <div className="text-xs uppercase tracking-wide text-primary">LADD — notatki</div>
            <p className="mt-1 text-sm">{p.ladd.notes}</p>
          </div>
        )}

        {p.notes && (
          <div className="mt-4">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">Notatki z zabiegu</div>
            <p className="mt-1 whitespace-pre-wrap text-sm">{p.notes}</p>
          </div>
        )}

        {v.photos.length > 0 && (
          <div className="mt-5">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">Zdjęcia skóry</div>
            <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
              {v.photos.map((ph) => (
                <a
                  key={ph.name}
                  href={ph.url}
                  target="_blank"
                  rel="noreferrer"
                  className="aspect-square overflow-hidden rounded-md border border-border bg-muted"
                >
                  <img src={ph.url} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      <p className="mt-6 text-center text-[11px] text-muted-foreground">
        © Bujok Medical · Karta wyłącznie do wglądu pacjenta
      </p>
    </main>
  );
}

function Row({ k, v, highlight }: { k: string; v: React.ReactNode; highlight?: boolean }) {
  return (
    <>
      <dt className="text-xs uppercase tracking-wide text-muted-foreground">{k}</dt>
      <dd className={`text-sm font-medium ${highlight ? "text-primary" : "text-foreground"}`}>{v}</dd>
    </>
  );
}
