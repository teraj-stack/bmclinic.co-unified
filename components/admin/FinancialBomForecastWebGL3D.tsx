'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Box, Compass, Pause, Play, RotateCcw, Sliders, Sparkles } from 'lucide-react';
import type { ClinicalBomState } from '@/lib/clinicalBomStore';
import {
  buildRibbonGeometry,
  createRibbonShaderMaterial,
  createStudioDeckAndParticles,
  updateRibbonGeometryHeights,
} from '@/lib/three/neonSpectrumShaders';

interface Props {
  bomState: ClinicalBomState;
  ordersRevenuePln?: number;
  ordersCount?: number;
}

type PresetId = 'margin' | 'stock' | 'forecast' | 'devices';

const PRESETS: Array<{
  id: PresetId;
  label: string;
  yaw: number;
  pitch: number;
  distance: number;
  target: [number, number, number];
}> = [
  { id: 'margin', label: 'Kokpit Marży 3D', yaw: -0.44, pitch: 0.44, distance: 17.8, target: [0, 1.35, 0] },
  { id: 'stock', label: 'Magazyn BOM & Próg', yaw: 0.25, pitch: 0.36, distance: 14.6, target: [-1.5, 1.2, 2.2] },
  { id: 'forecast', label: 'Prognoza 12 tyg.', yaw: -0.14, pitch: 0.28, distance: 14.8, target: [0, 1.5, -1.6] },
  { id: 'devices', label: 'Urządzenia 3D', yaw: 0.72, pitch: 0.44, distance: 14.4, target: [4.2, 1.3, 1.6] },
];

interface HoverInfo {
  title: string;
  subtitle: string;
  metric: string;
  accent: string;
}

export default function FinancialBomForecastWebGL3D({
  bomState,
  ordersRevenuePln = 0,
  ordersCount = 0,
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [preset, setPreset] = useState<PresetId>('margin');
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [dataMode, setDataMode] = useState<'simulation' | 'real_only'>('simulation');
  const [volumeDeltaPct, setVolumeDeltaPct] = useState<number>(10);
  const [bomEfficiencyPct, setBomEfficiencyPct] = useState<number>(0);
  const [hovered, setHovered] = useState<HoverInfo | null>(null);
  const [fps, setFps] = useState(60);

  // Refs to ribbon geometries so slider moves update vertices IN-PLACE (zero WebGLRenderer recreation!)
  const ribbonGeomsRef = useRef<{
    rev: THREE.BufferGeometry | null;
    margin: THREE.BufferGeometry | null;
    bom: THREE.BufferGeometry | null;
  }>({ rev: null, margin: null, bom: null });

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

  const financeModel = useMemo(() => {
    const consumableMap = new Map(bomState.consumables.map((c) => [c.id, c]));
    const avgKitBomCost =
      bomState.kits.length > 0
        ? bomState.kits.reduce((acc, kit) => {
            const c = kit.items.reduce(
              (s, it) => s + (consumableMap.get(it.consumableId)?.unitCostPln ?? 0) * it.qty,
              0
            );
            return acc + c;
          }, 0) / bomState.kits.length
        : 650;

    const totalLoggedBom = bomState.logs.reduce((s, l) => s + l.totalCostPln, 0);
    const inventoryValuePln = bomState.consumables.reduce((s, c) => s + c.stock * c.unitCostPln, 0);
    const lowStockItems = bomState.consumables.filter((c) => c.stock <= c.minStock);

    let weeks: Array<{ week: string; rev: number; bom: number; margin: number }>;
    let total12wRev: number;
    let total12wBom: number;

    if (dataMode === 'real_only') {
      // Strictly real logged figures only (0 when no orders/logs exist)
      const weeklyRealRev = Math.round(ordersRevenuePln / 12);
      const weeklyRealBom = Math.round(totalLoggedBom / 12);
      weeks = Array.from({ length: 12 }, (_, w) => ({
        week: `T-${12 - w}`,
        rev: w === 11 ? ordersRevenuePln - weeklyRealRev * 11 : weeklyRealRev,
        bom: w === 11 ? totalLoggedBom - weeklyRealBom * 11 : weeklyRealBom,
        margin: Math.max(0, (w === 11 ? ordersRevenuePln - weeklyRealRev * 11 : weeklyRealRev) - (w === 11 ? totalLoggedBom - weeklyRealBom * 11 : weeklyRealBom)),
      }));
      total12wRev = ordersRevenuePln;
      total12wBom = totalLoggedBom;
    } else {
      // Explicit interactive what-if simulation model based on BOM kits + sliders
      const baseWeeklyProcedures = Math.max(14, bomState.kits.length * 3 + Math.round(ordersCount / 2));
      const avgProcedureRevenue = Math.max(2100, avgKitBomCost * 3.6);
      const volFactor = 1 + volumeDeltaPct / 100;
      const costFactor = 1 - bomEfficiencyPct / 100;

      weeks = Array.from({ length: 12 }, (_, w) => {
        const seasonal = 1 + 0.08 * Math.sin((w / 11) * Math.PI * 1.4) + w * 0.015;
        const weeklyRev = Math.round(baseWeeklyProcedures * avgProcedureRevenue * volFactor * seasonal);
        const weeklyBom = Math.round(baseWeeklyProcedures * avgKitBomCost * volFactor * costFactor * seasonal);
        const weeklyMargin = Math.max(0, weeklyRev - weeklyBom);
        return { week: `T+${w + 1}`, rev: weeklyRev, bom: weeklyBom, margin: weeklyMargin };
      });
      total12wRev = weeks.reduce((s, w) => s + w.rev, 0) + ordersRevenuePln;
      total12wBom = weeks.reduce((s, w) => s + w.bom, 0) + totalLoggedBom;
    }

    const maxRev = Math.max(1, ...weeks.map((w) => Math.max(w.rev, w.bom)));
    const total12wMargin = Math.max(0, total12wRev - total12wBom);
    const marginPct = total12wRev > 0 ? Math.round((total12wMargin / total12wRev) * 100) : 0;

    return {
      weeks,
      revNorm: weeks.map((w) => (dataMode === 'real_only' && w.rev === 0 ? 0.04 : Math.max(0.08, w.rev / maxRev))),
      bomNorm: weeks.map((w) => (dataMode === 'real_only' && w.bom === 0 ? 0.04 : Math.max(0.06, w.bom / maxRev))),
      marginNorm: weeks.map((w) => (dataMode === 'real_only' && w.margin === 0 ? 0.04 : Math.max(0.06, w.margin / maxRev))),
      consumables: bomState.consumables.slice(0, 14),
      devices: bomState.devices.slice(0, 6),
      inventoryValuePln: Math.round(inventoryValuePln),
      lowStockCount: lowStockItems.length,
      total12wRev,
      total12wBom,
      total12wMargin,
      marginPct,
    };
  }, [bomState, ordersRevenuePln, ordersCount, dataMode, volumeDeltaPct, bomEfficiencyPct]);

  const modelRef = useRef(financeModel);
  modelRef.current = financeModel;

  // In-place vertex height updates when sliders or dataMode change (zero renderer recreation!)
  useEffect(() => {
    const g = ribbonGeomsRef.current;
    if (g.rev) updateRibbonGeometryHeights(g.rev, financeModel.revNorm, 3.25, 64);
    if (g.margin) updateRibbonGeometryHeights(g.margin, financeModel.marginNorm, 2.85, 64);
    if (g.bom) updateRibbonGeometryHeights(g.bom, financeModel.bomNorm, 2.55, 64);
  }, [financeModel.revNorm, financeModel.marginNorm, financeModel.bomNorm]);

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
    scene.fog = new THREE.FogExp2(0x030612, 0.024);

    const camera = new THREE.PerspectiveCamera(
      42,
      (container.clientWidth || 800) / (container.clientHeight || 440),
      0.1,
      120
    );

    const deck = createStudioDeckAndParticles(scene, dpr, {
      deckWidth: 15.2,
      deckDepth: 9.6,
      particleCount: 175,
      frameColor: 0x00e5ff,
    });

    const initModel = modelRef.current;

    // Zone 1: 3 Parallel GLSL Financial Forecast Ribbons (Revenue, Margin, BOM Cost)
    const revMat = createRibbonShaderMaterial({
      colorLow: '#00e5ff',
      colorMid: '#3b82f6',
      colorHigh: '#67e8f9',
      accent: '#ffffff',
      opacity: 0.68,
      waveAmp: 0.08,
    });
    const revGeom = buildRibbonGeometry(initModel.revNorm, 12.6, -3.1, 3.25, 64);
    scene.add(new THREE.Mesh(revGeom, revMat));

    const marginMat = createRibbonShaderMaterial({
      colorLow: '#10b981',
      colorMid: '#34d399',
      colorHigh: '#00e5ff',
      accent: '#d1fae5',
      opacity: 0.64,
      waveAmp: 0.07,
    });
    const marginGeom = buildRibbonGeometry(initModel.marginNorm, 12.6, -1.85, 2.85, 64);
    scene.add(new THREE.Mesh(marginGeom, marginMat));

    const bomMat = createRibbonShaderMaterial({
      colorLow: '#a855f7',
      colorMid: '#ec4899',
      colorHigh: '#ff1e56',
      accent: '#fecdd3',
      opacity: 0.64,
      waveAmp: 0.07,
    });
    const bomGeom = buildRibbonGeometry(initModel.bomNorm, 12.6, -0.6, 2.55, 64);
    scene.add(new THREE.Mesh(bomGeom, bomMat));

    ribbonGeomsRef.current = { rev: revGeom, margin: marginGeom, bom: bomGeom };

    // Zone 2: InstancedMesh 3D BOM Inventory Stock Bars + Crimson minStock Laser Plane
    const cons = initModel.consumables;
    const cCount = Math.max(1, cons.length);
    const barGeom = new THREE.BoxGeometry(0.46, 1, 0.46);
    barGeom.translate(0, 0.5, 0);
    const barMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.16,
      metalness: 0.25,
      emissive: 0x091632,
      emissiveIntensity: 0.72,
      clearcoat: 1.0,
    });
    const stockMesh = new THREE.InstancedMesh(barGeom, barMat, cCount);
    const dummy = new THREE.Object3D();
    const tmpCol = new THREE.Color();
    const minStockY = 1.15;

    // Translucent Crimson Laser Threshold Plane at y = minStockY
    const planeGeom = new THREE.PlaneGeometry(9.2, 2.6);
    planeGeom.rotateX(-Math.PI / 2);
    const planeMat = new THREE.MeshBasicMaterial({
      color: 0xff1e56,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
    });
    const minPlane = new THREE.Mesh(planeGeom, planeMat);
    minPlane.position.set(-1.9, minStockY, 2.15);
    scene.add(minPlane);

    const planeEdgeGeom = new THREE.EdgesGeometry(new THREE.BoxGeometry(9.2, 0.02, 2.6));
    const planeEdgeMat = new THREE.MeshBasicMaterial({ color: 0xff1e56, transparent: true, opacity: 0.65 });
    const planeEdge = new THREE.LineSegments(planeEdgeGeom, planeEdgeMat);
    planeEdge.position.set(-1.9, minStockY, 2.15);
    scene.add(planeEdge);

    cons.forEach((c, idx) => {
      const ratio = c.minStock > 0 ? c.stock / c.minStock : 2;
      const h = Math.max(0.24, Math.min(3.1, ratio * minStockY));
      const row = Math.floor(idx / 7);
      const col = idx % 7;
      const x = -5.6 + col * 1.22;
      const z = 1.45 + row * 1.4;
      dummy.position.set(x, 0.02, z);
      dummy.scale.set(1, h, 1);
      dummy.updateMatrix();
      stockMesh.setMatrixAt(idx, dummy.matrix);
      const isLow = c.stock <= c.minStock;
      stockMesh.setColorAt(idx, tmpCol.set(isLow ? '#ff1e56' : ratio < 1.5 ? '#f59e0b' : '#00e5ff'));
    });
    stockMesh.instanceMatrix.needsUpdate = true;
    if (stockMesh.instanceColor) stockMesh.instanceColor.needsUpdate = true;
    scene.add(stockMesh);

    // Zone 3: Clinical Device 3D Orbital Rings on Right Deck
    const devMeshes: THREE.Mesh[] = [];
    const devGeom = new THREE.TorusGeometry(0.42, 0.075, 16, 36);
    initModel.devices.forEach((dev, idx) => {
      const col = dev.status === 'sprawne' ? 0x10b981 : dev.status === 'przeglad' ? 0xf59e0b : 0xff1e56;
      const mat = new THREE.MeshPhysicalMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 0.85,
        roughness: 0.16,
        metalness: 0.3,
        clearcoat: 1.0,
      });
      const mesh = new THREE.Mesh(devGeom, mat);
      const colIdx = idx % 2;
      const rowIdx = Math.floor(idx / 2);
      mesh.position.set(4.1 + colIdx * 1.65, 1.25 + (idx % 2) * 0.25, 1.0 + rowIdx * 1.35);
      mesh.userData = { deviceIdx: idx };
      scene.add(mesh);
      devMeshes.push(mesh);
    });

    const hoverGeom = new THREE.RingGeometry(0.4, 0.52, 32);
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
      ctrlRef.current.targetDistance = Math.max(9.5, Math.min(26, ctrlRef.current.targetDistance + e.deltaY * 0.012));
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
        revMat.uniforms.uTime.value = elapsed;
        marginMat.uniforms.uTime.value = elapsed;
        bomMat.uniforms.uTime.value = elapsed;
        deck.particleMat.uniforms.uTime.value = elapsed;
        devMeshes.forEach((m, i) => {
          m.rotation.x = 0.65 + Math.sin(elapsed * 0.9 + i) * 0.25;
          m.rotation.y = elapsed * (0.55 + i * 0.1);
        });
      }

      if (pointerIn && !isDragging && now - lastRay > 55) {
        lastRay = now;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects([stockMesh, ...devMeshes], false);
        const hit = hits[0];
        if (hit) {
          const fm = modelRef.current;
          if (hit.object === stockMesh && typeof hit.instanceId === 'number') {
            const c = fm.consumables[hit.instanceId];
            if (c) {
              const row = Math.floor(hit.instanceId / 7);
              const col = hit.instanceId % 7;
              hoverRing.visible = true;
              hoverRing.position.set(-5.6 + col * 1.22, 0.07, 1.45 + row * 1.4);
              const low = c.stock <= c.minStock;
              setHovered({
                title: `${c.name} (${c.sku})`,
                subtitle: `Dostawca: ${c.supplier} · Koszt jedn.: ${c.unitCostPln} zł/${c.unit}`,
                metric: `Stan: ${c.stock} ${c.unit} (próg min.: ${c.minStock})${low ? ' · DO DOMÓWIENIA!' : ''}`,
                accent: low ? '#ff1e56' : '#00e5ff',
              });
            }
          } else if (typeof hit.object.userData?.deviceIdx === 'number') {
            const idx = hit.object.userData.deviceIdx as number;
            const d = fm.devices[idx];
            if (d) {
              hoverRing.visible = true;
              hoverRing.position.set(hit.object.position.x, 0.07, hit.object.position.z);
              setHovered({
                title: `${d.name} (${d.code})`,
                subtitle: `${d.specialtyLabel} · ${d.room}`,
                metric: `Status: ${d.status.toUpperCase()}`,
                accent: d.status === 'sprawne' ? '#10b981' : '#f59e0b',
              });
            }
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
      ribbonGeomsRef.current = { rev: null, margin: null, bom: null };
      io.disconnect();
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('pointermove', onMove);
      renderer.domElement.removeEventListener('pointerup', onUp);
      renderer.domElement.removeEventListener('pointerleave', onLeave);
      renderer.domElement.removeEventListener('wheel', onWheel);
      revGeom.dispose();
      revMat.dispose();
      marginGeom.dispose();
      marginMat.dispose();
      bomGeom.dispose();
      bomMat.dispose();
      barGeom.dispose();
      barMat.dispose();
      planeGeom.dispose();
      planeMat.dispose();
      planeEdgeGeom.dispose();
      planeEdgeMat.dispose();
      devGeom.dispose();
      devMeshes.forEach((m) => (m.material as THREE.Material).dispose());
      hoverGeom.dispose();
      hoverMat.dispose();
      deck.dispose();
      renderer.dispose();
    };
  }, [bomState]);

  return (
    <section className="gsc-neon-card rounded-3xl p-4 sm:p-5 text-white space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/45 bg-cyan-500/15 px-2.5 py-0.5 text-[11px] font-bold text-[#67e8f9]">
              <Box className="h-3.5 w-3.5 text-[#00e5ff]" />
              WebGL2 · Etap 3 · Prognozy Finansowe &amp; Magazyn BOM 3D
            </span>
            <h2 className="text-base font-semibold text-white">
              Krajobraz 3D Marży (12 tyg.) + Słupki Stanu Magazynowego BOM &amp; Próg `minStock`
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-300">
            Tył: 3 wstęgi GLSL (Przychód · Marża netto · Koszt BOM) · Przód-lewa: kryształowe słupki zapasów przecięte czerwoną taflą progu `minStock` · Przód-prawa: status urządzeń.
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
            onClick={() => applyPreset('margin')}
            className="gsc-neon-btn inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer"
          >
            <RotateCcw className="h-3 w-3 text-[#ec4899]" />
          </button>
        </div>
      </div>

      {/* Interactive Financial Mode Switcher & What-If Simulator Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="gsc-neon-inset inline-flex rounded-xl p-1 font-semibold">
          <button
            type="button"
            data-bm-no-3d="1"
            onClick={() => setDataMode('real_only')}
            className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
              dataMode === 'real_only' ? 'gsc-neon-cta text-white' : 'text-slate-400 hover:text-cyan-200'
            }`}
          >
            Tylko realne dane (Order + BOM)
          </button>
          <button
            type="button"
            data-bm-no-3d="1"
            onClick={() => setDataMode('simulation')}
            className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
              dataMode === 'simulation' ? 'gsc-neon-cta text-white' : 'text-slate-400 hover:text-pink-200'
            }`}
          >
            Symulator modelowy 12 tyg. (BOM + suwaki)
          </button>
        </div>
        <span className="text-[11px] font-mono text-slate-400">
          {dataMode === 'real_only'
            ? 'Tryb ścisły: wyłącznie zaksięgowane zamówienia PAID i historia zejść BOM (bez szacunków).'
            : 'Tryb symulacji: projekcja modelowa na bazie średniego kosztu zestawów BOM i suwaków.'}
        </span>
      </div>

      <div className="gsc-neon-inset grid grid-cols-1 gap-3 rounded-2xl p-3.5 md:grid-cols-2 lg:grid-cols-5 items-center text-xs">
        <label className={`space-y-1 ${dataMode === 'real_only' ? 'opacity-45' : ''}`}>
          <div className="flex items-center justify-between text-[11px] text-slate-300">
            <span className="inline-flex items-center gap-1">
              <Sliders className="h-3 w-3 text-[#00e5ff]" />
              Obłożenie zabiegów (symulacja)
            </span>
            <strong className="font-mono text-[#00e5ff]">{volumeDeltaPct >= 0 ? `+${volumeDeltaPct}%` : `${volumeDeltaPct}%`}</strong>
          </div>
          <input
            type="range"
            min={-25}
            max={50}
            step={5}
            disabled={dataMode === 'real_only'}
            value={volumeDeltaPct}
            onChange={(e) => setVolumeDeltaPct(Number(e.target.value))}
            className="w-full accent-[#00e5ff]"
          />
        </label>

        <label className={`space-y-1 ${dataMode === 'real_only' ? 'opacity-45' : ''}`}>
          <div className="flex items-center justify-between text-[11px] text-slate-300">
            <span>Optymalizacja BOM (symulacja)</span>
            <strong className="font-mono text-emerald-300">{bomEfficiencyPct >= 0 ? `-${bomEfficiencyPct}%` : `+${Math.abs(bomEfficiencyPct)}%`}</strong>
          </div>
          <input
            type="range"
            min={-15}
            max={25}
            step={5}
            disabled={dataMode === 'real_only'}
            value={bomEfficiencyPct}
            onChange={(e) => setBomEfficiencyPct(Number(e.target.value))}
            className="w-full accent-emerald-400"
          />
        </label>

        <div className="rounded-xl border border-cyan-400/20 bg-[#050b1d] px-3 py-2">
          <div className="text-[10px] text-slate-400">
            {dataMode === 'real_only' ? 'Realny przychód (Order PAID)' : 'Symulacja przychodu (12 tyg.)'}
          </div>
          <div className="font-mono text-sm font-bold text-[#00e5ff]">
            {financeModel.total12wRev.toLocaleString('pl-PL')} zł
          </div>
        </div>

        <div className="rounded-xl border border-emerald-400/20 bg-[#050b1d] px-3 py-2">
          <div className="text-[10px] text-slate-400">
            {dataMode === 'real_only' ? `Realna marża (${financeModel.marginPct}%)` : `Symulacja marży (${financeModel.marginPct}%)`}
          </div>
          <div className="font-mono text-sm font-bold text-emerald-300">
            {financeModel.total12wMargin.toLocaleString('pl-PL')} zł
          </div>
        </div>

        <div className="rounded-xl border border-pink-400/25 bg-[#050b1d] px-3 py-2">
          <div className="text-[10px] text-slate-400">Wartość magazynu / Niskie stany</div>
          <div className="font-mono text-sm font-bold text-white">
            {financeModel.inventoryValuePln.toLocaleString('pl-PL')} zł ·{' '}
            <span className={financeModel.lowStockCount > 0 ? 'text-[#ff1e56]' : 'text-emerald-300'}>
              {financeModel.lowStockCount} alertów
            </span>
          </div>
        </div>
      </div>

      <div className="relative h-[430px] w-full overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#030612]">
        {webglError ? (
          <div className="flex h-full items-center justify-center p-6 text-xs text-slate-300">{webglError}</div>
        ) : (
          <div ref={containerRef} className="h-full w-full" />
        )}

        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-2">
          <div className="rounded-xl border border-cyan-400/30 bg-[#040818]/85 px-3 py-1.5 backdrop-blur-md text-[11px] font-mono text-slate-200">
            Koszt BOM (12 tyg.): <strong className="text-[#f472b6]">{financeModel.total12wBom.toLocaleString('pl-PL')} zł</strong> ·{' '}
            Materiały: <strong className="text-[#00e5ff]">{financeModel.consumables.length}</strong> ·{' '}
            Urządzenia: <strong className="text-emerald-300">{financeModel.devices.length}</strong>
          </div>
          <div className="rounded-xl border border-emerald-400/30 bg-[#040818]/85 px-2.5 py-1.5 backdrop-blur-md text-[10px] font-mono text-emerald-300">
            WebGL2 · {fps} FPS
          </div>
        </div>

        <div className="pointer-events-none absolute right-3 top-3 max-w-sm">
          {hovered ? (
            <div
              className="rounded-xl border bg-[#040818]/94 px-3.5 py-2.5 backdrop-blur-md text-xs shadow-2xl space-y-1"
              style={{ borderColor: `${hovered.accent}88` }}
            >
              <div className="font-semibold text-white">{hovered.title}</div>
              <div className="text-[11px] text-slate-300">{hovered.subtitle}</div>
              <div className="font-mono text-[11px] font-bold" style={{ color: hovered.accent }}>
                {hovered.metric}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-cyan-400/20 bg-[#040818]/75 px-3 py-1.5 backdrop-blur-md text-[11px] text-slate-400">
              <Sparkles className="mr-1 inline h-3 w-3 text-[#00e5ff]" />
              Najedź na słupek materiału BOM lub pierścień urządzenia 3D
            </div>
          )}
        </div>

        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-3 rounded-full border border-cyan-400/20 bg-[#040818]/85 px-3.5 py-1">
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <span className="h-2 w-2 rounded-full bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]" /> Przychód
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" /> Marża netto
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <span className="h-2 w-2 rounded-full bg-[#ec4899] shadow-[0_0_8px_#ec4899]" /> Koszt BOM
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <span className="h-2 w-2 rounded-full bg-[#ff1e56] shadow-[0_0_8px_#ff1e56]" /> Próg minStock
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
