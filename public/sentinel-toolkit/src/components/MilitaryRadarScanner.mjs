import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"]; const useRef = __vite__cjsImport1_react["useRef"]; const useMemo = __vite__cjsImport1_react["useMemo"]; const useCallback = __vite__cjsImport1_react["useCallback"];
import { motion } from "/sentinel-toolkit/vendor/framer-motion.js";
import {
  Crosshair,
  Skull,
  Shield,
  ShieldCheck,
  Zap,
  Volume2,
  VolumeX,
  Play,
  Pause,
  RefreshCw,
  Monitor,
  Radio,
  CheckCircle2,
  Layers,
  Terminal,
  Target,
  Flame,
  Lock,
  Sparkles
} from "/sentinel-toolkit/vendor/lucide-react.js";
import { safeStorage } from "/sentinel-toolkit/src/utils/selfRepairSystem.mjs";
import { gnidaSensor } from "/sentinel-toolkit/src/utils/gnidaAutoFreezeSensor.mjs";
import { AfricanHornetSwarmModal } from "/sentinel-toolkit/src/components/AfricanHornetSwarmModal.mjs";
import { ActiveRadarProcessRoster } from "/sentinel-toolkit/src/components/ActiveRadarProcessRoster.mjs";
export function getGnidaThreatScore(gnida) {
  if (typeof gnida.threatScore === "number") {
    return Math.min(100, Math.max(1, gnida.threatScore));
  }
  switch (gnida.threatLevel) {
    case "EKSTREMALNY":
      return 96;
    case "KRYTYCZNY":
      return 84;
    case "WYSOKI":
      return 74;
    case "SREDNI":
    default:
      return 58;
  }
}
export function getThreatColor(score) {
  if (score >= 90) {
    return {
      hex: "#ff003c",
      glowHex: "rgba(255, 0, 60, 0.95)",
      tailwindText: "text-red-500",
      tailwindBorder: "border-red-500",
      tailwindBg: "bg-red-500/20",
      label: "EKSTREMALNY (90-100%)",
      pulseDuration: 0.75
    };
  } else if (score >= 80) {
    return {
      hex: "#f43f5e",
      glowHex: "rgba(244, 63, 94, 0.85)",
      tailwindText: "text-rose-500",
      tailwindBorder: "border-rose-500",
      tailwindBg: "bg-rose-500/20",
      label: "KRYTYCZNY (80-89%)",
      pulseDuration: 1.05
    };
  } else if (score >= 68) {
    return {
      hex: "#f97316",
      glowHex: "rgba(249, 115, 22, 0.8)",
      tailwindText: "text-orange-400",
      tailwindBorder: "border-orange-500",
      tailwindBg: "bg-orange-500/20",
      label: "WYSOKI (68-79%)",
      pulseDuration: 1.45
    };
  } else {
    return {
      hex: "#facc15",
      glowHex: "rgba(250, 204, 21, 0.75)",
      tailwindText: "text-yellow-400",
      tailwindBorder: "border-yellow-500",
      tailwindBg: "bg-yellow-500/20",
      label: "OSTRZEGAWCZY (50-67%)",
      pulseDuration: 1.9
    };
  }
}
export const INITIAL_SECURED_LAYERS = [
  {
    layerIndex: 0,
    name: "Warstwa 0: Rdzeń Monolitu (Kernel NT Ring-0)",
    depthRangeKm: "0 - 25 KM",
    minDistance: 0,
    maxDistance: 0.25,
    isSecured: true,
    stage: "FORTIFIED",
    shieldPercent: 100,
    laserIntensity: 100,
    activeBeamsCount: 4,
    cleansedNodesCount: 1,
    description: "Centralne jądro operacyjne, Dispatcher syscall i Kernel Guard."
  },
  {
    layerIndex: 1,
    name: "Warstwa 1: Pamięć RAM & Magistrale Magistralne",
    depthRangeKm: "25 - 50 KM",
    minDistance: 0.25,
    maxDistance: 0.5,
    isSecured: true,
    stage: "FORTIFIED",
    shieldPercent: 100,
    laserIntensity: 100,
    activeBeamsCount: 4,
    cleansedNodesCount: 2,
    description: "Szyna pamięci RAM DDR5, strefy DLL i piaskownica NtSuspendProcess."
  },
  {
    layerIndex: 2,
    name: "Warstwa 2: Pulpit Monitora & Urządzenia I/O (HID)",
    depthRangeKm: "50 - 75 KM",
    minDistance: 0.5,
    maxDistance: 0.75,
    isSecured: true,
    stage: "FORTIFIED",
    shieldPercent: 100,
    laserIntensity: 100,
    activeBeamsCount: 4,
    cleansedNodesCount: 3,
    description: "Bufor ramki DWM, pulpit monitora, klawiatura i wskaźnik myszy."
  },
  {
    layerIndex: 3,
    name: "Warstwa 3: Perymetr Sieciowy NIC & Magazyn NVMe",
    depthRangeKm: "75 - 100 KM",
    minDistance: 0.75,
    maxDistance: 1,
    isSecured: true,
    stage: "FORTIFIED",
    shieldPercent: 100,
    laserIntensity: 100,
    activeBeamsCount: 4,
    cleansedNodesCount: 3,
    description: "Zewnętrzny perymetr sieciowy, zapora WFP i system plików dyskowych NTFS."
  }
];
export function getLayerIndexForDistance(distanceRatio) {
  if (distanceRatio <= 0.25) return 0;
  if (distanceRatio <= 0.5) return 1;
  if (distanceRatio <= 0.75) return 2;
  return 3;
}
const INITIAL_SYSTEM_IO_NODES = [
  {
    id: "node-monitor",
    name: "Monitor & Bufor Ramki (Display Pipeline)",
    code: "OUT-DWM-01",
    type: "OUTPUT",
    description: "Integralny pulpit nawigacyjny, menedżer okien DWM, Direct3D i strumień pikseli na ekran.",
    status: "RECONSTRUCTED",
    xRatio: 50,
    yRatio: 18,
    radarAngleDeg: 0,
    radarRingRadius: 0.72,
    trafficBandwidth: "4K @ 144Hz (18.2 Gbps)",
    compromisedByGnidaId: null,
    protectingBarrier: "TopMost Window Barrier & DirectFlip Sandbox",
    shieldLayerIndex: 2,
    isShielded: true
  },
  {
    id: "node-keyboard",
    name: "Klawiatura & Surowy Strumień HID (Raw Input)",
    code: "IN-KBD-02",
    type: "INPUT",
    description: "Sterownik i8042prt/USB HID, pętla zdarzeń klawiszy i kolejka WM_KEYDOWN.",
    status: "OPTIMAL",
    xRatio: 22,
    yRatio: 38,
    radarAngleDeg: 310,
    radarRingRadius: 0.65,
    trafficBandwidth: "1000 Hz Polling (64 B/s)",
    compromisedByGnidaId: null,
    protectingBarrier: "WH_KEYBOARD Hook Deflector",
    shieldLayerIndex: 2,
    isShielded: true
  },
  {
    id: "node-mouse",
    name: "Mysz & Wskaźnik Ekranowy (Pointer Engine)",
    code: "IN-PTR-03",
    type: "INPUT",
    description: "Kursor ekranowy, przechwytywanie fokusu myszy i granice ClipCursor.",
    status: "OPTIMAL",
    xRatio: 78,
    yRatio: 38,
    radarAngleDeg: 50,
    radarRingRadius: 0.65,
    trafficBandwidth: "8000 DPI (128 B/s)",
    compromisedByGnidaId: null,
    protectingBarrier: "Focus Theft Neutralizer",
    shieldLayerIndex: 2,
    isShielded: true
  },
  {
    id: "node-nic",
    name: "Karta Sieciowa NIC & Gniazda TCP/UDP",
    code: "IO-NIC-04",
    type: "INPUT_OUTPUT",
    description: "Interfejs sieciowy, wejście pakietów z internetu i wyjście eksfiltracji telemetrycznej.",
    status: "RECONSTRUCTED",
    xRatio: 15,
    yRatio: 65,
    radarAngleDeg: 230,
    radarRingRadius: 0.85,
    trafficBandwidth: "2.5 Gbps Full-Duplex",
    compromisedByGnidaId: null,
    protectingBarrier: "WFP Kernel Packet Firewall",
    shieldLayerIndex: 3,
    isShielded: true
  },
  {
    id: "node-ram",
    name: "Szyna Pamięci RAM & Mostek Pamięci Host",
    code: "BUS-RAM-05",
    type: "CORE_BUS",
    description: "Magistrala pamięci operacyjnej DDR5, przestrzeń adresowa jądra i bufor wstrzyknięć DLL.",
    status: "RECONSTRUCTED",
    xRatio: 50,
    yRatio: 50,
    radarAngleDeg: 180,
    radarRingRadius: 0.35,
    trafficBandwidth: "64 GB/s (DDR5-6000)",
    compromisedByGnidaId: null,
    protectingBarrier: "NtSuspendProcess Memory Sandbox",
    shieldLayerIndex: 1,
    isShielded: true
  },
  {
    id: "node-storage",
    name: "Subsystem Dyskowy NVMe & System Plików NTFS",
    code: "IO-NVME-06",
    type: "INPUT_OUTPUT",
    description: "Pamięć masowa, odczyt i zapis plików wykonywalnych PE, tablice MBR/GPT.",
    status: "RECONSTRUCTED",
    xRatio: 85,
    yRatio: 65,
    radarAngleDeg: 130,
    radarRingRadius: 0.82,
    trafficBandwidth: "7400 MB/s Read / 6800 MB/s Write",
    compromisedByGnidaId: null,
    protectingBarrier: "PE Header Sabotage & icacls Quarantine",
    shieldLayerIndex: 3,
    isShielded: true
  },
  {
    id: "node-usb",
    name: "Magistrala USB & Porty Peryferyjne",
    code: "IO-USB-07",
    type: "INPUT_OUTPUT",
    description: "Porty zewnętrzne USB-C / Thunderbolt, wektory fizycznego wprowadzania danych.",
    status: "OPTIMAL",
    xRatio: 30,
    yRatio: 82,
    radarAngleDeg: 200,
    radarRingRadius: 0.58,
    trafficBandwidth: "USB 4.0 (40 Gbps)",
    compromisedByGnidaId: null,
    protectingBarrier: "USB Device Descriptor Filter",
    shieldLayerIndex: 2,
    isShielded: true
  },
  {
    id: "node-audio",
    name: "Karta Dźwiękowa & Przetwornik Audio DAC",
    code: "OUT-AUD-08",
    type: "OUTPUT",
    description: "Wyjście sygnałów akustycznych, syntetyczne alarmy bojowe i bufor dźwiękowy.",
    status: "OPTIMAL",
    xRatio: 70,
    yRatio: 82,
    radarAngleDeg: 160,
    radarRingRadius: 0.58,
    trafficBandwidth: "32-bit / 192 kHz (HD Audio)",
    compromisedByGnidaId: null,
    protectingBarrier: "WASAPI Exclusive Stream Shield",
    shieldLayerIndex: 2,
    isShielded: true
  },
  {
    id: "node-kernel",
    name: "Dyspozytor Jądra & Pętla Komunikatów Win32",
    code: "CORE-NT-00",
    type: "CORE_BUS",
    description: "Centralny rdzeń monolityczny, obsługa wywołań systemowych syscall i kolejka GetMessage.",
    status: "OPTIMAL",
    xRatio: 50,
    yRatio: 35,
    radarAngleDeg: 90,
    radarRingRadius: 0.2,
    trafficBandwidth: "Ring 0 Dispatcher (0.1 ns)",
    compromisedByGnidaId: null,
    protectingBarrier: "PatchGuard & Kernel Guard Barrier",
    shieldLayerIndex: 0,
    isShielded: true
  }
];
const INITIAL_RADAR_GNIDAS = [
  {
    id: "gnida-01",
    name: "Gnida-01 [Nakładka Ekranowa Flutter]",
    gnidaType: "GNIDA_EKRANOWA",
    typeLabel: "Gnida Ekranowa (Screen Locker)",
    bearingDeg: 15,
    distanceRatio: 0.72,
    altitudeKm: 12.4,
    threatLevel: "EKSTREMALNY",
    threatScore: 96,
    state: "ZNISZCZONA",
    healthPercent: 0,
    associatedIONodeId: "node-monitor",
    signatureSha: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    activeProcessName: "flutter_screen_hijack.exe",
    aggressionDescription: "Wymuszała stałe okno HWND_TOPMOST na monitorze. Zneutralizowana, nagłówek PE wyzerowany, kordon postawiony.",
    infectionVector: "Zainfekowana biblioteka komponentów okienkowych pub.dev / Supply Chain",
    velocity: 420
  },
  {
    id: "gnida-02",
    name: "Gnida-02 [Szyfrator Masowy BlackCat]",
    gnidaType: "GNIDA_SZYFRUJACA",
    typeLabel: "Gnida Szyfrująca (Ransomware)",
    bearingDeg: 135,
    distanceRatio: 0.8,
    altitudeKm: 18.2,
    threatLevel: "EKSTREMALNY",
    threatScore: 98,
    state: "ZNISZCZONA",
    healthPercent: 0,
    associatedIONodeId: "node-storage",
    signatureSha: "7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
    activeProcessName: "blackcat_encryptor.exe",
    aggressionDescription: "Przejmowała wątki I/O dysku NVMe. Całkowicie zniszczona przez laser sektorowy, szyna I/O zabezpieczona.",
    infectionVector: "Zdalne wykonanie kodu przez podatność serwera VPN",
    velocity: 580
  },
  {
    id: "gnida-03",
    name: "Gnida-03 [Złodziej Danych RedLine]",
    gnidaType: "GNIDA_SZPIEGOWSKA",
    typeLabel: "Gnida Szpiegowska (Stealer)",
    bearingDeg: 225,
    distanceRatio: 0.83,
    altitudeKm: 9.8,
    threatLevel: "KRYTYCZNY",
    threatScore: 84,
    state: "ZNISZCZONA",
    healthPercent: 0,
    associatedIONodeId: "node-nic",
    signatureSha: "185f8db32271fe25f561a6fc938b2e264306ec304eda518007d1764826381969",
    activeProcessName: "redline_stealer_agent.exe",
    aggressionDescription: "Gniazda TCP do serwera C2 trwale odcięte. Gnida zlikwidowana kordonem sanitarnym.",
    infectionVector: "Skompromitowany instalator oprogramowania z sieci P2P",
    velocity: 310
  },
  {
    id: "gnida-04",
    name: "Gnida-04 [Wstrzykiwacz Pamięci GhostHook]",
    gnidaType: "GNIDA_PASOZYTNICZA",
    typeLabel: "Gnida Pasożytnicza (Memory Hook)",
    bearingDeg: 175,
    distanceRatio: 0.38,
    altitudeKm: 14.1,
    threatLevel: "WYSOKI",
    threatScore: 76,
    state: "ZNISZCZONA",
    healthPercent: 0,
    associatedIONodeId: "node-ram",
    signatureSha: "cb4771694f4a3636f4007b8a733792cb153164998782a2080a290238053a4792",
    activeProcessName: "ghost_ram_injector.dll",
    aggressionDescription: "Wstrzyknięcia pamięci operacyjnej zneutralizowane przez NtSuspendProcess. Wątki zlikwidowane.",
    infectionVector: "Podatność DLL Hijacking w zaufanej aplikacji lokalnej",
    velocity: 250
  },
  {
    id: "gnida-05",
    name: "Gnida-05 [Niszczyciel Dysków Hermetic]",
    gnidaType: "GNIDA_DESTRUKCYJNA",
    typeLabel: "Gnida Destrukcyjna (Disk Wiper)",
    bearingDeg: 285,
    distanceRatio: 0.65,
    altitudeKm: 22,
    threatLevel: "EKSTREMALNY",
    threatScore: 100,
    state: "ZNISZCZONA",
    healthPercent: 0,
    associatedIONodeId: "node-storage",
    signatureSha: "03c39385d38ff02a969b828bfebfa146e492b45070003cbba8d42cb3a95dcfc1",
    activeProcessName: "hermetic_mbr_wiper.sys",
    aggressionDescription: "Próba nadpisania MBR udaremniona. Sektor rozruchowy chroniony, proces zneutralizowany.",
    infectionVector: "Zainfekowana aktualizacja oprogramowania bazodanowego",
    velocity: 640
  }
];
export const MilitaryRadarScanner = () => {
  const [gnidas, setGnidas] = useState(() => {
    const saved = safeStorage.get("sentinel_radar_gnidas", INITIAL_RADAR_GNIDAS);
    return saved.map((g) => ({ ...g, state: "ZNISZCZONA", healthPercent: 0 }));
  });
  const [ioNodes, setIoNodes] = useState(() => {
    const saved = safeStorage.get("sentinel_radar_io_nodes", INITIAL_SYSTEM_IO_NODES);
    return saved.map((n) => ({
      ...n,
      status: "RECONSTRUCTED",
      isShielded: true,
      compromisedByGnidaId: null
    }));
  });
  const [securedLayers, setSecuredLayers] = useState(() => {
    return safeStorage.get("sentinel_radar_secured_layers", INITIAL_SECURED_LAYERS);
  });
  const [cascadeState, setCascadeState] = useState({
    stage: "FORTIFIED",
    isActive: true,
    currentSectorName: "Cały Monolit Systemowy (Warstwy 0-3)",
    currentBearingDeg: 0,
    currentDistanceRatio: 0.5,
    activeLaserOrigin: null,
    activeLaserTargets: [],
    securedLayers: INITIAL_SECURED_LAYERS,
    totalMalwareExterminated: true,
    overallFortressShieldPercent: 100,
    statusMessage: "👑 WSZYSTKIE GNIDY ZLIKWIDOWANE (FIRST KILL GNIDAS). 4 warstwy monolitu w 100% zabezpieczone kordonem pancernym i laserem!"
  });
  const [hunterState, setHunterState] = useState({
    callsign: "GEMINI-HUNTER-01",
    bearingDeg: 45,
    distanceRatio: 0.25,
    targetGnidaId: null,
    status: "VICTORY",
    repairProgress: 100,
    slaughterPower: 100,
    interceptSpeed: 820,
    killsCount: 5,
    fixedNodesCount: 9
  });
  const [isScanning, setIsScanning] = useState(true);
  const [sweepAngle, setSweepAngle] = useState(0);
  const [sweepSpeedRpm, setSweepSpeedRpm] = useState(24);
  const [selectedTargetId, setSelectedTargetId] = useState("gnida-01");
  const [activeViewMode, setActiveViewMode] = useState("RADAR_PPI");
  const [radarRangeKm, setRadarRangeKm] = useState(100);
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const [autoPurgeActive, setAutoPurgeActive] = useState(false);
  const [hornetModalOpen, setHornetModalOpen] = useState(false);
  const [combatLogs, setCombatLogs] = useState([
    `[SYS-BOOT] Inicjalizacja Radaru Wojskowego Monolitu Systemowego (Pasmo X / 9.4 GHz)`,
    `[FIRST KILL GNIDAS] Wykonano natychmiastowy ubój gnid: 100% pasożytów zlikwidowanych w RAM i na dysku.`,
    `[MONOLITH] Zmapowano 9 węzłów wejścia/wyjścia (I/O) z integracją pulpitu monitora. Węzły zrekonstruowane.`,
    `[BARIERA-KASKADOWA] 4-stopniowy system kordonu: Warstwy 0-3 zabezpieczone w 100% siatką laserową.`,
    `[GEMINI-AI] Łowca Gemini zneutralizował wszystkie aktywne zagrożenia. Status: WIKTORIA (VICTORY).`,
    `[CZUJNIK-GNID] Autonomiczny czujnik i daemon natychmiastowego auto-freezu (0 ms NtSuspendProcess) AKTYWNY.`
  ]);
  const [sensorStatus, setSensorStatus] = useState(() => gnidaSensor.getStatus());
  const [illuminatedGnidaIds, setIlluminatedGnidaIds] = useState({});
  const [radarListTab, setRadarListTab] = useState("PROCESS_LIST");
  const [processFilter, setProcessFilter] = useState("ALL");
  const [isForceRefreshing, setIsForceRefreshing] = useState(false);
  const [searchProcessTerm, setSearchProcessTerm] = useState("");
  useEffect(() => {
    const unsubscribe = gnidaSensor.subscribe((status) => {
      setSensorStatus(status);
    });
    const handleAutoFrozenEvent = (e) => {
      const detail = e.detail;
      if (detail) {
        addCombatLog(`[⚡ CZUJNIK GNID - AUTO-FREEZE] Natychmiastowe zamrożenie w RAM (0 ms): ${detail.targetName} -> Węzeł I/O przywrócony!`);
        const currentGnidas = safeStorage.get("sentinel_radar_gnidas", []);
        const currentNodes = safeStorage.get("sentinel_radar_io_nodes", []);
        if (currentGnidas.length) setGnidas(currentGnidas);
        if (currentNodes.length) setIoNodes(currentNodes);
      }
    };
    if (typeof window !== "undefined") {
      window.addEventListener("sentinel:gnida-auto-frozen", handleAutoFrozenEvent);
    }
    return () => {
      unsubscribe();
      if (typeof window !== "undefined") {
        window.removeEventListener("sentinel:gnida-auto-frozen", handleAutoFrozenEvent);
      }
    };
  }, []);
  const canvasRef = useRef(null);
  const audioCtxRef = useRef(null);
  const playRadarTone = useCallback((freq, durationMs, type = "sine") => {
    if (!isAudioEnabled) return;
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          audioCtxRef.current = new AudioContextClass();
        }
      }
      if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      if (audioCtxRef.current) {
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtxRef.current.currentTime);
        gain.gain.setValueAtTime(0.04, audioCtxRef.current.currentTime);
        gain.gain.exponentialRampToValueAtTime(1e-4, audioCtxRef.current.currentTime + durationMs / 1e3);
        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);
        osc.start();
        osc.stop(audioCtxRef.current.currentTime + durationMs / 1e3);
      }
    } catch {
    }
  }, [isAudioEnabled]);
  const selectedGnida = useMemo(() => {
    return gnidas.find((g) => g.id === selectedTargetId) || gnidas[0] || null;
  }, [gnidas, selectedTargetId]);
  const filteredGnidas = useMemo(() => {
    let list = gnidas;
    if (processFilter === "ACTIVE") {
      list = list.filter((g) => g.state !== "ZNISZCZONA");
    } else if (processFilter === "CRITICAL") {
      list = list.filter((g) => getGnidaThreatScore(g) >= 80);
    } else if (processFilter === "PURGED") {
      list = list.filter((g) => g.state === "ZNISZCZONA");
    }
    if (searchProcessTerm.trim()) {
      const q = searchProcessTerm.toLowerCase();
      list = list.filter(
        (g) => g.name.toLowerCase().includes(q) || g.activeProcessName.toLowerCase().includes(q) || g.typeLabel.toLowerCase().includes(q) || g.associatedIONodeId.toLowerCase().includes(q)
      );
    }
    return list;
  }, [gnidas, processFilter, searchProcessTerm]);
  const addCombatLog = useCallback((msg) => {
    const time = (/* @__PURE__ */ new Date()).toLocaleTimeString();
    setCombatLogs((prev) => [`[${time}] ${msg}`, ...prev.slice(0, 59)]);
  }, []);
  useEffect(() => {
    let animFrame;
    let lastTimestamp = performance.now();
    const renderLoop = (timestamp) => {
      const deltaSec = (timestamp - lastTimestamp) / 1e3;
      lastTimestamp = timestamp;
      if (isScanning) {
        const degPerSec = sweepSpeedRpm * 360 / 60;
        setSweepAngle((prev) => {
          const next = (prev + degPerSec * deltaSec) % 360;
          gnidas.forEach((g) => {
            const diff = Math.abs((next - g.bearingDeg + 540) % 360 - 180);
            if (diff < 9) {
              setIlluminatedGnidaIds((ill) => {
                const now = Date.now();
                if (ill[g.id] && now - ill[g.id] < 1200) return ill;
                return { ...ill, [g.id]: now };
              });
            }
          });
          return next;
        });
      }
      animFrame = requestAnimationFrame(renderLoop);
    };
    animFrame = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(animFrame);
  }, [isScanning, sweepSpeedRpm, gnidas]);
  const handleTriggerRadarOmniScan = () => {
    setIsForceRefreshing(true);
    playRadarTone(1200, 200, "square");
    addCombatLog(`[RADAR-OMNI] Wymuszono pełny impuls skanowania aktywnego (Pasmo X / 9.4 GHz). Odświeżono listę procesów.`);
    const now = Date.now();
    const updatedIllumination = {};
    gnidas.forEach((g, idx) => {
      updatedIllumination[g.id] = now + idx * 60;
    });
    setIlluminatedGnidaIds(updatedIllumination);
    setTimeout(() => {
      setIsForceRefreshing(false);
    }, 1400);
  };
  const triggerAntivirusCascade = useCallback((targetGnida) => {
    const targetLayerIdx = getLayerIndexForDistance(targetGnida.distanceRatio);
    playRadarTone(950, 180, "square");
    addCombatLog(`[🛡️ BARIERA NATYCHMIASTOWA - 0 ms] Kordon sanitarny aktywowany w sektorze ${targetGnida.name}! Pamięć RAM, rejestry i magistrala ${targetGnida.associatedIONodeId} zablokowane.`);
    setGnidas((prev) => prev.map((g) => g.id === targetGnida.id ? { ...g, state: "ZNISZCZONA", healthPercent: 0 } : g));
    setIoNodes((prev) => prev.map((n) => n.id === targetGnida.associatedIONodeId ? { ...n, status: "RECONSTRUCTED", isShielded: true, compromisedByGnidaId: null } : n));
    setSecuredLayers((prev) => prev.map((l) => {
      if (l.layerIndex === targetLayerIdx) {
        return {
          ...l,
          isSecured: true,
          stage: "IMMEDIATE_LOCK",
          shieldPercent: Math.min(100, l.shieldPercent + 35),
          cleansedNodesCount: l.cleansedNodesCount + 1,
          securedTimestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString()
        };
      }
      return l;
    }));
    setCascadeState({
      stage: "IMMEDIATE_LOCK",
      isActive: true,
      currentSectorName: targetGnida.name,
      currentBearingDeg: targetGnida.bearingDeg,
      currentDistanceRatio: targetGnida.distanceRatio,
      cleansedGnidaName: targetGnida.name,
      activeLaserOrigin: { x: targetGnida.bearingDeg, y: targetGnida.distanceRatio, angle: targetGnida.bearingDeg },
      activeLaserTargets: [],
      securedLayers,
      totalMalwareExterminated: false,
      overallFortressShieldPercent: 65,
      statusMessage: `[KROK 1: 0 ms] Natychmiastowy kordon sanitarny postawiony w sektorze ${targetGnida.bearingDeg}°.`
    });
    setTimeout(() => {
      playRadarTone(1250, 300, "sawtooth");
      addCombatLog(`[⚡ LASER OBRONY AKTYWNEJ] Zogniskowana wiązka laserowa z aktualnego sektora ${targetGnida.bearingDeg}° wypala wszelkie pozostałości kodu malware.`);
      setSecuredLayers((prev) => prev.map((l) => {
        if (l.layerIndex === targetLayerIdx) {
          return {
            ...l,
            stage: "SECTOR_LASER",
            laserIntensity: 100,
            activeBeamsCount: l.activeBeamsCount + 3,
            shieldPercent: Math.min(100, l.shieldPercent + 20)
          };
        }
        return l;
      }));
      setCascadeState((prev) => ({
        ...prev,
        stage: "SECTOR_LASER",
        statusMessage: `[KROK 2] Laser obrony aktywnej wypala wektor infekcji w sektorze ${targetGnida.bearingDeg}°.`
      }));
      setTimeout(() => {
        const neighborLayers = [
          Math.max(0, targetLayerIdx - 1),
          Math.min(3, targetLayerIdx + 1)
        ].filter((idx) => idx !== targetLayerIdx);
        playRadarTone(750, 400, "triangle");
        const neighborNames = neighborLayers.map((idx) => `Warstwa ${idx}`).join(" oraz ");
        addCombatLog(`[🌐 KASKADA WARSTWOWA] Propagacja bariery antywirusowej na sąsiednie warstwy: ${neighborNames}. Siatka laserowa zsynchronizowana.`);
        setIoNodes((prev) => prev.map((node) => {
          const nodeLayer = typeof node.shieldLayerIndex === "number" ? node.shieldLayerIndex : 2;
          if (neighborLayers.includes(nodeLayer) || nodeLayer === targetLayerIdx) {
            return { ...node, isShielded: true };
          }
          return node;
        }));
        setSecuredLayers((prev) => prev.map((l) => {
          if (neighborLayers.includes(l.layerIndex)) {
            return {
              ...l,
              isSecured: true,
              stage: "NEIGHBOR_CASCADE",
              shieldPercent: Math.min(100, l.shieldPercent + 45),
              laserIntensity: 85,
              activeBeamsCount: 2
            };
          }
          return l;
        }));
        setCascadeState((prev) => ({
          ...prev,
          stage: "NEIGHBOR_CASCADE",
          statusMessage: `[KROK 3] Kaskadowe sprzężenie tarczy na sąsiednie warstwy (${neighborNames}).`
        }));
        setTimeout(() => {
          setSecuredLayers((prev) => {
            const currentGnidas = safeStorage.get("sentinel_radar_gnidas", gnidas);
            const remaining = currentGnidas.filter((g) => g.id !== targetGnida.id && g.state !== "ZNISZCZONA");
            const isTotal = remaining.length === 0;
            const updatedLayers = prev.map((l) => ({
              ...l,
              stage: "FORTIFIED",
              shieldPercent: isTotal ? 100 : Math.max(l.shieldPercent, l.isSecured ? 95 : 30),
              isSecured: isTotal ? true : l.isSecured
            }));
            if (isTotal) {
              playRadarTone(1100, 600, "triangle");
              addCombatLog(`[🏆 CAŁKOWITA EKSTERMINACJA MALWARE] Wszystkie 4 warstwy systemowe objęte permanentną barierą antywirusową. Zagrożenie w 100% wyeliminowane!`);
              setCascadeState((c) => ({
                ...c,
                stage: "FORTIFIED",
                totalMalwareExterminated: true,
                overallFortressShieldPercent: 100,
                statusMessage: "👑 Monolit w 100% zabezpieczony. Trwała bariera laserowa i kordon kwarantanny aktywne na wszystkich 4 warstwach!"
              }));
            } else {
              setCascadeState((c) => ({
                ...c,
                stage: "FORTIFIED",
                totalMalwareExterminated: false,
                overallFortressShieldPercent: Math.min(95, c.overallFortressShieldPercent + 12),
                statusMessage: `Oczyszczony obszar trwale zabezpieczony barierą antywirusową do momentu całkowitej eksterminacji malware. Pozostało celów: ${remaining.length}.`
              }));
            }
            return updatedLayers;
          });
        }, 550);
      }, 480);
    }, 380);
  }, [gnidas, playRadarTone, addCombatLog, securedLayers]);
  const triggerFullExterminationCascade = () => {
    addCombatLog(`[PROTOKÓŁ WOJSKOWY] Uruchomiono procedurę Całkowitej Eksterminacji Malware z Kaskadą Barier i Siatką Laserową.`);
    playRadarTone(1300, 500, "square");
    setAutoPurgeActive(true);
    const activeTargets = gnidas.filter((g) => g.state !== "ZNISZCZONA");
    if (activeTargets.length === 0) {
      setSecuredLayers((prev) => prev.map((l) => ({
        ...l,
        isSecured: true,
        stage: "FORTIFIED",
        shieldPercent: 100,
        laserIntensity: 100,
        activeBeamsCount: 4
      })));
      setCascadeState((c) => ({
        ...c,
        stage: "FORTIFIED",
        totalMalwareExterminated: true,
        overallFortressShieldPercent: 100,
        statusMessage: "👑 Wszystkie 4 warstwy monolitu w 100% zabezpieczone kordonem pancernym i laserem."
      }));
      return;
    }
    triggerAntivirusCascade(activeTargets[0]);
  };
  const executeKillAllGnidasNow = useCallback(() => {
    playRadarTone(1400, 600, "square");
    addCombatLog(`[💥 ROZKAZ WOJSKOWY: FIRST KILL GNIDAS] Natychmiastowy ubój i neutralizacja WSZYSTKICH Gnid w Monolicie!`);
    setGnidas((prev) => {
      const slaughtered = prev.map((g) => {
        addCombatLog(`[UBÓJ GNIDY] Zlikwidowano pasożyta: ${g.name} (${g.activeProcessName}). Wyzerowano nagłówek MZ/PE, odcięto kursor i pamięć RAM.`);
        return {
          ...g,
          state: "ZNISZCZONA",
          healthPercent: 0
        };
      });
      safeStorage.set("sentinel_radar_gnidas", slaughtered);
      return slaughtered;
    });
    setIoNodes((prev) => {
      const restored = prev.map((node) => ({
        ...node,
        status: "RECONSTRUCTED",
        compromisedByGnidaId: null,
        isShielded: true
      }));
      safeStorage.set("sentinel_radar_io_nodes", restored);
      return restored;
    });
    const fullyFortifiedLayers = INITIAL_SECURED_LAYERS.map((l) => ({
      ...l,
      isSecured: true,
      stage: "FORTIFIED",
      shieldPercent: 100,
      laserIntensity: 100,
      activeBeamsCount: 4,
      cleansedNodesCount: 3,
      securedTimestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString()
    }));
    setSecuredLayers(fullyFortifiedLayers);
    safeStorage.set("sentinel_radar_secured_layers", fullyFortifiedLayers);
    setCascadeState({
      stage: "FORTIFIED",
      isActive: true,
      currentSectorName: "Wszystkie Sektory Monolitu (0-360°)",
      currentBearingDeg: 0,
      currentDistanceRatio: 0.5,
      activeLaserOrigin: null,
      activeLaserTargets: [],
      securedLayers: fullyFortifiedLayers,
      totalMalwareExterminated: true,
      overallFortressShieldPercent: 100,
      statusMessage: "👑 WSZYSTKIE GNIDY ZOSTAŁY ZLIKWIDOWANE (FIRST KILL GNIDAS)! Kordon antywirusowy i siatka laserowa w 100% zabezpieczyły monolit."
    });
    setHunterState((prev) => ({
      ...prev,
      status: "VICTORY",
      killsCount: prev.killsCount + 5,
      slaughterPower: 100,
      fixedNodesCount: 9,
      targetGnidaId: null,
      repairProgress: 100
    }));
    setAutoPurgeActive(false);
    try {
      const procs = safeStorage.get("sentinel_simulated_processes", []);
      if (Array.isArray(procs)) {
        const killedProcs = procs.map((p) => ({ ...p, status: "neutralized", isBlocked: true, opacity: 0.1 }));
        safeStorage.set("sentinel_simulated_processes", killedProcs);
      }
    } catch {
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("sentinel:all-gnidas-killed"));
    }
  }, [playRadarTone, addCombatLog]);
  useEffect(() => {
    const handleGlobalKill = () => {
      executeKillAllGnidasNow();
    };
    if (typeof window !== "undefined") {
      window.addEventListener("sentinel:kill-all-gnidas", handleGlobalKill);
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("sentinel:kill-all-gnidas", handleGlobalKill);
      }
    };
  }, [executeKillAllGnidasNow]);
  useEffect(() => {
    if (!autoPurgeActive) return;
    const interval = setInterval(() => {
      const activeTargets = gnidas.filter((g) => g.state !== "ZNISZCZONA");
      if (activeTargets.length === 0) {
        setAutoPurgeActive(false);
        setHunterState((prev) => ({
          ...prev,
          status: "PATROL",
          targetGnidaId: null,
          repairProgress: 100
        }));
        addCombatLog(`[SEKTOR OCZYSZCZONY] Wszystkie Gnidy zostały w 100% zlikwidowane. Monolit systemowy i monitor bezpieczne.`);
        playRadarTone(880, 400, "triangle");
        return;
      }
      const currentTarget = activeTargets[0];
      setHunterState((prev) => {
        const angleDiff = (currentTarget.bearingDeg - prev.bearingDeg + 360) % 360;
        const stepAngle = angleDiff > 180 ? -12 : 12;
        const newAngle = (prev.bearingDeg + stepAngle + 360) % 360;
        const newDist = prev.distanceRatio + (currentTarget.distanceRatio - prev.distanceRatio) * 0.35;
        return {
          ...prev,
          bearingDeg: newAngle,
          distanceRatio: newDist,
          targetGnidaId: currentTarget.id,
          status: "LOCK_ON",
          activeBeamAngle: currentTarget.bearingDeg
        };
      });
      setGnidas((prevGnidas) => {
        return prevGnidas.map((g) => {
          if (g.id !== currentTarget.id) return g;
          if (g.state === "WYKRYTA") {
            addCombatLog(`[ŁOWCA GEMINI] Namierzenie wiązką radarową: ${g.name} (Węzeł: ${g.associatedIONodeId})`);
            playRadarTone(600, 150, "sawtooth");
            return { ...g, state: "NAMIERZONA" };
          } else if (g.state === "NAMIERZONA") {
            addCombatLog(`[OSTRZAŁ RAM] NtSuspendProcess wstrzyknięty do ${g.activeProcessName}. Wątki zamrożone.`);
            playRadarTone(750, 180, "square");
            return { ...g, state: "OSTRZAL_W_TOKU", healthPercent: 50 };
          } else if (g.state === "OSTRZAL_W_TOKU") {
            setTimeout(() => {
              triggerAntivirusCascade(g);
            }, 50);
            setHunterState((h) => ({
              ...h,
              killsCount: h.killsCount + 1,
              fixedNodesCount: h.fixedNodesCount + 1,
              repairProgress: Math.min(100, h.repairProgress + 15)
            }));
            return { ...g, state: "ZNISZCZONA", healthPercent: 0 };
          }
          return g;
        });
      });
    }, 1200);
    return () => clearInterval(interval);
  }, [autoPurgeActive, gnidas, addCombatLog, playRadarTone, triggerAntivirusCascade]);
  useEffect(() => {
    safeStorage.set("sentinel_radar_gnidas", gnidas);
    safeStorage.set("sentinel_radar_io_nodes", ioNodes);
    safeStorage.set("sentinel_radar_secured_layers", securedLayers);
  }, [gnidas, ioNodes, securedLayers]);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(centerX, centerY) - 20;
    ctx.fillStyle = "#030806";
    ctx.fillRect(0, 0, width, height);
    const radialGrad = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, radius);
    radialGrad.addColorStop(0, "rgba(0, 35, 15, 0.7)");
    radialGrad.addColorStop(0.7, "rgba(0, 20, 8, 0.85)");
    radialGrad.addColorStop(1, "rgba(1, 10, 4, 0.98)");
    ctx.fillStyle = radialGrad;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fill();
    const ringFractions = [0.25, 0.5, 0.75, 1];
    const ringLabels = ["25 KM (Rdzeń NT)", "50 KM (Pamięć RAM)", "75 KM (Monitor & I/O)", "100 KM (Perymetr)"];
    securedLayers.forEach((layer, idx) => {
      if (layer.isSecured) {
        const innerR = idx === 0 ? 0 : radius * ringFractions[idx - 1];
        const outerR = radius * ringFractions[idx];
        ctx.save();
        ctx.beginPath();
        ctx.arc(centerX, centerY, outerR, 0, Math.PI * 2);
        if (innerR > 0) {
          ctx.arc(centerX, centerY, innerR, 0, Math.PI * 2, true);
        }
        ctx.closePath();
        if (layer.stage === "IMMEDIATE_LOCK") {
          ctx.fillStyle = "rgba(0, 255, 200, 0.16)";
        } else if (layer.stage === "SECTOR_LASER") {
          ctx.fillStyle = "rgba(0, 240, 255, 0.22)";
        } else if (layer.stage === "NEIGHBOR_CASCADE") {
          ctx.fillStyle = "rgba(16, 185, 129, 0.20)";
        } else {
          ctx.fillStyle = "rgba(5, 150, 105, 0.12)";
        }
        ctx.fill();
        ctx.restore();
      }
    });
    ringFractions.forEach((frac, idx) => {
      const r = radius * frac;
      const layer = securedLayers[idx];
      const isSecured = layer?.isSecured;
      ctx.beginPath();
      ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
      ctx.strokeStyle = isSecured ? "rgba(0, 255, 200, 0.75)" : idx === 3 ? "rgba(0, 255, 100, 0.5)" : "rgba(0, 255, 100, 0.2)";
      ctx.lineWidth = isSecured ? 2.2 : idx === 3 ? 2 : 1;
      ctx.setLineDash(idx === 3 || isSecured ? [] : [4, 4]);
      if (isSecured) {
        ctx.shadowColor = "#00ffcc";
        ctx.shadowBlur = 8;
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.setLineDash([]);
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillStyle = isSecured ? "#00ffcc" : "rgba(0, 255, 100, 0.6)";
      const statusSuffix = isSecured ? ` [🛡️ ${layer.shieldPercent}% TARCZA]` : "";
      ctx.fillText(`${ringLabels[idx]}${statusSuffix}`, centerX + 8, centerY - r + 12);
    });
    for (let deg = 0; deg < 360; deg += 30) {
      const rad = (deg - 90) * (Math.PI / 180);
      const xEnd = centerX + radius * Math.cos(rad);
      const yEnd = centerY + radius * Math.sin(rad);
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(xEnd, yEnd);
      ctx.strokeStyle = deg % 90 === 0 ? "rgba(0, 255, 100, 0.35)" : "rgba(0, 255, 100, 0.12)";
      ctx.lineWidth = deg % 90 === 0 ? 1.5 : 0.8;
      ctx.stroke();
      const labelDist = radius + 12;
      const xLbl = centerX + labelDist * Math.cos(rad);
      const yLbl = centerY + labelDist * Math.sin(rad);
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillStyle = deg % 90 === 0 ? "rgba(0, 255, 150, 0.9)" : "rgba(0, 255, 100, 0.5)";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`${deg}°`, xLbl, yLbl);
    }
    if (cascadeState.isActive && (cascadeState.stage === "SECTOR_LASER" || cascadeState.stage === "NEIGHBOR_CASCADE" || cascadeState.stage === "IMMEDIATE_LOCK")) {
      const targetRad = (cascadeState.currentBearingDeg - 90) * (Math.PI / 180);
      const targetDist = radius * cascadeState.currentDistanceRatio;
      const tx = centerX + targetDist * Math.cos(targetRad);
      const ty = centerY + targetDist * Math.sin(targetRad);
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(tx, ty);
      ctx.strokeStyle = cascadeState.stage === "SECTOR_LASER" ? "#ff0055" : "#00ffff";
      ctx.lineWidth = 3.5;
      ctx.shadowColor = cascadeState.stage === "SECTOR_LASER" ? "#ff0055" : "#00ffff";
      ctx.shadowBlur = 20;
      ctx.stroke();
      ctx.shadowBlur = 0;
      const arcStart = targetRad - 0.4;
      const arcEnd = targetRad + 0.4;
      ctx.beginPath();
      ctx.arc(centerX, centerY, targetDist, arcStart, arcEnd);
      ctx.strokeStyle = "rgba(0, 255, 240, 0.9)";
      ctx.lineWidth = 2.5;
      ctx.shadowColor = "#00ffff";
      ctx.shadowBlur = 15;
      ctx.stroke();
      ctx.shadowBlur = 0;
      if (cascadeState.stage === "NEIGHBOR_CASCADE") {
        [-0.3, 0.3].forEach((offset) => {
          const spokeRad = targetRad + offset;
          const sx = centerX + radius * 0.9 * Math.cos(spokeRad);
          const sy = centerY + radius * 0.9 * Math.sin(spokeRad);
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(sx, sy);
          ctx.strokeStyle = "rgba(52, 211, 153, 0.85)";
          ctx.lineWidth = 2;
          ctx.shadowColor = "#34d399";
          ctx.shadowBlur = 12;
          ctx.stroke();
          ctx.shadowBlur = 0;
        });
      }
    }
    ioNodes.forEach((node) => {
      const rad = (node.radarAngleDeg - 90) * (Math.PI / 180);
      const dist = radius * node.radarRingRadius;
      const x = centerX + dist * Math.cos(rad);
      const y = centerY + dist * Math.sin(rad);
      const isCompromised = node.status === "COMPROMISED";
      const isReconstructed = node.status === "RECONSTRUCTED";
      const isShielded = node.isShielded || isReconstructed;
      if (isShielded) {
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i * 60 - 30) * (Math.PI / 180);
          const hx2 = x + 16 * Math.cos(a);
          const hy2 = y + 16 * Math.sin(a);
          if (i === 0) ctx.moveTo(hx2, hy2);
          else ctx.lineTo(hx2, hy2);
        }
        ctx.closePath();
        ctx.strokeStyle = "#00ffcc";
        ctx.fillStyle = "rgba(0, 255, 204, 0.18)";
        ctx.lineWidth = 1.8;
        ctx.shadowColor = "#00ffcc";
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
      ctx.beginPath();
      ctx.rect(x - 9, y - 9, 18, 18);
      ctx.fillStyle = isCompromised ? "rgba(255, 50, 50, 0.25)" : isShielded ? "rgba(0, 255, 200, 0.28)" : "rgba(0, 150, 255, 0.2)";
      ctx.strokeStyle = isCompromised ? "#ff3344" : isShielded ? "#00ffcc" : "#00bbff";
      ctx.lineWidth = 1.5;
      ctx.fill();
      ctx.stroke();
      if (node.id === "node-monitor") {
        ctx.fillStyle = "#ffeedd";
        ctx.font = "bold 8px monospace";
        ctx.fillText("MONITOR", x, y - 14);
      }
      ctx.font = "8px monospace";
      ctx.fillStyle = isCompromised ? "#ff8888" : isShielded ? "#00ffcc" : "#88eeff";
      ctx.fillText(node.code, x, y + 15);
    });
    const sweepRad = (sweepAngle - 90) * (Math.PI / 180);
    const trailSegments = 25;
    const trailAngleSpan = 0.55;
    for (let i = 0; i < trailSegments; i++) {
      const startA = sweepRad - trailAngleSpan * (i + 1) / trailSegments;
      const endA = sweepRad - trailAngleSpan * i / trailSegments;
      const alpha = (1 - i / trailSegments) * 0.22;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startA, endA);
      ctx.closePath();
      ctx.fillStyle = `rgba(0, 255, 120, ${alpha})`;
      ctx.fill();
    }
    const sweepX = centerX + radius * Math.cos(sweepRad);
    const sweepY = centerY + radius * Math.sin(sweepRad);
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(sweepX, sweepY);
    ctx.strokeStyle = "rgba(180, 255, 200, 0.95)";
    ctx.lineWidth = 2.2;
    ctx.shadowColor = "rgba(0, 255, 120, 0.8)";
    ctx.shadowBlur = 10;
    ctx.stroke();
    ctx.shadowBlur = 0;
    gnidas.forEach((gnida) => {
      const score = getGnidaThreatScore(gnida);
      const colorCfg = getThreatColor(score);
      const gnidaRad = (gnida.bearingDeg - 90) * (Math.PI / 180);
      const gnidaDist = radius * gnida.distanceRatio;
      const x = centerX + gnidaDist * Math.cos(gnidaRad);
      const y = centerY + gnidaDist * Math.sin(gnidaRad);
      const isDestroyed = gnida.state === "ZNISZCZONA";
      const isSelected = gnida.id === selectedTargetId;
      if (isDestroyed) {
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(100, 100, 100, 0.4)";
        ctx.strokeStyle = "#555555";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fill();
        ctx.font = "8px monospace";
        ctx.fillStyle = "#666666";
        ctx.fillText(`[PURGED]`, x, y + 10);
        return;
      }
      const blipSize = isSelected ? 8 : 6;
      ctx.beginPath();
      ctx.moveTo(x, y - blipSize);
      ctx.lineTo(x + blipSize, y);
      ctx.lineTo(x, y + blipSize);
      ctx.lineTo(x - blipSize, y);
      ctx.closePath();
      ctx.fillStyle = colorCfg.hex;
      ctx.shadowColor = colorCfg.glowHex;
      ctx.shadowBlur = isSelected ? 16 : 10;
      ctx.fill();
      ctx.shadowBlur = 0;
      if (isSelected) {
        ctx.beginPath();
        ctx.arc(x, y, 15, 0, Math.PI * 2);
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      const vectorRad = gnidaRad + Math.PI / 4;
      const vecEndX = x + 18 * Math.cos(vectorRad);
      const vecEndY = y + 18 * Math.sin(vectorRad);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(vecEndX, vecEndY);
      ctx.strokeStyle = colorCfg.hex;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.font = 'bold 9px "JetBrains Mono", monospace';
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "left";
      ctx.fillText(`${gnida.name.split(" ")[0]}`, x + 10, y - 4);
      ctx.font = "bold 8px monospace";
      ctx.fillStyle = colorCfg.hex;
      ctx.fillText(`THREAT ${score}% | ALT ${gnida.altitudeKm}k`, x + 10, y + 6);
      ctx.textAlign = "center";
    });
    const hunterRad = (hunterState.bearingDeg - 90) * (Math.PI / 180);
    const hunterDist = radius * hunterState.distanceRatio;
    const hx = centerX + hunterDist * Math.cos(hunterRad);
    const hy = centerY + hunterDist * Math.sin(hunterRad);
    if (hunterState.targetGnidaId) {
      const target = gnidas.find((g) => g.id === hunterState.targetGnidaId);
      if (target && target.state !== "ZNISZCZONA") {
        const txRad = (target.bearingDeg - 90) * (Math.PI / 180);
        const txDist = radius * target.distanceRatio;
        const tx = centerX + txDist * Math.cos(txRad);
        const ty = centerY + txDist * Math.sin(txRad);
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(tx, ty);
        ctx.strokeStyle = "rgba(0, 255, 230, 0.85)";
        ctx.lineWidth = 2.5;
        ctx.shadowColor = "#00ffff";
        ctx.shadowBlur = 15;
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(tx, ty, 8, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 255, 255, 0.6)";
        ctx.fill();
      }
    }
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(hunterRad + Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(9, 10);
    ctx.lineTo(0, 6);
    ctx.lineTo(-9, 10);
    ctx.closePath();
    ctx.fillStyle = "#00ffff";
    ctx.shadowColor = "#00ffff";
    ctx.shadowBlur = 14;
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();
    ctx.font = 'bold 9px "JetBrains Mono", monospace';
    ctx.fillStyle = "#00ffff";
    ctx.fillText(`⚡ ${hunterState.callsign}`, hx, hy - 16);
    ctx.font = "8px monospace";
    ctx.fillStyle = "#88ffff";
    ctx.fillText(`STAN: ${hunterState.status}`, hx, hy + 16);
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    for (let y = 0; y < height; y += 4) {
      ctx.fillRect(0, y, width, 1.5);
    }
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius + 2, 0, Math.PI * 2);
    ctx.strokeStyle = "#00ff88";
    ctx.lineWidth = 3;
    ctx.stroke();
  }, [sweepAngle, gnidas, ioNodes, hunterState, selectedTargetId, securedLayers, cascadeState]);
  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(centerX, centerY) - 20;
    for (const gnida of gnidas) {
      const gnidaRad = (gnida.bearingDeg - 90) * (Math.PI / 180);
      const gnidaDist = radius * gnida.distanceRatio;
      const gx = centerX + gnidaDist * Math.cos(gnidaRad);
      const gy = centerY + gnidaDist * Math.sin(gnidaRad);
      const dist = Math.hypot(clickX - gx, clickY - gy);
      if (dist < 22) {
        setSelectedTargetId(gnida.id);
        playRadarTone(900, 100, "sine");
        addCombatLog(`[RADAR-MANUAL] Zaznaczono cel: ${gnida.name} na azymucie ${gnida.bearingDeg}°.`);
        return;
      }
    }
  };
  const handleOrderHunterSlaughter = (gnida) => {
    if (gnida.state === "ZNISZCZONA") return;
    addCombatLog(`[ROZKAZ BOJOWY] Łowca Gemini wysłany do natychmiastowego uboju celu: ${gnida.name}`);
    playRadarTone(1050, 200, "triangle");
    setHunterState((prev) => ({
      ...prev,
      targetGnidaId: gnida.id,
      status: "INTERCEPTING",
      bearingDeg: gnida.bearingDeg,
      distanceRatio: gnida.distanceRatio
    }));
    setTimeout(() => {
      setHunterState((prev) => ({ ...prev, status: "LOCK_ON" }));
      playRadarTone(800, 200, "square");
      setTimeout(() => {
        setGnidas((prev) => prev.map((g) => {
          if (g.id === gnida.id) {
            return { ...g, state: "ZNISZCZONA", healthPercent: 0 };
          }
          return g;
        }));
        setIoNodes((prev) => prev.map((n) => {
          if (n.id === gnida.associatedIONodeId) {
            return { ...n, status: "RECONSTRUCTED", compromisedByGnidaId: null };
          }
          return n;
        }));
        setHunterState((prev) => ({
          ...prev,
          status: "PATROL",
          killsCount: prev.killsCount + 1,
          fixedNodesCount: prev.fixedNodesCount + 1,
          repairProgress: Math.min(100, prev.repairProgress + 20)
        }));
        addCombatLog(`[EKSTERMINACJA] Gnida ${gnida.name} zlikwidowana. Węzeł I/O zrekonstruowany.`);
        playRadarTone(440, 350, "sawtooth");
      }, 1e3);
    }, 800);
  };
  const handleSpawnCustomGnida = () => {
    const types = ["GNIDA_EKRANOWA", "GNIDA_SZYFRUJACA", "GNIDA_SZPIEGOWSKA", "GNIDA_PASOZYTNICZA"];
    const randomType = types[Math.floor(Math.random() * types.length)];
    const id = `gnida-${Date.now().toString().slice(-4)}`;
    const angle = Math.floor(Math.random() * 360);
    const dist = 0.4 + Math.random() * 0.45;
    const score = Math.floor(58 + Math.random() * 42);
    let threatLevel = "SREDNI";
    if (score >= 90) threatLevel = "EKSTREMALNY";
    else if (score >= 80) threatLevel = "KRYTYCZNY";
    else if (score >= 68) threatLevel = "WYSOKI";
    const newGnida = {
      id,
      name: `Gnida-${id.slice(-2)} [Pasożyt Sektorowy]`,
      gnidaType: randomType,
      typeLabel: "Gnida Inwazyjna (Dynamic Spawn)",
      bearingDeg: angle,
      distanceRatio: dist,
      altitudeKm: Math.round(5 + Math.random() * 20),
      threatLevel,
      threatScore: score,
      state: "WYKRYTA",
      healthPercent: 100,
      associatedIONodeId: "node-monitor",
      signatureSha: Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(""),
      activeProcessName: `rogue_gnida_${id.slice(-2)}.exe`,
      aggressionDescription: "Wykryto nową agresywną próbę przejęcia strumienia danych ekranu monitora.",
      infectionVector: "Zdalne wstrzyknięcie pamięci payloadu",
      velocity: 450
    };
    setGnidas((prev) => [newGnida, ...prev]);
    setSelectedTargetId(newGnida.id);
    addCombatLog(`[ALARM RADAROWY] Wykryto nową wrogą Gnidę na azymucie ${angle}° (Zasięg: ${Math.round(dist * 100)} km, Threat Score: ${score}%)!`);
    playRadarTone(950, 300, "sawtooth");
  };
  const handleRebootRadarSubsystem = () => {
    const testSquad = [
      {
        id: "gnida-test-01",
        name: "Gnida Testowa [Locker Ekranowy]",
        gnidaType: "GNIDA_EKRANOWA",
        typeLabel: "Gnida Ekranowa (Screen Locker)",
        bearingDeg: 25,
        distanceRatio: 0.7,
        altitudeKm: 12,
        threatLevel: "EKSTREMALNY",
        threatScore: 95,
        state: "WYKRYTA",
        healthPercent: 100,
        associatedIONodeId: "node-monitor",
        signatureSha: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
        activeProcessName: "test_screen_hijack.exe",
        aggressionDescription: "Próba przejęcia okna HWND_TOPMOST monitora w celach testowych.",
        infectionVector: "Środowisko testowe",
        velocity: 410
      },
      {
        id: "gnida-test-02",
        name: "Gnida Testowa [Szyfrator NVMe]",
        gnidaType: "GNIDA_SZYFRUJACA",
        typeLabel: "Gnida Szyfrująca (Ransomware)",
        bearingDeg: 140,
        distanceRatio: 0.78,
        altitudeKm: 17.5,
        threatLevel: "EKSTREMALNY",
        threatScore: 98,
        state: "WYKRYTA",
        healthPercent: 100,
        associatedIONodeId: "node-storage",
        signatureSha: "7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
        activeProcessName: "test_ransomware.exe",
        aggressionDescription: "Zainicjowano próbne szyfrowanie I/O dyskowego.",
        infectionVector: "Środowisko testowe",
        velocity: 520
      }
    ];
    setGnidas(testSquad);
    safeStorage.set("sentinel_radar_gnidas", testSquad);
    setIoNodes((prev) => prev.map((n) => n.id === "node-monitor" ? { ...n, status: "COMPROMISED", isShielded: false } : n));
    setSelectedTargetId("gnida-test-01");
    setAutoPurgeActive(false);
    addCombatLog(`[TEST-RELOAD] Załadowano próbną eskadrę Gnid do weryfikacji procedury uboju i bariery.`);
  };
  const activeGnidasCount = gnidas.filter((g) => g.state !== "ZNISZCZONA").length;
  const destroyedGnidasCount = gnidas.filter((g) => g.state === "ZNISZCZONA").length;
  const compromisedNodesCount = ioNodes.filter((n) => n.status === "COMPROMISED").length;
  const systemIntegrityPercent = Math.round(
    (ioNodes.length - compromisedNodesCount) / ioNodes.length * 100
  );
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6 font-sans", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-gradient-to-r from-slate-950 via-emerald-950/80 to-slate-950 border border-emerald-800/50 shadow-2xl relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 relative z-10", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "p-2.5 rounded-xl bg-emerald-600/20 border border-emerald-500/50 text-emerald-300 shadow-lg shadow-emerald-950", children: /* @__PURE__ */ jsxDEV(Radio, { className: "w-6 h-6 animate-pulse text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1595,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1594,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { children: "Radar Wojskowy & Skaner Monolitycznej Powierzchni Systemu" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1599,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1598,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-xs font-mono text-emerald-400 mt-0.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-ping" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1602,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "MONOLIT I/O: MONITOR + RAM + DYSK + SIECI • TERMINOLOGIA: GNIDY (MALWARE)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1603,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1601,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1597,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1593,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-300 mt-2 max-w-3xl", children: [
            "Klasyczny radar wojskowy do śledzenia zagrożeń (Gnid). Monitor stanowi integralną część powierzchni wejścia/wyjścia (I/O). Śledź na żywo postęp prac ",
            /* @__PURE__ */ jsxDEV("strong", { children: "Łowcy Gemini AI" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1608,
              columnNumber: 164
            }, this),
            ", który poluje na aktywne Gnidy, dekapituje ich wątki i dokonuje rekonstrukcji zaatakowanych węzłów."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1607,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1592,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setIsAudioEnabled(!isAudioEnabled),
              className: `p-2.5 rounded-xl border text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${isAudioEnabled ? "bg-emerald-950 text-emerald-300 border-emerald-700" : "bg-slate-900 text-slate-400 border-slate-800"}`,
              title: "Przełącznik dźwięku sonaru i lasera uboju",
              children: [
                isAudioEnabled ? /* @__PURE__ */ jsxDEV(Volume2, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1623,
                  columnNumber: 33
                }, this) : /* @__PURE__ */ jsxDEV(VolumeX, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1623,
                  columnNumber: 84
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: isAudioEnabled ? "Dźwięk WŁ." : "Wyciszony" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1624,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1614,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: executeKillAllGnidasNow,
              className: "px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black font-mono flex items-center gap-2 shadow-xl transition-all cursor-pointer bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white shadow-red-950/70 border-2 border-red-400/60 active:scale-95 animate-pulse",
              title: "Wykonaj natychmiastowy ubój wszystkich gnid (First Kill Gnidas) i wzmocnij kordon pancerny",
              children: [
                /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4 text-yellow-300 animate-bounce" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1632,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "UBÓJ WSZYSTKICH GNID (FIRST KILL GNIDAS)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1633,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1627,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: triggerFullExterminationCascade,
              className: "px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-mono flex items-center gap-2 shadow-lg transition-all cursor-pointer bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white shadow-emerald-950/60 border border-emerald-400/40",
              title: "Automatyczna likwidacja pasożytów i sekwencja barier: 0 ms -> Laser -> Sąsiednie Warstwy -> Trwałe Zabezpieczenie",
              children: [
                /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-emerald-200" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1641,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Kaskada Barier & Ubój (0ms ➔ Laser ➔ Warstwy)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1642,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1636,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setAutoPurgeActive(!autoPurgeActive),
              className: `px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-mono flex items-center gap-2 shadow-lg transition-all cursor-pointer ${autoPurgeActive ? "bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 text-white shadow-red-950/60 border border-red-400/40 animate-pulse" : "bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white shadow-purple-950/60 border border-purple-400/30"}`,
              children: [
                /* @__PURE__ */ jsxDEV(Flame, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1653,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: autoPurgeActive ? "Autonomiczny Ubój w Toku..." : "Pętla Uboju Łowcy Gemini" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1654,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1645,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleSpawnCustomGnida,
              className: "px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-purple-800/60 text-purple-300 text-xs font-bold font-mono flex items-center gap-1.5 transition-colors cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1661,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Wypuść Gnidę" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1662,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1657,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleRebootRadarSubsystem,
              className: "p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer",
              title: "Reset radaru",
              children: /* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1670,
                columnNumber: 15
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1665,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1613,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 1591,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 pt-4 border-t border-slate-800/80 text-xs font-mono", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/90 p-2.5 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[10px] uppercase block", children: "Integralność Monolitu" }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1678,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-base font-black text-emerald-400", children: [
            systemIntegrityPercent,
            "%"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1679,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1677,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/90 p-2.5 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[10px] uppercase block", children: "Aktywne Gnidy" }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1683,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-base font-black text-red-400", children: [
            activeGnidasCount,
            " wrogie"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1684,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1682,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/90 p-2.5 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[10px] uppercase block", children: "Ubite Gnidy" }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1688,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-base font-black text-purple-400", children: [
            destroyedGnidasCount,
            " zlikwidowanych"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1689,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1687,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-gradient-to-br from-emerald-950/70 to-slate-950 p-2.5 rounded-xl border border-emerald-500/50 col-span-2 sm:col-span-1", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-300 text-[10px] uppercase font-bold flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-3 h-3 text-yellow-300 animate-pulse" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1694,
              columnNumber: 15
            }, this),
            "Czujnik Gnid (Auto-Free)"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1693,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-black text-white flex items-center justify-between mt-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400", children: "0 ms NtSuspend" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1698,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.2 rounded bg-emerald-900/80 text-[10px] text-emerald-200 border border-emerald-600", children: [
              sensorStatus.totalAutoFrozen,
              " zamrożonych"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1699,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1697,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1692,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/90 p-2.5 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[10px] uppercase block", children: "Tarcza 4 Warstw" }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1706,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-emerald-400 flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1708,
              columnNumber: 15
            }, this),
            cascadeState.overallFortressShieldPercent,
            "% Twierdza"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1707,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1705,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/90 p-2.5 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[10px] uppercase block", children: "Stan Łowcy Gemini" }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1714,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-cyan-400 flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-3.5 h-3.5 animate-spin" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1716,
              columnNumber: 15
            }, this),
            hunterState.status
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1715,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1713,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/90 p-2.5 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[10px] uppercase block", children: "Prędkość Skanera" }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1722,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-amber-400", children: [
            sweepSpeedRpm,
            " RPM (Pasmo X)"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1723,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1721,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 1676,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-4 p-4 rounded-xl bg-slate-950/90 border border-emerald-700/60 shadow-lg font-mono text-xs space-y-2.5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40", children: /* @__PURE__ */ jsxDEV(Shield, { className: "w-4 h-4 text-emerald-400 animate-pulse" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1732,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1731,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-black text-white text-xs block", children: "PROTOKÓŁ BARIERY ANTYWIRUSOWEJ (KASKADA OBRONNA MONOLITU):" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1735,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] text-emerald-300", children: cascadeState.statusMessage }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1738,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1734,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1730,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { className: `px-2.5 py-1 rounded-full text-[10px] font-bold border ${cascadeState.totalMalwareExterminated ? "bg-emerald-950 text-emerald-300 border-emerald-500 shadow-[0_0_12px_#10b981]" : cascadeState.stage !== "IDLE" ? "bg-cyan-950 text-cyan-300 border-cyan-500 animate-pulse" : "bg-slate-900 text-slate-400 border-slate-700"}`, children: cascadeState.totalMalwareExterminated ? "👑 100% EKSTERMINACJA MALWARE - MONOLIT ZABEZPIECZONY" : `ETAP BARIERY: ${cascadeState.stage}` }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1745,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1744,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1729,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-2 border-t border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("div", { className: `p-2.5 rounded-lg border transition-all ${cascadeState.stage === "IMMEDIATE_LOCK" ? "bg-emerald-950/80 border-emerald-400 shadow-[0_0_12px_#10b981]" : cascadeState.stage !== "IDLE" ? "bg-slate-900/90 border-emerald-800/80 text-emerald-400" : "bg-slate-950/60 border-slate-800 text-slate-500"}`, children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-[11px] text-white flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "w-4 h-4 rounded-full bg-emerald-500/30 border border-emerald-400 text-emerald-200 text-[9px] flex items-center justify-center font-black", children: "1" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1771,
                  columnNumber: 19
                }, this),
                "Bariera 0 ms (Natychmiast)"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1770,
                columnNumber: 17
              }, this),
              cascadeState.stage !== "IDLE" && /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1774,
                columnNumber: 51
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1769,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-300 mt-1", children: "Kordon sanitarny w punkcie uboju, odcięcie magistrali I/O i ochrona RAM." }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1776,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1762,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: `p-2.5 rounded-lg border transition-all ${cascadeState.stage === "SECTOR_LASER" ? "bg-cyan-950/80 border-cyan-400 shadow-[0_0_12px_#06b6d4]" : cascadeState.stage === "NEIGHBOR_CASCADE" || cascadeState.stage === "FORTIFIED" ? "bg-slate-900/90 border-cyan-800/80 text-cyan-400" : "bg-slate-950/60 border-slate-800 text-slate-500"}`, children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-[11px] text-white flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "w-4 h-4 rounded-full bg-cyan-500/30 border border-cyan-400 text-cyan-200 text-[9px] flex items-center justify-center font-black", children: "2" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1791,
                  columnNumber: 19
                }, this),
                "Laser Sektora (Wypalanie)"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1790,
                columnNumber: 17
              }, this),
              (cascadeState.stage === "NEIGHBOR_CASCADE" || cascadeState.stage === "FORTIFIED") && /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1794,
                columnNumber: 103
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1789,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-300 mt-1", children: "Zogniskowana wiązka laserowa z bieżącego azymutu niszczy pozostałości kodu PE." }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1796,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1782,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: `p-2.5 rounded-lg border transition-all ${cascadeState.stage === "NEIGHBOR_CASCADE" ? "bg-teal-950/80 border-teal-400 shadow-[0_0_12px_#14b8a6]" : cascadeState.stage === "FORTIFIED" ? "bg-slate-900/90 border-teal-800/80 text-teal-400" : "bg-slate-950/60 border-slate-800 text-slate-500"}`, children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-[11px] text-white flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "w-4 h-4 rounded-full bg-teal-500/30 border border-teal-400 text-teal-200 text-[9px] flex items-center justify-center font-black", children: "3" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1811,
                  columnNumber: 19
                }, this),
                "Kaskada Sąsiednich Warstw"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1810,
                columnNumber: 17
              }, this),
              cascadeState.stage === "FORTIFIED" && /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3.5 h-3.5 text-teal-400" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1814,
                columnNumber: 56
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1809,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-300 mt-1", children: "Propagacja tarczy na warstwy przyległe, synchronizacja węzłów i mostków." }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1816,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1802,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: `p-2.5 rounded-lg border transition-all ${cascadeState.stage === "FORTIFIED" ? "bg-emerald-950/90 border-emerald-400 shadow-[0_0_14px_#10b981]" : "bg-slate-950/60 border-slate-800 text-slate-500"}`, children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-[11px] text-white flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "w-4 h-4 rounded-full bg-emerald-500/30 border border-emerald-400 text-emerald-200 text-[9px] flex items-center justify-center font-black", children: "4" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1829,
                  columnNumber: 19
                }, this),
                "Trwałe Zabezpieczenie"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1828,
                columnNumber: 17
              }, this),
              cascadeState.stage === "FORTIFIED" && /* @__PURE__ */ jsxDEV(Lock, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1832,
                columnNumber: 56
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1827,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-300 mt-1", children: "Obszary zablokowane i chronione do całkowitej eksterminacji wszystkich wirusów." }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1834,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1822,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1760,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 1728,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
      lineNumber: 1590,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 border-b border-slate-800 pb-2 text-xs font-mono", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveViewMode("RADAR_PPI"),
          className: `px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors cursor-pointer ${activeViewMode === "RADAR_PPI" ? "bg-emerald-600 text-white shadow-lg shadow-emerald-950" : "bg-slate-900 text-slate-400 hover:text-white"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Radio, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1852,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Radar Wojskowy PPI (Ekran CRT)" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1853,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1844,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveViewMode("MONOLITH_SURFACE"),
          className: `px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors cursor-pointer ${activeViewMode === "MONOLITH_SURFACE" ? "bg-emerald-600 text-white shadow-lg shadow-emerald-950" : "bg-slate-900 text-slate-400 hover:text-white"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Layers, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1864,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Monolityczna Powierzchnia Systemu & Punkty We/Wy (I/O)" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1865,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1856,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveViewMode("COMBAT_LOGS"),
          className: `px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors cursor-pointer ${activeViewMode === "COMBAT_LOGS" ? "bg-emerald-600 text-white shadow-lg shadow-emerald-950" : "bg-slate-900 text-slate-400 hover:text-white"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1876,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Dziennik Bojowy Łowcy Gemini (",
              combatLogs.length,
              ")"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1877,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1868,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
      lineNumber: 1843,
      columnNumber: 7
    }, this),
    activeViewMode === "RADAR_PPI" && /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-7 space-y-4", children: /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-2xl bg-slate-950 border-2 border-emerald-900/60 shadow-2xl relative overflow-hidden flex flex-col items-center justify-center", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "relative w-full max-w-[520px] aspect-square flex items-center justify-center", children: [
          /* @__PURE__ */ jsxDEV(
            "canvas",
            {
              ref: canvasRef,
              width: 520,
              height: 520,
              onClick: handleCanvasClick,
              className: "rounded-full cursor-crosshair border border-emerald-500/40 shadow-[0_0_50px_rgba(0,255,100,0.15)] w-full h-full"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1889,
              columnNumber: 17
            },
            this
          ),
          isScanning && /* @__PURE__ */ jsxDEV(Fragment, { children: [
            /* @__PURE__ */ jsxDEV(
              motion.div,
              {
                className: "absolute rounded-full border border-emerald-400/50 pointer-events-none",
                style: { left: "50%", top: "50%" },
                animate: {
                  width: ["0%", "92%"],
                  height: ["0%", "92%"],
                  x: "-50%",
                  y: "-50%",
                  opacity: [0.75, 0]
                },
                transition: {
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeOut"
                }
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1900,
                columnNumber: 21
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              motion.div,
              {
                className: "absolute rounded-full border border-emerald-300/35 pointer-events-none",
                style: { left: "50%", top: "50%" },
                animate: {
                  width: ["0%", "92%"],
                  height: ["0%", "92%"],
                  x: "-50%",
                  y: "-50%",
                  opacity: [0.65, 0]
                },
                transition: {
                  duration: 3.2,
                  delay: 1.6,
                  repeat: Infinity,
                  ease: "easeOut"
                }
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1916,
                columnNumber: 21
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1899,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 pointer-events-none overflow-hidden rounded-full", children: gnidas.map((gnida) => {
            if (gnida.state === "ZNISZCZONA") return null;
            const score = getGnidaThreatScore(gnida);
            const colorCfg = getThreatColor(score);
            const isSelected = gnida.id === selectedTargetId;
            const isLockedByHunter = hunterState.targetGnidaId === gnida.id;
            const rad = (gnida.bearingDeg - 90) * (Math.PI / 180);
            const distPct = gnida.distanceRatio * 42.5;
            const leftPct = 50 + distPct * Math.cos(rad);
            const topPct = 50 + distPct * Math.sin(rad);
            return /* @__PURE__ */ jsxDEV(
              "div",
              {
                className: "absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group z-20",
                style: { left: `${leftPct}%`, top: `${topPct}%` },
                onClick: (e) => {
                  e.stopPropagation();
                  setSelectedTargetId(gnida.id);
                  playRadarTone(900, 100, "sine");
                  addCombatLog(`[RADAR-MANUAL] Wybrano cel: ${gnida.name} (Threat Score: ${score}% - ${colorCfg.label})`);
                },
                children: [
                  /* @__PURE__ */ jsxDEV(
                    motion.div,
                    {
                      className: "absolute rounded-full border pointer-events-none -translate-x-1/2 -translate-y-1/2",
                      style: {
                        borderColor: colorCfg.hex,
                        boxShadow: `0 0 16px ${colorCfg.glowHex}`,
                        left: "50%",
                        top: "50%"
                      },
                      animate: {
                        width: [18, 48, 18],
                        height: [18, 48, 18],
                        opacity: [0.85, 0.1, 0.85],
                        scale: [1, 1.4, 1]
                      },
                      transition: {
                        duration: colorCfg.pulseDuration,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 1964,
                      columnNumber: 25
                    },
                    this
                  ),
                  score >= 80 && /* @__PURE__ */ jsxDEV(
                    motion.div,
                    {
                      className: "absolute rounded-full border border-dashed pointer-events-none -translate-x-1/2 -translate-y-1/2",
                      style: {
                        borderColor: colorCfg.hex,
                        left: "50%",
                        top: "50%"
                      },
                      animate: {
                        width: [12, 34, 12],
                        height: [12, 34, 12],
                        opacity: [0.95, 0.2, 0.95],
                        rotate: [0, 180, 360]
                      },
                      transition: {
                        duration: colorCfg.pulseDuration * 0.75,
                        repeat: Infinity,
                        ease: "linear"
                      }
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 1987,
                      columnNumber: 27
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV(
                    motion.div,
                    {
                      className: `w-5 h-5 rounded-md flex items-center justify-center shadow-lg relative z-10 transition-transform ${isSelected ? "scale-125 ring-2 ring-white" : "group-hover:scale-115"}`,
                      style: {
                        backgroundColor: colorCfg.hex,
                        boxShadow: `0 0 12px ${colorCfg.glowHex}`
                      },
                      animate: {
                        scale: isSelected ? [1.2, 1.35, 1.2] : [0.95, 1.1, 0.95]
                      },
                      transition: {
                        duration: colorCfg.pulseDuration,
                        repeat: Infinity,
                        ease: "easeInOut"
                      },
                      children: /* @__PURE__ */ jsxDEV(Skull, { className: "w-3 h-3 text-black font-black" }, void 0, false, {
                        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                        lineNumber: 2026,
                        columnNumber: 27
                      }, this)
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2009,
                      columnNumber: 25
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "div",
                    {
                      className: `absolute top-full left-1/2 -translate-x-1/2 mt-1 px-1.5 py-0.5 rounded text-[8px] font-mono font-black whitespace-nowrap shadow-md border ${score >= 90 ? "bg-red-950/90 text-red-300 border-red-500" : score >= 80 ? "bg-rose-950/90 text-rose-300 border-rose-500" : score >= 68 ? "bg-orange-950/90 text-orange-300 border-orange-500" : "bg-yellow-950/90 text-yellow-300 border-yellow-500"}`,
                      style: {
                        boxShadow: `0 0 8px ${colorCfg.glowHex}`
                      },
                      children: [
                        score,
                        "% THREAT"
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2030,
                      columnNumber: 25
                    },
                    this
                  ),
                  (isSelected || isLockedByHunter) && /* @__PURE__ */ jsxDEV(
                    motion.div,
                    {
                      className: "absolute -inset-3 rounded-full border-2 border-dashed pointer-events-none",
                      style: {
                        borderColor: isLockedByHunter ? "#00ffff" : "#ffffff",
                        boxShadow: isLockedByHunter ? "0 0 14px #00ffff" : "0 0 10px #ffffff"
                      },
                      animate: { rotate: 360 },
                      transition: { duration: 4, repeat: Infinity, ease: "linear" }
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2046,
                      columnNumber: 27
                    },
                    this
                  )
                ]
              },
              gnida.id,
              true,
              {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1952,
                columnNumber: 23
              },
              this
            );
          }) }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1937,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "absolute top-3 left-3 text-[10px] font-mono text-emerald-400/90 bg-black/80 px-2.5 py-1 rounded-md border border-emerald-800 shadow-md backdrop-blur-xs flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2063,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "AZYMUT: ",
              Math.round(sweepAngle),
              "° | ",
              sweepSpeedRpm,
              " RPM"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2064,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2062,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "absolute top-3 right-3 text-[10px] font-mono text-emerald-400/90 bg-black/80 px-2.5 py-1 rounded-md border border-emerald-800 shadow-md backdrop-blur-xs", children: [
            "ZASIĘG: ",
            radarRangeKm,
            " KM"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2067,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-3 left-3 text-[10px] font-mono text-cyan-400 bg-black/80 px-2.5 py-1 rounded-md border border-cyan-800 shadow-md backdrop-blur-xs flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-3 h-3 text-cyan-300 animate-spin" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2072,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "ŁOWCA GEMINI: ",
              hunterState.status
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2073,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2071,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1888,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "mt-4 w-full p-3.5 bg-slate-900/95 rounded-xl border border-slate-800 text-xs font-mono", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between mb-2.5 flex-wrap gap-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-200 font-bold flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-yellow-400 animate-pulse" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2081,
                columnNumber: 21
              }, this),
              "SKALA BARW ZAGROŻENIA GNID (THREAT SCORE SPECTRUM):"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2080,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-emerald-400 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-3 h-3 text-emerald-300" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2085,
                columnNumber: 21
              }, this),
              "Pulsowanie Framer-Motion Aktywne"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2084,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2079,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-2", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-yellow-950/40 border border-yellow-500/60 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV(
                motion.span,
                {
                  className: "w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_8px_#facc15]",
                  animate: { scale: [1, 1.45, 1], opacity: [0.8, 1, 0.8] },
                  transition: { duration: 1.9, repeat: Infinity }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2093,
                  columnNumber: 21
                },
                this
              ),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-yellow-300 font-bold block text-[11px]", children: "50 - 67% Threat" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2099,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-yellow-400/80", children: "Ostrzegawczy (Żółty)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2100,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2098,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2092,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-orange-950/40 border border-orange-500/60 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV(
                motion.span,
                {
                  className: "w-3 h-3 rounded-full bg-orange-500 shadow-[0_0_8px_#f97316]",
                  animate: { scale: [1, 1.45, 1], opacity: [0.8, 1, 0.8] },
                  transition: { duration: 1.45, repeat: Infinity }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2106,
                  columnNumber: 21
                },
                this
              ),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-orange-300 font-bold block text-[11px]", children: "68 - 79% Threat" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2112,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-orange-400/80", children: "Podwyższony (Pomarańcz)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2113,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2111,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2105,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-rose-950/40 border border-rose-500/60 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV(
                motion.span,
                {
                  className: "w-3 h-3 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]",
                  animate: { scale: [1, 1.5, 1], opacity: [0.8, 1, 0.8] },
                  transition: { duration: 1.05, repeat: Infinity }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2119,
                  columnNumber: 21
                },
                this
              ),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-rose-300 font-bold block text-[11px]", children: "80 - 89% Threat" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2125,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-rose-400/80", children: "Krytyczny (Czerwony)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2126,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2124,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2118,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-red-950/60 border border-red-500 flex items-center gap-2 shadow-[0_0_12px_rgba(255,0,60,0.25)]", children: [
              /* @__PURE__ */ jsxDEV(
                motion.span,
                {
                  className: "w-3 h-3 rounded-full bg-red-500 shadow-[0_0_12px_#ff003c]",
                  animate: { scale: [1, 1.6, 1], opacity: [0.8, 1, 0.8] },
                  transition: { duration: 0.75, repeat: Infinity }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2132,
                  columnNumber: 21
                },
                this
              ),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-red-300 font-black block text-[11px]", children: "90 - 100% Threat" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2138,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-red-400 font-bold", children: "Jaskrawa Czerwień (Ekstremum)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2139,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2137,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2131,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2090,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2078,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "mt-4 w-full flex items-center justify-between gap-4 text-xs font-mono px-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Prędkość Skanera:" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2148,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV(
              "input",
              {
                type: "range",
                min: "10",
                max: "60",
                value: sweepSpeedRpm,
                onChange: (e) => setSweepSpeedRpm(Number(e.target.value)),
                className: "w-28 accent-emerald-500 cursor-pointer"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2149,
                columnNumber: 19
              },
              this
            ),
            /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: [
              sweepSpeedRpm,
              " RPM"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2157,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2147,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setIsScanning(!isScanning),
              className: "px-3 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 rounded-lg text-xs flex items-center gap-1 cursor-pointer",
              children: [
                isScanning ? /* @__PURE__ */ jsxDEV(Pause, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2165,
                  columnNumber: 35
                }, this) : /* @__PURE__ */ jsxDEV(Play, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2165,
                  columnNumber: 71
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: isScanning ? "Pauza Radaru" : "Wznów Skan" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2166,
                  columnNumber: 21
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2161,
              columnNumber: 19
            },
            this
          ) }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2160,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2146,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 1886,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 1885,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-5 space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center p-1 bg-slate-950 rounded-xl border border-emerald-900/60 text-xs font-mono shadow-md", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setRadarListTab("PROCESS_LIST"),
              className: `flex-1 py-1.5 px-3 rounded-lg font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${radarListTab === "PROCESS_LIST" ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-950/80" : "text-slate-400 hover:text-emerald-300"}`,
              children: [
                /* @__PURE__ */ jsxDEV(Radio, { className: "w-3.5 h-3.5 text-emerald-300 animate-pulse" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2185,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Aktywny Radar: Procesy (",
                  activeGnidasCount,
                  ")"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2186,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2177,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setRadarListTab("TARGET_DOSSIER"),
              className: `flex-1 py-1.5 px-3 rounded-lg font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${radarListTab === "TARGET_DOSSIER" ? "bg-gradient-to-r from-purple-600 to-red-600 text-white shadow-md shadow-purple-950/80" : "text-slate-400 hover:text-purple-300"}`,
              children: [
                /* @__PURE__ */ jsxDEV(Target, { className: "w-3.5 h-3.5 text-purple-300" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2196,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Dossier Celu ",
                  selectedGnida ? `[${selectedGnida.name.split(" ")[0]}]` : ""
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2197,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2188,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2176,
          columnNumber: 13
        }, this),
        radarListTab === "PROCESS_LIST" ? /* @__PURE__ */ jsxDEV(
          ActiveRadarProcessRoster,
          {
            gnidas,
            selectedTargetId,
            sweepAngle,
            sweepSpeedRpm,
            illuminatedGnidaIds,
            isForceRefreshing,
            onSelectTarget: (id) => {
              setSelectedTargetId(id);
              playRadarTone(900, 100, "sine");
            },
            onTriggerOmniScan: handleTriggerRadarOmniScan,
            onSpawnGnida: handleSpawnCustomGnida,
            onTriggerCascade: triggerAntivirusCascade,
            onOpenDossier: (id) => {
              setSelectedTargetId(id);
              setRadarListTab("TARGET_DOSSIER");
            },
            systemIntegrityPercent
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2203,
            columnNumber: 15
          },
          this
        ) : selectedGnida ? (() => {
          const selScore = getGnidaThreatScore(selectedGnida);
          const selColorCfg = getThreatColor(selScore);
          return /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: "p-5 rounded-2xl bg-slate-900/90 border shadow-xl space-y-4 transition-all",
              style: {
                borderColor: selColorCfg.hex,
                boxShadow: `0 0 24px ${selColorCfg.glowHex}`
              },
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-3 border-b border-slate-800", children: [
                  /* @__PURE__ */ jsxDEV("div", { children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxDEV(
                        "span",
                        {
                          className: "text-[10px] font-mono font-bold px-2 py-0.5 rounded border",
                          style: {
                            backgroundColor: selColorCfg.hex + "22",
                            color: selColorCfg.hex,
                            borderColor: selColorCfg.hex
                          },
                          children: selectedGnida.typeLabel.toUpperCase()
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                          lineNumber: 2240,
                          columnNumber: 27
                        },
                        this
                      ),
                      /* @__PURE__ */ jsxDEV(
                        motion.span,
                        {
                          className: "px-2 py-0.5 rounded font-mono font-black text-[10px] text-white flex items-center gap-1",
                          style: { backgroundColor: selColorCfg.hex },
                          animate: { scale: [1, 1.06, 1] },
                          transition: { duration: selColorCfg.pulseDuration, repeat: Infinity },
                          children: [
                            /* @__PURE__ */ jsxDEV(Zap, { className: "w-2.5 h-2.5" }, void 0, false, {
                              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                              lineNumber: 2256,
                              columnNumber: 29
                            }, this),
                            "THREAT: ",
                            selScore,
                            "%"
                          ]
                        },
                        void 0,
                        true,
                        {
                          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                          lineNumber: 2250,
                          columnNumber: 27
                        },
                        this
                      )
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2239,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("h3", { className: "text-lg font-black text-white mt-1.5", children: selectedGnida.name }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2260,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2238,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "text-right font-mono", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-slate-400 block", children: "Status na Radarze:" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2266,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: `text-xs font-bold ${selectedGnida.state === "ZNISZCZONA" ? "text-slate-500" : "text-red-400"}`, children: selectedGnida.state }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2267,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2265,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2237,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs font-mono", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Poziom Zagrożenia (Threat Gauge):" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2276,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "font-black", style: { color: selColorCfg.hex }, children: [
                      selScore,
                      "% • ",
                      selColorCfg.label
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2277,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2275,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "w-full bg-slate-900 rounded-full h-3 overflow-hidden border border-slate-800 relative", children: /* @__PURE__ */ jsxDEV(
                    "div",
                    {
                      className: "h-full transition-all duration-500 rounded-full",
                      style: {
                        width: `${selScore}%`,
                        background: `linear-gradient(90deg, #facc15 0%, #f97316 40%, #f43f5e 75%, #ff003c 100%)`,
                        boxShadow: `0 0 10px ${selColorCfg.hex}`
                      }
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2282,
                      columnNumber: 25
                    },
                    this
                  ) }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2281,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between text-[9px] font-mono text-slate-500 pt-0.5", children: [
                    /* @__PURE__ */ jsxDEV("span", { children: "50% Żółty" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2292,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "70% Pomarańcz" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2293,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "85% Czerwień" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2294,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "100% Jaskrawa" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2295,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2291,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2274,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-3 gap-2 text-center text-xs font-mono", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-950 border border-slate-800", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500 block", children: "Azymut" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2302,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: [
                      selectedGnida.bearingDeg,
                      "°"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2303,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2301,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-950 border border-slate-800", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500 block", children: "Zasięg" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2306,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold", children: [
                      Math.round(selectedGnida.distanceRatio * 100),
                      " km"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2307,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2305,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-950 border border-slate-800", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500 block", children: "Zdrowie Gnidy" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2310,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-purple-400 font-bold", children: [
                      selectedGnida.healthPercent,
                      "%"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2311,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2309,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2300,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5 text-xs", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between font-mono", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Proces Gnidy:" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2318,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-red-400 font-bold", children: selectedGnida.activeProcessName }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2319,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2317,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between font-mono", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Zainfekowany Węzeł:" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2322,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-yellow-400 font-bold", children: selectedGnida.associatedIONodeId }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2323,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2321,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between font-mono text-[10px]", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "SHA-256:" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2326,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: [
                      selectedGnida.signatureSha.slice(0, 16),
                      "..."
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2327,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2325,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2316,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "space-y-2 text-xs", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-red-950/20 border border-red-900/40 text-slate-300", children: [
                    /* @__PURE__ */ jsxDEV("strong", { className: "text-red-400 block mb-1 font-mono", children: "Mechanizm Agresji Gnidy:" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2334,
                      columnNumber: 25
                    }, this),
                    selectedGnida.aggressionDescription
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2333,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-purple-950/20 border border-purple-900/40 text-slate-300", children: [
                    /* @__PURE__ */ jsxDEV("strong", { className: "text-purple-400 block mb-1 font-mono", children: "Sposób Wniknięcia (Wektor Infekcji):" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2339,
                      columnNumber: 25
                    }, this),
                    selectedGnida.infectionVector
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2338,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2332,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      onClick: () => setHornetModalOpen(true),
                      disabled: selectedGnida.state === "ZNISZCZONA",
                      className: `w-full py-2.5 rounded-xl text-xs sm:text-sm font-black font-mono flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer ${selectedGnida.state === "ZNISZCZONA" ? "bg-slate-800 text-slate-500 cursor-not-allowed" : "bg-gradient-to-r from-amber-500 via-orange-600 to-red-600 hover:from-amber-400 hover:to-red-500 text-white shadow-amber-950/60 border border-amber-300/40 animate-pulse active:scale-95"}`,
                      title: "Wypuść Rój Dzikich Afrykańskich Szerszeni na wybraną gnidę",
                      children: [
                        /* @__PURE__ */ jsxDEV("span", { className: "text-base", children: "🐝" }, void 0, false, {
                          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                          lineNumber: 2356,
                          columnNumber: 25
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "Wypuść Rój Afrykańskich Szerszeni na Gnidę" }, void 0, false, {
                          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                          lineNumber: 2357,
                          columnNumber: 25
                        }, this)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2346,
                      columnNumber: 23
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      onClick: () => triggerAntivirusCascade(selectedGnida),
                      disabled: selectedGnida.state === "ZNISZCZONA",
                      className: `w-full py-3 rounded-xl text-xs sm:text-sm font-bold font-mono flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer ${selectedGnida.state === "ZNISZCZONA" ? "bg-slate-800 text-slate-500 cursor-not-allowed" : "bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white shadow-emerald-950/60 border border-emerald-400/50"}`,
                      children: [
                        /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-emerald-200" }, void 0, false, {
                          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                          lineNumber: 2369,
                          columnNumber: 25
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: selectedGnida.state === "ZNISZCZONA" ? "Sektor Zabezpieczony Barierą" : `Likwiduj & Uruchom Kaskadę (0ms ➔ Laser ➔ Warstwy)` }, void 0, false, {
                          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                          lineNumber: 2370,
                          columnNumber: 25
                        }, this)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2360,
                      columnNumber: 23
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      onClick: () => handleOrderHunterSlaughter(selectedGnida),
                      disabled: selectedGnida.state === "ZNISZCZONA",
                      className: `w-full py-2 rounded-xl text-xs font-bold font-mono flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer ${selectedGnida.state === "ZNISZCZONA" ? "bg-slate-800/40 text-slate-600 cursor-not-allowed border border-slate-800" : "bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white shadow-red-950/60 border border-red-400/40"}`,
                      children: [
                        /* @__PURE__ */ jsxDEV(Target, { className: "w-3.5 h-3.5" }, void 0, false, {
                          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                          lineNumber: 2386,
                          columnNumber: 25
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "Standardowy Ubój Łowcy Gemini" }, void 0, false, {
                          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                          lineNumber: 2387,
                          columnNumber: 25
                        }, this)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2377,
                      columnNumber: 23
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2345,
                  columnNumber: 21
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2230,
              columnNumber: 19
            },
            this
          );
        })() : /* @__PURE__ */ jsxDEV("div", { className: "p-8 text-center bg-slate-900/60 rounded-2xl border border-slate-800 text-slate-400 text-xs", children: "Wybierz Gnidę na radarze, aby zobaczyć szczegóły taktyczne." }, void 0, false, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2394,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-gradient-to-r from-slate-950 via-cyan-950/40 to-slate-950 border border-cyan-800/40 space-y-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs font-mono", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2403,
                columnNumber: 19
              }, this),
              "POSTĘP PRAC ŁOWCY GEMINI AI:"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2402,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-white font-bold", children: [
              hunterState.repairProgress,
              "%"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2406,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2401,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-cyan-900/60", children: /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: "bg-gradient-to-r from-cyan-500 to-emerald-400 h-full transition-all duration-500",
              style: { width: `${hunterState.repairProgress}%` }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2411,
              columnNumber: 17
            },
            this
          ) }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2410,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-[11px] font-mono text-slate-400", children: [
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Zlikwidowane Gnidy: ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: hunterState.killsCount }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2418,
                columnNumber: 43
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2418,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Uleczone Węzły I/O: ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-400", children: hunterState.fixedNodesCount }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2419,
                columnNumber: 43
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2419,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2417,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2400,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 2174,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-12 mt-2 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-black text-white flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2429,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Kaskadowa Ochrona 4 Warstw Monolitu & Siatka Laserowa" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2430,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2428,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mt-0.5", children: "Każdy oczyszczony z Gnid obszar zostaje natychmiast zabezpieczony kordonem antywirusowym, następnie laserem sektorowym, a na koniec kaskadowo wiąże sąsiednie warstwy do momentu całkowitej eksterminacji malware." }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2432,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2427,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-1 rounded bg-emerald-950 text-emerald-300 border border-emerald-700 text-xs font-mono font-bold", children: [
            "Suma Ochrony: ",
            cascadeState.overallFortressShieldPercent,
            "%"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2438,
            columnNumber: 17
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2437,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2426,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs", children: securedLayers.map((layer) => {
          const stageColor = layer.stage === "IMMEDIATE_LOCK" ? "border-emerald-500 bg-emerald-950/30" : layer.stage === "SECTOR_LASER" ? "border-cyan-500 bg-cyan-950/30" : layer.stage === "NEIGHBOR_CASCADE" ? "border-teal-500 bg-teal-950/30" : layer.isSecured ? "border-emerald-700 bg-slate-950/90" : "border-slate-800 bg-slate-950/60";
          return /* @__PURE__ */ jsxDEV("div", { className: `p-3.5 rounded-xl border ${stageColor} space-y-2.5 transition-all`, children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded text-[10px] font-bold bg-slate-900 border border-slate-700 text-slate-300", children: layer.depthRangeKm }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2459,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: `text-[10px] font-bold ${layer.isSecured ? "text-emerald-400" : "text-slate-500"}`, children: layer.isSecured ? "ZABEZPIECZONA" : "NIEAKTYWNA" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2462,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2458,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("h4", { className: "font-bold text-white text-xs", children: layer.name }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2468,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 block mt-0.5", children: layer.description }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2471,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2467,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between text-[10px]", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Moc Tarczy:" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2479,
                  columnNumber: 25
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-300 font-bold", children: [
                  layer.shieldPercent,
                  "%"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2480,
                  columnNumber: 25
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2478,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "w-full bg-slate-900 rounded-full h-1.5 overflow-hidden", children: /* @__PURE__ */ jsxDEV(
                "div",
                {
                  className: "bg-gradient-to-r from-emerald-500 to-cyan-400 h-full rounded-full transition-all",
                  style: { width: `${layer.shieldPercent}%` }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2483,
                  columnNumber: 25
                },
                this
              ) }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2482,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2477,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-slate-800/80 text-[10px] space-y-1 text-slate-400", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { children: "Wiązki laserowe:" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2492,
                  columnNumber: 25
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold", children: [
                  layer.activeBeamsCount,
                  " laserów"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2493,
                  columnNumber: 25
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2491,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { children: "Oczyszczone węzły:" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2496,
                  columnNumber: 25
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-300 font-bold", children: [
                  layer.cleansedNodesCount,
                  " pkt"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2497,
                  columnNumber: 25
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2495,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { children: "Etap Kaskady:" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2500,
                  columnNumber: 25
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-white font-bold", children: layer.stage }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2501,
                  columnNumber: 25
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2499,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2490,
              columnNumber: 21
            }, this)
          ] }, layer.layerIndex, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2457,
            columnNumber: 19
          }, this);
        }) }, void 0, false, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2444,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 2425,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
      lineNumber: 1883,
      columnNumber: 9
    }, this),
    activeViewMode === "MONOLITH_SURFACE" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-5", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "text-lg font-black text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Monitor, { className: "w-5 h-5 text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2519,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Monolityczna Powierzchnia Systemu z Węzłami Wejścia i Wyjścia (I/O)" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2520,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2518,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-0.5", children: "Pulpit nawigacyjny monitora stanowi centralny punkt wyjściowy interakcji człowieka z maszyną. Zabezpieczono wszystkie magistrale i porty przed penetracją Gnid." }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2522,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2517,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-xs font-mono", children: /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-1 rounded bg-emerald-950 text-emerald-300 border border-emerald-800", children: "9 Zmapowanych Węzłów I/O" }, void 0, false, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2528,
          columnNumber: 17
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2527,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 2516,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: ioNodes.map((node) => {
        const isMonitor = node.id === "node-monitor";
        const isCompromised = node.status === "COMPROMISED";
        const isReconstructed = node.status === "RECONSTRUCTED";
        const statusColor = isCompromised ? "border-red-600/70 bg-red-950/20" : isReconstructed ? "border-emerald-600/70 bg-emerald-950/20" : "border-slate-800 bg-slate-950/80";
        return /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: `p-4 rounded-xl border ${statusColor} space-y-3 transition-all relative overflow-hidden`,
            children: [
              isMonitor && /* @__PURE__ */ jsxDEV("div", { className: "absolute top-0 right-0 px-2 py-0.5 rounded-bl-lg bg-emerald-700 text-white font-mono text-[9px] font-bold", children: "PULPIT MONITOR" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2553,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between gap-2", children: /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-1.5", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono font-bold px-1.5 py-0.2 bg-slate-900 rounded border border-slate-700 text-slate-300", children: node.code }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2561,
                    columnNumber: 27
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-1.5 py-0.2 rounded bg-purple-950 text-purple-300", children: node.type }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2564,
                    columnNumber: 27
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2560,
                  columnNumber: 25
                }, this),
                /* @__PURE__ */ jsxDEV("h4", { className: "text-sm font-bold text-white mt-1", children: node.name }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2568,
                  columnNumber: 25
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2559,
                columnNumber: 23
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2558,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 leading-relaxed", children: node.description }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2574,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-slate-800/80 space-y-1 text-xs font-mono", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[11px]", children: "Przepustowość:" }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2580,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-300", children: node.trafficBandwidth }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2581,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2579,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[11px]", children: "Stan Ochrony:" }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2584,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: isCompromised ? "text-red-400 font-bold" : "text-emerald-400", children: node.status }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2585,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2583,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[11px]", children: "Bariera:" }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2590,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-purple-300 truncate max-w-[160px]", title: node.protectingBarrier, children: node.protectingBarrier }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2591,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2589,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2578,
                columnNumber: 21
              }, this),
              isCompromised && /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => {
                    setIoNodes((prev) => prev.map((n) => n.id === node.id ? { ...n, status: "RECONSTRUCTED", compromisedByGnidaId: null } : n));
                    addCombatLog(`[AUTONAPRAWA] Węzeł ${node.name} został odcięty od Gnidy i zrekonstruowany.`);
                    playRadarTone(800, 200, "sine");
                  },
                  className: "w-full py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-mono font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer",
                  children: [
                    /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2607,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Rekonstruuj Węzeł Jednym Kliknięciem" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2608,
                      columnNumber: 25
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2599,
                  columnNumber: 23
                },
                this
              )
            ]
          },
          node.id,
          true,
          {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2548,
            columnNumber: 19
          },
          this
        );
      }) }, void 0, false, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 2535,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
      lineNumber: 2515,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
      lineNumber: 2514,
      columnNumber: 9
    }, this),
    activeViewMode === "COMBAT_LOGS" && /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-3 border-b border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-white font-bold text-sm", children: [
          /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2624,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Dziennik Bojowy & Telemetria Likwidacji Gnid" }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2625,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2623,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setCombatLogs([]),
            className: "text-xs text-slate-400 hover:text-white font-mono cursor-pointer",
            children: "Wyczyść Logi"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2627,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 2622,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-black font-mono text-xs text-emerald-300 space-y-1.5 max-h-96 overflow-y-auto border border-emerald-950", children: combatLogs.map((log, idx) => /* @__PURE__ */ jsxDEV("div", { className: log.includes("[ALARM") || log.includes("[OSTRZAŁ") ? "text-red-400" : log.includes("[EKSTERMINACJA") || log.includes("[SEKTOR") ? "text-yellow-300 font-bold" : "text-slate-300", children: log }, idx, false, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 2637,
        columnNumber: 15
      }, this)) }, void 0, false, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 2635,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
      lineNumber: 2621,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(
      AfricanHornetSwarmModal,
      {
        isOpen: hornetModalOpen,
        onClose: () => setHornetModalOpen(false),
        targetGnidaName: selectedGnida?.activeProcessName || "gnida_radar_target.exe",
        targetPid: Math.floor(1e3 + Math.random() * 8e3),
        onDecapitationComplete: () => {
          if (selectedGnida) triggerAntivirusCascade(selectedGnida);
          setHornetModalOpen(false);
        }
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 2646,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
    lineNumber: 1588,
    columnNumber: 5
  }, this);
};

