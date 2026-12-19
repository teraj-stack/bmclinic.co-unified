'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Box, Compass, Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import { createStudioDeckAndParticles } from '@/lib/three/neonSpectrumShaders';

export interface GalaxyKeywordItem {
  rawPhrase: string;
  normalizedPhrase: string;
  score: number;
  toneType: string;
  cluster: string;
  empatheticReframe: string;
  targetRoute: string;
  coveredByArticleSlug?: string | null;
  isCovered: boolean;
}

export interface GalaxyClusterStat {
  cluster: string;
  total: number;
  covered: number;
  coveragePct: number;
}

interface Props {
  keywords: GalaxyKeywordItem[];
  clusterStats: GalaxyClusterStat[];
  onSelectGapPhrase?: (phrase: string) => void;
}

type PresetId = 'galaxy' | 'gaps' | 'aesthetics' | 'top';

const PRESETS: Array<{
  id: PresetId;
  label: string;
  yaw: number;
  pitch: number;
  distance: number;
  target: [number, number, number];
}> = [
  { id: 'galaxy', label: 'Galaktyka 53 Fraz', yaw: -0.35, pitch: 0.48, distance: 17.5, target: [0, 1.1, 0] },
  { id: 'gaps', label: 'Luki (Czerwone)', yaw: 0.45, pitch: 0.34, distance: 14.5, target: [0, 1.8, 0] },
  { id: 'aesthetics', label: 'Estetyka (Zewn.)', yaw: -0.9, pitch: 0.38, distance: 15.6, target: [1.2, 1.4, 1.2] },
  { id: 'top', label: 'Orbity z góry', yaw: 0.0, pitch: 1.28, distance: 18.8, target: [0, 0.4, 0] },
];

const CLUSTER_ORBITS: Record<string, { radius: number; label: string; color: string; yBase: number }> = {
  'proktologia-jelita': { radius: 2.1, label: 'Proktologia', color: '#00e5ff', yBase: 0.85 },
  'flebologia-nogi': { radius: 3.3, label: 'Flebologia', color: '#3b82f6', yBase: 1.05 },
  'blizny-chirurgia': { radius: 4.5, label: 'Chirurgia & Blizny', color: '#a855f7', yBase: 1.25 },
  'sylwetka-cialo': { radius: 5.7, label: 'Estetyka · Sylwetka', color: '#ec4899', yBase: 1.5 },
  'twarz-skora-msc': { radius: 7.0, label: 'Estetyka · Twarz & Skóra', color: '#ff1e56', yBase: 1.75 },
};

export default function SeoGalaxyWebGL3D({ keywords, clusterStats, onSelectGapPhrase }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [preset, setPreset] = useState<PresetId>('galaxy');
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [onlyGaps, setOnlyGaps] = useState(false);
  const [hovered, setHovered] = useState<GalaxyKeywordItem | null>(null);
  const [fps, setFps] = useState(60);

  const ctrlRef = useRef({
    autoOrbit: true,
    onlyGaps: false,
    targetYaw: PRESETS[0].yaw,
    targetPitch: PRESETS[0].pitch,
    targetDistance: PRESETS[0].distance,
    targetLookAt: new THREE.Vector3(...PRESETS[0].target),
  });

  useEffect(() => {
    ctrlRef.current.autoOrbit = autoOrbit;
  }, [autoOrbit]);

  useEffect(() => {
    ctrlRef.current.onlyGaps = onlyGaps;
  }, [onlyGaps]);

  const applyPreset = (id: PresetId) => {
    setPreset(id);
    if (id === 'gaps') setOnlyGaps(true);
    else if (id === 'galaxy') setOnlyGaps(false);
    const p = PRESETS.find((x) => x.id === id) || PRESETS[0];
    ctrlRef.current.targetYaw = p.yaw;
    ctrlRef.current.targetPitch = p.pitch;
    ctrlRef.current.targetDistance = p.distance;
    ctrlRef.current.targetLookAt.set(...p.target);
  };

  const nodes = useMemo(() => {
    const grouped = new Map<string, GalaxyKeywordItem[]>();
    keywords.forEach((k) => {
      const list = grouped.get(k.cluster) || [];
      list.push(k);
      grouped.set(k.cluster, list);
    });

    const out: Array<{
      item: GalaxyKeywordItem;
      radius: number;
      angle: number;
      speed: number;
      y: number;
      size: number;
      color: string;
    }> = [];

    grouped.forEach((list, cluster) => {
      const orbit = CLUSTER_ORBITS[cluster] || { radius: 4.5, label: cluster, color: '#00e5ff', yBase: 1.2 };
      list.forEach((item, idx) => {
        const angle = (idx / Math.max(1, list.length)) * Math.PI * 2;
        out.push({
          item,
          radius: orbit.radius,
          angle,
          speed: (item.isCovered ? 0.16 : 0.24) / Math.max(1.5, orbit.radius * 0.45),
          y: orbit.yBase + (item.isCovered ? 0 : 0.72),
          size: item.isCovered ? 0.21 + (item.score / 100) * 0.11 : 0.30 + (item.score / 100) * 0.12,
          color: item.isCovered ? '#00e5ff' : '#ff1e56',
        });
      });
    });

    return out;
  }, [keywords]);

  const nodesRef = useRef(nodes);
  nodesRef.current = nodes;
  const selectCbRef = useRef(onSelectGapPhrase);
  selectCbRef.current = onSelectGapPhrase;

  const coveredCount = keywords.filter((k) => k.isCovered).length;
  const gapsCount = keywords.length - coveredCount;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || nodes.length === 0) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setWebglError('Przeglądarka nie udostępnia kontekstu WebGL2.');
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth || 800, container.clientHeight || 430);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030612, 0.022);

    const camera = new THREE.PerspectiveCamera(
      44,
      (container.clientWidth || 800) / (container.clientHeight || 430),
      0.1,
      120
    );

    const deck = createStudioDeckAndParticles(scene, dpr, {
      deckWidth: 16.0,
      deckDepth: 16.0,
      particleCount: 200,
      frameColor: 0x7c3aed,
    });

    // Central BM Clinic Core Sun
    const coreGeom = new THREE.IcosahedronGeometry(0.75, 2);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x00e5ff,
      emissive: 0x2563eb,
      emissiveIntensity: 1.25,
      roughness: 0.14,
      metalness: 0.3,
      clearcoat: 1.0,
    });
    const coreSun = new THREE.Mesh(coreGeom, coreMat);
    coreSun.position.set(0, 1.35, 0);
    scene.add(coreSun);

    // 5 Cluster Orbital Rings
    const ringGeoms: THREE.BufferGeometry[] = [];
    const ringMats: THREE.Material[] = [];
    Object.values(CLUSTER_ORBITS).forEach((o) => {
      const rg = new THREE.TorusGeometry(o.radius, 0.025, 12, 96);
      rg.rotateX(Math.PI / 2);
      const rm = new THREE.MeshBasicMaterial({
        color: new THREE.Color(o.color),
        transparent: true,
        opacity: 0.44,
      });
      const ring = new THREE.Mesh(rg, rm);
      ring.position.y = o.yBase;
      scene.add(ring);
      ringGeoms.push(rg);
      ringMats.push(rm);
    });

    // All 53 Keyword Spheres in 1 InstancedMesh (Single Draw Call!)
    const sphereGeom = new THREE.SphereGeometry(1, 20, 20);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.14,
      metalness: 0.22,
      emissive: 0x08152e,
      emissiveIntensity: 0.85,
      clearcoat: 1.0,
    });
    const spheresMesh = new THREE.InstancedMesh(sphereGeom, sphereMat, nodes.length);
    const tmpCol = new THREE.Color();
    nodes.forEach((n, i) => {
      spheresMesh.setColorAt(i, tmpCol.set(n.color));
    });
    if (spheresMesh.instanceColor) spheresMesh.instanceColor.needsUpdate = true;
    scene.add(spheresMesh);

    const hoverGeom = new THREE.TorusGeometry(0.55, 0.045, 12, 36);
    const hoverMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 });
    const hoverHalo = new THREE.Mesh(hoverGeom, hoverMat);
    hoverHalo.visible = false;
    scene.add(hoverHalo);

    let curYaw = ctrlRef.current.targetYaw;
    let curPitch = ctrlRef.current.targetPitch;
    let curDist = ctrlRef.current.targetDistance;
    const curLook = ctrlRef.current.targetLookAt.clone();
    let isDragging = false;
    let draggedDist = 0;
    let lastX = 0;
    let lastY = 0;
    let hoveredIdx = -1;

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(-9, -9);
    let pointerIn = false;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      draggedDist = 0;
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
      draggedDist += Math.hypot(dx, dy);
      lastX = e.clientX;
      lastY = e.clientY;
      ctrlRef.current.targetYaw -= dx * 0.0065;
      ctrlRef.current.targetPitch = Math.max(0.14, Math.min(1.34, ctrlRef.current.targetPitch + dy * 0.0055));
    };
    const onUp = (e: PointerEvent) => {
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {}
      if (draggedDist < 5 && hoveredIdx >= 0) {
        const node = nodesRef.current[hoveredIdx];
        if (node && selectCbRef.current) {
          selectCbRef.current(node.item.rawPhrase);
        }
      }
    };
    const onLeave = () => {
      pointerIn = false;
      hoveredIdx = -1;
      hoverHalo.visible = false;
      setHovered(null);
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      ctrlRef.current.targetDistance = Math.max(9.0, Math.min(26, ctrlRef.current.targetDistance + e.deltaY * 0.012));
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointermove', onMove);
    renderer.domElement.addEventListener('pointerup', onUp);
    renderer.domElement.addEventListener('pointerleave', onLeave);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 430;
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
    const dummy = new THREE.Object3D();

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
      if (cs.autoOrbit && !isDragging && !reduced) cs.targetYaw += dt * 0.12;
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
        coreSun.rotation.y = elapsed * 0.45;
        coreSun.rotation.x = Math.sin(elapsed * 0.35) * 0.25;
        deck.particleMat.uniforms.uTime.value = elapsed;
      }

      const curNodes = nodesRef.current;
      for (let i = 0; i < curNodes.length; i++) {
        const n = curNodes[i];
        const a = n.angle + (reduced ? 0 : elapsed * n.speed);
        const x = Math.cos(a) * n.radius;
        const z = Math.sin(a) * n.radius;
        const bob = reduced ? 0 : Math.sin(elapsed * (n.item.isCovered ? 1.4 : 2.8) + i) * (n.item.isCovered ? 0.08 : 0.16);
        const dimScale = cs.onlyGaps && n.item.isCovered ? 0.06 : n.size * (i === hoveredIdx ? 1.42 : 1);
        dummy.position.set(x, n.y + bob, z);
        dummy.scale.setScalar(dimScale);
        dummy.updateMatrix();
        spheresMesh.setMatrixAt(i, dummy.matrix);

        if (i === hoveredIdx) {
          hoverHalo.visible = true;
          hoverHalo.position.set(x, n.y + bob, z);
          hoverHalo.lookAt(camera.position);
        }
      }
      spheresMesh.instanceMatrix.needsUpdate = true;

      if (pointerIn && !isDragging && now - lastRay > 55) {
        lastRay = now;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObject(spheresMesh, false);
        const hit = hits[0];
        if (hit && typeof hit.instanceId === 'number') {
          hoveredIdx = hit.instanceId;
          const node = curNodes[hit.instanceId];
          if (node) setHovered(node.item);
        } else {
          hoveredIdx = -1;
          hoverHalo.visible = false;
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
      coreGeom.dispose();
      coreMat.dispose();
      ringGeoms.forEach((g) => g.dispose());
      ringMats.forEach((m) => m.dispose());
      sphereGeom.dispose();
      sphereMat.dispose();
      hoverGeom.dispose();
      hoverMat.dispose();
      deck.dispose();
      renderer.dispose();
    };
  }, [nodes]);

  return (
    <section className="gsc-neon-card rounded-3xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-400/45 bg-pink-500/15 px-2.5 py-0.5 text-[11px] font-bold text-pink-200">
              <Box className="h-3.5 w-3.5 text-[#ff1e56]" />
              WebGL2 · Etap 1 · Galaktyka 53 Fraz SEO/AEO
            </span>
            <h2 className="text-base font-semibold text-white">
              Mapa Orbitalna 3D: 5 Klastrów, {coveredCount} Fraz Pokrytych i {gapsCount} Luk
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-300">
            Cyjanowe kule = frazy pokryte w artykułach · Pulsujące karmazynowe kule nad orbitą = brakujące luki do napisania. Kliknij kulę, aby wybrać frazę do generatora AI.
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
          </button>
          <button
            type="button"
            data-bm-no-3d="1"
            onClick={() => applyPreset('galaxy')}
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
            Pokryte: <strong className="text-[#00e5ff]">{coveredCount}</strong> · Luki:{' '}
            <strong className="text-[#ff1e56]">{gapsCount}</strong> · Klastry:{' '}
            <strong className="text-white">{clusterStats.length}</strong>
          </div>
          <div className="rounded-xl border border-emerald-400/30 bg-[#040818]/85 px-2.5 py-1.5 backdrop-blur-md text-[10px] font-mono text-emerald-300">
            WebGL2 · {fps} FPS
          </div>
        </div>

        <div className="pointer-events-none absolute right-3 top-3 max-w-sm">
          {hovered ? (
            <div
              className="rounded-xl border bg-[#040818]/94 px-3.5 py-2.5 backdrop-blur-md text-xs shadow-2xl space-y-1"
              style={{ borderColor: hovered.isCovered ? 'rgba(0,229,255,0.6)' : 'rgba(255,30,86,0.7)' }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-white">„{hovered.rawPhrase}”</span>
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-bold shrink-0"
                  style={{
                    background: hovered.isCovered ? 'rgba(0,229,255,0.18)' : 'rgba(255,30,86,0.22)',
                    color: hovered.isCovered ? '#67e8f9' : '#fda4af',
                  }}
                >
                  {hovered.isCovered ? 'POKRYTA' : 'LUKA'} · {hovered.score}
                </span>
              </div>
              <div className="text-[11px] text-slate-300 leading-snug">{hovered.empatheticReframe}</div>
              <div className="font-mono text-[10px] text-slate-400">
                {hovered.isCovered && hovered.coveredByArticleSlug
                  ? `Artykuł: /blog/${hovered.coveredByArticleSlug}`
                  : `CTA: ${hovered.targetRoute} (kliknij kulę, aby zaznaczyć w generatorze)`}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-cyan-400/20 bg-[#040818]/75 px-3 py-1.5 backdrop-blur-md text-[11px] text-slate-400">
              <Sparkles className="mr-1 inline h-3 w-3 text-[#00e5ff]" />
              Najedź lub kliknij dowolną z {keywords.length} fraz 3D
            </div>
          )}
        </div>

        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-3 rounded-full border border-cyan-400/20 bg-[#040818]/85 px-3.5 py-1">
            {clusterStats.map((cs) => {
              const meta = CLUSTER_ORBITS[cs.cluster];
              return (
                <span key={cs.cluster} className="inline-flex items-center gap-1.5 text-slate-200">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      background: meta?.color ?? '#00e5ff',
                      boxShadow: `0 0 8px ${meta?.color ?? '#00e5ff'}`,
                    }}
                  />
                  {meta?.label ?? cs.cluster}:{' '}
                  <strong className="font-mono text-white">{cs.coveragePct}%</strong>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
