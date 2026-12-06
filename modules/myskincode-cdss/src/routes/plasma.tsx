import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import wandIsoAsset from "@/assets/plasma/wand-iso.png.asset.json";
import wandIsoAvif from "@/assets/plasma/wand-iso.png.avif.asset.json";
import wandIsoWebp from "@/assets/plasma/wand-iso.png.webp.asset.json";
import faceArcsAsset from "@/assets/plasma/plasma5.png.asset.json";
import wandSkinAsset from "@/assets/plasma/plazma20.png.asset.json";
import { PictureCdn } from "@/components/PictureCdn";

import twinSkinAsset from "@/assets/plasma/twin-skin.png.asset.json";
import plasma18Asset from "@/assets/plasma/plasma18.png.asset.json";
import careModelAsset from "@/assets/plasma/care-model.png.asset.json";
import earthAsset from "@/assets/plasma/earth.png.asset.json";
import agingAsset from "@/assets/plasma/plasma-aging-3.png.asset.json";
import treatmentLiveAsset from "@/assets/plasma/plasma-treatment-live.png.asset.json";
import picoHandpieceAsset from "@/assets/plasma/pico-handpiece.png.asset.json";
import acneBaAsset from "@/assets/plasma/plasma-acne-ba.png.asset.json";
import plasma22Asset from "@/assets/plasma/plasma22.png.asset.json";
import collagenBaAsset from "@/assets/plasma/plasma-collagen-ba.png.asset.json";
import plasma18Asset__avif from "@/assets/plasma/plasma18.png.avif.asset.json";
import plasma18Asset__webp from "@/assets/plasma/plasma18.png.webp.asset.json";
import wandSkinAsset__avif from "@/assets/plasma/plazma20.png.avif.asset.json";
import wandSkinAsset__webp from "@/assets/plasma/plazma20.png.webp.asset.json";
import treatmentLiveAsset__avif from "@/assets/plasma/plasma-treatment-live.png.avif.asset.json";
import treatmentLiveAsset__webp from "@/assets/plasma/plasma-treatment-live.png.webp.asset.json";
import agingAsset__avif from "@/assets/plasma/plasma-aging-3.png.avif.asset.json";
import agingAsset__webp from "@/assets/plasma/plasma-aging-3.png.webp.asset.json";
import acneBaAsset__avif from "@/assets/plasma/plasma-acne-ba.png.avif.asset.json";
import acneBaAsset__webp from "@/assets/plasma/plasma-acne-ba.png.webp.asset.json";
import collagenBaAsset__avif from "@/assets/plasma/plasma-collagen-ba.png.avif.asset.json";
import collagenBaAsset__webp from "@/assets/plasma/plasma-collagen-ba.png.webp.asset.json";
import plasma22Asset__avif from "@/assets/plasma/plasma22.png.avif.asset.json";
import plasma22Asset__webp from "@/assets/plasma/plasma22.png.webp.asset.json";
import careModelAsset__avif from "@/assets/plasma/care-model.png.avif.asset.json";
import careModelAsset__webp from "@/assets/plasma/care-model.png.webp.asset.json";
import earthAsset__avif from "@/assets/plasma/earth.png.avif.asset.json";
import earthAsset__webp from "@/assets/plasma/earth.png.webp.asset.json";

export const Route = createFileRoute("/plasma")({
 head: () => ({
    meta: [
      { title: "Plasma Fusion — Bujok Medical" },
      {
        name: "description",
        content:
          "Plasma Fusion — nieablacyjna plazma zimna/ciepła do regeneracji skóry: trądzik, kolagen, naprawa, rozjaśnianie przebarwień.",
      },
      { property: "og:title", content: "Plasma Fusion — Bujok Medical" },
      {
        property: "og:description",
        content:
          "Bezpieczna, bezbolesna technologia plazmy fuzyjnej — ponad 20 metod pielęgnacji twarzy i ciała.",
      },
      { property: "og:image", content: wandIsoAsset.url },
      { property: "og:url", content: "https://myskincode.dev/plasma" },
      { property: "og:type", content: "product" },
    ],
    links: [{ rel: "canonical", href: "https://myskincode.dev/plasma" }],

    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        name: "Plasma Fusion",
        category: "Non-ablative plasma device",
        description:
          "Nieablacyjne urządzenie plazmowe (zimna/ciepła plazma) do regeneracji skóry — trądzik, kolagen, rozjaśnianie przebarwień.",
        brand: { "@type": "Brand", name: "Bujok Medical" },
        image: wandIsoAsset.url,
        url: "https://myskincode.dev/plasma",
      }),
    }],
  }),
  component: PlasmaPage,
});

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[10px] uppercase tracking-[0.45em] text-primary">
      {children}
    </span>
  );
}

const IMAGE_GALLERY: { section: string; label: string; asset: { url: string } }[] = [
  { section: "Hero", label: "Głowica Plasma Fusion — widok izometryczny", asset: wandIsoAsset },
  { section: "02 · Rdzeń", label: "Głowica na skórze pacjenta podczas zabiegu", asset: wandSkinAsset },
  { section: "02 · Rdzeń", label: "Zabieg plazmą fuzyjną na żywo", asset: treatmentLiveAsset },
  { section: "03 · Starzenie", label: "Trzy mechanizmy starzenia skóry", asset: agingAsset },
  { section: "Efekty · przed/po", label: "Leczenie trądziku — zdjęcia przed i po", asset: acneBaAsset },
  { section: "Efekty · przed/po", label: "Regeneracja kolagenu — zdjęcia przed i po", asset: collagenBaAsset },
  
  { section: "07 · Tryby", label: "Model opieki nad skórą z plazmą fuzyjną", asset: careModelAsset },
  { section: "08 · Klinika (tło)", label: "Plazma we wszechświecie — tło kliniczne", asset: earthAsset },
  { section: "(nieużywane) twin-skin", label: "Porównanie dwóch obszarów skóry", asset: twinSkinAsset },
  { section: "(nieużywane) face-arcs", label: "Łuki plazmowe wokół twarzy", asset: faceArcsAsset },
];

type LightboxItem = { url: string; label: string };

function openLightbox(items: LightboxItem[], index: number) {
  window.dispatchEvent(
    new CustomEvent("plasma:lightbox", { detail: { items, index } }),
  );
}

const ZOOM_MIN = 1;
const ZOOM_MAX = 6;
const ZOOM_STEP = 0.25;

type SavedView = { zoom: number; pan: { x: number; y: number } };
const LS_KEY = "plasma:lightbox:views";
function loadSavedViews(): Map<string, SavedView> {
  if (typeof window === "undefined") return new Map();
  try {
    const raw = window.localStorage.getItem(LS_KEY);
    if (!raw) return new Map();
    const obj = JSON.parse(raw) as Record<string, SavedView>;
    return new Map(Object.entries(obj));
  } catch {
    return new Map();
  }
}
function persistSavedViews(map: Map<string, SavedView>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LS_KEY, JSON.stringify(Object.fromEntries(map)));
  } catch {
    // ignore quota / privacy errors
  }
}
const savedViews: Map<string, SavedView> = loadSavedViews();

function Lightbox() {
  const [state, setState] = useState<{ items: LightboxItem[]; index: number } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [savedTick, setSavedTick] = useState(0);
  const dragRef = useRef<{ startX: number; startY: number; baseX: number; baseY: number } | null>(null);

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const applyView = (url: string) => {
    const v = savedViews.get(url);
    if (v) {
      setZoom(v.zoom);
      setPan(v.pan);
    } else {
      resetView();
    }
  };

  const clampZoom = (z: number) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, z));

  useEffect(() => {
    const onOpen = (e: Event) => {
      const ce = e as CustomEvent<{ items: LightboxItem[]; index: number }>;
      setState(ce.detail);
      const url = ce.detail.items[ce.detail.index]?.url;
      if (url) applyView(url);
      else resetView();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setState(null);
      if (e.key === "ArrowRight") {
        setState((s) => {
          if (!s) return s;
          const ni = (s.index + 1) % s.items.length;
          applyView(s.items[ni].url);
          return { ...s, index: ni };
        });
      }
      if (e.key === "ArrowLeft") {
        setState((s) => {
          if (!s) return s;
          const ni = (s.index - 1 + s.items.length) % s.items.length;
          applyView(s.items[ni].url);
          return { ...s, index: ni };
        });
      }
      if (e.key === "+" || e.key === "=") setZoom((z) => clampZoom(z + ZOOM_STEP));
      if (e.key === "-" || e.key === "_") {
        setZoom((z) => {
          const nz = clampZoom(z - ZOOM_STEP);
          if (nz === 1) setPan({ x: 0, y: 0 });
          return nz;
        });
      }
      if (e.key === "0") resetView();
      if (e.key === "f" || e.key === "F") resetView();
    };
    window.addEventListener("plasma:lightbox", onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("plasma:lightbox", onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!state) return null;
  const current = state.items[state.index];
  const total = state.items.length;
  const hasSaved = savedViews.has(current.url);
  void savedTick;
  const saveCurrent = () => {
    savedViews.set(current.url, { zoom, pan: { ...pan } });
    persistSavedViews(savedViews);
    setSavedTick((t) => t + 1);
  };
  const restoreCurrent = () => {
    const v = savedViews.get(current.url);
    if (v) {
      setZoom(v.zoom);
      setPan(v.pan);
    }
  };
  const go = (delta: number) => {
    setState((s) => {
      if (!s) return s;
      const ni = (s.index + delta + s.items.length) % s.items.length;
      applyView(s.items[ni].url);
      return { ...s, index: ni };
    });
  };


  const onWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoom((z) => {
      const nz = clampZoom(z + (e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP));
      if (nz === 1) setPan({ x: 0, y: 0 });
      return nz;
    });
  };

  const onDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (zoom === 1) setZoom(2.5);
    else resetView();
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (zoom === 1) return;
    e.stopPropagation();
    (e.target as Element).setPointerCapture(e.pointerId);
    dragRef.current = { startX: e.clientX, startY: e.clientY, baseX: pan.x, baseY: pan.y };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    setPan({
      x: dragRef.current.baseX + (e.clientX - dragRef.current.startX),
      y: dragRef.current.baseY + (e.clientY - dragRef.current.startY),
    });
  };
  const onPointerUp = () => {
    dragRef.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.label}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black/90 p-4 sm:p-8"
      onClick={() => setState(null)}
    >
      <button
        type="button"
        aria-label="Zamknij podgląd"
        className="absolute right-4 top-4 z-[101] inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-black/60 text-foreground transition hover:bg-primary/20"
        onClick={(e) => {
          e.stopPropagation();
          setState(null);
        }}
      >
        ✕
      </button>
      <div className="absolute left-1/2 top-4 z-[101] -translate-x-1/2 rounded-full border border-primary/40 bg-black/60 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-primary">
        {state.index + 1} / {total}
      </div>
      <div
        className="absolute bottom-4 left-1/2 z-[101] flex -translate-x-1/2 items-center gap-2 rounded-full border border-primary/40 bg-black/60 px-2 py-1 text-foreground"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Pomniejsz"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-lg transition hover:bg-primary/20"
          onClick={() => {
            setZoom((z) => {
              const nz = clampZoom(z - ZOOM_STEP);
              if (nz === 1) setPan({ x: 0, y: 0 });
              return nz;
            });
          }}
        >
          −
        </button>
        <span className="min-w-[3.5rem] text-center text-[11px] uppercase tracking-[0.2em] text-primary">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          aria-label="Powiększ"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-lg transition hover:bg-primary/20"
          onClick={() => setZoom((z) => clampZoom(z + ZOOM_STEP))}
        >
          +
        </button>
        <button
          type="button"
          aria-label="Reset powiększenia"
          className="ml-1 rounded-full px-2 text-[11px] uppercase tracking-[0.2em] text-primary transition hover:bg-primary/20"
          onClick={resetView}
        >
          1:1
        </button>
        <button
          type="button"
          aria-label="Dopasuj do ekranu"
          title="Dopasuj do ekranu (F)"
          className="rounded-full px-2 text-[11px] uppercase tracking-[0.2em] text-primary transition hover:bg-primary/20"
          onClick={resetView}
        >
          Dopasuj
        </button>
        <button
          type="button"
          aria-label="Zapamiętaj pozycję"
          title="Zapamiętaj aktualny zoom i kadr dla tego obrazu"
          className="rounded-full px-2 text-[11px] uppercase tracking-[0.2em] text-primary transition hover:bg-primary/20"
          onClick={saveCurrent}
        >
          Zapamiętaj
        </button>
        <button
          type="button"
          aria-label="Przywróć zapamiętaną pozycję"
          title={hasSaved ? "Przywróć zapisany widok" : "Brak zapisanego widoku"}
          disabled={!hasSaved}
          className="rounded-full px-2 text-[11px] uppercase tracking-[0.2em] text-primary transition hover:bg-primary/20 disabled:opacity-30 disabled:hover:bg-transparent"
          onClick={restoreCurrent}
        >
          Przywróć{hasSaved ? " •" : ""}
        </button>
      </div>
      {total > 1 && (
        <>
          <button
            type="button"
            aria-label="Poprzedni obraz"
            className="absolute left-4 top-1/2 z-[101] inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-primary/40 bg-black/60 text-2xl text-foreground transition hover:bg-primary/20"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Następny obraz"
            className="absolute right-4 top-1/2 z-[101] inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-primary/40 bg-black/60 text-2xl text-foreground transition hover:bg-primary/20"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
          >
            ›
          </button>
        </>
      )}
      <figure className="flex max-h-full max-w-7xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <img
          src={current.url}
          alt={current.label}
          draggable={false}
          onDoubleClick={onDoubleClick}
          onWheel={onWheel}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: "center center",
            cursor: zoom === 1 ? "zoom-in" : dragRef.current ? "grabbing" : "grab",
            touchAction: "none",
            transition: dragRef.current ? "none" : "transform 120ms ease-out",
          }}
          className="max-h-[85vh] max-w-full select-none rounded-md object-contain" loading="lazy" decoding="async"
        />
        <figcaption className="mt-3 text-[11px] uppercase tracking-[0.3em] text-primary">
          {current.label} · {state.index + 1} / {total} · {Math.round(zoom * 100)}%
        </figcaption>
      </figure>
    </div>
  );
}


function ImageDebugPanel() {
  return (
    <details className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
      <summary className="cursor-pointer rounded-lg border border-primary/40 bg-card/60 px-4 py-3 text-[11px] uppercase tracking-[0.3em] text-primary transition hover:bg-primary/10">
        🔍 Diagnostyka obrazów ({IMAGE_GALLERY.length})
      </summary>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {IMAGE_GALLERY.map((img, idx) => {
          const items: LightboxItem[] = IMAGE_GALLERY.map((i) => ({
            url: i.asset.url,
            label: `${i.section} · ${i.label}`,
          }));
          return (
            <figure key={img.label} className="overflow-hidden rounded-md border border-border/60 bg-black">
              <button
                type="button"
                onClick={() => openLightbox(items, idx)}
                className="relative block aspect-square w-full bg-white/5 transition hover:opacity-80"
                aria-label={`Powiększ ${img.label}`}
              >
                <img
                  src={img.asset.url}
                  alt={img.label}
                  className="absolute inset-0 h-full w-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.outline = "2px solid red";
                  }}
                />
              </button>
              <figcaption className="border-t border-border/60 px-2 py-2 text-[10px] leading-tight">
                <div className="text-primary">{img.section}</div>
                <div className="truncate text-muted-foreground">{img.label}</div>
              </figcaption>
            </figure>
          );
        })}
      </div>

    </details>
  );
}

function SectionGallery({
  images,
}: {
  images: { label: string; url: string }[];
}) {
  return (
    <div className="mt-10 rounded-lg border border-dashed border-primary/30 bg-card/30 p-3 sm:p-4">
      <div className="mb-2 text-[10px] uppercase tracking-[0.3em] text-primary">
        Galeria sekcji ({images.length}) · kliknij, aby powiększyć
      </div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
        {images.map((img, idx) => (
          <figure key={img.label} className="overflow-hidden rounded border border-border/60 bg-black">
            <button
              type="button"
              onClick={() => openLightbox(images, idx)}
              className="relative block aspect-square w-full bg-white/5 transition hover:opacity-80"
              aria-label={`Powiększ ${img.label}`}
            >
              <img
                src={img.url}
                alt={img.label}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-contain"
                onError={(e) => {
                  e.currentTarget.style.outline = "2px solid red";
                }}
              />
            </button>
            <figcaption className="truncate border-t border-border/60 px-1.5 py-1 text-[9px] text-muted-foreground">
              {img.label}
            </figcaption>
          </figure>
        ))}
      </div>

    </div>
  );
}

function PlasmaPage() {
  return (
    <main className="relative">
      <Lightbox />
      <ImageDebugPanel />
      {/* HERO */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 pt-8 pb-12 sm:gap-12 sm:px-6 sm:pt-16 sm:pb-24 md:grid-cols-12 md:items-center md:pt-24">
        <div className="md:col-span-7">
          <SectionLabel>Bujok Medical · Plasma Fusion</SectionLabel>
          <h1 className="mt-4 font-display text-[2.25rem] font-light leading-[1.05] sm:mt-6 sm:text-5xl md:text-7xl">
            Plasma Fusion — czwarty stan materii
            <br />
            <span className="gold-gradient italic">w służbie skóry.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:mt-8 sm:text-base md:text-lg">
            Plasma Fusion wykorzystuje zimną i ciepłą plazmę fuzyjną — zjonizowany
            gaz, który delikatnie pobudza komórki skóry, wspiera regenerację
            i przywraca równowagę. Bezpiecznie, bezboleśnie, bez rekonwalescencji.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href="#zastosowania"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Zastosowania
            </a>
            <Link
              to="/"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary/40 px-6 py-3 text-sm text-foreground transition hover:bg-primary/10"
            >
              ← Wróć do urządzeń
            </Link>
          </div>

          {/* In-page navigation — horizontal scroll on mobile */}
          <nav
            className="-mx-4 mt-8 flex gap-x-5 overflow-x-auto border-t border-border/60 px-4 pt-5 text-[11px] uppercase tracking-[0.3em] text-muted-foreground [scrollbar-width:none] sm:mx-0 sm:mt-10 sm:flex-wrap sm:gap-y-2 sm:overflow-visible sm:px-0 sm:pt-6 [&::-webkit-scrollbar]:hidden"
            aria-label="Sekcje strony"
          >
            <a href="#technologia" className="whitespace-nowrap transition hover:text-primary">01 · Technologia</a>
            <a href="#rdzen" className="whitespace-nowrap transition hover:text-primary">02 · Rdzeń</a>
            <a href="#starzenie" className="whitespace-nowrap transition hover:text-primary">03 · Starzenie</a>
            
            <a href="#zastosowania" className="whitespace-nowrap transition hover:text-primary">05 · Zastosowania</a>
            <a href="#zalety" className="whitespace-nowrap transition hover:text-primary">06 · Zalety</a>
            <a href="#tryby" className="whitespace-nowrap transition hover:text-primary">07 · Tryby</a>
            <a href="#klinika" className="whitespace-nowrap transition hover:text-primary">08 · Klinika</a>
          </nav>
        </div>
        <div className="md:col-span-5">
          <div className="relative overflow-hidden rounded-xl bg-black gold-border">
            <PictureCdn
              fallback={wandIsoAsset}
              avif={wandIsoAvif}
              webp={wandIsoWebp}
              alt="Głowica Plasma Fusion — fioletowe łuki plazmowe na czarnym tle"
              className="block h-full w-full object-contain"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* HIGHLIGHT · STYMULUJE KOLAGEN */}
      <section
        id="stymuluje-kolagen"
        aria-labelledby="stymuluje-kolagen-title"
        className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 sm:pb-12 scroll-mt-24"
      >
        <div className="relative overflow-hidden rounded-2xl border-2 border-primary/70 gold-glow bg-gradient-to-br from-primary/30 via-card/90 to-card/80 px-6 py-10 sm:px-10 sm:py-14 md:px-14 md:py-16">
          <div className="absolute inset-y-0 left-0 w-2 bg-primary" aria-hidden="true" />
          <div className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-primary-foreground shadow-lg">
            <span aria-hidden="true">★</span> Bardzo ważne
          </div>
          <div className="mt-5">
            <SectionLabel>Kluczowe działanie</SectionLabel>
          </div>
          <h2
            id="stymuluje-kolagen-title"
            className="mt-4 font-display text-3xl font-light leading-tight text-foreground sm:text-4xl md:text-5xl"
          >
            Stymuluje <span className="gold-gradient italic">kolagen</span>.
          </h2>
          <div className="mt-6 max-w-3xl space-y-5 text-base leading-relaxed text-foreground sm:mt-8 sm:text-lg md:text-xl">
            <p>
              Plazma uruchamia w skórze naturalne mechanizmy naprawy — pobudza fibroblasty do intensywnego namnażania i migracji w miejsca wymagające regeneracji.
            </p>
            <p>
              Komórki te zaczynają wytwarzać nowy kolagen i elastynę (proces zwany <span className="font-semibold text-primary">neokolagenezą</span>), co prowadzi do gruntownej przebudowy macierzy skóry. Badania histologiczne potwierdzają wyraźne pogrubienie naskórka i zagęszczenie włókien kolagenowych już po serii kilku nieinwazyjnych zabiegów — skóra odzyskuje sprężystość, a rysy twarzy ulegają widocznemu ujędrnieniu.
            </p>
          </div>

        </div>
      </section>

      {/* 01 · INTRO / TECHNOLOGY */}
      <section
        id="technologia"
        className="plasma-surface border-y border-border/60 scroll-mt-24"
      >

        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 md:py-32">
          <SectionLabel>01 · Technologia</SectionLabel>
          <div className="plasma-title-light mt-6 max-w-3xl">
            <h2 className="font-display text-3xl font-light leading-tight text-foreground sm:text-4xl md:text-5xl">
              Plazma to <em className="gold-gradient not-italic">99% materii</em> we wszechświecie.
            </h2>
          </div>
          <p className="mt-6 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Grzmot, błyskawica, zorza polarna — naturalne formy plazmy
            inspirowały rozwój tej technologii.
          </p>


          <div className="mt-12 max-w-3xl space-y-6 text-base leading-relaxed text-foreground/85 sm:mt-16 md:text-[17px]">
            <p>
              Plazma fuzyjna powstaje, gdy gaz otrzymuje wystarczająco dużo
              energii, by elektrony oderwały się od atomów. Kiedy ładunki
              łączą się z powrotem, uwalniana jest delikatna energia,
              która przenika do powierzchni skóry.
            </p>
            <p>
              Energia ta stymuluje komórki, wspomaga regenerację
              i przyspiesza metabolizm naskórka — otulając każdą komórkę
              wilgocią i składnikami odżywczymi.
            </p>
            <p className="border-l-2 border-primary/60 pl-4 font-display text-lg italic text-foreground/95 sm:pl-6 sm:text-xl md:text-2xl">
              Skóra staje się nawilżona, przejrzysta i wyraźnie spokojniejsza
              — bez ingerencji ablacyjnej.
            </p>
          </div>

          <figure className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-xl gold-border bg-black sm:mt-12">
            <PictureCdn
        fallback={plasma18Asset}
        avif={plasma18Asset__avif}
        webp={plasma18Asset__webp}
              alt="Plazma we wszechświecie — 99% materii, grzmot i błyskawica, zorza polarna"
              className="block w-full h-auto object-contain"
            />
          </figure>
        </div>
      </section>

      {/* 02 · CORE TECHNOLOGY */}
      <section id="rdzen" className="plasma-surface scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 md:py-32">
        <SectionLabel>02 · Plazma fuzyjna</SectionLabel>

        <h2 className="mt-6 font-display text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
          Technologia <span className="gold-gradient italic">rdzenia</span>.
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 md:grid-cols-2">
          <div className="overflow-hidden rounded-xl bg-black gold-border">
            <PictureCdn
        fallback={wandSkinAsset}
        avif={wandSkinAsset__avif}
        webp={wandSkinAsset__webp}
              alt="Technologia rdzenia — plazma fuzyjna"
              className="block h-full w-full object-contain"
            />
          </div>
          <div className="overflow-hidden rounded-xl bg-black gold-border">
            <PictureCdn
        fallback={treatmentLiveAsset}
        avif={treatmentLiveAsset__avif}
        webp={treatmentLiveAsset__webp}
              alt="Plazma fuzyjna w trakcie zabiegu — siatka mikrowyładowań na skórze pacjenta"
              className="block h-full w-full object-cover"
            />
          </div>
        </div>
        </div>
      </section>


      {/* 03 · SKIN AGING STAGES */}
      <section id="starzenie" className="plasma-surface scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 md:py-32">

        <SectionLabel>03 · Starzenie się skóry</SectionLabel>
        <h2 className="mt-6 max-w-3xl font-display text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
          Trzy biologiczne <span className="italic gold-gradient">mechanizmy</span> starzenia.
        </h2>
        <p className="mt-6 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Proces starzenia skóry zachodzi na poziomie komórkowym. Plazma fuzyjna
          oddziałuje bezpośrednio na trzy kluczowe szlaki odpowiedzialne za
          utratę jędrności, elastyczności i zdolności regeneracyjnych.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 md:grid-cols-3">
          {[
            {
              tag: "GAGS",
              title: "Redukcja kwasu hialuronowego",
              desc: "Spadek poziomu glikozoaminoglikanów (GAGs) zmniejsza zdolność skóry do wiązania wody. Skutek: suchość, utrata elastyczności, wrażliwość i napięcie.",
            },
            {
              tag: "MMPs",
              title: "Nadprodukcja metaloproteinaz",
              desc: "Aktywacja enzymów MMPs degraduje kolagen i elastynę. Bariera skórna staje się cieńsza, łatwiej dochodzi do stanów zapalnych, trądziku i rozszerzonych porów.",
            },
            {
              tag: "HSPs",
              title: "Spadek białek szoku cieplnego",
              desc: "Obniżona ekspresja HSPs spowalnia regenerację komórkową. Skóra wolniej się odnawia, gromadzi przebarwienia i traci zdolność do efektywnego wchłaniania składników aktywnych.",
            },
          ].map((s, i) => (
            <article
              key={s.tag}
              className="rounded-xl border border-border/60 bg-card/40 p-6 sm:p-8"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-5xl font-light text-primary/70 sm:text-6xl">
                  0{i + 1}
                </span>
                <span className="text-[10px] uppercase tracking-[0.4em] text-primary">
                  {s.tag}
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl font-light leading-snug sm:text-2xl">
                {s.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {s.desc}
              </p>
            </article>
          ))}
        </div>

        <figure className="mt-10 overflow-hidden rounded-xl border border-border/60 bg-white sm:mt-12">
          <PictureCdn
        fallback={agingAsset}
        avif={agingAsset__avif}
        webp={agingAsset__webp}
            alt="Trzy mechanizmy starzenia skóry — GAGs, MMPs, HSPs — fotografie obszarów twarzy"
            className="block h-full w-full object-contain"
          />
        </figure>
        </div>
      </section>


      {/* APPLICATIONS RESULTS — before/after */}
      <section id="efekty" className="plasma-surface scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">

        <SectionLabel>Efekty kliniczne · przed / po</SectionLabel>
        <h2 className="mt-6 max-w-3xl font-display text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
          Dokumentacja <span className="italic gold-gradient">rezultatów</span>.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:gap-8 md:grid-cols-2">
          <figure className="overflow-hidden rounded-xl border border-border/60 bg-card/40">
            <PictureCdn
        fallback={acneBaAsset}
        avif={acneBaAsset__avif}
        webp={acneBaAsset__webp}
              alt="Plasma Fusion — leczenie trądziku, zdjęcia przed i po zabiegu"
              className="block h-full w-full object-contain"
            />
            <figcaption className="border-t border-border/60 px-5 py-4 text-sm text-muted-foreground sm:px-6">
              <span className="font-display text-foreground">Zarządzanie leczeniem trądziku</span>
              {" — "}
              widoczna redukcja zmian zapalnych i wyrównanie kolorytu skóry.
            </figcaption>
          </figure>
          <figure className="overflow-hidden rounded-xl border border-border/60 bg-card/40">
            <PictureCdn
        fallback={collagenBaAsset}
        avif={collagenBaAsset__avif}
        webp={collagenBaAsset__webp}
              alt="Plasma Fusion — regeneracja kolagenu, zmarszczki czoła przed i po"
              className="block h-full w-full object-contain"
            />
            <figcaption className="border-t border-border/60 px-5 py-4 text-sm text-muted-foreground sm:px-6">
              <span className="font-display text-foreground">Zarządzanie regeneracją kolagenu</span>
              {" — "}
              wygładzenie linii poprzecznych czoła i poprawa napięcia skóry.
            </figcaption>
          </figure>
        </div>
        </div>
      </section>



      {/* 04 · FOUR AREAS */}
      <section id="zastosowania" className="plasma-surface scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 md:py-32">

        <SectionLabel>05 · Cztery główne obszary</SectionLabel>
        <h2 className="mt-6 max-w-3xl font-display text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
          Plasma Fusion — <span className="italic gold-gradient">cztery kierunki pracy</span>.
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border/60 bg-border/60 sm:mt-16 md:grid-cols-2">
          {[
            {
              n: "01",
              t: "Leczenie trądziku",
              d: "Redukcja bakterii i mikroorganizmów w warstwie powierzchniowej skóry — w testach laboratoryjnych redukcja bakterii trądzikowych do 96,5%. Pomocne przy skórze wrażliwej, trądziku, śladach potrądzikowych, zapaleniach skóry i egzemie.",
            },
            {
              n: "02",
              t: "Regeneracja kolagenu",
              d: "Mechaniczne i termiczne działanie łuku plazmowego wspiera wzrost kolagenu, elastyny i kwasu hialuronowego. Pomocne przy drobnych liniach, dużych porach, wiotkości, rozstępach i utracie jędrności.",
            },
            {
              n: "03",
              t: "Naprawa skóry",
              d: "Składniki odżywcze i nawilżające zawarte w płytce krwi trafiają znacznie głębiej, działając efektywnie u źródła — a nie tylko na powierzchni. Wspiera regenerację przed- i pooperacyjną oraz skraca rekonwalescencję.",
            },
            {
              n: "04",
              t: "Rozjaśnianie przebarwień",
              d: "Wiązka plazmy wspomaga metabolizm i odnowę komórek, wyrównuje koloryt i redukuje przebarwienia, blizny przerostowe oraz nierówną pigmentację.",
            },
          ].map((row) => (
            <article key={row.n} className="bg-card/40 p-6 transition hover:bg-card/70 sm:p-8 md:p-10">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-3xl text-primary sm:text-4xl">{row.n}</span>
                <h3 className="font-display text-lg sm:text-xl md:text-2xl">{row.t}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {row.d}
              </p>
            </article>
          ))}
        </div>
        </div>
      </section>



      {/* 05 · BENEFITS + TREATMENT IMAGE */}
      <section id="zalety" className="plasma-surface border-y border-border/60 scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_auto] md:items-center md:gap-12">
            <div>
              <SectionLabel>06 · Zalety</SectionLabel>
              <h2 className="mt-6 font-display text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
                Bezpieczna, komfortowa,{" "}
                <span className="gold-gradient italic">bez rekonwalescencji</span>.
              </h2>
              <ul className="mt-8 space-y-4 text-sm text-foreground/85 sm:text-base">
                {[
                  "Redukcja bakterii i szkodliwych mikroorganizmów na powierzchni skóry",
                  "Działanie wspierające procesy przeciwstarzeniowe",
                  "Łagodzenie podrażnień i poprawa kondycji skóry wrażliwej",
                  "Wyrównanie kolorytu, zmniejszenie porów i poprawa tekstury skóry",
                  "Brak ograniczeń co do rodzaju i stanu skóry",
                  "Procedura nieinwazyjna, bezbolesna, bez okresu rekonwalescencji",
                ].map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <figure className="mx-auto w-full max-w-xs overflow-hidden rounded-xl border border-border/60 bg-black md:max-w-[280px]">
              <PictureCdn
        fallback={plasma22Asset}
        avif={plasma22Asset__avif}
        webp={plasma22Asset__webp}
                alt="Plazma fuzyjna — wyładowanie w szklanej ampułce"
                className="block h-full w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* 06 · MODES */}
      <section id="tryby" className="plasma-surface scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 md:py-32">

        <SectionLabel>07 · Tryby pracy</SectionLabel>
        <h2 className="mt-6 max-w-3xl font-display text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
          Ponad 20 metod — <span className="italic gold-gradient">twarz i ciało</span>.
        </h2>

        <figure className="mt-12 overflow-hidden rounded-xl border border-border/60 bg-white sm:mt-16">
          <PictureCdn
        fallback={careModelAsset}
        avif={careModelAsset__avif}
        webp={careModelAsset__webp}
            alt="Model opieki nad plazmą fuzyjną — porównanie skóry z efektami zabiegu"
            className="block h-full w-full object-contain"
          />
        </figure>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:gap-8 md:grid-cols-2">
          <article className="rounded-lg border border-border/60 bg-card/40 p-6 sm:p-8">
            <h3 className="font-display text-xl gold-gradient sm:text-2xl">Tryb skóry twarzy</h3>
            <ul className="mt-6 space-y-2 text-sm text-foreground/85 sm:text-base">
              <li>· Acne comedonica — wsparcie przy trądziku</li>
              <li>· Działanie przeciwstarzeniowe — regeneracja kolagenu</li>
              <li>· Regeneracja i naprawa skóry</li>
              <li>· Blizny potrądzikowe — przebarwienia, ślady</li>
              <li>· Sonoforeza twarzy — wnikanie składników aktywnych</li>
            </ul>
          </article>
          <article className="rounded-lg border border-border/60 bg-card/40 p-6 sm:p-8">
            <h3 className="font-display text-xl gold-gradient sm:text-2xl">Tryb skóry ciała</h3>
            <ul className="mt-6 space-y-2 text-sm text-foreground/85 sm:text-base">
              <li>· Wypryski i egzema</li>
              <li>· Blizny przerostowe i keloidy</li>
              <li>· Ujędrnianie skóry ciała</li>
              <li>· Stłuczenia i siniaki</li>
              <li>· Wsparcie przy przewlekłych zmianach skórnych</li>
              <li>· Sonoforeza ciała — wnikanie składników aktywnych</li>
              <li>· Odmładzanie i regeneracja skóry</li>
              <li>· Rozstępy</li>
            </ul>
          </article>
        </div>
        </div>
      </section>


      {/* 07 · CLINICAL ACHIEVEMENTS */}
      <section id="klinika" className="relative isolate overflow-hidden border-y border-border/60 scroll-mt-24">
        {/* Earth backdrop */}
        <PictureCdn
        fallback={earthAsset}
        avif={earthAsset__avif}
        webp={earthAsset__webp}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-30"
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-background/80 via-background/70 to-background/90" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 md:py-32">
          <SectionLabel>08 · Osiągnięcia kliniczne</SectionLabel>
          <h2 className="mt-6 max-w-3xl font-display text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
            Plazma fuzyjna na <span className="italic gold-gradient">całym świecie</span>.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {[
              {
                n: "NR 1",
                d: "Produkty wykorzystujące technologię plazmy fuzyjnej można znaleźć w największych salonach kosmetycznych i placówkach dermatologicznych na całym świecie.",
              },
              {
                n: "NR 2",
                d: "Koncepcja pielęgnacji skóry plazmą — popularna na całym świecie.",
              },
              {
                n: "NR 3",
                d: "Ponad 1 200 000 osób korzysta z niej każdego dnia.",
              },
              {
                n: "NR 4",
                d: "Dzięki bogatemu doświadczeniu klinicznemu i osiągnięciom — adepci są rozsiani po całym świecie.",
              },
            ].map((row) => (
              <article
                key={row.n}
                className="rounded-lg border border-border/60 bg-card/60 p-6 transition hover:border-primary/40 sm:p-7"
              >
                <span className="font-display text-2xl text-primary sm:text-3xl">{row.n}</span>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {row.d}
                </p>
              </article>
            ))}
          </div>
          
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <SectionLabel>Bujok Medical</SectionLabel>
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
            Plasma Fusion — <span className="gold-gradient italic">jakość skóry na nowo</span>.
          </h2>
          <div className="mt-8 flex justify-center">
            <Link
              to="/"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary/40 px-6 py-3 text-sm text-foreground transition hover:bg-primary/10"
            >
              ← Wróć do urządzeń
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
