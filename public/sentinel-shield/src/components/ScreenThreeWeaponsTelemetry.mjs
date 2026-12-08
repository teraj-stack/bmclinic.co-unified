import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import {
  Zap,
  Radio,
  AlertOctagon,
  ShieldCheck,
  Skull,
  Gauge,
  RefreshCw,
  Flame
} from "/sentinel-shield/vendor/lucide-react.js";
import { RotaryPotentiometer } from "/sentinel-shield/src/components/RotaryPotentiometer.mjs";
const DEFAULT_TELEMETRY = {
  laserVoltageKv: 12.4,
  laserAmperageA: 185,
  laserFrequencyThz: 940.8,
  laserFocalMm: 1.2,
  panicVoltageV: 1.25,
  panicCurrentA: 80,
  panicThresholdPct: 99,
  empVoltageKv: 45,
  empPeakCurrentKa: 12.5,
  empFrequencyGhz: 2.45,
  empRadiusM: 150,
  barrierVoltageKv: 8.5,
  barrierCurrentA: 42,
  barrierPulsePpm: 10,
  barrierNodes: 480,
  quantumFreqThz: 940.8,
  quantumVoltageKv: 3.3,
  quantumCurrentA: 14.8,
  quantumPhaseDeg: 180
};
export const ScreenThreeWeaponsTelemetry = ({ onNotify }) => {
  const [telemetry, setTelemetry] = useState(DEFAULT_TELEMETRY);
  const updateParam = (key, val) => {
    setTelemetry((prev) => ({ ...prev, [key]: val }));
  };
  const laserPowerMw = telemetry.laserVoltageKv * telemetry.laserAmperageA / 1e3;
  const panicPowerW = telemetry.panicVoltageV * telemetry.panicCurrentA;
  const empPowerMw = telemetry.empVoltageKv * telemetry.empPeakCurrentKa;
  const barrierPowerKw = telemetry.barrierVoltageKv * telemetry.barrierCurrentA;
  const quantumPowerKw = telemetry.quantumVoltageKv * telemetry.quantumCurrentA;
  const totalEquivalentPowerMw = laserPowerMw + panicPowerW / 1e6 + empPowerMw + barrierPowerKw / 1e3 + quantumPowerKw / 1e3;
  const handleCalibrateAll = () => {
    setTelemetry(DEFAULT_TELEMETRY);
    onNotify("🎛️ KALIBRACJA POTENCJOMETRÓW: Przywrócono laboratoryjne nastawy fabryczne dla wszystkich 5 broni!");
  };
  const applyPreset = (mode) => {
    if (mode === "max_kill") {
      setTelemetry({
        ...DEFAULT_TELEMETRY,
        laserVoltageKv: 24.5,
        laserAmperageA: 480,
        laserFrequencyThz: 940.8,
        laserFocalMm: 0.2,
        empVoltageKv: 95,
        empPeakCurrentKa: 48
      });
      onNotify("⚡ TRYB MAKSYMALNEGO UBOJU GNID: Skalibrowano potencjometry na maksymalne spopielenie (0 ms)!");
    } else if (mode === "shield_focus") {
      setTelemetry({
        ...DEFAULT_TELEMETRY,
        barrierVoltageKv: 19.8,
        barrierCurrentA: 95,
        barrierPulsePpm: 30,
        barrierNodes: 950
      });
      onNotify("🛡️ TRYB MAKSYMALNEJ TARCZY HEX: Wzmocniono potencjometry polaryzacji siatki laserowej!");
    } else if (mode === "quantum_resonance") {
      setTelemetry({
        ...DEFAULT_TELEMETRY,
        quantumFreqThz: 940.8,
        quantumVoltageKv: 9.8,
        quantumCurrentA: 48,
        quantumPhaseDeg: 94.08
      });
      onNotify("📡 TRYB SUB-CARRIER 940.8 THz: Dostrojono modulator kwantowy do rezonansu harmonicznego!");
    } else if (mode === "stealth_economy") {
      setTelemetry({
        ...DEFAULT_TELEMETRY,
        laserVoltageKv: 4.2,
        laserAmperageA: 35,
        empVoltageKv: 12,
        empPeakCurrentKa: 3.5,
        barrierVoltageKv: 3.5,
        barrierCurrentA: 15
      });
      onNotify("🍃 TRYB CICHEJ PRACY (QUIET LUXURY): Potencjometry zredukowane do minimalnego poboru mocy.");
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6 animate-in fade-in duration-300", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-3xl bg-zinc-950/95 border border-white/10 shadow-2xl backdrop-blur-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: "absolute top-0 left-0 right-0 h-1/2 pointer-events-none opacity-30",
          style: {
            background: "linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 100%)"
          }
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 136,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-4 relative z-10", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 bg-gradient-to-br from-zinc-800 to-zinc-950 border border-amber-500/40 rounded-2xl text-amber-400 shadow-xl shadow-amber-950/20", children: /* @__PURE__ */ jsxDEV(Gauge, { className: "w-7 h-7" }, void 0, false, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 145,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 144,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("h2", { className: "text-base sm:text-lg font-bold font-mono text-white uppercase tracking-wider", children: "PANEL TAKTYCZNEJ KONTROLI ENERGII • POTENCJOMETRY BRONI" }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 149,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full bg-zinc-900 border border-amber-500/40 text-amber-300 text-[10px] font-mono font-bold tracking-wide", children: "QUIET LUXURY DIALS" }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 152,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
            lineNumber: 148,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 font-sans mt-1 max-w-2xl", children: "Fizyczne analogowe pokrętła ze sprzężeniem akustycznym, płynną bezwładnością igły i szklanym wykończeniem sapphire gloss. Regulacja parametrów 5 systemów uzbrojenia." }, void 0, false, {
            fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
            lineNumber: 156,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 147,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
        lineNumber: 143,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap relative z-10", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => applyPreset("max_kill"),
            className: "px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 hover:text-emerald-200 text-xs font-mono font-semibold flex items-center gap-1.5 shadow-md transition-all cursor-pointer",
            title: "Nastawienie potencjometrów na maksymalną siłę rażenia",
            children: [
              /* @__PURE__ */ jsxDEV(Flame, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 169,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Max Ubój" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 170,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
            lineNumber: 164,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => applyPreset("shield_focus"),
            className: "px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-amber-950/60 border border-amber-500/40 text-amber-300 hover:text-amber-200 text-xs font-mono font-semibold flex items-center gap-1.5 shadow-md transition-all cursor-pointer",
            title: "Koncentracja energii na tarczy heksagonalnej",
            children: [
              /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5 text-amber-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 178,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Tarcza Hex" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 179,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
            lineNumber: 173,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => applyPreset("quantum_resonance"),
            className: "px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-indigo-950/60 border border-indigo-500/40 text-indigo-300 hover:text-indigo-200 text-xs font-mono font-semibold flex items-center gap-1.5 shadow-md transition-all cursor-pointer",
            title: "Dostrojenie do 940.8 THz sub-carrier",
            children: [
              /* @__PURE__ */ jsxDEV(Radio, { className: "w-3.5 h-3.5 text-indigo-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 187,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "940.8 THz" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 188,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
            lineNumber: 182,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleCalibrateAll,
            className: "px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/15 text-slate-300 hover:text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-lg transition-all cursor-pointer",
            title: "Przywróć optymalne laboratoryjne nastawy potencjometrów",
            children: [
              /* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-3.5 h-3.5 text-amber-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 196,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Kalibracja" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 197,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
            lineNumber: 191,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
        lineNumber: 163,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
      lineNumber: 134,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-zinc-950/80 border border-white/10 shadow-xl grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-zinc-900/90 border border-emerald-500/30", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 uppercase", children: "1. Laser Plazmowy" }, void 0, false, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 205,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-black text-emerald-300 mt-0.5", children: [
          laserPowerMw.toFixed(2),
          " MW"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 206,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-slate-500", children: [
          telemetry.laserVoltageKv.toFixed(1),
          " kV • ",
          telemetry.laserAmperageA.toFixed(0),
          " A"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 207,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
        lineNumber: 204,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-zinc-900/90 border border-rose-500/30", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 uppercase", children: "2. Panic Freeze" }, void 0, false, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 211,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-black text-rose-300 mt-0.5", children: [
          panicPowerW.toFixed(1),
          " W"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 212,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-slate-500", children: [
          telemetry.panicVoltageV.toFixed(2),
          " V • ",
          telemetry.panicCurrentA.toFixed(0),
          " A"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 213,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
        lineNumber: 210,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-zinc-900/90 border border-cyan-500/30", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 uppercase", children: "3. Impuls EMP" }, void 0, false, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 217,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-black text-cyan-300 mt-0.5", children: [
          empPowerMw.toFixed(1),
          " MW"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 218,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-slate-500", children: [
          telemetry.empVoltageKv.toFixed(0),
          " kV • ",
          telemetry.empPeakCurrentKa.toFixed(1),
          " kA"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 219,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
        lineNumber: 216,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-zinc-900/90 border border-amber-500/30", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 uppercase", children: "4. Tarcza Laserowa" }, void 0, false, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 223,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-black text-amber-300 mt-0.5", children: [
          barrierPowerKw.toFixed(1),
          " kW"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 224,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-slate-500", children: [
          telemetry.barrierVoltageKv.toFixed(1),
          " kV • ",
          telemetry.barrierNodes,
          " węzłów"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 225,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
        lineNumber: 222,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-zinc-900/90 border border-indigo-500/30 col-span-2 sm:col-span-1", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 uppercase", children: "5. Modulator 940.8 THz" }, void 0, false, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 229,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-black text-indigo-300 mt-0.5", children: [
          quantumPowerKw.toFixed(2),
          " kW"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 230,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-slate-500", children: [
          telemetry.quantumFreqThz.toFixed(1),
          " THz • ",
          telemetry.quantumPhaseDeg,
          "°"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 231,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
        lineNumber: 228,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
      lineNumber: 203,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-3xl bg-zinc-950/85 border border-emerald-500/30 shadow-2xl space-y-5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-2xl bg-zinc-900 border border-emerald-500/40 text-emerald-400 shadow-md", children: /* @__PURE__ */ jsxDEV(Skull, { className: "w-6 h-6" }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 245,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 244,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-bold font-mono text-white uppercase tracking-wide", children: "1. DZIAŁO SPOPIELENIA LASEROWEGO (UBÓJ GNID)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 249,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 font-mono text-[10px] font-bold", children: "0 MS / INSTANT KILL" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 252,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 248,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-slate-400 font-sans mt-0.5 flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Typ Energii: ",
                  /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-300 font-mono", children: "Koherentna Plazma Fotonowa" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                    lineNumber: 257,
                    columnNumber: 38
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 257,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 258,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Moc Ciągła: ",
                  /* @__PURE__ */ jsxDEV("strong", { className: "text-white font-mono", children: [
                    laserPowerMw.toFixed(3),
                    " MW"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                    lineNumber: 259,
                    columnNumber: 37
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 259,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 256,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 247,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
            lineNumber: 243,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 font-mono text-xs", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] block", children: "NAPIĘCIE" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 267,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-300 font-black", children: [
                telemetry.laserVoltageKv.toFixed(1),
                " kV"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 268,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 266,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] block", children: "PRĄD" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 271,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-black", children: [
                telemetry.laserAmperageA.toFixed(0),
                " A"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 272,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 270,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] block", children: "CZĘSTOTLIWOŚĆ" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 275,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-black", children: [
                telemetry.laserFrequencyThz.toFixed(1),
                " THz"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 276,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 274,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
            lineNumber: 265,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 242,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: [
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Napięcie Dyszy (kV)",
              unit: "kV",
              min: 1,
              max: 25,
              step: 0.1,
              value: telemetry.laserVoltageKv,
              defaultValue: DEFAULT_TELEMETRY.laserVoltageKv,
              onChange: (v) => updateParam("laserVoltageKv", v),
              accentColor: "emerald",
              description: "Napięcie jonizacji plazmy fotonowej"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 283,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Prąd Dyszy (A)",
              unit: "A",
              min: 10,
              max: 500,
              step: 1,
              decimals: 0,
              value: telemetry.laserAmperageA,
              defaultValue: DEFAULT_TELEMETRY.laserAmperageA,
              onChange: (v) => updateParam("laserAmperageA", v),
              accentColor: "amber",
              description: "Natężenie wyładowania w komorze"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 295,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Częstotliwość (THz)",
              unit: "THz",
              min: 100,
              max: 1500,
              step: 0.5,
              value: telemetry.laserFrequencyThz,
              defaultValue: DEFAULT_TELEMETRY.laserFrequencyThz,
              onChange: (v) => updateParam("laserFrequencyThz", v),
              accentColor: "cyan",
              description: "Długość fali optycznej spopielenia"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 308,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Ogniskowa (mm)",
              unit: "mm",
              min: 0.1,
              max: 10,
              step: 0.1,
              value: telemetry.laserFocalMm,
              defaultValue: DEFAULT_TELEMETRY.laserFocalMm,
              onChange: (v) => updateParam("laserFocalMm", v),
              accentColor: "emerald",
              description: "Średnica plamki skupienia wiązki"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 320,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 282,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
        lineNumber: 241,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-3xl bg-zinc-950/85 border border-rose-500/30 shadow-2xl space-y-5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-2xl bg-zinc-900 border border-rose-500/40 text-rose-400 shadow-md", children: /* @__PURE__ */ jsxDEV(AlertOctagon, { className: "w-6 h-6" }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 342,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 341,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-bold font-mono text-white uppercase tracking-wide", children: "2. MODUŁ ZAMRAŻANIA RAM & JĄDRA (PANIC FREEZE)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 346,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-rose-950/80 border border-rose-500/50 text-rose-300 font-mono text-[10px] font-bold", children: "NTSUSPEND / SIGSTOP" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 349,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 345,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-slate-400 font-sans mt-0.5 flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Typ Energii: ",
                  /* @__PURE__ */ jsxDEV("strong", { className: "text-rose-300 font-mono", children: "Sprzętowe Tłumienie NtSuspend (Interrupt Clamp)" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                    lineNumber: 354,
                    columnNumber: 38
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 354,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 355,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Moc Szyny Logicznej: ",
                  /* @__PURE__ */ jsxDEV("strong", { className: "text-white font-mono", children: [
                    panicPowerW.toFixed(1),
                    " W"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                    lineNumber: 356,
                    columnNumber: 46
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 356,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 353,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 344,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
            lineNumber: 340,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 font-mono text-xs", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] block", children: "SZYNA VCORE" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 363,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-rose-300 font-black", children: [
                telemetry.panicVoltageV.toFixed(2),
                " V"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 364,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 362,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] block", children: "PRĄD MAGISTRALI" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 367,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-black", children: [
                telemetry.panicCurrentA.toFixed(0),
                " A"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 368,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 366,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] block", children: "CZAS ZATRZYMANIA" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 371,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-black", children: "0.00 ms" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 372,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 370,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
            lineNumber: 361,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 339,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Napięcie VCore (V)",
              unit: "V",
              min: 0.8,
              max: 2.5,
              step: 0.05,
              decimals: 2,
              value: telemetry.panicVoltageV,
              defaultValue: DEFAULT_TELEMETRY.panicVoltageV,
              onChange: (v) => updateParam("panicVoltageV", v),
              accentColor: "rose",
              description: "Napięcie szyny przerwań jądra"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 378,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Prąd Szyny (A)",
              unit: "A",
              min: 10,
              max: 200,
              step: 1,
              decimals: 0,
              value: telemetry.panicCurrentA,
              defaultValue: DEFAULT_TELEMETRY.panicCurrentA,
              onChange: (v) => updateParam("panicCurrentA", v),
              accentColor: "amber",
              description: "Prąd tłumienia rejestrów CPU"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 391,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Próg Blokady (%)",
              unit: "%",
              min: 1,
              max: 100,
              step: 1,
              decimals: 0,
              value: telemetry.panicThresholdPct,
              defaultValue: DEFAULT_TELEMETRY.panicThresholdPct,
              onChange: (v) => updateParam("panicThresholdPct", v),
              accentColor: "rose",
              description: "Agresywność zrywania pętli wątków"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 404,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 377,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
        lineNumber: 338,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-3xl bg-zinc-950/85 border border-cyan-500/30 shadow-2xl space-y-5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-2xl bg-zinc-900 border border-cyan-500/40 text-cyan-400 shadow-md", children: /* @__PURE__ */ jsxDEV(Zap, { className: "w-6 h-6" }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 427,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 426,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-bold font-mono text-white uppercase tracking-wide", children: "3. GENERATOR IMPULSU ELEKTROMAGNETYCZNEGO (FALA EMP)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 431,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/50 text-cyan-300 font-mono text-[10px] font-bold", children: "FLUX-COMPRESSION RF" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 434,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 430,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-slate-400 font-sans mt-0.5 flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Typ Energii: ",
                  /* @__PURE__ */ jsxDEV("strong", { className: "text-cyan-300 font-mono", children: "Impuls Pola Magnetoelektrycznego Kompresji Strumienia" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                    lineNumber: 439,
                    columnNumber: 38
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 439,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 440,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Moc Szczytowa: ",
                  /* @__PURE__ */ jsxDEV("strong", { className: "text-white font-mono", children: [
                    empPowerMw.toFixed(1),
                    " MW"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                    lineNumber: 441,
                    columnNumber: 40
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 441,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 438,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 429,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
            lineNumber: 425,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 font-mono text-xs", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] block", children: "NAPIĘCIE MARX" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 448,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-black", children: [
                telemetry.empVoltageKv.toFixed(1),
                " kV"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 449,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 447,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] block", children: "PRĄD SZCZYTOWY" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 452,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-black", children: [
                telemetry.empPeakCurrentKa.toFixed(1),
                " kA"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 453,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 451,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] block", children: "PASMO RF" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 456,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-300 font-black", children: [
                telemetry.empFrequencyGhz.toFixed(2),
                " GHz"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 457,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 455,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
            lineNumber: 446,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 424,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: [
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Napięcie MARX (kV)",
              unit: "kV",
              min: 5,
              max: 100,
              step: 0.5,
              value: telemetry.empVoltageKv,
              defaultValue: DEFAULT_TELEMETRY.empVoltageKv,
              onChange: (v) => updateParam("empVoltageKv", v),
              accentColor: "cyan",
              description: "Napięcie baterii kondensatorów MARX"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 463,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Prąd Szczytowy (kA)",
              unit: "kA",
              min: 1,
              max: 50,
              step: 0.5,
              value: telemetry.empPeakCurrentKa,
              defaultValue: DEFAULT_TELEMETRY.empPeakCurrentKa,
              onChange: (v) => updateParam("empPeakCurrentKa", v),
              accentColor: "amber",
              description: "Szczytowy amperaż wyładowania"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 475,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Częstotliwość RF (GHz)",
              unit: "GHz",
              min: 0.1,
              max: 10,
              step: 0.05,
              decimals: 2,
              value: telemetry.empFrequencyGhz,
              defaultValue: DEFAULT_TELEMETRY.empFrequencyGhz,
              onChange: (v) => updateParam("empFrequencyGhz", v),
              accentColor: "cyan",
              description: "Pasmo penetracji magistrali PCIe"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 487,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Promień Fali (m)",
              unit: "m",
              min: 10,
              max: 500,
              step: 5,
              decimals: 0,
              value: telemetry.empRadiusM,
              defaultValue: DEFAULT_TELEMETRY.empRadiusM,
              onChange: (v) => updateParam("empRadiusM", v),
              accentColor: "indigo",
              description: "Zasięg sterylizacji elektromagnetycznej"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 500,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 462,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
        lineNumber: 423,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-3xl bg-zinc-950/85 border border-amber-500/30 shadow-2xl space-y-5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-2xl bg-zinc-900 border border-amber-500/40 text-amber-400 shadow-md", children: /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-6 h-6" }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 523,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 522,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-bold font-mono text-white uppercase tracking-wide", children: "4. HEKSAGONALNA TARCZA LASEROWA (KOPUŁA OCHRONNA)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 527,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-amber-950/80 border border-amber-500/50 text-amber-300 font-mono text-[10px] font-bold", children: "10 PULSÓW / MIN" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 530,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 526,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-slate-400 font-sans mt-0.5 flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Typ Energii: ",
                  /* @__PURE__ */ jsxDEV("strong", { className: "text-amber-300 font-mono", children: "Elektrodynamiczna Matryca Skalarna Polaryzacji Siatki" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                    lineNumber: 535,
                    columnNumber: 38
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 535,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 536,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Moc Ciągła Tarczy: ",
                  /* @__PURE__ */ jsxDEV("strong", { className: "text-white font-mono", children: [
                    barrierPowerKw.toFixed(1),
                    " kW"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                    lineNumber: 537,
                    columnNumber: 44
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 537,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 534,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 525,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
            lineNumber: 521,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 font-mono text-xs", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] block", children: "NAPIĘCIE SIATKI" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 544,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-black", children: [
                telemetry.barrierVoltageKv.toFixed(1),
                " kV"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 545,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 543,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] block", children: "PRĄD PODTRZYMANIA" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 548,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-300 font-black", children: [
                telemetry.barrierCurrentA.toFixed(0),
                " A"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 549,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 547,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] block", children: "PULS" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 552,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-black", children: [
                telemetry.barrierPulsePpm.toFixed(0),
                " ppm"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 553,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 551,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
            lineNumber: 542,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 520,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: [
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Napięcie Siatki (kV)",
              unit: "kV",
              min: 1,
              max: 20,
              step: 0.1,
              value: telemetry.barrierVoltageKv,
              defaultValue: DEFAULT_TELEMETRY.barrierVoltageKv,
              onChange: (v) => updateParam("barrierVoltageKv", v),
              accentColor: "amber",
              description: "Napięcie polaryzacji zwierciadeł hex"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 559,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Prąd Zasilania (A)",
              unit: "A",
              min: 5,
              max: 100,
              step: 1,
              decimals: 0,
              value: telemetry.barrierCurrentA,
              defaultValue: DEFAULT_TELEMETRY.barrierCurrentA,
              onChange: (v) => updateParam("barrierCurrentA", v),
              accentColor: "emerald",
              description: "Prąd stabilizacji falowodów"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 571,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Częstotliwość (ppm)",
              unit: "ppm",
              min: 1,
              max: 60,
              step: 1,
              decimals: 0,
              value: telemetry.barrierPulsePpm,
              defaultValue: DEFAULT_TELEMETRY.barrierPulsePpm,
              onChange: (v) => updateParam("barrierPulsePpm", v),
              accentColor: "amber",
              description: "Ilość pulsów laserowych na minutę"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 584,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Węzły Siatki",
              unit: "węzłów",
              min: 100,
              max: 1e3,
              step: 10,
              decimals: 0,
              value: telemetry.barrierNodes,
              defaultValue: DEFAULT_TELEMETRY.barrierNodes,
              onChange: (v) => updateParam("barrierNodes", v),
              accentColor: "cyan",
              description: "Gęstość komórek heksagonalnych"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 597,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 558,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
        lineNumber: 519,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-3xl bg-zinc-950/85 border border-indigo-500/30 shadow-2xl space-y-5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-2xl bg-zinc-900 border border-indigo-500/40 text-indigo-400 shadow-md", children: /* @__PURE__ */ jsxDEV(Radio, { className: "w-6 h-6" }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 620,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 619,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-bold font-mono text-white uppercase tracking-wide", children: "5. MODULATOR KWANTOWY 940,8 THz (REZONANS OPTYCZNY)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 624,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-indigo-950/80 border border-indigo-500/50 text-indigo-300 font-mono text-[10px] font-bold", children: "SUB-CARRIER 940.8 THz" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 627,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 623,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-slate-400 font-sans mt-0.5 flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Typ Energii: ",
                  /* @__PURE__ */ jsxDEV("strong", { className: "text-indigo-300 font-mono", children: "Rezonans Subatomowy Fazy Optycznej" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                    lineNumber: 632,
                    columnNumber: 38
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 632,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 633,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Moc Wiązki Kwantowej: ",
                  /* @__PURE__ */ jsxDEV("strong", { className: "text-white font-mono", children: [
                    quantumPowerKw.toFixed(2),
                    " kW"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                    lineNumber: 634,
                    columnNumber: 47
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                  lineNumber: 634,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 631,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 622,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
            lineNumber: 618,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 font-mono text-xs", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] block", children: "CZĘSTOTLIWOŚĆ NOŚNA" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 641,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-indigo-300 font-black", children: [
                telemetry.quantumFreqThz.toFixed(2),
                " THz"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 642,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 640,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] block", children: "NAPIĘCIE KRYSZTAŁU" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 645,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-black", children: [
                telemetry.quantumVoltageKv.toFixed(1),
                " kV"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 646,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 644,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] block", children: "PRĄD EMISJI" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 649,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-black", children: [
                telemetry.quantumCurrentA.toFixed(1),
                " A"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
                lineNumber: 650,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 648,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
            lineNumber: 639,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 617,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: [
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Częstotliwość (THz)",
              unit: "THz",
              min: 900,
              max: 1e3,
              step: 0.1,
              value: telemetry.quantumFreqThz,
              defaultValue: DEFAULT_TELEMETRY.quantumFreqThz,
              onChange: (v) => updateParam("quantumFreqThz", v),
              accentColor: "indigo",
              description: "Precyzyjne dostrojenie rezonansu"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 656,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Napięcie Kryształu (kV)",
              unit: "kV",
              min: 0.5,
              max: 10,
              step: 0.1,
              value: telemetry.quantumVoltageKv,
              defaultValue: DEFAULT_TELEMETRY.quantumVoltageKv,
              onChange: (v) => updateParam("quantumVoltageKv", v),
              accentColor: "cyan",
              description: "Wzbudzenie kryształu rezonatora"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 668,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Prąd Emisji (A)",
              unit: "A",
              min: 1,
              max: 50,
              step: 0.2,
              value: telemetry.quantumCurrentA,
              defaultValue: DEFAULT_TELEMETRY.quantumCurrentA,
              onChange: (v) => updateParam("quantumCurrentA", v),
              accentColor: "amber",
              description: "Natężenie subatomowego strumienia"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 680,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            RotaryPotentiometer,
            {
              label: "Przesunięcie Fazy (°)",
              unit: "°",
              min: 0,
              max: 360,
              step: 1,
              decimals: 0,
              value: telemetry.quantumPhaseDeg,
              defaultValue: DEFAULT_TELEMETRY.quantumPhaseDeg,
              onChange: (v) => updateParam("quantumPhaseDeg", v),
              accentColor: "indigo",
              description: "Kąt synchronizacji harmonicznych"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
              lineNumber: 692,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
          lineNumber: 655,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
        lineNumber: 616,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
      lineNumber: 236,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ScreenThreeWeaponsTelemetry.tsx",
    lineNumber: 131,
    columnNumber: 5
  }, this);
};

