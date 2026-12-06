import { useEffect, useMemo, useState } from "react";
import { listPublicSpectrumSamples } from "@/lib/device-spectrum.functions";

type Sample = {
  wavelength_nm: number;
  power_mw: number;
  temperature_c: number | null;
  device_id: string;
  recorded_at: string;
};

type Bin = {
  wavelength_nm: number;
  avg_power_mw: number;
  max_power_mw: number;
  avg_temperature_c: number | null;
  count: number;
};

/**
 * Przybliżenie CIE: długość fali widzialnej (380–780 nm) → kolor RGB.
 * Adaptacja popularnej formuły Bruton/Daniels.
 */
function wavelengthToRgb(nm: number): string {
  let r = 0;
  let g = 0;
  let b = 0;

  if (nm >= 380 && nm < 440) {
    r = -(nm - 440) / (440 - 380);
    g = 0;
    b = 1;
  } else if (nm >= 440 && nm < 490) {
    r = 0;
    g = (nm - 440) / (490 - 440);
    b = 1;
  } else if (nm >= 490 && nm < 510) {
    r = 0;
    g = 1;
    b = -(nm - 510) / (510 - 490);
  } else if (nm >= 510 && nm < 580) {
    r = (nm - 510) / (580 - 510);
    g = 1;
    b = 0;
  } else if (nm >= 580 && nm < 645) {
    r = 1;
    g = -(nm - 645) / (645 - 580);
    b = 0;
  } else if (nm >= 645 && nm <= 780) {
    r = 1;
    g = 0;
    b = 0;
  } else if (nm > 780) {
    // NIR — głęboki bordowy
    r = 0.55;
    g = 0.05;
    b = 0.1;
  } else if (nm < 380) {
    // UV — fiolet
    r = 0.4;
    g = 0;
    b = 0.6;
  }

  // Wygaszenie na krańcach widma
  let factor = 1;
  if (nm >= 380 && nm < 420) factor = 0.3 + (0.7 * (nm - 380)) / 40;
  else if (nm >= 420 && nm < 700) factor = 1;
  else if (nm >= 700 && nm <= 780) factor = 0.3 + (0.7 * (780 - nm)) / 80;

  const ch = (c: number) => Math.round(255 * Math.pow(Math.max(0, c) * factor, 0.8));
  return `rgb(${ch(r)}, ${ch(g)}, ${ch(b)})`;
}

function aggregate(samples: ReadonlyArray<Sample>, binSize: number): Bin[] {
  const map = new Map<number, { sumP: number; maxP: number; sumT: number; nT: number; n: number }>();
  for (const s of samples) {
    const bin = Math.round(s.wavelength_nm / binSize) * binSize;
    const cur = map.get(bin) ?? { sumP: 0, maxP: 0, sumT: 0, nT: 0, n: 0 };
    cur.sumP += Number(s.power_mw);
    cur.maxP = Math.max(cur.maxP, Number(s.power_mw));
    if (s.temperature_c != null) {
      cur.sumT += Number(s.temperature_c);
      cur.nT += 1;
    }
    cur.n += 1;
    map.set(bin, cur);
  }
  return [...map.entries()]
    .sort(([a], [b]) => a - b)
    .map(([wavelength_nm, v]) => ({
      wavelength_nm,
      avg_power_mw: v.sumP / v.n,
      max_power_mw: v.maxP,
      avg_temperature_c: v.nT > 0 ? v.sumT / v.nT : null,
      count: v.n,
    }));
}

export function DeviceSpectrumChart() {
  const [samples, setSamples] = useState<Sample[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [deviceFilter, setDeviceFilter] = useState<string>("");
  const [binSize, setBinSize] = useState<number>(10);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await listPublicSpectrumSamples();
        if (cancelled) return;
        setSamples((data ?? []) as Sample[]);
      } catch (e) {
        if (cancelled) return;
        setError(e instanceof Error ? e.message : "Błąd wczytywania");
        setSamples([]);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const devices = useMemo(() => {
    if (!samples) return [];
    return [...new Set(samples.map((s) => s.device_id))].sort();
  }, [samples]);

  const filtered = useMemo(() => {
    if (!samples) return [];
    return deviceFilter ? samples.filter((s) => s.device_id === deviceFilter) : samples;
  }, [samples, deviceFilter]);

  const bins = useMemo(() => aggregate(filtered, binSize), [filtered, binSize]);
  const maxPower = useMemo(() => Math.max(1, ...bins.map((b) => b.max_power_mw)), [bins]);

  if (samples === null) {
    return (
      <div className="rounded-xl border border-primary/20 bg-card p-6 text-sm text-muted-foreground">
        Ładowanie próbek spektralnych…
      </div>
    );
  }

  if (error) {
    const isAuthError = error.toLowerCase().includes("unauthorized") || error.includes("401");
    if (isAuthError) {
      return (
        <div className="rounded-xl border border-primary/20 bg-card p-6 text-sm text-muted-foreground">
          Zaloguj się jako operator lub administrator, aby zobaczyć pomiary spektralne swoich urządzeń.
        </div>
      );
    }
    return (
      <div className="rounded-xl border border-destructive/40 bg-destructive/5 p-6 text-sm">
        <p className="text-destructive">Nie udało się wczytać logów: {error}</p>
      </div>
    );
  }

  if (samples.length === 0) {
    return (
      <div className="rounded-xl border border-primary/20 bg-card p-6 text-sm text-muted-foreground space-y-2">
        <p className="text-foreground">Brak próbek w bazie.</p>
        <p>
          Wczytaj logi do tabeli <code className="text-primary">device_log_samples</code> (pola{" "}
          <code>device_id</code>, <code>wavelength_nm</code>, <code>power_mw</code>,{" "}
          <code>temperature_c</code>, <code>recorded_at</code>) — wykres pojawi się automatycznie.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-primary/20 bg-card p-5 space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-display text-lg text-foreground">
            Spektrum mocy (z logów urządzeń)
          </h3>
          <p className="text-xs text-muted-foreground">
            {filtered.length} próbek • {bins.length} prążków • bin {binSize} nm
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <label className="flex items-center gap-1">
            <span className="text-muted-foreground">Urządzenie:</span>
            <select
              value={deviceFilter}
              onChange={(e) => setDeviceFilter(e.target.value)}
              className="rounded-md border border-border bg-background px-2 py-1 text-foreground"
            >
              <option value="">wszystkie</option>
              {devices.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-1">
            <span className="text-muted-foreground">Bin:</span>
            <select
              value={binSize}
              onChange={(e) => setBinSize(Number(e.target.value))}
              className="rounded-md border border-border bg-background px-2 py-1 text-foreground"
            >
              {[1, 5, 10, 20, 50].map((b) => (
                <option key={b} value={b}>
                  {b} nm
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div
        className="relative rounded-lg bg-background p-3"
        role="img"
        aria-label="Wykres słupkowy mocy LED w funkcji długości fali"
      >
        <div className="flex h-56 items-end gap-[2px]">
          {bins.map((b) => {
            const h = (b.avg_power_mw / maxPower) * 100;
            const color = wavelengthToRgb(b.wavelength_nm);
            return (
              <div
                key={b.wavelength_nm}
                className="group relative flex-1 min-w-[2px]"
                style={{ height: `${h}%`, backgroundColor: color }}
                title={`${b.wavelength_nm} nm • śr. ${b.avg_power_mw.toFixed(1)} mW • max ${b.max_power_mw.toFixed(1)} mW${
                  b.avg_temperature_c != null ? ` • ${b.avg_temperature_c.toFixed(1)} °C` : ""
                } • n=${b.count}`}
              >
                <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-foreground px-1.5 py-0.5 text-[10px] text-background opacity-0 group-hover:opacity-100 transition-opacity">
                  {b.wavelength_nm} nm · {b.avg_power_mw.toFixed(1)} mW
                </span>
              </div>
            );
          })}
        </div>
        <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
          <span>{bins[0]?.wavelength_nm ?? 0} nm</span>
          <span>długość fali</span>
          <span>{bins[bins.length - 1]?.wavelength_nm ?? 0} nm</span>
        </div>
      </div>

      <p className="text-[10px] text-muted-foreground">
        Kolor słupka odpowiada rzeczywistej barwie światła (mapa CIE 380–780 nm; NIR &gt; 780 nm
        oznaczono ciemną czerwienią). Wysokość = średnia moc w prążku.
      </p>
    </div>
  );
}
