import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  beforeUrl: string;
  afterUrl: string;
  beforeAlt?: string;
  afterAlt?: string;
  className?: string;
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.5;

export function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  beforeAlt = "Przed",
  afterAlt = "Po",
  className = "",
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 50, y: 50 }); // % focal point
  const [mode, setMode] = useState<"compare" | "pan">("compare");
  const draggingRef = useRef<null | "slider" | "pan">(null);
  const lastPointer = useRef({ x: 0, y: 0 });

  const updateSliderFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, pct)));
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (draggingRef.current === "slider") {
        updateSliderFromClientX(e.clientX);
      } else if (draggingRef.current === "pan") {
        const el = containerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const dx = e.clientX - lastPointer.current.x;
        const dy = e.clientY - lastPointer.current.y;
        lastPointer.current = { x: e.clientX, y: e.clientY };
        setPan((p) => ({
          x: Math.max(0, Math.min(100, p.x - (dx / rect.width) * 100 / zoom)),
          y: Math.max(0, Math.min(100, p.y - (dy / rect.height) * 100 / zoom)),
        }));
      }
    };
    const onUp = () => {
      draggingRef.current = null;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [updateSliderFromClientX, zoom]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (mode === "pan" && zoom > 1) {
      draggingRef.current = "pan";
      lastPointer.current = { x: e.clientX, y: e.clientY };
    } else {
      draggingRef.current = "slider";
      updateSliderFromClientX(e.clientX);
    }
  };

  const zoomIn = () => setZoom((z) => Math.min(MAX_ZOOM, +(z + ZOOM_STEP).toFixed(2)));
  const zoomOut = () =>
    setZoom((z) => {
      const next = Math.max(MIN_ZOOM, +(z - ZOOM_STEP).toFixed(2));
      if (next === 1) setPan({ x: 50, y: 50 });
      return next;
    });
  const reset = () => {
    setZoom(1);
    setPan({ x: 50, y: 50 });
    setPos(50);
  };

  const imgStyle: React.CSSProperties = {
    transform: `scale(${zoom})`,
    transformOrigin: `${pan.x}% ${pan.y}%`,
    transition: draggingRef.current ? "none" : "transform 0.15s ease-out",
  };

  const cursor =
    mode === "pan" && zoom > 1
      ? draggingRef.current === "pan"
        ? "grabbing"
        : "grab"
      : "ew-resize";

  return (
    <div className={`space-y-2 ${className}`}>
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden rounded-xl border border-border/60 bg-card select-none touch-none"
        style={{ cursor }}
        onPointerDown={onPointerDown}
      >
        <img
          src={afterUrl}
          alt={afterAlt}
          className="block w-full h-auto"
          style={imgStyle}
          draggable={false}
        />
        <div
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${pos}%` }}
        >
          <img
            src={beforeUrl}
            alt={beforeAlt}
            className="block h-full max-w-none"
            style={{
              width: containerRef.current?.clientWidth ?? "100%",
              ...imgStyle,
            }}
            draggable={false}
          />
        </div>

        <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-background/80 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-foreground">
          Przed
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-md bg-background/80 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-foreground">
          Po
        </span>

        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-primary"
          style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 6 3 12 9 18" />
              <polyline points="15 6 21 12 15 18" />
            </svg>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex overflow-hidden rounded-md border border-border">
          <button
            type="button"
            onClick={zoomOut}
            disabled={zoom <= MIN_ZOOM}
            className="px-3 py-1.5 text-sm bg-card hover:bg-muted disabled:opacity-40"
            aria-label="Pomniejsz"
          >
            −
          </button>
          <span className="px-3 py-1.5 text-xs tabular-nums border-x border-border bg-card min-w-[3.5rem] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={zoomIn}
            disabled={zoom >= MAX_ZOOM}
            className="px-3 py-1.5 text-sm bg-card hover:bg-muted disabled:opacity-40"
            aria-label="Powiększ"
          >
            +
          </button>
        </div>

        <div className="inline-flex overflow-hidden rounded-md border border-border">
          <button
            type="button"
            onClick={() => setMode("compare")}
            className={`px-3 py-1.5 text-xs uppercase tracking-wider ${
              mode === "compare" ? "bg-primary text-primary-foreground" : "bg-card hover:bg-muted"
            }`}
          >
            Porównaj
          </button>
          <button
            type="button"
            onClick={() => setMode("pan")}
            disabled={zoom <= 1}
            className={`px-3 py-1.5 text-xs uppercase tracking-wider border-l border-border disabled:opacity-40 ${
              mode === "pan" ? "bg-primary text-primary-foreground" : "bg-card hover:bg-muted"
            }`}
          >
            Przesuń
          </button>
        </div>

        <button
          type="button"
          onClick={reset}
          className="px-3 py-1.5 text-xs uppercase tracking-wider rounded-md border border-border bg-card hover:bg-muted"
        >
          Reset
        </button>

        <span className="ml-auto text-xs text-muted-foreground">
          {mode === "pan" && zoom > 1
            ? "Przeciągnij, aby przesunąć obraz"
            : "Przeciągnij środek, aby porównać"}
        </span>
      </div>
    </div>
  );
}
