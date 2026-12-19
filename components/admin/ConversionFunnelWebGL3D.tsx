'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Box, Compass, Pause, Play, RotateCcw, Sparkles, TrendingUp } from 'lucide-react';
import {
  buildRibbonGeometry,
  createRibbonShaderMaterial,
  createStudioDeckAndParticles,
} from '@/lib/three/neonSpectrumShaders';

export interface FunnelSpecialtyStat {
  specialty: string;
  views: number;
  triggerClicks: number;
  cartAdds: number;
  bookings: number;
  phoneClicks?: number;
  gclidEvents?: number;
  conversionRatePct: number;
}

interface Props {
  stats: FunnelSpecialtyStat[];
}

type PresetId = 'cascade' | 'gates' | 'compare' | 'top';

const PRESETS: Array<{
  id: PresetId;
  label: string;
  yaw: number;
  pitch: number;
  distance: number;
  target: [number, number, number];
}> = [
  { id: 'cascade', label: 'Kaskada 3D', yaw: -0.46, pitch: 0.44, distance: 17.6, target: [0, 1.3, 0] },
  { id: 'gates', label: 'Bramy Lejka', yaw: 0.62, pitch: 0.34, distance: 15.2, target: [0.6, 1.3, 0] },
  { id: 'compare', label: '4 Specjalizacje', yaw: 0.0, pitch: 0.56, distance: 17.8, target: [0, 1.1, 0] },
  { id: 'top', label: 'Mapa z góry', yaw: 0.02, pitch: 1.18, distance: 18.2, target: [0, 0.6, 0] },
];

const SPECIALTY_META = [
  { key: 'proktologia', label: 'Proktologia', hex: '#00e5ff', mid: '#0284c7', high: '#67e8f9', z: -2.85 },
  { key: 'flebologia', label: 'Flebologia', hex: '#3b82f6', mid: '#4f46e5', high: '#93c5fd', z: -0.95 },
  { key: 'chirurgia', label: 'Chirurgia', hex: '#a855f7', mid: '#7c3aed', high: '#e9d5ff', z: 0.95 },
  { key: 'estetyka', label: 'Medycyna Estetyczna', hex: '#ec4899', mid: '#ff1e56', high: '#fbcfe8', z: 2.85 },
];

const STAGE_LABELS = [
  '1. Wejście LP / Ads',
  '2. Interakcja CTA',
  '3. Koszyk / Telefon',
  '4. Kliknięcie GCLID',
  '5. Rezerwacja Wizyty',
];

const STAGE_XS = [-5.6, -2.8, 0, 2.8, 5.6];

interface HoverCard {
  title: string;
  subtitle: string;
  metric: string;
  accent: string;
}

export default function ConversionFunnelWebGL3D({ stats }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [preset, setPreset] = useState<PresetId>('cascade');
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [hovered, setHovered] = useState<HoverCard | null>(null);
  const [fps, setFps] = useState(60);

  const ctrlRef = useRef({
    autoOrbit: true,
    targetYaw: PRESETS[0].yaw,
    targetPitch: PRESETS[0].pitch,
    targetDistance: PRESETS[0].distance,
    targetLookAt: new THREE.Vector3(...PRESETS[0].target),
  });

  useEffect(() => {
    ctrlRef.current.autoOrbit = autoOrbit;
  }, [autoOrbit]);

  const applyPreset = (id: PresetId) => {
    setPreset(id);
    const p = PRESETS.find((x) => x.id === id) || PRESETS[0];
    ctrlRef.current.targetYaw = p.yaw;
    ctrlRef.current.targetPitch = p.pitch;
    ctrlRef.current.targetDistance = p.distance;
    ctrlRef.current.targetLookAt.set(...p.target);
  };

  const rows = useMemo(() => {
    const byKey = new Map(stats.map((s) => [s.specialty.toLowerCase(), s]));
    const parsed = SPECIALTY_META.map((m) => {
      const s = byKey.get(m.key);
      const views = s?.views ?? 0;
      const cta = s?.triggerClicks ?? 0;
      const mid = (s?.cartAdds ?? 0) + (s?.phoneClicks ?? 0);
      const gclid = s?.gclidEvents ?? 0;
      const bookings = s?.bookings ?? 0;
      const conv = s?.conversionRatePct ?? 0;
      return { ...m, values: [views, cta, mid, gclid, bookings], conv };
    });

    const maxAny = Math.max(1, ...parsed.flatMap((r) => r.values));
    const hasReal = parsed.some((r) => r.values.some((v) => v > 0));

    return {
      hasReal,
      totalViews: parsed.reduce((acc, r) => acc + r.values[0], 0),
      totalBookings: parsed.reduce((acc, r) => acc + r.values[4], 0),
      totalGclid: parsed.reduce((acc, r) => acc + r.values[3], 0),
      items: parsed.map((r, rIdx) => ({
        ...r,
        norm: r.values.map((v, sIdx) =>
          hasReal
            ? Math.max(0.08, v / maxAny)
            : Math.max(0.12, (0.85 - sIdx * 0.16) * (0.82 + (rIdx % 2) * 0.16))
        ),
      })),
    };
  }, [stats]);

  const rowsRef = useRef(rows);
  rowsRef.current = rows;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setWebglError('Przeglądarka nie udostępnia kontekstu WebGL2.');
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth || 800, container.clientHeight || 440);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030612, 0.025);

    const camera = new THREE.PerspectiveCamera(
      42,
      (container.clientWidth || 800) / (container.clientHeight || 440),
      0.1,
      120
    );

    const deck = createStudioDeckAndParticles(scene, dpr, {
      deckWidth: 14.4,
      deckDepth: 8.6,
      particleCount: 160,
      frameColor: 0x00e5ff,
    });

    // 4 Parallel GLSL Conversion Cascade Ribbons
    const ribbonMats: THREE.ShaderMaterial[] = [];
    const ribbonGeoms: THREE.BufferGeometry[] = [];
    rows.items.forEach((row) => {
      const mat = createRibbonShaderMaterial({
        colorLow: row.hex,
        colorMid: row.mid,
        colorHigh: row.high,
        accent: '#ffffff',
        opacity: 0.68,
        waveAmp: 0.08,
      });
      const geom = buildRibbonGeometry(row.norm, 11.2, row.z, 3.1, 64);
      const mesh = new THREE.Mesh(geom, mat);
      scene.add(mesh);
      ribbonMats.push(mat);
      ribbonGeoms.push(geom);
    });

    // 5 Transverse Luminous Gate Arches across all 4 lanes
    const gateGeoms: THREE.BufferGeometry[] = [];
    const gateMats: THREE.Material[] = [];
    STAGE_XS.forEach((gx, idx) => {
      const archGeom = new THREE.BoxGeometry(0.06, 0.06, 7.6);
      const archMat = new THREE.MeshBasicMaterial({
        color: idx === 4 ? 0x10b981 : 0x38bdf8,
        transparent: true,
        opacity: 0.55,
      });
      const rail = new THREE.Mesh(archGeom, archMat);
      rail.position.set(gx, 0.05, 0);
      scene.add(rail);
      gateGeoms.push(archGeom);
      gateMats.push(archMat);
    });

    // 20 Instanced 3D Conversion Gate Towers (4 specialties x 5 funnel stages = 1 draw call!)
    const towerGeom = new THREE.CylinderGeometry(0.28, 0.36, 1, 24);
    towerGeom.translate(0, 0.5, 0);
    const towerMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.16,
      metalness: 0.26,
      emissive: 0x091632,
      emissiveIntensity: 0.65,
      clearcoat: 1.0,
    });
    const towersMesh = new THREE.InstancedMesh(towerGeom, towerMat, 20);
    const tmpColor = new THREE.Color();
    const dummy = new THREE.Object3D();

    // Crimson Drop-Off Warning Rings at stages where real conversion drops >75%
    const dropRingGeom = new THREE.TorusGeometry(0.42, 0.04, 12, 32);
    dropRingGeom.rotateX(Math.PI / 2);
    const dropRingMat = new THREE.MeshBasicMaterial({ color: 0xff1e56, transparent: true, opacity: 0.85 });
    const dropRings: THREE.Mesh[] = [];

    let inst = 0;
    rows.items.forEach((row) => {
      for (let s = 0; s < 5; s++) {
        const h = 0.26 + row.norm[s] * 3.15;
        dummy.position.set(STAGE_XS[s], 0.02, row.z);
        dummy.scale.set(1, h, 1);
        dummy.updateMatrix();
        towersMesh.setMatrixAt(inst, dummy.matrix);
        towersMesh.setColorAt(inst, tmpColor.set(row.hex));
        inst++;

        // Drop-off indicator
        if (s > 0 && rows.hasReal && row.values[s - 1] > 0 && row.values[s] / row.values[s - 1] < 0.25) {
          const ring = new THREE.Mesh(dropRingGeom, dropRingMat);
          ring.position.set(STAGE_XS[s], h + 0.16, row.z);
          scene.add(ring);
          dropRings.push(ring);
        }
      }
    });
    towersMesh.instanceMatrix.needsUpdate = true;
    if (towersMesh.instanceColor) towersMesh.instanceColor.needsUpdate = true;
    scene.add(towersMesh);

    const hoverGeom = new THREE.RingGeometry(0.44, 0.56, 32);
    hoverGeom.rotateX(-Math.PI / 2);
    const hoverMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.92, side: THREE.DoubleSide });
    const hoverRing = new THREE.Mesh(hoverGeom, hoverMat);
    hoverRing.visible = false;
    scene.add(hoverRing);

    let curYaw = ctrlRef.current.targetYaw;
    let curPitch = ctrlRef.current.targetPitch;
    let curDist = ctrlRef.current.targetDistance;
    const curLook = ctrlRef.current.targetLookAt.clone();
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(-9, -9);
    let pointerIn = false;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
      renderer.domElement.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerIn = true;
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      ctrlRef.current.targetYaw -= dx * 0.0065;
      ctrlRef.current.targetPitch = Math.max(0.16, Math.min(1.26, ctrlRef.current.targetPitch + dy * 0.0055));
    };
    const onUp = (e: PointerEvent) => {
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {}
    };
    const onLeave = () => {
      pointerIn = false;
      hoverRing.visible = false;
      setHovered(null);
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      ctrlRef.current.targetDistance = Math.max(9.5, Math.min(25, ctrlRef.current.targetDistance + e.deltaY * 0.012));
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointermove', onMove);
    renderer.domElement.addEventListener('pointerup', onUp);
    renderer.domElement.addEventListener('pointerleave', onLeave);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let visible = true;
    let rafId = 0;
    let lastTime = performance.now();
    let fCount = 0;
    let fAcc = 0;
    let lastRay = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    const startLoop = () => {
      if (!rafId && visible && !document.hidden) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible && !document.hidden) startLoop();
      else stopLoop();
    }, { threshold: 0.05 });
    io.observe(container);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else if (visible) startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    function tick(now: number) {
      if (!visible || document.hidden) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const elapsed = now * 0.001;

      fCount++;
      fAcc += dt;
      if (fAcc >= 0.7) {
        setFps(Math.min(120, Math.round(fCount / fAcc)));
        fCount = 0;
        fAcc = 0;
      }

      const cs = ctrlRef.current;
      if (cs.autoOrbit && !isDragging && !reduced) cs.targetYaw += dt * 0.13;
      curYaw = THREE.MathUtils.damp(curYaw, cs.targetYaw, 5.5, dt);
      curPitch = THREE.MathUtils.damp(curPitch, cs.targetPitch, 5.5, dt);
      curDist = THREE.MathUtils.damp(curDist, cs.targetDistance, 5.5, dt);
      curLook.lerp(cs.targetLookAt, 1 - Math.exp(-5.5 * dt));

      camera.position.set(
        curLook.x + Math.sin(curYaw) * Math.cos(curPitch) * curDist,
        curLook.y + Math.sin(curPitch) * curDist,
        curLook.z + Math.cos(curYaw) * Math.cos(curPitch) * curDist
      );
      camera.lookAt(curLook);

      if (!reduced) {
        ribbonMats.forEach((m) => {
          m.uniforms.uTime.value = elapsed;
        });
        deck.particleMat.uniforms.uTime.value = elapsed;
        dropRings.forEach((r, idx) => {
          const s = 1 + Math.sin(elapsed * 3.2 + idx) * 0.12;
          r.scale.set(s, s, 1);
        });
      }

      if (pointerIn && !isDragging && now - lastRay > 55) {
        lastRay = now;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObject(towersMesh, false);
        const hit = hits[0];
        if (hit && typeof hit.instanceId === 'number') {
          const specIdx = Math.floor(hit.instanceId / 5);
          const stageIdx = hit.instanceId % 5;
          const item = rowsRef.current.items[specIdx];
          if (item) {
            hoverRing.visible = true;
            hoverRing.position.set(STAGE_XS[stageIdx], 0.07, item.z);
            const val = item.values[stageIdx];
            const prevVal = stageIdx > 0 ? item.values[stageIdx - 1] : val;
            const passPct = prevVal > 0 ? Math.round((val / prevVal) * 100) : 0;
            setHovered({
              title: `${item.label} · ${STAGE_LABELS[stageIdx]}`,
              subtitle:
                stageIdx === 0
                  ? `Łączna konwersja końcowa: ${item.conv}%`
                  : `Przejście z poprzedniego etapu: ${passPct}%`,
              metric: `${val.toLocaleString('pl-PL')} zdarzeń`,
              accent: item.hex,
            });
          }
        } else {
          hoverRing.visible = false;
          setHovered(null);
        }
      }

      renderer.render(scene, camera);
    }

    startLoop();

    return () => {
      stopLoop();
      document.removeEventListener('visibilitychange', onVisibility);
      io.disconnect();
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('pointermove', onMove);
      renderer.domElement.removeEventListener('pointerup', onUp);
      renderer.domElement.removeEventListener('pointerleave', onLeave);
      renderer.domElement.removeEventListener('wheel', onWheel);
      ribbonGeoms.forEach((g) => g.dispose());
      ribbonMats.forEach((m) => m.dispose());
      gateGeoms.forEach((g) => g.dispose());
      gateMats.forEach((m) => m.dispose());
      towerGeom.dispose();
      towerMat.dispose();
      dropRingGeom.dispose();
      dropRingMat.dispose();
      hoverGeom.dispose();
      hoverMat.dispose();
      deck.dispose();
      renderer.dispose();
    };
  }, [rows]);

  return (
    <section className="gsc-neon-card rounded-3xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/45 bg-cyan-500/15 px-2.5 py-0.5 text-[11px] font-bold text-[#67e8f9]">
              <Box className="h-3.5 w-3.5 text-[#00e5ff]" />
              WebGL2 · Etap 1 · Lejek Konwersji 3D
            </span>
            <h2 className="text-base font-semibold text-white">
              Kaskada Konwersji Pacjentów 3D (4 Specjalizacje × 5 Bram Lejka)
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-300">
            Równoległe wstęgi GLSL pokazują przepływ od wejścia z Google Ads / LP przez telefon, koszyk i GCLID aż do rezerwacji wizyty. Przeciągnij myszką, aby obracać.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              data-bm-no-3d="1"
              onClick={() => applyPreset(p.id)}
              className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-semibold cursor-pointer ${
                preset === p.id ? 'gsc-neon-cta text-white' : 'gsc-neon-btn text-slate-200'
              }`}
            >
              <Compass className="h-3 w-3 pointer-events-none" />
              {p.label}
            </button>
          ))}
          <button
            type="button"
            data-bm-no-3d="1"
            onClick={() => setAutoOrbit((v) => !v)}
            className="gsc-neon-btn inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer"
          >
            {autoOrbit ? <Pause className="h-3 w-3 text-[#00e5ff]" /> : <Play className="h-3 w-3 text-[#00e5ff]" />}
            {autoOrbit ? 'Pauza' : 'Obrót'}
          </button>
          <button
            type="button"
            data-bm-no-3d="1"
            onClick={() => applyPreset('cascade')}
            className="gsc-neon-btn inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer"
          >
            <RotateCcw className="h-3 w-3 text-[#ec4899]" />
          </button>
        </div>
      </div>

      <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#030612]">
        {webglError ? (
          <div className="flex h-full items-center justify-center p-6 text-xs text-slate-300">{webglError}</div>
        ) : (
          <div ref={containerRef} className="h-full w-full" />
        )}

        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-2">
          <div className="rounded-xl border border-cyan-400/30 bg-[#040818]/85 px-3 py-1.5 backdrop-blur-md text-[11px] font-mono text-slate-200">
            Wejścia: <strong className="text-[#00e5ff]">{rows.totalViews}</strong> · GCLID:{' '}
            <strong className="text-[#a855f7]">{rows.totalGclid}</strong> · Rezerwacje:{' '}
            <strong className="text-emerald-300">{rows.totalBookings}</strong>
          </div>
          <div className="rounded-xl border border-emerald-400/30 bg-[#040818]/85 px-2.5 py-1.5 backdrop-blur-md text-[10px] font-mono text-emerald-300">
            WebGL2 · {fps} FPS
          </div>
        </div>

        <div className="pointer-events-none absolute right-3 top-3 max-w-xs">
          {hovered ? (
            <div
              className="rounded-xl border bg-[#040818]/92 px-3.5 py-2 backdrop-blur-md text-xs shadow-2xl"
              style={{ borderColor: `${hovered.accent}88` }}
            >
              <div className="font-semibold text-white">{hovered.title}</div>
              <div className="mt-0.5 text-[11px] text-slate-300">{hovered.subtitle}</div>
              <div className="mt-1 font-mono text-[11px] font-bold" style={{ color: hovered.accent }}>
                {hovered.metric}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-cyan-400/20 bg-[#040818]/75 px-3 py-1.5 backdrop-blur-md text-[11px] text-slate-400">
              <Sparkles className="mr-1 inline h-3 w-3 text-[#00e5ff]" />
              Najedź na kolumnę etapu lejka 3D
            </div>
          )}
        </div>

        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-2 rounded-full border border-cyan-400/20 bg-[#040818]/85 px-3 py-1">
            {SPECIALTY_META.map((m) => (
              <span key={m.key} className="inline-flex items-center gap-1.5 text-slate-200">
                <span className="h-2 w-2 rounded-full" style={{ background: m.hex, boxShadow: `0 0 8px ${m.hex}` }} />
                {m.label}
              </span>
            ))}
          </div>
          <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-cyan-400/20 bg-[#040818]/85 px-3 py-1 font-mono text-[10px] text-slate-300">
            <TrendingUp className="h-3 w-3 text-[#00e5ff]" />
            <span>{rows.hasReal ? 'Dane realne z /api/campaign/track' : 'Tryb kalibracji — kliknij „Test konwersji GCLID” poniżej'}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
