import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import deviceAsset from "@/assets/tulowy/tulowy-device.png.asset.json";
import deviceAssetAvif from "@/assets/tulowy/tulowy-device.png.avif.asset.json";
import deviceAssetWebp from "@/assets/tulowy/tulowy-device.png.webp.asset.json";
import { PictureCdn } from "@/components/PictureCdn";
import logoAsset from "@/assets/tulowy/bujok-logo.jpg.asset.json";
import penetrationAsset from "@/assets/tulowy/tulowy-penetration.png.asset.json";
import penetrationWhoAsset from "@/assets/tulowy/tulowy-penetration-who.jpeg.asset.json";
import absorptionAsset from "@/assets/tulowy/tulowy-zakresy.png.asset.json";
import lavclearAsset from "@/assets/tulowy/tulowy-lavclear.png.asset.json";
import modesAsset from "@/assets/tulowy/tulowy-konce.png.asset.json";
import effectsAsset from "@/assets/tulowy/tulowy-effects.png.asset.json";
import histologyAsset from "@/assets/tulowy/tulowy-histology.png.asset.json";
import paramsAsset from "@/assets/tulowy/tulowy-params.png.asset.json";
import schematAsset from "@/assets/tulowy/tulowy-schemat.jpg.asset.json";
import zastosowanieAsset from "@/assets/tulowy/tulowy-zastosowanie.png.asset.json";
import schematAsset__avif from "@/assets/tulowy/tulowy-schemat.jpg.avif.asset.json";
import schematAsset__webp from "@/assets/tulowy/tulowy-schemat.jpg.webp.asset.json";

export const Route = createFileRoute("/tulowy")({
 head: () => ({
    meta: [
      { title: "Laser Tulowy Er:YAG-glass — Bujok Medical" },
      {
        name: "description",
        content:
          "Laser tulowy Er:YAG-glass — precyzyjny zabieg frakcyjny dla skóry twarzy i ciała. Bujok Medical.",
      },
      { property: "og:title", content: "Laser Tulowy Er:YAG-glass" },
      {
        property: "og:description",
        content:
          "Frakcyjna ablacja, kontrolowana koagulacja, krótki czas rekonwalescencji.",
      },
      { property: "og:url", content: "https://myskincode.dev/tulowy" },
      { property: "og:type", content: "product" },
    ],
    links: [{ rel: "canonical", href: "https://myskincode.dev/tulowy" }],

    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        name: "Laser Tulowy Er:YAG-glass (LavClear)",
        category: "Fractional thulium laser",
        description:
          "Laser tulowy Er:YAG-glass — frakcyjna ablacja i kontrolowana koagulacja dla twarzy i ciała, bezpieczny także dla ciemnej skóry.",
        brand: { "@type": "Brand", name: "LavClear" },
        url: "https://myskincode.dev/tulowy",
      }),
    }],
  }),
  component: TulowyPage,
});

function TulowyPage() {
  const [extraImages, setExtraImages] = useState<{ src: string; title: string; caption: string }[]>([]);
  const baseGallery = [
    { src: absorptionAsset.url, title: "Spektrum absorpcji", caption: "Porównanie długości fal: 1064 / 1320 / 1550 / 1927 / 10600 nm." },
    { src: penetrationAsset.url, title: "Głębokość penetracji", caption: "Wpływ długości fali na głębokość penetracji i absorpcję w skórze ciemnej." },
    { src: penetrationWhoAsset.url, title: "Penetracja wg WHO", caption: "Procent promieniowania docierającego do poszczególnych warstw skóry w zależności od długości fali (źródło: WHO 1982)." },
    { src: zastosowanieAsset.url, title: "Zastosowanie", caption: "10 wskazań: zmarszczki, regeneracja kolagenu, przebarwienia, blizny, łysienie, regeneracja intymna." },
    { src: paramsAsset.url, title: "Parametry techniczne i tryby", caption: "Sondy, tryby pracy: ułamkowy, nieinwazyjny, przesuwania, prywatny." },
    { src: modesAsset.url, title: "Zastosowania kliniczne", caption: "10 wskazań — od zmarszczek po regenerację intymną." },
  ];
  const deviceTile = { src: deviceAsset.url, title: "Laser Tulowy Er:YAG-glass", caption: "Urządzenie Bujok Medical." };
  const gallery = [...baseGallery, ...extraImages, deviceTile];
  const handleAddImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newOnes = Array.from(files).map((f) => ({
      src: URL.createObjectURL(f),
      title: f.name.replace(/\.[^.]+$/, ""),
      caption: "Dodane zdjęcie",
    }));
    setExtraImages((prev) => [...prev, ...newOnes]);
    e.target.value = "";
  };
  const LIMITS = { title: 60, caption: 200 } as const;
  // Dozwolone: litery (w tym polskie), cyfry, spacje i podstawowa interpunkcja
  const ALLOWED = /^[\p{L}\p{N}\s.,!?:;()\-–—'"„""/&%+°]*$/u;
  const [extraErrors, setExtraErrors] = useState<Record<number, { title?: string; caption?: string }>>({});
  const removeExtra = (idx: number) => {
    setExtraImages((prev) => prev.filter((_, i) => i !== idx));
    setExtraErrors((prev) => {
      const next: typeof prev = {};
      Object.entries(prev).forEach(([k, v]) => {
        const i = Number(k);
        if (i < idx) next[i] = v;
        else if (i > idx) next[i - 1] = v;
      });
      return next;
    });
  };
  const updateExtra = (idx: number, field: "title" | "caption", value: string) => {
    const max = LIMITS[field];
    const trimmed = value.slice(0, max);
    let error: string | undefined;
    if (trimmed.length === 0 && field === "title") {
      error = "Tytuł nie może być pusty";
    } else if (!ALLOWED.test(trimmed)) {
      error = "Niedozwolone znaki";
    } else if (value.length > max) {
      error = `Maks. ${max} znaków`;
    }
    setExtraImages((prev) => prev.map((it, i) => (i === idx ? { ...it, [field]: trimmed } : it)));
    setExtraErrors((prev) => ({
      ...prev,
      [idx]: { ...prev[idx], [field]: error },
    }));
  };
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);

  const resetZoom = () => { setZoom(1); setPan({ x: 0, y: 0 }); };
  const goto = (delta: number) => {
    resetZoom();
    setLightbox((i) => (i === null ? null : (i + delta + gallery.length) % gallery.length));
  };

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") goto(1);
      if (e.key === "ArrowLeft") goto(-1);
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(z * 1.25, 6));
      if (e.key === "-") setZoom((z) => Math.max(z / 1.25, 1));
      if (e.key === "0") resetZoom();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [lightbox, gallery.length]);


  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6">

      {/* HERO */}
      <section className="grid grid-cols-1 gap-10 py-14 sm:gap-12 sm:py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-6">
          <span className="text-[10px] uppercase tracking-[0.4em] text-primary sm:text-[11px]">
            Bujok Medical · Nowość
          </span>
          <h1 className="mt-5 font-display text-[2.25rem] font-light leading-[1.05] sm:text-5xl md:text-6xl">
            Laser Tulowy
            <br />
            <span className="gold-gradient italic">Er:YAG-glass</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:mt-8 md:text-lg">
            Hybrydowa platforma laserowa łącząca długość fali tulu i Er:YAG-glass.
            Frakcyjna stymulacja skóry właściwej, redukcja blizn, zmian
            pigmentacyjnych i odmłodzenie skóry — z minimalnym czasem rekonwalescencji.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 sm:max-w-md">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-primary">Długość fali</dt>
              <dd className="mt-1 font-display text-2xl">1927 / 1550 nm</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-primary">Tryb</dt>
              <dd className="mt-1 font-display text-2xl">Frakcyjny</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-primary">Obszar</dt>
              <dd className="mt-1 font-display text-2xl">Twarz · Szyja · Ciało</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-primary">Rekonwalescencja</dt>
              <dd className="mt-1 font-display text-2xl">2–4 dni</dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/tulowy/konsultacja"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Otwórz panel konsultacji →
            </Link>
            <Link
              to="/"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary/50 px-6 py-3 text-sm font-medium text-primary transition hover:bg-primary/10"
            >
              ← Wróć do urządzeń
            </Link>
          </div>
        </div>

        {/* Device */}
        <div className="md:col-span-6">
          <div className="mx-auto w-full max-w-md rounded-xl bg-black gold-border p-4">
            <button
              type="button"
              onClick={() => setLightbox(gallery.length - 1)}
              className="relative mx-auto block w-full cursor-zoom-in"
              style={{ aspectRatio: "880 / 1160", maxWidth: "100%" }}
              aria-label="Powiększ zdjęcie urządzenia"
            >
              <PictureCdn
                fallback={deviceAsset}
                avif={deviceAssetAvif}
                webp={deviceAssetWebp}
                alt="Laser Tulowy Er:YAG-glass"
                className="absolute inset-0 h-full w-full object-contain"
                loading="eager"
                fetchPriority="high"
              />
            </button>
          </div>

        </div>
      </section>


      {/* SCHEMAT PENETRACJI */}
      <section className="border-t border-primary/15 py-14 sm:py-20">
        <span className="text-[10px] uppercase tracking-[0.4em] text-primary">Schemat działania</span>
        <h2 className="mt-4 font-display text-3xl font-light sm:text-4xl">
          Wiązka tulowa <span className="gold-gradient italic">1927 nm</span> vs erbowa <span className="gold-gradient italic">1550 nm</span>
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
          Porównanie głębokości penetracji obu długości fali w warstwach skóry — od warstwy rogowej po skórę właściwą.
        </p>
        <figure className="mt-10 rounded-xl bg-sky-100 p-4 shadow-lg sm:p-6">
          <PictureCdn
        fallback={schematAsset}
        avif={schematAsset__avif}
        webp={schematAsset__webp}
            alt="Schemat penetracji wiązki tulowej 1927 nm i erbowej 1550 nm w warstwach skóry"
            className="mx-auto block h-auto w-full max-w-4xl object-contain"
          />
        </figure>
      </section>

      {/* WSKAZANIA */}
      <section className="border-t border-primary/15 py-14 sm:py-20">
        <span className="text-[10px] uppercase tracking-[0.4em] text-primary">Wskazania</span>
        <h2 className="mt-4 font-display text-3xl font-light sm:text-4xl">
          Co możesz osiągnąć
        </h2>
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Fotostarzenie", "Wyrównanie kolorytu, redukcja przebarwień posłonecznych."],
            ["Blizny potrądzikowe", "Przebudowa kolagenu w obrębie blizn zanikowych."],
            ["Rozstępy", "Frakcyjna stymulacja w obrębie świeżych i dojrzałych rozstępów."],
            ["Drobne zmarszczki", "Wygładzenie okolicy oczu, ust i policzków."],
            ["Melasma", "Delikatne tryby powierzchniowe dla skóry wrażliwej."],
            ["Tekstura skóry", "Zwężenie porów, ujednolicenie powierzchni."],
          ].map(([title, desc]) => (
            <li
              key={title}
              className="rounded-xl border border-primary/20 bg-card p-6 transition hover:border-primary/50"
            >
              <h3 className="font-display text-lg text-primary">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* PARAMETRY */}
      <section className="border-t border-primary/15 py-14 sm:py-20">
        <span className="text-[10px] uppercase tracking-[0.4em] text-primary">Specyfikacja</span>
        <h2 className="mt-4 font-display text-3xl font-light sm:text-4xl">Parametry techniczne</h2>
        <div className="mt-10 overflow-hidden rounded-xl border border-primary/20">
          <table className="w-full text-sm">
            <tbody className="divide-y divide-primary/10">
              {[
                ["Typ lasera", "Tulowy (Tm:fiber) + Er:YAG-glass"],
                ["Długość fali", "1927 nm / 1550 nm"],
                ["Maks. energia", "do 60 mJ / mikrowiązka"],
                ["Gęstość", "100–400 spots / cm²"],
                ["Czas impulsu", "0.5–20 ms"],
                ["Skaner", "Galwanometryczny, kształty: kwadrat, koło, linia"],
                ["Chłodzenie", "Kontaktowe + powietrzne (Zimmer)"],
                ["Ekran", "Dotykowy IPS, intuicyjny interfejs"],
              ].map(([k, v]) => (
                <tr key={k} className="grid grid-cols-1 sm:grid-cols-[1fr_2fr]">
                  <td className="bg-card/50 px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-primary">{k}</td>
                  <td className="px-5 py-3 text-foreground">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* GALERIA MATERIAŁÓW */}
      <section className="border-t border-primary/15 py-14 sm:py-20">
        <span className="text-[10px] uppercase tracking-[0.4em] text-primary">Materiały producenta</span>
        <h2 className="mt-4 font-display text-3xl font-light sm:text-4xl">
          LavClear<sup>®</sup> — dokumentacja
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
          Wykresy absorpcji, parametry techniczne, tryby pracy, efekty kliniczne
          oraz obraz histologiczny — pełna dokumentacja lasera tulowego Er:YAG-glass.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <label className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-primary/50 px-5 py-2 text-sm font-medium text-primary transition hover:bg-primary/10">
            + Dodaj zdjęcie na kafel
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleAddImage}
              className="sr-only"
            />
          </label>
          {extraImages.length > 0 && (
            <span className="text-xs text-muted-foreground">
              Dodane: {extraImages.length}
            </span>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {gallery.slice(0, -1).map((img, idx) => {
            const extraIdx = idx - baseGallery.length;
            const isExtra = extraIdx >= 0 && extraIdx < extraImages.length;
            return (
              <figure
                key={`${img.title}-${idx}`}
                className="relative overflow-hidden rounded-xl border border-primary/20 bg-card transition hover:border-primary/50"
              >
                {isExtra && (
                  <button
                    type="button"
                    onClick={() => removeExtra(extraIdx)}
                    className="absolute right-3 top-3 z-10 rounded-full border border-primary/40 bg-black/60 px-3 py-1 text-xs text-primary transition hover:bg-primary hover:text-primary-foreground"
                    aria-label="Usuń zdjęcie"
                  >
                    ✕
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setLightbox(idx)}
                  className="block w-full cursor-zoom-in bg-white"
                  aria-label={`Powiększ: ${img.title}`}
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    loading="lazy"
                    className="h-auto w-full object-contain transition group-hover:scale-[1.02]" decoding="async"
                  />
                </button>
                <figcaption className="p-5">
                  {isExtra ? (
                    <>
                      <input
                        type="text"
                        value={img.title}
                        maxLength={LIMITS.title}
                        onChange={(e) => updateExtra(extraIdx, "title", e.target.value)}
                        placeholder="Tytuł zdjęcia"
                        aria-invalid={!!extraErrors[extraIdx]?.title}
                        className="w-full bg-transparent font-display text-lg text-primary outline-none focus:border-b focus:border-primary/40"
                      />
                      <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                        <span className="text-destructive">{extraErrors[extraIdx]?.title ?? ""}</span>
                        <span>{img.title.length}/{LIMITS.title}</span>
                      </div>
                      <textarea
                        value={img.caption}
                        maxLength={LIMITS.caption}
                        onChange={(e) => updateExtra(extraIdx, "caption", e.target.value)}
                        placeholder="Krótki opis / etykieta"
                        rows={2}
                        aria-invalid={!!extraErrors[extraIdx]?.caption}
                        className="mt-1 w-full resize-none bg-transparent text-sm text-muted-foreground outline-none focus:border-b focus:border-primary/40"
                      />
                      <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                        <span className="text-destructive">{extraErrors[extraIdx]?.caption ?? ""}</span>
                        <span>{img.caption.length}/{LIMITS.caption}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <h3 className="font-display text-lg text-primary">{img.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{img.caption}</p>
                    </>
                  )}
                </figcaption>
              </figure>
            );
          })}
        </div>

      </section>

      {/* LIGHTBOX */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={gallery[lightbox].title}
        >
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
            className="absolute right-4 top-4 z-10 rounded-full border border-primary/40 bg-black/60 px-4 py-2 text-sm text-primary transition hover:bg-primary hover:text-primary-foreground"
            aria-label="Zamknij"
          >
            ✕ Zamknij
          </button>

          {/* Zoom toolbar */}
          <div
            className="absolute left-1/2 top-4 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-primary/40 bg-black/60 px-2 py-1 text-primary"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(z / 1.25, 1))}
              className="rounded-full px-3 py-1 text-base transition hover:bg-primary hover:text-primary-foreground"
              aria-label="Pomniejsz"
            >−</button>
            <button
              type="button"
              onClick={resetZoom}
              className="min-w-[3.5rem] rounded-full px-2 py-1 text-xs tabular-nums transition hover:bg-primary hover:text-primary-foreground"
              aria-label="Resetuj zoom"
            >{Math.round(zoom * 100)}%</button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(z * 1.25, 6))}
              className="rounded-full px-3 py-1 text-base transition hover:bg-primary hover:text-primary-foreground"
              aria-label="Powiększ"
            >+</button>
          </div>

          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); goto(-1); }}
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-primary/40 bg-black/60 px-4 py-3 text-primary transition hover:bg-primary hover:text-primary-foreground sm:left-6"
            aria-label="Poprzednie"
          >
            ←
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); goto(1); }}
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-primary/40 bg-black/60 px-4 py-3 text-primary transition hover:bg-primary hover:text-primary-foreground sm:right-6"
            aria-label="Następne"
          >
            →
          </button>
          <figure
            className="flex max-h-full max-w-6xl flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="overflow-hidden rounded-lg bg-white"
              onWheel={(e) => {
                e.preventDefault();
                const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
                setZoom((z) => Math.min(Math.max(z * factor, 1), 6));
              }}
              onDoubleClick={() => (zoom === 1 ? setZoom(2) : resetZoom())}
              onPointerDown={(e) => {
                if (zoom === 1) return;
                (e.target as HTMLElement).setPointerCapture(e.pointerId);
                setDrag({ x: e.clientX - pan.x, y: e.clientY - pan.y });
              }}
              onPointerMove={(e) => {
                if (!drag) return;
                setPan({ x: e.clientX - drag.x, y: e.clientY - drag.y });
              }}
              onPointerUp={() => setDrag(null)}
              onPointerCancel={() => setDrag(null)}
              style={{ cursor: zoom === 1 ? "zoom-in" : drag ? "grabbing" : "grab", touchAction: "none" }}
            >
              <img
                src={gallery[lightbox].src}
                alt={gallery[lightbox].title}
                draggable={false}
                className="max-h-[80vh] w-auto max-w-full select-none object-contain transition-transform duration-150"
                style={{
                  transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                  transformOrigin: "center center",
                }} loading="lazy" decoding="async"
              />
            </div>
            <figcaption className="text-center">
              <h3 className="font-display text-lg text-primary">{gallery[lightbox].title}</h3>
              <p className="mt-1 text-sm text-white/70">{gallery[lightbox].caption}</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-primary/70">
                {lightbox + 1} / {gallery.length} · scroll / dwuklik = zoom, przeciągnij aby przesunąć
              </p>
            </figcaption>
          </figure>
        </div>
      )}

    </main>
  );
}

