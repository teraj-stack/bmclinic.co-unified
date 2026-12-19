'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Box, Layers, Pause, Play, RotateCcw, Sparkles, Compass } from 'lucide-react';
import { GscTelemetryRingBuffer } from '@/lib/realtime/gscTelemetryRingBuffer';

interface DailyPoint {
  date: string;
  clicks: number;
  impressions: number;
  ctrPct: number;
  position: number;
}

interface QueryRow {
  query: string;
  clicks: number;
  impressions: number;
  ctrPct: number;
  position: number;
}

interface SpecialtyDevicesGroup {
  key: 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka';
  label: string;
  totalClicks: number;
  totalImpressions: number;
}

export interface GscRealtimeWebGL3DStageProps {
  dailyTrend: DailyPoint[];
  topQueries: QueryRow[];
  devicesBySpecialty: SpecialtyDevicesGroup[];
  totalClicks: number;
  totalImpressions: number;
  avgCtrPct: number;
  avgPosition: number;
  confirmedVisits28d: number;
}

type CameraPresetId = 'cockpit' | 'ribbons' | 'spectrum' | 'orbitals';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  yaw: number;
  pitch: number;
  distance: number;
  target: [number, number, number];
}

const CAMERA_PRESETS: CameraPreset[] = [
  { id: 'cockpit', label: 'Kokpit 3D', yaw: -0.44, pitch: 0.46, distance: 17.5, target: [0, 1.35, 0] },
  { id: 'ribbons', label: 'Fale GLSL', yaw: 0.18, pitch: 0.28, distance: 14.5, target: [0, 1.5, -0.4] },
  { id: 'spectrum', label: 'Spektrum 28d', yaw: 0.0, pitch: 0.62, distance: 18.8, target: [0, 1.1, -1.6] },
  { id: 'orbitals', label: 'Pierścienie 4 Spec.', yaw: 0.62, pitch: 0.42, distance: 13.8, target: [3.2, 1.8, 2.2] },
];

type HoveredItem =
  | { kind: 'day'; title: string; subtitle: string; metric: string; accent: string }
  | { kind: 'query'; title: string; subtitle: string; metric: string; accent: string }
  | { kind: 'specialty'; title: string; subtitle: string; metric: string; accent: string };

const SPECTRUM_HEX = [
  new THREE.Color('#00e5ff'),
  new THREE.Color('#2563eb'),
  new THREE.Color('#7c3aed'),
  new THREE.Color('#ec4899'),
  new THREE.Color('#ff1e56'),
];

function sampleSpectrumColor(t: number, target: THREE.Color): THREE.Color {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (SPECTRUM_HEX.length - 1);
  const idx = Math.min(SPECTRUM_HEX.length - 2, Math.floor(scaled));
  const frac = scaled - idx;
  return target.copy(SPECTRUM_HEX[idx]).lerp(SPECTRUM_HEX[idx + 1], frac);
}

// Custom GLSL Shader for Zone 1: Multi-Ribbon Spectral Surface with Fresnel Crest Glow
const RIBBON_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uWaveAmp;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vNormalDir;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float breathe = sin(pos.x * 0.55 + uTime * 1.45) * uWaveAmp * uv.y;
    pos.y += breathe;
    pos.z += cos(pos.x * 0.38 - uTime * 1.1) * (uWaveAmp * 0.45) * uv.y;
    vElevation = pos.y;

    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vNormalDir = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const RIBBON_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorLow;
  uniform vec3 uColorMid;
  uniform vec3 uColorHigh;
  uniform vec3 uAccent;
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vNormalDir;
  varying vec3 vViewDir;

  void main() {
    float xGrad = clamp(vUv.x, 0.0, 1.0);
    vec3 baseCol = xGrad < 0.5
      ? mix(uColorLow, uColorMid, xGrad * 2.0)
      : mix(uColorMid, uColorHigh, (xGrad - 0.5) * 2.0);

    float fresnel = pow(1.0 - abs(dot(normalize(vNormalDir), normalize(vViewDir))), 2.2);
    float crest = pow(vUv.y, 4.5);
    float scanPulse = 0.5 + 0.5 * sin(vUv.x * 26.0 - uTime * 2.6);
    float heightBoost = clamp(vElevation / 4.2, 0.0, 1.0);

    vec3 col = mix(baseCol, uAccent, crest * 0.42 + fresnel * 0.28);
    col += vec3(crest * 0.65 + fresnel * 0.35 + heightBoost * 0.14);
    col += baseCol * scanPulse * 0.12 * crest;

    float alpha = mix(0.06, uOpacity, pow(vUv.y, 1.35)) + crest * 0.22;
    gl_FragColor = vec4(col, clamp(alpha, 0.04, 0.96));
  }
`;

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  attribute float aScale;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vec3 pos = position;
    pos.y += sin(uTime * 0.7 + position.x * 0.6 + position.z * 0.5) * 0.22;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * uPixelRatio * (46.0 / max(2.0, -mvPos.z));
    vAlpha = clamp(0.45 + 0.35 * sin(uTime * 1.4 + position.x * 1.7), 0.18, 0.88);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float halo = pow(1.0 - dist * 2.0, 2.2);
    gl_FragColor = vec4(vColor + vec3(halo * 0.45), halo * vAlpha);
  }
`;

function buildRibbonGeometry(
  values: number[],
  width: number,
  zOffset: number,
  maxHeight: number,
  segments = 84
): THREE.BufferGeometry {
  const geom = new THREE.BufferGeometry();
  const cols = segments + 1;
  const positions = new Float32Array(cols * 2 * 3);
  const uvs = new Float32Array(cols * 2 * 2);
  const indices: number[] = [];

  const n = Math.max(1, values.length);
  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    const x = -width / 2 + u * width;

    // Smooth Catmull-like cosine interpolation between real daily samples
    const exactIdx = u * (n - 1);
    const i0 = Math.floor(exactIdx);
    const i1 = Math.min(n - 1, i0 + 1);
    const f = exactIdx - i0;
    const smoothF = (1 - Math.cos(f * Math.PI)) * 0.5;
    const vNorm = values[i0] * (1 - smoothF) + values[i1] * smoothF;
    const h = 0.24 + vNorm * maxHeight;

    const vBot = i * 2;
    const vTop = i * 2 + 1;

    positions[vBot * 3 + 0] = x;
    positions[vBot * 3 + 1] = 0.04;
    positions[vBot * 3 + 2] = zOffset;

    positions[vTop * 3 + 0] = x;
    positions[vTop * 3 + 1] = h;
    positions[vTop * 3 + 2] = zOffset;

    uvs[vBot * 2 + 0] = u;
    uvs[vBot * 2 + 1] = 0;
    uvs[vTop * 2 + 0] = u;
    uvs[vTop * 2 + 1] = 1;

    if (i < segments) {
      const a = vBot;
      const b = vTop;
      const c = vBot + 2;
      const d = vTop + 2;
      indices.push(a, c, b, b, c, d);
    }
  }

  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

export default function GscRealtimeWebGL3DStage({
  dailyTrend,
  topQueries,
  devicesBySpecialty,
  totalClicks,
  totalImpressions,
  avgCtrPct,
  avgPosition,
  confirmedVisits28d,
}: GscRealtimeWebGL3DStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [preset, setPreset] = useState<CameraPresetId>('cockpit');
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [layers, setLayers] = useState({
    ribbons: true,
    bars: true,
    orbitals: true,
    particles: true,
  });
  const [hovered, setHovered] = useState<HoveredItem | null>(null);
  const [fpsDisplay, setFpsDisplay] = useState<number>(60);

  // Sync React controls to refs so the 60 FPS WebGL loop never restarts on UI clicks
  const controlsStateRef = useRef({
    autoOrbit: true,
    layers: { ribbons: true, bars: true, orbitals: true, particles: true },
    targetYaw: CAMERA_PRESETS[0].yaw,
    targetPitch: CAMERA_PRESETS[0].pitch,
    targetDistance: CAMERA_PRESETS[0].distance,
    targetLookAt: new THREE.Vector3(...CAMERA_PRESETS[0].target),
  });

  useEffect(() => {
    controlsStateRef.current.autoOrbit = autoOrbit;
  }, [autoOrbit]);

  useEffect(() => {
    controlsStateRef.current.layers = layers;
  }, [layers]);

  const applyPreset = (id: CameraPresetId) => {
    setPreset(id);
    const p = CAMERA_PRESETS.find((c) => c.id === id) || CAMERA_PRESETS[0];
    controlsStateRef.current.targetYaw = p.yaw;
    controlsStateRef.current.targetPitch = p.pitch;
    controlsStateRef.current.targetDistance = p.distance;
    controlsStateRef.current.targetLookAt.set(p.target[0], p.target[1], p.target[2]);
  };

  // Normalize live GSC data for GPU geometries (real live values; subtle calibrated floor when 0)
  const normalizedData = useMemo(() => {
    const days = dailyTrend.slice(-28);
    const maxImp = Math.max(1, ...days.map((d) => d.impressions));
    const maxClk = Math.max(1, ...days.map((d) => d.clicks));
    const hasTrend = days.some((d) => d.impressions > 0 || d.clicks > 0);

    const impNorm = days.map((d, i) =>
      hasTrend
        ? Math.max(0.06, d.impressions / maxImp)
        : 0.14 + 0.08 * Math.sin(i * 0.45)
    );
    const clkNorm = days.map((d, i) =>
      hasTrend
        ? Math.max(0.05, d.clicks / maxClk)
        : 0.09 + 0.05 * Math.cos(i * 0.55)
    );

    const queries = topQueries.slice(0, 8);
    const maxQImp = Math.max(1, ...queries.map((q) => q.impressions));
    const queryNorm = Array.from({ length: 8 }, (_, idx) => {
      const q = queries[idx];
      if (!q) return 0.12;
      return Math.max(0.16, q.impressions / maxQImp);
    });

    const specs = devicesBySpecialty.slice(0, 4);
    const maxSpecSig = Math.max(
      1,
      ...specs.map((s) => s.totalImpressions + s.totalClicks * 4)
    );
    const specNorm = Array.from({ length: 4 }, (_, idx) => {
      const sp = specs[idx];
      if (!sp) return 0.22;
      const sig = sp.totalImpressions + sp.totalClicks * 4;
      return sig > 0 ? Math.max(0.22, sig / maxSpecSig) : 0.2;
    });

    return { days, impNorm, clkNorm, queries, queryNorm, specs, specNorm, hasTrend };
  }, [dailyTrend, topQueries, devicesBySpecialty]);

  const dataRef = useRef(normalizedData);
  dataRef.current = normalizedData;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError('Przeglądarka nie udostępnia kontekstu WebGL2.');
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth || 800, container.clientHeight || 460);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030612, 0.026);

    const camera = new THREE.PerspectiveCamera(
      42,
      (container.clientWidth || 800) / (container.clientHeight || 460),
      0.1,
      120
    );

    // Studio Neon Lighting
    scene.add(new THREE.AmbientLight(0x88b4ff, 0.55));
    const cyanLight = new THREE.PointLight(0x00e5ff, 34, 34, 1.5);
    cyanLight.position.set(-7, 7, 5);
    scene.add(cyanLight);

    const magentaLight = new THREE.PointLight(0xff1e56, 30, 34, 1.5);
    magentaLight.position.set(7.5, 6.5, -3);
    scene.add(magentaLight);

    const violetLight = new THREE.PointLight(0x7c3aed, 22, 30, 1.6);
    violetLight.position.set(0, 8, -7);
    scene.add(violetLight);

    // Reflective Obsidian Telemetry Deck Floor + Calibrated Grid
    const floorGeom = new THREE.PlaneGeometry(28, 18);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x050a1b,
      roughness: 0.24,
      metalness: 0.72,
    });
    const floor = new THREE.Mesh(floorGeom, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    scene.add(floor);

    const grid = new THREE.GridHelper(24, 24, 0x00e5ff, 0x162b58);
    grid.position.y = 0.005;
    const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.32;
    });
    scene.add(grid);

    // Neon glass deck perimeter frame
    const frameEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(15.2, 0.12, 9.8));
    const frameLines = new THREE.LineSegments(
      frameEdges,
      new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.45 })
    );
    frameLines.position.y = 0.04;
    scene.add(frameLines);

    // Telemetry Ring Buffer (Float32Array outside React VDOM)
    const ringBuffer = new GscTelemetryRingBuffer(3, 28);
    ringBuffer.setSeriesTargets(0, normalizedData.impNorm);
    ringBuffer.setSeriesTargets(1, normalizedData.clkNorm);
    ringBuffer.setSeriesTargets(2, normalizedData.queryNorm);

    // =========================================================================
    // ZONE 1: Multi-Ribbon Spectral Surface (Custom GLSL Shaders)
    // =========================================================================
    const ribbonGroup = new THREE.Group();
    scene.add(ribbonGroup);

    const impRibbonMat = new THREE.ShaderMaterial({
      vertexShader: RIBBON_VERTEX_SHADER,
      fragmentShader: RIBBON_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uWaveAmp: { value: 0.14 },
        uColorLow: { value: new THREE.Color('#00e5ff') },
        uColorMid: { value: new THREE.Color('#7c3aed') },
        uColorHigh: { value: new THREE.Color('#ff1e56') },
        uAccent: { value: new THREE.Color('#f472b6') },
        uOpacity: { value: 0.72 },
      },
    });
    const impRibbonGeom = buildRibbonGeometry(normalizedData.impNorm, 13.4, -0.5, 3.2);
    const impRibbonMesh = new THREE.Mesh(impRibbonGeom, impRibbonMat);
    ribbonGroup.add(impRibbonMesh);

    const clkRibbonMat = new THREE.ShaderMaterial({
      vertexShader: RIBBON_VERTEX_SHADER,
      fragmentShader: RIBBON_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uWaveAmp: { value: 0.10 },
        uColorLow: { value: new THREE.Color('#67e8f9') },
        uColorMid: { value: new THREE.Color('#00e5ff') },
        uColorHigh: { value: new THREE.Color('#3b82f6') },
        uAccent: { value: new THREE.Color('#ffffff') },
        uOpacity: { value: 0.64 },
      },
    });
    const clkRibbonGeom = buildRibbonGeometry(normalizedData.clkNorm, 13.4, 0.7, 2.25);
    const clkRibbonMesh = new THREE.Mesh(clkRibbonGeom, clkRibbonMat);
    ribbonGroup.add(clkRibbonMesh);

    // =========================================================================
    // ZONE 2: Instanced Spectrum Bars (Single Draw Call per Bank, Zero-GC)
    // =========================================================================
    const barsGroup = new THREE.Group();
    scene.add(barsGroup);

    const barGeom = new THREE.BoxGeometry(0.32, 1, 0.32);
    barGeom.translate(0, 0.5, 0);

    // 2A: 28-Day Back Spectrum Wall (28 instances, 1 draw call!)
    const dayBarMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.18,
      metalness: 0.25,
      transmission: 0.18,
      emissive: 0x0a1c3f,
      emissiveIntensity: 0.65,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    });
    const dayBarsMesh = new THREE.InstancedMesh(barGeom, dayBarMat, 28);
    dayBarsMesh.name = 'dayBars';
    const tmpCol = new THREE.Color();
    for (let i = 0; i < 28; i++) {
      dayBarsMesh.setColorAt(i, sampleSpectrumColor(i / 27, tmpCol));
    }
    if (dayBarsMesh.instanceColor) dayBarsMesh.instanceColor.needsUpdate = true;
    barsGroup.add(dayBarsMesh);

    // 2B: Top 8 SEO Queries (Left Front Crimson-Magenta Towers, 1 draw call!)
    const queryBarGeom = new THREE.BoxGeometry(0.56, 1, 0.56);
    queryBarGeom.translate(0, 0.5, 0);
    const queryBarMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.16,
      metalness: 0.28,
      emissive: 0x3b0724,
      emissiveIntensity: 0.72,
      clearcoat: 1.0,
    });
    const queryBarsMesh = new THREE.InstancedMesh(queryBarGeom, queryBarMat, 8);
    queryBarsMesh.name = 'queryBars';
    for (let i = 0; i < 8; i++) {
      const c = new THREE.Color('#ff1e56').lerp(new THREE.Color('#ec4899'), i / 7);
      queryBarsMesh.setColorAt(i, c);
    }
    if (queryBarsMesh.instanceColor) queryBarsMesh.instanceColor.needsUpdate = true;
    barsGroup.add(queryBarsMesh);

    // =========================================================================
    // ZONE 3: Extruded Radial Rings (4 Sub-Specialties) & Particle Constellation
    // =========================================================================
    const orbitalsGroup = new THREE.Group();
    scene.add(orbitalsGroup);

    const specColors = [0x00e5ff, 0x3b82f6, 0xa855f7, 0xec4899];
    const specRingMeshes: THREE.Mesh[] = [];
    const specCoreMeshes: THREE.Mesh[] = [];
    const specBasePositions: Array<[number, number, number]> = [
      [1.8, 1.35, 2.75],
      [3.75, 1.55, 2.75],
      [5.7, 1.35, 2.75],
      [3.75, 1.75, 1.25],
    ];

    for (let i = 0; i < 4; i++) {
      const col = specColors[i];
      const [sx, sy, sz] = specBasePositions[i];

      // Pedestal glowing cylinder
      const pedGeom = new THREE.CylinderGeometry(0.46, 0.58, 0.18, 28);
      const pedMat = new THREE.MeshStandardMaterial({
        color: 0x0b1636,
        emissive: col,
        emissiveIntensity: 0.35,
        roughness: 0.2,
        metalness: 0.8,
      });
      const ped = new THREE.Mesh(pedGeom, pedMat);
      ped.position.set(sx, 0.09, sz);
      orbitalsGroup.add(ped);

      // Rotating 3D Torus Data Ring
      const torusGeom = new THREE.TorusGeometry(0.68, 0.105, 18, 48);
      const torusMat = new THREE.MeshPhysicalMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 0.82,
        roughness: 0.14,
        metalness: 0.35,
        clearcoat: 1.0,
      });
      const ring = new THREE.Mesh(torusGeom, torusMat);
      ring.position.set(sx, sy, sz);
      ring.userData = { specialtyIdx: i };
      orbitalsGroup.add(ring);
      specRingMeshes.push(ring);

      // Inner luminous icosahedron core
      const coreGeom = new THREE.IcosahedronGeometry(0.24, 1);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: col,
        emissiveIntensity: 1.15,
        roughness: 0.1,
        metalness: 0.2,
      });
      const core = new THREE.Mesh(coreGeom, coreMat);
      core.position.set(sx, sy, sz);
      core.userData = { specialtyIdx: i };
      orbitalsGroup.add(core);
      specCoreMeshes.push(core);
    }

    // Floating Holographic Particle Constellation (240 points)
    const particleCount = 240;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const pScales = new Float32Array(particleCount);
    const pColTmp = new THREE.Color();
    for (let i = 0; i < particleCount; i++) {
      // Deterministic golden-ratio spiral spread
      const angle = i * 2.39996;
      const radius = 1.6 + (i / particleCount) * 8.6;
      pPositions[i * 3 + 0] = Math.cos(angle) * radius;
      pPositions[i * 3 + 1] = 0.5 + ((i * 19.37) % 5.4);
      pPositions[i * 3 + 2] = Math.sin(angle) * (radius * 0.62);
      sampleSpectrumColor((i % 30) / 29, pColTmp);
      pColors[i * 3 + 0] = pColTmp.r;
      pColors[i * 3 + 1] = pColTmp.g;
      pColors[i * 3 + 2] = pColTmp.b;
      pScales[i] = 1.2 + (i % 5) * 0.55;
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    particleGeom.setAttribute('aColor', new THREE.BufferAttribute(pColors, 3));
    particleGeom.setAttribute('aScale', new THREE.BufferAttribute(pScales, 1));
    const particleMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
      },
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    scene.add(particles);

    // Interactive Hover Selector Beam
    const hoverRingGeom = new THREE.RingGeometry(0.32, 0.44, 32);
    hoverRingGeom.rotateX(-Math.PI / 2);
    const hoverRingMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
    });
    const hoverMarker = new THREE.Mesh(hoverRingGeom, hoverRingMat);
    hoverMarker.visible = false;
    hoverMarker.position.y = 0.06;
    scene.add(hoverMarker);

    // Camera Orbit State (smooth damped inertia)
    let curYaw = controlsStateRef.current.targetYaw;
    let curPitch = controlsStateRef.current.targetPitch;
    let curDistance = controlsStateRef.current.targetDistance;
    const curLookAt = controlsStateRef.current.targetLookAt.clone();

    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(-9, -9);
    let pointerInside = false;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
      renderer.domElement.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerInside = true;

      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      controlsStateRef.current.targetYaw -= dx * 0.0065;
      controlsStateRef.current.targetPitch = Math.max(
        0.16,
        Math.min(1.25, controlsStateRef.current.targetPitch + dy * 0.0055)
      );
    };
    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };
    const onPointerLeave = () => {
      pointerInside = false;
      hoverMarker.visible = false;
      setHovered(null);
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      controlsStateRef.current.targetDistance = Math.max(
        9.5,
        Math.min(26, controlsStateRef.current.targetDistance + e.deltaY * 0.012)
      );
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // True Offscreen + Tab-Hidden Auto-Pause (cancels requestAnimationFrame completely)
    let isVisible = true;
    let rafId = 0;
    let lastTime = performance.now();
    let frameCount = 0;
    let fpsAccumulator = 0;
    let lastRaycastAt = 0;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dummy = new THREE.Object3D();

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !document.hidden) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else if (isVisible) startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    function animate(now: number) {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(animate);

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const elapsed = now * 0.001;

      frameCount++;
      fpsAccumulator += dt;
      if (fpsAccumulator >= 0.65) {
        setFpsDisplay(Math.min(120, Math.round(frameCount / fpsAccumulator)));
        frameCount = 0;
        fpsAccumulator = 0;
      }

      // Sync ring buffer exponential damping
      ringBuffer.stepExponentialDamping(5.2, dt);

      const cs = controlsStateRef.current;
      ribbonGroup.visible = cs.layers.ribbons;
      barsGroup.visible = cs.layers.bars;
      orbitalsGroup.visible = cs.layers.orbitals;
      particles.visible = cs.layers.particles;

      if (cs.autoOrbit && !isDragging && !prefersReduced) {
        cs.targetYaw += dt * 0.14;
      }

      curYaw = THREE.MathUtils.damp(curYaw, cs.targetYaw, 5.5, dt);
      curPitch = THREE.MathUtils.damp(curPitch, cs.targetPitch, 5.5, dt);
      curDistance = THREE.MathUtils.damp(curDistance, cs.targetDistance, 5.5, dt);
      curLookAt.lerp(cs.targetLookAt, 1 - Math.exp(-5.5 * dt));

      camera.position.set(
        curLookAt.x + Math.sin(curYaw) * Math.cos(curPitch) * curDistance,
        curLookAt.y + Math.sin(curPitch) * curDistance,
        curLookAt.z + Math.cos(curYaw) * Math.cos(curPitch) * curDistance
      );
      camera.lookAt(curLookAt);

      // Update GLSL shader uniforms
      impRibbonMat.uniforms.uTime.value = prefersReduced ? 0 : elapsed;
      clkRibbonMat.uniforms.uTime.value = prefersReduced ? 0 : elapsed;
      particleMat.uniforms.uTime.value = prefersReduced ? 0 : elapsed;

      // Update InstancedMesh 28-Day Back Spectrum Bars (1 draw call!)
      for (let i = 0; i < 28; i++) {
        const val = ringBuffer.getValue(0, i);
        const pulse = prefersReduced ? 0 : Math.sin(elapsed * 2.1 + i * 0.35) * 0.05;
        const h = Math.max(0.18, 0.25 + val * 3.8 + pulse);
        dummy.position.set(-6.48 + i * 0.48, 0.02, -3.15);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, h, 1);
        dummy.updateMatrix();
        dayBarsMesh.setMatrixAt(i, dummy.matrix);
      }
      dayBarsMesh.instanceMatrix.needsUpdate = true;

      // Update InstancedMesh Top 8 SEO Query Prisms (1 draw call!)
      for (let i = 0; i < 8; i++) {
        const val = ringBuffer.getValue(2, i);
        const row = Math.floor(i / 4);
        const col = i % 4;
        const h = Math.max(0.24, 0.32 + val * 3.15);
        dummy.position.set(-5.8 + col * 1.18, 0.02, 1.55 + row * 1.45);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, h, 1);
        dummy.updateMatrix();
        queryBarsMesh.setMatrixAt(i, dummy.matrix);
      }
      queryBarsMesh.instanceMatrix.needsUpdate = true;

      // Animate 4 Specialty 3D Orbital Rings
      const dSpecs = dataRef.current.specNorm;
      for (let i = 0; i < 4; i++) {
        const ring = specRingMeshes[i];
        const core = specCoreMeshes[i];
        const sScale = 0.78 + (dSpecs[i] ?? 0.2) * 0.48;
        const bob = prefersReduced ? 0 : Math.sin(elapsed * 1.6 + i * 1.35) * 0.12;
        ring.position.y = specBasePositions[i][1] + bob;
        core.position.y = specBasePositions[i][1] + bob;
        ring.scale.setScalar(sScale);
        if (!prefersReduced) {
          ring.rotation.x = 0.65 + Math.sin(elapsed * 0.8 + i) * 0.28;
          ring.rotation.y = elapsed * (0.55 + i * 0.12);
          core.rotation.y = -elapsed * 1.1;
          core.rotation.z = elapsed * 0.7;
        }
      }

      // Throttled 3D Raycasting on Hover (max 20 Hz, zero overhead when not hovering)
      if (pointerInside && !isDragging && now - lastRaycastAt > 50) {
        lastRaycastAt = now;
        raycaster.setFromCamera(pointerNdc, camera);
        const targets: THREE.Object3D[] = [];
        if (barsGroup.visible) targets.push(dayBarsMesh, queryBarsMesh);
        if (orbitalsGroup.visible) targets.push(...specRingMeshes, ...specCoreMeshes);
        const hits = raycaster.intersectObjects(targets, false);
        const hit = hits[0];
        if (hit) {
          const d = dataRef.current;
          if (hit.object === dayBarsMesh && typeof hit.instanceId === 'number') {
            const pt = d.days[hit.instanceId];
            if (pt) {
              hoverMarker.visible = true;
              hoverMarker.position.set(-6.48 + hit.instanceId * 0.48, 0.06, -3.15);
              setHovered({
                kind: 'day',
                title: `Dzień ${pt.date}`,
                subtitle: `Wyświetlenia: ${pt.impressions} · CTR: ${pt.ctrPct}%`,
                metric: `${pt.clicks} kl. · poz. #${pt.position || '—'}`,
                accent: '#00e5ff',
              });
            }
          } else if (hit.object === queryBarsMesh && typeof hit.instanceId === 'number') {
            const q = d.queries[hit.instanceId];
            const row = Math.floor(hit.instanceId / 4);
            const col = hit.instanceId % 4;
            hoverMarker.visible = true;
            hoverMarker.position.set(-5.8 + col * 1.18, 0.06, 1.55 + row * 1.45);
            if (q) {
              setHovered({
                kind: 'query',
                title: `Zapytanie #${hit.instanceId + 1}: „${q.query}”`,
                subtitle: `Wyświetlenia: ${q.impressions} · CTR: ${q.ctrPct}%`,
                metric: `${q.clicks} kl. · poz. #${q.position}`,
                accent: '#ff1e56',
              });
            } else {
              setHovered({
                kind: 'query',
                title: `Slot zapytania SEO #${hit.instanceId + 1}`,
                subtitle: 'Oczekuje na kolejne frazy z Google Search Console',
                metric: '0 kl.',
                accent: '#ec4899',
              });
            }
          } else if (typeof hit.object.userData?.specialtyIdx === 'number') {
            const idx = hit.object.userData.specialtyIdx as number;
            const sp = d.specs[idx];
            hoverMarker.visible = true;
            hoverMarker.position.set(specBasePositions[idx][0], 0.06, specBasePositions[idx][2]);
            if (sp) {
              setHovered({
                kind: 'specialty',
                title: sp.label,
                subtitle: `Podspecjalizacja BM Clinic · Wyświetlenia: ${sp.totalImpressions}`,
                metric: `${sp.totalClicks} kliknięć`,
                accent: '#67e8f9',
              });
            }
          }
        } else {
          hoverMarker.visible = false;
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
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('wheel', onWheel);
      floorGeom.dispose();
      floorMat.dispose();
      frameEdges.dispose();
      impRibbonGeom.dispose();
      impRibbonMat.dispose();
      clkRibbonGeom.dispose();
      clkRibbonMat.dispose();
      barGeom.dispose();
      dayBarMat.dispose();
      queryBarGeom.dispose();
      queryBarMat.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      hoverRingGeom.dispose();
      hoverRingMat.dispose();
      specRingMeshes.forEach((m) => {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      });
      specCoreMeshes.forEach((m) => {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      });
      renderer.dispose();
    };
  }, [normalizedData]);

  return (
    <div className="gsc-neon-card relative overflow-hidden rounded-3xl p-4 sm:p-5 space-y-4">
      {/* Header & Camera Presets */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/45 bg-cyan-500/15 px-2.5 py-0.5 text-[11px] font-bold text-[#67e8f9]">
              <Box className="h-3.5 w-3.5 text-[#00e5ff]" />
              WebGL2 · Three.js · GLSL 3D
            </span>
            <h3 className="text-base font-semibold text-white">
              Interaktywna Scena 3D Czasu Rzeczywistego — Google Search Control
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-300">
            4 strefy z dokumentacji 3D: Wstęgi Spektralne GLSL (28 dni) · InstancedMesh Słupki (1 draw call) · 4 Pierścienie Podspecjalizacji · Konstelacja. Przeciągnij myszką, aby obracać; scroll przybliża; najedź na obiekt, aby odczytać dane.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {CAMERA_PRESETS.map((p) => (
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
            title="Włącz lub zatrzymaj płynny auto-obrót kamery"
          >
            {autoOrbit ? <Pause className="h-3 w-3 text-[#00e5ff]" /> : <Play className="h-3 w-3 text-[#00e5ff]" />}
            {autoOrbit ? 'Pauza' : 'Obrót'}
          </button>
          <button
            type="button"
            data-bm-no-3d="1"
            onClick={() => applyPreset('cockpit')}
            className="gsc-neon-btn inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer"
            title="Resetuj kamerę"
          >
            <RotateCcw className="h-3 w-3 text-[#ec4899]" />
          </button>
        </div>
      </div>

      {/* Real-Time WebGL2 Viewport with Semantic DOM Overlay HUD */}
      <div className="relative h-[430px] sm:h-[480px] w-full overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#030612] shadow-[inset_0_0_40px_rgba(0,229,255,0.10)]">
        {webglError ? (
          <div className="flex h-full items-center justify-center p-6 text-center text-xs text-slate-300">
            {webglError}
          </div>
        ) : (
          <div ref={containerRef} className="h-full w-full" />
        )}

        {/* Top-Left Live Telemetry HUD Badge */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-2">
          <div className="rounded-xl border border-cyan-400/30 bg-[#040818]/85 px-3 py-1.5 backdrop-blur-md text-[11px] font-mono text-slate-200 shadow-lg">
            <span className="text-[#00e5ff] font-bold">{totalClicks}</span> kl. ·{' '}
            <span className="text-[#60a5fa] font-bold">{totalImpressions}</span> wyśw. ·{' '}
            CTR <span className="text-[#f472b6] font-bold">{avgCtrPct}%</span> ·{' '}
            poz. <span className="text-white font-bold">#{avgPosition || '—'}</span> ·{' '}
            ZL 28d: <span className="text-emerald-300 font-bold">{confirmedVisits28d}</span>
          </div>
          <div className="rounded-xl border border-emerald-400/30 bg-[#040818]/85 px-2.5 py-1.5 backdrop-blur-md text-[10px] font-mono text-emerald-300">
            GPU WebGL2 · {fpsDisplay} FPS
          </div>
        </div>

        {/* Top-Right Interactive Raycaster Hover Readout */}
        <div className="pointer-events-none absolute right-3 top-3 max-w-xs">
          {hovered ? (
            <div
              className="rounded-xl border bg-[#040818]/92 px-3.5 py-2 backdrop-blur-md text-xs shadow-2xl"
              style={{ borderColor: `${hovered.accent}88` }}
            >
              <div className="font-semibold text-white truncate">{hovered.title}</div>
              <div className="mt-0.5 text-[11px] text-slate-300">{hovered.subtitle}</div>
              <div className="mt-1 font-mono text-[11px] font-bold" style={{ color: hovered.accent }}>
                {hovered.metric}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-cyan-400/20 bg-[#040818]/75 px-3 py-1.5 backdrop-blur-md text-[11px] text-slate-400">
              <Sparkles className="mr-1 inline h-3 w-3 text-[#00e5ff]" />
              Najedź na słupek lub pierścień 3D
            </div>
          )}
        </div>

        {/* Bottom-Left Zone Legend & Layer Toggles */}
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { key: 'ribbons', label: 'Fale GLSL', color: '#00e5ff' },
                { key: 'bars', label: 'Słupki Instanced', color: '#ff1e56' },
                { key: 'orbitals', label: 'Pierścienie 3D', color: '#a855f7' },
                { key: 'particles', label: 'Konstelacja', color: '#3b82f6' },
              ] as const
            ).map((item) => {
              const active = layers[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  data-bm-no-3d="1"
                  onClick={() => setLayers((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                    active ? 'gsc-neon-btn text-white' : 'border border-white/10 bg-[#040818]/70 text-slate-500'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      background: active ? item.color : '#475569',
                      boxShadow: active ? `0 0 8px ${item.color}` : 'none',
                    }}
                  />
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="pointer-events-none hidden sm:flex items-center gap-2 rounded-full border border-cyan-400/20 bg-[#040818]/80 px-3 py-1 text-[10px] font-mono text-slate-300">
            <Layers className="h-3 w-3 text-[#00e5ff]" />
            <span>Tył: 28 dni · Lewa: Top 8 Fraz · Prawa: 4 Podspecjalizacje</span>
          </div>
        </div>
      </div>
    </div>
  );
}
