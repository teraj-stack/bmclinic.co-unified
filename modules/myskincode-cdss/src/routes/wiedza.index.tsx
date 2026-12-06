import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import laddThumb from "@/assets/ladd/plazmoporacja.jpg.asset.json";
import malasseziaThumb from "@/assets/wiedza/obwisla-skora-przepisy.png.asset.json";
import chromoforyThumb from "@/assets/wiedza/malassezia-chromofory-light.jpg.asset.json";
import picoThumb from "@/assets/pico-device.webp.asset.json";
import cl300FototermolizaThumb from "@/assets/cl300/cl300-fototermoliza.png.asset.json";
import cl300PenetrationThumb from "@/assets/cl300/skin-penetration-who.jpeg.asset.json";
import cl300SpectrumThumb from "@/assets/cl300/spectrum-pochlaniania.png.asset.json";

export const Route = createFileRoute("/wiedza/")({
  head: () => ({
    meta: [
      { title: "Wiedza — Bujok Medical" },
      { name: "description", content: "Baza wiedzy o technologiach i protokołach zabiegowych." },
      { property: "og:title", content: "Wiedza — Bujok Medical" },
      { property: "og:description", content: "Baza wiedzy o technologiach i protokołach zabiegowych." },
      { property: "og:url", content: "https://myskincode.dev/wiedza" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://myskincode.dev/wiedza" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Wiedza — Bujok Medical",
        description: "Baza wiedzy o technologiach i protokołach zabiegowych.",
        url: "https://myskincode.dev/wiedza",
        inLanguage: "pl-PL",
        isPartOf: { "@type": "WebSite", name: "myskincode.dev", url: "https://myskincode.dev" },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: [
            { "@type": "ListItem", position: 1, url: "https://myskincode.dev/wiedza/ladd-prp", name: "LADD-PRP" },
            { "@type": "ListItem", position: 2, url: "https://myskincode.dev/wiedza/malassezia-lojotok-wlosy", name: "Malassezia, łojotok i włosy" },
            { "@type": "ListItem", position: 3, url: "https://myskincode.dev/wiedza/malassezia-chromofory", name: "Malassezia — barwniki, enzymy i fototerapia" },
            { "@type": "ListItem", position: 4, url: "https://myskincode.dev/wiedza/prawdziwa-przyczyna-wiotkosci-skory", name: "Prawdziwa przyczyna wiotkości skóry" },
            { "@type": "ListItem", position: 5, url: "https://myskincode.dev/wiedza/laserowe-usuwanie-tatuazu", name: "Laserowe usuwanie tatuażu — efekty i rekonwalescencja" },
            { "@type": "ListItem", position: 6, url: "https://myskincode.dev/wiedza/nd-yag-technologia", name: "Laser Nd:YAG 1064 nm — technologia i mechanizm działania" },
            { "@type": "ListItem", position: 7, url: "https://myskincode.dev/wiedza/nd-yag-melasma", name: "Laser Nd:YAG 1064 nm w terapii melasmy (Dual Toning)" },
            { "@type": "ListItem", position: 8, url: "https://myskincode.dev/wiedza/nd-yag-naczynka", name: "Laser Nd:YAG 1064 nm na naczynka, rumień i żyły nóg" },
            { "@type": "ListItem", position: 9, url: "https://myskincode.dev/wiedza/nd-yag-parametry", name: "Parametry lasera Nd:YAG 1064 nm (CL300)" },
            { "@type": "ListItem", position: 10, url: "https://myskincode.dev/wiedza/nd-yag-porownanie", name: "Laser Nd:YAG 1064 nm — porównanie z konkurencją" },
            { "@type": "ListItem", position: 11, url: "https://myskincode.dev/wiedza/cl300-depilacja-ciemnych-fototypow", name: "CL300 — depilacja ciemnych fototypów (IV–VI)" },
            { "@type": "ListItem", position: 12, url: "https://myskincode.dev/wiedza/cl300-ustawienia-parametrow", name: "CL300 — ustawienia parametrów 755 nm i 1064 nm" },
            { "@type": "ListItem", position: 13, url: "https://myskincode.dev/wiedza/cl300-vs-gentlemax-pro", name: "CL300 vs Candela GentleMax Pro — porównanie" },
            { "@type": "ListItem", position: 14, url: "https://myskincode.dev/wiedza/cl300-laser-na-przebarwienia-melasma", name: "CL300 — laser Nd:YAG 1064 nm na melasmę i przebarwienia" },
            { "@type": "ListItem", position: 15, url: "https://myskincode.dev/wiedza/laser-na-przebarwienia", name: "Laser na przebarwienia — rodzaje, parametry i FAQ" },
            { "@type": "ListItem", position: 16, url: "https://myskincode.dev/wiedza/laser-ipl-fototerapia", name: "Laser IPL i fototerapia (400–1200 nm) — filtry i przeciwwskazania" },
            { "@type": "ListItem", position: 17, url: "https://myskincode.dev/wiedza/laser-ktp-pdl-naczyniowy", name: "Lasery naczyniowe: KTP 532 nm, PDL 595 nm i Nd:YAG 1064 nm" },
            { "@type": "ListItem", position: 18, url: "https://myskincode.dev/wiedza/laser-tulowy-1927-vs-co2", name: "Laser tulowy 1927 nm i 1550 nm vs laser frakcyjny CO₂" },
            { "@type": "ListItem", position: 19, url: "https://myskincode.dev/wiedza/laser-pikosekundowy-el950", name: "Laser pikosekundowy EL950 (532/755/1064 nm) — przebarwienia, blizny i tatuaże" },
          ],
        },
      }),
    }],
  }),

  component: WiedzaPage,
});

type Article = {
  to:
    | "/wiedza/ladd-prp"
    | "/wiedza/malassezia-lojotok-wlosy"
    | "/wiedza/malassezia-chromofory"
    | "/wiedza/prawdziwa-przyczyna-wiotkosci-skory"
    | "/wiedza/laserowe-usuwanie-tatuazu"
    | "/wiedza/nd-yag-technologia"
    | "/wiedza/nd-yag-melasma"
    | "/wiedza/nd-yag-naczynka"
    | "/wiedza/nd-yag-parametry"
    | "/wiedza/nd-yag-porownanie"
    | "/wiedza/cl300-depilacja-ciemnych-fototypow"
    | "/wiedza/cl300-ustawienia-parametrow"
    | "/wiedza/cl300-vs-gentlemax-pro"
    | "/wiedza/cl300-laser-na-przebarwienia-melasma"
    | "/wiedza/laser-na-przebarwienia"
    | "/wiedza/laser-ipl-fototerapia"
    | "/wiedza/laser-ktp-pdl-naczyniowy"
    | "/wiedza/laser-tulowy-1927-vs-co2"
    | "/wiedza/laser-pikosekundowy-el950";
  title: string;
  desc: string;
  tag: string;
  thumb: string;
  altText?: string;
  fit?: "cover" | "contain";
};

const ARTICLES: Article[] = [
  {
    to: "/wiedza/ladd-prp",
    title: "LADD-PRP",
    desc: "Terapia LADD z osoczem bogatopłytkowym — plazmoporacja i czynniki wzrostu.",
    tag: "Terapia LADD",
    thumb: laddThumb.url,
    altText: "Terapia LADD-PRP",
  },
  {
    to: "/wiedza/malassezia-lojotok-wlosy",
    title: "Malassezia, łojotok i włosy",
    desc: "Oś mikrozapalenia, rola lipaz oraz laser tulowy 1927 nm i LADD w trychologii.",
    tag: "Trychologia",
    thumb: malasseziaThumb.url,
    fit: "contain",
  },
  {
    to: "/wiedza/malassezia-chromofory",
    title: "Malassezia — barwniki, enzymy i fototerapia",
    desc: "Pigmenty indolowe, enzymy niszczące barierę, wrażliwość na światło 415/630 nm i fototermoliza.",
    tag: "Fototerapia",
    thumb: chromoforyThumb.url,
  },
  {
    to: "/wiedza/prawdziwa-przyczyna-wiotkosci-skory",
    title: "Prawdziwa przyczyna wiotkości skóry",
    desc: "Okluzja, brak ekspozycji na UV i paradoks filtrów mineralnych — co naprawdę napędza Malassezia pod barierami fizycznymi.",
    tag: "Fotobiologia",
    thumb: chromoforyThumb.url,
  },
  {
    to: "/wiedza/laserowe-usuwanie-tatuazu",
    title: "Laserowe usuwanie tatuażu — efekty i rekonwalescencja",
    desc: "Laser pikosekundowy EL950 vs Q-Switch: mechanizm fotomechaniczny, liczba sesji, oś czasu gojenia i pielęgnacja.",
    tag: "Laseroterapia",
    thumb: picoThumb.url,
    fit: "contain",
  },
  {
    to: "/wiedza/nd-yag-technologia",
    title: "Laser Nd:YAG 1064 nm — technologia i fizyka",
    desc: "Penetracja do 4 mm, chromofory, czas relaksacji termicznej (TRT), impuls 0,1 ms i moc 5000 W w CL300.",
    tag: "Nd:YAG · Hub",
    thumb: cl300FototermolizaThumb.url,
    fit: "contain",
  },
  {
    to: "/wiedza/nd-yag-melasma",
    title: "Laser Nd:YAG 1064 nm na melasmę (Dual Toning)",
    desc: "Wyciszenie komponenty naczyniowej i zapalnej, protokół submilisekundowy 0,1 ms oraz profilaktyka PIH.",
    tag: "Nd:YAG · Hub",
    thumb: cl300PenetrationThumb.url,
    fit: "contain",
  },
  {
    to: "/wiedza/nd-yag-naczynka",
    title: "Laser Nd:YAG 1064 nm na naczynka i rumień",
    desc: "Mikronaczynia twarzy (1–3 ms bez purpury), rumień trądziku różowatego, żyły kończyn 1–3 mm i naczyniaki.",
    tag: "Nd:YAG · Hub",
    thumb: cl300SpectrumThumb.url,
    fit: "contain",
  },
  {
    to: "/wiedza/nd-yag-parametry",
    title: "Parametry lasera Nd:YAG 1064 nm (CL300)",
    desc: "Dobór impulsu 0,1–300 ms, plamki 3–24 mm, fluencji 1–110 J/cm² i chłodzenia wg fototypu oraz wskazania.",
    tag: "Nd:YAG · Hub",
    thumb: cl300SpectrumThumb.url,
    fit: "contain",
  },
  {
    to: "/wiedza/nd-yag-porownanie",
    title: "Laser Nd:YAG 1064 nm — porównanie z konkurencją",
    desc: "CL300 Nd:YAG vs klasyczne systemy długoimpulsowe, aleksandryt 755 nm, IPL oraz KTP 532 / PDL 595 nm.",
    tag: "Nd:YAG · Hub",
    thumb: cl300FototermolizaThumb.url,
    fit: "contain",
  },
  {
    to: "/wiedza/cl300-depilacja-ciemnych-fototypow",
    title: "CL300 — depilacja ciemnych fototypów (IV–VI)",
    desc: "Bezpieczna epilacja fototypów IV–VI falą 1064 nm: impuls 10–60 ms, korekta fluencji, plamki 10–24 mm i profilaktyka PIH.",
    tag: "CL300 · Hub",
    thumb: cl300PenetrationThumb.url,
    fit: "contain",
  },
  {
    to: "/wiedza/cl300-ustawienia-parametrow",
    title: "CL300 — ustawienia parametrów 755/1064 nm",
    desc: "Dobór długości fali, plamki 3–24 mm, impulsu 0,1–300 ms, miareczkowanie fluencji i punkty końcowe zabiegu.",
    tag: "CL300 · Hub",
    thumb: cl300SpectrumThumb.url,
    fit: "contain",
  },
  {
    to: "/wiedza/cl300-vs-gentlemax-pro",
    title: "CL300 vs Candela GentleMax Pro",
    desc: "Porównanie dwufalowych platform 755/1064 nm: zakres impulsu 0,1–300 ms vs 0,25–100 ms, plamki 24 mm i chłodzenie.",
    tag: "CL300 · Hub",
    thumb: cl300FototermolizaThumb.url,
    fit: "contain",
  },
  {
    to: "/wiedza/cl300-laser-na-przebarwienia-melasma",
    title: "CL300 — laser Nd:YAG 1064 nm na melasmę i przebarwienia",
    desc: "Dobór fali 1064 nm i 755 nm na przebarwienia posłoneczne, hormonalne i PIH, liczba sesji oraz profilaktyka nawrotów.",
    tag: "CL300 · Hub",
    thumb: cl300SpectrumThumb.url,
    fit: "contain",
  },
  {
    to: "/wiedza/laser-na-przebarwienia",
    title: "Laser na przebarwienia — rodzaje, parametry i FAQ",
    desc: "Jak działa laser na przebarwienia, jaki wybrać (Pico EL950, tulowy 1927 nm, CL300 755/1064 nm), tabela parametrów i profilaktyka nawrotów.",
    tag: "Laseroterapia · Hub",
    thumb: cl300SpectrumThumb.url,
    fit: "contain",
  },
  {
    to: "/wiedza/laser-ipl-fototerapia",
    title: "Laser IPL i fototerapia (400–1200 nm) — filtry i przeciwwskazania",
    desc: "Czy IPL to laser, jak działają filtry odcinające 430–750 nm (BM14/IPLS1), fotoodmładzanie, rumień, trądzik i porównanie z laserem medycznym.",
    tag: "IPL · Hub",
    thumb: cl300FototermolizaThumb.url,
    fit: "contain",
  },
  {
    to: "/wiedza/laser-ktp-pdl-naczyniowy",
    title: "Lasery naczyniowe: KTP 532 nm, PDL 595 nm i Nd:YAG 1064 nm",
    desc: "Porównanie trzech długości fal na teleangiektazje twarzy, rumień, trądzik różowaty, naczyniaki rubinowe i żyły nóg (1–3 mm).",
    tag: "Naczynia · Hub",
    thumb: cl300PenetrationThumb.url,
    fit: "contain",
  },
  {
    to: "/wiedza/laser-tulowy-1927-vs-co2",
    title: "Laser tulowy 1927 nm i 1550 nm vs laser frakcyjny CO₂",
    desc: "Porównanie głębokości działania, rekonwalescencji (2–4 dni vs 7–14 dni), przebarwień, melasmy, blizn oraz terapii LADD.",
    tag: "Tulowy · Hub",
    thumb: cl300SpectrumThumb.url,
    fit: "contain",
  },
  {
    to: "/wiedza/laser-pikosekundowy-el950",
    title: "Laser pikosekundowy EL950 (532/755/1064 nm) — efekty i sondy",
    desc: "Efekt fotomechaniczny vs Q-Switch, zjawisko LIOB w sondach Honeycomb 755 / Red / Golden 1064 nm na przebarwienia, blizny i tatuaże.",
    tag: "Pico · Hub",
    thumb: picoThumb.url,
    fit: "contain",
  },
];


function WiedzaPage() {
  const PAGE_SIZE_OPTIONS = [4, 8, 12];
  const PAGE_SIZE_STORAGE_KEY = "wiedza:pageSize";
  const { user } = useAuth();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(() => {
    if (typeof window === "undefined") return 4;
    const raw = window.localStorage.getItem(PAGE_SIZE_STORAGE_KEY);
    const n = raw ? Number(raw) : NaN;
    return PAGE_SIZE_OPTIONS.includes(n) ? n : 4;
  });
  const hydratedFromProfile = useRef(false);

  // Load preference from profile when user is available
  useEffect(() => {
    if (!user) {
      hydratedFromProfile.current = false;
      return;
    }
    let cancelled = false;
    (async () => {
      const { data } = await supabase
        .from("profiles")
        .select("wiedza_page_size")
        .eq("id", user.id)
        .maybeSingle();
      if (cancelled) return;
      const n = Number(data?.wiedza_page_size);
      if (PAGE_SIZE_OPTIONS.includes(n)) {
        setPageSize(n);
      }
      hydratedFromProfile.current = true;
    })();
    return () => {
      cancelled = true;
    };
  }, [user]);

  // Persist locally + sync to profile when authenticated
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(PAGE_SIZE_STORAGE_KEY, String(pageSize));
    }
    if (user && hydratedFromProfile.current) {
      supabase
        .from("profiles")
        .update({ wiedza_page_size: pageSize })
        .eq("id", user.id)
        .then(() => {});
    }
  }, [pageSize, user]);


  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ARTICLES;
    const terms = q.split(/\s+/).filter(Boolean);
    return ARTICLES.filter((a) => {
      const hay = `${a.title} ${a.desc} ${a.tag}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paged = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);


  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-8 sm:mb-12">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Baza wiedzy</p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl">Baza wiedzy o technologiach medycznych</h1>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Materiały o technologiach, urządzeniach i protokołach. Wybierz temat, aby przejść do szczegółowej strony.
        </p>

        {user && (
          <Link
            to="/architektura"
            className="mt-5 inline-flex items-center gap-2 rounded-lg border border-primary/40 bg-primary/5 px-4 py-2.5 text-sm text-foreground transition hover:border-primary hover:bg-primary/10"
          >
            <span className="inline-block rounded-full bg-primary/20 px-2 py-0.5 text-[10px] uppercase tracking-wider text-primary">
              Wewnętrzne
            </span>
            <span>Architektura systemu — dokumentacja techniczna (7 not)</span>
            <span className="text-primary">→</span>
          </Link>
        )}

        <div className="mt-6 max-w-xl">
          <label htmlFor="wiedza-search" className="sr-only">
            Szukaj artykułów
          </label>
          <div className="relative">
            <input
              id="wiedza-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Szukaj po słowach kluczowych, np. „laser”, „LADD”, „IPL”…"
              className="w-full rounded-lg border border-border/60 bg-card px-4 py-2.5 pr-10 text-sm outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setPage(1);
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
                aria-label="Wyczyść"
              >
                ×
              </button>
            )}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground" aria-live="polite">
              {filtered.length} z {ARTICLES.length} artykułów
              {totalPages > 1 && ` · strona ${currentPage} z ${totalPages}`}
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <label htmlFor="wiedza-page-size">Na stronę:</label>
              <div className="inline-flex overflow-hidden rounded-md border border-border/60">
                {PAGE_SIZE_OPTIONS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => {
                      setPageSize(n);
                      setPage(1);
                    }}
                    aria-pressed={pageSize === n}
                    className={`px-2.5 py-1 transition ${
                      pageSize === n
                        ? "bg-primary text-primary-foreground"
                        : "bg-card hover:bg-muted"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>
      </header>

      {filtered.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border/60 p-8 text-center text-sm text-muted-foreground">
          Brak wyników dla „{query}”. Spróbuj innego słowa kluczowego.
        </p>
      ) : (
        <>
          <section className="grid gap-5 sm:grid-cols-2">
            {paged.map((a) => (
              <Link
                key={a.to}
                to={a.to}
                className="group overflow-hidden rounded-xl border border-border/60 bg-card transition hover:border-primary/50 hover:shadow-sm"
              >
                <div
                  className={`aspect-[16/10] w-full overflow-hidden ${
                    a.fit === "contain"
                      ? "bg-gradient-to-br from-muted/60 to-background p-4 sm:p-6"
                      : "bg-muted"
                  }`}
                >
                  <img
                    src={a.thumb}
                    alt={a.altText ?? a.title}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                      a.fit === "contain" ? "object-contain" : "object-cover object-center"
                    }`} decoding="async"
                  />
                </div>
                <div className="p-5">
                  <span className="inline-block rounded-full border border-border/60 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
                    {a.tag}
                  </span>
                  <h2 className="mt-3 font-display text-xl group-hover:text-primary">{a.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{a.desc}</p>
                  <span className="mt-3 inline-block text-xs text-primary opacity-0 transition group-hover:opacity-100">
                    Czytaj →
                  </span>
                </div>
              </Link>
            ))}
          </section>

          {totalPages > 1 && (
            <nav
              className="mt-8 flex items-center justify-center gap-2"
              aria-label="Paginacja wyników"
            >
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="rounded-md border border-border/60 bg-card px-3 py-1.5 text-sm transition hover:border-primary/50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                ← Poprzednia
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  aria-current={n === currentPage ? "page" : undefined}
                  className={`h-9 min-w-9 rounded-md border px-3 text-sm transition ${
                    n === currentPage
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border/60 bg-card hover:border-primary/50"
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="rounded-md border border-border/60 bg-card px-3 py-1.5 text-sm transition hover:border-primary/50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Następna →
              </button>
            </nav>
          )}
        </>
      )}

    </main>
  );
}
