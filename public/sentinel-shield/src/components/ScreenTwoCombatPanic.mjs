import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import {
  Skull,
  AlertOctagon,
  Zap,
  ShieldCheck,
  Radio
} from "/sentinel-shield/vendor/lucide-react.js";
import { hexLaserBarrierSystem } from "/sentinel-shield/src/utils/hexagonalLaserBarrierSystem.mjs";
import { gnidaSensorsMatrix } from "/sentinel-shield/src/utils/gnidaSensorsMatrix.mjs";
import { adwarePopupDestroyer } from "/sentinel-shield/src/utils/adwarePopupDestroyer.mjs";
import { MobileTacticalDesantArea } from "/sentinel-shield/src/components/MobileTacticalDesantArea.mjs";
const playTactileLuxuryClick = (frequency = 1600, tone = "kill") => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const oscClick = ctx.createOscillator();
    const gainClick = ctx.createGain();
    oscClick.type = "triangle";
    oscClick.frequency.setValueAtTime(frequency, now);
    oscClick.frequency.exponentialRampToValueAtTime(180, now + 0.045);
    gainClick.gain.setValueAtTime(0.4, now);
    gainClick.gain.exponentialRampToValueAtTime(1e-3, now + 0.05);
    oscClick.connect(gainClick);
    gainClick.connect(ctx.destination);
    oscClick.start(now);
    oscClick.stop(now + 0.055);
    const oscThud = ctx.createOscillator();
    const gainThud = ctx.createGain();
    oscThud.type = "sine";
    oscThud.frequency.setValueAtTime(tone === "panic" ? 95 : 120, now);
    oscThud.frequency.exponentialRampToValueAtTime(45, now + 0.08);
    gainThud.gain.setValueAtTime(0.35, now);
    gainThud.gain.exponentialRampToValueAtTime(1e-3, now + 0.09);
    oscThud.connect(gainThud);
    gainThud.connect(ctx.destination);
    oscThud.start(now);
    oscThud.stop(now + 0.095);
  } catch {
  }
};
const Physical3DButton = ({
  title,
  subtitle,
  tag,
  icon,
  isActive = false,
  onClick,
  accentColor,
  subLinkText,
  onSubLinkClick,
  soundPitch = 1600,
  soundType = "kill"
}) => {
  const [isDepressed, setIsDepressed] = useState(false);
  const handleMouseDown = () => {
    setIsDepressed(true);
    playTactileLuxuryClick(soundPitch, soundType);
  };
  const handleMouseUp = () => setIsDepressed(false);
  const handleMouseLeave = () => setIsDepressed(false);
  const colorMap = {
    emerald: {
      activeGlow: "shadow-[0_0_35px_rgba(16,185,129,0.5)] border-emerald-400",
      activeText: "text-emerald-200",
      activeLed: "bg-emerald-400 shadow-[0_0_12px_#34d399]",
      keycapGradient: "from-zinc-900 via-slate-900 to-zinc-950",
      tagBg: "bg-emerald-950/70 border-emerald-500/40 text-emerald-300",
      haloRing: "rgba(16,185,129,0.3)"
    },
    cyan: {
      activeGlow: "shadow-[0_0_35px_rgba(6,182,212,0.5)] border-cyan-400",
      activeText: "text-cyan-200",
      activeLed: "bg-cyan-400 shadow-[0_0_12px_#22d3ee]",
      keycapGradient: "from-zinc-900 via-slate-900 to-zinc-950",
      tagBg: "bg-cyan-950/70 border-cyan-500/40 text-cyan-300",
      haloRing: "rgba(6,182,212,0.3)"
    },
    gold: {
      activeGlow: "shadow-[0_0_35px_rgba(217,119,6,0.5)] border-amber-400",
      activeText: "text-amber-200",
      activeLed: "bg-amber-400 shadow-[0_0_12px_#fbbf24]",
      keycapGradient: "from-zinc-900 via-slate-900 to-zinc-950",
      tagBg: "bg-amber-950/70 border-amber-500/40 text-amber-300",
      haloRing: "rgba(245,158,11,0.3)"
    },
    sapphire: {
      activeGlow: "shadow-[0_0_35px_rgba(99,102,241,0.5)] border-indigo-400",
      activeText: "text-indigo-200",
      activeLed: "bg-indigo-400 shadow-[0_0_12px_#818cf8]",
      keycapGradient: "from-zinc-900 via-slate-900 to-zinc-950",
      tagBg: "bg-indigo-950/70 border-indigo-500/40 text-indigo-300",
      haloRing: "rgba(99,102,241,0.3)"
    },
    garnet: {
      activeGlow: "shadow-[0_0_35px_rgba(225,29,72,0.6)] border-rose-400",
      activeText: "text-rose-200",
      activeLed: "bg-rose-500 shadow-[0_0_14px_#f43f5e]",
      keycapGradient: "from-zinc-900 via-slate-900 to-zinc-950",
      tagBg: "bg-rose-950/70 border-rose-500/40 text-rose-300",
      haloRing: "rgba(244,63,94,0.35)"
    }
  }[accentColor];
  return /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col gap-2 group", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "tactile-button-socket p-1.5 rounded-2xl relative transition-all duration-300", children: [
      /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: `absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-40"}`,
          style: {
            boxShadow: `inset 0 0 20px ${colorMap.haloRing}, 0 0 25px ${colorMap.haloRing}`
          }
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
          lineNumber: 131,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick,
          onMouseDown: handleMouseDown,
          onMouseUp: handleMouseUp,
          onMouseLeave: handleMouseLeave,
          className: `w-full py-4 px-3.5 rounded-xl tactile-keycap-3d font-mono flex flex-col items-center justify-between text-center select-none cursor-pointer border ${isDepressed ? "is-pressed" : ""} ${isActive ? `bg-gradient-to-b ${colorMap.keycapGradient} ${colorMap.activeGlow}` : `bg-gradient-to-b ${colorMap.keycapGradient} border-white/10 hover:border-white/20 text-slate-200`}`,
          style: { minHeight: "138px" },
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: "w-full flex items-center justify-between gap-1 mb-1.5", children: [
              /* @__PURE__ */ jsxDEV("span", { className: `w-2 h-2 rounded-full transition-all duration-200 ${isActive ? colorMap.activeLed : "bg-slate-700"}` }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
                lineNumber: 155,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded-full text-[9px] font-bold border transition-colors ${colorMap.tagBg}`, children: tag }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
                lineNumber: 158,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
              lineNumber: 154,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: `p-2 rounded-xl transition-all duration-300 ${isActive ? "bg-white/10 text-white scale-110" : "bg-black/30 text-slate-300 group-hover:text-white group-hover:scale-105"}`, children: icon }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
              lineNumber: 163,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "mt-2 space-y-0.5", children: [
              /* @__PURE__ */ jsxDEV("div", { className: `text-xs sm:text-sm font-black tracking-wider uppercase transition-colors ${isActive ? colorMap.activeText : "text-slate-100 group-hover:text-white"}`, children: title }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
                lineNumber: 172,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 font-sans tracking-wide", children: subtitle }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
                lineNumber: 177,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
              lineNumber: 171,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
          lineNumber: 140,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
      lineNumber: 130,
      columnNumber: 7
    }, this),
    subLinkText && onSubLinkClick && /* @__PURE__ */ jsxDEV(
      "button",
      {
        onClick: onSubLinkClick,
        className: "w-full py-1 px-2 rounded-lg bg-zinc-950/80 hover:bg-zinc-900 border border-white/5 hover:border-white/15 text-slate-400 hover:text-slate-200 font-mono text-[10px] flex items-center justify-center gap-1 transition-all cursor-pointer",
        children: /* @__PURE__ */ jsxDEV("span", { children: [
          subLinkText,
          " ↗"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
          lineNumber: 189,
          columnNumber: 11
        }, this)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
        lineNumber: 185,
        columnNumber: 9
      },
      this
    )
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
    lineNumber: 129,
    columnNumber: 5
  }, this);
};
export const ScreenTwoCombatPanic = ({ onNotify, onNavigateToTab }) => {
  const [isKillGnidaActive, setIsKillGnidaActive] = useState(false);
  const [isEmpActive, setIsEmpActive] = useState(false);
  const [isBarrierArmed, setIsBarrierArmed] = useState(true);
  const [isPulseActive, setIsPulseActive] = useState(false);
  const [isPanicFrozen, setIsPanicFrozen] = useState(false);
  const [killedCount, setKilledCount] = useState(12);
  const handleKillGnida = () => {
    setIsKillGnidaActive(true);
    setKilledCount((prev) => prev + 1);
    const { killedCount: killedAdware, purgedKeys } = adwarePopupDestroyer.killAllAdwareAndPopups();
    gnidaSensorsMatrix.triggerGnidaRecognition(
      "SENSOR_DWM_SCREEN",
      "hostile_malware_overlay_gnida.exe",
      8844,
      "Zmasowany Ostrzał Wieży Laserowej (Ubój Gnid)",
      `Trwałe uszkodzenie ${killedAdware} okien popup (HWND), zerowanie WS_EX_TOPMOST, usunięcie ${purgedKeys} kluczy autostartu i uśmiercenie procesów w RAM (0 ms)`
    );
    hexLaserBarrierSystem.triggerElectromagneticWavePenetration("Wieża Laserowa -> Bufor DWM -> Niszczenie Okien Popup & Adware");
    onNotify(`🗡️ UBÓJ GNID (KILL GNIDA): Zneutralizowano ${killedAdware} okien popup, ścięto flagi Z-Order i spopielono procesy w 0 ms!`);
    setTimeout(() => setIsKillGnidaActive(false), 1400);
  };
  const handleEmpWave = () => {
    setIsEmpActive(true);
    hexLaserBarrierSystem.triggerElectromagneticWavePenetration("Magistrala PCIe / Pamięć RAM DDR5 / Gniazda Sieciowe TCP/UDP / Bufor HWND");
    adwarePopupDestroyer.killAllAdwareAndPopups();
    onNotify("⚡ FALA EM (EMP): Rozproszono impuls elektromagnetyczny przez magistrale RAM i PCIe!");
    setTimeout(() => setIsEmpActive(false), 1500);
  };
  const handleActivateBarrier = () => {
    setIsBarrierArmed(true);
    hexLaserBarrierSystem.activateInstantly();
    onNotify("🛡️ BARIERA LASEROWA: Heksagonalna kopuła ochronna uzbrojona na 100% (10 pulsów/min)!");
  };
  const handleSignal940Thz = () => {
    setIsPulseActive(true);
    hexLaserBarrierSystem.emitNetworkPulseSignal(
      "SYGNAŁ NOŚNY 940.8 THz",
      "Wstrzyknięto częstotliwość rezonansową 940.8 THz przez iglicę wieży laserowej, bufor ekranu i kolejkę komunikatów Win32."
    );
    onNotify("📡 SYGNAŁ 940,8 THz: Wyemitowano rezonans kwantowy 940.8 THz przez całą strukturę monolitu!");
    setTimeout(() => setIsPulseActive(false), 1200);
  };
  const handlePanicFreeze = () => {
    setIsPanicFrozen(true);
    adwarePopupDestroyer.killAllAdwareAndPopups();
    onNotify("🚨 PANIC FREEZE: Błyskawicznie zamrożono wątki agresora w RAM (NtSuspendProcess / SIGSTOP 19)!");
    gnidaSensorsMatrix.triggerGnidaRecognition(
      "SENSOR_DWM_SCREEN",
      "aggressive_trojan_malware.exe",
      9120,
      "Wymuszenie Panic Button na Ekranie Głównym",
      "Błyskawiczne zawieszenie wątków w pamięci RAM (0 ms) + zdjęcie TopMost"
    );
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6 animate-in fade-in duration-300", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-3xl bg-zinc-950/90 border border-white/10 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3.5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-zinc-900 border border-rose-500/30 rounded-2xl text-rose-400 shadow-md", children: /* @__PURE__ */ jsxDEV(Skull, { className: "w-6 h-6" }, void 0, false, {
          fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
          lineNumber: 275,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
          lineNumber: 274,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("h2", { className: "text-lg font-bold font-mono text-white uppercase tracking-wider", children: "EKRAN 2: CENTRUM BOJOWE • PRZYCISK PANIKI & UBÓJ GNID" }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
              lineNumber: 279,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full bg-zinc-900 border border-rose-500/40 text-rose-300 text-[10px] font-mono font-medium", children: "NATYCHMIASTOWA INAKTYWACJA (0 MS)" }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
              lineNumber: 282,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
            lineNumber: 278,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 font-sans mt-0.5", children: "Główne 3D przyciski haptyczne z dźwiękiem kliknięcia: natychmiastowy ubój gnid laserem, zamrożenie RAM w 0 ms, fala EMP i mobilny desant." }, void 0, false, {
            fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
            lineNumber: 286,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
          lineNumber: 277,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
        lineNumber: 273,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 font-mono text-xs", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] block", children: "UBITE GNIDY" }, void 0, false, {
            fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
            lineNumber: 294,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-rose-400 font-black", children: killedCount }, void 0, false, {
            fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
            lineNumber: 295,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
          lineNumber: 293,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] block", children: "STAN DYSZY" }, void 0, false, {
            fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
            lineNumber: 298,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-black", children: "GOTOWA (0 ms)" }, void 0, false, {
            fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
            lineNumber: 299,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
          lineNumber: 297,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
        lineNumber: 292,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
      lineNumber: 272,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5", children: [
      /* @__PURE__ */ jsxDEV(
        Physical3DButton,
        {
          title: "UBÓJ GNID",
          subtitle: "Spopielenie Wiązką 0 ms",
          tag: "KILL GNIDA",
          icon: /* @__PURE__ */ jsxDEV(Skull, { className: "w-6 h-6" }, void 0, false, {
            fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
            lineNumber: 311,
            columnNumber: 17
          }, this),
          isActive: isKillGnidaActive,
          onClick: handleKillGnida,
          accentColor: "emerald",
          soundPitch: 1750,
          soundType: "kill",
          subLinkText: "Kartoteka Gnid",
          onSubLinkClick: () => onNavigateToTab("threats")
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
          lineNumber: 307,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        Physical3DButton,
        {
          title: "PRZYCISK PANIKI",
          subtitle: "Zamrożenie RAM w 0 ms",
          tag: "PANIC FREEZE",
          icon: /* @__PURE__ */ jsxDEV(AlertOctagon, { className: "w-6 h-6" }, void 0, false, {
            fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
            lineNumber: 326,
            columnNumber: 17
          }, this),
          isActive: isPanicFrozen,
          onClick: handlePanicFreeze,
          accentColor: "garnet",
          soundPitch: 1300,
          soundType: "panic",
          subLinkText: "Podstrona Panic",
          onSubLinkClick: () => onNavigateToTab("panic")
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
          lineNumber: 322,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        Physical3DButton,
        {
          title: "FALA EM (EMP)",
          subtitle: "Penetracja PCIe & RAM",
          tag: "IMPULS EMP",
          icon: /* @__PURE__ */ jsxDEV(Zap, { className: "w-6 h-6" }, void 0, false, {
            fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
            lineNumber: 341,
            columnNumber: 17
          }, this),
          isActive: isEmpActive,
          onClick: handleEmpWave,
          accentColor: "cyan",
          soundPitch: 1500,
          soundType: "emp",
          subLinkText: "Radar Monolitu",
          onSubLinkClick: () => onNavigateToTab("radar")
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
          lineNumber: 337,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        Physical3DButton,
        {
          title: "AKTYWUJ BARIERĘ",
          subtitle: "Heksagonalna Kopuła",
          tag: "10 PULSÓW / MIN",
          icon: /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-6 h-6" }, void 0, false, {
            fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
            lineNumber: 356,
            columnNumber: 17
          }, this),
          isActive: isBarrierArmed,
          onClick: handleActivateBarrier,
          accentColor: "gold",
          soundPitch: 1650,
          soundType: "barrier",
          subLinkText: "Macierz Bariery",
          onSubLinkClick: () => onNavigateToTab("barrier")
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
          lineNumber: 352,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        Physical3DButton,
        {
          title: "SYGNAŁ 940.8 THz",
          subtitle: "Rezonans Kwantowy",
          tag: "NOŚNA KWANTOWA",
          icon: /* @__PURE__ */ jsxDEV(Radio, { className: "w-6 h-6" }, void 0, false, {
            fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
            lineNumber: 371,
            columnNumber: 17
          }, this),
          isActive: isPulseActive,
          onClick: handleSignal940Thz,
          accentColor: "sapphire",
          soundPitch: 1900,
          soundType: "quantum",
          subLinkText: "Autonaprawa",
          onSubLinkClick: () => onNavigateToTab("healing")
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
          lineNumber: 367,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
      lineNumber: 305,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "pt-2", children: /* @__PURE__ */ jsxDEV(MobileTacticalDesantArea, { onNotify }, void 0, false, {
      fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
      lineNumber: 384,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
      lineNumber: 383,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ScreenTwoCombatPanic.tsx",
    lineNumber: 269,
    columnNumber: 5
  }, this);
};

