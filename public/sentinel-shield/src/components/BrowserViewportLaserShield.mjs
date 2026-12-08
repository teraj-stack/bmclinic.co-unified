import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  Zap,
  Sparkles,
  Flame,
  Volume2,
  VolumeX,
  ShieldCheck,
  Skull,
  FileText,
  Scissors,
  Network
} from "/sentinel-shield/vendor/lucide-react.js";
import { hexLaserBarrierSystem } from "/sentinel-shield/src/utils/hexagonalLaserBarrierSystem.mjs";
import { browserMalwareAutoScanner } from "/sentinel-shield/src/utils/browserMalwareAutoScanner.mjs";
import { PostEmpReportModal } from "/sentinel-shield/src/components/PostEmpReportModal.mjs";
import { DecapitationReportModal } from "/sentinel-shield/src/components/DecapitationReportModal.mjs";
import { UbojGnidNetworkPropagationModal } from "/sentinel-shield/src/components/UbojGnidNetworkPropagationModal.mjs";
import { Retro100CopiesPurgeModal } from "/sentinel-shield/src/components/Retro100CopiesPurgeModal.mjs";
export const BrowserViewportLaserShield = ({
  isMinimalLoadingMode = false,
  onNavigateToTab
}) => {
  const [state, setState] = useState(() => hexLaserBarrierSystem.getState());
  const [scannerState, setScannerState] = useState(() => browserMalwareAutoScanner.getState());
  const [recentNotification, setRecentNotification] = useState(null);
  const [meshIntensity, setMeshIntensity] = useState("medium");
  const [isHudCollapsed, setIsHudCollapsed] = useState(false);
  const [activeLaserBurst, setActiveLaserBurst] = useState(false);
  const [empBlastActive, setEmpBlastActive] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isDecapModalOpen, setIsDecapModalOpen] = useState(false);
  const [isNetworkModalOpen, setIsNetworkModalOpen] = useState(false);
  const [isRetro100ModalOpen, setIsRetro100ModalOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const unsub = hexLaserBarrierSystem.subscribe((s) => {
      setState(s);
      if (s.paralyzedGnidasList.length > 0) {
        const latest = s.paralyzedGnidasList[0];
        setRecentNotification(`[🔥 UBUJ GNID - LET’S BURN] Trwała likwidacja i spopielenie: ${latest.name} (${latest.deviceLocation})`);
      }
    });
    const unsubScanner = browserMalwareAutoScanner.subscribe((s) => {
      setScannerState(s);
    });
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    const handleEmpBlastEvent = (e) => {
      setEmpBlastActive(true);
      setTimeout(() => setEmpBlastActive(false), 1400);
    };
    const handleDecapitatedEvent = (e) => {
      const th = e.detail?.threat;
      if (th) {
        setRecentNotification(`[⚔️ ROZKAZ: UBÓJ GNID] Trwałe unieszkodliwienie & rozfragmentowanie: ${th.name} (${th.vectorLocation}) • Wyzerowano ${th.shreddedBytesKb} KB`);
        setActiveLaserBurst(true);
        setTimeout(() => setActiveLaserBurst(false), 600);
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("sentinel:emp-wave-blast", handleEmpBlastEvent);
    window.addEventListener("sentinel:browser-malware-decapitated", handleDecapitatedEvent);
    return () => {
      unsub();
      unsubScanner();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("sentinel:emp-wave-blast", handleEmpBlastEvent);
      window.removeEventListener("sentinel:browser-malware-decapitated", handleDecapitatedEvent);
    };
  }, []);
  if (!state.isActive) {
    return null;
  }
  const handlePulse = () => {
    setActiveLaserBurst(true);
    hexLaserBarrierSystem.emitNetworkPulseSignal(
      "IMPULS BARIERY HEKSAGONALNEJ PRZEGLĄDARKI",
      "Sygnał nośny 940.8 THz przeszedł przez okno przeglądarki, bufor DWM i szynę PCIe."
    );
    setTimeout(() => setActiveLaserBurst(false), 900);
  };
  const handleEmpWaveLaunch = () => {
    setEmpBlastActive(true);
    hexLaserBarrierSystem.triggerElectromagneticWavePenetration("Cała Sieć LAN / Sockets TCP-UDP / Magistrala PCIe i RAM");
    setTimeout(() => setEmpBlastActive(false), 1400);
  };
  const handleFireMissile = () => {
    hexLaserBarrierSystem.launchMissileDefenseSalvo();
  };
  const handleManualScanAndDecapitate = () => {
    setActiveLaserBurst(true);
    const result = browserMalwareAutoScanner.performScanCycle(true);
    if (result.threatsFound > 0) {
      const first = result.decapitatedThreats[0];
      setRecentNotification(`[⚔️ ROZKAZ: UBÓJ GNID 0 MS] Trwałe unieszkodliwienie & rozfragmentowanie: ${first.name} (Ścięto nagłówek PE, wyzerowano ${first.shreddedBytesKb} KB)`);
    } else {
      setRecentNotification(`[🛡️ SKAN BROWSERA CZYSTY] DOM, VRAM, DWM i WebSockets wolne od gnid`);
    }
    setTimeout(() => setActiveLaserBurst(false), 800);
  };
  const toggleSound = () => {
    hexLaserBarrierSystem.toggleAudioFeedback();
    browserMalwareAutoScanner.toggleSound();
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 pointer-events-none z-40 overflow-hidden select-none", children: [
    /* @__PURE__ */ jsxDEV(
      "svg",
      {
        className: `absolute inset-0 w-full h-full transition-opacity duration-500 animate-laser-pulse-10ppm ${meshIntensity === "high" ? "opacity-40" : meshIntensity === "medium" ? "opacity-25" : "opacity-10"}`,
        xmlns: "http://www.w3.org/2000/svg",
        children: [
          /* @__PURE__ */ jsxDEV("defs", { children: [
            /* @__PURE__ */ jsxDEV(
              "pattern",
              {
                id: "hex-laser-grid",
                width: "60",
                height: "103.92",
                patternUnits: "userSpaceOnUse",
                patternTransform: "rotate(0)",
                children: [
                  /* @__PURE__ */ jsxDEV(
                    "path",
                    {
                      d: "M 30,0 L 60,17.32 L 60,51.96 L 30,69.28 L 0,51.96 L 0,17.32 Z M 30,103.92 L 60,86.6 L 60,51.96 L 30,69.28 L 0,51.96 L 0,86.6 Z",
                      fill: "none",
                      stroke: "#00ffaa",
                      strokeWidth: "1.2",
                      strokeDasharray: activeLaserBurst ? "none" : "3, 2",
                      className: activeLaserBurst ? "animate-pulse" : ""
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
                      lineNumber: 147,
                      columnNumber: 13
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV("circle", { cx: "30", cy: "0", r: "1.6", fill: "#00f0ff" }, void 0, false, {
                    fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
                    lineNumber: 156,
                    columnNumber: 13
                  }, this),
                  /* @__PURE__ */ jsxDEV("circle", { cx: "60", cy: "51.96", r: "1.6", fill: "#00ffaa" }, void 0, false, {
                    fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
                    lineNumber: 157,
                    columnNumber: 13
                  }, this),
                  /* @__PURE__ */ jsxDEV("circle", { cx: "0", cy: "51.96", r: "1.6", fill: "#00ffaa" }, void 0, false, {
                    fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
                    lineNumber: 158,
                    columnNumber: 13
                  }, this),
                  /* @__PURE__ */ jsxDEV("circle", { cx: "30", cy: "103.92", r: "1.6", fill: "#00f0ff" }, void 0, false, {
                    fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
                    lineNumber: 159,
                    columnNumber: 13
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
                lineNumber: 139,
                columnNumber: 11
              },
              this
            ),
            /* @__PURE__ */ jsxDEV("radialGradient", { id: "hex-glow", cx: "50%", cy: "50%", r: "50%", children: [
              /* @__PURE__ */ jsxDEV("stop", { offset: "0%", stopColor: "#00f0ff", stopOpacity: activeLaserBurst ? "0.35" : "0.12" }, void 0, false, {
                fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
                lineNumber: 164,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("stop", { offset: "50%", stopColor: "#00ffaa", stopOpacity: "0.06" }, void 0, false, {
                fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
                lineNumber: 165,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("stop", { offset: "100%", stopColor: "#000000", stopOpacity: "0.8" }, void 0, false, {
                fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
                lineNumber: 166,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 163,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
            lineNumber: 138,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("rect", { width: "100%", height: "100%", fill: "url(#hex-laser-grid)" }, void 0, false, {
            fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
            lineNumber: 171,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("rect", { width: "100%", height: "100%", fill: "url(#hex-glow)" }, void 0, false, {
            fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
            lineNumber: 172,
            columnNumber: 9
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 128,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("div", { className: `absolute inset-0 border-2 transition-all duration-300 ${activeLaserBurst ? "border-emerald-300 shadow-[inset_0_0_80px_rgba(0,255,170,0.6)]" : "border-cyan-500/50 shadow-[inset_0_0_35px_rgba(0,240,255,0.18)]"}`, children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-300 to-transparent animate-pulse" }, void 0, false, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 184,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-300 to-transparent animate-pulse" }, void 0, false, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 186,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "absolute top-0 bottom-0 left-0 w-[2px] bg-gradient-to-b from-transparent via-emerald-300 to-transparent" }, void 0, false, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 188,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "absolute top-0 bottom-0 right-0 w-[2px] bg-gradient-to-b from-transparent via-cyan-300 to-transparent" }, void 0, false, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 190,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
      lineNumber: 178,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-emerald-400 flex items-center justify-center pointer-events-none", children: [
      /* @__PURE__ */ jsxDEV("div", { className: `w-2.5 h-2.5 rounded-full bg-emerald-400 ${activeLaserBurst ? "scale-150 shadow-[0_0_15px_#00ffaa]" : "animate-ping"}` }, void 0, false, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 198,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "absolute -bottom-4 left-0 text-[8px] font-mono text-emerald-400 font-bold", children: "NODE_01" }, void 0, false, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 199,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
      lineNumber: 197,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-cyan-400 flex items-center justify-center pointer-events-none", children: [
      /* @__PURE__ */ jsxDEV("div", { className: `w-2.5 h-2.5 rounded-full bg-cyan-400 ${activeLaserBurst ? "scale-150 shadow-[0_0_15px_#00f0ff]" : "animate-ping"}` }, void 0, false, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 204,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "absolute -bottom-4 right-0 text-[8px] font-mono text-cyan-400 font-bold", children: "NODE_02" }, void 0, false, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 205,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
      lineNumber: 203,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-cyan-400 flex items-center justify-center pointer-events-none", children: [
      /* @__PURE__ */ jsxDEV("div", { className: `w-2.5 h-2.5 rounded-full bg-cyan-400 ${activeLaserBurst ? "scale-150 shadow-[0_0_15px_#00f0ff]" : "animate-ping"}` }, void 0, false, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 210,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "absolute -top-4 left-0 text-[8px] font-mono text-cyan-400 font-bold", children: "NODE_03" }, void 0, false, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 211,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
      lineNumber: 209,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-emerald-400 flex items-center justify-center pointer-events-none", children: [
      /* @__PURE__ */ jsxDEV("div", { className: `w-2.5 h-2.5 rounded-full bg-emerald-400 ${activeLaserBurst ? "scale-150 shadow-[0_0_15px_#00ffaa]" : "animate-ping"}` }, void 0, false, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 216,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "absolute -top-4 right-0 text-[8px] font-mono text-emerald-400 font-bold", children: "NODE_04" }, void 0, false, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 217,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
      lineNumber: 215,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden", children: [
      empBlastActive && /* @__PURE__ */ jsxDEV(Fragment, { children: [
        /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-emerald-500/5 pointer-events-none" }, void 0, false, {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 227,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "absolute hidden" }, void 0, false, {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 228,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "absolute hidden" }, void 0, false, {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 229,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "absolute hidden" }, void 0, false, {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 230,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 226,
        columnNumber: 11
      }, this),
      state.networkSignal.activeSignalWaves.map((wave) => /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: "absolute rounded-full border border-cyan-400 transition-all duration-300",
          style: {
            width: `${wave.radius * 20}px`,
            height: `${wave.radius * 20}px`,
            opacity: wave.opacity,
            boxShadow: `0 0 30px ${wave.color}`
          }
        },
        wave.id,
        false,
        {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 235,
          columnNumber: 11
        },
        this
      ))
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
      lineNumber: 223,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "absolute top-16 left-1/2 -translate-x-1/2 pointer-events-auto z-50 transition-all duration-300", children: !isHudCollapsed ? /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-slate-950/95 border-2 border-cyan-500/80 shadow-[0_0_35px_rgba(6,182,212,0.5)] backdrop-blur-md text-xs font-mono", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "relative flex h-3 w-3", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" }, void 0, false, {
            fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
            lineNumber: 257,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "relative inline-flex rounded-full h-3 w-3 bg-cyan-500" }, void 0, false, {
            fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
            lineNumber: 258,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 256,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5 text-cyan-300" }, void 0, false, {
            fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
            lineNumber: 262,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "font-black text-cyan-300 tracking-wider", children: "BARIERA:" }, void 0, false, {
            fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
            lineNumber: 263,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.2 rounded bg-cyan-950 border border-cyan-500 text-white font-bold", children: "CHRONIONA" }, void 0, false, {
            fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
            lineNumber: 264,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 261,
          columnNumber: 17
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 260,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 255,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "h-4 w-px bg-slate-800 hidden sm:block" }, void 0, false, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 271,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: handleEmpWaveLaunch,
          className: `px-3 py-1.5 rounded-xl font-black text-[11px] tracking-wide flex items-center gap-1.5 shadow-lg border cursor-pointer transition-all active:scale-95 ${empBlastActive ? "bg-yellow-400 text-black border-yellow-200 shadow-yellow-400/50 scale-105 animate-pulse" : "bg-gradient-to-r from-amber-500 via-rose-600 to-purple-600 hover:from-amber-400 hover:to-purple-500 text-white border-amber-300 shadow-amber-950"}`,
          title: "Uruchamia potężną falę elektromagnetyczną penetrującą wszystkie węzły sieci, szynę PCIe i RAM, powodując trwałą dezaktywację gnid",
          children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 fill-current animate-bounce" }, void 0, false, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 283,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "⚡ FALA ELEKTROMAGNETYCZNA (TRWAŁA DEZAKTYWACJA)" }, void 0, false, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 284,
              columnNumber: 15
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 274,
          columnNumber: 13
        },
        this
      ),
      state.latestPostEmpReport && /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setIsReportModalOpen(true),
          className: "hidden sm:flex px-2.5 py-1.5 rounded-xl bg-cyan-950/90 hover:bg-cyan-900 border border-cyan-400/60 text-cyan-300 font-bold text-[11px] tracking-wide items-center gap-1 shadow-md cursor-pointer",
          title: "Podgląd i pobieranie raportu po fali elektromagnetycznej (pliki vs złącza)",
          children: [
            /* @__PURE__ */ jsxDEV(FileText, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 294,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Raport Fali EM" }, void 0, false, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 295,
              columnNumber: 17
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 289,
          columnNumber: 15
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: handlePulse,
          className: "hidden lg:flex px-3 py-1.5 rounded-xl bg-gradient-to-r from-rose-950 via-red-900 to-amber-950 hover:from-rose-900 hover:to-red-800 border border-rose-500/70 text-rose-200 hover:text-white font-black text-[11px] tracking-wide items-center gap-1.5 shadow-md shadow-rose-950/60 cursor-pointer transition-all",
          title: "Wydaj polecenie w obrębie przeglądarki: UBUJ gnid - let’s BURN (spopielenie 0 ms)",
          children: [
            /* @__PURE__ */ jsxDEV(Flame, { className: "w-3.5 h-3.5 text-rose-400 animate-bounce" }, void 0, false, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 305,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "UBUJ gnid - let’s BURN" }, void 0, false, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 306,
              columnNumber: 15
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 300,
          columnNumber: 13
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => browserMalwareAutoScanner.toggleAutoScan(),
          className: `hidden md:flex px-2.5 py-1.5 rounded-xl font-bold text-[10px] tracking-wide items-center gap-1.5 border cursor-pointer transition-all ${scannerState.isAutoScanEnabled ? "bg-emerald-950/90 text-emerald-300 border-emerald-500/80 hover:bg-emerald-900 shadow-[0_0_12px_rgba(16,185,129,0.3)]" : "bg-slate-900 text-slate-400 border-slate-700 hover:text-white"}`,
          title: "Rozkaz Ubój gnid: Automatyczne skanowanie przeglądarki (DOM, VRAM, DWM, WASM), trwałe unieszkodliwienie i rozfragmentowanie kodu",
          children: [
            /* @__PURE__ */ jsxDEV("span", { className: `w-2 h-2 rounded-full ${scannerState.isAutoScanEnabled ? "bg-emerald-400 animate-ping" : "bg-slate-600"}` }, void 0, false, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 319,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: scannerState.isAutoScanEnabled ? "AUTOSKAN: AKTYWNY" : "AUTOSKAN: OFF" }, void 0, false, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 320,
              columnNumber: 15
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 310,
          columnNumber: 13
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: handleManualScanAndDecapitate,
          className: "hidden xl:flex px-2.5 py-1.5 rounded-xl bg-rose-950 hover:bg-rose-900 border border-rose-500/80 text-rose-200 font-bold text-[10px] tracking-wide items-center gap-1 shadow-md cursor-pointer transition-all active:scale-95",
          title: "Rozkaz Ubój gnid: Trwałe unieszkodliwienie i rozfragmentowanie kodu malware w przeglądarce (0 ms)",
          children: [
            /* @__PURE__ */ jsxDEV(Scissors, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 329,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Ubój Gnid (0 ms)" }, void 0, false, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 330,
              columnNumber: 15
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 324,
          columnNumber: 13
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setIsDecapModalOpen(true),
          className: "hidden lg:flex px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-rose-500/50 text-rose-300 font-bold text-[10px] tracking-wide items-center gap-1 shadow-md cursor-pointer",
          title: "Otwórz kartotekę rozkazu: wykaz unieszkodliwionych i rozfragmentowanych procesów malware",
          children: [
            /* @__PURE__ */ jsxDEV(Skull, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 339,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Ubój: ",
              scannerState.totalDecapitatedCount
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 340,
              columnNumber: 15
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 334,
          columnNumber: 13
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setIsRetro100ModalOpen(true),
          className: "px-3 py-1.5 rounded-xl bg-gradient-to-r from-red-700 via-rose-700 to-purple-800 hover:from-red-600 hover:to-purple-700 border border-red-400/70 text-white font-black text-[11px] tracking-wide flex items-center gap-1.5 shadow-lg shadow-red-950/80 cursor-pointer transition-all active:scale-95 animate-pulse",
          title: "Rozkaz: Zabij i trwale unieszkodliw do 100 kopii wstecz każde malware, które miało kiedykolwiek kontakt z tą aplikacją",
          children: [
            /* @__PURE__ */ jsxDEV(Flame, { className: "w-3.5 h-3.5 text-yellow-300 fill-yellow-300" }, void 0, false, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 349,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "⚡ UBÓJ 100 KOPII WSTECZ (0 MS)" }, void 0, false, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 350,
              columnNumber: 15
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 344,
          columnNumber: 13
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setIsNetworkModalOpen(true),
          className: "hidden lg:flex px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/50 text-cyan-300 font-bold text-[10px] tracking-wide items-center gap-1 shadow-md cursor-pointer",
          title: "Otwórz panel rozchodzenia się po sieci pakietu 6 poleceń rozkazu Ubój Gnid",
          children: [
            /* @__PURE__ */ jsxDEV(Network, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 359,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Rozchodzenie w Sieci" }, void 0, false, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 360,
              columnNumber: 15
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 354,
          columnNumber: 13
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: handleFireMissile,
          className: "hidden md:flex px-2.5 py-1 rounded-xl bg-purple-950 hover:bg-purple-900 border border-purple-500/60 text-purple-300 font-bold text-[11px] tracking-wide items-center gap-1 shadow-md cursor-pointer",
          title: "Odpal salwę rakiet przeciw agresorom wywłaszczającym pulpit",
          children: [
            /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 369,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Salwa Rakiet" }, void 0, false, {
              fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
              lineNumber: 370,
              columnNumber: 15
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 364,
          columnNumber: 13
        },
        this
      ),
      /* @__PURE__ */ jsxDEV("div", { className: "hidden xl:flex items-center gap-1 bg-slate-900 px-2 py-0.5 rounded-lg border border-slate-800 text-[10px]", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Siatka:" }, void 0, false, {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 375,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setMeshIntensity("high"),
            className: `px-1.5 py-0.5 rounded cursor-pointer ${meshIntensity === "high" ? "bg-cyan-500 text-black font-bold" : "text-slate-400 hover:text-white"}`,
            children: "Mocna"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
            lineNumber: 376,
            columnNumber: 15
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setMeshIntensity("medium"),
            className: `px-1.5 py-0.5 rounded cursor-pointer ${meshIntensity === "medium" ? "bg-cyan-500 text-black font-bold" : "text-slate-400 hover:text-white"}`,
            children: "Średnia"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
            lineNumber: 382,
            columnNumber: 15
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setMeshIntensity("stealth"),
            className: `px-1.5 py-0.5 rounded cursor-pointer ${meshIntensity === "stealth" ? "bg-cyan-500 text-black font-bold" : "text-slate-400 hover:text-white"}`,
            children: "Cicha"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
            lineNumber: 388,
            columnNumber: 15
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 374,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: toggleSound,
          className: "p-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 cursor-pointer",
          title: state.audioFeedbackEnabled ? "Wycisz audio tarczy" : "Włącz audio tarczy",
          children: state.audioFeedbackEnabled ? /* @__PURE__ */ jsxDEV(Volume2, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
            fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
            lineNumber: 402,
            columnNumber: 45
          }, this) : /* @__PURE__ */ jsxDEV(VolumeX, { className: "w-3.5 h-3.5 text-slate-500" }, void 0, false, {
            fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
            lineNumber: 402,
            columnNumber: 97
          }, this)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 397,
          columnNumber: 13
        },
        this
      ),
      onNavigateToTab && /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => onNavigateToTab("barrier"),
          className: "hidden sm:flex px-2 py-1 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-400/50 text-cyan-200 hover:text-white text-[10px] font-mono font-bold items-center gap-1 cursor-pointer",
          title: "Przejdź do pełnej podstrony Macierzy Bariery Heksagonalnej",
          children: "Bariera ↗"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 407,
          columnNumber: 15
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setIsHudCollapsed(true),
          className: "p-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white text-[10px] cursor-pointer border border-slate-800",
          title: "Zamknij / Zwiń pasek HUD",
          children: "✕"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 417,
          columnNumber: 13
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
      lineNumber: 253,
      columnNumber: 11
    }, this) : /* @__PURE__ */ jsxDEV(
      "button",
      {
        onClick: () => setIsHudCollapsed(false),
        className: "px-3 py-1.5 rounded-full bg-slate-950/95 border border-cyan-500/80 text-cyan-300 hover:text-white font-mono text-xs font-bold flex items-center gap-1.5 shadow-xl backdrop-blur-md cursor-pointer hover:scale-105 transition-all",
        children: [
          /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-cyan-400 animate-pulse" }, void 0, false, {
            fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
            lineNumber: 430,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Tarcza Heksagonalna: AKTYWNA" }, void 0, false, {
            fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
            lineNumber: 431,
            columnNumber: 13
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 426,
        columnNumber: 11
      },
      this
    ) }, void 0, false, {
      fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
      lineNumber: 251,
      columnNumber: 7
    }, this),
    recentNotification && /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-16 left-6 pointer-events-auto max-w-md p-3.5 rounded-2xl bg-slate-950/95 border-2 border-rose-500/80 text-xs font-mono shadow-2xl backdrop-blur-md space-y-1.5 animate-in fade-in slide-in-from-bottom duration-300", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-rose-400 font-bold", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxDEV(Flame, { className: "w-3.5 h-3.5 text-yellow-300 fill-yellow-300 animate-bounce" }, void 0, false, {
            fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
            lineNumber: 443,
            columnNumber: 15
          }, this),
          "DETEKCJA & UBUJ GNID - LET’S BURN W PRZESTRZENI PRZEGLĄDARKI"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 442,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-emerald-400 font-bold px-1.5 py-0.5 rounded bg-emerald-950 border border-emerald-700/60", children: "0 ms" }, void 0, false, {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 446,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 441,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "text-slate-200 text-[11px] leading-relaxed", children: recentNotification }, void 0, false, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 450,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-slate-500 flex items-center justify-between pt-1 border-t border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("span", { children: "Szyna PCIe / RAM DDR5 / DWM DOM Layer" }, void 0, false, {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 454,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-rose-400 font-black tracking-wider", children: "🔥 UBUJ gnid - let’s BURN (Aktywny)" }, void 0, false, {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 455,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
        lineNumber: 453,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
      lineNumber: 440,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "pointer-events-auto", children: [
      /* @__PURE__ */ jsxDEV(
        PostEmpReportModal,
        {
          report: state.latestPostEmpReport,
          isOpen: isReportModalOpen,
          onClose: () => setIsReportModalOpen(false)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 462,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        DecapitationReportModal,
        {
          isOpen: isDecapModalOpen,
          onClose: () => setIsDecapModalOpen(false)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 469,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        UbojGnidNetworkPropagationModal,
        {
          isOpen: isNetworkModalOpen,
          onClose: () => setIsNetworkModalOpen(false)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 475,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        Retro100CopiesPurgeModal,
        {
          isOpen: isRetro100ModalOpen,
          onClose: () => setIsRetro100ModalOpen(false)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
          lineNumber: 481,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
      lineNumber: 461,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/BrowserViewportLaserShield.tsx",
    lineNumber: 124,
    columnNumber: 5
  }, this);
};

