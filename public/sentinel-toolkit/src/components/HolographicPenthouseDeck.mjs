import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"]; const useRef = __vite__cjsImport1_react["useRef"];
import * as THREE from "/sentinel-toolkit/vendor/three.js";
import {
  Building2,
  Globe,
  Shield,
  Activity,
  Radio,
  Camera,
  Eye,
  Zap,
  Download,
  Play,
  Square,
  Layers,
  Sparkles,
  Crosshair,
  Lock,
  Wind,
  Compass,
  Sun,
  Terminal,
  Sliders,
  Volume2,
  VolumeX,
  ShieldAlert,
  Satellite
} from "/sentinel-toolkit/vendor/lucide-react.js";
export const HolographicPenthouseDeck = () => {
  const [viewMode, setViewMode] = useState("hologram_room");
  const [activeHoloTab, setActiveHoloTab] = useState("city");
  const [selectedCCTV, setSelectedCCTV] = useState("cam-1");
  const [cctvNightVision, setCctvNightVision] = useState(false);
  const [audioFeedback, setAudioFeedback] = useState(true);
  const [glassOpacity, setGlassOpacity] = useState(35);
  const [activeHoloLayer, setActiveHoloLayer] = useState("all");
  const canvasRef = useRef(null);
  const [holoRotationSpeed, setHoloRotationSpeed] = useState(8e-3);
  const [isRotating, setIsRotating] = useState(true);
  const [wireframeMode, setWireframeMode] = useState(false);
  const [scanLaserActive, setScanLaserActive] = useState(true);
  const [threatDetectedInCity, setThreatDetectedInCity] = useState(false);
  const [defconLevel, setDefconLevel] = useState(2);
  const [penthouseShieldActive, setPenthouseShieldActive] = useState(true);
  const [droneDefenseActive, setDroneDefenseActive] = useState(true);
  const [laserSafetyCoverOpen, setLaserSafetyCoverOpen] = useState(false);
  const [penthouseAlarmLevel, setPenthouseAlarmLevel] = useState("normal");
  const [hologramColor, setHologramColor] = useState("cyan");
  const [lastActionMessage, setLastActionMessage] = useState("Matryca hologramowa 50P zsynchronizowana. Sektor obrony aktywowany.");
  const [realTime, setRealTime] = useState("");
  const [barometricPressure, setBarometricPressure] = useState(1013.2);
  const [windSpeed, setWindSpeed] = useState(38.4);
  const [co2Level, setCo2Level] = useState(418);
  const playHoloSound = (type) => {
    if (!audioFeedback || typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (type === "switch") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(320, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.06);
        gain.gain.setValueAtTime(0.09, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(1e-3, ctx.currentTime + 0.06);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.06);
      } else if (type === "beep") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(1e-3, ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } else if (type === "laser") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(2400, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(1e-3, ctx.currentTime + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.18);
      } else if (type === "activate") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(1320, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(1e-3, ctx.currentTime + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      } else if (type === "alarm") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(700, ctx.currentTime);
        osc.frequency.setValueAtTime(950, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(1e-3, ctx.currentTime + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.22);
      } else if (type === "cctv") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(1200, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(600, ctx.currentTime + 0.05);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(1e-3, ctx.currentTime + 0.05);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      }
    } catch {
    }
  };
  useEffect(() => {
    const updateTime = () => {
      const now = /* @__PURE__ */ new Date();
      setRealTime(now.toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1e3);
    const weatherInterval = setInterval(() => {
      setBarometricPressure((prev) => +(prev + (Math.random() * 0.4 - 0.2)).toFixed(1));
      setWindSpeed((prev) => +Math.max(15, Math.min(65, prev + (Math.random() * 2 - 1))).toFixed(1));
      setCo2Level((prev) => Math.floor(410 + Math.random() * 15));
    }, 4e3);
    return () => {
      clearInterval(interval);
      clearInterval(weatherInterval);
    };
  }, []);
  const networkNodes = [
    { id: "waw", name: "Warszawa Centrala", country: "PL", threatLevel: "low", latency: 4, activeAttacks: 0, shieldStrength: 99.9 },
    { id: "tyo", name: "Tokio Neo-Chiyoda", country: "JP", threatLevel: "elevated", latency: 142, activeAttacks: 2, shieldStrength: 97.4 },
    { id: "nyc", name: "Nowy Jork Manhattan", country: "US", threatLevel: "low", latency: 88, activeAttacks: 0, shieldStrength: 99.1 },
    { id: "lon", name: "Londyn Canary Wharf", country: "UK", threatLevel: "low", latency: 29, activeAttacks: 0, shieldStrength: 98.7 },
    { id: "sgp", name: "Singapur Marina Bay", country: "SG", threatLevel: "critical", latency: 198, activeAttacks: 7, shieldStrength: 88.2 },
    { id: "fra", name: "Frankfurt Cyber Hub", country: "DE", threatLevel: "low", latency: 18, activeAttacks: 0, shieldStrength: 99.8 }
  ];
  const cctvFeeds = [
    { id: "cam-1", name: "CAM-01 • Taras Widokowy 50P", location: "Penthouse Perimeter West", status: "ONLINE", fps: 60, colorScheme: "cyan", description: "Panorama zachodu słońca i korytarz powietrzny" },
    { id: "cam-2", name: "CAM-02 • Sala Konferencyjna", location: "Executive Boardroom 50P", status: "RECORDING", fps: 60, colorScheme: "amber", description: "Stół konferencyjny Bujok Medical i projektor holo" },
    { id: "cam-3", name: "CAM-03 • Helipad Dachowy", location: "Roof Skyport Tower A", status: "ONLINE", fps: 30, colorScheme: "emerald", description: "Gotowość eskorty medycznej i lądowiska" },
    { id: "cam-4", name: "CAM-04 • Serwerownia Piętro 49", location: "Monolith Core Vault", status: "ONLINE", fps: 60, colorScheme: "violet", description: "Macierz światłowodowa i reaktor Three.js" },
    { id: "cam-5", name: "CAM-05 • Akwarium Gnid", location: "Sub-level Cryo Lab", status: "ALERT", fps: 60, colorScheme: "red", description: "Przeszklony zbiornik zneutralizowanych wirusów" },
    { id: "cam-6", name: "CAM-06 • Śluza Bezpieczeństwa", location: "Elevator Shaft 50P Express", status: "ONLINE", fps: 60, colorScheme: "cyan", description: "Biometryczna winda magnetyczna" }
  ];
  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const width = canvas.clientWidth || 600;
    const height = canvas.clientHeight || 400;
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(132631, 0.035);
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 7, 12);
    camera.lookAt(0, 1, 0);
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const baseRingGeo = new THREE.RingGeometry(4.2, 4.4, 64);
    const baseRingMat = new THREE.MeshBasicMaterial({
      color: hologramColor === "cyan" ? 440020 : hologramColor === "violet" ? 11032055 : hologramColor === "emerald" ? 1096065 : 16096779,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.7
    });
    const baseRing = new THREE.Mesh(baseRingGeo, baseRingMat);
    baseRing.rotation.x = Math.PI / 2;
    scene.add(baseRing);
    const gridHelper = new THREE.GridHelper(8, 16, 440020, 1976635);
    gridHelper.position.y = -0.05;
    scene.add(gridHelper);
    const cityGroup = new THREE.Group();
    scene.add(cityGroup);
    const buildingMaterial = new THREE.MeshStandardMaterial({
      color: hologramColor === "cyan" ? 61695 : hologramColor === "violet" ? 9133302 : hologramColor === "emerald" ? 1096065 : 16096779,
      emissive: hologramColor === "cyan" ? 17510 : hologramColor === "violet" ? 3868516 : hologramColor === "emerald" ? 413243 : 7877903,
      roughness: 0.2,
      metalness: 0.8,
      wireframe: wireframeMode,
      transparent: true,
      opacity: 0.95
    });
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 16777215,
      transparent: true,
      opacity: 0.85
    });
    const landmarkHeight = 5.8;
    const landmarkGeo = new THREE.BoxGeometry(0.8, landmarkHeight, 0.8);
    const landmark = new THREE.Mesh(landmarkGeo, buildingMaterial);
    landmark.position.set(0, landmarkHeight / 2, 0);
    cityGroup.add(landmark);
    const randomSeed = [
      { x: 1.2, z: 0.6, h: 4.2, w: 0.6 },
      { x: -1.1, z: 0.8, h: 3.6, w: 0.5 },
      { x: 0.7, z: -1.3, h: 4.5, w: 0.7 },
      { x: -0.9, z: -1.1, h: 3.9, w: 0.6 },
      { x: 1.8, z: 1.4, h: 3.1, w: 0.5 },
      { x: -1.9, z: 1.2, h: 2.8, w: 0.6 },
      { x: 2.1, z: -0.9, h: 3.4, w: 0.5 },
      { x: -2, z: -1.5, h: 2.6, w: 0.6 },
      { x: 0.2, z: 2.2, h: 2.9, w: 0.7 },
      { x: -0.3, z: -2.3, h: 3.3, w: 0.5 },
      { x: 2.7, z: 0.3, h: 2.1, w: 0.4 },
      { x: -2.8, z: 0.2, h: 2.2, w: 0.5 },
      { x: 1.5, z: -2.4, h: 2.5, w: 0.5 },
      { x: -1.6, z: 2.5, h: 2.3, w: 0.5 },
      { x: 2.5, z: 2.1, h: 1.8, w: 0.4 },
      { x: -2.6, z: -2.2, h: 1.9, w: 0.4 },
      { x: 3.2, z: -1.5, h: 1.5, w: 0.4 },
      { x: -3.3, z: 1.6, h: 1.4, w: 0.4 },
      { x: 0.9, z: 3.1, h: 1.7, w: 0.4 },
      { x: -1.1, z: -3.2, h: 1.6, w: 0.4 }
    ];
    randomSeed.forEach((spec) => {
      const bGeo = new THREE.BoxGeometry(spec.w, spec.h, spec.w);
      const bMesh = new THREE.Mesh(bGeo, buildingMaterial);
      bMesh.position.set(spec.x, spec.h / 2, spec.z);
      cityGroup.add(bMesh);
      const edges = new THREE.EdgesGeometry(bGeo);
      const line = new THREE.LineSegments(edges, edgeMaterial);
      bMesh.add(line);
    });
    const scanPlaneGeo = new THREE.PlaneGeometry(7.5, 7.5);
    const scanPlaneMat = new THREE.MeshBasicMaterial({
      color: 3718648,
      transparent: true,
      opacity: 0.25,
      side: THREE.DoubleSide
    });
    const scanPlane = new THREE.Mesh(scanPlaneGeo, scanPlaneMat);
    scanPlane.rotation.x = Math.PI / 2;
    scene.add(scanPlane);
    const threatGeo = new THREE.SphereGeometry(0.18, 16, 16);
    const threatMat = new THREE.MeshBasicMaterial({ color: 15680580 });
    const threatBeacon = new THREE.Mesh(threatGeo, threatMat);
    threatBeacon.position.set(1.2, 4.3, 0.6);
    threatBeacon.visible = threatDetectedInCity;
    cityGroup.add(threatBeacon);
    const ambientLight = new THREE.AmbientLight(16777215, 0.6);
    scene.add(ambientLight);
    const dirLight = new THREE.DirectionalLight(3718648, 1.2);
    dirLight.position.set(5, 10, 7);
    scene.add(dirLight);
    let animationFrameId;
    let scanY = 0;
    let scanDirection = 1;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (isRotating) {
        cityGroup.rotation.y += holoRotationSpeed;
      }
      if (scanLaserActive) {
        scanY += 0.03 * scanDirection;
        if (scanY > 5.5) scanDirection = -1;
        else if (scanY < 0) scanDirection = 1;
        scanPlane.position.y = scanY;
        scanPlane.visible = true;
      } else {
        scanPlane.visible = false;
      }
      if (threatBeacon.visible) {
        const scale = 1 + Math.sin(Date.now() * 0.01) * 0.3;
        threatBeacon.scale.set(scale, scale, scale);
      }
      renderer.render(scene, camera);
    };
    animate();
    const handleResize = () => {
      if (!canvas) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [holoRotationSpeed, isRotating, wireframeMode, scanLaserActive, threatDetectedInCity, hologramColor]);
  const exportHologramTelemetry = () => {
    playHoloSound("beep");
    const telemetryReport = {
      facility: "BUJOK MEDICAL COMMAND PENTHOUSE",
      floor: 50,
      altitude_meters: 210,
      defconLevel,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      penthouseStatus: {
        alarmLevel: penthouseAlarmLevel,
        perimeterShield: penthouseShieldActive ? "100% TITANIUM-FORCEFIELD" : "DISENGAGED",
        droneDefense: droneDefenseActive ? "ACTIVE EMP JAMMING" : "STANDBY",
        barometricPressure: `${barometricPressure} hPa`,
        windVelocity: `${windSpeed} km/h`,
        co2Atmosphere: `${co2Level} ppm`
      },
      globalNetworkNodes: networkNodes,
      surveillanceCCTV: cctvFeeds.map((c) => ({ id: c.id, name: c.name, status: c.status }))
    };
    const blob = new Blob([JSON.stringify(telemetryReport, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bujok-medical-penthouse-50p-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setLastActionMessage("Pobrano zaszyfrowany raport telemetryczny NATO STANAG (JSON).");
  };
  const triggerCityThreatScan = () => {
    playHoloSound("laser");
    setScanLaserActive(true);
    setThreatDetectedInCity(true);
    setLastActionMessage("Skaner laserowy namierzył wrogi proces w Sektorze Wschodnim! Przesłano koordynaty do baterii.");
    setTimeout(() => {
      setThreatDetectedInCity(false);
      setLastActionMessage("Wektor zagrożenia zdezintegrowany przez impuls Cewki Tesli Bujok Medical.");
      playHoloSound("activate");
    }, 4500);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6 w-full text-slate-100", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-4 sm:p-6 rounded-3xl bg-slate-900/95 border-2 border-cyan-500/50 shadow-2xl backdrop-blur-xl relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute -top-24 -left-24 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl pointer-events-none" }, void 0, false, {
        fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
        lineNumber: 417,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "absolute -bottom-24 -right-24 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" }, void 0, false, {
        fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
        lineNumber: 418,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 relative z-10", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "p-3 rounded-2xl bg-gradient-to-br from-amber-500/30 via-cyan-500/20 to-purple-500/30 border border-amber-400/70 shadow-lg", children: /* @__PURE__ */ jsxDEV(Building2, { className: "w-7 h-7 text-amber-300" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 424,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 423,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxDEV("h1", { className: "text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "BUJOK MEDICAL" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 429,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-mono text-sm sm:text-base font-bold", children: "/ PENTHOUSE DECK 50. PIĘTRO" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 430,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 428,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black bg-amber-500/25 text-amber-300 border border-amber-400/80 shadow", children: "STANAG MIL-STD-810" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 432,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded text-[10px] font-mono font-black ${defconLevel === 1 ? "bg-red-950 text-red-300 border border-red-500 animate-pulse" : defconLevel === 2 ? "bg-amber-950 text-amber-300 border border-amber-500" : "bg-emerald-950 text-emerald-300 border border-emerald-500"}`, children: [
                  "DEFCON-",
                  defconLevel
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 435,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 427,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-300 mt-1", children: "Sala konferencyjna ze stołem prezydenckim, przezroczystymi ekranami hologramowymi i panelami tytanowo-stalowymi." }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 443,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 426,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 422,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 sm:gap-3 mt-3 text-xs font-mono text-slate-400 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-700 shadow-sm", children: [
              /* @__PURE__ */ jsxDEV(Compass, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 452,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: [
                "Wysokość: ",
                /* @__PURE__ */ jsxDEV("b", { className: "text-white", children: "210 m (50P)" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 453,
                  columnNumber: 33
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 453,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 451,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-700 shadow-sm", children: [
              /* @__PURE__ */ jsxDEV(Sun, { className: "w-3.5 h-3.5 text-amber-400" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 456,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: [
                "Widok: ",
                /* @__PURE__ */ jsxDEV("b", { className: "text-amber-200", children: "Zachód Słońca" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 457,
                  columnNumber: 30
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 457,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 455,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-700 shadow-sm", children: [
              /* @__PURE__ */ jsxDEV(Wind, { className: "w-3.5 h-3.5 text-blue-400" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 460,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: [
                "Wiatr: ",
                /* @__PURE__ */ jsxDEV("b", { className: "text-white", children: [
                  windSpeed,
                  " km/h"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 461,
                  columnNumber: 30
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 461,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 459,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-700 shadow-sm", children: [
              /* @__PURE__ */ jsxDEV(Activity, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 464,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: [
                "CO₂: ",
                /* @__PURE__ */ jsxDEV("b", { className: "text-white", children: [
                  co2Level,
                  " ppm"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 465,
                  columnNumber: 28
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 465,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 463,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 450,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 421,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => {
                playHoloSound("switch");
                setViewMode(viewMode === "hologram_room" ? "tactical_console" : "hologram_room");
              },
              className: "btn-glass-polished px-3.5 py-2 text-xs font-mono font-bold flex items-center gap-1.5",
              children: [
                viewMode === "hologram_room" ? /* @__PURE__ */ jsxDEV(Sliders, { className: "w-3.5 h-3.5 text-cyan-200" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 479,
                  columnNumber: 47
                }, this) : /* @__PURE__ */ jsxDEV(Eye, { className: "w-3.5 h-3.5 text-cyan-200" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 479,
                  columnNumber: 99
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: viewMode === "hologram_room" ? "Konsola Operacyjna" : "Widok Panoramiczny 50P" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 480,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 472,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => {
                playHoloSound("switch");
                setDefconLevel(defconLevel === 1 ? 3 : defconLevel === 2 ? 1 : 2);
                setLastActionMessage(`Zmieniono poziom gotowości bojowej na DEFCON-${defconLevel === 1 ? 3 : defconLevel === 2 ? 1 : 2}`);
              },
              className: "btn-titanium-steel px-3 py-2 text-xs rounded-xl flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-3.5 h-3.5 text-amber-300" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 491,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "DEFCON: ",
                  defconLevel
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 492,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 483,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: exportHologramTelemetry,
              className: "btn-glossy btn-glossy-primary px-3 py-2 text-xs font-mono font-bold flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5 text-cyan-200" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 499,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Eksport JSON" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 500,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 495,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setAudioFeedback(!audioFeedback),
              className: `btn-glass-polished p-2 text-xs ${audioFeedback ? "text-cyan-300" : "text-slate-500"}`,
              title: audioFeedback ? "Dźwięki aktywne" : "Dźwięki wyciszone",
              children: audioFeedback ? /* @__PURE__ */ jsxDEV(Volume2, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 508,
                columnNumber: 32
              }, this) : /* @__PURE__ */ jsxDEV(VolumeX, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 508,
                columnNumber: 66
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 503,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 471,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
        lineNumber: 420,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-3 py-1.5 px-3 rounded-xl bg-slate-950/85 border border-slate-800 text-xs font-mono text-cyan-300 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-cyan-400 animate-ping shrink-0" }, void 0, false, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 516,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "TELEMETRIA 50P:" }, void 0, false, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 517,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: lastActionMessage }, void 0, false, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 518,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 515,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[11px] shrink-0 font-mono hidden sm:inline", children: [
          realTime,
          " GMT+1"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 520,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
        lineNumber: 514,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
      lineNumber: 415,
      columnNumber: 7
    }, this),
    viewMode === "hologram_room" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "relative w-full rounded-3xl overflow-hidden border-2 border-cyan-500/50 shadow-2xl bg-slate-950 min-h-[640px] lg:min-h-[760px] flex flex-col justify-between", children: [
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: "absolute inset-0 bg-cover bg-center transition-all duration-700",
            style: {
              backgroundImage: `url('/assets/aistudio/Obrazek_Apple_Creator_Studio_2026-10-25_06-35-31_2_6caadac1.png')`,
              filter: defconLevel === 1 ? "hue-rotate(320deg) contrast(1.15)" : "none"
            }
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 530,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-950/95 via-transparent to-slate-950/70 pointer-events-none" }, void 0, false, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 539,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none" }, void 0, false, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 540,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "relative z-20 p-4 sm:p-6 flex items-start justify-between gap-4 pointer-events-none", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "pointer-events-auto btn-glass-polished p-3.5 rounded-2xl border border-cyan-400/60 shadow-xl max-w-xs", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 mb-1.5", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "w-7 h-7 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center font-serif font-black text-slate-950 text-sm shadow", children: "B" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 547,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("h3", { className: "text-xs font-black tracking-wider text-white", children: "BUJOK MEDICAL HQ" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 551,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-amber-300 font-mono", children: "PENTHOUSE SUITE 5001" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 552,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 550,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 546,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-1 text-[11px] font-mono text-slate-300 pt-1 border-t border-slate-700/80", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Pancerz Szyb:" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 557,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: "100% Tytan-Krzem" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 558,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 556,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Cewka Tesli 50P:" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 561,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold", children: "UZBROJONA" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 562,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 560,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 555,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 545,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "pointer-events-auto hidden md:flex items-center gap-3 btn-glass-polished px-4 py-2 rounded-2xl border border-cyan-400/60 text-xs font-mono shadow-xl", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5 text-cyan-300", children: [
              /* @__PURE__ */ jsxDEV(Wind, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 570,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: [
                "Ciśnienie: ",
                barometricPressure,
                " hPa"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 571,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 569,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "w-1 h-3 bg-slate-600 rounded-full" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 573,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5 text-amber-300", children: [
              /* @__PURE__ */ jsxDEV(Sun, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 575,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Widoczność: 48 km" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 576,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 574,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "w-1 h-3 bg-slate-600 rounded-full" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 578,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5 text-purple-300", children: [
              /* @__PURE__ */ jsxDEV(Shield, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 580,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Tarcza EMP: WŁĄCZONA" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 581,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 579,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 568,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "pointer-events-auto flex items-center gap-2 btn-glass-polished px-3 py-1.5 rounded-2xl border border-cyan-400/60 text-xs font-mono", children: [
            /* @__PURE__ */ jsxDEV(Eye, { className: "w-3.5 h-3.5 text-cyan-300" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 587,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-300", children: "Szkło Holo:" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 588,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV(
              "input",
              {
                type: "range",
                min: "15",
                max: "85",
                value: glassOpacity,
                onChange: (e) => setGlassOpacity(Number(e.target.value)),
                className: "w-16 h-1.5 accent-cyan-400 bg-slate-800 rounded cursor-pointer",
                title: "Reguluj przezroczystość szklanych ekranów hologramowych przy stole"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 589,
                columnNumber: 17
              },
              this
            ),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-cyan-300 font-bold", children: [
              glassOpacity,
              "%"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 598,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 586,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 543,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "relative z-10 flex-1 flex flex-col items-center justify-center p-2 sm:p-4", children: /* @__PURE__ */ jsxDEV("div", { className: "relative w-full max-w-5xl flex flex-col md:flex-row items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: "hologram-glass-screen w-full md:w-64 p-3.5 rounded-2xl border border-cyan-400/70 shadow-2xl relative transition-all duration-300 pointer-events-auto",
              style: {
                backgroundColor: `rgba(6, 182, 212, ${glassOpacity / 350})`,
                backdropFilter: `blur(${Math.max(6, glassOpacity / 5)}px)`
              },
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "holo-bracket-tl" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 615,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "holo-bracket-tr" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 616,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "holo-bracket-bl" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 617,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "holo-bracket-br" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 618,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "holo-scan-sweep" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 619,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-cyan-500/40 text-xs font-mono", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5 text-cyan-300 font-bold", children: [
                    /* @__PURE__ */ jsxDEV(Radio, { className: "w-4 h-4 text-cyan-400 animate-pulse" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 623,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "SEKTOR POWIETRZNY 50P" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 624,
                      columnNumber: 23
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 622,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-800", children: "RADAR 360°" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 626,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 621,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "mt-3 relative w-full aspect-square max-w-[140px] mx-auto rounded-full border border-cyan-400/50 flex items-center justify-center bg-cyan-950/20 overflow-hidden", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 border border-cyan-500/30 rounded-full scale-75" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 633,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 border border-cyan-500/20 rounded-full scale-50" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 634,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "absolute w-full h-[1px] bg-cyan-500/30" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 635,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "absolute h-full w-[1px] bg-cyan-500/30" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 636,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(6,182,212,0.35)_90deg,transparent_91deg)] animate-spin", style: { animationDuration: "3.5s" } }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 639,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-ping absolute top-6 right-8" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 642,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "w-1.5 h-1.5 rounded-full bg-cyan-300 absolute bottom-8 left-10" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 643,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 632,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "mt-3 space-y-1 text-[10px] font-mono text-slate-300 border-t border-cyan-500/30 pt-2", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Korytarz Dronowy:" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 648,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: "ZABEZPIECZONY" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 649,
                      columnNumber: 23
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 647,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Azymut Ochrony:" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 652,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300", children: "274° Zachód" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 653,
                      columnNumber: 23
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 651,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Zakłócenia EMP:" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 656,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300", children: "0.02% (Czyste)" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 657,
                      columnNumber: 23
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 655,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 646,
                  columnNumber: 19
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 608,
              columnNumber: 17
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("div", { className: "relative flex-1 flex flex-col items-center justify-center max-w-lg", children: [
            /* @__PURE__ */ jsxDEV(
              "div",
              {
                className: "hologram-glass-screen mb-2 px-4 py-1.5 rounded-full border border-cyan-400 shadow-xl text-xs font-mono text-cyan-300 flex items-center gap-2 pointer-events-auto",
                style: {
                  backgroundColor: `rgba(6, 182, 212, ${glassOpacity / 350})`,
                  backdropFilter: `blur(${Math.max(6, glassOpacity / 5)}px)`
                },
                children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-cyan-400 animate-ping" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 672,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "font-bold", children: "PROJEKTOR CENTRALNY: METROPOLIA BUJOK" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 673,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-200 border border-cyan-700", children: "42 WIEŻOWCE" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 674,
                    columnNumber: 21
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 665,
                columnNumber: 19
              },
              this
            ),
            /* @__PURE__ */ jsxDEV("div", { className: "relative w-full aspect-[16/10] flex items-center justify-center", children: /* @__PURE__ */ jsxDEV(
              "canvas",
              {
                ref: canvasRef,
                className: "w-full h-full drop-shadow-[0_0_35px_rgba(6,182,212,0.65)] cursor-grab active:cursor-grabbing pointer-events-auto",
                title: "Kliknij i przeciągnij, aby obrócić hologram metropolii"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 681,
                columnNumber: 21
              },
              this
            ) }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 680,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 663,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: "hologram-glass-screen w-full md:w-64 p-3.5 rounded-2xl border border-purple-400/70 shadow-2xl relative transition-all duration-300 pointer-events-auto",
              style: {
                backgroundColor: `rgba(168, 85, 247, ${glassOpacity / 400})`,
                backdropFilter: `blur(${Math.max(6, glassOpacity / 5)}px)`
              },
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "holo-bracket-tl", style: { borderColor: "#c084fc" } }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 697,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "holo-bracket-tr", style: { borderColor: "#c084fc" } }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 698,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "holo-bracket-bl", style: { borderColor: "#c084fc" } }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 699,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "holo-bracket-br", style: { borderColor: "#c084fc" } }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 700,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "holo-scan-sweep", style: { background: "linear-gradient(90deg, transparent, rgba(192, 132, 252, 0.9), transparent)" } }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 701,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-purple-500/40 text-xs font-mono", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5 text-purple-300 font-bold", children: [
                    /* @__PURE__ */ jsxDEV(Activity, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 705,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "BUJOK SERFANTAKER" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 706,
                      columnNumber: 23
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 704,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] px-1.5 py-0.2 rounded bg-purple-950 text-purple-300 border border-purple-800", children: "BIO-STASIS" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 708,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 703,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "mt-3 p-2 rounded-xl bg-slate-950/60 border border-purple-500/30 text-[10px] font-mono space-y-2", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center text-slate-300", children: [
                    /* @__PURE__ */ jsxDEV("span", { children: "Puls Biometryczny Sali:" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 716,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: "72 BPM (Norma)" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 717,
                      columnNumber: 23
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 715,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "h-6 flex items-end gap-1 px-1 bg-purple-950/30 rounded border border-purple-800/40 overflow-hidden", children: [40, 65, 30, 85, 95, 45, 60, 80, 50, 70, 90, 40].map((h, i) => /* @__PURE__ */ jsxDEV("div", { className: "flex-1 bg-gradient-to-t from-purple-600 to-cyan-400 rounded-t", style: { height: `${h}%` } }, i, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 722,
                    columnNumber: 25
                  }, this)) }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 720,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center text-slate-300 pt-1", children: [
                    /* @__PURE__ */ jsxDEV("span", { children: "Komora Kriostazy Gnid:" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 727,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold", children: "-196°C Stabilna" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 728,
                      columnNumber: 23
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 726,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center text-slate-300", children: [
                    /* @__PURE__ */ jsxDEV("span", { children: "Filtracja Wirusów:" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 731,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-300 font-bold", children: "ISO-1 HEPA (100%)" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 732,
                      columnNumber: 23
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 730,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 714,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "mt-3 pt-2 border-t border-purple-500/30 flex items-center justify-between", children: /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => {
                      playHoloSound("laser");
                      setLastActionMessage("Wysłano sygnał NtSuspendProcess do krio-stazy w komorze.");
                    },
                    className: "btn-glass-polished w-full py-1 text-[10px] font-mono font-bold text-purple-200",
                    children: "Zamroź Wirusy w RAM"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 737,
                    columnNumber: 21
                  },
                  this
                ) }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 736,
                  columnNumber: 19
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 690,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 605,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 603,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "relative z-20 p-4 sm:p-5 titanium-steel-panel border-t-2 border-cyan-400/80 shadow-2xl", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "h-2 w-full military-hazard-stripes rounded-full mb-3" }, void 0, false, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 755,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3 flex-wrap", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-700 shadow-inner", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-mono font-bold text-slate-300 flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxDEV(Shield, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 763,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "POLE SIŁOWE:" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 764,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 762,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => {
                      playHoloSound("switch");
                      setPenthouseShieldActive(!penthouseShieldActive);
                      setLastActionMessage(penthouseShieldActive ? "Pole siłowe 50P wyłączone." : "Pole siłowe 50P aktywowane na 100%!");
                    },
                    className: `switch-titanium w-12 h-6 ${penthouseShieldActive ? "border-cyan-400 bg-cyan-950/80" : "border-slate-700"}`,
                    children: /* @__PURE__ */ jsxDEV("div", { className: `switch-titanium-thumb transform ${penthouseShieldActive ? "translate-x-6 bg-cyan-400" : "translate-x-0"}` }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 774,
                      columnNumber: 23
                    }, this)
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 766,
                    columnNumber: 21
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV("span", { className: `text-[10px] font-mono font-bold ${penthouseShieldActive ? "text-emerald-400" : "text-slate-500"}`, children: penthouseShieldActive ? "100%" : "OFF" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 776,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 761,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-700 shadow-inner", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-mono font-bold text-slate-300 flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-amber-300" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 784,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "ANTY-DRON EMP:" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 785,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 783,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => {
                      playHoloSound("switch");
                      setDroneDefenseActive(!droneDefenseActive);
                      setLastActionMessage(droneDefenseActive ? "Zagłuszacz EMP wyłączony." : "Zagłuszacz EMP aktywny w promieniu 500m wokół wieżowca!");
                    },
                    className: `switch-titanium w-12 h-6 ${droneDefenseActive ? "border-amber-400 bg-amber-950/80" : "border-slate-700"}`,
                    children: /* @__PURE__ */ jsxDEV("div", { className: `switch-titanium-thumb transform ${droneDefenseActive ? "translate-x-6 bg-amber-400" : "translate-x-0"}` }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 795,
                      columnNumber: 23
                    }, this)
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 787,
                    columnNumber: 21
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV("span", { className: `text-[10px] font-mono font-bold ${droneDefenseActive ? "text-amber-300" : "text-slate-500"}`, children: droneDefenseActive ? "EMP 500M" : "OFF" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 797,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 782,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => {
                    playHoloSound("switch");
                    setIsRotating(!isRotating);
                  },
                  className: `btn-glass-polished px-3 py-1.5 text-xs font-mono font-bold flex items-center gap-1.5 ${isRotating ? "border-cyan-300" : "text-slate-400"}`,
                  children: [
                    isRotating ? /* @__PURE__ */ jsxDEV(Square, { className: "w-3 h-3 text-cyan-200" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 812,
                      columnNumber: 35
                    }, this) : /* @__PURE__ */ jsxDEV(Play, { className: "w-3 h-3 text-cyan-200" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 812,
                      columnNumber: 82
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: isRotating ? "Zatrzymaj Obrót" : "Obracaj" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 813,
                      columnNumber: 21
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 803,
                  columnNumber: 19
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => {
                    playHoloSound("switch");
                    setWireframeMode(!wireframeMode);
                  },
                  className: "btn-titanium-steel px-3 py-1.5 text-xs rounded-xl flex items-center gap-1.5",
                  children: [
                    /* @__PURE__ */ jsxDEV(Layers, { className: "w-3 h-3 text-purple-200" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 823,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: wireframeMode ? "Bryły" : "Wireframe" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 824,
                      columnNumber: 21
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 816,
                  columnNumber: 19
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: triggerCityThreatScan,
                  className: "btn-glossy btn-glossy-red px-3.5 py-1.5 text-xs font-mono font-bold flex items-center gap-1.5 animate-pulse",
                  children: [
                    /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-3.5 h-3.5 text-yellow-200" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 831,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Skan Bojowy Metropolii" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 832,
                      columnNumber: 21
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 827,
                  columnNumber: 19
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 759,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3 flex-wrap", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 bg-slate-950/90 p-2 rounded-xl border border-red-900/80 shadow-md", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "text-right", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono font-bold block text-red-400", children: "BEZPIECZNIK LASERA:" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 841,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] font-mono text-slate-400", children: laserSafetyCoverOpen ? "ODBEZPIECZONY" : "ZABEZPIECZONY" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 842,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 840,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => {
                      playHoloSound("switch");
                      setLaserSafetyCoverOpen(!laserSafetyCoverOpen);
                      setLastActionMessage(laserSafetyCoverOpen ? "Zabezpieczono działo laserowe osłoną." : "ODBEZPIECZONO działo laserowe na dachu 50P!");
                    },
                    className: `px-2.5 py-1 rounded text-xs font-mono font-black border transition-all ${laserSafetyCoverOpen ? "bg-red-600 text-white border-red-300 shadow-lg shadow-red-950 animate-pulse" : "bg-slate-800 text-slate-300 border-slate-600"}`,
                    children: laserSafetyCoverOpen ? "FIRE READY" : "SAFE"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 845,
                    columnNumber: 21
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 839,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => {
                    playHoloSound("activate");
                    const colors = ["cyan", "violet", "amber", "emerald"];
                    const nextIdx = (colors.indexOf(hologramColor) + 1) % colors.length;
                    setHologramColor(colors[nextIdx]);
                    setLastActionMessage(`Zmieniono spektrum luminescencji hologramu na: ${colors[nextIdx].toUpperCase()}`);
                  },
                  className: "btn-glass-polished px-3 py-1.5 text-xs font-mono font-bold flex items-center gap-1.5",
                  children: [
                    /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-3.5 h-3.5 text-cyan-200" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 871,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: [
                      "Kolor: ",
                      hologramColor.toUpperCase()
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 872,
                      columnNumber: 21
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 861,
                  columnNumber: 19
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => {
                    playHoloSound("cctv");
                    setActiveHoloTab("cctv");
                  },
                  className: "btn-titanium-steel px-3.5 py-1.5 text-xs rounded-xl flex items-center gap-1.5",
                  children: [
                    /* @__PURE__ */ jsxDEV(Camera, { className: "w-3.5 h-3.5 text-cyan-300" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 882,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Kamery CCTV" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 883,
                      columnNumber: 21
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 875,
                  columnNumber: 19
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 837,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 757,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 753,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
        lineNumber: 528,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-3xl bg-slate-900/90 border border-cyan-500/30 shadow-xl backdrop-blur-md flex flex-col justify-between", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-3 border-b border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40", children: /* @__PURE__ */ jsxDEV(Globe, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 898,
                  columnNumber: 23
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 897,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-black text-white", children: "Globalna Sieć Telemetrii" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 901,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-400 font-mono", children: "Światłowód Bujok Medical 50P" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 902,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 900,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 896,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-950 text-cyan-300 border border-cyan-800", children: "6 Węzłów" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 905,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 895,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "mt-4 space-y-2.5", children: networkNodes.map((node) => /* @__PURE__ */ jsxDEV(
              "div",
              {
                className: "p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-cyan-500/50 transition-colors flex items-center justify-between text-xs font-mono",
                children: [
                  /* @__PURE__ */ jsxDEV("div", { children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5", children: [
                      /* @__PURE__ */ jsxDEV("span", { className: `w-2 h-2 rounded-full ${node.threatLevel === "low" ? "bg-emerald-400" : node.threatLevel === "elevated" ? "bg-amber-400 animate-ping" : "bg-red-500 animate-ping"}` }, void 0, false, {
                        fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                        lineNumber: 918,
                        columnNumber: 27
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { className: "text-white font-bold", children: node.name }, void 0, false, {
                        fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                        lineNumber: 919,
                        columnNumber: 27
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 917,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: [
                      "Ping: ",
                      node.latency,
                      " ms • Tarcza: ",
                      node.shieldStrength,
                      "%"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 921,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 916,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded text-[10px] font-bold ${node.threatLevel === "low" ? "bg-emerald-950 text-emerald-300 border border-emerald-800" : node.threatLevel === "elevated" ? "bg-amber-950 text-amber-300 border border-amber-800" : "bg-red-950 text-red-300 border border-red-800"}`, children: node.activeAttacks === 0 ? "CZYSTY" : `${node.activeAttacks} ATAKÓW` }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 923,
                    columnNumber: 23
                  }, this)
                ]
              },
              node.id,
              true,
              {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 912,
                columnNumber: 21
              },
              this
            )) }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 910,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 894,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "mt-4 pt-3 border-t border-slate-800 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-mono text-slate-400", children: "Przepustowość: 120 Tbps" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 936,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => {
                  playHoloSound("beep");
                  setLastActionMessage("Przetestowano ping 6 globalnych węzłów: status stabilny.");
                },
                className: "btn-titanium-steel px-3 py-1 text-xs rounded-lg font-bold",
                children: "Testuj Węzły"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 937,
                columnNumber: 17
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 935,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 893,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-3xl bg-slate-900/90 border border-purple-500/30 shadow-xl backdrop-blur-md flex flex-col justify-between", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-3 border-b border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "p-2 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/40", children: /* @__PURE__ */ jsxDEV(Activity, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 955,
                  columnNumber: 23
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 954,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-black text-white", children: "Bujok Medical: Serfantaker" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 958,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-purple-300 font-mono", children: "Biometryczny Pancerz & Kriostaza" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 959,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 957,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 953,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded text-[10px] font-mono bg-purple-950 text-purple-300 border border-purple-800", children: "BIO-SHIELD" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 962,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 952,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "mt-4 space-y-3 text-xs font-mono", children: /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center text-slate-300", children: [
                /* @__PURE__ */ jsxDEV("span", { children: "Zawartość O₂ w Penthouse:" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 970,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: "21.4% (Optymalna)" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 971,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 969,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "w-full bg-slate-800 h-1.5 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxDEV("div", { className: "bg-emerald-500 h-full w-[94%]" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 974,
                columnNumber: 23
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 973,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center text-slate-300 pt-1", children: [
                /* @__PURE__ */ jsxDEV("span", { children: "Filtracja Wirusów & Toksyn:" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 978,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold", children: "Klasa ISO-1 HEPA" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 979,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 977,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "w-full bg-slate-800 h-1.5 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxDEV("div", { className: "bg-cyan-500 h-full w-[99%]" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 982,
                columnNumber: 23
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 981,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 968,
              columnNumber: 19
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 967,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 951,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: [
              "Bujok Medical Guard: ",
              /* @__PURE__ */ jsxDEV("b", { className: "text-emerald-400", children: "ON" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 989,
                columnNumber: 71
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 989,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] text-purple-300 font-bold", children: "DNA Enforced" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 990,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 988,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 950,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-3xl bg-slate-900/90 border border-cyan-500/30 shadow-xl backdrop-blur-md flex flex-col justify-between", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-3 border-b border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40", children: /* @__PURE__ */ jsxDEV(Camera, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 1e3,
                  columnNumber: 23
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 999,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-black text-white", children: "Matryca Kamer CCTV 50P" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 1003,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-cyan-300 font-mono", children: "Terminal dotykowy na stole" }, void 0, false, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 1004,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 1002,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 998,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => {
                    playHoloSound("cctv");
                    setCctvNightVision(!cctvNightVision);
                  },
                  className: `px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-colors ${cctvNightVision ? "bg-emerald-500 text-slate-950" : "bg-slate-800 text-slate-300"}`,
                  children: cctvNightVision ? "NIGHT VISION" : "IR OFF"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 1007,
                  columnNumber: 19
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 997,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "mt-4 grid grid-cols-3 gap-1.5", children: cctvFeeds.map((cam) => {
              const isSelected = selectedCCTV === cam.id;
              return /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => {
                    playHoloSound("cctv");
                    setSelectedCCTV(cam.id);
                  },
                  className: `p-1.5 rounded-lg border text-left transition-all ${isSelected ? "bg-cyan-950/90 border-cyan-400 shadow-md shadow-cyan-950/60" : "bg-slate-950/80 border-slate-800 hover:border-slate-700"}`,
                  children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                      /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono font-bold text-white", children: cam.id.toUpperCase() }, void 0, false, {
                        fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                        lineNumber: 1037,
                        columnNumber: 27
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { className: `w-1.5 h-1.5 rounded-full ${cam.status === "ALERT" ? "bg-red-500 animate-ping" : "bg-emerald-400"}` }, void 0, false, {
                        fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                        lineNumber: 1038,
                        columnNumber: 27
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 1036,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-slate-400 block truncate mt-0.5", children: cam.location }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 1040,
                      columnNumber: 25
                    }, this)
                  ]
                },
                cam.id,
                true,
                {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 1024,
                  columnNumber: 23
                },
                this
              );
            }) }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 1020,
              columnNumber: 17
            }, this),
            (() => {
              const currentCam = cctvFeeds.find((c) => c.id === selectedCCTV) || cctvFeeds[0];
              return /* @__PURE__ */ jsxDEV("div", { className: `mt-3 p-3 rounded-2xl border ${cctvNightVision ? "bg-emerald-950/80 border-emerald-500/60 text-emerald-200" : "bg-slate-950 border-cyan-900/60 text-cyan-200"} relative overflow-hidden font-mono text-xs shadow-inner`, children: [
                /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:100%_3px] pointer-events-none" }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 1052,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center text-[10px] mb-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1 font-bold", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-red-500 animate-pulse" }, void 0, false, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 1056,
                      columnNumber: 27
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: [
                      "LIVE: ",
                      currentCam.name
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                      lineNumber: 1057,
                      columnNumber: 27
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 1055,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: [
                    currentCam.fps,
                    " FPS"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                    lineNumber: 1059,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 1054,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-300 mt-1", children: currentCam.description }, void 0, false, {
                  fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                  lineNumber: 1061,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 1049,
                columnNumber: 21
              }, this);
            })()
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 996,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "mt-4 pt-3 border-t border-slate-800 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-mono text-slate-400", children: "Rejestrator: 30 Dni" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 1068,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => {
                  playHoloSound("beep");
                  setLastActionMessage("Wygenerowano zrzut klatki CCTV do pamięci.");
                },
                className: "btn-titanium-steel px-3 py-1 text-xs rounded-lg font-bold",
                children: "Zapisz Klatkę"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 1069,
                columnNumber: 17
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 1067,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 995,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
        lineNumber: 891,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
      lineNumber: 526,
      columnNumber: 9
    }, this),
    viewMode === "tactical_console" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-3xl titanium-steel-panel shadow-2xl backdrop-blur-xl", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-700", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h2", { className: "text-lg font-black text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Terminal, { className: "w-5 h-5 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 1091,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "KONSOLA DOWODZENIA PENTHOUSE • TRYB OPERACYJNY" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 1092,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 1090,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 mt-1", children: "Militarny system obronny 50. piętra: Cewka Tesli, tarcza EMP, ryglowanie wind magnetycznych oraz kryptografia kwantowa." }, void 0, false, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 1094,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 1089,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setViewMode("hologram_room"),
            className: "btn-glass-polished px-4 py-2 text-xs font-mono font-bold flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ jsxDEV(Eye, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 1103,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Powrót do Widoku Sali" }, void 0, false, {
                fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
                lineNumber: 1104,
                columnNumber: 17
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 1099,
            columnNumber: 15
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
        lineNumber: 1088,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-slate-950/90 border border-slate-700", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center mb-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold font-mono text-cyan-300", children: "ZAGŁUSZACZ EMP DRONÓW" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 1112,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 1113,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 1111,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mb-3", children: "Zabezpiecza szklaną kopułę 50P przed wrogimi dronami szpiegowskimi." }, void 0, false, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 1115,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => {
                playHoloSound("switch");
                setDroneDefenseActive(!droneDefenseActive);
              },
              className: `btn-titanium-steel w-full py-1.5 text-xs rounded-xl ${droneDefenseActive ? "border-cyan-400 text-cyan-200" : "text-slate-400"}`,
              children: droneDefenseActive ? "EMP Aktywny (500m)" : "Włącz Zagłuszacz"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 1116,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 1110,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-slate-950/90 border border-slate-700", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center mb-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold font-mono text-amber-300", children: "POLARYZACJA SZYB" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 1132,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV(Sun, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 1133,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 1131,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mb-3", children: "Chroni salę przed oślepieniem zachodem słońca i laserami szpiegowskimi." }, void 0, false, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 1135,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => {
                playHoloSound("beep");
                setLastActionMessage("Zwiększono polaryzację szyb do 95%.");
              },
              className: "btn-titanium-steel w-full py-1.5 text-xs rounded-xl text-amber-200",
              children: "Polaryzuj Szyby (95%)"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 1136,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 1130,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-slate-950/90 border border-slate-700", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center mb-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold font-mono text-purple-300", children: "WINDA MAGNETYCZNA 50P" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 1150,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV(Lock, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 1151,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 1149,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mb-3", children: "Dostęp do penthausu wyłącznie z biometrycznym kluczem DNA Bujok." }, void 0, false, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 1153,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => {
                playHoloSound("switch");
                setLastActionMessage("Zablokowano szyb windy magnetycznej na piętrze 49.");
              },
              className: "btn-titanium-steel w-full py-1.5 text-xs rounded-xl text-purple-200",
              children: "Zablokuj Szyb Windy"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 1154,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 1148,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-slate-950/90 border border-slate-700", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center mb-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold font-mono text-emerald-300", children: "ŁĄCZE SATELITARNE QUANTUM" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 1168,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV(Satellite, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 1169,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 1167,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mb-3", children: "Bezpośredni szyfrowany link z flotą satelitów Bujok Medical Orbit-1." }, void 0, false, {
            fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
            lineNumber: 1171,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => {
                playHoloSound("beep");
                setLastActionMessage("Re-synchronizacja kluczy kwantowych z satelitą zakończona sukcesem.");
              },
              className: "btn-titanium-steel w-full py-1.5 text-xs rounded-xl text-emerald-200",
              children: "Re-synchronizuj Link"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
              lineNumber: 1172,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
          lineNumber: 1166,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
        lineNumber: 1108,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
      lineNumber: 1087,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
      lineNumber: 1086,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/HolographicPenthouseDeck.tsx",
    lineNumber: 413,
    columnNumber: 5
  }, this);
};

