import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import pdfAsset from "@/assets/ladd/malassezia-chromofory.pdf.asset.json";
import lightAsset from "@/assets/wiedza/malassezia-chromofory-light.jpg.asset.json";
import pigmentySkoraAsset from "@/assets/wiedza/malassezia-pigmenty-skora.jpg.asset.json";
import fluo1 from "@/assets/wiedza/malassezia-fluo-1.jpg.asset.json";
import fluo2 from "@/assets/wiedza/malassezia-fluo-2.jpg.asset.json";
import fluo3 from "@/assets/wiedza/malassezia-fluo-3.jpg.asset.json";
import fluo4 from "@/assets/wiedza/malassezia-fluo-4.jpg.asset.json";

export const Route = createFileRoute("/wiedza/malassezia-chromofory")({
  head: () => ({
    meta: [
      { title: "Malassezia — chromofory, pigmenty i wpływ na skórę | Wiedza" },
      {
        name: "description",
        content:
          "Czy Malassezia ma chromatofory? Pigmenty (melanina, malassezyna, pityriacitryna), enzymy niszczące barierę, wiotczenie skóry, wpływ światła i pielęgnacji.",
      },
      { property: "og:title", content: "Malassezia — chromofory, pigmenty i wpływ na skórę" },
      {
        property: "og:description",
        content: "Skondensowane kompendium: pigmenty indolowe, enzymy, mechanizm wiotczenia, fototerapia i pielęgnacja.",
      },
      { property: "og:image", content: lightAsset.url },
      { property: "og:url", content: "https://myskincode.dev/wiedza/malassezia-chromofory" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "https://myskincode.dev/wiedza/malassezia-chromofory" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Malassezia — chromofory, pigmenty i wpływ na skórę",
        description:
          "Pigmenty indolowe, enzymy niszczące barierę, mechanizm wiotczenia skóry, fototerapia i pielęgnacja.",
        image: lightAsset.url,
        author: { "@type": "Organization", name: "Bujok Medical" },
        publisher: {
          "@type": "Organization",
          name: "Bujok Medical",
          logo: { "@type": "ImageObject", url: "https://myskincode.dev/favicon.ico" },
        },
        mainEntityOfPage: "https://myskincode.dev/wiedza/malassezia-chromofory",
      }),
    }],
  }),
  component: MalasseziaChromoforyPage,
});


type Toc = { id: string; label: string };

const TOC: Toc[] = [
  { id: "sprostowanie", label: "Czy Malassezia ma chromatofory?" },
  { id: "pigmenty", label: "Jak Malassezia zmienia kolor skóry" },
  { id: "wiotka-skora", label: "Dlaczego skóra staje się wiotka i cienka" },
  { id: "lojotok", label: "Obszary łojotokowe (twarz, plecy)" },
  { id: "sucha-skora", label: "Obszary suche — ścieńczenie i rozstępy" },
  { id: "swiatlo", label: "Wpływ światła i filtrów UV" },
  { id: "ciekawostki", label: "Ciekawostki pozamedyczne" },
  { id: "zrodla", label: "Źródła i materiały" },
];

function handleAnchorClick(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}

function MalasseziaChromoforyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="mb-6 text-xs text-muted-foreground">
        <Link to="/wiedza" className="hover:text-primary">← Wiedza</Link>
      </nav>

      <header className="mb-8">
        <span className="inline-block rounded-full border border-border/60 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
          Mykologia · Dermatologia
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl">
          Malassezia — chromofory, pigmenty i wpływ na skórę
        </h1>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          Krótkie kompendium: czy grzyby <em>Malassezia</em> mają chromatofory, jak zmieniają kolor
          skóry, dlaczego skóra staje się wiotka oraz jak na grzyba wpływa światło i pielęgnacja.
        </p>
      </header>

      <aside aria-label="Spis treści" className="mb-12 rounded-xl border border-border/60 bg-card p-5">
        <div className="text-xs uppercase tracking-wider text-muted-foreground">Spis treści</div>
        <ol className="mt-3 grid gap-1.5 sm:grid-cols-2">
          {TOC.map((t, i) => (
            <li key={t.id} className="text-sm">
              <a
                href={`#${t.id}`}
                onClick={(e) => handleAnchorClick(e, t.id)}
                className="flex gap-2 text-foreground hover:text-primary"
              >
                <span className="text-muted-foreground">{String(i + 1).padStart(2, "0")}.</span>
                <span>{t.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </aside>

      <Section id="sprostowanie" title="Czy grzyby Malassezia mają chromatofory?">
        <p className="rounded-lg border border-border/60 bg-muted/30 px-4 py-3">
          Warto zacząć od sprostowania: grzyby z rodzaju <em>Malassezia</em> (jak wszystkie
          grzyby) <strong>nie posiadają chromatoforów</strong>. Chromatofory to komórki
          barwnikowe zwierząt (np. kameleonów) lub struktury bakterii fotosyntetyzujących.
        </p>
        <p className="mt-3">
          Grzyby nie potrzebują fotosyntezy ani dynamicznej zmiany koloru — dlatego ten termin
          w mykologii nie istnieje.
        </p>
      </Section>

      <Section id="pigmenty" title="Jak Malassezia zmienia kolor skóry">
        <PigmentyLayout imageUrl={pigmentySkoraAsset.url} />

        <dl className="mt-4 space-y-4">
          <PigmentItem name="Melanina">
            Ciemny pigment chroniący grzyba przed słońcem i układem odpornościowym człowieka.
          </PigmentItem>
          <PigmentItem name="Malassezyna">
            Niszczy ludzkie komórki barwnikowe (melanocyty), powodując jasne plamy na skórze występuje tylko w niektórych typach grzybic. Przypomina bielactwo, typowym przykładem jest "Łupierz pstry"
          </PigmentItem>
          <PigmentItem name="Pityriacitryna">
            Żółty barwnik działający jak naturalny filtr przeciwsłoneczny dla grzyba.
          </PigmentItem>
          <PigmentItem name=">>Pityrialakton<< (nadaj kolor zółtozielony odcień)" nameClassName="text-lime-300">
            Związek fluorescencyjny — sprawia, że zmieniona chorobowo skóra świeci na
            żółto-zielono w świetle lampy Wooda.
          </PigmentItem>
          <PigmentItem name=">>Pitryarubina<< nadaj kolor ciemno pomarańczowo brązowy" highlight>
            Czerwone pigmenty, które <strong>hamują reakcję obronną organizmu</strong> i podsycają stan zapalny.
          </PigmentItem>
        </dl>

        <div className="mt-8">
          <h3 className="font-display text-lg">Galeria — fluorescencja w lampie Wooda</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Dermatoskopia w świetle UV: pomarańczowo-czerwone punkty to porfiryny <em>Malassezia</em> oraz
            pitryarubina; zielonkawa poświata pochodzi od pitrialaktonu.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[fluo1, fluo2, fluo3, fluo4].map((img, i) => (
              <a
                key={img.asset_id}
                href={img.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-lg border border-border/60 bg-card shadow-sm transition hover:border-primary/60"
              >
                <img
                  src={img.url}
                  alt={`Fluorescencja Malassezia w lampie Wooda — ujęcie ${i + 1}`}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition duration-300 group-hover:scale-105" decoding="async"
                />
              </a>
            ))}
          </div>
        </div>
      </Section>

      <Section id="wiotka-skora" title="Dlaczego skóra staje się wiotka i cienka">
        <p>
          <em>Malassezia</em> żyje w naskórku i żywi się tłuszczami, wydzielając agresywne
          enzymy niszczące skórę:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Lipazy i fosfolipazy:</strong> rozkładają tłuszcze z ludzkiego sebum do
            drażniących kwasów. Niszczą barierę hydrolipidową, powodując masową utratę wody
            (TEWL). Skóra staje się sucha i cienka jak pergamin.
          </li>
          <li>
            <strong>Sfingomielinazy:</strong> niszczą ceramidy spajające naskórek — skóra
            traci elastyczność i łatwo ulega uszkodzeniom.
          </li>
          <li>
            <strong>Proteazy (SAPs):</strong> trawią białka odpowiedzialne za spójność komórek
            skóry.
          </li>
        </ul>
        <h3 className="mt-5 font-display text-lg">Mechanizm wiotczenia (pośredni)</h3>
        <p className="mt-2">
          Enzymy grzyba nie niszczą kolagenu bezpośrednio. Uwalniane przez nie kwasy tłuszczowe
          wywołują jednak przewlekły stan zapalny. To ludzki organizm, w odpowiedzi na ten stan,
          zaczyna produkować enzymy (<strong>metaloproteinazy</strong>), które niszczą własne
          włókna kolagenowe i elastynowe — prowadząc do zwiotczenia skóry.
        </p>
      </Section>

      <Section id="lojotok" title="Obszary łojotokowe (twarz, plecy)">
        <p>
          To nie grzyb wywołuje łojotok. Nadmiar sebum (z przyczyn hormonalnych czy stresu)
          tworzy idealne warunki do jego rozwoju. Obecność grzyba wywołuje jednak stan zapalny
          (np. ŁZS), który powoduje:
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>obrzęk i rozszerzenie „porów",</li>
          <li>
            <strong>akantozę</strong> — obronne pogrubienie i oszorstnienie naskórka,
          </li>
          <li>
            przyspieszone starzenie się skóry (<em>inflammaging</em>) w wyniku przewlekłego
            zapalenia.
          </li>
        </ul>
      </Section>

      <Section id="sucha-skora" title="Obszary suche — ścieńczenie i rozstępy">
        <p>
          <em>Malassezia</em> nie potrafi rosnąć w miejscach pozbawionych tłuszczu. Jeśli
          w suchych miejscach pojawiają się rozstępy i ścieńczenie skóry, winna jest zazwyczaj
          <strong> miejscowa sterydoterapia</strong>.
        </p>
        <p className="mt-3">
          Pacjenci często nadużywają maści sterydowych na świąd, co hamuje produkcję kolagenu,
          osłabia naczynia krwionośne i prowadzi do pękania skóry.
        </p>
      </Section>

      <Section id="swiatlo" title="Wpływ światła i filtrów UV">
        <p>
          Grzyby te są wrażliwe na <strong>światło niebieskie (400–470 nm)</strong> oraz UVA.
          Światło aktywuje porfiryny wewnątrz grzyba, wywołując zabójczy dla niego stres
          oksydacyjny.
        </p>
        <h3 className="mt-5 font-display text-lg">Odzież i okluzja</h3>
        <p className="mt-2">
          Noszenie czapek czy sztucznej odzieży odcina grzyba od niszczącego go światła,
          a pot i ciepło tworzą idealny, wilgotny mikroklimat do jego namnażania.
        </p>
        <h3 className="mt-5 font-display text-lg">Kremy z filtrem mineralnym</h3>
        <p className="mt-2">
          Sam tlenek cynku (ZnO) działa na grzyba hamująco i ogranicza łojotok. Jednak ciężkie,
          tłuste bazy tych kremów mogą stać się dla <em>Malassezia</em> doskonałą pożywką
          lipidową.
        </p>
      </Section>

      <Section id="ciekawostki" title="Ciekawostki pozamedyczne">
        <h3 className="mt-2 font-display text-lg">Tlenek cynku w budownictwie</h3>
        <p className="mt-2">
          Znany jako <strong>biel cynkowa</strong>, jest jedynie dodatkiem do gładzi
          szpachlowych (bazą jest gips lub wapno). Działa tam jako biały pigment chroniący
          ścianę przed grzybami i żółknięciem.
        </p>
        <h3 className="mt-5 font-display text-lg">Teflon a fluor</h3>
        <p className="mt-2">
          Teflon (PTFE) jest biologicznie obojętny — jego silne wiązania chemiczne sprawiają,
          że nie jest trawiony ani przez człowieka, ani przez bakterie. Drobnoustroje nie
          potrafią „odczepić" z niego fluoru. Szkodliwe związki <strong>PFAS</strong> używane
          przy jego produkcji odkładają się w tkankach, co zostało szeroko udowodnione
          w toksykologii, ale nie mają one związku z syntezą sterydów przez bakterie skórne.
        </p>
      </Section>

      <Section id="zrodla" title="Źródła i materiały">
        <a
          href={pdfAsset.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-4 rounded-xl border border-border/60 bg-card p-4 transition hover:border-primary/50"
        >
          <div className="min-w-0">
            <div className="font-medium text-foreground">Malassezia — chromofory, pigmenty i fototerapia</div>
            <div className="mt-1 text-xs text-muted-foreground">PDF — pełne opracowanie źródłowe</div>
          </div>
          <span className="shrink-0 text-sm text-primary">Pobierz →</span>
        </a>
        <ul className="mt-4 space-y-2 text-sm">
          <li>
            <Link to="/wiedza/malassezia-lojotok-wlosy" className="text-primary hover:underline">
              Powiązane: Malassezia, łojotok i włosy — laserowe terapie →
            </Link>
          </li>
          <li>
            <Link to="/wiedza" className="text-primary hover:underline">
              Wróć do bazy wiedzy →
            </Link>
          </li>
        </ul>
      </Section>
    </main>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-12 scroll-mt-20 space-y-3">
      <h2 className="font-display text-2xl">{title}</h2>
      <div className="text-sm leading-relaxed text-foreground sm:text-base">{children}</div>
    </section>
  );
}

function PigmentItem({ name, children, highlight, nameClassName }: { name: string; children: React.ReactNode; highlight?: boolean; nameClassName?: string }) {
  return (
    <div
      className={
        highlight
          ? "relative rounded-lg border-2 p-5"
          : "rounded-lg border border-border bg-card p-5 shadow-sm"
      }
      style={
        highlight
          ? {
              borderColor: "oklch(0.55 0.14 45)",
              background:
                "linear-gradient(135deg, oklch(0.32 0.06 45 / 0.55), oklch(0.26 0.05 35 / 0.45))",
              boxShadow:
                "0 0 0 1px oklch(0.55 0.14 45 / 0.5), 0 18px 40px -20px oklch(0.55 0.14 45 / 0.55)",
            }
          : undefined
      }
    >
      {highlight && (
        <span
          className="absolute -top-2.5 left-4 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
          style={{ backgroundColor: "oklch(0.62 0.16 50)", color: "oklch(0.16 0.02 40)" }}
        >
          Kluczowy fakt
        </span>
      )}
      <dt
        className="font-display text-lg font-semibold tracking-tight sm:text-xl"
        style={highlight ? { color: "oklch(0.82 0.11 60)" } : undefined}
      >
        {!highlight ? <span className={nameClassName ?? "text-sky-200"}>{name}</span> : name}
      </dt>
      <dd className="mt-2 text-base leading-relaxed text-foreground sm:text-lg">
        {children}
      </dd>
    </div>
  );
}

type Breakpoint = "mobile" | "tablet" | "desktop";
type Placement = "left" | "right" | "top";

const BP_LABELS: Record<Breakpoint, string> = {
  mobile: "Mobile",
  tablet: "Tablet",
  desktop: "Desktop",
};

const PLACEMENT_LABELS: Record<Placement, string> = {
  left: "Lewo",
  right: "Prawo",
  top: "Nad tekstem",
};

const DEFAULTS: Record<Breakpoint, Placement> = {
  mobile: "top",
  tablet: "left",
  desktop: "left",
};

const STORAGE_KEY = "malassezia-pigmenty-layout";

function useActiveBreakpoint(): Breakpoint {
  const [bp, setBp] = useState<Breakpoint>("desktop");
  useEffect(() => {
    if (typeof window === "undefined") return;
    const compute = () => {
      const w = window.innerWidth;
      setBp(w < 640 ? "mobile" : w < 1024 ? "tablet" : "desktop");
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);
  return bp;
}

function PigmentyLayout({ imageUrl }: { imageUrl: string }) {
  const [layout, setLayout] = useState<Record<Breakpoint, Placement>>(DEFAULTS);
  const bp = useActiveBreakpoint();

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLayout({ ...DEFAULTS, ...JSON.parse(raw) });
    } catch {}
  }, []);

  const update = (placement: Placement) => {
    setLayout((prev) => {
      const next = { ...prev, [bp]: placement };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const current = layout[bp];
  const isStacked = current === "top";
  const containerClass = isStacked
    ? "flex flex-col gap-6"
    : current === "right"
      ? "grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(180px,260px)] sm:gap-8 sm:items-start"
      : "grid gap-6 sm:grid-cols-[minmax(180px,260px)_minmax(0,1fr)] sm:gap-8 sm:items-start";

  const figure = (
    <figure className={isStacked ? "max-w-sm" : "sm:sticky sm:top-20"}>
      <img
        src={imageUrl}
        alt="Dermatoskopia skóry z widocznymi przebarwieniami od pigmentów Malassezia"
        className="aspect-square w-full rounded-lg border border-border/60 object-cover shadow-sm"
        loading="lazy" decoding="async"
      />
      <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">
        Dermatoskopia — charakterystyczne brązowo-różowe przebarwienia od pigmentów <em>Malassezia</em>.
      </figcaption>
    </figure>
  );

  const text = (
    <div>
      <p>
        Choć grzyby te nie mają chromatoforów, produkują specyficzne brązowe barwniki nadające
        skórze charakterystyczne przebarwienia.
      </p>
      <p className="mt-4">
        Niektóre podtypy <em>Malassezia</em> produkują związki chemiczne w swoich komórkach. To one
        odpowiadają m.in. za objawy łupieżu pstrego lub zmiany przypominające bielactwo:
      </p>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border/60 bg-muted/30 p-3 text-xs">
        <span className="font-medium uppercase tracking-wider text-muted-foreground">
          Układ ({BP_LABELS[bp]})
        </span>
        <div className="flex gap-1" role="group" aria-label="Pozycja zdjęcia">
          {(Object.keys(PLACEMENT_LABELS) as Placement[]).map((p) => {
            const active = current === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => update(p)}
                aria-pressed={active}
                className={
                  "rounded-md border px-2.5 py-1 transition " +
                  (active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:border-primary/50")
                }
              >
                {PLACEMENT_LABELS[p]}
              </button>
            );
          })}
        </div>
        <span className="text-muted-foreground/80">
          Ustawienie zapisywane osobno dla każdej rozdzielczości.
        </span>
      </div>
      <div className={containerClass}>
        {current === "right" ? (
          <>
            {text}
            {figure}
          </>
        ) : (
          <>
            {figure}
            {text}
          </>
        )}
      </div>
    </div>
  );
}
