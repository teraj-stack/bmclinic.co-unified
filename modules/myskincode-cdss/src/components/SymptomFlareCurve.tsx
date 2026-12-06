import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ChevronDown, ChevronUp } from "lucide-react";
import { getLegendCollapsed, setLegendCollapsed } from "@/lib/legend-pref.functions";

interface Step { label: string; details?: string }

interface Props {
  steps: Step[];
  className?: string;
}

const LEGEND_PREF_KEY = ["user-prefs", "legend-collapsed"] as const;

/**
 * Graficzne przedstawienie zaostrzania (flare) i wyciszania (calm) objawów
 * skórnych w przebiegu protokołu zabiegowego. Krzywa rośnie w pierwszej połowie
 * sekwencji (faza zaostrzenia) i opada w drugiej (faza regeneracji/wyciszenia).
 */
export function SymptomFlareCurve({ steps, className }: Props) {
  const queryClient = useQueryClient();
  const getPref = useServerFn(getLegendCollapsed);
  const setPref = useServerFn(setLegendCollapsed);

  const { data: pref } = useQuery({
    queryKey: LEGEND_PREF_KEY,
    queryFn: () => getPref(),
    staleTime: 5 * 60 * 1000,
  });
  const collapsed = pref?.collapsed ?? false;

  const toggleMutation = useMutation({
    mutationFn: (next: boolean) => setPref({ data: { collapsed: next } }),
    onMutate: async (next) => {
      await queryClient.cancelQueries({ queryKey: LEGEND_PREF_KEY });
      const prev = queryClient.getQueryData<{ collapsed: boolean }>(LEGEND_PREF_KEY);
      queryClient.setQueryData(LEGEND_PREF_KEY, { collapsed: next });
      return { prev };
    },
    onError: (_err, _next, ctx) => {
      if (ctx?.prev) queryClient.setQueryData(LEGEND_PREF_KEY, ctx.prev);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: LEGEND_PREF_KEY });
    },
  });

  const n = Math.max(steps.length, 2);
  const W = 600;
  const H = 140;
  const padX = 28;
  const padY = 18;
  const innerW = W - padX * 2;
  const innerH = H - padY * 2;

  // Wzorzec: szybki wzrost do ~70% w 1/3 sekwencji, szczyt w połowie, wyciszenie do ~15% na końcu.
  const intensity = (i: number) => {
    const t = i / (n - 1); // 0..1
    // krzywa: sin(πt) modulowana lekkim przesunięciem szczytu w lewo
    const base = Math.sin(Math.PI * Math.pow(t, 0.85));
    return Math.max(0.08, Math.min(1, base));
  };

  const points = Array.from({ length: n }, (_, i) => {
    const x = padX + (innerW * i) / (n - 1);
    const y = padY + innerH - intensity(i) * innerH;
    return { x, y, i };
  });

  // gładka krzywa (Catmull-Rom → Bezier)
  const path = points
    .map((p, i, arr) => {
      if (i === 0) return `M ${p.x} ${p.y}`;
      const prev = arr[i - 1];
      const cx = (prev.x + p.x) / 2;
      return `C ${cx} ${prev.y}, ${cx} ${p.y}, ${p.x} ${p.y}`;
    })
    .join(" ");

  const areaPath = `${path} L ${padX + innerW} ${padY + innerH} L ${padX} ${padY + innerH} Z`;

  const peakIdx = points.reduce((best, p) => (p.y < points[best].y ? p.i : best), 0);

  return (
    <figure className={className}>
      <figcaption className="mb-2 flex items-center justify-between text-xs">
        <span className="font-medium text-foreground">Przebieg objawów skórnych</span>
        <span className="flex items-center gap-3 text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-destructive" />
            zaostrzenie
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-primary" />
            wyciszenie
          </span>
        </span>
      </figcaption>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full rounded-md border border-border bg-muted/30"
        role="img"
        aria-label="Wykres natężenia objawów skórnych w przebiegu protokołu: faza zaostrzenia narasta, następnie objawy wyciszają się."
      >
        <defs>
          <linearGradient id="flareGrad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="hsl(var(--destructive))" stopOpacity="0.35" />
            <stop offset="50%" stopColor="hsl(var(--destructive))" stopOpacity="0.25" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id="flareStroke" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="hsl(var(--destructive))" />
            <stop offset="60%" stopColor="hsl(var(--destructive))" />
            <stop offset="100%" stopColor="hsl(var(--primary))" />
          </linearGradient>
        </defs>

        {/* siatka */}
        {[0.25, 0.5, 0.75].map((f) => (
          <line
            key={f}
            x1={padX}
            x2={padX + innerW}
            y1={padY + innerH * f}
            y2={padY + innerH * f}
            stroke="hsl(var(--border))"
            strokeDasharray="2 4"
            strokeWidth={0.6}
          />
        ))}

        {/* osie */}
        <line x1={padX} x2={padX + innerW} y1={padY + innerH} y2={padY + innerH} stroke="hsl(var(--border))" />

        {/* etykiety osi Y */}
        <text x={6} y={padY + 4} fontSize="9" fill="hsl(var(--muted-foreground))">max</text>
        <text x={6} y={padY + innerH} fontSize="9" fill="hsl(var(--muted-foreground))">min</text>

        {/* obszar pod krzywą */}
        <path d={areaPath} fill="url(#flareGrad)" />

        {/* krzywa */}
        <path d={path} fill="none" stroke="url(#flareStroke)" strokeWidth={2.25} strokeLinecap="round" />

        {/* punkty kroków */}
        {points.map((p) => {
          const isPeak = p.i === peakIdx;
          return (
            <g key={p.i}>
              <line
                x1={p.x}
                x2={p.x}
                y1={p.y}
                y2={padY + innerH}
                stroke="hsl(var(--border))"
                strokeWidth={0.6}
              />
              <circle
                cx={p.x}
                cy={p.y}
                r={isPeak ? 4.5 : 3}
                fill={isPeak ? "hsl(var(--destructive))" : "hsl(var(--background))"}
                stroke={isPeak ? "hsl(var(--destructive))" : "hsl(var(--primary))"}
                strokeWidth={1.5}
              />
              <text
                x={p.x}
                y={padY + innerH + 12}
                fontSize="9"
                textAnchor="middle"
                fill="hsl(var(--muted-foreground))"
              >
                {p.i + 1}
              </text>
            </g>
          );
        })}

        {/* etykieta szczytu */}
        <text
          x={points[peakIdx].x}
          y={Math.max(points[peakIdx].y - 8, padY + 8)}
          fontSize="9"
          textAnchor="middle"
          fill="hsl(var(--destructive))"
          fontWeight={600}
        >
          szczyt
        </text>
      </svg>

      <div className="mt-1.5 flex justify-between text-[10px] text-muted-foreground">
        <span>start protokołu</span>
        <span>regeneracja skóry</span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <h4 className="text-xs font-semibold text-foreground">Legenda faz</h4>
        <button
          type="button"
          onClick={() => toggleMutation.mutate(!collapsed)}
          aria-expanded={!collapsed}
          aria-controls="symptom-flare-legend"
          disabled={toggleMutation.isPending}
          className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-1 text-[11px] font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground disabled:opacity-60"
        >
          {collapsed ? (
            <>
              Rozwiń
              <ChevronDown className="h-3.5 w-3.5" />
            </>
          ) : (
            <>
              Zwiń
              <ChevronUp className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>

      {!collapsed && (
        <dl
          id="symptom-flare-legend"
          className="mt-2 grid grid-cols-1 items-stretch gap-2 sm:grid-cols-3 sm:gap-3"
        >
          <div className="flex h-full flex-col rounded-md border border-border bg-destructive/5 p-3">
            <dt className="flex items-center gap-2 text-sm font-semibold leading-tight text-foreground sm:text-xs">
              <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-destructive sm:h-2 sm:w-2" />
              <span className="min-w-0">Zaostrzenie</span>
            </dt>
            <dd className="mt-1.5 text-xs leading-snug text-muted-foreground sm:mt-1 sm:text-[11px]">
              Pierwsze kroki protokołu — narastający rumień, pieczenie i reakcja zapalna skóry.
            </dd>
          </div>
          <div className="flex h-full flex-col rounded-md border border-border bg-destructive/10 p-3">
            <dt className="flex items-center gap-2 text-sm font-semibold leading-tight text-foreground sm:text-xs">
              <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-destructive ring-2 ring-destructive/30 sm:h-2 sm:w-2" />
              <span className="min-w-0">Szczyt</span>
            </dt>
            <dd className="mt-1.5 text-xs leading-snug text-muted-foreground sm:mt-1 sm:text-[11px]">
              Maksymalne natężenie objawów — moment największej reaktywności skóry w trakcie zabiegu.
            </dd>
          </div>
          <div className="flex h-full flex-col rounded-md border border-border bg-primary/5 p-3">
            <dt className="flex items-center gap-2 text-sm font-semibold leading-tight text-foreground sm:text-xs">
              <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-primary sm:h-2 sm:w-2" />
              <span className="min-w-0">Wyciszenie</span>
            </dt>
            <dd className="mt-1.5 text-xs leading-snug text-muted-foreground sm:mt-1 sm:text-[11px]">
              Końcowe kroki — kojenie, regeneracja bariery i stopniowy powrót skóry do równowagi.
            </dd>
          </div>
        </dl>
      )}
    </figure>
  );
}
