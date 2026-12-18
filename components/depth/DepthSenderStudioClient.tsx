'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import BrandAiVortexIcon from '@/components/brand/BrandAiVortexIcon';
import FluidRetentionOrbitalScanner from '@/components/depth/FluidRetentionOrbitalScanner';
import WebGL3DMeshCanvas, {
  type MeshRenderMode,
  type WebGLSceneData,
} from '@/components/depth/WebGL3DMeshCanvas';
import {
  Activity,
  Camera,
  Cpu,
  FolderOpen,
  Layers,
  Play,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Square,
  Trash2,
  Wifi,
  WifiOff,
  Droplets,
} from 'lucide-react';

interface DepthSessionMeta {
  id: string;
  created: string;
  source: 'iphone_tcp' | 'simulated_test' | 'imported';
  patientTag?: string;
  total_frames: number;
  rgb_width: number;
  rgb_height: number;
  depth_width: number;
  depth_height: number;
}

interface HubStatus {
  listening: boolean;
  port: number;
  macIPs: string[];
  connectedRemote: string | null;
  activeSessionId: string | null;
  liveFps: number;
  hasLiveFrame: boolean;
  hasLiveMesh?: boolean;
  latestMeshMeta?: {
    sessionId: string;
    vertexCount: number;
    triangleCount: number;
    receivedAt: number;
  } | null;
  latestFrameMeta: {
    sessionId: string;
    frameIndex: number;
    rgbW: number;
    rgbH: number;
    depthW: number;
    depthH: number;
    receivedAt: number;
  } | null;
  lastError: string | null;
  savedSessions: DepthSessionMeta[];
  scansDir: string;
}

interface SceneStats {
  minMm: number;
  maxMm: number;
  reliefMm: number;
  width: number;
  height: number;
  pointCount: number;
  triangleCount?: number;
  coveragePct: number;
  isAccumulatedMesh?: boolean;
}

interface StudioSceneState {
  sessionId: string;
  frameIndex: number;
  webgl: WebGLSceneData;
  stats: SceneStats;
}

export default function DepthSenderStudioClient() {
  const [studioMode, setStudioMode] = useState<'truedepth' | 'retencja'>('truedepth');
  const [status, setStatus] = useState<HubStatus | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'retencja') {
      setStudioMode('retencja');
    }
  }, []);
  const [selectedSession, setSelectedSession] = useState<string>('live');
  const [frameIndex, setFrameIndex] = useState<number>(0);
  const [cloud, setCloud] = useState<StudioSceneState | null>(null);
  const [renderMode, setRenderMode] = useState<MeshRenderMode>('wireframe');
  const [colorMode, setColorMode] = useState<'rgb' | 'depth'>('depth');
  const [showMidline, setShowMidline] = useState<boolean>(true);
  const [busy, setBusy] = useState<boolean>(false);
  const [frameTick, setFrameTick] = useState<number>(0);

  // Orbit camera state for 3D WebGL2 viewport
  const [yaw, setYaw] = useState<number>(0.28);
  const [pitch, setPitch] = useState<number>(-0.12);
  const [zoom, setZoom] = useState<number>(1.75);
  const statusRef = useRef<HubStatus | null>(null);
  statusRef.current = status;

  const fetchStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/depth-sender/status', { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as HubStatus;
      setStatus(data);
      if (data.hasLiveFrame && selectedSession !== 'live') {
        setSelectedSession('live');
        setFrameIndex(0);
      } else if (selectedSession === 'live' && !data.hasLiveFrame && data.savedSessions.length > 0) {
        setSelectedSession(data.savedSessions[0].id);
      }
    } catch {}
  }, [selectedSession]);

  const fetchScene = useCallback(async (sess: string, frame: number) => {
    try {
      const st = statusRef.current;
      const meshMeta = st?.latestMeshMeta;
      const frameMeta = st?.latestFrameMeta;
      const preferArkMesh =
        sess === 'live' &&
        Boolean(st?.hasLiveMesh && meshMeta) &&
        (!frameMeta || (meshMeta!.receivedAt >= frameMeta.receivedAt - 2000));

      if (preferArkMesh) {
        const res = await fetch('/api/depth-sender/frame?session=live&kind=mesh_bin', {
          cache: 'no-store',
        });
        if (res.ok) {
          const raw = await res.arrayBuffer();
          if (raw.byteLength >= 8) {
            const dv = new DataView(raw);
            const vertexCount = dv.getUint32(0, true);
            const indexCount = dv.getUint32(4, true);
            const triangleCount = Math.floor(indexCount / 3);
            setCloud({
              sessionId: res.headers.get('X-Session-Id') || 'arkit_mesh',
              frameIndex: 0,
              webgl: {
                kind: 'arkit_mesh',
                raw,
                vertexCount,
                indexCount,
                triangleCount,
                minMm: 0,
                maxMm: 4500,
              },
              stats: {
                minMm: 150,
                maxMm: 4500,
                reliefMm: 0,
                width: 0,
                height: 0,
                pointCount: vertexCount,
                triangleCount,
                coveragePct: 100,
                isAccumulatedMesh: true,
              },
            });
            return;
          }
        }
      }

      const res = await fetch(
        `/api/depth-sender/frame?session=${encodeURIComponent(sess)}&frame=${frame}&kind=grid_bin`,
        { cache: 'no-store' }
      );
      if (!res.ok) {
        setCloud(null);
        return;
      }
      const raw = await res.arrayBuffer();
      if (raw.byteLength < 28) {
        setCloud(null);
        return;
      }
      const dv = new DataView(raw);
      const width = dv.getUint32(0, true);
      const height = dv.getUint32(4, true);
      const rotatePortrait = dv.getUint32(8, true) === 1;
      const coveragePct = dv.getUint32(12, true);
      const minMm = Number(dv.getFloat32(16, true).toFixed(1));
      const maxMm = Number(dv.getFloat32(20, true).toFixed(1));
      const validCount = dv.getUint32(24, true);
      const reliefMm = Number(Math.max(0, maxMm - minMm).toFixed(1));

      setCloud({
        sessionId: res.headers.get('X-Session-Id') || sess,
        frameIndex: Number(res.headers.get('X-Frame-Index') || frame),
        webgl: {
          kind: 'grid',
          raw,
          width,
          height,
          rotatePortrait,
          minMm,
          maxMm,
          validCount,
        },
        stats: {
          minMm,
          maxMm,
          reliefMm,
          width,
          height,
          pointCount: validCount,
          triangleCount: Math.floor((width / 2) * (height / 2) * 2),
          coveragePct,
          isAccumulatedMesh: false,
        },
      });
    } catch {
      setCloud(null);
    }
  }, []);

  // Auto-start TCP receiver on mount + low-frequency status poll (every 1.2s)
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        await fetch('/api/depth-sender/status', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'start', port: 9876 }),
        });
      } catch {}
      if (alive) await fetchStatus();
    })();
    const id = setInterval(() => {
      fetchStatus();
    }, 1200);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [fetchStatus]);

  // Ultra-smooth WebGL2 live pump (~20-30 FPS, single request in flight so CPU/app stay silky smooth)
  useEffect(() => {
    if (selectedSession !== 'live') {
      fetchScene(selectedSession, frameIndex);
      return;
    }
    let cancelled = false;
    let lastThumbAt = performance.now();
    const pump = async () => {
      while (!cancelled) {
        const t0 = performance.now();
        await fetchScene('live', 0);
        const now = performance.now();
        if (!cancelled && now - lastThumbAt >= 1200) {
          lastThumbAt = now;
          setFrameTick((v) => v + 1);
        }
        const elapsed = now - t0;
        const waitMs = Math.max(12, 34 - elapsed);
        await new Promise((r) => setTimeout(r, waitMs));
      }
    };
    pump();
    return () => {
      cancelled = true;
    };
  }, [selectedSession, frameIndex, fetchScene]);

  async function runAction(action: string, extra?: Record<string, unknown>) {
    setBusy(true);
    try {
      const res = await fetch('/api/depth-sender/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, ...extra }),
      });
      const data = await res.json();
      if (data.status) setStatus(data.status);
      if (action === 'simulate_scan' && data.session?.id) {
        setSelectedSession(data.session.id);
        setFrameIndex(0);
        setFrameTick((t) => t + 1);
      }
    } finally {
      setBusy(false);
    }
  }

  const activeSessionObj = status?.savedSessions.find((s) => s.id === selectedSession);
  const maxFrame = Math.max(0, (activeSessionObj?.total_frames ?? 1) - 1);
  const primaryMacIp = status?.macIPs?.[0] || '192.168.43.81';

  return (
    <div className="min-h-screen bg-[#07090f] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px] space-y-6">
        {/* Header Bar */}
        <section className="rounded-3xl border border-[#d4af37]/35 bg-gradient-to-r from-[#0d1018] via-[#131826] to-[#0d1018] p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#e7c667]">
                <BrandAiVortexIcon className="h-4 w-4" size={16} />
                <span>BM Clinic · Diagnostyka Skóry 3D · MySkinCode CDSS × DepthSender iOS</span>
              </div>
              <h1 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-white">
                Studio Skanowania 3D TrueDepth <span className="text-[#e7c667]">(iPhone → Mac)</span>
              </h1>
              <p className="max-w-3xl text-xs sm:text-sm text-slate-300 leading-relaxed">
                Bezpośredni most TCP (port <code className="text-[#e7c667]">9876</code>, pakiet <code className="text-[#e7c667]">0xDEADFACE</code>) łączący aplikację iOS <strong>DepthSender</strong> z zapisem na dysku Maca oraz interaktywną chmurą punktów 3D w milimetrach do prób klinicznych i oceny asymetrii / wolumetrii twarzy.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/diagnostyka-skory-warszawa"
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10 transition"
              >
                ← Diagnostyka Skóry 3D
              </Link>
              <Link
                href="/admin/holo/3"
                className="rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-2.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20 transition"
              >
                MySkinCode CDSS ↗
              </Link>
            </div>
          </div>
        </section>

        {/* Studio Mode Switcher: TrueDepth LiDAR vs Orbital Fluid Retention Scanner */}
        <section className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-white/12 bg-[#0f131d] p-2.5">
          <button
            type="button"
            onClick={() => setStudioMode('truedepth')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
              studioMode === 'truedepth'
                ? 'bg-[#d4af37] text-slate-950 shadow-lg'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            <Cpu className="h-4 w-4" />
            Skaner TrueDepth / LiDAR (iPhone → Mac · ±1–2 mm)
          </button>
          <button
            type="button"
            onClick={() => setStudioMode('retencja')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
              studioMode === 'retencja'
                ? 'bg-cyan-400 text-slate-950 shadow-lg'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            <Droplets className="h-4 w-4" />
            Skaner Orbitalny Retencji Płynów (Łydki / Uda / Talia · MySkinCode)
          </button>
        </section>

        {studioMode === 'retencja' ? (
          <FluidRetentionOrbitalScanner />
        ) : (
          <>
        {/* Live Receiver Status & Controls */}
        <section className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-8 rounded-2xl border border-white/12 bg-[#0f131d] p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${
                  status?.listening
                    ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                    : 'border-slate-700 bg-slate-800/60 text-slate-400'
                }`}
              >
                {status?.listening ? <Wifi className="h-6 w-6" /> : <WifiOff className="h-6 w-6" />}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">
                    Odbiornik TCP na Macu:{' '}
                    <span className={status?.listening ? 'text-emerald-300' : 'text-amber-300'}>
                      {status?.listening ? 'AKTYWNY (NASŁUCHUJE)' : 'ZATRZYMANY'}
                    </span>
                  </span>
                  {status?.connectedRemote && (
                    <span className="rounded-full bg-emerald-500/20 border border-emerald-400/50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200">
                      Połączono: {status.connectedRemote} · {status.liveFps} FPS
                    </span>
                  )}
                </div>
                <div className="mt-1 text-xs text-slate-300">
                  Wpisz w aplikacji <strong>DepthSender</strong> na iPhonie IP:{' '}
                  <code className="rounded bg-black/60 px-2 py-0.5 font-bold text-[#e7c667]">
                    {primaryMacIp}
                  </code>{' '}
                  · Port: <code className="rounded bg-black/60 px-1.5 py-0.5 text-[#e7c667]">{status?.port ?? 9876}</code>
                </div>
                {status?.lastError && (
                  <div className="mt-1 text-xs text-amber-300">{status.lastError}</div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {status?.listening ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => runAction('stop')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-2.5 text-xs font-bold text-rose-200 hover:bg-rose-500/25 cursor-pointer"
                >
                  <Square className="h-3.5 w-3.5" />
                  Zatrzymaj port 9876
                </button>
              ) : (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => runAction('start', { port: 9876 })}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5" />
                  Uruchom odbiór TCP
                </button>
              )}
              <button
                type="button"
                disabled={busy}
                onClick={() => runAction('simulate_scan')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#f3d47c] to-[#c79932] px-4 py-2.5 text-xs font-bold text-[#141008] shadow-lg hover:brightness-105 cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Wygeneruj próbny skan 3D (Test na Macu)
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-white/12 bg-[#0f131d] p-5 flex items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Pomiar milimetrowy (TrueDepth)
              </div>
              <div className="flex items-baseline gap-4 font-mono">
                <div>
                  <span className="text-[10px] text-slate-400 block">Dystans min</span>
                  <span className="text-lg font-bold text-[#e7c667]">
                    {cloud ? `${cloud.stats.minMm} mm` : '—'}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Relief 3D</span>
                  <span className="text-lg font-bold text-emerald-300">
                    {cloud ? `${cloud.stats.reliefMm} mm` : '—'}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Chmura pkt.</span>
                  <span className="text-lg font-bold text-sky-300">
                    {cloud ? cloud.stats.pointCount : '—'}
                  </span>
                </div>
              </div>
            </div>
            <Activity className="h-8 w-8 text-[#e7c667]/60 shrink-0" />
          </div>
        </section>

        {/* Main 3D Viewport + 2D RGB/Depth Maps + Sessions Sidebar */}
        <section className="grid gap-6 lg:grid-cols-12">
          {/* Interactive 3D Point Cloud Canvas */}
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-3xl border border-[#d4af37]/30 bg-[#0b0e16] p-4 shadow-2xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e7c667]">
                  <Cpu className="h-4 w-4" />
                  <span>
                    {cloud?.stats.isAccumulatedMesh
                      ? `Akumulowany Model 3D ARKit (${(cloud.stats.triangleCount ?? 0).toLocaleString('pl-PL')} △ · WebGL2)`
                      : 'Siatka Triangularna 3D na żywo (WebGL2 · przeciągnij, aby obrócić)'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setRenderMode('wireframe')}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                      renderMode === 'wireframe'
                        ? 'bg-cyan-400 text-slate-950'
                        : 'bg-white/10 text-slate-300 hover:bg-white/15'
                    }`}
                  >
                    Siatka △
                  </button>
                  <button
                    type="button"
                    onClick={() => setRenderMode('surface')}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                      renderMode === 'surface'
                        ? 'bg-cyan-400 text-slate-950'
                        : 'bg-white/10 text-slate-300 hover:bg-white/15'
                    }`}
                  >
                    Powierzchnia 3D
                  </button>
                  <button
                    type="button"
                    onClick={() => setRenderMode('points')}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                      renderMode === 'points'
                        ? 'bg-cyan-400 text-slate-950'
                        : 'bg-white/10 text-slate-300 hover:bg-white/15'
                    }`}
                  >
                    Chmura pkt.
                  </button>
                  <button
                    type="button"
                    onClick={() => setColorMode('depth')}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                      colorMode === 'depth'
                        ? 'bg-[#e7c667] text-black'
                        : 'bg-white/10 text-slate-300 hover:bg-white/15'
                    }`}
                  >
                    Głębia
                  </button>
                  <button
                    type="button"
                    onClick={() => setColorMode('rgb')}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                      colorMode === 'rgb'
                        ? 'bg-[#e7c667] text-black'
                        : 'bg-white/10 text-slate-300 hover:bg-white/15'
                    }`}
                  >
                    RGB
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowMidline((v) => !v)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                      showMidline ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/40' : 'bg-white/10 text-slate-300'
                    }`}
                  >
                    Oś
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setYaw(0.28);
                      setPitch(-0.12);
                      setZoom(1.75);
                    }}
                    className="rounded-lg bg-white/10 p-1.5 text-slate-200 hover:bg-white/20 cursor-pointer"
                    title="Resetuj kamerę 3D"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <WebGL3DMeshCanvas
                data={cloud?.webgl ?? null}
                renderMode={renderMode}
                colorMode={colorMode}
                yaw={yaw}
                pitch={pitch}
                zoom={zoom}
                showMidline={showMidline}
                onDragDelta={(dx, dy) => {
                  setYaw((y) => y + dx * 0.009);
                  setPitch((p) => Math.max(-1.35, Math.min(1.35, p + dy * 0.009)));
                }}
                onZoomDelta={(deltaY) => {
                  setZoom((z) => Math.max(0.55, Math.min(4.8, z - deltaY * 0.002)));
                }}
              />

              {maxFrame > 0 && (
                <div className="flex items-center gap-3 px-2 pt-1 text-xs text-slate-300">
                  <span className="font-mono">Klatka #{frameIndex} / {maxFrame}</span>
                  <input
                    type="range"
                    min={0}
                    max={maxFrame}
                    value={frameIndex}
                    onChange={(e) => setFrameIndex(Number(e.target.value))}
                    className="flex-1 accent-[#e7c667]"
                  />
                </div>
              )}
            </div>

            {/* 2D Synchronized RGB + Depth Maps */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/12 bg-[#0f131d] p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                  <Camera className="h-4 w-4 text-[#e7c667]" />
                  <span>Kanał RGB (32BGRA · zsynchronizowany)</span>
                </div>
                {cloud ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={`/api/depth-sender/frame?session=${encodeURIComponent(selectedSession)}&frame=${frameIndex}&kind=rgb&t=${frameTick}`}
                    alt="RGB TrueDepth Frame"
                    className="h-56 w-full rounded-xl bg-black object-contain border border-white/10"
                  />
                ) : (
                  <div className="h-56 rounded-xl bg-black/50 flex items-center justify-center text-xs text-slate-500">
                    Brak aktywnej klatki RGB
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-white/12 bg-[#0f131d] p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                  <Layers className="h-4 w-4 text-cyan-300" />
                  <span>Mapa głębokości Float32 (metry → Turbo)</span>
                </div>
                {cloud ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={`/api/depth-sender/frame?session=${encodeURIComponent(selectedSession)}&frame=${frameIndex}&kind=depth&t=${frameTick}`}
                    alt="Depth Float32 Map"
                    className="h-56 w-full rounded-xl bg-black object-contain border border-white/10"
                  />
                ) : (
                  <div className="h-56 rounded-xl bg-black/50 flex items-center justify-center text-xs text-slate-500">
                    Brak aktywnej mapy głębokości
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Sidebar: Saved Mac Sessions + Quick iPhone Guide */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-3xl border border-white/12 bg-[#0f131d] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <FolderOpen className="h-4 w-4 text-[#e7c667]" />
                  <span>Sesje zapisane na Macu</span>
                </div>
                <button
                  type="button"
                  onClick={fetchStatus}
                  className="rounded-lg bg-white/10 p-1.5 text-slate-300 hover:bg-white/20 cursor-pointer"
                  title="Odśwież listę sesji"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                {status?.hasLiveFrame && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSession('live');
                      setFrameIndex(0);
                    }}
                    className={`w-full rounded-xl border p-3 text-left transition cursor-pointer ${
                      selectedSession === 'live'
                        ? 'border-emerald-400 bg-emerald-500/15'
                        : 'border-white/10 bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className="text-xs font-bold text-emerald-300">● STRUMIEŃ NA ŻYWO (iPhone TCP)</div>
                    <div className="text-[11px] text-slate-300">
                      Klatka #{status.latestFrameMeta?.frameIndex} · {status.latestFrameMeta?.depthW}×{status.latestFrameMeta?.depthH}
                    </div>
                  </button>
                )}

                {status?.savedSessions.length ? (
                  status.savedSessions.map((sess) => {
                    const active = selectedSession === sess.id;
                    return (
                      <div
                        key={sess.id}
                        className={`rounded-xl border p-3 transition flex items-start justify-between gap-2 ${
                          active
                            ? 'border-[#e7c667] bg-[#e7c667]/12'
                            : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSession(sess.id);
                            setFrameIndex(0);
                          }}
                          className="flex-1 text-left cursor-pointer"
                        >
                          <div className="text-xs font-bold text-white font-mono truncate">
                            {sess.id}
                          </div>
                          <div className="mt-0.5 text-[11px] text-slate-400">
                            {sess.source === 'simulated_test' ? 'Próba 3D (Mac)' : 'Skan TrueDepth (iPhone)'} ·{' '}
                            {sess.total_frames} kl. · {sess.depth_width}×{sess.depth_height}
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => runAction('delete_session', { sessionId: sess.id })}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/20 hover:text-rose-300 cursor-pointer"
                          title="Usuń sesję"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    );
                  })
                ) : (
                  <p className="rounded-xl border border-dashed border-white/15 p-4 text-xs text-slate-400 text-center">
                    Brak zapisanych sesji w <code>data/depth-scans/</code>. Kliknij przycisk{' '}
                    <strong>„Wygeneruj próbny skan 3D”</strong> albo naciśnij <strong>STREAM</strong> w aplikacji DepthSender na iPhonie.
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-3xl border border-[#d4af37]/25 bg-[#0f131d] p-5 space-y-2.5 text-xs text-slate-300 leading-relaxed">
              <div className="font-bold text-[#e7c667] uppercase tracking-wider text-[11px]">
                Jak uruchomić próbę z iPhone’em (TrueDepth)
              </div>
              <p>
                1. W Xcode otwórz projekt <strong>DepthSender</strong> z katalogu <code>ios/DepthSender/DepthSender</code> i wgraj go kablem USB na iPhone’a (<code>Cmd + R</code>).
              </p>
              <p>
                2. Upewnij się, że iPhone i Mac są w tej samej sieci Wi-Fi — w polu IP wpisz{' '}
                <strong className="text-white">{primaryMacIp}</strong>.
              </p>
              <p>
                3. Stuknij <strong>STREAM</strong> (na żywo do tego ekranu + zapis w <code>data/depth-scans/</code>) lub <strong>NAGRYWAJ</strong> (zapis surowych klatek w <code>Pliki.app</code> na telefonie).
              </p>
            </div>
          </div>
        </section>
          </>
        )}
      </div>
    </div>
  );
}
