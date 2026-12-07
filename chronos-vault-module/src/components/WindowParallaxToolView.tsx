import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Layers, Sparkles, Upload, Smartphone, RotateCcw } from 'lucide-react';

type ParallaxSubApp = 'bujok_depth' | 'window_live' | 'parallax_3d' | 'lumadepth';

interface PresetScene {
  id: string;
  label: string;
  subtitle: string;
  src: string;
}

const WINDOW_PRESETS: PresetScene[] = [
  {
    id: 'okno_1',
    label: 'Sala Zarządu — Panorama Zachód (1.png)',
    subtitle: 'Scena z archiwum Paralaksy_na_Oknie.zip · Hologram + okno panoramiczne',
    src: '/parallax-okno/presets/okno-panorama-1.jpg',
  },
  {
    id: 'okno_3',
    label: 'Hala Kopułowa — Widok Panoramiczny (3.png)',
    subtitle: 'Scena z archiwum Paralaksy_na_Oknie.zip · Wielowarstwowe ekrany + łuki okienne',
    src: '/parallax-okno/presets/okno-panorama-3.jpg',
  },
];

export const WindowParallaxToolView: React.FC = () => {
  const [subApp, setSubApp] = useState<ParallaxSubApp>('bujok_depth');
  const [activeSceneSrc, setActiveSceneSrc] = useState<string>(WINDOW_PRESETS[0].src);
  const [activeSceneLabel, setActiveSceneLabel] = useState<string>(WINDOW_PRESETS[0].label);
  const [depthStrength, setDepthStrength] = useState<number>(28);
  const [glassOverlay, setGlassOverlay] = useState<boolean>(true);
  const [mullionsVisible, setMullionsVisible] = useState<boolean>(true);
  const [gyroActive, setGyroActive] = useState<boolean>(false);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!gyroActive) return;
    const onOrientation = (ev: DeviceOrientationEvent) => {
      const gx = Math.max(-1, Math.min(1, ((ev.gamma || 0) / 30)));
      const gy = Math.max(-1, Math.min(1, (((ev.beta || 45) - 45) / 30)));
      setTilt({ x: gx, y: gy });
    };
    window.addEventListener('deviceorientation', onOrientation);
    return () => window.removeEventListener('deviceorientation', onOrientation);
  }, [gyroActive]);

  const handleEnableGyro = async () => {
    try {
      const devOrient = DeviceOrientationEvent as unknown as {
        requestPermission?: () => Promise<'granted' | 'denied'>;
      };
      if (typeof devOrient?.requestPermission === 'function') {
        const res = await devOrient.requestPermission();
        if (res === 'granted') setGyroActive(true);
      } else {
        setGyroActive((prev) => !prev);
      }
    } catch {
      setGyroActive((prev) => !prev);
    }
  };

  const handleUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setActiveSceneSrc(url);
    setActiveSceneLabel(`Własny obraz: ${file.name}`);
  };

  const activeIframeUrl =
    subApp === 'bujok_depth'
      ? '/parallax-okno/index.html'
      : subApp === 'parallax_3d'
      ? '/parallax-3d/index.html'
      : subApp === 'lumadepth'
      ? '/lumadepth/index.html'
      : null;

  const activeIframeTitle =
    subApp === 'bujok_depth'
      ? 'Bujok Medical Depth & 4-Frame Video Studio (Paralaksa Oknem)'
      : subApp === 'parallax_3d'
      ? 'Parallax3D — Przestrzenne Zdjęcia 3D'
      : 'LumaDepth — Nakładka 3D i Studio RAW';

  return (
    <div className="space-y-4">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSubApp('bujok_depth')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              subApp === 'bujok_depth'
                ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            🪟 Paralaksa Oknem · Depth & 4-Frame Studio
          </button>
          <button
            type="button"
            onClick={() => setSubApp('window_live')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              subApp === 'window_live'
                ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            🖼️ Sceny z Paralaksy_na_Oknie.zip (Live)
          </button>
          <button
            type="button"
            onClick={() => setSubApp('parallax_3d')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              subApp === 'parallax_3d'
                ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            📐 Parallax3D Studio
          </button>
          <button
            type="button"
            onClick={() => setSubApp('lumadepth')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              subApp === 'lumadepth'
                ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            💎 LumaDepth RAW/3D
          </button>
        </div>

        {activeIframeUrl && (
          <a
            href={activeIframeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950 hover:opacity-90 transition-opacity"
          >
            Otwórz na pełnym ekranie
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>

      {activeIframeUrl ? (
        <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 h-[calc(100vh-220px)] min-h-[660px]">
          <iframe
            key={subApp}
            src={activeIframeUrl}
            title={activeIframeTitle}
            className="w-full h-full border-0"
            allow="camera; microphone; gyroscope; accelerometer; fullscreen"
          />
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-sky-400">
                <Layers className="w-3.5 h-3.5" />
                Interaktywne Okno Paralaksy 2.5D (Kursor + Żyroskop)
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {activeSceneLabel}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Poruszaj kursorem nad oknem lub włącz żyroskop w telefonie. Zawiera sceny <code>1.png</code> i <code>3.png</code> z załączonego archiwum (<code>2.png</code> było pustą ikoną błędu).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" />
                Wczytaj własne zdjęcie
                <input type="file" accept="image/*" onChange={handleUploadImage} className="hidden" />
              </label>
              <button
                type="button"
                onClick={handleEnableGyro}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                  gyroActive
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                    : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                {gyroActive ? 'Żyroskop aktywny' : 'Włącz żyroskop'}
              </button>
              <button
                type="button"
                onClick={() => setTilt({ x: 0, y: 0 })}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                title="Wycentruj okno"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive Window Parallax Stage */}
          <div
            ref={stageRef}
            onMouseMove={(e) => {
              if (!stageRef.current) return;
              const rect = stageRef.current.getBoundingClientRect();
              const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
              const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
              setTilt({ x: nx, y: ny });
            }}
            onMouseLeave={() => {
              if (!gyroActive) setTilt({ x: 0, y: 0 });
            }}
            className="relative w-full aspect-[16/9] max-h-[560px] rounded-2xl overflow-hidden bg-slate-950 border-4 border-slate-800 shadow-2xl select-none cursor-crosshair"
            style={{ perspective: '1200px' }}
          >
            {/* Deep Background Layer (moves opposite to viewer like real parallax through a window) */}
            <div
              className="absolute inset-[-8%] transition-transform duration-100 ease-out will-change-transform"
              style={{
                transform: `translate3d(${(-tilt.x * depthStrength).toFixed(1)}px, ${(-tilt.y * depthStrength * 0.7).toFixed(1)}px, 0) scale(1.12) rotateY(${(tilt.x * 4.5).toFixed(2)}deg) rotateX(${(-tilt.y * 3.5).toFixed(2)}deg)`,
              }}
            >
              <img
                src={activeSceneSrc}
                alt={activeSceneLabel}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Optional Architectural Window Mullions (Foreground Depth Plane) */}
            {mullionsVisible && (
              <div
                className="pointer-events-none absolute inset-[-2%] transition-transform duration-100 ease-out"
                style={{
                  transform: `translate3d(${(tilt.x * depthStrength * 0.35).toFixed(1)}px, ${(tilt.y * depthStrength * 0.25).toFixed(1)}px, 40px)`,
                }}
              >
                <div className="absolute inset-0 border-[14px] border-slate-950/85 shadow-[inset_0_0_40px_rgba(0,0,0,0.65)]" />
                <div className="absolute top-0 bottom-0 left-1/3 w-[6px] bg-gradient-to-r from-slate-950 via-slate-800/90 to-slate-950 shadow-lg" />
                <div className="absolute top-0 bottom-0 left-2/3 w-[6px] bg-gradient-to-r from-slate-950 via-slate-800/90 to-slate-950 shadow-lg" />
                <div className="absolute left-0 right-0 top-[68%] h-[5px] bg-slate-950/75" />
              </div>
            )}

            {/* Dynamic Glass Specular Reflection */}
            {glassOverlay && (
              <div
                className="pointer-events-none absolute inset-0 mix-blend-screen opacity-35 transition-all duration-150"
                style={{
                  background: `radial-gradient(circle at ${Math.round(50 + tilt.x * 35)}% ${Math.round(45 + tilt.y * 30)}%, rgba(186,230,253,0.45), transparent 55%)`,
                }}
              />
            )}

            {/* HUD badge */}
            <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-white/90">
              <span className="px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur border border-white/15">
                PARALAKSA OKNEM · X: {(tilt.x * 100).toFixed(0)}% · Y: {(tilt.y * 100).toFixed(0)}% · Głębia: {depthStrength}px
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-950/80 backdrop-blur border border-sky-400/30 text-sky-200">
                <Sparkles className="w-3 h-3" />
                Chronos Vault · Window Parallax
              </span>
            </div>
          </div>

          {/* Controls + Preset Picker */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center pt-1">
            <div className="lg:col-span-5 flex flex-wrap items-center gap-4 text-xs">
              <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
                Głębia paralaksy:
                <input
                  type="range"
                  min={8}
                  max={56}
                  value={depthStrength}
                  onChange={(e) => setDepthStrength(Number(e.target.value))}
                  className="w-28 accent-blue-600"
                />
                <span className="font-mono text-slate-500">{depthStrength}px</span>
              </label>
              <label className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={mullionsVisible}
                  onChange={(e) => setMullionsVisible(e.target.checked)}
                />
                Szprosy okna
              </label>
              <label className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={glassOverlay}
                  onChange={(e) => setGlassOverlay(e.target.checked)}
                />
                Refleks szyby
              </label>
            </div>

            <div className="lg:col-span-7 flex flex-wrap gap-2 justify-start lg:justify-end">
              {WINDOW_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setActiveSceneSrc(preset.src);
                    setActiveSceneLabel(preset.label);
                  }}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                    activeSceneSrc === preset.src
                      ? 'border-blue-600 bg-blue-50 dark:bg-sky-950/50 text-blue-800 dark:text-sky-200'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
