import * as THREE from 'three';

export const SPECTRUM_HEX = [
  new THREE.Color('#00e5ff'),
  new THREE.Color('#2563eb'),
  new THREE.Color('#7c3aed'),
  new THREE.Color('#ec4899'),
  new THREE.Color('#ff1e56'),
];

export function sampleSpectrumColor(t: number, target: THREE.Color): THREE.Color {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (SPECTRUM_HEX.length - 1);
  const idx = Math.min(SPECTRUM_HEX.length - 2, Math.floor(scaled));
  const frac = scaled - idx;
  return target.copy(SPECTRUM_HEX[idx]).lerp(SPECTRUM_HEX[idx + 1], frac);
}

export const RIBBON_VERTEX_SHADER = /* glsl */ `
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
    pos.z += cos(pos.x * 0.38 - uTime * 1.1) * (uWaveAmp * 0.42) * uv.y;
    vElevation = pos.y;

    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vNormalDir = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const RIBBON_FRAGMENT_SHADER = /* glsl */ `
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

export const PARTICLE_VERTEX_SHADER = /* glsl */ `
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

export const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float halo = pow(1.0 - dist * 2.0, 2.2);
    gl_FragColor = vec4(vColor + vec3(halo * 0.45), halo * vAlpha);
  }
`;

export function buildRibbonGeometry(
  values: number[],
  width: number,
  zOffset: number,
  maxHeight: number,
  segments = 72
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

    const exactIdx = u * (n - 1);
    const i0 = Math.floor(exactIdx);
    const i1 = Math.min(n - 1, i0 + 1);
    const f = exactIdx - i0;
    const smoothF = (1 - Math.cos(f * Math.PI)) * 0.5;
    const vNorm = (values[i0] ?? 0) * (1 - smoothF) + (values[i1] ?? 0) * smoothF;
    const h = 0.2 + vNorm * maxHeight;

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

/**
 * Updates top-crest Y positions of an existing ribbon BufferGeometry in-place (zero GPU reallocation).
 */
export function updateRibbonGeometryHeights(
  geom: THREE.BufferGeometry,
  values: number[],
  maxHeight: number,
  segments = 64
): void {
  const posAttr = geom.getAttribute('position') as THREE.BufferAttribute | undefined;
  if (!posAttr) return;
  const n = Math.max(1, values.length);
  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    const exactIdx = u * (n - 1);
    const i0 = Math.floor(exactIdx);
    const i1 = Math.min(n - 1, i0 + 1);
    const f = exactIdx - i0;
    const smoothF = (1 - Math.cos(f * Math.PI)) * 0.5;
    const vNorm = (values[i0] ?? 0) * (1 - smoothF) + (values[i1] ?? 0) * smoothF;
    const h = 0.2 + vNorm * maxHeight;
    const vTop = i * 2 + 1;
    posAttr.setY(vTop, h);
  }
  posAttr.needsUpdate = true;
  geom.computeVertexNormals();
}

export function createRibbonShaderMaterial(opts: {
  colorLow: string;
  colorMid: string;
  colorHigh: string;
  accent?: string;
  opacity?: number;
  waveAmp?: number;
}): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: RIBBON_VERTEX_SHADER,
    fragmentShader: RIBBON_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uWaveAmp: { value: opts.waveAmp ?? 0.11 },
      uColorLow: { value: new THREE.Color(opts.colorLow) },
      uColorMid: { value: new THREE.Color(opts.colorMid) },
      uColorHigh: { value: new THREE.Color(opts.colorHigh) },
      uAccent: { value: new THREE.Color(opts.accent ?? '#ffffff') },
      uOpacity: { value: opts.opacity ?? 0.68 },
    },
  });
}

export function createStudioDeckAndParticles(
  scene: THREE.Scene,
  dpr: number,
  options?: { deckWidth?: number; deckDepth?: number; particleCount?: number; frameColor?: number }
): {
  particleMat: THREE.ShaderMaterial;
  particles: THREE.Points;
  dispose: () => void;
} {
  const deckW = options?.deckWidth ?? 15.6;
  const deckD = options?.deckDepth ?? 10.4;
  const count = options?.particleCount ?? 180;

  scene.add(new THREE.AmbientLight(0x8bb8ff, 0.58));

  const cyanLight = new THREE.PointLight(0x00e5ff, 34, 38, 1.45);
  cyanLight.position.set(-7.5, 7.5, 5.5);
  scene.add(cyanLight);

  const magentaLight = new THREE.PointLight(0xff1e56, 30, 38, 1.45);
  magentaLight.position.set(7.5, 6.8, -3.5);
  scene.add(magentaLight);

  const violetLight = new THREE.PointLight(0x7c3aed, 22, 34, 1.55);
  violetLight.position.set(0, 8.5, -7);
  scene.add(violetLight);

  const floorGeom = new THREE.PlaneGeometry(30, 22);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x050a1b,
    roughness: 0.24,
    metalness: 0.72,
  });
  const floor = new THREE.Mesh(floorGeom, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.02;
  scene.add(floor);

  const grid = new THREE.GridHelper(26, 26, 0x00e5ff, 0x162b58);
  grid.position.y = 0.005;
  const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
  gridMats.forEach((m) => {
    m.transparent = true;
    m.opacity = 0.28;
  });
  scene.add(grid);

  const frameEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(deckW, 0.12, deckD));
  const frameMat = new THREE.LineBasicMaterial({
    color: options?.frameColor ?? 0x00e5ff,
    transparent: true,
    opacity: 0.44,
  });
  const frameLines = new THREE.LineSegments(frameEdges, frameMat);
  frameLines.position.y = 0.04;
  scene.add(frameLines);

  const pPositions = new Float32Array(count * 3);
  const pColors = new Float32Array(count * 3);
  const pScales = new Float32Array(count);
  const tmp = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const angle = i * 2.39996;
    const radius = 1.4 + (i / count) * 9.0;
    pPositions[i * 3 + 0] = Math.cos(angle) * radius;
    pPositions[i * 3 + 1] = 0.45 + ((i * 19.37) % 5.6);
    pPositions[i * 3 + 2] = Math.sin(angle) * (radius * 0.65);
    sampleSpectrumColor((i % 28) / 27, tmp);
    pColors[i * 3 + 0] = tmp.r;
    pColors[i * 3 + 1] = tmp.g;
    pColors[i * 3 + 2] = tmp.b;
    pScales[i] = 1.1 + (i % 5) * 0.5;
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

  return {
    particleMat,
    particles,
    dispose: () => {
      floorGeom.dispose();
      floorMat.dispose();
      frameEdges.dispose();
      frameMat.dispose();
      particleGeom.dispose();
      particleMat.dispose();
    },
  };
}
