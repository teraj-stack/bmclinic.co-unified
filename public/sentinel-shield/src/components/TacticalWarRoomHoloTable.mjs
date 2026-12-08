import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  ShieldCheck,
  Zap,
  Radio,
  Skull,
  Target,
  Flame,
  AlertTriangle,
  Sliders
} from "/sentinel-shield/vendor/lucide-react.js";
import { TitaniumToggleSwitch } from "/sentinel-shield/src/components/TitaniumMilitarySwitch.mjs";
export const TacticalWarRoomHoloTable = () => {
  const [isHoloEmitterActive, setIsHoloEmitterActive] = useState(true);
  const [holoTheme, setHoloTheme] = useState("cyan");
  const [isDefconArmed, setIsDefconArmed] = useState(false);
  const [tableRotationAngle, setTableRotationAngle] = useState(15);
  const [hologramOpacity, setHologramOpacity] = useState(85);
  const [selectedScreenId, setSelectedScreenId] = useState("screen-alpha");
  const [activeSalvoStrike, setActiveSalvoStrike] = useState(false);
  const [strikeLogs, setStrikeLogs] = useState([
    "SYSTEM GOTOWOŚCI BOJOWEJ: Stół sztabowy zsynchronizowany z emiterem 940.8 THz.",
    "PROJEKCJA HOLOGRAMOWA: 4 ekrany przezroczyste ustabilizowane w przestrzeni."
  ]);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setTick((t) => (t + 1) % 360);
    }, 40);
    return () => clearInterval(interval);
  }, []);
  const themeColors = {
    cyan: {
      border: "border-cyan-400/60",
      text: "text-cyan-300",
      bgGlow: "rgba(6, 182, 212, 0.25)",
      accent: "#22d3ee",
      glowShadow: "shadow-[0_0_25px_rgba(34,211,238,0.35)]",
      beamGradient: "from-cyan-500/40 via-sky-500/10 to-transparent"
    },
    emerald: {
      border: "border-emerald-400/60",
      text: "text-emerald-300",
      bgGlow: "rgba(16, 185, 129, 0.25)",
      accent: "#34d399",
      glowShadow: "shadow-[0_0_25px_rgba(52,211,153,0.35)]",
      beamGradient: "from-emerald-500/40 via-teal-500/10 to-transparent"
    },
    amber: {
      border: "border-amber-400/60",
      text: "text-amber-300",
      bgGlow: "rgba(245, 158, 11, 0.25)",
      accent: "#fbbf24",
      glowShadow: "shadow-[0_0_25px_rgba(251,191,36,0.35)]",
      beamGradient: "from-amber-500/40 via-yellow-500/10 to-transparent"
    },
    crimson: {
      border: "border-red-500/70",
      text: "text-red-300",
      bgGlow: "rgba(239, 68, 68, 0.3)",
      accent: "#f87171",
      glowShadow: "shadow-[0_0_25px_rgba(248,113,113,0.4)]",
      beamGradient: "from-red-600/50 via-rose-500/15 to-transparent"
    }
  }[holoTheme];
  const handleTriggerSalvoStrike = () => {
    setActiveSalvoStrike(true);
    setStrikeLogs((prev) => [
      `[SALVO STRIKE] Autoryzacja ognia fotonowego DEFCON 1 przez stół dowodzenia!`,
      `[PROCES GNIDA] Zlokalizowano koordynaty HWND: 0x7FFF9210. Rozpoczęto natychmiastową dekapitację.`,
      `[STATUS BARIERY] Emisja 940.8 THz spopieliła klastry pamięci wrogiego overlay.`,
      ...prev.slice(0, 5)
    ]);
    setTimeout(() => {
      setActiveSalvoStrike(false);
      setStrikeLogs((prev) => [
        `[POTWIERDZENIE] Cel zneutralizowany. 100% integralności stacji roboczej.`,
        ...prev
      ]);
    }, 3200);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6 font-sans", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-2xl titanium-steel-surface border border-slate-600/80 shadow-2xl relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute top-2 left-2 milspec-rivet" }, void 0, false, {
        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
        lineNumber: 91,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "absolute top-2 right-2 milspec-rivet" }, void 0, false, {
        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
        lineNumber: 92,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-2 left-2 milspec-rivet" }, void 0, false, {
        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
        lineNumber: 93,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-2 right-2 milspec-rivet" }, void 0, false, {
        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
        lineNumber: 94,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 relative z-10 pl-2", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-[10px] px-2 py-0.5 rounded bg-black/80 text-cyan-300 border border-cyan-500/50 font-bold tracking-wider", children: "MIL-STD-810H // STANAG 4569" }, void 0, false, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 99,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-[10px] px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-500/50 font-bold flex items-center gap-1", children: [
              /* @__PURE__ */ jsxDEV(AlertTriangle, { className: "w-3 h-3 text-amber-400" }, void 0, false, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 103,
                columnNumber: 17
              }, this),
              "DEFCON 1 TACTICAL WAR ROOM"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 102,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-700", children: "CAGE: 1K892 • SECTOR-ALPHA" }, void 0, false, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 106,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 98,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-black text-white font-mono tracking-wide mt-2 flex items-center gap-2.5", children: /* @__PURE__ */ jsxDEV("span", { children: "Stół Konferencyjny Dowództwa & Ekrany Hologramowe" }, void 0, false, {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 112,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 111,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed", children: [
            "Okrągły stół sztabowy z polerowanego tytanu i stali pancernej z centralnym emiterem optycznym rzucającym w przestrzeń ",
            /* @__PURE__ */ jsxDEV("strong", { children: "wielopłaszczyznowe przezroczyste ekrany hologramowe" }, void 0, false, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 115,
              columnNumber: 133
            }, this),
            ". Zapewnia pełną telemetrię orbitalną, dekompilację wrogich procesów i taktyczną autoryzację uboju."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 114,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
          lineNumber: 97,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-[10px] text-slate-400 uppercase mr-1", children: "Spektrum Projekcji:" }, void 0, false, {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 121,
            columnNumber: 13
          }, this),
          ["cyan", "emerald", "amber", "crimson"].map((color) => /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setHoloTheme(color),
              className: `px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold uppercase transition-all cursor-pointer ${holoTheme === color ? "bg-slate-800 text-white border-2 border-white/80 shadow-lg" : "bg-black/60 text-slate-400 border border-slate-700 hover:text-white"}`,
              children: [
                color === "cyan" && "Cyjan 480nm",
                color === "emerald" && "Szmaragd 532nm",
                color === "amber" && "Bursztyn 590nm",
                color === "crimson" && "Karmin 650nm"
              ]
            },
            color,
            true,
            {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 123,
              columnNumber: 15
            },
            this
          ))
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
          lineNumber: 120,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
        lineNumber: 96,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
      lineNumber: 89,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "relative min-h-[640px] rounded-3xl bg-gradient-to-b from-[#06080d] via-[#0b1018] to-[#04060a] border-2 border-slate-700/80 shadow-2xl overflow-hidden p-4 sm:p-8 flex flex-col justify-between", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 pointer-events-none opacity-20", children: /* @__PURE__ */ jsxDEV("svg", { className: "w-full h-full", xmlns: "http://www.w3.org/2000/svg", children: [
        /* @__PURE__ */ jsxDEV("defs", { children: /* @__PURE__ */ jsxDEV("pattern", { id: "warroom-ceiling-grid", width: "40", height: "40", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ jsxDEV("path", { d: "M 40 0 L 0 0 0 40", fill: "none", stroke: "rgba(255,255,255,0.15)", strokeWidth: "0.8" }, void 0, false, {
          fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
          lineNumber: 150,
          columnNumber: 17
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
          lineNumber: 149,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
          lineNumber: 148,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("rect", { width: "100%", height: "100%", fill: "url(#warroom-ceiling-grid)" }, void 0, false, {
          fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
          lineNumber: 153,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
        lineNumber: 147,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
        lineNumber: 146,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: `absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-96 bg-gradient-to-b ${themeColors.beamGradient} blur-3xl pointer-events-none transition-all duration-500` }, void 0, false, {
        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
        lineNumber: 158,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "relative z-20 w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 holo-screen-container", children: [
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            onClick: () => setSelectedScreenId("screen-alpha"),
            className: `holo-glass-panel rounded-2xl p-4 transition-all duration-300 cursor-pointer ${selectedScreenId === "screen-alpha" ? `${themeColors.border} ${themeColors.glowShadow} scale-102` : "border-slate-700/60 opacity-80 hover:opacity-100"}`,
            style: { opacity: isHoloEmitterActive ? hologramOpacity / 100 : 0.08 },
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-cyan-500/30 text-[10px] font-mono", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5 font-bold tracking-wider text-cyan-300", children: [
                  /* @__PURE__ */ jsxDEV(Radio, { className: "w-3.5 h-3.5 animate-pulse" }, void 0, false, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 175,
                    columnNumber: 17
                  }, this),
                  "HOLO-EKRAN I: TEATR ORBITALNY"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 174,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "NORAD-SEC-LINK" }, void 0, false, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 178,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 173,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "relative h-44 my-2 flex items-center justify-center overflow-hidden", children: [
                /* @__PURE__ */ jsxDEV(
                  "div",
                  {
                    className: "w-32 h-32 rounded-full border border-cyan-400/40 relative flex items-center justify-center shadow-[inset_0_0_15px_rgba(6,182,212,0.3)]",
                    style: { transform: `rotate(${tick}deg)` },
                    children: [
                      /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-2 rounded-full border border-dashed border-cyan-400/30" }, void 0, false, {
                        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                        lineNumber: 188,
                        columnNumber: 17
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-x-0 top-1/2 h-0.5 bg-cyan-400/40" }, void 0, false, {
                        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                        lineNumber: 189,
                        columnNumber: 17
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-y-0 left-1/2 w-0.5 bg-cyan-400/40" }, void 0, false, {
                        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                        lineNumber: 190,
                        columnNumber: 17
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "absolute top-6 right-8 w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" }, void 0, false, {
                        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                        lineNumber: 193,
                        columnNumber: 17
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "absolute top-6 right-8 w-2 h-2 rounded-full bg-red-500" }, void 0, false, {
                        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                        lineNumber: 194,
                        columnNumber: 17
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-6 left-8 w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee]" }, void 0, false, {
                        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                        lineNumber: 197,
                        columnNumber: 17
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 183,
                    columnNumber: 15
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV(
                  "div",
                  {
                    className: "absolute inset-0 flex items-center justify-center pointer-events-none",
                    style: { transform: `rotate(${tick * 2}deg)` },
                    children: /* @__PURE__ */ jsxDEV("div", { className: "w-36 h-0.5 bg-gradient-to-r from-transparent to-cyan-300 shadow-[0_0_8px_#22d3ee]" }, void 0, false, {
                      fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                      lineNumber: 205,
                      columnNumber: 17
                    }, this)
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 201,
                    columnNumber: 15
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-1 right-2 text-[9px] font-mono text-cyan-400/80", children: "LAT: 52.2297° N | LON: 21.0122° E" }, void 0, false, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 208,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 182,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-cyan-500/20 text-[10px] font-mono flex items-center justify-between text-slate-300", children: [
                /* @__PURE__ */ jsxDEV("span", { children: "STATUS: ŚLEDZENIE CELU" }, void 0, false, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 214,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: "100% LOCKED" }, void 0, false, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 215,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 213,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 166,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            onClick: () => setSelectedScreenId("screen-beta"),
            className: `holo-glass-panel rounded-2xl p-4 transition-all duration-300 cursor-pointer ${selectedScreenId === "screen-beta" ? `${themeColors.border} ${themeColors.glowShadow} scale-102` : "border-slate-700/60 opacity-80 hover:opacity-100"}`,
            style: { opacity: isHoloEmitterActive ? hologramOpacity / 100 : 0.08 },
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-purple-500/30 text-[10px] font-mono", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5 font-bold tracking-wider text-purple-300", children: [
                  /* @__PURE__ */ jsxDEV(Skull, { className: "w-3.5 h-3.5 text-purple-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 229,
                    columnNumber: 17
                  }, this),
                  "HOLO-EKRAN II: ANATOMIA GNIDY"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 228,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "DISASSEMBLY" }, void 0, false, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 232,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 227,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "relative h-44 my-2 flex items-center justify-center overflow-hidden font-mono text-[9px]", children: [
                /* @__PURE__ */ jsxDEV(
                  "div",
                  {
                    className: "w-28 h-28 border border-purple-400/50 rounded-2xl relative flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.3)]",
                    style: { transform: `rotateY(${tick * 1.5}deg) rotateX(25deg)` },
                    children: [
                      /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-3 border border-dashed border-red-500/60 rounded-xl" }, void 0, false, {
                        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                        lineNumber: 242,
                        columnNumber: 17
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "text-center text-red-400 font-bold", children: [
                        /* @__PURE__ */ jsxDEV("div", { children: "[HWND_HOOK]" }, void 0, false, {
                          fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                          lineNumber: 244,
                          columnNumber: 19
                        }, this),
                        /* @__PURE__ */ jsxDEV("div", { className: "text-[7px] text-slate-300 mt-1", children: "PID: 8940" }, void 0, false, {
                          fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                          lineNumber: 245,
                          columnNumber: 19
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                        lineNumber: 243,
                        columnNumber: 17
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 238,
                    columnNumber: 15
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-x-2 bottom-1 bg-black/60 p-1.5 rounded border border-purple-500/30 text-[8px] text-purple-200", children: [
                  /* @__PURE__ */ jsxDEV("div", { children: "0x7FFF0010: PUSH RBP" }, void 0, false, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 251,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { children: "0x7FFF0018: CALL NtSuspendProcess" }, void 0, false, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 252,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { children: "0x7FFF0020: RET [PURGED]" }, void 0, false, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 253,
                    columnNumber: 17
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 250,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 236,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-purple-500/20 text-[10px] font-mono flex items-center justify-between text-slate-300", children: [
                /* @__PURE__ */ jsxDEV("span", { children: "ENTROPIA: 7.94 / 8.00" }, void 0, false, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 258,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-red-400 font-bold", children: "ZDEKAPITOWANO" }, void 0, false, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 259,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 257,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 220,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            onClick: () => setSelectedScreenId("screen-gamma"),
            className: `holo-glass-panel rounded-2xl p-4 transition-all duration-300 cursor-pointer ${selectedScreenId === "screen-gamma" ? `${themeColors.border} ${themeColors.glowShadow} scale-102` : "border-slate-700/60 opacity-80 hover:opacity-100"}`,
            style: { opacity: isHoloEmitterActive ? hologramOpacity / 100 : 0.08 },
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-indigo-500/30 text-[10px] font-mono", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5 font-bold tracking-wider text-indigo-300", children: [
                  /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5 text-indigo-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 273,
                    columnNumber: 17
                  }, this),
                  "HOLO-EKRAN III: TARCZA 940.8 THz"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 272,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "FORCEFIELD" }, void 0, false, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 276,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 271,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "relative h-44 my-2 flex items-center justify-center overflow-hidden", children: [
                /* @__PURE__ */ jsxDEV("svg", { className: "w-full h-full", viewBox: "0 0 200 120", children: [
                  /* @__PURE__ */ jsxDEV("ellipse", { cx: "100", cy: "60", rx: "80", ry: "40", fill: "none", stroke: "rgba(99,102,241,0.3)", strokeWidth: "1", strokeDasharray: "4 2" }, void 0, false, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 283,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("ellipse", { cx: "100", cy: "60", rx: "60", ry: "25", fill: "none", stroke: "rgba(99,102,241,0.5)", strokeWidth: "1.2" }, void 0, false, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 284,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("ellipse", { cx: "100", cy: "60", rx: "35", ry: "12", fill: "none", stroke: "rgba(129,140,248,0.8)", strokeWidth: "1.5" }, void 0, false, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 285,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV(
                    "path",
                    {
                      d: `M 10 60 Q 55 ${60 - Math.sin(tick * 0.1) * 20}, 100 60 T 190 60`,
                      fill: "none",
                      stroke: "#818cf8",
                      strokeWidth: "2"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                      lineNumber: 288,
                      columnNumber: 17
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 281,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "absolute top-2 left-2 text-[8px] font-mono text-indigo-300 bg-black/60 px-1 rounded", children: "MOC: 2,450 MW" }, void 0, false, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 296,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-2 right-2 text-[8px] font-mono text-indigo-300 bg-black/60 px-1 rounded", children: "PULSY: 10 PPM" }, void 0, false, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 299,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 280,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-indigo-500/20 text-[10px] font-mono flex items-center justify-between text-slate-300", children: [
                /* @__PURE__ */ jsxDEV("span", { children: "BIEGUNOWOŚĆ: HARMONICZNA" }, void 0, false, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 305,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: "100% AKTYWNA" }, void 0, false, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 306,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 304,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 264,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            onClick: () => setSelectedScreenId("screen-delta"),
            className: `holo-glass-panel rounded-2xl p-4 transition-all duration-300 cursor-pointer ${selectedScreenId === "screen-delta" ? `${themeColors.border} ${themeColors.glowShadow} scale-102` : "border-slate-700/60 opacity-80 hover:opacity-100"}`,
            style: { opacity: isHoloEmitterActive ? hologramOpacity / 100 : 0.08 },
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-red-500/30 text-[10px] font-mono", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5 font-bold tracking-wider text-red-300", children: [
                  /* @__PURE__ */ jsxDEV(Target, { className: "w-3.5 h-3.5 text-red-400 animate-spin" }, void 0, false, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 320,
                    columnNumber: 17
                  }, this),
                  "HOLO-EKRAN IV: AUTORYZACJA OGNIA"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 319,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "DEFCON 1" }, void 0, false, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 323,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 318,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "h-44 my-2 flex flex-col items-center justify-center p-2 text-center space-y-2.5", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "font-mono text-xs text-red-300 font-bold flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxDEV(Flame, { className: "w-4 h-4 text-red-500" }, void 0, false, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 329,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "ROZKAZ: SPOPIELENIE 0 MS" }, void 0, false, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 330,
                    columnNumber: 17
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 328,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-black/80 border border-red-500/40 w-full text-[10px] font-mono text-slate-300", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
                    /* @__PURE__ */ jsxDEV("span", { children: "KLUCZ BEZPIECZEŃSTWA:" }, void 0, false, {
                      fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                      lineNumber: 335,
                      columnNumber: 19
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: isDefconArmed ? "text-red-400 font-bold" : "text-slate-500", children: isDefconArmed ? "ODBLOKOWANY" : "ZARYGLOWANY" }, void 0, false, {
                      fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                      lineNumber: 336,
                      columnNumber: 19
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 334,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between mt-1", children: [
                    /* @__PURE__ */ jsxDEV("span", { children: "POTWIERDZENIE RADARU:" }, void 0, false, {
                      fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                      lineNumber: 341,
                      columnNumber: 19
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400", children: "POZYTYWNE" }, void 0, false, {
                      fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                      lineNumber: 342,
                      columnNumber: 19
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 340,
                    columnNumber: 17
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 333,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: handleTriggerSalvoStrike,
                    disabled: activeSalvoStrike || !isDefconArmed,
                    className: "w-full py-2.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 text-white font-mono font-black text-xs shadow-lg shadow-red-950/80 border border-red-400/60 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2",
                    children: [
                      /* @__PURE__ */ jsxDEV(Flame, { className: "w-4 h-4 text-yellow-300" }, void 0, false, {
                        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                        lineNumber: 351,
                        columnNumber: 17
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: activeSalvoStrike ? "SALWA W TOKU..." : "WYKONAJ UDERZENIE" }, void 0, false, {
                        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                        lineNumber: 352,
                        columnNumber: 17
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 346,
                    columnNumber: 15
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 327,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-red-500/20 text-[10px] font-mono flex items-center justify-between text-slate-300", children: [
                /* @__PURE__ */ jsxDEV("span", { children: "PROTOKÓŁ: PURGE_100_COPIES" }, void 0, false, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 357,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-yellow-300 font-bold", children: "READY" }, void 0, false, {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 358,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 356,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 311,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
        lineNumber: 163,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "relative w-full max-w-5xl mx-auto my-6 flex flex-col items-center justify-center", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "relative w-full h-80 rounded-[50%] titanium-steel-surface border-4 border-slate-500/80 shadow-[0_25px_60px_rgba(0,0,0,0.95)] flex items-center justify-center overflow-hidden", children: [
          Array.from({ length: 12 }).map((_, i) => {
            const angle = i * 30 * (Math.PI / 180);
            const rx = 44;
            const ry = 42;
            const left = 50 + rx * Math.cos(angle);
            const top = 50 + ry * Math.sin(angle);
            return /* @__PURE__ */ jsxDEV(
              "div",
              {
                className: "absolute milspec-rivet z-10",
                style: { left: `${left}%`, top: `${top}%`, transform: "translate(-50%, -50%)" },
                title: `Stanowisko Operatorskie #${i + 1}`
              },
              i,
              false,
              {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 379,
                columnNumber: 17
              },
              this
            );
          }),
          /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-6 rounded-[50%] bg-[#0d131f] border-2 border-slate-700/80 shadow-inner flex items-center justify-center", children: [
            /* @__PURE__ */ jsxDEV(
              "div",
              {
                className: "absolute inset-8 rounded-[50%] border border-dashed border-slate-600/50 flex items-center justify-center transition-transform duration-1000",
                style: { transform: `rotate(${tableRotationAngle}deg)` },
                children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "absolute top-2 font-mono text-[9px] text-slate-400", children: "N 000°" }, void 0, false, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 396,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-2 font-mono text-[9px] text-slate-400", children: "S 180°" }, void 0, false, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 397,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "absolute right-4 font-mono text-[9px] text-slate-400", children: "E 090°" }, void 0, false, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 398,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "absolute left-4 font-mono text-[9px] text-slate-400", children: "W 270°" }, void 0, false, {
                    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                    lineNumber: 399,
                    columnNumber: 17
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 392,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDEV("div", { className: "relative w-44 h-44 rounded-full titanium-switch-socket border-4 border-slate-600 shadow-[0_0_35px_rgba(0,0,0,0.9)] flex items-center justify-center z-10", children: [
              /* @__PURE__ */ jsxDEV(
                "div",
                {
                  className: "absolute inset-2 rounded-full border-2 border-dashed border-cyan-400/60",
                  style: { transform: `rotate(${tick * -2}deg)` }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 405,
                  columnNumber: 17
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "div",
                {
                  className: "absolute inset-5 rounded-full border border-cyan-300/40",
                  style: { transform: `rotate(${tick * 3}deg)` }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 409,
                  columnNumber: 17
                },
                this
              ),
              /* @__PURE__ */ jsxDEV("div", { className: `w-20 h-20 rounded-full transition-all duration-300 flex items-center justify-center ${isHoloEmitterActive ? "bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 shadow-[0_0_35px_#22d3ee] animate-pulse" : "bg-zinc-800 border border-zinc-700"}`, children: /* @__PURE__ */ jsxDEV(Zap, { className: `w-8 h-8 ${isHoloEmitterActive ? "text-black animate-spin" : "text-slate-600"}` }, void 0, false, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 420,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 415,
                columnNumber: 17
              }, this),
              isHoloEmitterActive && /* @__PURE__ */ jsxDEV("div", { className: "absolute -top-64 w-48 h-64 holo-emitter-glow pointer-events-none" }, void 0, false, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 425,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 403,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 389,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
          lineNumber: 369,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "mt-3 font-mono text-[10px] text-slate-400 uppercase tracking-widest bg-black/80 px-4 py-1.5 rounded-full border border-slate-700 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "STÓŁ SZTABOWY TYTAN-STAL MK-IX" }, void 0, false, {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 433,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 434,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold", children: "EMITER FOTONOWY: 940.8 THz" }, void 0, false, {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 435,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 436,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400", children: "PROJEKCJA 3D: AKTYWNA" }, void 0, false, {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 437,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
          lineNumber: 432,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
        lineNumber: 366,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "relative z-20 w-full mt-4 p-5 rounded-2xl titanium-steel-surface border-2 border-slate-600 shadow-2xl", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-700/80", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "font-mono font-black text-sm text-white tracking-wider uppercase flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV(Sliders, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 448,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Panel Sterowania Stołu Sztabowego (Przełączniki Tytanowo-Stalowe)" }, void 0, false, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 449,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 447,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-300 font-sans mt-0.5", children: "Rzeczywiste przełączniki hebelkowe z osłonami bezpieczeństwa, potencjometry radełkowane i wskaźniki stanu DEFCON." }, void 0, false, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 451,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 446,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-xs text-slate-400", children: "Przezroczystość Hologramów:" }, void 0, false, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 457,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(
              "input",
              {
                type: "range",
                min: "20",
                max: "100",
                value: hologramOpacity,
                onChange: (e) => setHologramOpacity(Number(e.target.value)),
                className: "w-32 accent-cyan-400 cursor-pointer"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 458,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-xs text-cyan-300 w-8 text-right font-bold", children: [
              hologramOpacity,
              "%"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 466,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 456,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
          lineNumber: 445,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4", children: [
          /* @__PURE__ */ jsxDEV(
            TitaniumToggleSwitch,
            {
              label: "Zasilanie Emisji Hologramów",
              sublabel: "Załącza centralny emiter kwantowy i wiązki HUD",
              code: "SW-HOLO-PWR-01",
              checked: isHoloEmitterActive,
              onChange: setIsHoloEmitterActive
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 472,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            TitaniumToggleSwitch,
            {
              label: "Autoryzacja Ognia DEFCON 1",
              sublabel: "Podnieś osłonę, aby odryglować salwę spopielenia",
              code: "SW-DEFCON-ARM-02",
              hasSafetyCover: true,
              dangerLevel: "CRITICAL",
              checked: isDefconArmed,
              onChange: setIsDefconArmed
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 480,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl titanium-steel-surface border border-slate-600/60 shadow-xl flex items-center justify-between relative select-none", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "absolute top-1.5 left-1.5 milspec-rivet" }, void 0, false, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 491,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "absolute top-1.5 right-1.5 milspec-rivet" }, void 0, false, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 492,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-1.5 left-1.5 milspec-rivet" }, void 0, false, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 493,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-1.5 right-1.5 milspec-rivet" }, void 0, false, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 494,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "pl-3.5 pr-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-[9px] text-slate-400 uppercase tracking-widest bg-slate-900/80 px-1.5 py-0.5 rounded border border-slate-700/80", children: "ROT-AZIMUTH-03" }, void 0, false, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 497,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("h4", { className: "font-mono font-bold text-xs text-slate-100 tracking-wide mt-1", children: "Obrót Stołu Sztabowego" }, void 0, false, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 500,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-400 font-sans mt-0.5", children: [
                "Kąt azymutu projekcji: ",
                tableRotationAngle,
                "°"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                lineNumber: 503,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 496,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 pr-2", children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => setTableRotationAngle((a) => (a - 45 + 360) % 360),
                  className: "px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-mono font-bold text-slate-300 border border-slate-600 cursor-pointer",
                  children: "-45°"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 509,
                  columnNumber: 17
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => setTableRotationAngle((a) => (a + 45) % 360),
                  className: "px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-mono font-bold text-cyan-300 border border-slate-600 cursor-pointer",
                  children: "+45°"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
                  lineNumber: 515,
                  columnNumber: 17
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 508,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 490,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
          lineNumber: 471,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "mt-4 p-3 rounded-xl bg-black/90 border border-slate-800 font-mono text-xs text-slate-300 space-y-1", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-1.5 border-b border-slate-900 text-slate-500 text-[10px]", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "DZIENNIK ZDARZEŃ STOŁU DOWODZENIA (WAR ROOM AUDIT TRAIL)" }, void 0, false, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 528,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold", children: "100% OPERATIONAL" }, void 0, false, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 529,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 527,
            columnNumber: 13
          }, this),
          strikeLogs.map((log, idx) => /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-[11px]", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold", children: "»" }, void 0, false, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 533,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: idx === 0 ? "text-white font-bold" : "text-slate-400", children: log }, void 0, false, {
              fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
              lineNumber: 534,
              columnNumber: 17
            }, this)
          ] }, idx, true, {
            fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
            lineNumber: 532,
            columnNumber: 15
          }, this))
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
          lineNumber: 526,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
        lineNumber: 444,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
      lineNumber: 143,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/TacticalWarRoomHoloTable.tsx",
    lineNumber: 87,
    columnNumber: 5
  }, this);
};

