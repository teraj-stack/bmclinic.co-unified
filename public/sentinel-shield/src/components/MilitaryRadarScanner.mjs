import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"]; const useRef = __vite__cjsImport1_react["useRef"]; const useMemo = __vite__cjsImport1_react["useMemo"]; const useCallback = __vite__cjsImport1_react["useCallback"];
import { motion, AnimatePresence } from "/sentinel-shield/vendor/framer-motion.js";
import {
  Crosshair,
  Skull,
  Shield,
  ShieldCheck,
  Zap,
  Activity,
  Volume2,
  VolumeX,
  Play,
  Pause,
  RefreshCw,
  Monitor,
  Cpu,
  Radio,
  CheckCircle2,
  Layers,
  Terminal,
  Target,
  Flame,
  Lock,
  Sparkles,
  Maximize2,
  Minimize2
} from "/sentinel-shield/vendor/lucide-react.js";
import { safeStorage } from "/sentinel-shield/src/utils/selfRepairSystem.mjs";
import { gnidaSensor } from "/sentinel-shield/src/utils/gnidaAutoFreezeSensor.mjs";
import { InteractiveDataFlowConnectionsMap } from "/sentinel-shield/src/components/InteractiveDataFlowConnectionsMap.mjs";
import { DesktopSweepWaveBackground } from "/sentinel-shield/src/components/DesktopSweepWaveBackground.mjs";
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
    laserIntensity: 90,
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
    isSecured: false,
    stage: "IDLE",
    shieldPercent: 35,
    laserIntensity: 0,
    activeBeamsCount: 0,
    cleansedNodesCount: 0,
    description: "Szyna pamięci RAM DDR5, strefy DLL i piaskownica NtSuspendProcess."
  },
  {
    layerIndex: 2,
    name: "Warstwa 2: Pulpit Monitora & Urządzenia I/O (HID)",
    depthRangeKm: "50 - 75 KM",
    minDistance: 0.5,
    maxDistance: 0.75,
    isSecured: false,
    stage: "IDLE",
    shieldPercent: 25,
    laserIntensity: 0,
    activeBeamsCount: 0,
    cleansedNodesCount: 0,
    description: "Bufor ramki DWM, pulpit monitora, klawiatura i wskaźnik myszy."
  },
  {
    layerIndex: 3,
    name: "Warstwa 3: Perymetr Sieciowy NIC & Magazyn NVMe",
    depthRangeKm: "75 - 100 KM",
    minDistance: 0.75,
    maxDistance: 1,
    isSecured: false,
    stage: "IDLE",
    shieldPercent: 15,
    laserIntensity: 0,
    activeBeamsCount: 0,
    cleansedNodesCount: 0,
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
    status: "COMPROMISED",
    xRatio: 50,
    yRatio: 18,
    radarAngleDeg: 0,
    radarRingRadius: 0.72,
    trafficBandwidth: "4K @ 144Hz (18.2 Gbps)",
    compromisedByGnidaId: "gnida-01",
    protectingBarrier: "TopMost Window Barrier & DirectFlip Sandbox",
    shieldLayerIndex: 2,
    isShielded: false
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
    status: "COMPROMISED",
    xRatio: 15,
    yRatio: 65,
    radarAngleDeg: 230,
    radarRingRadius: 0.85,
    trafficBandwidth: "2.5 Gbps Full-Duplex",
    compromisedByGnidaId: "gnida-03",
    protectingBarrier: "WFP Kernel Packet Firewall",
    shieldLayerIndex: 3,
    isShielded: false
  },
  {
    id: "node-ram",
    name: "Szyna Pamięci RAM & Mostek Pamięci Host",
    code: "BUS-RAM-05",
    type: "CORE_BUS",
    description: "Magistrala pamięci operacyjnej DDR5, przestrzeń adresowa jądra i bufor wstrzyknięć DLL.",
    status: "COMPROMISED",
    xRatio: 50,
    yRatio: 50,
    radarAngleDeg: 180,
    radarRingRadius: 0.35,
    trafficBandwidth: "64 GB/s (DDR5-6000)",
    compromisedByGnidaId: "gnida-04",
    protectingBarrier: "NtSuspendProcess Memory Sandbox",
    shieldLayerIndex: 1,
    isShielded: false
  },
  {
    id: "node-storage",
    name: "Subsystem Dyskowy NVMe & System Plików NTFS",
    code: "IO-NVME-06",
    type: "INPUT_OUTPUT",
    description: "Pamięć masowa, odczyt i zapis plików wykonywalnych PE, tablice MBR/GPT.",
    status: "COMPROMISED",
    xRatio: 85,
    yRatio: 65,
    radarAngleDeg: 130,
    radarRingRadius: 0.82,
    trafficBandwidth: "7400 MB/s Read / 6800 MB/s Write",
    compromisedByGnidaId: "gnida-02",
    protectingBarrier: "PE Header Sabotage & icacls Quarantine",
    shieldLayerIndex: 3,
    isShielded: false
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
    state: "WYKRYTA",
    healthPercent: 100,
    associatedIONodeId: "node-monitor",
    signatureSha: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    activeProcessName: "flutter_screen_hijack.exe",
    aggressionDescription: "Wymusza stałe okno HWND_TOPMOST na monitorze, blokuje kursor myszy i wywłaszcza fokus pulpitu.",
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
    state: "WYKRYTA",
    healthPercent: 100,
    associatedIONodeId: "node-storage",
    signatureSha: "7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
    activeProcessName: "blackcat_encryptor.exe",
    aggressionDescription: "Przejmuje wątki I/O dysku NVMe, szyfruje pliki binarne algorytmem ChaCha20 i niszczy kopie w tle.",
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
    state: "WYKRYTA",
    healthPercent: 100,
    associatedIONodeId: "node-nic",
    signatureSha: "185f8db32271fe25f561a6fc938b2e264306ec304eda518007d1764826381969",
    activeProcessName: "redline_stealer_agent.exe",
    aggressionDescription: "Otwiera ukryte gniazda TCP do serwera C2 i eksfiltruje poświadczenia z przeglądarek oraz portfelów.",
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
    state: "WYKRYTA",
    healthPercent: 100,
    associatedIONodeId: "node-ram",
    signatureSha: "cb4771694f4a3636f4007b8a733792cb153164998782a2080a290238053a4792",
    activeProcessName: "ghost_ram_injector.dll",
    aggressionDescription: "Wstrzykuje złośliwy kod do przestrzeni adresowej procesów systemowych (Process Hollowing).",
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
    state: "WYKRYTA",
    healthPercent: 100,
    associatedIONodeId: "node-storage",
    signatureSha: "03c39385d38ff02a969b828bfebfa146e492b45070003cbba8d42cb3a95dcfc1",
    activeProcessName: "hermetic_mbr_wiper.sys",
    aggressionDescription: "Nadpisuje zerami sektor rozruchowy MBR oraz tablicę partycji NTFS, uniemożliwiając start systemu.",
    infectionVector: "Zainfekowana aktualizacja oprogramowania bazodanowego",
    velocity: 640
  }
];
export const MilitaryRadarScanner = () => {
  const [gnidas, setGnidas] = useState(() => {
    return safeStorage.get("sentinel_radar_gnidas", INITIAL_RADAR_GNIDAS);
  });
  const [ioNodes, setIoNodes] = useState(() => {
    return safeStorage.get("sentinel_radar_io_nodes", INITIAL_SYSTEM_IO_NODES);
  });
  const [securedLayers, setSecuredLayers] = useState(() => {
    return safeStorage.get("sentinel_radar_secured_layers", INITIAL_SECURED_LAYERS);
  });
  const [cascadeState, setCascadeState] = useState({
    stage: "IDLE",
    isActive: false,
    currentSectorName: "Rdzeń Monolitu (Warstwa 0)",
    currentBearingDeg: 0,
    currentDistanceRatio: 0.2,
    activeLaserOrigin: null,
    activeLaserTargets: [],
    securedLayers: INITIAL_SECURED_LAYERS,
    totalMalwareExterminated: false,
    overallFortressShieldPercent: 45,
    statusMessage: "Gotowość kaskadowej bariery antywirusowej: 0 ms natychmiastowa blokada ➔ Laser sektorowy ➔ Propagacja na sąsiednie warstwy."
  });
  const [hunterState, setHunterState] = useState({
    callsign: "GEMINI-HUNTER-01",
    bearingDeg: 45,
    distanceRatio: 0.25,
    targetGnidaId: null,
    status: "PATROL",
    repairProgress: 45,
    slaughterPower: 98,
    interceptSpeed: 820,
    killsCount: 0,
    fixedNodesCount: 0
  });
  const [isScanning, setIsScanning] = useState(true);
  const [sweepAngle, setSweepAngle] = useState(0);
  const [sweepSpeedRpm, setSweepSpeedRpm] = useState(24);
  const [selectedTargetId, setSelectedTargetId] = useState("gnida-01");
  const [activeViewMode, setActiveViewMode] = useState("RADAR_PPI");
  const [radarRangeKm, setRadarRangeKm] = useState(100);
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const [autoPurgeActive, setAutoPurgeActive] = useState(false);
  const [isDesktopSweepWaveActive, setIsDesktopSweepWaveActive] = useState(true);
  const [sweepWaveSpeedSeconds, setSweepWaveSpeedSeconds] = useState(3.5);
  const [manualSweepWaveTriggerCount, setManualSweepWaveTriggerCount] = useState(0);
  const [activeDoomRay, setActiveDoomRay] = useState(null);
  const [isRadarEnlarged, setIsRadarEnlarged] = useState(false);
  const [doomRayPreset, setDoomRayPreset] = useState("940THZ_CONTINUOUS");
  const [screenFlashActive, setScreenFlashActive] = useState(false);
  const [totalDoomKills, setTotalDoomKills] = useState(0);
  const particlesRef = useRef([]);
  const [combatLogs, setCombatLogs] = useState([
    `[SYS-BOOT] Inicjalizacja Radaru Wojskowego Monolitu Systemowego (Pasmo X / 9.4 GHz)`,
    `[MONOLITH] Zmapowano 9 węzłów wejścia/wyjścia (I/O) z integracją pulpitu monitora.`,
    `[PROMIEŃ-ZAGŁADY] Generator Wiązki Eksterminacji 940.8 THz w trybie natychmiastowej gotowości (0 ms).`,
    `[BARIERA-KASKADOWA] Gotowość 4-stopniowego systemu kordonu: 0 ms ➔ Laser ➔ Sąsiednie Warstwy ➔ Trwałe Zabezpieczenie.`,
    `[GEMINI-AI] Łowca Gemini nawiązał łączność z radiolatarnią. Gotowość bojowa do uboju Gnid: 100%.`,
    `[CZUJNIK-GNID] Autonomiczny czujnik i daemon natychmiastowego auto-freezu (0 ms NtSuspendProcess) AKTYWNY.`
  ]);
  const [sensorStatus, setSensorStatus] = useState(() => gnidaSensor.getStatus());
  useEffect(() => {
    const unsubscribe = gnidaSensor.subscribe((status) => {
      setSensorStatus(status);
    });
    const handleAutoFrozenEvent = (e) => {
      const detail = e.detail;
      if (detail) {
        addCombatLog(`[⚡ CZUJNIK GNID - AUTO-FREEZE] Natychmiastowe zamrożenie w RAM (0 ms): ${detail.targetName} -> Węzeł I/O przywrócony!`);
        addCombatLog(`[🔊 ACOUSTIC ALERT] Emisja nieinwazyjnego tonu haptycznego Web Audio API (58 Hz sub-bass) dla procesu: ${detail.targetName}`);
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
  const playDoomRayAudio = useCallback((mode = "SINGLE") => {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      const ctx = audioCtxRef.current;
      const now = ctx.currentTime;
      const oscBeam = ctx.createOscillator();
      const gainBeam = ctx.createGain();
      oscBeam.type = "sawtooth";
      oscBeam.frequency.setValueAtTime(mode === "SALVO" ? 1420 : 940.8, now);
      oscBeam.frequency.exponentialRampToValueAtTime(180, now + (mode === "SALVO" ? 0.9 : 0.6));
      gainBeam.gain.setValueAtTime(0.25, now);
      gainBeam.gain.exponentialRampToValueAtTime(1e-3, now + (mode === "SALVO" ? 0.95 : 0.65));
      oscBeam.connect(gainBeam);
      gainBeam.connect(ctx.destination);
      oscBeam.start(now);
      oscBeam.stop(now + (mode === "SALVO" ? 1 : 0.7));
      const oscBass = ctx.createOscillator();
      const gainBass = ctx.createGain();
      oscBass.type = "triangle";
      oscBass.frequency.setValueAtTime(mode === "SALVO" ? 80 : 55, now);
      oscBass.frequency.exponentialRampToValueAtTime(25, now + (mode === "SALVO" ? 1.1 : 0.75));
      gainBass.gain.setValueAtTime(0.35, now);
      gainBass.gain.exponentialRampToValueAtTime(1e-3, now + (mode === "SALVO" ? 1.15 : 0.8));
      oscBass.connect(gainBass);
      gainBass.connect(ctx.destination);
      oscBass.start(now);
      oscBass.stop(now + (mode === "SALVO" ? 1.2 : 0.85));
      const oscCrackle = ctx.createOscillator();
      const gainCrackle = ctx.createGain();
      oscCrackle.type = "square";
      oscCrackle.frequency.setValueAtTime(2400, now);
      oscCrackle.frequency.exponentialRampToValueAtTime(450, now + 0.35);
      gainCrackle.gain.setValueAtTime(0.12, now);
      gainCrackle.gain.exponentialRampToValueAtTime(1e-3, now + 0.4);
      oscCrackle.connect(gainCrackle);
      gainCrackle.connect(ctx.destination);
      oscCrackle.start(now);
      oscCrackle.stop(now + 0.42);
    } catch {
    }
  }, []);
  const selectedGnida = useMemo(() => {
    return gnidas.find((g) => g.id === selectedTargetId) || gnidas[0] || null;
  }, [gnidas, selectedTargetId]);
  const addCombatLog = useCallback((msg) => {
    const time = (/* @__PURE__ */ new Date()).toLocaleTimeString();
    setCombatLogs((prev) => [`[${time}] ${msg}`, ...prev.slice(0, 59)]);
  }, []);
  const spawnExplosionParticles = useCallback((x, y, count = 35, color = "#ff0055") => {
    const newParticles = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 2;
      newParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        maxLife: Math.random() * 0.4 + 0.5,
        color: i % 2 === 0 ? color : i % 3 === 0 ? "#00ffff" : "#ffffff",
        size: Math.random() * 3 + 1.5
      });
    }
    particlesRef.current = [...particlesRef.current, ...newParticles];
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
          return next;
        });
      }
      animFrame = requestAnimationFrame(renderLoop);
    };
    animFrame = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(animFrame);
  }, [isScanning, sweepSpeedRpm]);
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
  const handleFireDoomRayOnTarget = useCallback((targetGnida) => {
    if (!targetGnida || targetGnida.state === "ZNISZCZONA") return;
    playDoomRayAudio("SINGLE");
    setScreenFlashActive(true);
    setTimeout(() => setScreenFlashActive(false), 240);
    const canvas = canvasRef.current;
    if (canvas) {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const radius = Math.min(centerX, centerY) - 20;
      const targetRad = (targetGnida.bearingDeg - 90) * (Math.PI / 180);
      const targetDist = radius * targetGnida.distanceRatio;
      const tx = centerX + targetDist * Math.cos(targetRad);
      const ty = centerY + targetDist * Math.sin(targetRad);
      spawnExplosionParticles(tx, ty, 45, "#ff0055");
    }
    setActiveDoomRay({
      isActive: true,
      mode: "SINGLE",
      targetGnidaIds: [targetGnida.id],
      powerMw: 5.95,
      frequencyThz: 940.8,
      startedAt: Date.now(),
      durationMs: 1400,
      intensity: 100,
      logMessage: `[⚡ PROMIEŃ ZAGŁADY 940.8 THz] Spopielenie Gnidy ${targetGnida.name}! NtSuspendProcess + zerowanie bajtów PE.`
    });
    addCombatLog(`[⚡ PROMIEŃ ZAGŁADY 940.8 THz] SPOPIELENIE GNIDY: ${targetGnida.name}! Zniszczono proces ${targetGnida.activeProcessName}, odzyskano węzeł ${targetGnida.associatedIONodeId}.`);
    setTotalDoomKills((prev) => prev + 1);
    setTimeout(() => {
      setActiveDoomRay(null);
    }, 1400);
    triggerAntivirusCascade(targetGnida);
  }, [playDoomRayAudio, spawnExplosionParticles, addCombatLog, triggerAntivirusCascade]);
  const handleFireDoomRaySalvoAll = useCallback(() => {
    const liveTargets = gnidas.filter((g) => g.state !== "ZNISZCZONA");
    if (liveTargets.length === 0) {
      addCombatLog(`[PROMIEŃ ZAGŁADY - SALWA] Brak wrogich celów na radarze. Wszystkie sektory są czyste.`);
      return;
    }
    playDoomRayAudio("SALVO");
    setScreenFlashActive(true);
    setTimeout(() => setScreenFlashActive(false), 380);
    const canvas = canvasRef.current;
    if (canvas) {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const radius = Math.min(centerX, centerY) - 20;
      liveTargets.forEach((t) => {
        const targetRad = (t.bearingDeg - 90) * (Math.PI / 180);
        const targetDist = radius * t.distanceRatio;
        const tx = centerX + targetDist * Math.cos(targetRad);
        const ty = centerY + targetDist * Math.sin(targetRad);
        spawnExplosionParticles(tx, ty, 30, "#ff003c");
      });
    }
    const targetIds = liveTargets.map((t) => t.id);
    setActiveDoomRay({
      isActive: true,
      mode: "SALVO_ALL",
      targetGnidaIds: targetIds,
      powerMw: 24.8,
      frequencyThz: 940.8,
      startedAt: Date.now(),
      durationMs: 1800,
      intensity: 100,
      logMessage: `[💥 SALWA ZAGŁADY] Jednoczesny wystrzał wiązek plazmowych do ${liveTargets.length} Gnid! Całkowite oczyszczenie monolitu.`
    });
    addCombatLog(`[💥 SALWA ZAGŁADY] WYPALENIE WSZYSTKICH GNID! Wyemitowano ${liveTargets.length} wiązek 940.8 THz. Wszystkie procesy zamrożone w 0 ms.`);
    setTotalDoomKills((prev) => prev + liveTargets.length);
    setGnidas((prev) => prev.map((g) => ({ ...g, state: "ZNISZCZONA", healthPercent: 0 })));
    setIoNodes((prev) => prev.map((n) => ({ ...n, status: "RECONSTRUCTED", isShielded: true, compromisedByGnidaId: null })));
    setSecuredLayers((prev) => prev.map((l) => ({
      ...l,
      isSecured: true,
      stage: "FORTIFIED",
      shieldPercent: 100,
      laserIntensity: 100,
      activeBeamsCount: 4,
      securedTimestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString()
    })));
    setCascadeState({
      stage: "FORTIFIED",
      isActive: true,
      currentSectorName: "Cały Monolit Systemowy",
      currentBearingDeg: 0,
      currentDistanceRatio: 1,
      cleansedGnidaName: "Wszystkie Gnidy",
      activeLaserOrigin: null,
      activeLaserTargets: [],
      securedLayers: INITIAL_SECURED_LAYERS.map((l) => ({ ...l, isSecured: true, shieldPercent: 100, stage: "FORTIFIED" })),
      totalMalwareExterminated: true,
      overallFortressShieldPercent: 100,
      statusMessage: "👑 SALWA ZAGŁADY: Wszystkie 4 warstwy systemowe w 100% oczyszczone i permanentnie zabezpieczone!"
    });
    setTimeout(() => {
      setActiveDoomRay(null);
    }, 1800);
  }, [gnidas, playDoomRayAudio, spawnExplosionParticles, addCombatLog]);
  const handleKillGnidaRetro100Copies = useCallback((targetGnida) => {
    if (!targetGnida) return;
    playDoomRayAudio("SINGLE");
    setScreenFlashActive(true);
    setTimeout(() => setScreenFlashActive(false), 200);
    addCombatLog(`[❄️ RETRO FREEZE 100 KOPII] Wstrzyknięto NtSuspendProcess do drzewa PID gnidy ${targetGnida.name}. Zamrożono 100 kopii wstecz lineage.`);
    handleFireDoomRayOnTarget(targetGnida);
  }, [playDoomRayAudio, addCombatLog, handleFireDoomRayOnTarget]);
  const handleDefragmentMalwareCode = useCallback((targetGnida) => {
    if (!targetGnida) return;
    playDoomRayAudio("SINGLE");
    setScreenFlashActive(true);
    setTimeout(() => setScreenFlashActive(false), 200);
    addCombatLog(`[🧩 DEFRAGMENTACJA KODU] VirtualProtect(PAGE_NOACCESS) + zerowanie nagłówków PE dla ${targetGnida.activeProcessName}. Wyzerowano 100% stron pamięci.`);
    handleFireDoomRayOnTarget(targetGnida);
  }, [playDoomRayAudio, addCombatLog, handleFireDoomRayOnTarget]);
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
    const radius = Math.min(centerX, centerY) - 24;
    ctx.fillStyle = "#020604";
    ctx.fillRect(0, 0, width, height);
    const radialGrad = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, radius);
    radialGrad.addColorStop(0, "rgba(0, 45, 20, 0.75)");
    radialGrad.addColorStop(0.65, "rgba(0, 25, 10, 0.88)");
    radialGrad.addColorStop(1, "rgba(1, 12, 5, 0.99)");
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
          ctx.fillStyle = "rgba(0, 255, 200, 0.18)";
        } else if (layer.stage === "SECTOR_LASER") {
          ctx.fillStyle = "rgba(0, 240, 255, 0.25)";
        } else if (layer.stage === "NEIGHBOR_CASCADE") {
          ctx.fillStyle = "rgba(16, 185, 129, 0.22)";
        } else {
          ctx.fillStyle = "rgba(5, 150, 105, 0.14)";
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
      ctx.strokeStyle = isSecured ? "rgba(0, 255, 200, 0.85)" : idx === 3 ? "rgba(0, 255, 100, 0.6)" : "rgba(0, 255, 100, 0.25)";
      ctx.lineWidth = isSecured ? 2.5 : idx === 3 ? 2 : 1;
      ctx.setLineDash(idx === 3 || isSecured ? [] : [4, 4]);
      if (isSecured) {
        ctx.shadowColor = "#00ffcc";
        ctx.shadowBlur = 10;
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.setLineDash([]);
      ctx.font = 'bold 9px "JetBrains Mono", monospace';
      ctx.fillStyle = isSecured ? "#00ffcc" : "rgba(0, 255, 100, 0.7)";
      const statusSuffix = isSecured ? ` [🛡️ ${layer.shieldPercent}% TARCZA]` : "";
      ctx.fillText(`${ringLabels[idx]}${statusSuffix}`, centerX + 8, centerY - r + 12);
    });
    for (let deg = 0; deg < 360; deg += 15) {
      const isCardinal = deg % 90 === 0;
      const isMajor = deg % 45 === 0;
      const rad = (deg - 90) * (Math.PI / 180);
      const xEnd = centerX + radius * Math.cos(rad);
      const yEnd = centerY + radius * Math.sin(rad);
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(xEnd, yEnd);
      ctx.strokeStyle = isCardinal ? "rgba(0, 255, 150, 0.45)" : isMajor ? "rgba(0, 255, 100, 0.22)" : "rgba(0, 255, 100, 0.08)";
      ctx.lineWidth = isCardinal ? 1.8 : isMajor ? 1 : 0.5;
      ctx.stroke();
      if (deg % 30 === 0) {
        const labelDist = radius + 14;
        const xLbl = centerX + labelDist * Math.cos(rad);
        const yLbl = centerY + labelDist * Math.sin(rad);
        ctx.font = isCardinal ? 'bold 10px "JetBrains Mono", monospace' : '9px "JetBrains Mono", monospace';
        ctx.fillStyle = isCardinal ? "#5eead4" : "rgba(0, 255, 100, 0.6)";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        let labelText = `${deg}°`;
        if (deg === 0) labelText = "0° N";
        else if (deg === 90) labelText = "90° E";
        else if (deg === 180) labelText = "180° S";
        else if (deg === 270) labelText = "270° W";
        ctx.fillText(labelText, xLbl, yLbl);
      }
    }
    ctx.beginPath();
    ctx.arc(centerX, centerY, 10, 0, Math.PI * 2);
    ctx.fillStyle = "#00ffcc";
    ctx.shadowColor = "#00ffff";
    ctx.shadowBlur = 15;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 16, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(0, 255, 200, 0.6)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 3]);
    ctx.stroke();
    ctx.setLineDash([]);
    if (cascadeState.isActive && (cascadeState.stage === "SECTOR_LASER" || cascadeState.stage === "NEIGHBOR_CASCADE" || cascadeState.stage === "IMMEDIATE_LOCK")) {
      const targetRad = (cascadeState.currentBearingDeg - 90) * (Math.PI / 180);
      const targetDist = radius * cascadeState.currentDistanceRatio;
      const tx = centerX + targetDist * Math.cos(targetRad);
      const ty = centerY + targetDist * Math.sin(targetRad);
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(tx, ty);
      ctx.strokeStyle = cascadeState.stage === "SECTOR_LASER" ? "#ff0055" : "#00ffff";
      ctx.lineWidth = 4;
      ctx.shadowColor = cascadeState.stage === "SECTOR_LASER" ? "#ff0055" : "#00ffff";
      ctx.shadowBlur = 25;
      ctx.stroke();
      ctx.shadowBlur = 0;
      const arcStart = targetRad - 0.4;
      const arcEnd = targetRad + 0.4;
      ctx.beginPath();
      ctx.arc(centerX, centerY, targetDist, arcStart, arcEnd);
      ctx.strokeStyle = "rgba(0, 255, 240, 0.9)";
      ctx.lineWidth = 3;
      ctx.shadowColor = "#00ffff";
      ctx.shadowBlur = 18;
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
          ctx.lineWidth = 2.5;
          ctx.shadowColor = "#34d399";
          ctx.shadowBlur = 14;
          ctx.stroke();
          ctx.shadowBlur = 0;
        });
      }
    }
    if (activeDoomRay && activeDoomRay.isActive) {
      const targetIds = activeDoomRay.targetGnidaIds;
      targetIds.forEach((tId) => {
        const target = gnidas.find((g) => g.id === tId);
        if (!target) return;
        const targetRad = (target.bearingDeg - 90) * (Math.PI / 180);
        const targetDist = radius * target.distanceRatio;
        const tx = centerX + targetDist * Math.cos(targetRad);
        const ty = centerY + targetDist * Math.sin(targetRad);
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(tx, ty);
        ctx.strokeStyle = activeDoomRay.mode === "RETRO_100" ? "rgba(0, 240, 255, 0.5)" : "rgba(255, 0, 70, 0.55)";
        ctx.lineWidth = 14;
        ctx.shadowColor = activeDoomRay.mode === "RETRO_100" ? "#00ffff" : "#ff0055";
        ctx.shadowBlur = 35;
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(tx, ty);
        ctx.strokeStyle = activeDoomRay.mode === "RETRO_100" ? "#38bdf8" : "#ff3366";
        ctx.lineWidth = 6;
        ctx.shadowColor = "#ffffff";
        ctx.shadowBlur = 20;
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(tx, ty);
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        const steps = 8;
        for (let s = 1; s < steps; s++) {
          const t = s / steps;
          const lx = centerX + (tx - centerX) * t + (Math.random() * 14 - 7);
          const ly = centerY + (ty - centerY) * t + (Math.random() * 14 - 7);
          ctx.lineTo(lx, ly);
        }
        ctx.lineTo(tx, ty);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
        ctx.lineWidth = 1.2;
        ctx.shadowColor = "#00ffff";
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.shadowBlur = 0;
        const elapsed = (Date.now() - activeDoomRay.startedAt) % 600;
        const blastRadius = elapsed / 600 * 28 + 6;
        ctx.beginPath();
        ctx.arc(tx, ty, blastRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 50, 100, ${1 - elapsed / 600})`;
        ctx.lineWidth = 3;
        ctx.shadowColor = "#ff003c";
        ctx.shadowBlur = 15;
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(tx, ty, 10, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        ctx.shadowColor = "#ff0055";
        ctx.shadowBlur = 20;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.fillStyle = "#ff0055";
        ctx.shadowColor = "#ff0000";
        ctx.shadowBlur = 10;
        ctx.fillText(`⚡ [PROMIEŃ ZAGŁADY 940.8 THz: SPOPIELANIE]`, tx, ty - 20);
        ctx.shadowBlur = 0;
      });
    }
    if (particlesRef.current.length > 0) {
      particlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.035;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.5, p.size * p.life), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      });
      particlesRef.current = particlesRef.current.filter((p) => p.life > 0);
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
        ctx.arc(x, y, 16, 0, Math.PI * 2);
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.8;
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
    ctx.lineWidth = 3.5;
    ctx.shadowColor = "#00ff88";
    ctx.shadowBlur = 8;
    ctx.stroke();
    ctx.shadowBlur = 0;
  }, [sweepAngle, gnidas, ioNodes, hunterState, selectedTargetId, securedLayers, cascadeState, activeDoomRay]);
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
    setGnidas(INITIAL_RADAR_GNIDAS);
    setIoNodes(INITIAL_SYSTEM_IO_NODES);
    setSelectedTargetId("gnida-01");
    setAutoPurgeActive(false);
    setHunterState({
      callsign: "GEMINI-HUNTER-01",
      bearingDeg: 45,
      distanceRatio: 0.25,
      targetGnidaId: null,
      status: "PATROL",
      repairProgress: 45,
      slaughterPower: 98,
      interceptSpeed: 820,
      killsCount: 0,
      fixedNodesCount: 0
    });
    addCombatLog(`[REBOOT] Zresetowano parametry radaru monolitycznego. Wszystkie sygnatury Gnid przywrócone.`);
  };
  const activeGnidasCount = gnidas.filter((g) => g.state !== "ZNISZCZONA").length;
  const destroyedGnidasCount = gnidas.filter((g) => g.state === "ZNISZCZONA").length;
  const compromisedNodesCount = ioNodes.filter((n) => n.status === "COMPROMISED").length;
  const systemIntegrityPercent = Math.round(
    (ioNodes.length - compromisedNodesCount) / ioNodes.length * 100
  );
  const handleTriggerManualSweepPulse = () => {
    setManualSweepWaveTriggerCount((c) => c + 1);
    playRadarTone(1250, 180, "sine");
    addCombatLog(`[FALA SWEEP] Wymuszono natychmiastowy przebieg fali skanowania pulpitu użytkownika (0 ms). Bufor DWM, VRAM i kolejka Win32 zweryfikowane.`);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6 font-sans relative", children: [
    /* @__PURE__ */ jsxDEV(
      DesktopSweepWaveBackground,
      {
        isEnabled: isDesktopSweepWaveActive,
        scanSpeedSeconds: sweepWaveSpeedSeconds
      },
      `sweep-bg-${manualSweepWaveTriggerCount}`,
      false,
      {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 1813,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-gradient-to-r from-slate-950 via-emerald-950/80 to-slate-950 border border-emerald-800/50 shadow-2xl relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 relative z-10", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "p-2.5 rounded-xl bg-emerald-600/20 border border-emerald-500/50 text-emerald-300 shadow-lg shadow-emerald-950", children: /* @__PURE__ */ jsxDEV(Radio, { className: "w-6 h-6 animate-pulse text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1824,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1823,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { children: "Radar Wojskowy & Skaner Monolitycznej Powierzchni Systemu" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1828,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1827,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-xs font-mono text-emerald-400 mt-0.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-ping" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1831,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "MONOLIT I/O: MONITOR + RAM + DYSK + SIECI • TERMINOLOGIA: GNIDY (MALWARE)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1832,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1830,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1826,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1822,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-300 mt-2 max-w-3xl", children: [
            "Klasyczny radar wojskowy do śledzenia zagrożeń (Gnid). Monitor stanowi integralną część powierzchni wejścia/wyjścia (I/O). Śledź na żywo postęp prac ",
            /* @__PURE__ */ jsxDEV("strong", { children: "Łowcy Gemini AI" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1837,
              columnNumber: 164
            }, this),
            ", który poluje na aktywne Gnidy, dekapituje ich wątki i dokonuje rekonstrukcji zaatakowanych węzłów."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1836,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1821,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setIsAudioEnabled(!isAudioEnabled),
              className: `px-3 py-2 rounded-xl border text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-md active:translate-y-0.5 cursor-pointer ${isAudioEnabled ? "bg-emerald-950 text-emerald-300 border-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.3)]" : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"}`,
              title: "Przełącznik dźwięku sonaru i lasera uboju",
              children: [
                isAudioEnabled ? /* @__PURE__ */ jsxDEV(Volume2, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1853,
                  columnNumber: 33
                }, this) : /* @__PURE__ */ jsxDEV(VolumeX, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1853,
                  columnNumber: 84
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: isAudioEnabled ? "AUDIO: WŁ." : "AUDIO: WYŁ." }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1854,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1844,
              columnNumber: 13
            },
            this
          ),
          selectedGnida && selectedGnida.state !== "ZNISZCZONA" && /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleFireDoomRayOnTarget(selectedGnida),
              className: "px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black font-mono flex items-center gap-2 shadow-2xl transition-all cursor-pointer bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white shadow-red-950/80 border-2 border-red-400 active:scale-95 animate-pulse",
              title: "Wystrzel Promień Zagłady 940.8 THz w wybraną Gnidę",
              children: [
                /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-yellow-300 fill-yellow-300 animate-bounce" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1864,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "⚡ ZABIJ GNIDĘ (PROMIEŃ ZAGŁADY)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1865,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1859,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleFireDoomRaySalvoAll,
              className: "px-3.5 py-2.5 rounded-xl text-xs font-black font-mono flex items-center gap-2 shadow-xl transition-all cursor-pointer bg-gradient-to-r from-amber-600 via-red-600 to-purple-600 hover:from-amber-500 hover:to-purple-500 text-white shadow-red-950/60 border border-amber-400 active:scale-95",
              title: "Wystrzel jednoczesne wiązki plazmowe do wszystkich celów",
              children: [
                /* @__PURE__ */ jsxDEV(Flame, { className: "w-4 h-4 text-amber-200" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1875,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "💥 SALWA ZAGŁADY (WSZYSTKIE)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1876,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1870,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: triggerFullExterminationCascade,
              className: "px-3.5 py-2.5 rounded-xl text-xs font-bold font-mono flex items-center gap-2 shadow-lg transition-all cursor-pointer bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white shadow-emerald-950/60 border border-emerald-400/50 active:scale-95",
              title: "Automatyczna likwidacja pasożytów i sekwencja barier: 0 ms -> Laser -> Sąsiednie Warstwy -> Trwałe Zabezpieczenie",
              children: [
                /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-emerald-200" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1885,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "🛡️ Kaskada 4 Warstw (0ms ➔ Laser)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1886,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1880,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setAutoPurgeActive(!autoPurgeActive),
              className: `px-3.5 py-2.5 rounded-xl text-xs font-bold font-mono flex items-center gap-2 shadow-lg transition-all cursor-pointer active:scale-95 ${autoPurgeActive ? "bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 text-white shadow-red-950/60 border border-red-400 animate-pulse" : "bg-gradient-to-r from-purple-800 to-indigo-800 hover:from-purple-700 hover:to-indigo-700 text-purple-100 shadow-purple-950/60 border border-purple-400/40"}`,
              children: [
                /* @__PURE__ */ jsxDEV(Crosshair, { className: `w-4 h-4 ${autoPurgeActive ? "animate-spin text-yellow-300" : "text-purple-300"}` }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1898,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: autoPurgeActive ? "Ubój Gemini w Toku..." : "Pętla Łowcy Gemini" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1899,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1890,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleSpawnCustomGnida,
              className: "px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-purple-800/70 text-purple-300 text-xs font-bold font-mono flex items-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1907,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Wypuść Gnidę" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 1908,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1903,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleRebootRadarSubsystem,
              className: "p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-all shadow-md active:scale-95 cursor-pointer",
              title: "Reset radaru i przywrócenie stanu pierwotnego",
              children: /* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1917,
                columnNumber: 15
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1912,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1842,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 1820,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 pt-4 border-t border-slate-800/80 text-xs font-mono", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/90 p-2.5 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[10px] uppercase block", children: "Integralność Monolitu" }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1925,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-base font-black text-emerald-400", children: [
            systemIntegrityPercent,
            "%"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1926,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1924,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/90 p-2.5 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[10px] uppercase block", children: "Aktywne Gnidy" }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1930,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-base font-black text-red-400", children: [
            activeGnidasCount,
            " wrogie"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1931,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1929,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/90 p-2.5 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[10px] uppercase block", children: "Ubite Gnidy" }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1935,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-base font-black text-purple-400", children: [
            destroyedGnidasCount,
            " zlikwidowanych"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1936,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1934,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-gradient-to-br from-emerald-950/70 to-slate-950 p-2.5 rounded-xl border border-emerald-500/50 col-span-2 sm:col-span-1", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-300 text-[10px] uppercase font-bold flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-3 h-3 text-yellow-300 animate-pulse" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1941,
              columnNumber: 15
            }, this),
            "Czujnik Gnid (Auto-Free)"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1940,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-black text-white flex items-center justify-between mt-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400", children: "0 ms NtSuspend" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1945,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.2 rounded bg-emerald-900/80 text-[10px] text-emerald-200 border border-emerald-600", children: [
              sensorStatus.totalAutoFrozen,
              " zamrożonych"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1946,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1944,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1939,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/90 p-2.5 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[10px] uppercase block", children: "Tarcza 4 Warstw" }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1953,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-emerald-400 flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1955,
              columnNumber: 15
            }, this),
            cascadeState.overallFortressShieldPercent,
            "% Twierdza"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1954,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1952,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/90 p-2.5 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[10px] uppercase block", children: "Stan Łowcy Gemini" }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1961,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-cyan-400 flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-3.5 h-3.5 animate-spin" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1963,
              columnNumber: 15
            }, this),
            hunterState.status
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1962,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1960,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/90 p-2.5 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[10px] uppercase block", children: "Prędkość Skanera" }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1969,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-amber-400", children: [
            sweepSpeedRpm,
            " RPM (Pasmo X)"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1970,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1968,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 1923,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-4 p-4 rounded-xl bg-slate-950/90 border border-emerald-700/60 shadow-lg font-mono text-xs space-y-2.5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40", children: /* @__PURE__ */ jsxDEV(Shield, { className: "w-4 h-4 text-emerald-400 animate-pulse" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1979,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1978,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-black text-white text-xs block", children: "PROTOKÓŁ BARIERY ANTYWIRUSOWEJ (KASKADA OBRONNA MONOLITU):" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1982,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] text-emerald-300", children: cascadeState.statusMessage }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 1985,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 1981,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1977,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { className: `px-2.5 py-1 rounded-full text-[10px] font-bold border ${cascadeState.totalMalwareExterminated ? "bg-emerald-950 text-emerald-300 border-emerald-500 shadow-[0_0_12px_#10b981]" : cascadeState.stage !== "IDLE" ? "bg-cyan-950 text-cyan-300 border-cyan-500 animate-pulse" : "bg-slate-900 text-slate-400 border-slate-700"}`, children: cascadeState.totalMalwareExterminated ? "👑 100% EKSTERMINACJA MALWARE - MONOLIT ZABEZPIECZONY" : `ETAP BARIERY: ${cascadeState.stage}` }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1992,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 1991,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 1976,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-2 border-t border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("div", { className: `p-2.5 rounded-lg border transition-all ${cascadeState.stage === "IMMEDIATE_LOCK" ? "bg-emerald-950/80 border-emerald-400 shadow-[0_0_12px_#10b981]" : cascadeState.stage !== "IDLE" ? "bg-slate-900/90 border-emerald-800/80 text-emerald-400" : "bg-slate-950/60 border-slate-800 text-slate-500"}`, children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-[11px] text-white flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "w-4 h-4 rounded-full bg-emerald-500/30 border border-emerald-400 text-emerald-200 text-[9px] flex items-center justify-center font-black", children: "1" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2018,
                  columnNumber: 19
                }, this),
                "Bariera 0 ms (Natychmiast)"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2017,
                columnNumber: 17
              }, this),
              cascadeState.stage !== "IDLE" && /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2021,
                columnNumber: 51
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2016,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-300 mt-1", children: "Kordon sanitarny w punkcie uboju, odcięcie magistrali I/O i ochrona RAM." }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2023,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2009,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: `p-2.5 rounded-lg border transition-all ${cascadeState.stage === "SECTOR_LASER" ? "bg-cyan-950/80 border-cyan-400 shadow-[0_0_12px_#06b6d4]" : cascadeState.stage === "NEIGHBOR_CASCADE" || cascadeState.stage === "FORTIFIED" ? "bg-slate-900/90 border-cyan-800/80 text-cyan-400" : "bg-slate-950/60 border-slate-800 text-slate-500"}`, children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-[11px] text-white flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "w-4 h-4 rounded-full bg-cyan-500/30 border border-cyan-400 text-cyan-200 text-[9px] flex items-center justify-center font-black", children: "2" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2038,
                  columnNumber: 19
                }, this),
                "Laser Sektora (Wypalanie)"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2037,
                columnNumber: 17
              }, this),
              (cascadeState.stage === "NEIGHBOR_CASCADE" || cascadeState.stage === "FORTIFIED") && /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2041,
                columnNumber: 103
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2036,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-300 mt-1", children: "Zogniskowana wiązka laserowa z bieżącego azymutu niszczy pozostałości kodu PE." }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2043,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2029,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: `p-2.5 rounded-lg border transition-all ${cascadeState.stage === "NEIGHBOR_CASCADE" ? "bg-teal-950/80 border-teal-400 shadow-[0_0_12px_#14b8a6]" : cascadeState.stage === "FORTIFIED" ? "bg-slate-900/90 border-teal-800/80 text-teal-400" : "bg-slate-950/60 border-slate-800 text-slate-500"}`, children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-[11px] text-white flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "w-4 h-4 rounded-full bg-teal-500/30 border border-teal-400 text-teal-200 text-[9px] flex items-center justify-center font-black", children: "3" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2058,
                  columnNumber: 19
                }, this),
                "Kaskada Sąsiednich Warstw"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2057,
                columnNumber: 17
              }, this),
              cascadeState.stage === "FORTIFIED" && /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3.5 h-3.5 text-teal-400" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2061,
                columnNumber: 56
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2056,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-300 mt-1", children: "Propagacja tarczy na warstwy przyległe, synchronizacja węzłów i mostków." }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2063,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2049,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: `p-2.5 rounded-lg border transition-all ${cascadeState.stage === "FORTIFIED" ? "bg-emerald-950/90 border-emerald-400 shadow-[0_0_14px_#10b981]" : "bg-slate-950/60 border-slate-800 text-slate-500"}`, children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-[11px] text-white flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "w-4 h-4 rounded-full bg-emerald-500/30 border border-emerald-400 text-emerald-200 text-[9px] flex items-center justify-center font-black", children: "4" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2076,
                  columnNumber: 19
                }, this),
                "Trwałe Zabezpieczenie"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2075,
                columnNumber: 17
              }, this),
              cascadeState.stage === "FORTIFIED" && /* @__PURE__ */ jsxDEV(Lock, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2079,
                columnNumber: 56
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2074,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-300 mt-1", children: "Obszary zablokowane i chronione do całkowitej eksterminacji wszystkich wirusów." }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2081,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2069,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2007,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 1975,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-4 p-3.5 rounded-xl bg-gradient-to-r from-emerald-950/70 via-slate-900/90 to-cyan-950/70 border border-emerald-500/40 shadow-xl font-mono text-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-3 relative z-10", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "relative flex items-center justify-center", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "p-2 rounded-lg bg-emerald-950 border border-emerald-400 text-emerald-300", children: /* @__PURE__ */ jsxDEV(Activity, { className: "w-4 h-4 text-emerald-400 animate-pulse" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2093,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2092,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "absolute -top-1 -right-1 flex h-2.5 w-2.5", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2096,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2097,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2095,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2091,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-black text-white text-xs tracking-wider flex items-center gap-1.5", children: /* @__PURE__ */ jsxDEV("span", { children: "FALA SKANOWANIA 'SWEEP' W TLE (DESKTOP SCANNER)" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2103,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2102,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500 text-[10px] font-bold animate-pulse", children: isDesktopSweepWaveActive ? `AKTYWNA (${sweepWaveSpeedSeconds}s)` : "WYŁĄCZONA" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2105,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2101,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-300 mt-0.5", children: "Okresowa fala prześwietlająca bufor pulpitu, DWM DirectFlip, hooki HWND oraz przestrzeń VRAM w czasie rzeczywistym." }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2109,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2100,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2090,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap self-end md:self-auto", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center rounded-lg bg-slate-950 border border-slate-800 p-0.5", children: [
            { label: "2.0s Szybka", val: 2 },
            { label: "3.5s Normalna", val: 3.5 },
            { label: "5.0s Głęboka", val: 5 }
          ].map((opt) => /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setSweepWaveSpeedSeconds(opt.val),
              className: `px-2 py-1 rounded text-[10px] font-bold transition-colors cursor-pointer ${sweepWaveSpeedSeconds === opt.val ? "bg-emerald-600 text-white shadow-sm" : "text-slate-400 hover:text-white"}`,
              children: opt.label
            },
            opt.val,
            false,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2123,
              columnNumber: 17
            },
            this
          )) }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2117,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleTriggerManualSweepPulse,
              className: "px-3 py-1.5 rounded-lg bg-emerald-900/80 hover:bg-emerald-800 border border-emerald-400 text-emerald-200 text-xs font-bold flex items-center gap-1.5 shadow-md transition-all cursor-pointer",
              title: "Wymuś natychmiastowy przebieg fali skanowania pulpitu w tle",
              children: [
                /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-yellow-300 animate-bounce" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2143,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Wymuś Przebieg (0 ms)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2144,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2138,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setIsDesktopSweepWaveActive(!isDesktopSweepWaveActive),
              className: `px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${isDesktopSweepWaveActive ? "bg-emerald-950 text-emerald-300 border-emerald-600" : "bg-slate-900 text-slate-400 border-slate-700"}`,
              children: isDesktopSweepWaveActive ? "Fala WŁ." : "Fala WYŁ."
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2148,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2115,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 2089,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
      lineNumber: 1819,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 border-b border-slate-800 pb-2 text-xs font-mono flex-wrap gap-y-2", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveViewMode("RADAR_PPI"),
          className: `px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors cursor-pointer ${activeViewMode === "RADAR_PPI" ? "bg-emerald-600 text-white shadow-lg shadow-emerald-950" : "bg-slate-900 text-slate-400 hover:text-white"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Radio, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2172,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Radar Wojskowy PPI (Ekran CRT)" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2173,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2164,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveViewMode("DATA_FLOW_MAP"),
          className: `px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors cursor-pointer relative ${activeViewMode === "DATA_FLOW_MAP" ? "bg-cyan-600 text-white shadow-lg shadow-cyan-950 border border-cyan-300" : "bg-slate-900 text-slate-400 hover:text-white"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-cyan-300" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2184,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Mapa Połączeń Procesów (Data Flow)" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2185,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.2 rounded-full bg-rose-500/80 text-[9px] text-white font-mono font-bold animate-pulse", children: "LIVE" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2186,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2176,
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
              lineNumber: 2199,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Monolityczna Powierzchnia Systemu & Punkty We/Wy (I/O)" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2200,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2191,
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
              lineNumber: 2211,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Dziennik Bojowy Łowcy Gemini (",
              combatLogs.length,
              ")"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2212,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2203,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
      lineNumber: 2163,
      columnNumber: 7
    }, this),
    activeViewMode === "DATA_FLOW_MAP" && /* @__PURE__ */ jsxDEV(
      InteractiveDataFlowConnectionsMap,
      {
        onNotify: (msg) => addCombatLog(`[DATA-FLOW] ${msg}`)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 2218,
        columnNumber: 9
      },
      this
    ),
    activeViewMode === "RADAR_PPI" && /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6 relative", children: [
      /* @__PURE__ */ jsxDEV(AnimatePresence, { children: screenFlashActive && /* @__PURE__ */ jsxDEV(
        motion.div,
        {
          initial: { opacity: 0.85 },
          animate: { opacity: 0 },
          exit: { opacity: 0 },
          transition: { duration: 0.35 },
          className: "fixed inset-0 bg-red-600/30 pointer-events-none z-50 mix-blend-screen"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2229,
          columnNumber: 15
        },
        this
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 2227,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: `${isRadarEnlarged ? "lg:col-span-8" : "lg:col-span-7"} space-y-4 transition-all duration-300`, children: /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-2xl bg-gradient-to-b from-slate-950 via-[#030c07] to-slate-950 border-2 border-emerald-500/50 shadow-[0_0_40px_rgba(0,255,120,0.18)] relative overflow-hidden flex flex-col items-center justify-center", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-full flex items-center justify-between pb-3 mb-2 border-b border-emerald-900/60 font-mono text-xs text-emerald-400", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2246,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "font-bold tracking-wider text-white", children: "EKRAN RADARU WOJSKOWEGO PPI (PASMO X • 9.4 GHz)" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2247,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "hidden sm:inline-block px-2 py-0.5 rounded bg-emerald-950 border border-emerald-600 text-[10px] text-emerald-300", children: "PROMIEŃ ZAGŁADY: GOTOWY" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2248,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2245,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setIsRadarEnlarged(!isRadarEnlarged),
              className: "px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-700 text-emerald-300 text-[11px] font-bold flex items-center gap-1.5 transition-all cursor-pointer",
              title: "Przełącznik rozmiaru radaru (Powiększenie CRT)",
              children: [
                isRadarEnlarged ? /* @__PURE__ */ jsxDEV(Minimize2, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2259,
                  columnNumber: 40
                }, this) : /* @__PURE__ */ jsxDEV(Maximize2, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2259,
                  columnNumber: 80
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: isRadarEnlarged ? "Normalny" : "Powiększ Radar" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2260,
                  columnNumber: 21
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2254,
              columnNumber: 19
            },
            this
          ) }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2253,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2244,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: `relative w-full ${isRadarEnlarged ? "max-w-[620px]" : "max-w-[520px]"} aspect-square flex items-center justify-center transition-all duration-300`, children: [
          /* @__PURE__ */ jsxDEV(
            "canvas",
            {
              ref: canvasRef,
              width: isRadarEnlarged ? 620 : 520,
              height: isRadarEnlarged ? 620 : 520,
              onClick: handleCanvasClick,
              className: "rounded-full cursor-crosshair border-2 border-emerald-400/60 shadow-[0_0_60px_rgba(0,255,100,0.25)] w-full h-full"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2267,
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
                lineNumber: 2278,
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
                lineNumber: 2294,
                columnNumber: 21
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2277,
            columnNumber: 19
          }, this),
          activeDoomRay && activeDoomRay.isActive && /* @__PURE__ */ jsxDEV(
            motion.div,
            {
              className: "absolute inset-0 rounded-full border-4 border-red-500/80 pointer-events-none",
              animate: {
                scale: [1, 1.08, 1],
                boxShadow: [
                  "0 0 30px #ff0055",
                  "0 0 70px #ff003c",
                  "0 0 30px #ff0055"
                ]
              },
              transition: { duration: 0.4, repeat: Infinity }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2316,
              columnNumber: 19
            },
            this
          ),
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
                      lineNumber: 2358,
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
                      lineNumber: 2381,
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
                        lineNumber: 2420,
                        columnNumber: 27
                      }, this)
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2403,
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
                      lineNumber: 2424,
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
                      lineNumber: 2440,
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
                lineNumber: 2346,
                columnNumber: 23
              },
              this
            );
          }) }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2331,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "absolute top-3 left-3 text-[10px] font-mono text-emerald-400/90 bg-black/80 px-2.5 py-1 rounded-md border border-emerald-800 shadow-md backdrop-blur-xs flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2457,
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
              lineNumber: 2458,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2456,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "absolute top-3 right-3 text-[10px] font-mono text-emerald-400/90 bg-black/80 px-2.5 py-1 rounded-md border border-emerald-800 shadow-md backdrop-blur-xs flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-red-500 animate-pulse" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2462,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "PROMIEŃ: 940.8 THz" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2463,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2461,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-3 left-3 text-[10px] font-mono text-cyan-400 bg-black/80 px-2.5 py-1 rounded-md border border-cyan-800 shadow-md backdrop-blur-xs flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-3 h-3 text-cyan-300 animate-spin" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2467,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "ŁOWCA GEMINI: ",
              hunterState.status
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2468,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2466,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2266,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "mt-4 w-full p-3 rounded-xl bg-slate-900/90 border border-red-900/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "p-1.5 rounded-lg bg-red-600/20 border border-red-500/50 text-red-400", children: /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-yellow-300 animate-pulse" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2476,
              columnNumber: 21
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2475,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-white font-bold block", children: "TRYB EMISJI PROMIENIA ZAGŁADY:" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2479,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: "Zogniskowane wypalanie struktur malware w RAM i PE" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2480,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2478,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2474,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 flex-wrap", children: [
            { id: "940THZ_CONTINUOUS", label: "940.8 THz Ciągły" },
            { id: "PLASMA_BLAST", label: "Wiązka Plazmowa" },
            { id: "RETRO_100_PURGE", label: "100 Kopii Wstecz" },
            { id: "QUANTUM_DEFRAGMENT", label: "Defragmentacja" }
          ].map((p) => /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setDoomRayPreset(p.id),
              className: `px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${doomRayPreset === p.id ? "bg-red-600 text-white shadow-md shadow-red-950 border border-red-400" : "bg-slate-950 text-slate-400 border border-slate-800 hover:text-white"}`,
              children: p.label
            },
            p.id,
            false,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2491,
              columnNumber: 21
            },
            this
          )) }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2484,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2473,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "mt-4 w-full p-3.5 bg-slate-900/95 rounded-xl border border-slate-800 text-xs font-mono", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between mb-2.5 flex-wrap gap-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-200 font-bold flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-yellow-400 animate-pulse" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2510,
                columnNumber: 21
              }, this),
              "SKALA BARW ZAGROŻENIA GNID (THREAT SCORE SPECTRUM):"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2509,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-emerald-400 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-3 h-3 text-emerald-300" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2514,
                columnNumber: 21
              }, this),
              "Pulsowanie Framer-Motion Aktywne"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2513,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2508,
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
                  lineNumber: 2522,
                  columnNumber: 21
                },
                this
              ),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-yellow-300 font-bold block text-[11px]", children: "50 - 67% Threat" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2528,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-yellow-400/80", children: "Ostrzegawczy (Żółty)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2529,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2527,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2521,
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
                  lineNumber: 2535,
                  columnNumber: 21
                },
                this
              ),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-orange-300 font-bold block text-[11px]", children: "68 - 79% Threat" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2541,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-orange-400/80", children: "Podwyższony (Pomarańcz)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2542,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2540,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2534,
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
                  lineNumber: 2548,
                  columnNumber: 21
                },
                this
              ),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-rose-300 font-bold block text-[11px]", children: "80 - 89% Threat" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2554,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-rose-400/80", children: "Krytyczny (Czerwony)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2555,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2553,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2547,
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
                  lineNumber: 2561,
                  columnNumber: 21
                },
                this
              ),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-red-300 font-black block text-[11px]", children: "90 - 100% Threat" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2567,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-red-400 font-bold", children: "Jaskrawa Czerwień (Ekstremum)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2568,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2566,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2560,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2519,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2507,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "mt-4 w-full flex items-center justify-between gap-4 text-xs font-mono px-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Prędkość Skanera:" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2577,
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
                lineNumber: 2578,
                columnNumber: 19
              },
              this
            ),
            /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: [
              sweepSpeedRpm,
              " RPM"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2586,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2576,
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
                  lineNumber: 2594,
                  columnNumber: 35
                }, this) : /* @__PURE__ */ jsxDEV(Play, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2594,
                  columnNumber: 71
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: isScanning ? "Pauza Radaru" : "Wznów Skan" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2595,
                  columnNumber: 21
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2590,
              columnNumber: 19
            },
            this
          ) }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2589,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2575,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 2241,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 2240,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: `${isRadarEnlarged ? "lg:col-span-4" : "lg:col-span-5"} space-y-4 transition-all duration-300`, children: [
        selectedGnida ? (() => {
          const selScore = getGnidaThreatScore(selectedGnida);
          const selColorCfg = getThreatColor(selScore);
          return /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: "p-5 rounded-2xl bg-slate-900/90 border shadow-2xl space-y-4 transition-all",
              style: {
                borderColor: selColorCfg.hex,
                boxShadow: `0 0 28px ${selColorCfg.glowHex}`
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
                          lineNumber: 2620,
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
                              lineNumber: 2636,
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
                          lineNumber: 2630,
                          columnNumber: 27
                        },
                        this
                      )
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2619,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("h3", { className: "text-lg font-black text-white mt-1.5", children: selectedGnida.name }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2640,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2618,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "text-right font-mono", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-slate-400 block", children: "Status na Radarze:" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2646,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: `text-xs font-bold ${selectedGnida.state === "ZNISZCZONA" ? "text-slate-500" : "text-red-400"}`, children: selectedGnida.state }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2647,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2645,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2617,
                  columnNumber: 21
                }, this),
                selectedGnida.state !== "ZNISZCZONA" ? /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => handleFireDoomRayOnTarget(selectedGnida),
                    className: "w-full py-3.5 rounded-xl text-sm font-black font-mono flex items-center justify-center gap-2 shadow-2xl transition-all cursor-pointer bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white shadow-red-950/80 border-2 border-red-300 active:scale-95 animate-pulse",
                    children: [
                      /* @__PURE__ */ jsxDEV(Zap, { className: "w-5 h-5 text-yellow-300 fill-yellow-300 animate-bounce" }, void 0, false, {
                        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                        lineNumber: 2659,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: "⚡ ZABIJ GNIDĘ • PROMIEŃ ZAGŁADY (0 ms)" }, void 0, false, {
                        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                        lineNumber: 2660,
                        columnNumber: 25
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2655,
                    columnNumber: 23
                  },
                  this
                ) : /* @__PURE__ */ jsxDEV("div", { className: "w-full py-2.5 rounded-xl text-xs font-mono font-bold bg-slate-950 border border-slate-800 text-slate-500 text-center", children: "✓ CEL ZNEUTRALIZOWANY PROMIENIEM ZAGŁADY" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2663,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs font-mono", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Poziom Zagrożenia (Threat Gauge):" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2671,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "font-black", style: { color: selColorCfg.hex }, children: [
                      selScore,
                      "% • ",
                      selColorCfg.label
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2672,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2670,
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
                      lineNumber: 2677,
                      columnNumber: 25
                    },
                    this
                  ) }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2676,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between text-[9px] font-mono text-slate-500 pt-0.5", children: [
                    /* @__PURE__ */ jsxDEV("span", { children: "50% Żółty" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2687,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "70% Pomarańcz" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2688,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "85% Czerwień" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2689,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "100% Jaskrawa" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2690,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2686,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2669,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-3 gap-2 text-center text-xs font-mono", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-950 border border-slate-800", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500 block", children: "Azymut" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2697,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: [
                      selectedGnida.bearingDeg,
                      "°"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2698,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2696,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-950 border border-slate-800", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500 block", children: "Zasięg" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2701,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold", children: [
                      Math.round(selectedGnida.distanceRatio * 100),
                      " km"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2702,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2700,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-950 border border-slate-800", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500 block", children: "Zdrowie Gnidy" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2705,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-purple-400 font-bold", children: [
                      selectedGnida.healthPercent,
                      "%"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2706,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2704,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2695,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5 text-xs", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between font-mono", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Proces Gnidy:" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2713,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-red-400 font-bold", children: selectedGnida.activeProcessName }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2714,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2712,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between font-mono", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Zainfekowany Węzeł:" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2717,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-yellow-400 font-bold", children: selectedGnida.associatedIONodeId }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2718,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2716,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between font-mono text-[10px]", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "SHA-256:" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2721,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: [
                      selectedGnida.signatureSha.slice(0, 16),
                      "..."
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2722,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2720,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2711,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "space-y-2 text-xs", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-red-950/20 border border-red-900/40 text-slate-300", children: [
                    /* @__PURE__ */ jsxDEV("strong", { className: "text-red-400 block mb-1 font-mono", children: "Mechanizm Agresji Gnidy:" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2729,
                      columnNumber: 25
                    }, this),
                    selectedGnida.aggressionDescription
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2728,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-purple-950/20 border border-purple-900/40 text-slate-300", children: [
                    /* @__PURE__ */ jsxDEV("strong", { className: "text-purple-400 block mb-1 font-mono", children: "Sposób Wniknięcia (Wektor Infekcji):" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2734,
                      columnNumber: 25
                    }, this),
                    selectedGnida.infectionVector
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2733,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2727,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "space-y-2 pt-1", children: [
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      onClick: () => handleKillGnidaRetro100Copies(selectedGnida),
                      disabled: selectedGnida.state === "ZNISZCZONA",
                      className: `w-full py-2.5 rounded-xl text-xs font-bold font-mono flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer active:scale-95 ${selectedGnida.state === "ZNISZCZONA" ? "bg-slate-800/40 text-slate-600 cursor-not-allowed border border-slate-800" : "bg-gradient-to-r from-cyan-800 to-blue-800 hover:from-cyan-700 hover:to-blue-700 text-cyan-100 border border-cyan-400/50 shadow-cyan-950/40"}`,
                      title: "Wstrzyknij NtSuspendProcess do 100 kopii wstecz drzewa genealogicznego procesu",
                      children: [
                        /* @__PURE__ */ jsxDEV(Lock, { className: "w-3.5 h-3.5 text-cyan-300" }, void 0, false, {
                          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                          lineNumber: 2752,
                          columnNumber: 25
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "❄️ Zamroź 100 Kopii Wstecz (NtSuspend)" }, void 0, false, {
                          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                          lineNumber: 2753,
                          columnNumber: 25
                        }, this)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2742,
                      columnNumber: 23
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      onClick: () => handleDefragmentMalwareCode(selectedGnida),
                      disabled: selectedGnida.state === "ZNISZCZONA",
                      className: `w-full py-2.5 rounded-xl text-xs font-bold font-mono flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer active:scale-95 ${selectedGnida.state === "ZNISZCZONA" ? "bg-slate-800/40 text-slate-600 cursor-not-allowed border border-slate-800" : "bg-gradient-to-r from-amber-800 to-orange-800 hover:from-amber-700 hover:to-orange-700 text-amber-100 border border-amber-400/50 shadow-amber-950/40"}`,
                      title: "Zablokuj strony pamięci i wyzeruj nagłówki PE procesu malware",
                      children: [
                        /* @__PURE__ */ jsxDEV(Cpu, { className: "w-3.5 h-3.5 text-amber-300" }, void 0, false, {
                          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                          lineNumber: 2767,
                          columnNumber: 25
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "🧩 Defragmentacja & Zerowanie PE" }, void 0, false, {
                          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                          lineNumber: 2768,
                          columnNumber: 25
                        }, this)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2757,
                      columnNumber: 23
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      onClick: () => triggerAntivirusCascade(selectedGnida),
                      disabled: selectedGnida.state === "ZNISZCZONA",
                      className: `w-full py-3 rounded-xl text-xs sm:text-sm font-bold font-mono flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer active:scale-95 ${selectedGnida.state === "ZNISZCZONA" ? "bg-slate-800 text-slate-500 cursor-not-allowed" : "bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white shadow-emerald-950/60 border border-emerald-400/50"}`,
                      children: [
                        /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-emerald-200" }, void 0, false, {
                          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                          lineNumber: 2781,
                          columnNumber: 25
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: selectedGnida.state === "ZNISZCZONA" ? "Sektor Zabezpieczony Barierą" : `Likwiduj & Uruchom Kaskadę (0ms ➔ Laser ➔ Warstwy)` }, void 0, false, {
                          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                          lineNumber: 2782,
                          columnNumber: 25
                        }, this)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2772,
                      columnNumber: 23
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      onClick: () => handleOrderHunterSlaughter(selectedGnida),
                      disabled: selectedGnida.state === "ZNISZCZONA",
                      className: `w-full py-2.5 rounded-xl text-xs font-bold font-mono flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer active:scale-95 ${selectedGnida.state === "ZNISZCZONA" ? "bg-slate-800/40 text-slate-600 cursor-not-allowed border border-slate-800" : "bg-gradient-to-r from-purple-800 via-pink-800 to-red-800 hover:from-purple-700 hover:to-red-700 text-white shadow-purple-950/60 border border-purple-400/40"}`,
                      children: [
                        /* @__PURE__ */ jsxDEV(Target, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
                          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                          lineNumber: 2799,
                          columnNumber: 25
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "Wyślij Łowcę Gemini (Ubój)" }, void 0, false, {
                          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                          lineNumber: 2800,
                          columnNumber: 25
                        }, this)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 2790,
                      columnNumber: 23
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2740,
                  columnNumber: 21
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2610,
              columnNumber: 19
            },
            this
          );
        })() : /* @__PURE__ */ jsxDEV("div", { className: "p-8 text-center bg-slate-900/60 rounded-2xl border border-slate-800 text-slate-400 text-xs", children: "Wybierz Gnidę na radarze, aby zobaczyć szczegóły taktyczne." }, void 0, false, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2807,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-gradient-to-r from-slate-950 via-cyan-950/40 to-slate-950 border border-cyan-800/40 space-y-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs font-mono", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2816,
                columnNumber: 19
              }, this),
              "POSTĘP PRAC ŁOWCY GEMINI AI:"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2815,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-white font-bold", children: [
              hunterState.repairProgress,
              "%"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2819,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2814,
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
              lineNumber: 2824,
              columnNumber: 17
            },
            this
          ) }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2823,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-[11px] font-mono text-slate-400", children: [
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Zlikwidowane Gnidy: ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: hunterState.killsCount }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2831,
                columnNumber: 43
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2831,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Uleczone Węzły I/O: ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-400", children: hunterState.fixedNodesCount }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2832,
                columnNumber: 43
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2832,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2830,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2813,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 2603,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-12 mt-2 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-black text-white flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2842,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Kaskadowa Ochrona 4 Warstw Monolitu & Siatka Laserowa" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2843,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2841,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mt-0.5", children: "Każdy oczyszczony z Gnid obszar zostaje natychmiast zabezpieczony kordonem antywirusowym, następnie laserem sektorowym, a na koniec kaskadowo wiąże sąsiednie warstwy do momentu całkowitej eksterminacji malware." }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2845,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2840,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-1 rounded bg-emerald-950 text-emerald-300 border border-emerald-700 text-xs font-mono font-bold", children: [
            "Suma Ochrony: ",
            cascadeState.overallFortressShieldPercent,
            "%"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2851,
            columnNumber: 17
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2850,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2839,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs", children: securedLayers.map((layer) => {
          const stageColor = layer.stage === "IMMEDIATE_LOCK" ? "border-emerald-500 bg-emerald-950/30" : layer.stage === "SECTOR_LASER" ? "border-cyan-500 bg-cyan-950/30" : layer.stage === "NEIGHBOR_CASCADE" ? "border-teal-500 bg-teal-950/30" : layer.isSecured ? "border-emerald-700 bg-slate-950/90" : "border-slate-800 bg-slate-950/60";
          return /* @__PURE__ */ jsxDEV("div", { className: `p-3.5 rounded-xl border ${stageColor} space-y-2.5 transition-all`, children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded text-[10px] font-bold bg-slate-900 border border-slate-700 text-slate-300", children: layer.depthRangeKm }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2872,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: `text-[10px] font-bold ${layer.isSecured ? "text-emerald-400" : "text-slate-500"}`, children: layer.isSecured ? "ZABEZPIECZONA" : "NIEAKTYWNA" }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2875,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2871,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("h4", { className: "font-bold text-white text-xs", children: layer.name }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2881,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 block mt-0.5", children: layer.description }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2884,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2880,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between text-[10px]", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Moc Tarczy:" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2892,
                  columnNumber: 25
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-300 font-bold", children: [
                  layer.shieldPercent,
                  "%"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2893,
                  columnNumber: 25
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2891,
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
                  lineNumber: 2896,
                  columnNumber: 25
                },
                this
              ) }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2895,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2890,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-slate-800/80 text-[10px] space-y-1 text-slate-400", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { children: "Wiązki laserowe:" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2905,
                  columnNumber: 25
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold", children: [
                  layer.activeBeamsCount,
                  " laserów"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2906,
                  columnNumber: 25
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2904,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { children: "Oczyszczone węzły:" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2909,
                  columnNumber: 25
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-300 font-bold", children: [
                  layer.cleansedNodesCount,
                  " pkt"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2910,
                  columnNumber: 25
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2908,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { children: "Etap Kaskady:" }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2913,
                  columnNumber: 25
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-white font-bold", children: layer.stage }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2914,
                  columnNumber: 25
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2912,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2903,
              columnNumber: 21
            }, this)
          ] }, layer.layerIndex, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2870,
            columnNumber: 19
          }, this);
        }) }, void 0, false, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2857,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 2838,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
      lineNumber: 2225,
      columnNumber: 9
    }, this),
    activeViewMode === "MONOLITH_SURFACE" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-5", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "text-lg font-black text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Monitor, { className: "w-5 h-5 text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2932,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Monolityczna Powierzchnia Systemu z Węzłami Wejścia i Wyjścia (I/O)" }, void 0, false, {
              fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
              lineNumber: 2933,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2931,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-0.5", children: "Pulpit nawigacyjny monitora stanowi centralny punkt wyjściowy interakcji człowieka z maszyną. Zabezpieczono wszystkie magistrale i porty przed penetracją Gnid." }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 2935,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2930,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-xs font-mono", children: /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-1 rounded bg-emerald-950 text-emerald-300 border border-emerald-800", children: "9 Zmapowanych Węzłów I/O" }, void 0, false, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2941,
          columnNumber: 17
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 2940,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 2929,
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
                lineNumber: 2966,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between gap-2", children: /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-1.5", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono font-bold px-1.5 py-0.2 bg-slate-900 rounded border border-slate-700 text-slate-300", children: node.code }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2974,
                    columnNumber: 27
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-1.5 py-0.2 rounded bg-purple-950 text-purple-300", children: node.type }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2977,
                    columnNumber: 27
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2973,
                  columnNumber: 25
                }, this),
                /* @__PURE__ */ jsxDEV("h4", { className: "text-sm font-bold text-white mt-1", children: node.name }, void 0, false, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2981,
                  columnNumber: 25
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2972,
                columnNumber: 23
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2971,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 leading-relaxed", children: node.description }, void 0, false, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2987,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-slate-800/80 space-y-1 text-xs font-mono", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[11px]", children: "Przepustowość:" }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2993,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-300", children: node.trafficBandwidth }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2994,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2992,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[11px]", children: "Stan Ochrony:" }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2997,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: isCompromised ? "text-red-400 font-bold" : "text-emerald-400", children: node.status }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 2998,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 2996,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[11px]", children: "Bariera:" }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 3003,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-purple-300 truncate max-w-[160px]", title: node.protectingBarrier, children: node.protectingBarrier }, void 0, false, {
                    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                    lineNumber: 3004,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 3002,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                lineNumber: 2991,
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
                      lineNumber: 3020,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Rekonstruuj Węzeł Jednym Kliknięciem" }, void 0, false, {
                      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                      lineNumber: 3021,
                      columnNumber: 25
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
                  lineNumber: 3012,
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
            lineNumber: 2961,
            columnNumber: 19
          },
          this
        );
      }) }, void 0, false, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 2948,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
      lineNumber: 2928,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
      lineNumber: 2927,
      columnNumber: 9
    }, this),
    activeViewMode === "COMBAT_LOGS" && /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-3 border-b border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-white font-bold text-sm", children: [
          /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 3037,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Dziennik Bojowy & Telemetria Likwidacji Gnid" }, void 0, false, {
            fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
            lineNumber: 3038,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
          lineNumber: 3036,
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
            lineNumber: 3040,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 3035,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-black font-mono text-xs text-emerald-300 space-y-1.5 max-h-96 overflow-y-auto border border-emerald-950", children: combatLogs.map((log, idx) => /* @__PURE__ */ jsxDEV("div", { className: log.includes("[ALARM") || log.includes("[OSTRZAŁ") ? "text-red-400" : log.includes("[EKSTERMINACJA") || log.includes("[SEKTOR") ? "text-yellow-300 font-bold" : "text-slate-300", children: log }, idx, false, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 3050,
        columnNumber: 15
      }, this)) }, void 0, false, {
        fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
        lineNumber: 3048,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
      lineNumber: 3034,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/MilitaryRadarScanner.tsx",
    lineNumber: 1811,
    columnNumber: 5
  }, this);
};

