import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { DiagnosticsPanel } from "@/components/DiagnosticsPanel";
import { isDiagnosticsEnabled, setDiagnosticsEnabled } from "@/lib/diagnostics";

import cl300ImageAsset from "@/assets/cl300-device.webp.asset.json";
import cl300ImageAvif from "@/assets/cl300-device.webp.avif.asset.json";
import cl300ImageWebp from "@/assets/cl300-device.webp.webp.asset.json";
import picoImageAsset from "@/assets/pico-device.webp.asset.json";
import picoImageAvif from "@/assets/pico-device.webp.avif.asset.json";
import picoImageWebp from "@/assets/pico-device.webp.webp.asset.json";
import plasmaImageAsset from "@/assets/plasma/plasma-hero.png.asset.json";
import plasmaImageAvif from "@/assets/plasma/plasma-hero.png.avif.asset.json";
import plasmaImageWebp from "@/assets/plasma/plasma-hero.png.webp.asset.json";
import tulowyAsset from "@/assets/tulowy/tulowy-device-r.png.asset.json";
import tulowyAvif from "@/assets/tulowy/tulowy-device-r.png.avif.asset.json";
import tulowyWebp from "@/assets/tulowy/tulowy-device-r.png.webp.asset.json";
import ledAsset from "@/assets/led/lampa-led-hero.webp.asset.json";
import tulowyLogoAsset from "@/assets/tulowy/bujok-logo.jpg.asset.json";
import logoAsset from "@/assets/bujok-logo.webp.asset.json";
import logoAvif from "@/assets/bujok-logo.webp.avif.asset.json";
import logoWebp from "@/assets/bujok-logo.webp.webp.asset.json";
import mscLogoAsset from "@/assets/msc-logo.png.asset.json";
import platformaAsset from "@/assets/platforma/platforma-laserowa.webp.asset.json";
import platformaAvif from "@/assets/platforma/platforma-laserowa.webp.avif.asset.json";
import platformaWebp from "@/assets/platforma/platforma-laserowa.webp.webp.asset.json";
import secretAsset from "@/assets/secret/secret-2-device.jpg.asset.json";
import secretBgAsset from "@/assets/secret/secret-2-bg.png.asset.json";
import secretBgAvif from "@/assets/secret/secret-2-bg.png.avif.asset.json";
import secretBgWebp from "@/assets/secret/secret-2-bg.png.webp.asset.json";
import microRfApplicatorsAsset from "@/assets/secret/micro-rf-applicators.jpg.asset.json";
import microRfApplicatorsAvif from "@/assets/secret/micro-rf-applicators.jpg.avif.asset.json";
import microRfApplicatorsWebp from "@/assets/secret/micro-rf-applicators.jpg.webp.asset.json";
import hifuAsset from "@/assets/hifu/hifu-hero.png.asset.json";
import hifuAvif from "@/assets/hifu/hifu-hero.png.avif.asset.json";
import hifuWebp from "@/assets/hifu/hifu-hero.png.webp.asset.json";
import { PictureCdn } from "@/components/PictureCdn";
import { seoMeta } from "@/lib/seo";
import { PlasmaIcon } from "@/components/plasma/PlasmaIcon";
import { Zap, Sparkles, Flame, Droplets, Sun, Layers, Grid3x3, Waves } from "lucide-react";
import { ManifestoEditable } from "@/components/ManifestoEditable";

const _seo = seoMeta("/", "website");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bujok Medical — Urządzenia" },
      { name: "description", content: "Wybierz urządzenie, aby skonfigurować parametry zabiegowe." },
      { property: "og:title", content: "Bujok Medical — Urządzenia" },
      { property: "og:description", content: "Wybierz urządzenie, aby skonfigurować parametry zabiegowe." },
      ..._seo.meta,
    ],
    links: [
      { rel: "preload", as: "image", href: mscLogoAsset.url, fetchPriority: "high" } as unknown as { rel: string; href: string },
      ..._seo.links,
    ],
  }),
  component: Index,
});


type Transform = { x: number; y: number; scale: number };

const DEFAULT_TRANSFORM: Transform = { x: 50, y: 50, scale: 100 };
const STORAGE_KEY = "device-image-transforms.v1";

function useTransform(deviceId: string): [Transform, (t: Transform) => void, () => void] {
  const [t, setT] = useState<Transform>(DEFAULT_TRANSFORM);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const all = JSON.parse(raw) as Record<string, Transform>;
        if (all[deviceId]) setT(all[deviceId]);
      }
    } catch {
      /* noop */
    }
  }, [deviceId]);

  const save = (next: Transform) => {
    setT(next);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const all = raw ? (JSON.parse(raw) as Record<string, Transform>) : {};
      all[deviceId] = next;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch {
      /* noop */
    }
  };

  const reset = () => save(DEFAULT_TRANSFORM);

  return [t, save, reset];
}

function TransformControls({
  value,
  onChange,
  onReset,
}: {
  value: Transform;
  onChange: (t: Transform) => void;
  onReset: () => void;
}) {
  return (
    <div
      className="absolute inset-x-3 top-3 z-10 rounded-lg border border-primary/40 bg-background/85 p-3 backdrop-blur-sm sm:inset-x-4 sm:top-4"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] uppercase tracking-[0.3em] text-primary">Pozycja i skala</span>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onReset();
          }}
          className="text-[10px] uppercase tracking-wider text-muted-foreground hover:text-primary"
          aria-label="Resetuj pozycję i skalę obrazu"
        >
          Reset
        </button>
      </div>
      <div className="mt-2 space-y-1.5">
        <label className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="w-10">X</span>
          <input
            type="range"
            min={0}
            max={100}
            value={value.x}
            onChange={(e) => onChange({ ...value, x: Number(e.target.value) })}
            className="flex-1 accent-primary"
          />
          <span className="w-10 text-right tabular-nums">{value.x}%</span>
        </label>
        <label className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="w-10">Y</span>
          <input
            type="range"
            min={0}
            max={100}
            value={value.y}
            onChange={(e) => onChange({ ...value, y: Number(e.target.value) })}
            className="flex-1 accent-primary"
          />
          <span className="w-10 text-right tabular-nums">{value.y}%</span>
        </label>
        <label className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="w-10">Skala</span>
          <input
            type="range"
            min={50}
            max={250}
            value={value.scale}
            onChange={(e) => onChange({ ...value, scale: Number(e.target.value) })}
            className="flex-1 accent-primary"
          />
          <span className="w-10 text-right tabular-nums">{value.scale}%</span>
        </label>
      </div>
    </div>
  );
}

function Index() {
  const { isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate({ to: "/visits", replace: true });
    }
  }, [loading, isAuthenticated, navigate]);

  const [editMode, setEditMode] = useState(false);
  const [diagMode, setDiagMode] = useState(false);
  useEffect(() => { setDiagMode(isDiagnosticsEnabled()); }, []);
  const toggleDiag = () => {
    const next = !diagMode;
    setDiagMode(next);
    setDiagnosticsEnabled(next);
  };
  const [cl300T, setCl300T, resetCl300] = useTransform("cl300");

  const [picoT, setPicoT, resetPico] = useTransform("pico");
  const [tulowyT, setTulowyT, resetTulowy] = useTransform("tulowy");
  const [plasmaT, setPlasmaT, resetPlasma] = useTransform("plasma");
  const [ledT, setLedT, resetLed] = useTransform("led");

  const imgStyle = (t: Transform): React.CSSProperties => ({
    objectFit: "cover",
    objectPosition: `${t.x}% ${t.y}%`,
    transform: `scale(${t.scale / 100})`,
    transformOrigin: `${t.x}% ${t.y}%`,
  });

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6">
      <section className="py-14 sm:py-20 md:py-28 flex flex-col items-start gap-6">
        <img
          src={mscLogoAsset.url}
          alt="MySkinCode — Technical Support · Medtech SaaS"
          className="w-full max-w-[160px] sm:max-w-[200px] md:max-w-[240px] h-auto object-contain"
          width={1920}
          height={1920}
          fetchPriority="high"
          decoding="async"
        />
        <h1 className="font-display text-2xl font-light sm:text-3xl md:text-4xl">
          Katalog urządzeń Bujok Medical
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Wybierz urządzenie — laser CL300, pikosekundowy EL950, Plasma Fusion lub Tulowy Er:YAG-glass — aby skonfigurować parametry zabiegowe i przejrzeć dokumentację techniczną.
        </p>
      </section>

      <ManifestoEditable />





      <section className="pb-16 sm:pb-24">
        <div className="mb-6 flex items-end justify-between sm:mb-8">
          <h2 className="text-xl font-display sm:text-2xl">Dostępne urządzenia</h2>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground">8 urządzeń</span>

          </div>
        </div>

        <div className="grid gap-5 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Link
            to="/cl300"
            onClick={(e) => {
              if (editMode) e.preventDefault();
            }}
            className="group relative block overflow-hidden rounded-xl bg-card gold-border transition-all active:scale-[0.99] hover:gold-glow"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-black">
              <PictureCdn
                fallback={cl300ImageAsset}
                avif={cl300ImageAvif}
                webp={cl300ImageWebp}
                alt="Laser długoimpulsowy CL300"
                className="h-full w-full transition-transform duration-700"
                style={imgStyle(cl300T)}
                width={1024}
                height={1280}
              />
              <PictureCdn fallback={logoAsset} avif={logoAvif} webp={logoWebp} alt="" className="absolute right-3 top-3 h-9 w-9 opacity-90 sm:right-4 sm:top-4 sm:h-10 sm:w-10" />
              {editMode && (
                <TransformControls value={cl300T} onChange={setCl300T} onReset={resetCl300} />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-card via-card/85 to-transparent p-5 pt-14 sm:p-6 sm:pt-16">
                <h3 className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-primary"><PlasmaIcon icon={Zap} size={14} className="transition-transform duration-300 group-hover:scale-110 group-hover:text-primary group-focus-visible:scale-110" />CL300</h3>
              </div>
            </div>
          </Link>

          <Link
            to="/pico"
            onClick={(e) => {
              if (editMode) e.preventDefault();
            }}
            className="group relative block overflow-hidden rounded-xl bg-card gold-border transition-all active:scale-[0.99] hover:gold-glow"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-black">
              <PictureCdn
                fallback={picoImageAsset}
                avif={picoImageAvif}
                webp={picoImageWebp}
                alt="Laser pikosekundowy EL950"
                className="h-full w-full transition-transform duration-700"
                style={imgStyle(picoT)}
                width={1024}
                height={1280}
              />
              <PictureCdn fallback={logoAsset} avif={logoAvif} webp={logoWebp} alt="" className="absolute right-3 top-3 h-9 w-9 opacity-90 sm:right-4 sm:top-4 sm:h-10 sm:w-10" />
              {editMode && (
                <TransformControls value={picoT} onChange={setPicoT} onReset={resetPico} />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-card via-card/85 to-transparent p-5 pt-14 sm:p-6 sm:pt-16">
                <h3 className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-primary"><PlasmaIcon icon={Sparkles} size={14} className="transition-transform duration-300 group-hover:scale-110 group-hover:text-primary group-focus-visible:scale-110" />EL950</h3>
              </div>
            </div>
          </Link>

          <Link
            to="/plasma"
            onClick={(e) => {
              if (editMode) e.preventDefault();
            }}
            className="group relative block overflow-hidden rounded-xl bg-card gold-border transition-all active:scale-[0.99] hover:gold-glow"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-black">
              <PictureCdn
                fallback={plasmaImageAsset}
                avif={plasmaImageAvif}
                webp={plasmaImageWebp}
                alt="Plasma Fusion"
                className="h-full w-full transition-transform duration-700"
                style={imgStyle(plasmaT)}
                width={1200}
                height={1500}
              />
              <PictureCdn fallback={logoAsset} avif={logoAvif} webp={logoWebp} alt="" className="absolute right-3 top-3 h-9 w-9 opacity-90 sm:right-4 sm:top-4 sm:h-10 sm:w-10" />
              {editMode && (
                <TransformControls value={plasmaT} onChange={setPlasmaT} onReset={resetPlasma} />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-card via-card/85 to-transparent p-5 pt-14 sm:p-6 sm:pt-16">
                <h3 className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-primary"><PlasmaIcon icon={Flame} size={14} className="transition-transform duration-300 group-hover:scale-110 group-hover:text-primary group-focus-visible:scale-110" />Plasma Fusion</h3>
              </div>
            </div>
          </Link>

          <Link
            to="/tulowy"
            onClick={(e) => {
              if (editMode) e.preventDefault();
            }}
            className="group relative block overflow-hidden rounded-xl bg-card gold-border transition-all active:scale-[0.99] hover:gold-glow"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-black">
              <PictureCdn
                fallback={tulowyAsset}
                avif={tulowyAvif}
                webp={tulowyWebp}
                alt="Tulowy Er:YAG-glass"
                className="h-full w-full transition-transform duration-700"
                style={imgStyle(tulowyT)}
                width={1024}
                height={1280}
              />
              <PictureCdn fallback={logoAsset} avif={logoAvif} webp={logoWebp} alt="" className="absolute right-3 top-3 h-9 w-9 opacity-90 sm:right-4 sm:top-4 sm:h-10 sm:w-10" />
              {editMode && (
                <TransformControls value={tulowyT} onChange={setTulowyT} onReset={resetTulowy} />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-card via-card/85 to-transparent p-5 pt-14 sm:p-6 sm:pt-16">
                <h3 className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-primary"><PlasmaIcon icon={Droplets} size={14} className="transition-transform duration-300 group-hover:scale-110 group-hover:text-primary group-focus-visible:scale-110" />Tulowy · Er:YAG-glass</h3>
              </div>
            </div>
          </Link>

          <Link
            to="/led"
            onClick={(e) => {
              if (editMode) e.preventDefault();
            }}
            className="group relative block overflow-hidden rounded-xl bg-card gold-border transition-all active:scale-[0.99] hover:gold-glow"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-black">
              <img
                src={ledAsset.url}
                alt="Lampa LED"
                className="h-full w-full transition-transform duration-700"
                style={imgStyle(ledT)}
                width={1600}
                height={1200} loading="lazy" decoding="async"
              />
              <PictureCdn fallback={logoAsset} avif={logoAvif} webp={logoWebp} alt="" className="absolute right-3 top-3 h-9 w-9 opacity-90 sm:right-4 sm:top-4 sm:h-10 sm:w-10" />
              {editMode && (
                <TransformControls value={ledT} onChange={setLedT} onReset={resetLed} />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-card via-card/85 to-transparent p-5 pt-14 sm:p-6 sm:pt-16">
                <h3 className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-primary"><PlasmaIcon icon={Sun} size={14} className="transition-transform duration-300 group-hover:scale-110 group-hover:text-primary group-focus-visible:scale-110" />Lampa LED</h3>
              </div>
            </div>
          </Link>

          <Link
            to="/platforma-laserowa"
            onClick={(e) => {
              if (editMode) e.preventDefault();
            }}
            className="group relative block overflow-hidden rounded-xl bg-card gold-border transition-all active:scale-[0.99] hover:gold-glow"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-black">
              <PictureCdn
                fallback={platformaAsset}
                avif={platformaAvif}
                webp={platformaWebp}
                alt="Platforma Laserowa"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                width={1200}
                height={1500}
              />
              <PictureCdn fallback={logoAsset} avif={logoAvif} webp={logoWebp} alt="" className="absolute right-3 top-3 h-9 w-9 opacity-90 sm:right-4 sm:top-4 sm:h-10 sm:w-10" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-card via-card/85 to-transparent p-5 pt-14 sm:p-6 sm:pt-16">
                <h3 className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-primary"><PlasmaIcon icon={Layers} size={14} className="transition-transform duration-300 group-hover:scale-110 group-hover:text-primary group-focus-visible:scale-110" />Platforma Laserowa</h3>
              </div>
            </div>
          </Link>

          <Link
            to="/secret-2"
            onClick={(e) => {
              if (editMode) e.preventDefault();
            }}
            className="group relative block overflow-hidden rounded-xl bg-card gold-border transition-all active:scale-[0.99] hover:gold-glow"
          >
            <div
              className="relative aspect-[4/5] overflow-hidden bg-white"
              style={{
                backgroundImage: `image-set(url(${secretBgAvif.url}) type("image/avif"), url(${secretBgWebp.url}) type("image/webp"), url(${secretBgAsset.url}) type("image/png"))`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <PictureCdn
                fallback={microRfApplicatorsAsset}
                avif={microRfApplicatorsAvif}
                webp={microRfApplicatorsWebp}
                alt="Secret 2.0 — RF mikroigłowa, aplikatory 25/64 pin"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                width={1920}
                height={1200}
              />
              <PictureCdn fallback={logoAsset} avif={logoAvif} webp={logoWebp} alt="" className="absolute right-3 top-3 h-9 w-9 opacity-90 sm:right-4 sm:top-4 sm:h-10 sm:w-10" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-card via-card/85 to-transparent p-5 pt-14 sm:p-6 sm:pt-16">
                <h3 className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-primary"><PlasmaIcon icon={Grid3x3} size={14} className="transition-transform duration-300 group-hover:scale-110 group-hover:text-primary group-focus-visible:scale-110" />Secret 2.0 · RF mikroigłowa</h3>
              </div>
            </div>
          </Link>

          <Link
            to="/HIFU"
            className="group relative block overflow-hidden rounded-xl bg-card gold-border transition-all active:scale-[0.99] hover:gold-glow"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-black">
              <PictureCdn
                fallback={hifuAsset}
                avif={hifuAvif}
                webp={hifuWebp}
                alt="HIFU — zogniskowane ultradźwięki, lifting SMAS i HIFU-lipo"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                width={1240}
                height={1240}
              />
              <PictureCdn fallback={logoAsset} avif={logoAvif} webp={logoWebp} alt="" className="absolute right-3 top-3 h-9 w-9 opacity-90 sm:right-4 sm:top-4 sm:h-10 sm:w-10" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-card via-card/85 to-transparent p-5 pt-14 sm:p-6 sm:pt-16">
                <h3 className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-primary"><PlasmaIcon icon={Waves} size={14} className="transition-transform duration-300 group-hover:scale-110 group-hover:text-primary group-focus-visible:scale-110" />HIFU · SMAS lifting & HIFU-lipo</h3>
              </div>
            </div>
          </Link>

        </div>

      </section>

      <section className="pb-16 sm:pb-24">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Diagnostyka</h2>
          <button
            type="button"
            onClick={toggleDiag}
            className="rounded-md border border-border/60 px-3 py-1.5 text-[11px] text-muted-foreground hover:text-primary"
            aria-pressed={diagMode}
          >
            {diagMode ? "Ukryj tryb diagnostyczny" : "Pokaż tryb diagnostyczny"}
          </button>
        </div>
        {diagMode && <DiagnosticsPanel />}
      </section>
    </main>
  );
}
