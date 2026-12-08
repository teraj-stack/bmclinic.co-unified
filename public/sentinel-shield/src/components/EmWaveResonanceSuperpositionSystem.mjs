import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  Waves,
  Radio,
  Shield,
  Zap,
  Activity,
  Sliders,
  Play,
  Pause
} from "/sentinel-shield/vendor/lucide-react.js";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "/sentinel-shield/vendor/recharts.js";
import { emWaveResonanceEngine } from "/sentinel-shield/src/utils/emWaveResonanceEngine.mjs";
export const EmWaveResonanceSuperpositionSystem = ({
  onNotify
}) => {
  const [engineState, setEngineState] = useState(() => emWaveResonanceEngine.getState());
  const [selectedNodeId, setSelectedNodeId] = useState("ALL");
  const [selectedDisplayParam, setSelectedDisplayParam] = useState("E_FIELD");
  useEffect(() => {
    const unsub = emWaveResonanceEngine.subscribe((s) => {
      setEngineState(s);
    });
    return () => unsub();
  }, []);
  const handleToggleStreaming = () => {
    emWaveResonanceEngine.toggleStreaming();
    if (onNotify) {
      onNotify(engineState.isStreaming ? "⏸️ Zatrzymano próbkowanie fal EM" : "▶️ Wznowiono ciągły oscyloskop fal EM");
    }
  };
  const handleToggleGlobalAntiPhase = () => {
    emWaveResonanceEngine.toggleGlobalAntiPhaseSuppression();
    const nextState = !engineState.antiPhaseHarmonicSuppressionActive;
    if (onNotify) {
      onNotify(nextState ? "🛡️ Aktywne znoszenie rezonansu (180° Anti-Phase) włączone – harmoniczne wytłumione!" : "⚠️ Znoszenie przeciwfazą wyłączone – fale ulegają nakładaniu (superpozycji).");
    }
  };
  const handleInjectSuperpositionPulse = () => {
    emWaveResonanceEngine.injectTestSuperpositionPulse();
    if (onNotify) {
      onNotify("⚡ Wstrzyknięto impuls testowy superpozycji fal (nakładanie i badanie zbieżności energii)");
    }
  };
  const selectedNode = engineState.nodes.find((n) => n.id === selectedNodeId);
  return /* @__PURE__ */ jsxDEV("div", { className: "w-full space-y-6 text-white", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "rounded-3xl bg-zinc-950/95 border-2 border-indigo-500/40 p-5 sm:p-6 shadow-2xl space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-zinc-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3.5", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-950 via-purple-950 to-zinc-950 border-2 border-indigo-400 flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0", children: /* @__PURE__ */ jsxDEV(Waves, { className: "w-6 h-6 text-indigo-300 animate-pulse" }, void 0, false, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 74,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 73,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxDEV("h2", { className: "text-base sm:text-lg font-black font-mono tracking-tight text-white uppercase flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { children: "SYSTEMY FAL ELEKTROMAGNETYCZNYCH, SUPERPOZYCJI & ZNOSZENIA REZONANSU" }, void 0, false, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 79,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 78,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black border bg-indigo-950/80 border-indigo-500 text-indigo-300", children: "ANTI-PHASE 180° CANCELLATION" }, void 0, false, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 81,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-full text-[10px] font-mono border bg-purple-950/60 border-purple-500/40 text-purple-300", children: [
                engineState.nodes.length,
                " Odbiorników EM"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 84,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 77,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-zinc-400 mt-0.5", children: "Precyzyjny odczyt wektorów Poyntinga (S = E x H), pól E i B, kątów fazowych Δφ, współczynnika SWR oraz aktywne tłumienie rezonansów w przeciwfazie 180°." }, void 0, false, {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 88,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 76,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
          lineNumber: 72,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleToggleStreaming,
              className: `px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 border transition-all cursor-pointer shadow-lg ${engineState.isStreaming ? "bg-emerald-950 text-emerald-200 border-emerald-500" : "bg-amber-950 text-amber-200 border-amber-500"}`,
              children: [
                engineState.isStreaming ? /* @__PURE__ */ jsxDEV(Pause, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                  lineNumber: 104,
                  columnNumber: 42
                }, this) : /* @__PURE__ */ jsxDEV(Play, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                  lineNumber: 104,
                  columnNumber: 78
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: engineState.isStreaming ? "Zatrzymaj Oscyloskop" : "Wznów Próbkowanie" }, void 0, false, {
                  fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                  lineNumber: 105,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 96,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleToggleGlobalAntiPhase,
              className: `px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 border transition-all cursor-pointer shadow-lg ${engineState.antiPhaseHarmonicSuppressionActive ? "bg-indigo-900 hover:bg-indigo-800 text-indigo-100 border-indigo-400 shadow-indigo-950/50" : "bg-rose-950 hover:bg-rose-900 text-rose-200 border-rose-500"}`,
              children: [
                /* @__PURE__ */ jsxDEV(Shield, { className: "w-3.5 h-3.5 text-indigo-300" }, void 0, false, {
                  fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                  lineNumber: 116,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: engineState.antiPhaseHarmonicSuppressionActive ? "Znoszenie Rezonansu: AKTYWNE" : "Znoszenie: WYŁĄCZONE" }, void 0, false, {
                  fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                  lineNumber: 117,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 108,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleInjectSuperpositionPulse,
              className: "px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-amber-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                  lineNumber: 124,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Test Superpozycji (Nakładanie)" }, void 0, false, {
                  fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                  lineNumber: 125,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 120,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
          lineNumber: 95,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
        lineNumber: 71,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-indigo-500/30", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Wzmocnienie Nakładania Fal" }, void 0, false, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 133,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-indigo-300 flex items-center gap-1.5 mt-0.5", children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-5 h-5 text-indigo-400" }, void 0, false, {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 135,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "+",
              engineState.summary.constructiveAmplificationPercent,
              "%"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 136,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 134,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-zinc-400 font-mono mt-0.5", children: "Interferencja konstruktywna w fazie" }, void 0, false, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 138,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
          lineNumber: 132,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-cyan-500/30", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Tłumienie Znoszenia Rezonansu" }, void 0, false, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 142,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-cyan-300 flex items-center gap-1.5 mt-0.5", children: [
            /* @__PURE__ */ jsxDEV(Shield, { className: "w-5 h-5 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 144,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              engineState.summary.destructiveCancellationRatioDb,
              " dB"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 145,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 143,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-emerald-400 font-mono mt-0.5", children: "Przeciwfaza 180° tłumi składowe pasożytnicze" }, void 0, false, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 147,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
          lineNumber: 141,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-amber-500/30", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Wskaźnik Zagrożenia Hiperbolizacją" }, void 0, false, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 151,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-amber-300 flex items-center gap-1.5 mt-0.5", children: [
            /* @__PURE__ */ jsxDEV(Activity, { className: "w-5 h-5 text-amber-400" }, void 0, false, {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 153,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              engineState.summary.energyHyperbolizationIndex,
              "%"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 154,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 152,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-emerald-400 font-mono mt-0.5", children: "Rozproszona anizotropia dielektryka" }, void 0, false, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 156,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
          lineNumber: 150,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-emerald-500/30", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Średni Współczynnik Fali Stojącej" }, void 0, false, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 160,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-emerald-300 flex items-center gap-1.5 mt-0.5", children: [
            /* @__PURE__ */ jsxDEV(Radio, { className: "w-5 h-5 text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 162,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "SWR ",
              engineState.summary.averageStandingWaveRatio
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 163,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 161,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-emerald-400 font-mono mt-0.5", children: "Dopasowanie impedancyjne linii" }, void 0, false, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 165,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
          lineNumber: 159,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
        lineNumber: 131,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
      lineNumber: 70,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "rounded-2xl bg-zinc-950/90 border border-zinc-800 p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400 uppercase font-bold flex items-center gap-1", children: [
          /* @__PURE__ */ jsxDEV(Sliders, { className: "w-3.5 h-3.5 text-indigo-400" }, void 0, false, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 174,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Mierzony Parametr Pola:" }, void 0, false, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 175,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
          lineNumber: 173,
          columnNumber: 11
        }, this),
        [
          { id: "E_FIELD", label: "⚡ Pole Elektryczne E (V/m)" },
          { id: "B_FIELD", label: "🧲 Indukcja Magnetyczna B (µT)" },
          { id: "POWER_FLUX", label: "📡 Gęstość Strumienia Mocy S (mW/m²)" },
          { id: "HYPERBOLIC", label: "🔥 Wskaźnik Hiperbolizacji Energii" }
        ].map((param) => /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setSelectedDisplayParam(param.id),
            className: `px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${selectedDisplayParam === param.id ? "bg-indigo-950 text-indigo-200 border-indigo-400 shadow-md shadow-indigo-950" : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200"}`,
            children: param.label
          },
          param.id,
          false,
          {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 184,
            columnNumber: 13
          },
          this
        ))
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
        lineNumber: 172,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400 font-bold", children: "Odbiornik:" }, void 0, false, {
          fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
          lineNumber: 200,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          "select",
          {
            value: selectedNodeId,
            onChange: (e) => setSelectedNodeId(e.target.value),
            className: "bg-zinc-900 text-white border border-zinc-700 rounded-xl px-2.5 py-1.5 text-xs font-mono focus:outline-none focus:border-indigo-400",
            children: [
              /* @__PURE__ */ jsxDEV("option", { value: "ALL", children: "Wszystkie Sondy (Widok Porównawczy)" }, void 0, false, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 206,
                columnNumber: 13
              }, this),
              engineState.nodes.map((n) => /* @__PURE__ */ jsxDEV("option", { value: n.id, children: n.name.split(" (")[0] }, n.id, false, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 208,
                columnNumber: 15
              }, this))
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 201,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
        lineNumber: 199,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
      lineNumber: 171,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "rounded-3xl bg-zinc-950/95 border-2 border-indigo-500/30 p-4 sm:p-6 shadow-2xl space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(Activity, { className: "w-5 h-5 text-indigo-400" }, void 0, false, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 218,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm sm:text-base font-black font-mono text-white uppercase", children: [
            "OSCYLOSKOP FAL EM W CZASIE RZECZYWISTYM • ",
            selectedDisplayParam
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 219,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
          lineNumber: 217,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-mono text-zinc-400", children: [
          "Próbkowanie: ",
          /* @__PURE__ */ jsxDEV("strong", { children: "2.0 kHz" }, void 0, false, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 224,
            columnNumber: 26
          }, this),
          " z buforem koherencyjnym"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
          lineNumber: 223,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
        lineNumber: 216,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "w-full h-80 sm:h-96", children: /* @__PURE__ */ jsxDEV(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxDEV(
        LineChart,
        {
          data: engineState.oscilloscopeHistory,
          margin: { top: 15, right: 25, left: 0, bottom: 25 },
          children: [
            /* @__PURE__ */ jsxDEV(CartesianGrid, { strokeDasharray: "3 3", stroke: "#27272a" }, void 0, false, {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 234,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(
              XAxis,
              {
                dataKey: "timestamp",
                stroke: "#71717a",
                tick: { fill: "#a1a1aa", fontSize: 10, fontFamily: "monospace" }
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 235,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              YAxis,
              {
                stroke: "#71717a",
                tick: { fill: "#a1a1aa", fontSize: 10, fontFamily: "monospace" }
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 240,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              Tooltip,
              {
                contentStyle: {
                  backgroundColor: "#09090b",
                  borderColor: "#6366f1",
                  borderRadius: "12px",
                  fontFamily: "monospace",
                  fontSize: "11px",
                  color: "#fff"
                }
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 244,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              Legend,
              {
                verticalAlign: "top",
                height: 36,
                wrapperStyle: { fontSize: "11px", fontFamily: "monospace", color: "#a1a1aa" }
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 254,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              Line,
              {
                type: "monotone",
                dataKey: "mains50HzField",
                name: "50 Hz Sieć AC (Po filtracji)",
                stroke: "#f43f5e",
                strokeWidth: 2,
                dot: false
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 261,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              Line,
              {
                type: "monotone",
                dataKey: "pwm100HzField",
                name: "100 Hz PWM Tętnienie",
                stroke: "#eab308",
                strokeWidth: 2,
                dot: false
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 271,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              Line,
              {
                type: "monotone",
                dataKey: "schumannField",
                name: "7.83 Hz Schumann ELF",
                stroke: "#06b6d4",
                strokeWidth: 2.5,
                dot: false
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 281,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              Line,
              {
                type: "monotone",
                dataKey: "rfClockField",
                name: "PCIe 5.0 RF Clock (GHz)",
                stroke: "#a855f7",
                strokeWidth: 1.5,
                dot: false
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 291,
                columnNumber: 15
              },
              this
            ),
            selectedDisplayParam === "HYPERBOLIC" && /* @__PURE__ */ jsxDEV(
              Line,
              {
                type: "monotone",
                dataKey: "hyperbolicIndex",
                name: "Wskaźnik Hiperbolizacji",
                stroke: "#10b981",
                strokeWidth: 2,
                dot: false
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 302,
                columnNumber: 17
              },
              this
            )
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
          lineNumber: 230,
          columnNumber: 13
        },
        this
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
        lineNumber: 229,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
        lineNumber: 228,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-[11px] font-mono text-zinc-400 pt-2 border-t border-zinc-800/80", children: [
        /* @__PURE__ */ jsxDEV("span", { children: "* Zastosowanie przeciwfazy 180° obniża amplitudę składowej 50 Hz i 100 Hz do bezpiecznych wartości podprogowych." }, void 0, false, {
          fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
          lineNumber: 316,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-indigo-300", children: "Wektor Poyntinga obliczany w przestrzeni trójosiowej [Sx, Sy, Sz]" }, void 0, false, {
          fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
          lineNumber: 317,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
        lineNumber: 315,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
      lineNumber: 215,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: engineState.nodes.map((node) => {
      const isSelected = selectedNodeId === node.id;
      return /* @__PURE__ */ jsxDEV(
        "div",
        {
          onClick: () => setSelectedNodeId(node.id),
          className: `p-4 rounded-2xl border-2 transition-all cursor-pointer font-mono space-y-3 ${isSelected ? "bg-indigo-950/80 border-indigo-400 shadow-xl shadow-indigo-950/50" : "bg-zinc-950/90 border-zinc-800 hover:border-zinc-700"}`,
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold text-white leading-snug", children: node.name.split(" (")[0] }, void 0, false, {
                  fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                  lineNumber: 337,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-zinc-400", children: node.frequencyBandName }, void 0, false, {
                  fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                  lineNumber: 338,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 336,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded text-[9px] font-bold border shrink-0 ${node.resonanceCancellationActive ? "bg-emerald-950 text-emerald-300 border-emerald-500" : "bg-zinc-900 text-zinc-400 border-zinc-700"}`, children: node.resonanceCancellationActive ? "PRZECIWFAZA" : "NATURALNY" }, void 0, false, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 340,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 335,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-2 text-xs", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-zinc-900 border border-zinc-800", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-zinc-500 block", children: "Pole E:" }, void 0, false, {
                  fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                  lineNumber: 352,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-bold text-cyan-300", children: [
                  node.electricFieldVpm,
                  " V/m"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                  lineNumber: 353,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 351,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-zinc-900 border border-zinc-800", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-zinc-500 block", children: "Indukcja B:" }, void 0, false, {
                  fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                  lineNumber: 356,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-bold text-amber-300", children: [
                  node.magneticFieldMicroT,
                  " µT"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                  lineNumber: 357,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 355,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-zinc-900 border border-zinc-800", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-zinc-500 block", children: "Faza / Polaryzacja:" }, void 0, false, {
                  fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                  lineNumber: 360,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-bold text-indigo-300", children: [
                  node.phaseAngleDeg,
                  "° / ",
                  node.polarization
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                  lineNumber: 361,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 359,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-zinc-900 border border-zinc-800", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-zinc-500 block", children: "SWR / Q:" }, void 0, false, {
                  fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                  lineNumber: 364,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-bold text-purple-300", children: [
                  node.standingWaveRatioSwr,
                  " / Q=",
                  node.qualityFactorQ
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                  lineNumber: 365,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 363,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 350,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-zinc-400 flex items-center justify-between border-t border-zinc-800/80 pt-2", children: [
              /* @__PURE__ */ jsxDEV("span", { children: [
                "Poynting: [",
                node.poyntingVector.x,
                ", ",
                node.poyntingVector.y,
                ", ",
                node.poyntingVector.z,
                "]"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 371,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-500", children: [
                "Sonda [",
                node.coords.x,
                ",",
                node.coords.y,
                ",",
                node.coords.z,
                "]"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 372,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 370,
              columnNumber: 15
            }, this)
          ]
        },
        node.id,
        true,
        {
          fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
          lineNumber: 326,
          columnNumber: 13
        },
        this
      );
    }) }, void 0, false, {
      fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
      lineNumber: 322,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "rounded-3xl bg-zinc-950/95 border-2 border-zinc-800 p-4 sm:p-5 space-y-3 font-mono text-xs", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-zinc-800 pb-2", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-200 font-bold flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(Activity, { className: "w-4 h-4 text-indigo-400" }, void 0, false, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 383,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "DZIENNIK ZDARZEŃ SUPERPOZYCJI FAL & ZNOSZENIA REZONANSU" }, void 0, false, {
            fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
            lineNumber: 384,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
          lineNumber: 382,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400", children: "Rejestracja w czasie rzeczywistym" }, void 0, false, {
          fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
          lineNumber: 386,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
        lineNumber: 381,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "max-h-36 overflow-y-auto space-y-1.5 pr-1 text-[11px]", children: engineState.incidentLogs.map((log) => /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: "p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 hover:border-zinc-700",
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-indigo-400 font-bold", children: [
                "[",
                log.type,
                "]"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 396,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-200", children: log.message }, void 0, false, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 397,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 395,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3 shrink-0 text-[10px] text-zinc-400", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400", children: log.details }, void 0, false, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 400,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-500", children: log.timestamp }, void 0, false, {
                fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
                lineNumber: 401,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
              lineNumber: 399,
              columnNumber: 15
            }, this)
          ]
        },
        log.id,
        true,
        {
          fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
          lineNumber: 391,
          columnNumber: 13
        },
        this
      )) }, void 0, false, {
        fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
        lineNumber: 389,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
      lineNumber: 380,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/EmWaveResonanceSuperpositionSystem.tsx",
    lineNumber: 68,
    columnNumber: 5
  }, this);
};

