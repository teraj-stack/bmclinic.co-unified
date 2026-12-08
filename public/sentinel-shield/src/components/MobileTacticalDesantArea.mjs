import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  Smartphone,
  ShieldCheck,
  Zap,
  Crosshair,
  CheckCircle2,
  Flame,
  RefreshCw,
  Download,
  Code,
  Play,
  Radio,
  Lock,
  Cpu,
  Terminal,
  Globe,
  MessageSquare,
  CreditCard,
  Image,
  ShoppingBag,
  Settings,
  Folder,
  Camera,
  Key,
  Gamepad2,
  Share2,
  PlaySquare,
  Cloud,
  MapPin,
  Coins,
  Sliders,
  Fingerprint,
  LayoutGrid,
  Sparkles,
  Move,
  Target,
  X,
  Volume2,
  VolumeX,
  Sun,
  AlertOctagon
} from "/sentinel-shield/vendor/lucide-react.js";
import { combatAudio } from "/sentinel-shield/src/utils/combatAudioEngine.mjs";
import {
  mobileAreaConquestEngine
} from "/sentinel-shield/src/utils/mobileAreaConquestEngine.mjs";
import { PhoneRearScreenShield } from "/sentinel-shield/src/components/PhoneRearScreenShield.mjs";
import { CpuThermalGovernorPanel } from "/sentinel-shield/src/components/CpuThermalGovernorPanel.mjs";
const playKillGnidaLaserAudio = (pitch = 880, type = "sawtooth") => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(pitch, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.35, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(1e-3, ctx.currentTime + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.22);
  } catch {
  }
};
export const MobileTacticalDesantArea = ({
  onNotify,
  isCompact = false
}) => {
  const [state, setState] = useState(() => mobileAreaConquestEngine.getState());
  const [connectors, setConnectors] = useState(() => mobileAreaConquestEngine.getConnectors());
  const [apps, setApps] = useState(() => mobileAreaConquestEngine.getApps());
  const [activeTab, setActiveTab] = useState("screen_matrix");
  const [copied, setCopied] = useState(false);
  const [activeDronesAnim, setActiveDronesAnim] = useState([]);
  const [fullSalvoActive, setFullSalvoActive] = useState(false);
  const [inspectingAppId, setInspectingAppId] = useState(null);
  const [armedUnitType, setArmedUnitType] = useState(null);
  const [isGromDesantActive, setIsGromDesantActive] = useState(false);
  const [gromTimeRemaining, setGromTimeRemaining] = useState(20);
  const [isGromVictoriousSerene, setIsGromVictoriousSerene] = useState(false);
  const [isCombatAudioMuted, setIsCombatAudioMuted] = useState(false);
  useEffect(() => {
    const unsub = mobileAreaConquestEngine.subscribe((newState, newConnectors, newApps) => {
      setState(newState);
      setConnectors(newConnectors);
      setApps(newApps);
    });
    return () => unsub();
  }, []);
  const triggerKittenBreachAnimation = (targetAppId, unitType, appName, clientX, clientY) => {
    const animId = `drone-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    const newDrone = {
      id: animId,
      targetAppId,
      unitType,
      startX: clientX || window.innerWidth / 2,
      startY: clientY || 200,
      targetAppName: appName
    };
    setActiveDronesAnim((prev) => [...prev, newDrone]);
    playKillGnidaLaserAudio(unitType === "KITTEN_DRONE_GARRISON" ? 1200 : 950);
    setTimeout(() => {
      setActiveDronesAnim((prev) => prev.filter((d) => d.id !== animId));
    }, 1100);
  };
  const inspectingApp = apps.find((a) => a.id === inspectingAppId) || null;
  const handleKillGnidaInstantSalvo = () => {
    setFullSalvoActive(true);
    playKillGnidaLaserAudio(1400, "square");
    mobileAreaConquestEngine.executeStage1HostBase();
    mobileAreaConquestEngine.executeStage2CleanseConnectors();
    mobileAreaConquestEngine.executeStage3Screen1Desant();
    mobileAreaConquestEngine.executeStage4MultiScreenDesant();
    if (onNotify) {
      onNotify("⚡🗡️ SALWA ZABIJ GNIDĘ: Drony-kotki i wieża laserowa spopieliły wszystkie gnidy w systemie (0 ms)!");
    }
    setTimeout(() => {
      setFullSalvoActive(false);
    }, 1800);
  };
  const handleStartAutoConquest = () => {
    playKillGnidaLaserAudio(800);
    mobileAreaConquestEngine.startAutomatedConquest();
    if (onNotify) {
      onNotify("🚀 ROZPOCZĘTO AUTOMATYCZNE ZAJMOWANIE OBSZARU: Etap 1 -> 2 -> 3 -> 4 w toku!");
    }
  };
  const handleAdvanceStep = () => {
    playKillGnidaLaserAudio(900);
    mobileAreaConquestEngine.advanceNextStep();
    if (onNotify) {
      onNotify("➡️ Wykonano kolejny etap taktycznego desantu!");
    }
  };
  const handleStartGrom20sDesant = () => {
    setIsGromVictoriousSerene(false);
    setIsGromDesantActive(true);
    setGromTimeRemaining(20);
    combatAudio.startCombatAudio();
    if (onNotify) {
      onNotify("🚨 [G.R.O.M.] ROZPOCZĘTO 20-SEKUNDOWY DESANT BOJOWY! CZERWONY ALARM PULSUJE, DŹWIĘKI WALKI W TOKU!");
    }
    const startTime = Date.now();
    const duration = 2e4;
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, (duration - elapsed) / 1e3);
      setGromTimeRemaining(Number(remaining.toFixed(1)));
      if (elapsed >= 5e3 && elapsed < 6e3) {
        mobileAreaConquestEngine.executeStage1HostBase();
      } else if (elapsed >= 1e4 && elapsed < 11e3) {
        mobileAreaConquestEngine.executeStage2CleanseConnectors();
      } else if (elapsed >= 15e3 && elapsed < 16e3) {
        mobileAreaConquestEngine.executeStage3Screen1Desant();
      }
      if (elapsed >= duration) {
        clearInterval(timer);
        setIsGromDesantActive(false);
        setGromTimeRemaining(0);
        mobileAreaConquestEngine.executeStage4MultiScreenDesant();
        setIsGromVictoriousSerene(true);
        combatAudio.playVictorySunbeamChime();
        if (onNotify) {
          onNotify("☀️ [G.R.O.M. SUKCES] DESANT 20 SEKUND UKOŃCZONY! EKRAN ROZJAŚNIONY, POGODNE NIEBO, OBSZAR W 100% BEZPIECZNY!");
        }
      }
    }, 100);
  };
  const handleToggleCombatAudio = () => {
    const nextMuted = !isCombatAudioMuted;
    setIsCombatAudioMuted(nextMuted);
    combatAudio.setMuted(nextMuted);
  };
  const handleInstantFullConquest = () => {
    handleKillGnidaInstantSalvo();
  };
  const handleReset = () => {
    mobileAreaConquestEngine.resetToInitialState();
    if (onNotify) {
      onNotify("🔄 Zresetowano poligon desantu smartfona do stanu wyjściowego.");
    }
  };
  const handleCleanseConnector = (id) => {
    playKillGnidaLaserAudio(1100);
    mobileAreaConquestEngine.cleanseSpecificConnector(id);
    if (onNotify) {
      onNotify("🗡️ Zneutralizowano gnidy na wybranym złączu komunikacyjnym!");
    }
  };
  const handleCopyScript = () => {
    const script = mobileAreaConquestEngine.generateMobileConquestScript();
    navigator.clipboard.writeText(script);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
    if (onNotify) {
      onNotify("📋 Skopiowano skrypt automatycznego desantu (Android/Python) do schowka!");
    }
  };
  const handleDownloadScript = () => {
    const script = mobileAreaConquestEngine.generateMobileConquestScript();
    const blob = new Blob([script], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sentinel_mobile_area_conquest.py";
    a.click();
    URL.revokeObjectURL(url);
    if (onNotify) {
      onNotify("💾 Pobrano plik sentinel_mobile_area_conquest.py!");
    }
  };
  const handleDragStartUnit = (unitType, e) => {
    e.dataTransfer.setData("text/plain", unitType);
    mobileAreaConquestEngine.setDraggedUnitType(unitType);
  };
  const handleDragOverApp = (e) => {
    e.preventDefault();
  };
  const handleDropOnApp = (appId, e) => {
    e.preventDefault();
    const unitType = e.dataTransfer.getData("text/plain") || state.draggedUnitType || "LASER_TOWER_BEAM";
    const targetApp = apps.find((a) => a.id === appId);
    triggerKittenBreachAnimation(appId, unitType, targetApp?.appName || "Aplikacja", e.clientX, e.clientY);
    mobileAreaConquestEngine.deployDesantVectorToApp(appId, unitType);
    mobileAreaConquestEngine.setDraggedUnitType(null);
    if (onNotify) {
      onNotify(`🛩️ Przeprowadzono desant jednostką ${unitType} na aplikację! Przeniknięto barierę!`);
    }
  };
  const handleAppCardClick = (app, e) => {
    if (armedUnitType) {
      triggerKittenBreachAnimation(app.id, armedUnitType, app.appName, e?.clientX, e?.clientY);
      mobileAreaConquestEngine.deployDesantVectorToApp(app.id, armedUnitType);
      if (onNotify) {
        onNotify(`🎯 Desant taktyczny uderzył w ${app.appName}! Dron-kotek spopielił gnidy!`);
      }
      setArmedUnitType(null);
    } else {
      setInspectingAppId(app.id);
    }
  };
  const handleCleanseSubConnection = (connId) => {
    if (!inspectingAppId) return;
    mobileAreaConquestEngine.cleanseSubConnection(inspectingAppId, connId);
    if (onNotify) {
      onNotify(`⚡ Zdezynfekowano wybrane pod-złącze aplikacji!`);
    }
  };
  const renderAppIcon = (iconName, isBase) => {
    const props = { className: `w-5 h-5 ${isBase ? "text-emerald-300 animate-pulse" : "text-cyan-300"}` };
    switch (iconName) {
      case "ShieldCheck":
        return /* @__PURE__ */ jsxDEV(ShieldCheck, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 310,
          columnNumber: 34
        }, this);
      case "Globe":
        return /* @__PURE__ */ jsxDEV(Globe, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 311,
          columnNumber: 28
        }, this);
      case "MessageSquare":
        return /* @__PURE__ */ jsxDEV(MessageSquare, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 312,
          columnNumber: 36
        }, this);
      case "CreditCard":
        return /* @__PURE__ */ jsxDEV(CreditCard, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 313,
          columnNumber: 33
        }, this);
      case "Image":
        return /* @__PURE__ */ jsxDEV(Image, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 314,
          columnNumber: 28
        }, this);
      case "ShoppingBag":
        return /* @__PURE__ */ jsxDEV(ShoppingBag, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 315,
          columnNumber: 34
        }, this);
      case "Settings":
        return /* @__PURE__ */ jsxDEV(Settings, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 316,
          columnNumber: 31
        }, this);
      case "Folder":
        return /* @__PURE__ */ jsxDEV(Folder, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 317,
          columnNumber: 29
        }, this);
      case "Terminal":
        return /* @__PURE__ */ jsxDEV(Terminal, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 318,
          columnNumber: 31
        }, this);
      case "Camera":
        return /* @__PURE__ */ jsxDEV(Camera, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 319,
          columnNumber: 29
        }, this);
      case "Lock":
        return /* @__PURE__ */ jsxDEV(Lock, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 320,
          columnNumber: 27
        }, this);
      case "Key":
        return /* @__PURE__ */ jsxDEV(Key, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 321,
          columnNumber: 26
        }, this);
      case "Gamepad2":
        return /* @__PURE__ */ jsxDEV(Gamepad2, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 322,
          columnNumber: 31
        }, this);
      case "Share2":
        return /* @__PURE__ */ jsxDEV(Share2, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 323,
          columnNumber: 29
        }, this);
      case "PlaySquare":
        return /* @__PURE__ */ jsxDEV(PlaySquare, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 324,
          columnNumber: 33
        }, this);
      case "Cloud":
        return /* @__PURE__ */ jsxDEV(Cloud, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 325,
          columnNumber: 28
        }, this);
      case "MapPin":
        return /* @__PURE__ */ jsxDEV(MapPin, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 326,
          columnNumber: 29
        }, this);
      case "Coins":
        return /* @__PURE__ */ jsxDEV(Coins, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 327,
          columnNumber: 28
        }, this);
      case "Sliders":
        return /* @__PURE__ */ jsxDEV(Sliders, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 328,
          columnNumber: 30
        }, this);
      case "Fingerprint":
        return /* @__PURE__ */ jsxDEV(Fingerprint, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 329,
          columnNumber: 34
        }, this);
      case "LayoutGrid":
        return /* @__PURE__ */ jsxDEV(LayoutGrid, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 330,
          columnNumber: 33
        }, this);
      case "Cpu":
        return /* @__PURE__ */ jsxDEV(Cpu, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 331,
          columnNumber: 26
        }, this);
      default:
        return /* @__PURE__ */ jsxDEV(Smartphone, { ...props }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 332,
          columnNumber: 23
        }, this);
    }
  };
  const getAggressionColor = (score) => {
    if (score === 0) return { text: "text-emerald-400", bg: "bg-emerald-950", border: "border-emerald-500", bar: "bg-emerald-500" };
    if (score < 50) return { text: "text-yellow-400", bg: "bg-yellow-950", border: "border-yellow-500", bar: "bg-yellow-500" };
    if (score < 80) return { text: "text-orange-400", bg: "bg-orange-950", border: "border-orange-500", bar: "bg-orange-500" };
    return { text: "text-rose-500", bg: "bg-rose-950", border: "border-rose-500", bar: "bg-rose-500" };
  };
  const activeScreenApps = apps.filter((a) => a.screenIndex === state.activeScreenView);
  return /* @__PURE__ */ jsxDEV("div", { className: `w-full rounded-3xl transition-all duration-700 p-4 sm:p-6 text-white space-y-6 ${isGromDesantActive ? "bg-slate-950 ring-8 ring-red-600/80 shadow-[inset_0_0_120px_rgba(239,68,68,0.75),0_0_60px_rgba(220,38,38,0.6)] animate-pulse" : isGromVictoriousSerene ? "bg-gradient-to-b from-[#101b2b] via-[#0c1522] to-[#080d14] border-2 border-amber-300 shadow-[0_0_70px_rgba(254,240,138,0.35)] filter brightness-110" : "bg-slate-950/95 backdrop-blur-md border-2 border-emerald-500/50 shadow-2xl"}`, children: [
    isGromDesantActive && /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-gradient-to-r from-red-950 via-rose-900 to-red-950 border-2 border-red-500 shadow-[0_0_40px_rgba(239,68,68,0.85)] animate-pulse flex flex-col sm:flex-row items-center justify-between gap-3 text-white", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center animate-bounce shadow-lg shadow-black shrink-0", children: /* @__PURE__ */ jsxDEV(AlertOctagon, { className: "w-6 h-6 text-white" }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 360,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 359,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "font-mono font-black text-sm tracking-widest text-red-100 uppercase", children: "🚨 CZERWONY ALARM BOJOWY: TRWA DESANT G.R.O.M." }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 364,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-black/80 font-mono text-xs text-yellow-300 font-black border border-yellow-500/60 shadow", children: [
              "POZOSTAŁO: ",
              gromTimeRemaining.toFixed(1),
              "s"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 367,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 363,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-red-200 font-mono mt-0.5", children: "Dźwięki walki w tle aktywne • Zrzut desantowy i wypalanie gnid laserem 940.8 THz na 4 etapach" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 371,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 362,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 358,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "w-full sm:w-56 bg-black/80 rounded-full h-3.5 border border-red-400 overflow-hidden shrink-0", children: /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: "h-full bg-gradient-to-r from-amber-400 via-rose-400 to-red-500 transition-all duration-100",
          style: { width: `${(20 - gromTimeRemaining) / 20 * 100}%` }
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 378,
          columnNumber: 13
        },
        this
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 377,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
      lineNumber: 357,
      columnNumber: 9
    }, this),
    isGromVictoriousSerene && /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-gradient-to-r from-amber-500/25 via-sky-500/20 to-emerald-500/25 border-2 border-amber-300/80 shadow-[0_0_50px_rgba(254,240,138,0.5)] flex flex-col sm:flex-row items-center justify-between gap-3 text-white animate-fadeIn", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-lg shadow-amber-500/40 shrink-0", children: /* @__PURE__ */ jsxDEV(Sun, { className: "w-6 h-6 text-black animate-spin" }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 391,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 390,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "font-mono font-black text-sm tracking-widest text-amber-200 uppercase", children: "☀️ POGODNE NIEBO & CAŁKOWITY SPOKÓJ: DESANT G.R.O.M. ZAKOŃCZONY SUKCESEM" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 395,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full bg-emerald-950 font-mono text-[10px] text-emerald-300 font-bold border border-emerald-500", children: "100% BEZPIECZEŃSTWA" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 398,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 394,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-amber-100/90 font-mono mt-0.5", children: "Po 20 sekundach walki obszar smartfona został w 100% odbity. Czyste niebo, ekran rozjaśniony, brak zagrożeń w pamięci." }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 402,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 393,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 389,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setIsGromVictoriousSerene(false),
          className: "px-3 py-1 rounded-lg bg-black/60 hover:bg-black/90 text-[10px] font-mono text-slate-300 cursor-pointer shrink-0",
          children: "Zamknij powiadomienie"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 407,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
      lineNumber: 388,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-800", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3.5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-13 h-13 rounded-2xl bg-gradient-to-br from-emerald-900 via-teal-950 to-slate-950 border-2 border-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/30 shrink-0", children: /* @__PURE__ */ jsxDEV(Smartphone, { className: "w-7 h-7 text-emerald-300 animate-bounce" }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 420,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 419,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("h2", { className: "text-base sm:text-lg font-black font-mono tracking-tight text-white uppercase flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { children: "Mobilny Desant Smartfona // G.R.O.M." }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 425,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 424,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: `px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black border ${state.isCompleted ? "bg-emerald-950 border-emerald-400 text-emerald-300 shadow-[0_0_12px_#10b981]" : "bg-cyan-950 border-cyan-400 text-cyan-300 animate-pulse"}`, children: state.isCompleted ? "👑 100% SMARTFONA ZDOBYTE" : `ETAP: ${state.currentStage}` }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 427,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 423,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 font-mono mt-0.5", children: "Automatyczne zajęcie aplikacji bazy, oczyszczenie złączy IPC/Sockets z gnid, raport złączy oraz desant drag-and-drop na ekrany smartfona." }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 435,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 422,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 418,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 flex-wrap w-full lg:w-auto justify-end", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleStartGrom20sDesant,
            disabled: isGromDesantActive,
            className: `relative px-5 py-3 rounded-2xl font-mono font-black text-xs sm:text-sm flex items-center justify-center gap-2.5 shadow-2xl border-2 transition-all cursor-pointer ${isGromDesantActive ? "bg-red-700 text-white border-red-300 shadow-[0_0_30px_#ef4444] animate-pulse cursor-wait" : "titanium-steel-surface text-yellow-300 border-amber-400 hover:border-yellow-200 shadow-amber-950/80 hover:scale-103"}`,
            title: "AKRONIM: G.R.O.M. (Grupa Reagowania Operacyjno-Manewrowego). Czas trwania: dokładnie 20 sekund z dźwiękami walki w tle i pulsującym czerwonym światłem!",
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "absolute top-1 left-1 milspec-rivet" }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 455,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "absolute top-1 right-1 milspec-rivet" }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 456,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-1 left-1 milspec-rivet" }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 457,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-1 right-1 milspec-rivet" }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 458,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV(Flame, { className: `w-4 h-4 ${isGromDesantActive ? "text-white animate-spin" : "text-amber-400 fill-amber-400 animate-bounce"}` }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 460,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col text-left", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "tracking-wider text-xs sm:text-sm", children: isGromDesantActive ? `⚡ WALKA G.R.O.M. (${gromTimeRemaining.toFixed(1)}s)` : "⚡ DESANT G.R.O.M. (20 SEKUND)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 462,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[8px] font-sans text-slate-300 opacity-90", children: isGromDesantActive ? "CZERWONY ALARM • OGNIE WALKI" : "AKRONIM: GRUPA REAGOWANIA OPERACYJNO-MANEWROWEGO" }, void 0, false, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 465,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 461,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 445,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleToggleCombatAudio,
            className: `p-2.5 rounded-xl border transition-all cursor-pointer ${isCombatAudioMuted ? "bg-slate-900 border-slate-700 text-slate-500" : "bg-red-950/80 border-red-500 text-red-300 shadow-md shadow-red-950/60"}`,
            title: isCombatAudioMuted ? "Włącz dźwięki walki w tle" : "Wycisz dźwięki walki w tle",
            children: isCombatAudioMuted ? /* @__PURE__ */ jsxDEV(VolumeX, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 479,
              columnNumber: 35
            }, this) : /* @__PURE__ */ jsxDEV(Volume2, { className: "w-4 h-4 animate-pulse" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 479,
              columnNumber: 69
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 472,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleKillGnidaInstantSalvo,
            className: "px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white font-mono font-black text-xs flex items-center justify-center gap-2 shadow-2xl shadow-rose-950 border-2 border-rose-400 cursor-pointer active:scale-95 transition-all animate-pulse",
            title: "Wypal natychmiast wszystkie gnidy na wszystkich ekranach i złączach (0 ms)!",
            children: [
              /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-4 h-4 text-amber-200 animate-spin" }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 488,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "🗡️ ZABIJ GNIDĘ (0 MS)" }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 489,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 483,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleStartAutoConquest,
            disabled: state.isAutoExecuting || isGromDesantActive,
            className: `flex-1 lg:flex-none px-4 py-2.5 rounded-xl font-mono font-black text-xs flex items-center justify-center gap-2 shadow-xl border cursor-pointer active:scale-95 transition-all ${state.isAutoExecuting ? "bg-slate-800 text-slate-400 border-slate-700 cursor-not-allowed" : "bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black border-white shadow-emerald-950"}`,
            title: "Uruchom w pełni automatyczne 4-etapowe zajęcie obszaru",
            children: [
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 fill-black" }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 502,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: state.isAutoExecuting ? "DESANT W TOKU..." : "AUTOMATYCZNY DESANT" }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 503,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 492,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleAdvanceStep,
            disabled: state.isAutoExecuting || isGromDesantActive,
            className: "px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all",
            title: "Wykonaj pojedynczy krok taktyczny",
            children: [
              /* @__PURE__ */ jsxDEV(Play, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 512,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Krok Desantu" }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 513,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 506,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleReset,
            className: "p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white cursor-pointer",
            title: "Resetuj stan desantu",
            children: /* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 521,
              columnNumber: 13
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 516,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 442,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
      lineNumber: 417,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800", children: [
      /* @__PURE__ */ jsxDEV("div", { className: `p-3 rounded-xl border transition-all ${state.currentStage === "STAGE_1_HOST_APP" || state.overallProgress >= 25 ? "bg-emerald-950/80 border-emerald-400 shadow-[0_0_12px_#10b981]" : "bg-slate-950/60 border-slate-800 text-slate-500"}`, children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-xs text-white flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-5 h-5 rounded-full bg-emerald-500/30 border border-emerald-400 text-emerald-300 text-[10px] flex items-center justify-center font-black", children: "1" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 537,
              columnNumber: 15
            }, this),
            "Aplikacja Macierzysta"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 536,
            columnNumber: 13
          }, this),
          state.overallProgress >= 25 && /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 540,
            columnNumber: 45
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 535,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-300 mt-1", children: "Przejęcie procesu bazy, bufora ART i odcięcie wątków od złośliwych nakładek." }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 542,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 530,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: `p-3 rounded-xl border transition-all ${state.currentStage === "STAGE_2_CONNECTORS" || state.overallProgress >= 50 ? "bg-cyan-950/80 border-cyan-400 shadow-[0_0_12px_#06b6d4]" : "bg-slate-950/60 border-slate-800 text-slate-500"}`, children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-xs text-white flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-5 h-5 rounded-full bg-cyan-500/30 border border-cyan-400 text-cyan-300 text-[10px] flex items-center justify-center font-black", children: "2" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 555,
              columnNumber: 15
            }, this),
            "Oczyszczenie Złączy (Raport)"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 554,
            columnNumber: 13
          }, this),
          state.overallProgress >= 50 && /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 558,
            columnNumber: 45
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 553,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-300 mt-1", children: "Prześwietlenie 8 wejść/wyjść (Binder, Sockets, Ashmem) & Raport ilości gnid." }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 560,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 548,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: `p-3 rounded-xl border transition-all ${state.currentStage === "STAGE_3_SCREEN_DESANT" || state.overallProgress >= 75 ? "bg-teal-950/80 border-teal-400 shadow-[0_0_12px_#14b8a6]" : "bg-slate-950/60 border-slate-800 text-slate-500"}`, children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-xs text-white flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-5 h-5 rounded-full bg-teal-500/30 border border-teal-400 text-teal-300 text-[10px] flex items-center justify-center font-black", children: "3" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 573,
              columnNumber: 15
            }, this),
            "Desant na Ekran 1"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 572,
            columnNumber: 13
          }, this),
          state.overallProgress >= 75 && /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-4 h-4 text-teal-400" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 576,
            columnNumber: 45
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 571,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-300 mt-1", children: "Wystrzelenie promieni na sąsiednie kafelki aplikacji (Zdobycie 100% Ekranu 1)." }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 578,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 566,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: `p-3 rounded-xl border transition-all ${state.currentStage === "STAGE_4_MULTI_SCREEN" || state.isCompleted ? "bg-emerald-950/90 border-emerald-400 shadow-[0_0_14px_#10b981]" : "bg-slate-950/60 border-slate-800 text-slate-500"}`, children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-xs text-white flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-5 h-5 rounded-full bg-emerald-500/30 border border-emerald-400 text-emerald-300 text-[10px] flex items-center justify-center font-black", children: "4" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 591,
              columnNumber: 15
            }, this),
            "Desant na Kolejne Ekrany"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 590,
            columnNumber: 13
          }, this),
          state.isCompleted && /* @__PURE__ */ jsxDEV(Lock, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 594,
            columnNumber: 35
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 589,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-300 mt-1", children: "Opanowanie Ekranu Narzędzi (2), Tła (3) oraz Paska Powiadomień i SystemUI (4)." }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 596,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 584,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
      lineNumber: 527,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-2 border-cyan-500/50 shadow-xl space-y-3", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(Target, { className: "w-4 h-4 text-cyan-400 animate-spin" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 606,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono font-black text-cyan-300 uppercase tracking-wider", children: "Interaktywny Panel Kontroli Taktycznej • Wektory Ataku Gnid (Drag-and-Drop)" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 607,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 605,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-mono text-slate-400", children: [
          "🖱️ ",
          /* @__PURE__ */ jsxDEV("strong", { children: "Przeciągnij jednostkę" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 612,
            columnNumber: 17
          }, this),
          " na kafel aplikacji lub ",
          /* @__PURE__ */ jsxDEV("strong", { children: "kliknij" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 612,
            columnNumber: 79
          }, this),
          ", aby wycelować"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 611,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 604,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 pt-1 text-xs font-mono", children: [
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            draggable: true,
            onDragStart: (e) => handleDragStartUnit("LASER_TOWER_BEAM", e),
            onClick: () => setArmedUnitType(armedUnitType === "LASER_TOWER_BEAM" ? null : "LASER_TOWER_BEAM"),
            className: `p-3 rounded-xl border flex items-center gap-3 cursor-grab active:cursor-grabbing transition-all ${armedUnitType === "LASER_TOWER_BEAM" ? "bg-cyan-950 border-cyan-400 ring-2 ring-cyan-400 shadow-[0_0_15px_#06b6d4]" : "bg-slate-900/90 hover:bg-slate-850 border-cyan-500/40 text-slate-200"}`,
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-400 flex items-center justify-center text-cyan-300 shrink-0", children: /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 fill-cyan-300" }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 631,
                columnNumber: 15
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 630,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "font-black text-cyan-300 text-[11px] flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "Promień Wieży Laserowej" }, void 0, false, {
                    fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                    lineNumber: 635,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV(Move, { className: "w-3 h-3 text-slate-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                    lineNumber: 636,
                    columnNumber: 17
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 634,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-slate-400", children: "Wypala gnidy w RAM (0 ms)" }, void 0, false, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 638,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 633,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 620,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            draggable: true,
            onDragStart: (e) => handleDragStartUnit("KITTEN_DRONE_GARRISON", e),
            onClick: () => setArmedUnitType(armedUnitType === "KITTEN_DRONE_GARRISON" ? null : "KITTEN_DRONE_GARRISON"),
            className: `p-3 rounded-xl border flex items-center gap-3 cursor-grab active:cursor-grabbing transition-all ${armedUnitType === "KITTEN_DRONE_GARRISON" ? "bg-amber-950 border-amber-400 ring-2 ring-amber-400 shadow-[0_0_15px_#f59e0b]" : "bg-slate-900/90 hover:bg-slate-850 border-amber-500/40 text-slate-200"}`,
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "w-8 h-8 rounded-lg bg-amber-950 border border-amber-400 flex items-center justify-center text-amber-300 shrink-0 text-sm", children: "🐱" }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 653,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "font-black text-amber-300 text-[11px] flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "Dron Bojowy Kociak" }, void 0, false, {
                    fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                    lineNumber: 658,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV(Move, { className: "w-3 h-3 text-slate-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                    lineNumber: 659,
                    columnNumber: 17
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 657,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-slate-400", children: "Garnizon obronny kafelka" }, void 0, false, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 661,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 656,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 643,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            draggable: true,
            onDragStart: (e) => handleDragStartUnit("EMP_RESONATOR", e),
            onClick: () => setArmedUnitType(armedUnitType === "EMP_RESONATOR" ? null : "EMP_RESONATOR"),
            className: `p-3 rounded-xl border flex items-center gap-3 cursor-grab active:cursor-grabbing transition-all ${armedUnitType === "EMP_RESONATOR" ? "bg-rose-950 border-rose-400 ring-2 ring-rose-400 shadow-[0_0_15px_#f43f5e]" : "bg-slate-900/90 hover:bg-slate-850 border-rose-500/40 text-slate-200"}`,
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "w-8 h-8 rounded-lg bg-rose-950 border border-rose-400 flex items-center justify-center text-rose-300 shrink-0", children: /* @__PURE__ */ jsxDEV(Flame, { className: "w-4 h-4 fill-rose-300" }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 677,
                columnNumber: 15
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 676,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "font-black text-rose-300 text-[11px] flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "Rezonator Impulsów EMP" }, void 0, false, {
                    fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                    lineNumber: 681,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV(Move, { className: "w-3 h-3 text-slate-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                    lineNumber: 682,
                    columnNumber: 17
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 680,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-slate-400", children: "Smaży gniazda C2 & Adware" }, void 0, false, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 684,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 679,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 666,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            draggable: true,
            onDragStart: (e) => handleDragStartUnit("BASE_COMMAND_CORE", e),
            onClick: () => setArmedUnitType(armedUnitType === "BASE_COMMAND_CORE" ? null : "BASE_COMMAND_CORE"),
            className: `p-3 rounded-xl border flex items-center gap-3 cursor-grab active:cursor-grabbing transition-all ${armedUnitType === "BASE_COMMAND_CORE" ? "bg-emerald-950 border-emerald-400 ring-2 ring-emerald-400 shadow-[0_0_15px_#10b981]" : "bg-slate-900/90 hover:bg-slate-850 border-emerald-500/40 text-slate-200"}`,
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "w-8 h-8 rounded-lg bg-emerald-950 border border-emerald-400 flex items-center justify-center text-emerald-300 shrink-0", children: /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 fill-emerald-300 text-black" }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 700,
                columnNumber: 15
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 699,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "font-black text-emerald-300 text-[11px] flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "Rdzeń Bazy Dowodzenia" }, void 0, false, {
                    fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                    lineNumber: 704,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV(Move, { className: "w-3 h-3 text-slate-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                    lineNumber: 705,
                    columnNumber: 17
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 703,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-slate-400", children: "Trwała fortyfikacja obszaru" }, void 0, false, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 707,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 702,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 689,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 617,
        columnNumber: 9
      }, this),
      armedUnitType && /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-cyan-950 border border-cyan-400 text-cyan-200 text-xs font-mono flex items-center justify-between animate-pulse", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-4 h-4 text-cyan-300 animate-spin" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 715,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("strong", { children: "TRYB CELOWNIKA AKTYWNY:" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 716,
            columnNumber: 15
          }, this),
          " Kliknij dowolną aplikację poniżej, aby natychmiast zrzucić jednostkę ",
          /* @__PURE__ */ jsxDEV("em", { children: armedUnitType }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 716,
            columnNumber: 125
          }, this),
          "!"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 714,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setArmedUnitType(null),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 text-[10px]",
            children: "Anuluj celownik"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 718,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 713,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
      lineNumber: 603,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 border-b border-slate-800 pb-2 text-xs font-mono flex-wrap gap-y-2", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("screen_matrix"),
          className: `px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors cursor-pointer ${activeTab === "screen_matrix" ? "bg-emerald-600 text-white shadow-lg shadow-emerald-950" : "bg-slate-900 text-slate-400 hover:text-white"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Smartphone, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 738,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Matryca Ekranów (",
              apps.length,
              ")"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 739,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 730,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("rear_shield"),
          className: `px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-all cursor-pointer relative ${activeTab === "rear_shield" ? "bg-gradient-to-r from-cyan-600 to-rose-600 text-white shadow-lg shadow-rose-950/60" : "bg-zinc-900 text-cyan-300 hover:text-white border border-cyan-500/30"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-rose-400 animate-pulse" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 750,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Tarcza Tyłu Ekranu (0 ms Śmierć)" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 751,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.2 rounded-full bg-rose-500 text-[9px] text-white font-mono font-bold", children: "940 THz" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 752,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 742,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("cpu_thermal"),
          className: `px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-all cursor-pointer ${activeTab === "cpu_thermal" ? "bg-indigo-600 text-white shadow-lg shadow-indigo-950" : "bg-zinc-900 text-indigo-300 hover:text-white border border-indigo-500/30"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Cpu, { className: "w-4 h-4 text-indigo-400" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 765,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Kontrola Temp CPU & Kriogenika" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 766,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 757,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("connectors_report"),
          className: `px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors cursor-pointer relative ${activeTab === "connectors_report" ? "bg-emerald-600 text-white shadow-lg shadow-emerald-950" : "bg-slate-900 text-slate-400 hover:text-white"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Radio, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 777,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Raport Złączy (",
              connectors.length,
              ")"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 778,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.2 rounded-full bg-rose-500/80 text-[9px] text-white font-mono font-bold animate-pulse", children: [
              state.totalGnidasOnConnectors,
              " GNID"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 779,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 769,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("script"),
          className: `px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors cursor-pointer ${activeTab === "script" ? "bg-emerald-600 text-white shadow-lg shadow-emerald-950" : "bg-slate-900 text-slate-400 hover:text-white"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Code, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 792,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Skrypt Python/ADB" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 793,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 784,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("logs"),
          className: `px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors cursor-pointer ${activeTab === "logs" ? "bg-emerald-600 text-white shadow-lg shadow-emerald-950" : "bg-slate-900 text-slate-400 hover:text-white"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 804,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Dziennik Desantu (",
              state.lastAssaultLog.length,
              ")"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 805,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 796,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
      lineNumber: 729,
      columnNumber: 7
    }, this),
    activeTab === "rear_shield" && /* @__PURE__ */ jsxDEV(PhoneRearScreenShield, { onNotify }, void 0, false, {
      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
      lineNumber: 811,
      columnNumber: 9
    }, this),
    activeTab === "cpu_thermal" && /* @__PURE__ */ jsxDEV(CpuThermalGovernorPanel, { onNotify }, void 0, false, {
      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
      lineNumber: 816,
      columnNumber: 9
    }, this),
    activeTab === "screen_matrix" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-2", children: [
        { idx: 1, label: "Ekran 1: Główny Pulpit", subtitle: "Przeglądarka, Bank, SMS" },
        { idx: 2, label: "Ekran 2: Narzędzia & System", subtitle: "Ustawienia, Termux, VPN" },
        { idx: 3, label: "Ekran 3: Gry & Aplikacje w Tle", subtitle: "Adware, Chmura, Portfel" },
        { idx: 4, label: "Ekran 4: Pasek Powiadomień", subtitle: "SystemUI, Lockscreen, Demony" }
      ].map((sc) => {
        const scApps = apps.filter((a) => a.screenIndex === sc.idx);
        const isSecured = scApps.every((a) => a.conquestState === "CONQUERED_AND_CLEANSED");
        const activeCount = scApps.filter((a) => a.conquestState === "CONQUERED_AND_CLEANSED").length;
        return /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => mobileAreaConquestEngine.setActiveScreenView(sc.idx),
            className: `p-3 rounded-2xl border text-left transition-all cursor-pointer ${state.activeScreenView === sc.idx ? "bg-emerald-950/90 border-emerald-400 shadow-lg shadow-emerald-950" : "bg-slate-900/60 hover:bg-slate-800 border-slate-800 text-slate-400"}`,
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-xs text-white font-mono", children: sc.label }, void 0, false, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 846,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: `text-[10px] font-mono px-1.5 py-0.2 rounded ${isSecured ? "bg-emerald-900 text-emerald-200 border border-emerald-500" : "bg-slate-950 text-slate-400"}`, children: [
                  activeCount,
                  "/",
                  scApps.length
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 847,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 845,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 mt-0.5", children: sc.subtitle }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 853,
                columnNumber: 19
              }, this)
            ]
          },
          sc.idx,
          true,
          {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 836,
            columnNumber: 17
          },
          this
        );
      }) }, void 0, false, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 824,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-3xl bg-slate-950 border-2 border-slate-800 shadow-inner space-y-4 relative overflow-hidden", children: [
        fullSalvoActive && /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 z-30 bg-rose-950/40 backdrop-blur-xs flex items-center justify-center pointer-events-none animate-in fade-in duration-150", children: /* @__PURE__ */ jsxDEV("div", { className: "text-center space-y-2 p-6 rounded-3xl bg-black/90 border-2 border-rose-500 shadow-[0_0_50px_#f43f5e] animate-bounce", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-4xl", children: "🐱⚡💥🗡️" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 866,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-black font-mono text-rose-300 tracking-wider", children: "SALWA ZABIJ GNIDĘ: 8 DRONÓW-KOTKÓW W AKCJI!" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 867,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-mono text-emerald-400", children: "Spopielono 100% gnid w RAM i złączach we/wy (0 MS)!" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 870,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 865,
          columnNumber: 17
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 864,
          columnNumber: 15
        }, this),
        activeDronesAnim.map((drone) => /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: "absolute z-40 pointer-events-none flex flex-col items-center justify-center animate-in zoom-in-50 fade-in duration-300 transition-all",
            style: {
              top: "40%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              animation: "pulse 0.6s infinite alternate"
            },
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "relative", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "absolute -inset-6 rounded-full border-2 border-dashed border-amber-400/80 animate-spin" }, void 0, false, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 891,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "w-14 h-14 rounded-2xl bg-amber-950/90 border-2 border-amber-300 flex items-center justify-center shadow-[0_0_30px_#fbbf24] text-2xl", children: "🐱" }, void 0, false, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 892,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "absolute top-3 left-3 w-1 h-16 bg-rose-500 shadow-[0_0_10px_#f43f5e] -rotate-12 transform origin-top" }, void 0, false, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 896,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "absolute top-3 right-3 w-1 h-16 bg-rose-500 shadow-[0_0_10px_#f43f5e] rotate-12 transform origin-top" }, void 0, false, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 897,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 889,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "mt-2 px-2.5 py-0.5 rounded-full bg-black/90 border border-amber-400 text-amber-300 font-mono text-[10px] font-black shadow-lg", children: [
                "⚡ PRZENIKANIE BARIERY: ",
                drone.targetAppName
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 899,
                columnNumber: 17
              }, this)
            ]
          },
          drone.id,
          true,
          {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 879,
            columnNumber: 15
          },
          this
        )),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs font-mono border-b border-slate-800 pb-2", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-300 flex items-center gap-1.5 font-bold", children: [
            /* @__PURE__ */ jsxDEV(Smartphone, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 907,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Widok Ekranu ",
              state.activeScreenView,
              " Smartfona • Kafelki Aplikacji & Podgląd Połączeń na Żywo"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 908,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 906,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] text-cyan-300 font-mono", children: "Kliknij aplikację, aby otworzyć inspekcję połączeń I/O" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 910,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 905,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5", children: activeScreenApps.map((app) => {
          const isConquered = app.conquestState === "CONQUERED_AND_CLEANSED";
          const isBase = app.isBaseApp;
          const agg = getAggressionColor(app.aggressionScore || 0);
          const totalSub = app.connections?.length || 0;
          const cleansedSub = app.connections?.filter((c) => c.status === "CLEANSED").length || 0;
          return /* @__PURE__ */ jsxDEV(
            "div",
            {
              onDragOver: handleDragOverApp,
              onDrop: (e) => handleDropOnApp(app.id, e),
              onClick: (e) => handleAppCardClick(app, e),
              className: `p-3.5 rounded-2xl border-2 transition-all cursor-pointer select-none space-y-2.5 relative overflow-hidden group ${isBase ? "bg-gradient-to-br from-emerald-950/90 via-slate-900 to-slate-950 border-emerald-400 shadow-[0_0_15px_#10b981]" : isConquered ? "bg-slate-900/90 border-teal-500/70 shadow-md" : "bg-slate-950/80 hover:bg-slate-900 border-slate-800 hover:border-slate-700"}`,
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2.5", children: [
                    /* @__PURE__ */ jsxDEV("div", { className: `w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${isConquered ? "bg-emerald-950 border-emerald-400 shadow-[0_0_8px_#10b981]" : "bg-slate-900 border-slate-700"}`, children: renderAppIcon(app.iconName, isBase) }, void 0, false, {
                      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                      lineNumber: 941,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxDEV("h4", { className: "font-bold text-xs text-white font-mono truncate", children: app.appName }, void 0, false, {
                        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                        lineNumber: 947,
                        columnNumber: 27
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 font-mono block truncate", children: app.packageName }, void 0, false, {
                        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                        lineNumber: 948,
                        columnNumber: 27
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                      lineNumber: 946,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                    lineNumber: 940,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded text-[9px] font-mono font-bold border ${isConquered ? "bg-emerald-950 text-emerald-300 border-emerald-400" : "bg-rose-950 text-rose-300 border-rose-500 animate-pulse"}`, children: isConquered ? "100% ZDOBYTA" : `${app.gnidaCount} GNID` }, void 0, false, {
                    fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                    lineNumber: 952,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 939,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-950 border border-slate-800 text-[10px] font-mono space-y-1", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-slate-400", children: [
                    /* @__PURE__ */ jsxDEV("span", { children: "Złącza / Kanały:" }, void 0, false, {
                      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                      lineNumber: 964,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("strong", { className: isConquered ? "text-emerald-400" : "text-yellow-400", children: [
                      cleansedSub,
                      "/",
                      totalSub,
                      " oczyszczone"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                      lineNumber: 965,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                    lineNumber: 963,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-slate-400", children: [
                    /* @__PURE__ */ jsxDEV("span", { children: "Przepustowość:" }, void 0, false, {
                      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                      lineNumber: 971,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold truncate max-w-[130px]", children: app.liveThroughput || "32 MB/s" }, void 0, false, {
                      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                      lineNumber: 972,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                    lineNumber: 970,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "space-y-0.5 pt-0.5", children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-[9px]", children: [
                      /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Agresja Gnid:" }, void 0, false, {
                        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                        lineNumber: 978,
                        columnNumber: 27
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { className: `font-bold ${agg.text}`, children: [
                        app.aggressionScore || 0,
                        "%"
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                        lineNumber: 979,
                        columnNumber: 27
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                      lineNumber: 977,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "w-full h-1.5 rounded-full bg-slate-800 overflow-hidden", children: /* @__PURE__ */ jsxDEV("div", { className: `h-full ${agg.bar} transition-all`, style: { width: `${app.aggressionScore || 0}%` } }, void 0, false, {
                      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                      lineNumber: 982,
                      columnNumber: 27
                    }, this) }, void 0, false, {
                      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                      lineNumber: 981,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                    lineNumber: 976,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 962,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-[10px] font-mono pt-1 border-t border-slate-800/80", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Jednostka:" }, void 0, false, {
                    fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                    lineNumber: 989,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-3 h-3 text-cyan-400" }, void 0, false, {
                      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                      lineNumber: 991,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: app.desantUnitType }, void 0, false, {
                      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                      lineNumber: 992,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                    lineNumber: 990,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 988,
                  columnNumber: 21
                }, this)
              ]
            },
            app.id,
            true,
            {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 925,
              columnNumber: 19
            },
            this
          );
        }) }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 915,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 860,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
      lineNumber: 821,
      columnNumber: 9
    }, this),
    activeTab === "connectors_report" && /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-3xl bg-slate-950 border-2 border-slate-800 space-y-4 font-mono", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-800 pb-3", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Radio, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1009,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Oficjalny Raport Ilości Gnid na Złączach We/Wy Smartfona" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1010,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1008,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-0.5", children: "8 kluczowych magistral komunikacyjnych systemu Android (Binder, Content Providers, Sockets, Ashmem)." }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1012,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 1007,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-right", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-slate-400", children: "Łącznie Wykrytych Gnid:" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1017,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-base font-black text-rose-400", children: [
            state.totalGnidasOnConnectors,
            " ",
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-emerald-400 font-normal", children: [
              "(",
              state.totalGnidasPurgedOnConnectors,
              " oczyszczonych)"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1019,
              columnNumber: 49
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1018,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 1016,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 1006,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxDEV("table", { className: "w-full text-xs text-left border-collapse", children: [
        /* @__PURE__ */ jsxDEV("thead", { children: /* @__PURE__ */ jsxDEV("tr", { className: "border-b border-slate-800 text-slate-400 uppercase text-[10px]", children: [
          /* @__PURE__ */ jsxDEV("th", { className: "py-2.5 px-3", children: "Złącze / Magistrala I/O" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1028,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("th", { className: "py-2.5 px-3", children: "Typ Złącza" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1029,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("th", { className: "py-2.5 px-3", children: "Gnid Wykryto" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1030,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("th", { className: "py-2.5 px-3", children: "Przepustowość" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1031,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("th", { className: "py-2.5 px-3", children: "Stan Ochrony" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1032,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("th", { className: "py-2.5 px-3 text-right", children: "Akcja Oczyszczenia" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1033,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 1027,
          columnNumber: 17
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 1026,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("tbody", { className: "divide-y divide-slate-800/60", children: connectors.map((conn) => {
          const isClean = conn.securityStatus === "100% SECURE & PURGED";
          return /* @__PURE__ */ jsxDEV("tr", { className: "hover:bg-slate-900/50 transition-colors", children: [
            /* @__PURE__ */ jsxDEV("td", { className: "py-3 px-3", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-white", children: conn.name }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 1042,
                columnNumber: 25
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400", children: conn.threatDescription }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 1043,
                columnNumber: 25
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1041,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("td", { className: "py-3 px-3", children: /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300 text-[10px]", children: conn.connectorType }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1046,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1045,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("td", { className: "py-3 px-3 font-bold text-rose-400", children: [
              conn.gnidasDetectedCount,
              " gnid"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1050,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("td", { className: "py-3 px-3 text-slate-300", children: conn.throughputBandwidth }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1053,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("td", { className: "py-3 px-3", children: /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded text-[10px] font-bold border ${isClean ? "bg-emerald-950 text-emerald-300 border-emerald-400 shadow-[0_0_8px_#10b981]" : "bg-rose-950 text-rose-300 border-rose-500 animate-pulse"}`, children: conn.securityStatus }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1057,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1056,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("td", { className: "py-3 px-3 text-right", children: !isClean ? /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => handleCleanseConnector(conn.id),
                className: "px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-black font-bold text-[10px] cursor-pointer active:scale-95 transition-all shadow",
                children: "Oczyść Złącze (Laser)"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 1067,
                columnNumber: 27
              },
              this
            ) : /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 text-[11px] font-bold", children: "✓ 100% Oczyszczone" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1074,
              columnNumber: 27
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1065,
              columnNumber: 23
            }, this)
          ] }, conn.id, true, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1040,
            columnNumber: 21
          }, this);
        }) }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 1036,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 1025,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 1024,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
      lineNumber: 1005,
      columnNumber: 9
    }, this),
    activeTab === "script" && /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-3xl bg-slate-950 border-2 border-slate-800 space-y-3 font-mono", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-800 pb-3", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Code, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1092,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Natywny Skrypt Automatycznego Desantu Smartfona (`sentinel_mobile_area_conquest.py`)" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1093,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1091,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-0.5", children: "Gotowy do wykonania w środowisku mobilnym Android (Termux / ADB Shell / Python 3)." }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1095,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 1090,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleCopyScript,
              className: "px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1 cursor-pointer",
              children: /* @__PURE__ */ jsxDEV("span", { children: copied ? "✓ Skopiowano!" : "Kopiuj Skrypt" }, void 0, false, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 1104,
                columnNumber: 17
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1100,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleDownloadScript,
              className: "px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-black text-xs font-black flex items-center gap-1 cursor-pointer shadow",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 1110,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Pobierz .PY" }, void 0, false, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 1111,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1106,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 1099,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 1089,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-black border border-slate-800 text-xs text-emerald-300 max-h-80 overflow-y-auto font-mono leading-relaxed", children: /* @__PURE__ */ jsxDEV("pre", { children: mobileAreaConquestEngine.generateMobileConquestScript() }, void 0, false, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 1117,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 1116,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
      lineNumber: 1088,
      columnNumber: 9
    }, this),
    activeTab === "logs" && /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-3xl bg-slate-950 border-2 border-slate-800 space-y-3 font-mono", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-800 pb-3", children: [
        /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-white flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1127,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Dziennik Taktyczny Desantu Mobilnego" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1128,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 1126,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-slate-400", children: [
          state.lastAssaultLog.length,
          " wpisów"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 1130,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 1125,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-black border border-slate-800 text-xs space-y-1.5 max-h-80 overflow-y-auto", children: state.lastAssaultLog.map((log, idx) => /* @__PURE__ */ jsxDEV("div", { className: log.includes("💥") || log.includes("🏆") ? "text-emerald-300 font-bold" : log.includes("⚡") ? "text-cyan-300" : "text-slate-300", children: log }, idx, false, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 1135,
        columnNumber: 15
      }, this)) }, void 0, false, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 1133,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
      lineNumber: 1124,
      columnNumber: 9
    }, this),
    inspectingApp && /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4", children: /* @__PURE__ */ jsxDEV("div", { className: "w-full max-w-2xl rounded-3xl bg-slate-950 border-2 border-cyan-500/60 shadow-2xl p-5 space-y-4 text-white font-mono animate-in fade-in zoom-in-95 duration-200", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-800 pb-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-400 flex items-center justify-center text-cyan-300", children: renderAppIcon(inspectingApp.iconName, inspectingApp.isBaseApp) }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1151,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-black text-white", children: inspectingApp.appName }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1155,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400", children: [
              inspectingApp.packageName,
              " • Ekran ",
              inspectingApp.screenIndex
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1156,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1154,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 1150,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setInspectingAppId(null),
            className: "p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer",
            children: /* @__PURE__ */ jsxDEV(X, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1164,
              columnNumber: 17
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1160,
            columnNumber: 15
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 1149,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-3 gap-2.5 text-xs", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-slate-900 border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: "Gnid w Aplikacji:" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1171,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-base font-black text-rose-400 mt-0.5", children: inspectingApp.gnidaCount }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1172,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 1170,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-slate-900 border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: "Przepustowość Live:" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1176,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold text-cyan-300 mt-0.5", children: inspectingApp.liveThroughput }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1177,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 1175,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-slate-900 border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: "Moc Garnizonu:" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1181,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-base font-black text-emerald-400 mt-0.5", children: [
            inspectingApp.laserGarrisonPower,
            "%"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1182,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 1180,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 1169,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold text-slate-300 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "Podgląd Połączeń I/O & Magistral Aplikacji:" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1189,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: 'Kliknij "Oczyść", aby wypalić pojedyncze złącze' }, void 0, false, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1190,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 1188,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-2 max-h-60 overflow-y-auto", children: inspectingApp.connections?.map((sub) => {
          const isClean = sub.status === "CLEANSED";
          return /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-3 text-xs", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-white flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV("span", { children: sub.name }, void 0, false, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 1200,
                  columnNumber: 27
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] px-1.5 py-0.2 rounded bg-slate-950 text-cyan-300 border border-slate-700", children: sub.type }, void 0, false, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 1201,
                  columnNumber: 27
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 1199,
                columnNumber: 25
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 mt-0.5", children: [
                "Przepustowość: ",
                sub.bandwidth,
                " • Agresja: ",
                /* @__PURE__ */ jsxDEV("strong", { className: isClean ? "text-emerald-400" : "text-rose-400", children: [
                  sub.aggressionPercent,
                  "%"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                  lineNumber: 1204,
                  columnNumber: 69
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 1203,
                columnNumber: 25
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1198,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 shrink-0", children: !isClean ? /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => handleCleanseSubConnection(sub.id),
                className: "px-2.5 py-1 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-bold text-[10px] cursor-pointer shadow active:scale-95 transition-all",
                children: "Oczyść Złącze"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
                lineNumber: 1210,
                columnNumber: 27
              },
              this
            ) : /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 text-[10px] font-bold", children: "✓ 100% Czyste" }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1217,
              columnNumber: 27
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
              lineNumber: 1208,
              columnNumber: 23
            }, this)
          ] }, sub.id, true, {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1197,
            columnNumber: 21
          }, this);
        }) }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 1193,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 1187,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-slate-800 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] text-slate-400", children: "Natychmiastowe zdobycie i neutralizacja:" }, void 0, false, {
          fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
          lineNumber: 1228,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => {
              mobileAreaConquestEngine.deployDesantVectorToApp(inspectingApp.id, "LASER_TOWER_BEAM");
              setInspectingAppId(null);
              if (onNotify) onNotify(`⚡ Zneutralizowano aplikację ${inspectingApp.appName}!`);
            },
            className: "px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-black font-mono font-black text-xs cursor-pointer shadow active:scale-95 transition-all",
            children: "Wypal Wszystkie Złącza Aplikacji (0 MS)"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
            lineNumber: 1229,
            columnNumber: 15
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
        lineNumber: 1227,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
      lineNumber: 1146,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
      lineNumber: 1145,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/MobileTacticalDesantArea.tsx",
    lineNumber: 347,
    columnNumber: 5
  }, this);
};

