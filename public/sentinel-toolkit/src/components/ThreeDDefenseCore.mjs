import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useEffect = __vite__cjsImport1_react["useEffect"]; const useRef = __vite__cjsImport1_react["useRef"]; const useState = __vite__cjsImport1_react["useState"];
import * as THREE from "/sentinel-toolkit/vendor/three.js";
import {
  RotateCw,
  Zap,
  Layers,
  ShieldCheck,
  Volume2,
  VolumeX
} from "/sentinel-toolkit/vendor/lucide-react.js";
export const ThreeDDefenseCore = ({ className = "" }) => {
  const mountRef = useRef(null);
  const [wireframeMode, setWireframeMode] = useState(false);
  const [rotationSpeed, setRotationSpeed] = useState("normal");
  const [coreStatus, setCoreStatus] = useState("OPTIMAL");
  const [activeIlluminatedRing, setActiveIlluminatedRing] = useState(null);
  const [fps, setFps] = useState(60);
  const [teslaCoilActive, setTeslaCoilActive] = useState(true);
  const [teslaVoltageKV, setTeslaVoltageKV] = useState(750);
  const [teslaDischargeMode, setTeslaDischargeMode] = useState("continuous");
  const [plasmaMode, setPlasmaMode] = useState("vortex");
  const [particleCount, setParticleCount] = useState(280);
  const [totalCollisions, setTotalCollisions] = useState(0);
  const [collisionsPerSec, setCollisionsPerSec] = useState(0);
  const [audioFeedback, setAudioFeedback] = useState(true);
  const [selectedProcessId, setSelectedProcessId] = useState("proc-gnida");
  const [elasticity, setElasticity] = useState(0.85);
  const playSoundRef = useRef({
    collision: () => {
    },
    teslaArc: () => {
    }
  });
  useEffect(() => {
    let audioCtx = null;
    let lastSoundTime = 0;
    let lastTeslaSoundTime = 0;
    const getAudioCtx = () => {
      if (!audioCtx || audioCtx.state === "suspended") {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          audioCtx = new AudioCtx();
        }
      }
      return audioCtx;
    };
    playSoundRef.current.collision = (pitchMultiplier = 1) => {
      if (!audioFeedback || typeof window === "undefined") return;
      const now = performance.now();
      if (now - lastSoundTime < 40) return;
      lastSoundTime = now;
      try {
        const ctx = getAudioCtx();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        const baseFreq = 950 * pitchMultiplier + Math.random() * 200;
        osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.35, ctx.currentTime + 0.05);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(1e-3, ctx.currentTime + 0.05);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      } catch {
      }
    };
    playSoundRef.current.teslaArc = () => {
      if (!audioFeedback || typeof window === "undefined") return;
      const now = performance.now();
      if (now - lastTeslaSoundTime < 180) return;
      lastTeslaSoundTime = now;
      try {
        const ctx = getAudioCtx();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(140, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(80, ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(1e-3, ctx.currentTime + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.12);
      } catch {
      }
    };
    return () => {
      if (audioCtx) {
        audioCtx.close();
      }
    };
  }, [audioFeedback]);
  const processesRef = useRef([
    {
      id: "proc-gnida",
      name: "gnida_overlay.exe",
      type: "hostile",
      pid: 6612,
      radius: 0.9,
      color: 15680580,
      emissive: 10033947,
      position: new THREE.Vector3(4.2, 0.5, 0),
      baseOrbitRadius: 4.2,
      orbitSpeed: 0.012,
      orbitAngle: 0,
      integrity: 42,
      collisionsCount: 0,
      lastHitTime: 0
    },
    {
      id: "proc-winlogon",
      name: "winlogon.exe",
      type: "system",
      pid: 492,
      radius: 0.75,
      color: 1096065,
      emissive: 417606,
      position: new THREE.Vector3(-4.5, 1.2, 0),
      baseOrbitRadius: 4.5,
      orbitSpeed: -8e-3,
      orbitAngle: Math.PI * 0.8,
      integrity: 99.8,
      collisionsCount: 0,
      lastHitTime: 0
    },
    {
      id: "proc-svchost",
      name: "svchost.exe [DcomLaunch]",
      type: "system",
      pid: 884,
      radius: 0.65,
      color: 440020,
      emissive: 1400437,
      position: new THREE.Vector3(0, -3.8, 2.5),
      baseOrbitRadius: 4,
      orbitSpeed: 0.015,
      orbitAngle: Math.PI * 1.5,
      integrity: 98.4,
      collisionsCount: 0,
      lastHitTime: 0
    },
    {
      id: "proc-csrss",
      name: "csrss.exe [Win32 Subsystem]",
      type: "system",
      pid: 540,
      radius: 0.7,
      color: 9133302,
      emissive: 5972406,
      position: new THREE.Vector3(-2.8, -1.8, -3.2),
      baseOrbitRadius: 4.6,
      orbitSpeed: -0.011,
      orbitAngle: Math.PI * 0.3,
      integrity: 100,
      collisionsCount: 0,
      lastHitTime: 0
    },
    {
      id: "proc-driver",
      name: "dxgkrnl.sys [WDDM 3D Driver]",
      type: "driver",
      pid: 4,
      radius: 0.8,
      color: 16096779,
      emissive: 9584654,
      position: new THREE.Vector3(3.5, -2.2, -2.5),
      baseOrbitRadius: 4.8,
      orbitSpeed: 9e-3,
      orbitAngle: Math.PI * 1.1,
      integrity: 96.5,
      collisionsCount: 0,
      lastHitTime: 0
    }
  ]);
  const [processesState, setProcessesState] = useState(processesRef.current);
  const sceneObjectsRef = useRef({ impactRings: [] });
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 450;
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(132631, 0.022);
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1e3);
    camera.position.set(0, 4.8, 12.5);
    camera.lookAt(0, 0, 0);
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    const ambientLight = new THREE.AmbientLight(3718648, 0.85);
    scene.add(ambientLight);
    const pointLightWhite = new THREE.PointLight(16777215, 5, 30);
    pointLightWhite.position.set(0, 2.5, 0);
    scene.add(pointLightWhite);
    const pointLightCyan = new THREE.PointLight(61695, 3.5, 35);
    pointLightCyan.position.set(5, 6, 5);
    scene.add(pointLightCyan);
    const pointLightViolet = new THREE.PointLight(11032055, 4, 35);
    pointLightViolet.position.set(-5, -6, -5);
    scene.add(pointLightViolet);
    const teslaGroup = new THREE.Group();
    scene.add(teslaGroup);
    const baseGeo = new THREE.CylinderGeometry(1.4, 1.6, 0.35, 32);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 3359061,
      metalness: 0.9,
      roughness: 0.25,
      wireframe: wireframeMode
    });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.y = -2.2;
    teslaGroup.add(baseMesh);
    const primGeo = new THREE.CylinderGeometry(1.25, 1.45, 0.7, 32, 1, true);
    const primMat = new THREE.MeshStandardMaterial({
      color: 11817737,
      emissive: 7877903,
      emissiveIntensity: 0.8,
      metalness: 0.95,
      roughness: 0.2,
      wireframe: true
    });
    const primMesh = new THREE.Mesh(primGeo, primMat);
    primMesh.position.y = -1.75;
    teslaGroup.add(primMesh);
    const secGeo = new THREE.CylinderGeometry(0.55, 0.55, 3.2, 32);
    const secMat = new THREE.MeshStandardMaterial({
      color: 14251782,
      emissive: 9584654,
      emissiveIntensity: 0.9,
      metalness: 0.9,
      roughness: 0.15,
      wireframe: wireframeMode
    });
    const secMesh = new THREE.Mesh(secGeo, secMat);
    secMesh.position.y = 0.1;
    teslaGroup.add(secMesh);
    const toroidGeo = new THREE.TorusGeometry(1.2, 0.38, 24, 64);
    const toroidMat = new THREE.MeshStandardMaterial({
      color: 16317180,
      emissive: 3718648,
      emissiveIntensity: 0.95,
      metalness: 0.98,
      roughness: 0.1,
      wireframe: wireframeMode
    });
    const toroidMesh = new THREE.Mesh(toroidGeo, toroidMat);
    toroidMesh.rotation.x = Math.PI / 2;
    toroidMesh.position.y = 1.8;
    teslaGroup.add(toroidMesh);
    const tipGeo = new THREE.SphereGeometry(0.28, 16, 16);
    const tipMat = new THREE.MeshBasicMaterial({ color: 16777215 });
    const tipMesh = new THREE.Mesh(tipGeo, tipMat);
    tipMesh.position.y = 1.9;
    teslaGroup.add(tipMesh);
    const maxLightningSegments = 80;
    const lightningPositions = new Float32Array(maxLightningSegments * 6);
    const lightningColors = new Float32Array(maxLightningSegments * 6);
    const lightningGeom = new THREE.BufferGeometry();
    lightningGeom.setAttribute("position", new THREE.BufferAttribute(lightningPositions, 3));
    lightningGeom.setAttribute("color", new THREE.BufferAttribute(lightningColors, 3));
    const lightningMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      linewidth: 2
    });
    const lightningLines = new THREE.LineSegments(lightningGeom, lightningMat);
    scene.add(lightningLines);
    const processMeshesGroup = new THREE.Group();
    scene.add(processMeshesGroup);
    processesRef.current.forEach((proc) => {
      let geom;
      if (proc.type === "hostile") {
        geom = new THREE.OctahedronGeometry(proc.radius, 0);
      } else if (proc.type === "system") {
        geom = new THREE.DodecahedronGeometry(proc.radius, 1);
      } else {
        geom = new THREE.BoxGeometry(proc.radius * 1.4, proc.radius * 1.4, proc.radius * 1.4);
      }
      const mat = new THREE.MeshStandardMaterial({
        color: proc.color,
        emissive: proc.emissive,
        emissiveIntensity: 0.9,
        roughness: 0.3,
        metalness: 0.7,
        wireframe: wireframeMode
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.copy(proc.position);
      processMeshesGroup.add(mesh);
      proc.mesh = mesh;
      const glowGeom = new THREE.SphereGeometry(proc.radius * 1.25, 16, 16);
      const glowMat = new THREE.MeshBasicMaterial({
        color: proc.color,
        transparent: true,
        opacity: 0.25,
        wireframe: true
      });
      const glowMesh = new THREE.Mesh(glowGeom, glowMat);
      mesh.add(glowMesh);
      proc.glowMesh = glowMesh;
    });
    const count = particleCount;
    const particlePositions = new Float32Array(count * 3);
    const particleColors = new Float32Array(count * 3);
    const particleVelocities = [];
    const particleLifespans = [];
    const particleOriginalRadii = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const elev = (Math.random() - 0.5) * Math.PI;
      const dist = 1.9 + Math.random() * 4.2;
      const px = dist * Math.cos(elev) * Math.cos(angle);
      const py = dist * Math.sin(elev);
      const pz = dist * Math.cos(elev) * Math.sin(angle);
      particlePositions[i * 3] = px;
      particlePositions[i * 3 + 1] = py;
      particlePositions[i * 3 + 2] = pz;
      const speed = 0.04 + Math.random() * 0.05;
      const vx = -Math.sin(angle) * speed + (Math.random() - 0.5) * 0.02;
      const vy = (Math.random() - 0.5) * 0.03;
      const vz = Math.cos(angle) * speed + (Math.random() - 0.5) * 0.02;
      particleVelocities.push(new THREE.Vector3(vx, vy, vz));
      particleLifespans.push(Math.random() * 100);
      particleOriginalRadii.push(dist);
      const seed = Math.random();
      if (seed < 0.35) {
        particleColors[i * 3] = 1;
        particleColors[i * 3 + 1] = 1;
        particleColors[i * 3 + 2] = 1;
      } else if (seed < 0.7) {
        particleColors[i * 3] = 0.22;
        particleColors[i * 3 + 1] = 0.74;
        particleColors[i * 3 + 2] = 0.97;
      } else {
        particleColors[i * 3] = 0.66;
        particleColors[i * 3 + 1] = 0.33;
        particleColors[i * 3 + 2] = 0.97;
      }
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    particleGeom.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending
    });
    const particlesPoints = new THREE.Points(particleGeom, particleMat);
    scene.add(particlesPoints);
    const impactRings = [];
    const impactRingGeom = new THREE.RingGeometry(0.1, 0.18, 24);
    const createImpactShockwave = (position, color) => {
      const impactMat = new THREE.MeshBasicMaterial({
        color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.95
      });
      const ringMesh = new THREE.Mesh(impactRingGeom, impactMat);
      ringMesh.position.copy(position);
      ringMesh.lookAt(camera.position);
      scene.add(ringMesh);
      impactRings.push({ mesh: ringMesh, life: 0, maxLife: 20 });
    };
    sceneObjectsRef.current = {
      scene,
      camera,
      renderer,
      teslaCoilGroup: teslaGroup,
      teslaToroidMesh: toroidMesh,
      lightningLines,
      impactRings
    };
    let animationFrameId;
    let clock = new THREE.Clock();
    let frameCount = 0;
    let lastFpsUpdate = performance.now();
    let collisionsInSecond = 0;
    let lastCollisionSecTime = performance.now();
    const pPos = new THREE.Vector3();
    const hitNormal = new THREE.Vector3();
    const toroidTopPos = new THREE.Vector3(0, 1.8, 0);
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();
      const mult = rotationSpeed === "fast" ? 2.2 : rotationSpeed === "slow" ? 0.45 : 1;
      if (toroidMesh) {
        toroidMesh.rotation.z += 0.02 * mult;
        const toroidPulse = 0.8 + Math.sin(elapsed * 8) * 0.3;
        toroidMesh.material.emissiveIntensity = toroidPulse;
      }
      processesRef.current.forEach((proc) => {
        proc.orbitAngle += proc.orbitSpeed * mult;
        const r = proc.baseOrbitRadius;
        const px = r * Math.cos(proc.orbitAngle);
        const pz = r * Math.sin(proc.orbitAngle) * 0.85;
        const py = Math.sin(elapsed * 1.5 + proc.orbitAngle * 2) * 0.8;
        proc.position.set(px, py, pz);
        if (proc.mesh) {
          proc.mesh.position.copy(proc.position);
          proc.mesh.rotation.y += 0.02 * mult;
          proc.mesh.rotation.x += 0.01 * mult;
          const timeSinceHit = performance.now() - proc.lastHitTime;
          if (timeSinceHit < 300) {
            const hitFactor = 1 - timeSinceHit / 300;
            proc.mesh.material.emissiveIntensity = 1 + hitFactor * 2.5;
            if (proc.glowMesh) {
              const scale = 1.25 + hitFactor * 0.35;
              proc.glowMesh.scale.set(scale, scale, scale);
              proc.glowMesh.material.opacity = 0.3 + hitFactor * 0.5;
            }
          } else {
            proc.mesh.material.emissiveIntensity = 0.8;
            if (proc.glowMesh) {
              proc.glowMesh.scale.set(1.25, 1.25, 1.25);
              proc.glowMesh.material.opacity = 0.25;
            }
          }
        }
      });
      if (teslaCoilActive && lightningLines) {
        const lPosAttr = lightningGeom.getAttribute("position");
        const lColAttr = lightningGeom.getAttribute("color");
        const lPosArr = lPosAttr.array;
        const lColArr = lColAttr.array;
        const targetProc = processesRef.current.find((p) => p.id === selectedProcessId) || processesRef.current[0];
        const targetPoint = targetProc.position;
        let arcIndex = 0;
        const activeArcs = teslaDischargeMode === "overdrive" ? 6 : teslaDischargeMode === "pulse" ? 2 : 4;
        for (let a = 0; a < activeArcs; a++) {
          let currX = toroidTopPos.x + (Math.random() - 0.5) * 0.4;
          let currY = toroidTopPos.y + 0.1;
          let currZ = toroidTopPos.z + (Math.random() - 0.5) * 0.4;
          const steps = 6;
          for (let s = 0; s < steps; s++) {
            if (arcIndex >= maxLightningSegments) break;
            const t = (s + 1) / steps;
            const destX = THREE.MathUtils.lerp(toroidTopPos.x, targetPoint.x, t) + (Math.random() - 0.5) * 0.6;
            const destY = THREE.MathUtils.lerp(toroidTopPos.y, targetPoint.y, t) + (Math.random() - 0.5) * 0.6;
            const destZ = THREE.MathUtils.lerp(toroidTopPos.z, targetPoint.z, t) + (Math.random() - 0.5) * 0.6;
            const baseIdx = arcIndex * 6;
            lPosArr[baseIdx] = currX;
            lPosArr[baseIdx + 1] = currY;
            lPosArr[baseIdx + 2] = currZ;
            lPosArr[baseIdx + 3] = destX;
            lPosArr[baseIdx + 4] = destY;
            lPosArr[baseIdx + 5] = destZ;
            const isWhite = Math.random() < 0.4;
            lColArr[baseIdx] = isWhite ? 1 : 0.22;
            lColArr[baseIdx + 1] = isWhite ? 1 : 0.74;
            lColArr[baseIdx + 2] = 1;
            lColArr[baseIdx + 3] = isWhite ? 1 : 0.66;
            lColArr[baseIdx + 4] = isWhite ? 1 : 0.33;
            lColArr[baseIdx + 5] = 1;
            currX = destX;
            currY = destY;
            currZ = destZ;
            arcIndex++;
          }
        }
        for (let rem = arcIndex * 6; rem < lPosArr.length; rem++) {
          lPosArr[rem] = 0;
          lColArr[rem] = 0;
        }
        lPosAttr.needsUpdate = true;
        lColAttr.needsUpdate = true;
        lightningLines.visible = true;
        if (Math.random() < 0.12 && playSoundRef.current.teslaArc) {
          playSoundRef.current.teslaArc();
        }
      } else if (lightningLines) {
        lightningLines.visible = false;
      }
      const posAttr = particleGeom.getAttribute("position");
      const colAttr = particleGeom.getAttribute("color");
      const positionsArr = posAttr.array;
      const colorsArr = colAttr.array;
      for (let i = 0; i < count; i++) {
        let px = positionsArr[i * 3];
        let py = positionsArr[i * 3 + 1];
        let pz = positionsArr[i * 3 + 2];
        const vel = particleVelocities[i];
        if (plasmaMode === "vortex") {
          const curDist = Math.sqrt(px * px + pz * pz);
          const targetDist = particleOriginalRadii[i];
          const distDiff = targetDist - curDist;
          vel.x += -pz / (curDist + 0.1) * 2e-3 * mult;
          vel.z += px / (curDist + 0.1) * 2e-3 * mult;
          vel.x += px / (curDist + 0.1) * distDiff * 1e-3;
          vel.z += pz / (curDist + 0.1) * distDiff * 1e-3;
          vel.y += -py * 2e-3;
        } else if (plasmaMode === "cyclotron") {
          vel.x += -py * 0.015 * mult;
          vel.y += px * 0.015 * mult;
        } else if (plasmaMode === "storm") {
          vel.x += (Math.random() - 0.5) * 0.015;
          vel.y += (Math.random() - 0.5) * 0.015;
          vel.z += (Math.random() - 0.5) * 0.015;
        }
        px += vel.x;
        py += vel.y;
        pz += vel.z;
        pPos.set(px, py, pz);
        for (let pIdx = 0; pIdx < processesRef.current.length; pIdx++) {
          const proc = processesRef.current[pIdx];
          const collisionRadius = proc.radius * 1.15;
          const distSq = pPos.distanceToSquared(proc.position);
          if (distSq < collisionRadius * collisionRadius) {
            const dist = Math.sqrt(distSq);
            if (dist > 1e-3) {
              hitNormal.subVectors(pPos, proc.position).normalize();
            } else {
              hitNormal.set(0, 1, 0);
            }
            const dot = vel.dot(hitNormal);
            if (dot < 0) {
              vel.sub(hitNormal.clone().multiplyScalar((1 + elasticity) * dot));
              vel.x += (Math.random() - 0.5) * 0.02;
              vel.y += (Math.random() - 0.5) * 0.02;
              vel.z += (Math.random() - 0.5) * 0.02;
            }
            pPos.copy(proc.position).add(hitNormal.multiplyScalar(collisionRadius + 0.05));
            px = pPos.x;
            py = pPos.y;
            pz = pPos.z;
            colorsArr[i * 3] = 1;
            colorsArr[i * 3 + 1] = 0.9;
            colorsArr[i * 3 + 2] = 0.3;
            proc.collisionsCount += 1;
            proc.lastHitTime = performance.now();
            collisionsInSecond++;
            setTotalCollisions((prev) => prev + 1);
            if (proc.type === "hostile") {
              proc.integrity = Math.max(0, +(proc.integrity - 0.04).toFixed(1));
              if (proc.integrity === 0) {
                proc.integrity = 100;
              }
            }
            if (Math.random() < 0.25) {
              createImpactShockwave(pPos, proc.color);
            }
            if (playSoundRef.current.collision) {
              playSoundRef.current.collision(proc.type === "hostile" ? 1.4 : 0.9);
            }
            break;
          }
        }
        if (Math.abs(px) < 0.9 && Math.abs(pz) < 0.9 && py > -2.2 && py < 2.2) {
          vel.x = -vel.x * elasticity;
          vel.z = -vel.z * elasticity;
          px += vel.x * 0.1;
          pz += vel.z * 0.1;
        }
        const coreDistSq = px * px + py * py + pz * pz;
        if (coreDistSq > 50) {
          px = (Math.random() - 0.5) * 3;
          py = (Math.random() - 0.5) * 3;
          pz = (Math.random() - 0.5) * 3;
          vel.set((Math.random() - 0.5) * 0.04, (Math.random() - 0.5) * 0.04, (Math.random() - 0.5) * 0.04);
        }
        colorsArr[i * 3] = THREE.MathUtils.lerp(colorsArr[i * 3], 0.22, 0.02);
        colorsArr[i * 3 + 1] = THREE.MathUtils.lerp(colorsArr[i * 3 + 1], 0.74, 0.02);
        colorsArr[i * 3 + 2] = THREE.MathUtils.lerp(colorsArr[i * 3 + 2], 0.97, 0.02);
        positionsArr[i * 3] = px;
        positionsArr[i * 3 + 1] = py;
        positionsArr[i * 3 + 2] = pz;
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
      for (let sIdx = impactRings.length - 1; sIdx >= 0; sIdx--) {
        const item = impactRings[sIdx];
        item.life++;
        const progress = item.life / item.maxLife;
        const scale = 1 + progress * 2.8;
        item.mesh.scale.set(scale, scale, scale);
        item.mesh.material.opacity = 0.95 * (1 - progress);
        if (item.life >= item.maxLife) {
          scene.remove(item.mesh);
          item.mesh.geometry.dispose();
          item.mesh.material.dispose();
          impactRings.splice(sIdx, 1);
        }
      }
      renderer.render(scene, camera);
      frameCount++;
      const now = performance.now();
      if (now - lastFpsUpdate >= 1e3) {
        setFps(Math.round(frameCount * 1e3 / (now - lastFpsUpdate)));
        frameCount = 0;
        lastFpsUpdate = now;
      }
      if (now - lastCollisionSecTime >= 1e3) {
        setCollisionsPerSec(collisionsInSecond);
        collisionsInSecond = 0;
        lastCollisionSecTime = now;
        setProcessesState([...processesRef.current]);
      }
    };
    animate();
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      baseGeo.dispose();
      baseMat.dispose();
      primGeo.dispose();
      primMat.dispose();
      secGeo.dispose();
      secMat.dispose();
      toroidGeo.dispose();
      toroidMat.dispose();
      tipGeo.dispose();
      tipMat.dispose();
      lightningGeom.dispose();
      lightningMat.dispose();
      processMeshesGroup.children.forEach((c) => {
        const m = c;
        if (m.geometry) m.geometry.dispose();
        if (m.material) m.material.dispose();
      });
      particleGeom.dispose();
      particleMat.dispose();
      impactRings.forEach((item) => {
        scene.remove(item.mesh);
        item.mesh.geometry.dispose();
        item.mesh.material.dispose();
      });
      renderer.dispose();
      if (container) {
        container.innerHTML = "";
      }
    };
  }, [wireframeMode, rotationSpeed, plasmaMode, particleCount, elasticity, teslaCoilActive, teslaDischargeMode]);
  const firePlasmaDischargeAtTarget = () => {
    setCoreStatus("TESLA_DISCHARGE");
    const target = processesRef.current.find((p) => p.id === selectedProcessId);
    if (target && sceneObjectsRef.current.scene) {
      if (playSoundRef.current.teslaArc) {
        playSoundRef.current.teslaArc();
      }
      target.collisionsCount += 48;
      target.lastHitTime = performance.now();
      if (target.type === "hostile") {
        target.integrity = Math.max(0, +(target.integrity - 18).toFixed(1));
      }
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("sentinel:plasma-shockwave", {
            detail: { x: window.innerWidth / 2, y: window.innerHeight * 0.4 }
          })
        );
      }
    }
    setTimeout(() => {
      setCoreStatus("OPTIMAL");
      setProcessesState([...processesRef.current]);
    }, 700);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: `space-y-4 ${className}`, children: [
    /* @__PURE__ */ jsxDEV("div", { className: "relative rounded-3xl bg-slate-950/90 border-2 border-cyan-500/50 shadow-2xl overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { ref: mountRef, className: "w-full h-[470px] cursor-grab active:cursor-grabbing relative z-10" }, void 0, false, {
        fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
        lineNumber: 865,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "absolute top-4 left-4 z-20 flex flex-col gap-2 pointer-events-none", children: /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "p-2.5 rounded-2xl bg-cyan-950/85 border border-cyan-400 text-cyan-300 shadow-xl backdrop-blur-md", children: /* @__PURE__ */ jsxDEV(Zap, { className: "w-5 h-5 text-amber-300 animate-pulse" }, void 0, false, {
          fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
          lineNumber: 871,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
          lineNumber: 870,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "btn-glass-polished p-3 rounded-2xl border border-cyan-400/80 shadow-2xl pointer-events-auto", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-black text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Cewka Tesli 3D & Reaktor Kolizyjny" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 875,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/80 shadow", children: [
              fps,
              " FPS"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 876,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/80 shadow", children: [
              collisionsPerSec,
              " zderzeń/s"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 879,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
            lineNumber: 874,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-slate-300 mt-1 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Napięcie Cewki: ",
              /* @__PURE__ */ jsxDEV("b", { className: "text-amber-300", children: [
                teslaVoltageKV,
                " kV"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                lineNumber: 884,
                columnNumber: 39
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 884,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 885,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Łuki: ",
              /* @__PURE__ */ jsxDEV("b", { className: teslaCoilActive ? "text-cyan-300" : "text-slate-500", children: teslaCoilActive ? "AKTYWNE" : "WYŁ" }, void 0, false, {
                fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                lineNumber: 886,
                columnNumber: 29
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 886,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 887,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Stan: ",
              /* @__PURE__ */ jsxDEV("b", { className: coreStatus === "TESLA_DISCHARGE" ? "text-amber-400 font-bold" : "text-emerald-300", children: coreStatus }, void 0, false, {
                fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                lineNumber: 888,
                columnNumber: 29
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 888,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
            lineNumber: 883,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
          lineNumber: 873,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
        lineNumber: 869,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
        lineNumber: 868,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "absolute top-4 right-4 z-20 flex items-center gap-2 pointer-events-auto", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/90 border border-amber-500/60 text-xs font-mono font-bold shadow-lg", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "w-3 h-3 rounded-full bg-amber-400 animate-ping inline-block" }, void 0, false, {
            fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
            lineNumber: 898,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300", children: "DEFCON-2" }, void 0, false, {
            fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
            lineNumber: 899,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "|" }, void 0, false, {
            fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
            lineNumber: 900,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-300", children: "CEWKA TESLI: 750kV" }, void 0, false, {
            fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
            lineNumber: 901,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
          lineNumber: 897,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 bg-slate-950/90 backdrop-blur-md p-1.5 rounded-2xl border border-cyan-500/60 shadow-xl text-xs font-mono", children: processesState.map((proc) => {
          const isSel = selectedProcessId === proc.id;
          return /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setSelectedProcessId(proc.id),
              className: `px-2.5 py-1 rounded-xl font-bold transition-all ${isSel ? proc.type === "hostile" ? "btn-glossy-red is-active shadow-md" : "btn-glossy-cyan is-active shadow-md" : "text-slate-400 hover:text-white bg-slate-900/60"}`,
              children: proc.type === "hostile" ? "⚠️ GNIDA" : proc.name.split(".")[0]
            },
            proc.id,
            false,
            {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 909,
              columnNumber: 17
            },
            this
          );
        }) }, void 0, false, {
          fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
          lineNumber: 905,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
        lineNumber: 895,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-4 inset-x-4 z-20 flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl titanium-steel-panel shadow-2xl", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-700 shadow-inner", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-mono font-bold text-slate-300 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-amber-300" }, void 0, false, {
                fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                lineNumber: 934,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "CEWKA TESLI:" }, void 0, false, {
                fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                lineNumber: 935,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 933,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => {
                  setTeslaCoilActive(!teslaCoilActive);
                  if (playSoundRef.current.teslaArc) playSoundRef.current.teslaArc();
                },
                className: `switch-titanium w-12 h-6 ${teslaCoilActive ? "border-cyan-400 bg-cyan-950/80" : "border-slate-700"}`,
                title: "Przełącznik tytanowy zasilania Cewki Tesli",
                children: /* @__PURE__ */ jsxDEV("div", { className: `switch-titanium-thumb transform ${teslaCoilActive ? "translate-x-6 bg-cyan-400" : "translate-x-0"}` }, void 0, false, {
                  fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                  lineNumber: 946,
                  columnNumber: 17
                }, this)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                lineNumber: 938,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDEV("span", { className: `text-[10px] font-mono font-bold ${teslaCoilActive ? "text-cyan-300" : "text-slate-500"}`, children: teslaCoilActive ? "750 kV ON" : "OFF" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 949,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
            lineNumber: 932,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setPlasmaMode("vortex"),
              className: `btn-glass-polished px-3 py-1.5 text-xs font-mono font-bold ${plasmaMode === "vortex" ? "border-cyan-300 shadow-cyan-500/50" : "text-slate-300"}`,
              children: "Wir Grawitacyjny"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 955,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setPlasmaMode("cyclotron"),
              className: `btn-glass-polished px-3 py-1.5 text-xs font-mono font-bold ${plasmaMode === "cyclotron" ? "border-purple-300 shadow-purple-500/50" : "text-slate-300"}`,
              children: "Wiązka Cyklotronu"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 964,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setPlasmaMode("storm"),
              className: `btn-glass-polished px-3 py-1.5 text-xs font-mono font-bold ${plasmaMode === "storm" ? "border-amber-300 shadow-amber-500/50" : "text-slate-300"}`,
              children: "Burza Plazmowa"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 973,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setWireframeMode(!wireframeMode),
              className: "btn-titanium-steel px-3 py-1.5 text-xs flex items-center gap-1.5 rounded-xl",
              children: [
                /* @__PURE__ */ jsxDEV(Layers, { className: "w-3.5 h-3.5 text-cyan-300" }, void 0, false, {
                  fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                  lineNumber: 986,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: wireframeMode ? "Siatka Wireframe" : "Bryły 3D" }, void 0, false, {
                  fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                  lineNumber: 987,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 982,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
          lineNumber: 930,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: firePlasmaDischargeAtTarget,
              className: "btn-glossy btn-glossy-red px-4 py-2 text-xs font-mono font-black flex items-center gap-2 animate-pulse shadow-lg",
              title: "Wystrzel łuk elektryczny Cewki Tesli prosto w namierzony proces!",
              children: [
                /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-yellow-300" }, void 0, false, {
                  fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                  lineNumber: 998,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Wyładowanie Cewki Tesli w Cel" }, void 0, false, {
                  fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                  lineNumber: 999,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 993,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => {
                const speeds = ["slow", "normal", "fast"];
                const nextIdx = (speeds.indexOf(rotationSpeed) + 1) % speeds.length;
                setRotationSpeed(speeds[nextIdx]);
              },
              className: "btn-titanium-steel px-3 py-1.5 text-xs rounded-xl flex items-center gap-1",
              children: [
                /* @__PURE__ */ jsxDEV(RotateCw, { className: "w-3.5 h-3.5 text-cyan-300" }, void 0, false, {
                  fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                  lineNumber: 1010,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Rotacja: ",
                  rotationSpeed.toUpperCase()
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                  lineNumber: 1011,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 1002,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setAudioFeedback(!audioFeedback),
              className: `btn-glass-polished p-2 text-xs ${audioFeedback ? "text-cyan-300" : "text-slate-500"}`,
              title: audioFeedback ? "Dźwięki wyładowań aktywne" : "Dźwięki wyciszone",
              children: audioFeedback ? /* @__PURE__ */ jsxDEV(Volume2, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                lineNumber: 1019,
                columnNumber: 32
              }, this) : /* @__PURE__ */ jsxDEV(VolumeX, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                lineNumber: 1019,
                columnNumber: 66
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 1014,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
          lineNumber: 992,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
        lineNumber: 928,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
      lineNumber: 863,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: [
      processesState.map((proc) => {
        const isSelected = selectedProcessId === proc.id;
        return /* @__PURE__ */ jsxDEV(
          "div",
          {
            onClick: () => setSelectedProcessId(proc.id),
            className: `p-4 rounded-2xl border transition-all cursor-pointer ${isSelected ? proc.type === "hostile" ? "bg-red-950/70 border-red-500 shadow-2xl shadow-red-950/60" : "bg-cyan-950/70 border-cyan-400 shadow-2xl shadow-cyan-950/60" : "bg-slate-900/80 border-slate-800 hover:border-slate-700"}`,
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: `w-3 h-3 rounded-full ${proc.type === "hostile" ? "bg-red-500 animate-ping" : proc.type === "system" ? "bg-emerald-400" : "bg-amber-400"}` }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                    lineNumber: 1043,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { children: [
                    /* @__PURE__ */ jsxDEV("h4", { className: "text-xs font-black font-mono text-white", children: proc.name }, void 0, false, {
                      fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                      lineNumber: 1045,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400", children: [
                      "PID: ",
                      proc.pid,
                      " • Promień: ",
                      proc.radius,
                      "m"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                      lineNumber: 1046,
                      columnNumber: 21
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                    lineNumber: 1044,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                  lineNumber: 1042,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded text-[10px] font-mono font-bold ${proc.type === "hostile" ? "bg-red-950 text-red-300 border border-red-700" : "bg-emerald-950 text-emerald-300 border border-emerald-700"}`, children: proc.type.toUpperCase() }, void 0, false, {
                  fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                  lineNumber: 1049,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                lineNumber: 1041,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "mt-3 space-y-1.5 text-xs font-mono", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between text-slate-300 text-[11px]", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "Kolizje z cząsteczkami & łukami:" }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                    lineNumber: 1061,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold", children: proc.collisionsCount.toLocaleString() }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                    lineNumber: 1062,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                  lineNumber: 1060,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between text-slate-300 text-[11px]", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "Integralność Osłony:" }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                    lineNumber: 1066,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: proc.integrity < 50 ? "text-red-400 font-bold" : "text-emerald-400 font-bold", children: [
                    proc.integrity,
                    "%"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                    lineNumber: 1067,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                  lineNumber: 1065,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800", children: /* @__PURE__ */ jsxDEV(
                  "div",
                  {
                    className: `h-full transition-all duration-300 ${proc.type === "hostile" ? "bg-red-500" : "bg-gradient-to-r from-cyan-500 to-emerald-400"}`,
                    style: { width: `${proc.integrity}%` }
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                    lineNumber: 1073,
                    columnNumber: 19
                  },
                  this
                ) }, void 0, false, {
                  fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                  lineNumber: 1072,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between text-[10px] text-slate-500 pt-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: [
                    "Porażenie Cewką Tesli: ",
                    teslaCoilActive ? "GOTOWE" : "STANDBY"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                    lineNumber: 1082,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: [
                    "Promień orbity: ",
                    proc.baseOrbitRadius,
                    "m"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                    lineNumber: 1083,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                  lineNumber: 1081,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                lineNumber: 1059,
                columnNumber: 15
              }, this)
            ]
          },
          proc.id,
          true,
          {
            fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
            lineNumber: 1030,
            columnNumber: 13
          },
          this
        );
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl titanium-steel-panel flex flex-col justify-between", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between mb-2", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-cyan-300" }, void 0, false, {
                fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                lineNumber: 1095,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("h4", { className: "text-xs font-black text-white font-mono", children: "PROTOKÓŁ TESLI: STANAG-750" }, void 0, false, {
                fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
                lineNumber: 1096,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 1094,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-cyan-400 animate-ping" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 1098,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
            lineNumber: 1093,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-300", children: "Wysokonapięciowa cewka Tesli generuje łuki wyładowcze rozbijające wrogie nakładki GUI i procesy malware na poziomie mikroarchitektury CPU." }, void 0, false, {
            fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
            lineNumber: 1100,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
          lineNumber: 1092,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "mt-3 pt-2 border-t border-slate-700/80 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-300", children: [
            "Iskrownik: ",
            /* @__PURE__ */ jsxDEV("b", { className: "text-emerald-400", children: "ZSYNCHRONIZOWANY" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 1106,
              columnNumber: 79
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
            lineNumber: 1106,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setParticleCount(particleCount === 280 ? 450 : 280),
              className: "btn-titanium-steel px-2.5 py-1 text-[10px] rounded-lg",
              children: particleCount === 280 ? "Gęstość Max (450)" : "Gęstość Standard (280)"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
              lineNumber: 1107,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
          lineNumber: 1105,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
        lineNumber: 1091,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
      lineNumber: 1026,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ThreeDDefenseCore.tsx",
    lineNumber: 861,
    columnNumber: 5
  }, this);
};

