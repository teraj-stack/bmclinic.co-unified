'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Activity, Box, Compass, Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import type {
  CareSpecialtyKey,
  HealingCheckInRecord,
  PatientJourneyRecord,
  WoundPhotoEntryRecord,
} from '@/lib/healingCareStore';
import {
  buildRibbonGeometry,
  createRibbonShaderMaterial,
  createStudioDeckAndParticles,
} from '@/lib/three/neonSpectrumShaders';

interface Props {
  journeys: PatientJourneyRecord[];
  checkIns: HealingCheckInRecord[];
  woundPhotos: WoundPhotoEntryRecord[];
  onSelectSpecialty?: (spec: string) => void;
}

type PresetId = 'radar' | 'curves' | 'sla' | 'top';

const PRESETS: Array<{
  id: PresetId;
  label: string;
  yaw: number;
  pitch: number;
  distance: number;
  target: [number, number, number];
}> = [
  { id: 'radar', label: 'Radar 3D', yaw: -0.44, pitch: 0.44, distance: 17.6, target: [0, 1.35, 0] },
  { id: 'curves', label: 'Krzywe Gojenia', yaw: 0.14, pitch: 0.28, distance: 14.8, target: [0, 1.4, -1.2] },
  { id: 'sla', label: 'Eskalacje SLA', yaw: 0.56, pitch: 0.40, distance: 15.0, target: [-1.0, 1.8, 0.8] },
  { id: 'top', label: 'Mapa z góry', yaw: 0.0, pitch: 1.22, distance: 18.4, target: [0, 0.5, 0] },
];

const SPEC_LANES: Record<CareSpecialtyKey, { label: string; color: string; z: number }> = {
  proktologia: { label: 'Proktologia', color: '#00e5ff', z: -2.8 },
  flebologia: { label: 'Flebologia', color: '#3b82f6', z: -1.4 },
  chirurgia: { label: 'Chirurgia', color: '#a855f7', z: 0.0 },
  'rany-i-oparzenia': { label: 'Rany i oparzenia (SLA)', color: '#ff1e56', z: 1.4 },
  'medycyna-estetyczna': { label: 'Medycyna Estetyczna', color: '#ec4899', z: 2.8 },
};

interface HoverPatient {
  title: string;
  subtitle: string;
  metric: string;
  accent: string;
  specialty: string;
}

export default function HealingOutcomesWebGL3D({
  journeys,
  checkIns,
  woundPhotos,
  onSelectSpecialty,
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [preset, setPreset] = useState<PresetId>('radar');
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [hovered, setHovered] = useState<HoverPatient | null>(null);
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

  const model = useMemo(() => {
    // 15 days (Day 0..14) physiological recovery norm vs real patient check-in average
    const normCurve = Array.from({ length: 15 }, (_, day) => {
      // Natural post-op discomfort declines exponentially from 0.72 -> 0.10 over 14 days
      return Math.max(0.1, 0.76 * Math.exp(-day * 0.16));
    });

    const realCurve = Array.from({ length: 15 }, (_, day) => {
      const dayItems = checkIns.filter((c) => Math.min(14, Math.max(0, Math.round(c.dayAfterOp))) === day);
      if (dayItems.length === 0) return normCurve[day] * 0.92;
      const avgScore =
        dayItems.reduce((s, c) => s + (c.painLevel + c.worryLevel) / 10, 0) / dayItems.length;
      return Math.max(0.08, Math.min(1, avgScore));
    });

    const urgentJourneyIds = new Set(
      woundPhotos.filter((w) => w.urgentAlert && !w.reviewedAt).map((w) => w.journeyId)
    );

    const latestByJourney = new Map<string, HealingCheckInRecord>();
    checkIns.forEach((c) => {
      const prev = latestByJourney.get(c.journeyId);
      if (!prev || c.createdAt > prev.createdAt) latestByJourney.set(c.journeyId, c);
    });

    const patients = journeys.map((j, idx) => {
      const lane = SPEC_LANES[j.specialty] || SPEC_LANES.flebologia;
      const latest = latestByJourney.get(j.id);
      const dayClamped = Math.min(14, Math.max(0, j.dayAfterOp));
      const x = -5.6 + (dayClamped / 14) * 11.2 + (((idx * 37) % 10) - 5) * 0.06;
      const isUrgent = j.inEscalatedCareLoop || urgentJourneyIds.has(j.id) || Boolean(latest?.extraPainMeds);
      const riskRatio = latest
        ? Math.min(1, (latest.painLevel + latest.worryLevel) / 10 + (latest.extraPainMeds ? 0.25 : 0))
        : isUrgent
          ? 0.85
          : 0.28;
      const y = 0.55 + riskRatio * 2.85 + (isUrgent ? 0.45 : 0);
      return {
        journey: j,
        latest,
        lane,
        x,
        y,
        z: lane.z,
        isUrgent,
        color: isUrgent ? '#ff1e56' : lane.color,
      };
    });

    const escalatedCount = patients.filter((p) => p.isUrgent).length;
    const pendingPhotos = woundPhotos.filter((w) => !w.reviewedAt).length;

    return { normCurve, realCurve, patients, escalatedCount, pendingPhotos };
  }, [journeys, checkIns, woundPhotos]);

  const modelRef = useRef(model);
  modelRef.current = model;
  const selectSpecRef = useRef(onSelectSpecialty);
  selectSpecRef.current = onSelectSpecialty;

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
    renderer.setSize(container.clientWidth || 800, container.clientHeight || 430);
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
      (container.clientWidth || 800) / (container.clientHeight || 430),
      0.1,
      120
    );

    const deck = createStudioDeckAndParticles(scene, dpr, {
      deckWidth: 14.4,
      deckDepth: 8.8,
      particleCount: 165,
      frameColor: 0x10b981,
    });

    // Zone 1: Dual GLSL Healing Ribbons (Physiological Norm vs Real Patient Comfort/Pain)
    const normMat = createRibbonShaderMaterial({
      colorLow: '#10b981',
      colorMid: '#00e5ff',
      colorHigh: '#38bdf8',
      accent: '#a7f3d0',
      opacity: 0.52,
      waveAmp: 0.06,
    });
    const normGeom = buildRibbonGeometry(model.normCurve, 11.8, -3.55, 2.75, 68);
    scene.add(new THREE.Mesh(normGeom, normMat));

    const realMat = createRibbonShaderMaterial({
      colorLow: '#7c3aed',
      colorMid: '#ec4899',
      colorHigh: '#ff1e56',
      accent: '#ffffff',
      opacity: 0.64,
      waveAmp: 0.09,
    });
    const realGeom = buildRibbonGeometry(model.realCurve, 11.8, -2.15, 2.95, 68);
    scene.add(new THREE.Mesh(realGeom, realMat));

    // Lane rails for 5 specialties
    const laneGeoms: THREE.BufferGeometry[] = [];
    const laneMats: THREE.Material[] = [];
    Object.values(SPEC_LANES).forEach((lane) => {
      const lg = new THREE.BoxGeometry(11.8, 0.03, 0.05);
      const lm = new THREE.MeshBasicMaterial({
        color: new THREE.Color(lane.color),
        transparent: true,
        opacity: 0.36,
      });
      const mesh = new THREE.Mesh(lg, lm);
      mesh.position.set(0, 0.03, lane.z);
      scene.add(mesh);
      laneGeoms.push(lg);
      laneMats.push(lm);
    });

    // Zone 2: InstancedMesh Patient Spheres + Vertical Drop Stems + Urgent SLA Halo Rings
    const pCount = Math.max(1, model.patients.length);
    const sphereGeom = new THREE.SphereGeometry(0.28, 20, 20);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.14,
      metalness: 0.22,
      emissive: 0x0b1636,
      emissiveIntensity: 0.85,
      clearcoat: 1.0,
    });
    const spheresMesh = new THREE.InstancedMesh(sphereGeom, sphereMat, pCount);

    const stemGeom = new THREE.CylinderGeometry(0.025, 0.025, 1, 8);
    stemGeom.translate(0, 0.5, 0);
    const stemMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.42 });
    const stemsMesh = new THREE.InstancedMesh(stemGeom, stemMat, pCount);

    const slaGeom = new THREE.TorusGeometry(0.46, 0.045, 12, 32);
    slaGeom.rotateX(Math.PI / 2);
    const slaMat = new THREE.MeshBasicMaterial({ color: 0xff1e56, transparent: true, opacity: 0.9 });
    const slaRings: THREE.Mesh[] = [];

    const dummy = new THREE.Object3D();
    const tmpCol = new THREE.Color();
    model.patients.forEach((p, idx) => {
      dummy.position.set(p.x, p.y, p.z);
      dummy.scale.setScalar(p.isUrgent ? 1.24 : 0.92);
      dummy.updateMatrix();
      spheresMesh.setMatrixAt(idx, dummy.matrix);
      spheresMesh.setColorAt(idx, tmpCol.set(p.color));

      dummy.position.set(p.x, 0.02, p.z);
      dummy.scale.set(1, Math.max(0.1, p.y - 0.15), 1);
      dummy.updateMatrix();
      stemsMesh.setMatrixAt(idx, dummy.matrix);

      if (p.isUrgent) {
        const ring = new THREE.Mesh(slaGeom, slaMat);
        ring.position.set(p.x, p.y, p.z);
        scene.add(ring);
        slaRings.push(ring);
      }
    });
    if (model.patients.length === 0) {
      dummy.scale.setScalar(0);
      dummy.updateMatrix();
      spheresMesh.setMatrixAt(0, dummy.matrix);
      stemsMesh.setMatrixAt(0, dummy.matrix);
    }
    spheresMesh.instanceMatrix.needsUpdate = true;
    if (spheresMesh.instanceColor) spheresMesh.instanceColor.needsUpdate = true;
    stemsMesh.instanceMatrix.needsUpdate = true;
    scene.add(spheresMesh);
    scene.add(stemsMesh);

    const hoverGeom = new THREE.RingGeometry(0.42, 0.54, 32);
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
      ctrlRef.current.targetPitch = Math.max(0.16, Math.min(1.26, ctrlRef.current.targetPitch + dy * 0.0055));
    };
    const onUp = (e: PointerEvent) => {
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {}
      if (draggedDist < 5 && hoveredIdx >= 0) {
        const p = modelRef.current.patients[hoveredIdx];
        if (p && selectSpecRef.current) selectSpecRef.current(p.journey.specialty);
      }
    };
    const onLeave = () => {
      pointerIn = false;
      hoveredIdx = -1;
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
        normMat.uniforms.uTime.value = elapsed;
        realMat.uniforms.uTime.value = elapsed;
        deck.particleMat.uniforms.uTime.value = elapsed;
        slaRings.forEach((r, idx) => {
          const s = 1 + Math.sin(elapsed * 3.6 + idx) * 0.18;
          r.scale.set(s, s, 1);
        });
      }

      if (pointerIn && !isDragging && now - lastRay > 55 && modelRef.current.patients.length > 0) {
        lastRay = now;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObject(spheresMesh, false);
        const hit = hits[0];
        if (hit && typeof hit.instanceId === 'number') {
          hoveredIdx = hit.instanceId;
          const p = modelRef.current.patients[hit.instanceId];
          if (p) {
            hoverRing.visible = true;
            hoverRing.position.set(p.x, 0.06, p.z);
            setHovered({
              title: `${p.journey.displayName} · Dzień ${p.journey.dayAfterOp}`,
              subtitle: `${p.lane.label} · ${p.journey.procedureName}`,
              metric: p.isUrgent
                ? `PILNA ESKALACJA SLA · ${p.journey.escalationReason || 'Wymaga kontaktu'}`
                : p.latest
                  ? `Ból: ${p.latest.painLevel}/5 · Niepokój: ${p.latest.worryLevel}/5`
                  : 'Przebieg stabilny (kliknij, aby przefiltrować dział)',
              accent: p.color,
              specialty: p.journey.specialty,
            });
          }
        } else {
          hoveredIdx = -1;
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
      normGeom.dispose();
      normMat.dispose();
      realGeom.dispose();
      realMat.dispose();
      laneGeoms.forEach((g) => g.dispose());
      laneMats.forEach((m) => m.dispose());
      sphereGeom.dispose();
      sphereMat.dispose();
      stemGeom.dispose();
      stemMat.dispose();
      slaGeom.dispose();
      slaMat.dispose();
      hoverGeom.dispose();
      hoverMat.dispose();
      deck.dispose();
      renderer.dispose();
    };
  }, [model]);

  return (
    <section className="gsc-neon-card rounded-3xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/45 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200">
              <Box className="h-3.5 w-3.5 text-emerald-300" />
              WebGL2 · Etap 2 · Aplikacja „Bezpieczne gojenie” 3D
            </span>
            <h2 className="text-base font-semibold text-white">
              Radar 3D Ryzyka Pozabiegowego i Krzywe Gojenia (Dzień 0–14)
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-300">
            Szmaragdowa wstęga = fizjologiczna norma gojenia · Purpurowa wstęga = realne raporty bólu i niepokoju · Pulsujące karmazynowe pierścienie = eskalacje SLA wymagające kontaktu.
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
            onClick={() => applyPreset('radar')}
            className="gsc-neon-btn inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer"
          >
            <RotateCcw className="h-3 w-3 text-[#ec4899]" />
          </button>
        </div>
      </div>

      <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-emerald-400/25 bg-[#030612]">
        {webglError ? (
          <div className="flex h-full items-center justify-center p-6 text-xs text-slate-300">{webglError}</div>
        ) : (
          <div ref={containerRef} className="h-full w-full" />
        )}

        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-2">
          <div className="rounded-xl border border-emerald-400/30 bg-[#040818]/85 px-3 py-1.5 backdrop-blur-md text-[11px] font-mono text-slate-200">
            Pacjenci: <strong className="text-[#00e5ff]">{journeys.length}</strong> · Eskalacje SLA:{' '}
            <strong className="text-[#ff1e56]">{model.escalatedCount}</strong> · Zdjęcia ran do oceny:{' '}
            <strong className="text-amber-300">{model.pendingPhotos}</strong>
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
            <div className="rounded-xl border border-emerald-400/20 bg-[#040818]/75 px-3 py-1.5 backdrop-blur-md text-[11px] text-slate-400">
              <Sparkles className="mr-1 inline h-3 w-3 text-emerald-300" />
              Najedź na kulę pacjenta lub kliknij, by przefiltrować dział
            </div>
          )}
        </div>

        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-3 rounded-full border border-emerald-400/20 bg-[#040818]/85 px-3.5 py-1">
            {Object.entries(SPEC_LANES).map(([key, lane]) => (
              <span key={key} className="inline-flex items-center gap-1.5 text-slate-200">
                <span className="h-2 w-2 rounded-full" style={{ background: lane.color, boxShadow: `0 0 8px ${lane.color}` }} />
                {lane.label}
              </span>
            ))}
          </div>
          <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-[#040818]/85 px-3 py-1 font-mono text-[10px] text-emerald-200">
            <Activity className="h-3 w-3" />
            <span>Oś X: Dzień 0 → Dzień 14 · Oś Y: Ryzyko / Ból</span>
          </div>
        </div>
      </div>
    </section>
  );
}
