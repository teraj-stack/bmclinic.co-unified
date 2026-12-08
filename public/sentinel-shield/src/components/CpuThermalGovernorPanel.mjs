import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  Cpu,
  Flame,
  Snowflake,
  Activity,
  ShieldCheck,
  Sliders,
  TrendingDown,
  Thermometer,
  CheckCircle2
} from "/sentinel-shield/vendor/lucide-react.js";
import { cpuThermalGovernorEngine } from "/sentinel-shield/src/utils/cpuThermalGovernorEngine.mjs";
export const CpuThermalGovernorPanel = ({
  onNotify,
  isCompact = false
}) => {
  const [thermalState, setThermalState] = useState(() => cpuThermalGovernorEngine.getState());
  const [isCryoAnimating, setIsCryoAnimating] = useState(false);
  useEffect(() => {
    const unsub = cpuThermalGovernorEngine.subscribe((newState) => {
      setThermalState(newState);
    });
    return () => unsub();
  }, []);
  const handleCryoPulse = () => {
    setIsCryoAnimating(true);
    cpuThermalGovernorEngine.triggerCryoPulseCooldown("Ręczny Impuls Kriogeniczny Panelu Kontroli");
    if (onNotify) {
      onNotify("❄️ IMPULS KRIOGENICZNY: Zmniejszono temperaturę procesora o 25°C w ułamku sekundy!");
    }
    setTimeout(() => {
      setIsCryoAnimating(false);
    }, 1200);
  };
  const handleGovernorChange = (mode) => {
    cpuThermalGovernorEngine.setGovernorMode(mode);
    if (onNotify) {
      onNotify(`⚙️ Zmieniono profil zarządcy termicznego na: [${mode}]`);
    }
  };
  const handleSimulateMalwareHeatSpike = () => {
    cpuThermalGovernorEngine.simulateMalwareThermalSpike("Pętla Stealth Miner / CPU Burner");
    if (onNotify) {
      onNotify("🔥 Symulacja przeciążenia termicznego: Wykryto malware, strażnik automatycznie schłodził CPU!");
    }
  };
  const getTempColor = (temp) => {
    if (temp < 40) return { text: "text-cyan-400", bg: "bg-cyan-950/60", border: "border-cyan-500/40", bar: "bg-cyan-400" };
    if (temp < 60) return { text: "text-emerald-400", bg: "bg-emerald-950/60", border: "border-emerald-500/40", bar: "bg-emerald-400" };
    if (temp < 75) return { text: "text-yellow-400", bg: "bg-yellow-950/60", border: "border-yellow-500/40", bar: "bg-yellow-400" };
    if (temp < 88) return { text: "text-orange-400", bg: "bg-orange-950/60", border: "border-orange-500/40", bar: "bg-orange-400" };
    return { text: "text-rose-500", bg: "bg-rose-950/60", border: "border-rose-500/80", bar: "bg-rose-500" };
  };
  const currentTheme = getTempColor(thermalState.packageTempC);
  return /* @__PURE__ */ jsxDEV("div", { className: "w-full rounded-3xl bg-zinc-950/95 border-2 border-indigo-500/40 shadow-2xl p-4 sm:p-6 text-white space-y-6 relative overflow-hidden", children: [
    isCryoAnimating && /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-cyan-500/20 backdrop-blur-xs z-30 pointer-events-none flex items-center justify-center animate-in fade-in duration-200", children: /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-3xl bg-zinc-950/90 border-2 border-cyan-400 shadow-[0_0_30px_#06b6d4] flex items-center gap-3", children: [
      /* @__PURE__ */ jsxDEV(Snowflake, { className: "w-8 h-8 text-cyan-300 animate-spin" }, void 0, false, {
        fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
        lineNumber: 72,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-mono font-black text-white", children: "IMPULS KRIOGENICZNY AKTYWNY" }, void 0, false, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 74,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-mono text-cyan-300", children: "-24.5°C Zrzut Ciepła w 0 ms" }, void 0, false, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 75,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
        lineNumber: 73,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
      lineNumber: 71,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
      lineNumber: 70,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-zinc-800", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3.5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-900 via-cyan-950 to-zinc-950 border-2 border-indigo-400 flex items-center justify-center shadow-lg shadow-indigo-500/30 shrink-0", children: /* @__PURE__ */ jsxDEV(Cpu, { className: "w-6 h-6 text-indigo-300 animate-pulse" }, void 0, false, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 85,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 84,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("h2", { className: "text-base sm:text-lg font-black font-mono tracking-tight text-white uppercase flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { children: "Mechanizm Kontroli Temperatury CPU & SoC" }, void 0, false, {
              fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
              lineNumber: 90,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
              lineNumber: 89,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: `px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black border ${currentTheme.bg} ${currentTheme.border} ${currentTheme.text}`, children: thermalState.coolingStatus }, void 0, false, {
              fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
              lineNumber: 92,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-full text-[10px] font-mono border bg-zinc-900 border-zinc-700 text-zinc-300", children: [
              "Wentylator: ",
              thermalState.fanSpeedRpm,
              " RPM"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
              lineNumber: 95,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 88,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-zinc-400 mt-0.5", children: "Aktywny zarządca termiczny, ochrona przed throttlingiem i kryogeniczne schładzanie rdzeni podczas intensywnych walk z malware." }, void 0, false, {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 99,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 87,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
        lineNumber: 83,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleCryoPulse,
            className: "px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 via-teal-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white text-xs font-mono font-black uppercase flex items-center gap-2 border border-cyan-300 shadow-[0_0_15px_#06b6d4] active:scale-95 transition-all cursor-pointer",
            children: [
              /* @__PURE__ */ jsxDEV(Snowflake, { className: "w-4 h-4 text-cyan-200 animate-spin" }, void 0, false, {
                fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                lineNumber: 111,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Impuls Kriogeniczny (-25°C)" }, void 0, false, {
                fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                lineNumber: 112,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 107,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleSimulateMalwareHeatSpike,
            className: "px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-orange-500/40 text-orange-300 text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer",
            title: "Symuluj przeciążenie termiczne przez malware",
            children: [
              /* @__PURE__ */ jsxDEV(Flame, { className: "w-3.5 h-3.5 text-orange-400" }, void 0, false, {
                fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                lineNumber: 120,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Symuluj Atak Termiczny" }, void 0, false, {
                fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                lineNumber: 121,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 115,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
        lineNumber: 106,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
      lineNumber: 82,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Temperatura Pakietu CPU" }, void 0, false, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 129,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: `text-2xl font-black font-mono flex items-center gap-2 mt-0.5 ${currentTheme.text}`, children: [
          /* @__PURE__ */ jsxDEV(Thermometer, { className: "w-5 h-5" }, void 0, false, {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 131,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: [
            thermalState.packageTempC,
            "°C"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 132,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 130,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-zinc-400 font-mono mt-0.5", children: [
          "TjMax Limit: ",
          thermalState.tjMaxC,
          "°C"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 134,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
        lineNumber: 128,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Zapas Termiczny (Headroom)" }, void 0, false, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 138,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-emerald-400 flex items-center gap-2 mt-0.5", children: [
          /* @__PURE__ */ jsxDEV(TrendingDown, { className: "w-5 h-5 text-emerald-500" }, void 0, false, {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 140,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: [
            "+",
            thermalState.thermalHeadroomC,
            "°C"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 141,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 139,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-emerald-400 font-mono mt-0.5", children: "Bezpieczna rezerwa mocy" }, void 0, false, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 143,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
        lineNumber: 137,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Zablokowane Throttlingi" }, void 0, false, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 147,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-indigo-300 flex items-center gap-2 mt-0.5", children: [
          /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-5 h-5 text-indigo-400" }, void 0, false, {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 149,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: thermalState.totalThermalThrottlesPrevented }, void 0, false, {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 150,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 148,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-indigo-400 font-mono mt-0.5", children: "Ochrona VCore & Rdzeni" }, void 0, false, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 152,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
        lineNumber: 146,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Płyn Kriogeniczny" }, void 0, false, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 156,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-cyan-300 flex items-center gap-2 mt-0.5", children: [
          /* @__PURE__ */ jsxDEV(Snowflake, { className: "w-5 h-5 text-cyan-400" }, void 0, false, {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 158,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: [
            thermalState.cryoCoolantLevelPercent,
            "%"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 159,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 157,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-cyan-400 font-mono mt-0.5", children: "Zbiornik R-134a / Ciecz" }, void 0, false, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 161,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
        lineNumber: 155,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
      lineNumber: 127,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-2.5", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs font-mono", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-300 font-bold flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxDEV(Sliders, { className: "w-3.5 h-3.5 text-indigo-400" }, void 0, false, {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 169,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "PROFIL ZARZĄDCY TERMICZNEGO (THERMAL GOVERNOR):" }, void 0, false, {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 170,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 168,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => cpuThermalGovernorEngine.toggleAutoThermalDefense(),
            className: `text-[10px] font-mono px-2 py-0.5 rounded border transition-colors cursor-pointer ${thermalState.autoThermalDefenseActive ? "bg-emerald-950/80 text-emerald-300 border-emerald-500/40" : "bg-zinc-900 text-zinc-500 border-zinc-700"}`,
            children: [
              "Auto-Strażnik Przegrzania: ",
              thermalState.autoThermalDefenseActive ? "WŁĄCZONY" : "WYŁĄCZONY"
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 172,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
        lineNumber: 167,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-2", children: [
        { id: "CRYO_PURGE", label: "❄️ KRIOGENICZNY", desc: "Maks. chłodzenie (28-34°C)" },
        { id: "DYNAMIC_GOVERNOR", label: "⚡ INTELIGENTNY", desc: "Zbalansowany adaptacyjny" },
        { id: "COMBAT_TURBO", label: "🚀 BOJOWY TURBO", desc: "Maks. taktowanie z kompensacją" },
        { id: "SILENT_COOLED", label: "🌙 CICHY & CHŁODNY", desc: "Niski pobór energii" }
      ].map((item) => /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => handleGovernorChange(item.id),
          className: `p-2.5 rounded-xl text-left border transition-all cursor-pointer ${thermalState.governorMode === item.id ? "bg-indigo-950/80 text-white border-indigo-400 shadow-md shadow-indigo-950" : "bg-zinc-950/80 text-zinc-400 border-zinc-800 hover:border-zinc-700 hover:text-zinc-200"}`,
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-mono font-bold", children: item.label }, void 0, false, {
              fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
              lineNumber: 200,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-zinc-400 mt-0.5", children: item.desc }, void 0, false, {
              fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
              lineNumber: 201,
              columnNumber: 15
            }, this)
          ]
        },
        item.id,
        true,
        {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 191,
          columnNumber: 13
        },
        this
      )) }, void 0, false, {
        fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
        lineNumber: 184,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
      lineNumber: 166,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs font-mono", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-300 font-bold flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxDEV(Activity, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 211,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "TELEMETRIA RDZENI CPU, GPU & AKCELERATORA NPU:" }, void 0, false, {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 212,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 210,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400", children: "7 Bloków Obliczeniowych" }, void 0, false, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 214,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
        lineNumber: 209,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5", children: thermalState.cores.map((core) => {
        const coreColor = getTempColor(core.currentTempC);
        const loadPercent = Math.min(100, Math.max(0, core.currentTempC / thermalState.tjMaxC * 100));
        return /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: "p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex flex-col justify-between space-y-2 hover:border-zinc-700 transition-colors",
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-mono font-bold text-zinc-100", children: core.name }, void 0, false, {
                  fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                  lineNumber: 228,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: `text-[10px] font-mono font-bold ${coreColor.text}`, children: [
                  core.currentTempC,
                  "°C"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                  lineNumber: 229,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                lineNumber: 227,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "w-full h-2 rounded-full bg-zinc-950 overflow-hidden border border-zinc-800", children: /* @__PURE__ */ jsxDEV(
                "div",
                {
                  className: `h-full transition-all duration-500 ${coreColor.bar}`,
                  style: { width: `${loadPercent}%` }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                  lineNumber: 236,
                  columnNumber: 19
                },
                this
              ) }, void 0, false, {
                fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                lineNumber: 235,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-[10px] font-mono text-zinc-400", children: [
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Taktowanie: ",
                  core.currentClockGhz,
                  " GHz"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                  lineNumber: 243,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Napięcie: ",
                  core.voltageV,
                  " V"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                  lineNumber: 244,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: core.throttlingActive ? "text-rose-400 font-bold" : "text-emerald-400", children: core.throttlingActive ? "THROTTLE" : "NORMAL" }, void 0, false, {
                  fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                  lineNumber: 245,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                lineNumber: 242,
                columnNumber: 17
              }, this)
            ]
          },
          core.coreId,
          true,
          {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 223,
            columnNumber: 15
          },
          this
        );
      }) }, void 0, false, {
        fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
        lineNumber: 217,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
      lineNumber: 208,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2 font-mono text-xs", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-300 font-bold flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 259,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "HISTORIA ZDARZEŃ TERMICZNYCH I SCHŁADZANIA CPU" }, void 0, false, {
            fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
            lineNumber: 260,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 258,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400", children: "Autonomiczny strażnik temperatury" }, void 0, false, {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 262,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
        lineNumber: 257,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "max-h-36 overflow-y-auto space-y-1.5 pr-1 text-[11px]", children: thermalState.recentLogs.map((log) => /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: "p-2 rounded-xl bg-zinc-950/80 border border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 hover:border-zinc-700",
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold", children: [
                "[",
                log.eventType,
                "]"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                lineNumber: 272,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-200", children: log.actionTaken }, void 0, false, {
                fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                lineNumber: 273,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
              lineNumber: 271,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 shrink-0 text-[10px] text-zinc-400", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-orange-400", children: [
                log.temperatureBeforeC,
                "°C"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                lineNumber: 276,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "➔" }, void 0, false, {
                fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                lineNumber: 277,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold", children: [
                log.temperatureAfterC,
                "°C"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                lineNumber: 278,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-500", children: log.timestamp }, void 0, false, {
                fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
                lineNumber: 279,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
              lineNumber: 275,
              columnNumber: 15
            }, this)
          ]
        },
        log.id,
        true,
        {
          fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
          lineNumber: 267,
          columnNumber: 13
        },
        this
      )) }, void 0, false, {
        fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
        lineNumber: 265,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
      lineNumber: 256,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/CpuThermalGovernorPanel.tsx",
    lineNumber: 66,
    columnNumber: 5
  }, this);
};

