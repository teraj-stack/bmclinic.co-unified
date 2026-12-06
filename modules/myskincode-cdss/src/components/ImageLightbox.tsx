import { useEffect, useRef, useState } from "react";

export interface LightboxImage {
  src: string;
  title: string;
  description?: string;
  href?: string;
  hrefLabel?: string;
  group?: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  index: number | null;
  onChange: (i: number | null) => void;
}

export function ImageLightbox({ images, index, onChange }: ImageLightboxProps) {
  const [zoom, setZoom] = useState(1);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [naturalRatio, setNaturalRatio] = useState(1);
  const savedScrollYRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const thumbStripRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const strip = thumbStripRef.current;
    if (!strip || index === null) return;
    const active = strip.querySelector<HTMLElement>(`[data-thumb-index="${index}"]`);
    if (active) active.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [index]);

  const goBack = () => {
    const y = savedScrollYRef.current;
    const focusHref = index !== null ? images[index]?.href : undefined;
    onChange(null);
    if (typeof window === "undefined") return;
    requestAnimationFrame(() => {
      if (y !== null) window.scrollTo({ top: y, behavior: "smooth" });
      const id = focusHref?.startsWith("#") ? focusHref.slice(1) : null;
      if (!id) return;
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.remove("lightbox-return-highlight");
        // force reflow to restart animation
        void (el as HTMLElement).offsetWidth;
        el.classList.add("lightbox-return-highlight");
        window.setTimeout(() => el.classList.remove("lightbox-return-highlight"), 1800);
      }, 450);
    });
  };


  const ZOOM_MIN = 1;
  const ZOOM_MAX = Math.max(5, Math.ceil(naturalRatio));
  const ZOOM_STEP = 0.25;
  const clampZoom = (z: number) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(z * 100) / 100));
  const zoomIn = () => setZoom((z) => clampZoom(z + ZOOM_STEP));
  const zoomOut = () => setZoom((z) => clampZoom(z - ZOOM_STEP));
  const zoomReset = () => setZoom(1);
  const isActualSize = Math.abs(zoom - naturalRatio) < 0.01 && naturalRatio > 1.01;
  const toggleActualSize = () => {
    if (naturalRatio <= 1.01) { setZoom(1); return; }
    setZoom((z) => (Math.abs(z - naturalRatio) < 0.01 ? 1 : clampZoom(naturalRatio)));
  };

  const recomputeNaturalRatio = () => {
    const img = imgRef.current;
    if (!img || !img.naturalWidth) return;
    const rect = img.getBoundingClientRect();
    const currentScale = zoom || 1;
    const fitWidth = rect.width / currentScale;
    if (fitWidth > 0) setNaturalRatio(img.naturalWidth / fitWidth);
  };

  useEffect(() => {
    setZoom(1);
    setNaturalRatio(1);
  }, [index]);

  useEffect(() => {
    if (index === null) {
      savedScrollYRef.current = null;
      return;
    }
    if (savedScrollYRef.current === null && typeof window !== "undefined") {
      savedScrollYRef.current = window.scrollY;
    }
    const len = images.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      else if (e.key === "ArrowRight") onChange(((index ?? 0) + 1) % len);
      else if (e.key === "ArrowLeft") onChange(((index ?? 0) - 1 + len) % len);
      else if (e.key === "+" || e.key === "=") { e.preventDefault(); zoomIn(); }
      else if (e.key === "-" || e.key === "_") { e.preventDefault(); zoomOut(); }
      else if (e.key === "0" || e.key.toLowerCase() === "f") { e.preventDefault(); zoomReset(); }
      else if (e.key === "1") { e.preventDefault(); toggleActualSize(); }
      else if (e.key.toLowerCase() === "b" || (e.key === "Backspace")) { e.preventDefault(); goBack(); }
      else if (e.key === "PageUp" || e.key === "PageDown") {
        const gs: { name: string; firstIndex: number }[] = [];
        images.forEach((img, i) => {
          if (!img.group) return;
          if (!gs.find((g) => g.name === img.group)) gs.push({ name: img.group, firstIndex: i });
        });
        if (gs.length < 2) return;
        const cur = images[index ?? 0]?.group;
        const curIdx = gs.findIndex((g) => g.name === cur);
        const base = curIdx === -1 ? 0 : curIdx;
        const next = e.key === "PageDown"
          ? (base + 1) % gs.length
          : (base - 1 + gs.length) % gs.length;
        e.preventDefault();
        onChange(gs[next].firstIndex);
      }
      else if (e.key === "Home" || e.key === "End") {
        const curGroup = images[index ?? 0]?.group;
        const inScope = images
          .map((img, i) => ({ img, i }))
          .filter(({ img }) => (curGroup ? img.group === curGroup : true));
        if (inScope.length === 0) return;
        e.preventDefault();
        onChange(e.key === "Home" ? inScope[0].i : inScope[inScope.length - 1].i);
      }
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [index, naturalRatio, zoom, images.length]);

  if (index === null || !images[index]) return null;
  const current = images[index];
  const len = images.length;
  const groups: { name: string; firstIndex: number; count: number }[] = [];
  images.forEach((img, i) => {
    const name = img.group;
    if (!name) return;
    const existing = groups.find((g) => g.name === name);
    if (existing) existing.count += 1;
    else groups.push({ name, firstIndex: i, count: 1 });
  });
  const activeGroup = current.group;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={() => onChange(null)}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4"
    >
      <div className="absolute right-4 top-4 flex items-center gap-2">
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); goBack(); }}
          aria-label="Wstecz — wróć do poprzedniej pozycji na stronie (B)"
          title="Wstecz (B / Backspace)"
          className="rounded-full border border-white/20 bg-black/50 px-3 py-1 text-sm text-white hover:bg-black/80"
        >
          ← Wstecz
        </button>
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onChange(null); }}
          aria-label="Zamknij"
          className="rounded-full border border-white/20 bg-black/50 px-3 py-1 text-sm text-white hover:bg-black/80"
        >
          ✕
        </button>
      </div>
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute left-1/2 top-4 z-10 flex max-w-[90vw] -translate-x-1/2 flex-col items-center gap-2"
      >
        {groups.length > 1 && (
          <div
            className="flex items-center gap-1 rounded-full border border-white/20 bg-black/60 p-1 text-white"
            role="tablist"
            aria-label="Grupy zdjęć"
          >
            {groups.map((g) => {
              const active = g.name === activeGroup;
              return (
                <button
                  key={g.name}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChange(g.firstIndex)}
                  className={`rounded-full px-3 py-1 text-xs transition ${active ? "bg-white text-black" : "hover:bg-white/10"}`}
                >
                  {g.name} <span className="ml-1 opacity-70 tabular-nums">{g.count}</span>
                </button>
              );
            })}
          </div>
        )}
        {len > 1 && (() => {
          const thumbs = images
            .map((img, i) => ({ img, i }))
            .filter(({ img }) => (activeGroup ? img.group === activeGroup : true));
          if (thumbs.length <= 1) return null;
          return (
            <div className="flex max-w-[90vw] items-center gap-1 overflow-x-auto rounded-lg border border-white/15 bg-black/60 p-1.5">
              {thumbs.map(({ img, i }) => {
                const active = i === index;
                return (
                  <button
                    key={img.src + i}
                    type="button"
                    onClick={() => onChange(i)}
                    aria-label={`Pokaż: ${img.title}`}
                    aria-current={active}
                    title={img.title}
                    className={`relative shrink-0 overflow-hidden rounded-md border transition ${active ? "border-white ring-2 ring-white/70" : "border-white/20 opacity-60 hover:opacity-100"}`}
                  >
                    <img
                      src={img.src}
                      alt=""
                      loading="lazy"
                      draggable={false}
                      className="h-12 w-16 object-cover sm:h-14 sm:w-20"
                    />
                  </button>
                );
              })}
            </div>
          );
        })()}
      </div>
      {len > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onChange((index - 1 + len) % len); }}
            aria-label="Poprzednie"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/50 px-3 py-2 text-white hover:bg-black/80"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onChange((index + 1) % len); }}
            aria-label="Następne"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/50 px-3 py-2 text-white hover:bg-black/80"
          >
            ›
          </button>
        </>
      )}
      <div
        onClick={(e) => e.stopPropagation()}
        onWheel={(e) => { if (e.deltaY < 0) zoomIn(); else zoomOut(); }}
        onTouchStart={(e) => {
          if (zoom > 1 || e.touches.length !== 1) { touchStartRef.current = null; return; }
          touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() };
        }}
        onTouchEnd={(e) => {
          const s = touchStartRef.current;
          touchStartRef.current = null;
          if (!s || zoom > 1) return;
          const SWIPE_MIN_DX = 60; // px — wyraźny próg dystansu
          const SWIPE_MAX_DT = 500; // ms — górny limit czasu gestu
          const SWIPE_MIN_DT = 40;  // ms — odrzuć przypadkowe mikro-tknięcia
          const SWIPE_MIN_VELOCITY = 0.25; // px/ms — minimalna prędkość
          const t = e.changedTouches[0];
          const dx = t.clientX - s.x;
          const dy = t.clientY - s.y;
          const dt = Math.max(1, Date.now() - s.t);
          const velocity = Math.abs(dx) / dt;
          if (
            Math.abs(dx) < SWIPE_MIN_DX ||
            Math.abs(dx) < Math.abs(dy) * 1.2 ||
            dt > SWIPE_MAX_DT ||
            dt < SWIPE_MIN_DT ||
            velocity < SWIPE_MIN_VELOCITY
          ) return;
          const scope = images
            .map((img, i) => ({ img, i }))
            .filter(({ img }) => (activeGroup ? img.group === activeGroup : true));
          if (scope.length < 2) return;
          const curPos = scope.findIndex(({ i }) => i === index);
          if (curPos === -1) return;
          const nextPos = dx < 0 ? (curPos + 1) % scope.length : (curPos - 1 + scope.length) % scope.length;
          onChange(scope[nextPos].i);
        }}
        className={`max-h-[80vh] max-w-[95vw] overflow-auto touch-pan-y ${zoom > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
      >
        <img
          ref={imgRef}
          src={current.src}
          alt={current.title}
          onLoad={recomputeNaturalRatio}
          style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
          className="block max-h-[80vh] max-w-[95vw] object-contain transition-transform duration-150"
          onDoubleClick={toggleActualSize}
          draggable={false}
        />
      </div>
      <div
        onClick={(e) => e.stopPropagation()}
        className="mt-3 flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-2 py-1 text-white"
      >
        <button type="button" onClick={zoomOut} disabled={zoom <= ZOOM_MIN} aria-label="Pomniejsz (-)" className="rounded-full px-2 py-1 text-sm hover:bg-white/10 disabled:opacity-40">−</button>
        <button type="button" onClick={zoomReset} aria-label="Reset zoom (0)" className="min-w-[3.5rem] rounded-full px-2 py-1 text-xs tabular-nums hover:bg-white/10">{Math.round(zoom * 100)}%</button>
        <button type="button" onClick={zoomIn} disabled={zoom >= ZOOM_MAX} aria-label="Powiększ (+)" className="rounded-full px-2 py-1 text-sm hover:bg-white/10 disabled:opacity-40">+</button>
        <span className="mx-1 h-4 w-px bg-white/20" aria-hidden />
        <button type="button" onClick={zoomReset} aria-label="Dopasuj do ekranu (F)" title="Dopasuj do ekranu (F)" className="rounded-full px-3 py-1 text-xs hover:bg-white/10">⤢ Dopasuj</button>
        <button type="button" onClick={toggleActualSize} aria-label="100% rozmiaru (1)" title="100% rozmiaru (1)" aria-pressed={isActualSize} className={`rounded-full px-3 py-1 text-xs hover:bg-white/10 ${isActualSize ? "bg-white/15" : ""}`}>1:1</button>
      </div>
      <p className="mt-2 text-center text-sm text-white/90">
        {current.title}
        {len > 1 && <span className="ml-2 text-white/50">({index + 1} / {len})</span>}
      </p>
      {(current.description || current.href) && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="mt-3 w-full max-w-md rounded-lg border border-white/15 bg-white/5 p-3 text-center text-xs text-white/80 sm:text-sm"
        >
          {current.description && <p className="leading-relaxed">{current.description}</p>}
          {current.href && (
            <a
              href={current.href}
              onClick={() => onChange(null)}
              className="mt-2 inline-flex items-center gap-1 text-primary hover:underline"
            >
              {current.hrefLabel ?? "Przejdź do sekcji"} →
            </a>
          )}
        </div>
      )}
      {len > 1 && (() => {
        const thumbs = images
          .map((img, i) => ({ img, i }))
          .filter(({ img }) => (activeGroup ? img.group === activeGroup : true));
        if (thumbs.length <= 1) return null;
        return (
          <div
            ref={thumbStripRef}
            onClick={(e) => e.stopPropagation()}
            role="listbox"
            aria-label="Miniatury zdjęć"
            className="mt-3 flex max-w-[95vw] items-center gap-1 overflow-x-auto rounded-lg border border-white/15 bg-black/60 p-1.5"
          >
            {thumbs.map(({ img, i }) => {
              const active = i === index;
              return (
                <button
                  key={img.src + i}
                  type="button"
                  data-thumb-index={i}
                  onClick={() => onChange(i)}
                  role="option"
                  aria-selected={active}
                  aria-label={`Pokaż: ${img.title}`}
                  title={img.title}
                  className={`relative shrink-0 overflow-hidden rounded-md border transition ${active ? "border-white ring-2 ring-white/70" : "border-white/20 opacity-60 hover:opacity-100"}`}
                >
                  <img
                    src={img.src}
                    alt=""
                    loading="lazy"
                    draggable={false}
                    className="h-12 w-16 object-cover sm:h-14 sm:w-20"
                  />
                </button>
              );
            })}
          </div>
        );
      })()}
      {(() => {
        const scopeCount = activeGroup
          ? images.filter((img) => img.group === activeGroup).length
          : len;
        return (
          <p className="mt-1 text-center text-[10px] uppercase tracking-wider text-white/40">
            + / − zoom · 0 / F dopasuj · 1 = 1:1
            {len > 1 ? " · ← → nawigacja" : ""}
            {scopeCount > 1 ? " · Home/End: pierwsze/ostatnie" : ""}
            {groups.length > 1 ? " · PgUp/PgDn grupy" : ""}
            {" · B wstecz · Esc zamknij"}
          </p>
        );
      })()}
    </div>
  );
}
