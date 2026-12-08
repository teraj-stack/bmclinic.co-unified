import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  Bot,
  Activity,
  Zap,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ShieldAlert,
  FileText,
  Database,
  Radio,
  Layers,
  Crosshair,
  Navigation
} from "/sentinel-shield/vendor/lucide-react.js";
import { sentinelBotEngine } from "/sentinel-shield/src/utils/sentinelBotEngine.mjs";
import { gnidaSensorsMatrix } from "/sentinel-shield/src/utils/gnidaSensorsMatrix.mjs";
import { droneSquadronEngine } from "/sentinel-shield/src/utils/droneSquadronEngine.mjs";
import { MotherCatMemorialView } from "/sentinel-shield/src/components/MotherCatMemorialView.mjs";
export const SentinelWatchdogBotPanel = () => {
  const [botState, setBotState] = useState(() => sentinelBotEngine.getState());
  const [sensors, setSensors] = useState(() => gnidaSensorsMatrix.getProbes());
  const [redAlert, setRedAlert] = useState(() => gnidaSensorsMatrix.getRedAlertState());
  const [squadron, setSquadron] = useState(() => droneSquadronEngine.getState());
  const [activeTab, setActiveTab] = useState("kittens");
  const [selectedDrone, setSelectedDrone] = useState(null);
  useEffect(() => {
    const unsubBot = sentinelBotEngine.subscribe(setBotState);
    const unsubSensors = gnidaSensorsMatrix.subscribe((probes, alert) => {
      setSensors(probes);
      setRedAlert(alert);
    });
    const unsubDrones = droneSquadronEngine.subscribe(setSquadron);
    return () => {
      unsubBot();
      unsubSensors();
      unsubDrones();
    };
  }, []);
  const getStatusBadge = (status) => {
    switch (status) {
      case "SCANNING":
        return /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/80 text-emerald-300 font-mono text-xs font-bold animate-pulse", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-emerald-400" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 50,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "CIĄGŁE SKANOWANIE AKTYWNE" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 51,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 49,
          columnNumber: 11
        }, this);
      case "DEFECT_DETECTED":
        return /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950 border border-amber-500 text-amber-300 font-mono text-xs font-bold animate-bounce", children: [
          /* @__PURE__ */ jsxDEV(AlertTriangle, { className: "w-3.5 h-3.5" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 57,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "WYKRYTO USZKODZENIE / ANOMALIĘ" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 58,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 56,
          columnNumber: 11
        }, this);
      case "AUTO_REPAIRING":
        return /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950 border border-cyan-400 text-cyan-200 font-mono text-xs font-bold shadow-lg shadow-cyan-950", children: [
          /* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-3.5 h-3.5 animate-spin text-cyan-300" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 64,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "NATYCHMIASTOWA AUTONAPRAWA W TOKU..." }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 65,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 63,
          columnNumber: 11
        }, this);
      case "REPAIRED_HEALTHY":
        return /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-900 border border-emerald-400 text-white font-mono text-xs font-bold", children: [
          /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3.5 h-3.5 text-emerald-300" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 71,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "NAPRAWIONO (INTEGRALNOŚĆ PRZYWRÓCONA)" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 72,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 70,
          columnNumber: 11
        }, this);
      case "PAUSED":
        return /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-600 text-slate-400 font-mono text-xs font-bold", children: [
          /* @__PURE__ */ jsxDEV(Pause, { className: "w-3.5 h-3.5" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 78,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "SKANOWANIE WSTRZYMANE" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 79,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 77,
          columnNumber: 11
        }, this);
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border-2 border-indigo-500/40 shadow-2xl relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" }, void 0, false, {
        fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
        lineNumber: 92,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-0 left-0 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" }, void 0, false, {
        fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
        lineNumber: 93,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "relative", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-950 border-2 border-indigo-400/80 flex items-center justify-center shadow-xl shadow-indigo-950/60 relative overflow-hidden", children: [
              /* @__PURE__ */ jsxDEV(Bot, { className: `w-9 h-9 sm:w-11 sm:h-11 ${botState.status === "AUTO_REPAIRING" ? "text-cyan-300 animate-pulse" : botState.status === "DEFECT_DETECTED" ? "text-yellow-400 animate-bounce" : "text-indigo-400"}` }, void 0, false, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 102,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent animate-pulse" }, void 0, false, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 110,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 101,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-950 shadow-md animate-ping" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 113,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-950" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 114,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 99,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
              /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-black text-white font-mono tracking-tight flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { children: "AUTONOMICZNY ROBOT STRAŻNIK & WATCHDOG" }, void 0, false, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 120,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 119,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-700/60 font-mono text-[10px] font-bold", children: "AUTONOMOUS SELF-HEALING v3.0" }, void 0, false, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 122,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 118,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed", children: [
              "Robot nieustannie monitoruje stan aplikacji, integralność logów, pamięć i węzły I/O. Po zlokalizowaniu błędu, uszkodzonego rekordu lub anomalii ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-cyan-300", children: "natychmiast rozpoczyna naprawę" }, void 0, false, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 127,
                columnNumber: 161
              }, this),
              ", a po zakończeniu ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-300", children: "płynnie kontynuuje skanowanie" }, void 0, false, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 127,
                columnNumber: 253
              }, this),
              "."
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 126,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 117,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 98,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 w-full lg:w-auto", children: [
          getStatusBadge(botState.status),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
            botState.isRunning ? /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => sentinelBotEngine.stop(),
                className: "px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs font-bold flex items-center gap-1.5 border border-slate-700 cursor-pointer",
                children: [
                  /* @__PURE__ */ jsxDEV(Pause, { className: "w-3.5 h-3.5" }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 142,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Wstrzymaj" }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 143,
                    columnNumber: 19
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 138,
                columnNumber: 17
              },
              this
            ) : /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => sentinelBotEngine.start(),
                className: "px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold flex items-center gap-1.5 shadow-md shadow-emerald-950 cursor-pointer",
                children: [
                  /* @__PURE__ */ jsxDEV(Play, { className: "w-3.5 h-3.5 fill-white" }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 150,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Wznów Skanowanie" }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 151,
                    columnNumber: 19
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 146,
                columnNumber: 17
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => sentinelBotEngine.injectSimulatedDefect("CORRUPTED_LOG_ENTRY"),
                className: "px-3.5 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-mono text-xs font-bold flex items-center gap-1.5 shadow-md shadow-cyan-950 cursor-pointer",
                title: "Wstrzyknij uszkodzenie i zobacz jak robot natychmiast naprawia i wznawia skanowanie",
                children: [
                  /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5" }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 160,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Test Samonaprawy" }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 161,
                    columnNumber: 17
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 155,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 136,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 133,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
        lineNumber: 95,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-slate-800 font-mono text-xs", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-slate-950/80 border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400 text-[11px]", children: "CYKLE SKANOWANIA ROBOTA" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 171,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-xl sm:text-2xl font-black text-indigo-400 mt-1", children: botState.scanCycles }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 172,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-500 mt-0.5", children: "Częstotliwość ~2.5 Hz" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 173,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 170,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-slate-950/80 border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400 text-[11px]", children: "WYKRYTE USZKODZENIA" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 177,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-xl sm:text-2xl font-black text-amber-400 mt-1", children: botState.defectsDetectedCount }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 178,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-500 mt-0.5", children: "Logi / JSON / Pamięć" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 179,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 176,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-slate-950/80 border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-xl sm:text-2xl font-black text-emerald-400 mt-1", children: botState.autoRepairsCompletedCount }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 183,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400 text-[11px] -order-1", children: "WYKONANE SAMONAPRAWY" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 184,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-500 mt-0.5", children: "100% Skuteczności" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 185,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 182,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-slate-950/80 border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400 text-[11px]", children: "WSKAŹNIK ZDROWIA BAZY" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 189,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-xl sm:text-2xl font-black text-cyan-300 mt-1", children: [
            botState.systemHealthIndex,
            "%"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 190,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-emerald-400 mt-0.5", children: "Status: Optymalny" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 191,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 188,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
        lineNumber: 169,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-4 p-3 rounded-2xl bg-slate-950/90 border border-indigo-500/30 flex items-center justify-between gap-3 text-xs font-mono", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-indigo-300", children: [
          /* @__PURE__ */ jsxDEV(Activity, { className: "w-4 h-4 text-cyan-400 animate-pulse shrink-0" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 198,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Aktualnie badany wektor:" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 199,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-white font-bold", children: botState.currentInspectionTarget }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 200,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 197,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "hidden sm:flex items-center gap-1.5 text-emerald-400 text-[11px]", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 203,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Bez zakłóceń" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 204,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 202,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
        lineNumber: 196,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
      lineNumber: 89,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("kittens"),
          className: `px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${activeTab === "kittens" ? "bg-amber-600 text-white shadow-md shadow-amber-950 ring-1 ring-amber-400" : "text-slate-400 hover:text-white hover:bg-slate-900"}`,
          children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-base", children: "🐱" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 220,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Drony-Kotki „Usuń Gnidę” & Pomnik Mamy" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 221,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.5 rounded bg-black/50 text-[10px] text-amber-300", children: "ŚMIERTELNY WZROK" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 222,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 212,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("drones"),
          className: `px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${activeTab === "drones" ? "bg-cyan-600 text-white shadow-md shadow-cyan-950" : "text-slate-400 hover:text-white hover:bg-slate-900"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Navigation, { className: "w-4 h-4 text-cyan-300 animate-spin", style: { animationDuration: "6s" } }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 235,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Eskadra 20 Dronów Patrolujących" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 236,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.5 rounded bg-black/50 text-[10px] text-cyan-200", children: "20/20 AKTYWNE" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 237,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 227,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("bot"),
          className: `px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${activeTab === "bot" ? "bg-indigo-600 text-white shadow-md shadow-indigo-950" : "text-slate-400 hover:text-white hover:bg-slate-900"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Bot, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 250,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Stan Robota & Testy Samonaprawy" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 251,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 242,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("sensors"),
          className: `px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${activeTab === "sensors" ? "bg-red-600 text-white shadow-md shadow-red-950" : "text-slate-400 hover:text-white hover:bg-slate-900"}`,
          children: [
            /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-4 h-4 text-yellow-300 animate-pulse" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 262,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Matryca Czujników Gnid (Czerwony Alarm & Syrena)" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 263,
              columnNumber: 11
            }, this),
            sensors.some((s) => s.tripped) && /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.2 rounded bg-red-950 border border-red-500 text-red-200 text-[10px]", children: "ALARM" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 265,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 254,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("repairs"),
          className: `px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${activeTab === "repairs" ? "bg-emerald-600 text-white shadow-md shadow-emerald-950" : "text-slate-400 hover:text-white hover:bg-slate-900"}`,
          children: [
            /* @__PURE__ */ jsxDEV(FileText, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 279,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Dziennik Napraw (",
              botState.repairHistory.length,
              ")"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 280,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 271,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
      lineNumber: 211,
      columnNumber: 7
    }, this),
    activeTab === "kittens" && /* @__PURE__ */ jsxDEV(MotherCatMemorialView, {}, void 0, false, {
      fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
      lineNumber: 286,
      columnNumber: 9
    }, this),
    activeTab === "drones" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-3xl bg-slate-900/90 border border-cyan-500/40 shadow-2xl space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxDEV("h3", { className: "text-lg font-black text-white font-mono flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV(Navigation, { className: "w-5 h-5 text-cyan-400 animate-pulse" }, void 0, false, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 299,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "CENTRUM DOWODZENIA ESKADRĄ 20 DRONÓW PATROLUJĄCYCH" }, void 0, false, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 300,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 298,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500 text-xs font-mono font-bold", children: "20 DRONÓW W CIĄGŁYM LOCIE" }, void 0, false, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 302,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 297,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 font-sans mt-1 max-w-3xl leading-relaxed", children: [
              "20 autonomicznych dronów patroluje teren i przemieszcza się swobodnie między aplikacjami, pracując w tle. Skanują kod w poszukiwaniu uszkodzeń, audytują logi oraz tropią gnidy. ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-red-400 font-bold", children: "Rozpoznanie gnidy inicjuje automatyczny atak wiązką plazmową 940.8 THz i permanentną inaktywację (PE MZ wipe + NtSuspend w RAM 0ms + blokada ACL)" }, void 0, false, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 307,
                columnNumber: 196
              }, this),
              "."
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 306,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 296,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap shrink-0", children: [
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => droneSquadronEngine.setSquadronMode("AUTONOMOUS_INTER_APP_PATROL"),
                className: `px-3 py-1.5 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer ${squadron.squadronMode === "AUTONOMOUS_INTER_APP_PATROL" ? "bg-indigo-600 text-white shadow-md shadow-indigo-950" : "bg-slate-800 text-slate-400 hover:text-white"}`,
                children: "Swobodny Patrol (Apps)"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 313,
                columnNumber: 17
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => droneSquadronEngine.setSquadronMode("DEFENSIVE_SWARM"),
                className: `px-3 py-1.5 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer ${squadron.squadronMode === "DEFENSIVE_SWARM" ? "bg-cyan-600 text-white shadow-md shadow-cyan-950" : "bg-slate-800 text-slate-400 hover:text-white"}`,
                children: "Formacja Roju Bazy"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 324,
                columnNumber: 17
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => droneSquadronEngine.translocateAllDronesOutsideBase(),
                className: "px-3 py-1.5 rounded-xl bg-purple-900/90 hover:bg-purple-800 border border-purple-500/60 text-purple-200 font-mono text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-purple-950 cursor-pointer active:scale-95 transition-all",
                title: "Translokacja kwantowa wszystkich dronów na zewnątrz bazy (przenikanie bez naruszenia tarczy, powrót fizycznie niemożliwy)",
                children: [
                  /* @__PURE__ */ jsxDEV(Radio, { className: "w-3.5 h-3.5 text-purple-300 animate-spin" }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 340,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Translokacja poza Bazę (Bezzwrotna)" }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 341,
                    columnNumber: 19
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 335,
                columnNumber: 17
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => droneSquadronEngine.engageAndPermanentlyInactivateGnida("stealth_overlay_gnida.sys"),
                className: "px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-mono text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-red-950 cursor-pointer active:scale-95 transition-all",
                children: [
                  /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-4 h-4 text-yellow-300" }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 348,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Wymuś Atak i Inaktywację" }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 349,
                    columnNumber: 19
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 344,
                columnNumber: 17
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 312,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 295,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-purple-950/40 border border-purple-500/40 text-xs font-mono text-purple-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Radio, { className: "w-4 h-4 text-purple-400 shrink-0 animate-pulse" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 357,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-white", children: "DOKTRYNA TRANSLOKACJI JEDNOKIERUNKOWEJ:" }, void 0, false, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 359,
                columnNumber: 19
              }, this),
              " ",
              /* @__PURE__ */ jsxDEV("span", { className: "text-purple-300", children: [
                "Drony przenikają poza barierę metodą tunelowania kwantowego bez najmniejszego osłabienia tarczy. Zgodnie z fizyką heksagonalnej bariery ",
                /* @__PURE__ */ jsxDEV("strong", { className: "text-amber-300", children: "powrót na lub nad teren bazy jest bezwzględnie niemożliwy" }, void 0, false, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 361,
                  columnNumber: 157
                }, this),
                "."
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 360,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 358,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 356,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-1 rounded bg-purple-900/80 border border-purple-400 text-[10px] text-purple-100 font-bold shrink-0", children: "SWEEP PRZEDPOLE" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 365,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 355,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800 font-mono text-xs", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-slate-950 border border-slate-800", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400 text-[10px]", children: "LICZBA DRONÓW W BAZIE" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 373,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-xl font-black text-cyan-300 mt-0.5", children: "20 / 20" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 374,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-emerald-400", children: "100% sprawności operacyjnej" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 375,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 372,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-slate-950 border border-slate-800", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400 text-[10px]", children: "SEKTORY / APLIKACJE" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 379,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-xl font-black text-indigo-400 mt-0.5", children: [
              squadron.sectorsCovered.length,
              " Aplikacji"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 380,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400", children: "DWM, VSCode, Sandbox, RAM" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 381,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 378,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-slate-950 border border-slate-800", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400 text-[10px]", children: "NAPRAWIONE KODY I LOGI" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 385,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-xl font-black text-emerald-400 mt-0.5", children: squadron.totalCodeDefectsFixed }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 386,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-500", children: "Ciągła naprawa w locie" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 387,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 384,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-slate-950 border border-slate-800", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400 text-[10px]", children: "PERMANENTNIE ZNISZCZONE GNIDY" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 391,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-xl font-black text-rose-400 mt-0.5", children: squadron.totalGnidasPermanentlyInactivated }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 392,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-red-400", children: "PE Wipe + NtSuspend 0ms" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 393,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 390,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 371,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
        lineNumber: 294,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxDEV("h4", { className: "text-sm font-bold text-white font-mono flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Bot, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 402,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "TELEMETRIA I POZYCJE 20 DRONÓW PATROLUJĄCYCH" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 403,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 401,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-slate-400 font-normal", children: "Kliknij na drona, aby wydać rozkaz natychmiastowego ataku" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 405,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 400,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3", children: squadron.drones.map((drone) => {
          const isAttacking = drone.mode === "ENGAGING_TARGET" || drone.mode === "PERMANENT_INACTIVATION";
          const isScanning = drone.mode === "SCANNING_TERRAIN";
          return /* @__PURE__ */ jsxDEV(
            "div",
            {
              onClick: () => {
                droneSquadronEngine.engageAndPermanentlyInactivateGnida(
                  "targeted_sector_gnida.bin",
                  drone.sector,
                  drone.x,
                  drone.y
                );
              },
              className: `p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-2 hover:scale-[1.02] active:scale-98 ${isAttacking ? "bg-red-950/90 border-red-400 shadow-lg shadow-red-900/60 animate-pulse" : isScanning ? "bg-cyan-950/70 border-cyan-500/60 hover:border-cyan-400" : "bg-slate-950 border-slate-800 hover:border-indigo-500/60"}`,
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono font-black text-white flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxDEV(Bot, { className: `w-3.5 h-3.5 ${isAttacking ? "text-yellow-300" : "text-cyan-300"}` }, void 0, false, {
                      fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                      lineNumber: 436,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: drone.callsign.replace("DRONE-", "D-") }, void 0, false, {
                      fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                      lineNumber: 437,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 435,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: `w-2 h-2 rounded-full ${isAttacking ? "bg-red-400 animate-ping" : isScanning ? "bg-cyan-400" : "bg-emerald-400"}` }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 439,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 434,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono space-y-1", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "text-cyan-300 font-bold truncate", title: drone.sector, children: drone.sector.replace("App: ", "") }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 445,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400 text-[10px] truncate", children: drone.assignedVector }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 448,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 444,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: `${isAttacking ? "text-red-300 font-bold" : "text-slate-400"}`, children: drone.mode === "ENGAGING_TARGET" ? "⚡ ATAK" : drone.mode === "PERMANENT_INACTIVATION" ? "💥 INAKTYWACJA" : "🟢 PATROL" }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 454,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-yellow-400 font-bold", children: [
                    "⚔️ ",
                    drone.targetsNeutralizedCount
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 457,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 453,
                  columnNumber: 21
                }, this)
              ]
            },
            drone.id,
            true,
            {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 416,
              columnNumber: 19
            },
            this
          );
        }) }, void 0, false, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 410,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
        lineNumber: 399,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3", children: [
        /* @__PURE__ */ jsxDEV("h4", { className: "text-sm font-bold text-white font-mono flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(Activity, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 470,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "DZIENNIK AKCJI ESKADRY DRONÓW (AUTONAPRAWY KODU & INAKTYWACJE GNID)" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 471,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 469,
          columnNumber: 13
        }, this),
        squadron.recentSquadronEngagements.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-slate-950 border border-slate-800 text-center font-mono text-xs text-slate-500", children: "20 dronów patroluje teren i skanuje aplikacje w poszukiwaniu uszkodzeń i agresorów." }, void 0, false, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 475,
          columnNumber: 15
        }, this) : /* @__PURE__ */ jsxDEV("div", { className: "space-y-2 font-mono text-xs max-h-72 overflow-y-auto pr-1", children: squadron.recentSquadronEngagements.map((eng) => {
          const isKill = eng.actionType === "GNIDA_PERMANENT_INACTIVATION";
          return /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: `p-3 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 ${isKill ? "bg-red-950/70 border-red-500/60 text-red-200" : "bg-slate-950 border-slate-800 text-slate-300"}`,
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded text-[10px] font-bold ${isKill ? "bg-red-900 border border-red-400 text-white" : "bg-cyan-950 text-cyan-300 border border-cyan-600/50"}`, children: isKill ? "INAKTYWACJA PERMANENTNA" : "AUTONAPRAWA KODU" }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 493,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-white", children: eng.droneCallsign }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 498,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "w" }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 499,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold", children: eng.sector }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 500,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 492,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-right", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 mr-2", children: eng.timestamp }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 504,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-white font-bold", children: eng.targetName }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 505,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 503,
                  columnNumber: 23
                }, this)
              ]
            },
            eng.id,
            true,
            {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 484,
              columnNumber: 21
            },
            this
          );
        }) }, void 0, false, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 479,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
        lineNumber: 468,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
      lineNumber: 291,
      columnNumber: 9
    }, this),
    activeTab === "bot" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-bold text-white font-mono flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-yellow-400" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 526,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "LABORATORIUM TESTÓW SAMONAPRAWY ROBOTA" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 527,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 525,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-1", children: "Wstrzyknij wybrane uszkodzenie, aby przetestować reakcję robota: natychmiastowe zlokalizowanie błędu, naprawę w <150ms oraz płynną kontynuację skanowania." }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 529,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 524,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => sentinelBotEngine.injectSimulatedDefect("CORRUPTED_LOG_ENTRY"),
              className: "p-4 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-amber-500/40 text-left transition-all hover:scale-[1.01] active:scale-98 cursor-pointer flex flex-col justify-between space-y-3",
              children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-amber-400 font-bold text-xs", children: [
                    /* @__PURE__ */ jsxDEV("span", { children: "1. USZKODZENIE WPISU LOGA" }, void 0, false, {
                      fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                      lineNumber: 541,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV(FileText, { className: "w-4 h-4" }, void 0, false, {
                      fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                      lineNumber: 542,
                      columnNumber: 21
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 540,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mt-1", children: "Wstawia uszkodzony rekord z null / unparseable payload do dziennika zdarzeń." }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 544,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 539,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-cyan-300 font-bold flex items-center gap-1", children: /* @__PURE__ */ jsxDEV("span", { children: "Wstrzyknij & Przetestuj Robota →" }, void 0, false, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 549,
                  columnNumber: 19
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 548,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 535,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => sentinelBotEngine.injectSimulatedDefect("BROKEN_LOCALSTORAGE_JSON"),
              className: "p-4 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-purple-500/40 text-left transition-all hover:scale-[1.01] active:scale-98 cursor-pointer flex flex-col justify-between space-y-3",
              children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-purple-400 font-bold text-xs", children: [
                    /* @__PURE__ */ jsxDEV("span", { children: "2. BŁĄD JSON W PAMIĘCI" }, void 0, false, {
                      fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                      lineNumber: 559,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV(Database, { className: "w-4 h-4" }, void 0, false, {
                      fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                      lineNumber: 560,
                      columnNumber: 21
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 558,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mt-1", children: "Zapisuje uszkodzoną składnię JSON w przestrzeni LocalStorage." }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 562,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 557,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-cyan-300 font-bold flex items-center gap-1", children: /* @__PURE__ */ jsxDEV("span", { children: "Wstrzyknij & Przetestuj Robota →" }, void 0, false, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 567,
                  columnNumber: 19
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 566,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 553,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => sentinelBotEngine.injectSimulatedDefect("MEMORY_LEAK_OR_DANGLING_NODE"),
              className: "p-4 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-cyan-500/40 text-left transition-all hover:scale-[1.01] active:scale-98 cursor-pointer flex flex-col justify-between space-y-3",
              children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-cyan-400 font-bold text-xs", children: [
                    /* @__PURE__ */ jsxDEV("span", { children: "3. USZKODZONY WĘZEŁ I/O (NaN)" }, void 0, false, {
                      fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                      lineNumber: 577,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV(Layers, { className: "w-4 h-4" }, void 0, false, {
                      fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                      lineNumber: 578,
                      columnNumber: 21
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 576,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mt-1", children: "Wstrzykuje uszkodzony węzeł DMA z wartością NaN w deskryptorach." }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 580,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 575,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-cyan-300 font-bold flex items-center gap-1", children: /* @__PURE__ */ jsxDEV("span", { children: "Wstrzyknij & Przetestuj Robota →" }, void 0, false, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 585,
                  columnNumber: 19
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 584,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 571,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 534,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
        lineNumber: 523,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3", children: [
        /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-bold text-white font-mono flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(Activity, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 594,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "CIĄGLE MONITOROWANE WEKTORY APLIKACJI" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 595,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 593,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 font-mono text-xs", children: botState.monitoredVectors.map((v, i) => /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-white font-bold text-xs flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-pulse" }, void 0, false, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 602,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: v.name }, void 0, false, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 603,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 601,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mt-1", children: v.description }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 605,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-500 mt-2", children: [
              "Częstotliwość: ",
              v.checkRateHz,
              " Hz"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 606,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 600,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-600/40 text-[10px] font-bold", children: v.status }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 608,
            columnNumber: 19
          }, this)
        ] }, i, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 599,
          columnNumber: 17
        }, this)) }, void 0, false, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 597,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
        lineNumber: 592,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
      lineNumber: 520,
      columnNumber: 9
    }, this),
    activeTab === "sensors" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: `p-5 rounded-3xl border-2 transition-all ${redAlert.isActive ? "bg-gradient-to-r from-red-950 via-rose-900 to-red-950 border-red-500 shadow-[0_0_40px_rgba(239,68,68,0.5)]" : "bg-slate-900/90 border-slate-800"}`, children: /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: `p-3 rounded-2xl ${redAlert.isActive ? "bg-red-600 text-white animate-bounce" : "bg-slate-800 text-slate-400"}`, children: /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-6 h-6" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 632,
            columnNumber: 19
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 631,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "text-base sm:text-lg font-black text-white font-mono flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { children: "STATUS OBRONNY CAŁEJ BAZY:" }, void 0, false, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 636,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: redAlert.isActive ? "text-red-300 animate-pulse" : "text-emerald-400", children: redAlert.isActive ? "🚨 CZERWONY ALARM (KOD OMEGA)" : "🛡️ STAN CZUWANIA (WSZYSTKIE CZUJNIKI AKTYWNE)" }, void 0, false, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 637,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 635,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 font-sans mt-0.5", children: redAlert.isActive ? `Czujnik ${redAlert.trippedSensorName} rozpoznał gnidę "${redAlert.neutralizedGnidaName}". Wykonano natychmiastową inaktywację!` : "Wszystkie 6 czujników sprzętowych i systemowych pracują synchronicznie. Brak aktywnych agresorów." }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 641,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 634,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 630,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => gnidaSensorsMatrix.toggleAudioMute(),
              className: `px-3 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${redAlert.audioMuted ? "bg-slate-800 border-slate-700 text-slate-400" : "bg-red-700 border-red-400 text-white"}`,
              children: [
                redAlert.audioMuted ? /* @__PURE__ */ jsxDEV(VolumeX, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 659,
                  columnNumber: 42
                }, this) : /* @__PURE__ */ jsxDEV(Volume2, { className: "w-4 h-4 text-yellow-300" }, void 0, false, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 659,
                  columnNumber: 76
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: redAlert.audioMuted ? "Syrena Wyciszona" : "Dźwięk Syreny Włączony" }, void 0, false, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 660,
                  columnNumber: 19
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 651,
              columnNumber: 17
            },
            this
          ),
          redAlert.isActive && /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => gnidaSensorsMatrix.acknowledgeAndResetRedAlert(),
              className: "px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black font-mono text-xs flex items-center gap-1.5 shadow-lg active:scale-95 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 668,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "SKASUJ CZERWONY ALARM" }, void 0, false, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 669,
                  columnNumber: 21
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 664,
              columnNumber: 19
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 650,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
        lineNumber: 629,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
        lineNumber: 624,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: sensors.map((sensor) => {
        const isTripped = sensor.tripped || sensor.status === "TRIPPED_ALARM";
        return /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: `p-5 rounded-3xl border transition-all flex flex-col justify-between space-y-4 ${isTripped ? "bg-gradient-to-b from-red-950 to-slate-950 border-red-500 shadow-xl shadow-red-950/80 animate-pulse" : "bg-slate-900/90 border-slate-800 hover:border-slate-700"}`,
            children: [
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: `px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${isTripped ? "bg-red-950 text-red-300 border border-red-500" : "bg-emerald-950 text-emerald-300 border border-emerald-600/40"}`, children: isTripped ? "🚨 ROZPOZNANO GNIDĘ" : "🟢 CZUJNIK AKTYWNY" }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 693,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-mono text-slate-400", children: [
                    "Wykryć: ",
                    sensor.detectionsCount
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 700,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 692,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("h4", { className: "text-sm font-bold text-white font-mono mt-3", children: sensor.name }, void 0, false, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 705,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mt-1 leading-relaxed", children: sensor.description }, void 0, false, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 708,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "mt-3 p-2.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[10px] space-y-1", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "text-slate-500", children: "Adres Sprzętowy:" }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 713,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "text-cyan-300 truncate", children: sensor.hardwareAddress }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 714,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "text-slate-500 pt-1", children: "Wektor Ataku:" }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 715,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "text-purple-300 truncate", children: sensor.vector }, void 0, false, {
                    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                    lineNumber: 716,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 712,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 690,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-slate-800/80", children: /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => gnidaSensorsMatrix.testTriggerSensor(sensor.id),
                  className: "w-full py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-mono font-bold text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer",
                  children: [
                    /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
                      fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                      lineNumber: 726,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "TESTUJ CZUJNIK (ATAK GNIDY)" }, void 0, false, {
                      fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                      lineNumber: 727,
                      columnNumber: 23
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                  lineNumber: 722,
                  columnNumber: 21
                },
                this
              ) }, void 0, false, {
                fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
                lineNumber: 721,
                columnNumber: 19
              }, this)
            ]
          },
          sensor.id,
          true,
          {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 682,
            columnNumber: 17
          },
          this
        );
      }) }, void 0, false, {
        fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
        lineNumber: 677,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
      lineNumber: 621,
      columnNumber: 9
    }, this),
    activeTab === "repairs" && /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-bold text-white font-mono flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(FileText, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 744,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "REJESTR ZDARZEŃ SAMONAPRAWY ROBOTA" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 745,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 743,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-1", children: "Szczegółowa historia zlokalizowanych błędów, uszkodzonych logów i wykonanych procedur rekonstrukcji." }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 747,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 742,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-mono text-slate-400", children: [
          "Łącznie napraw: ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-400", children: botState.autoRepairsCompletedCount }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 752,
            columnNumber: 31
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 751,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
        lineNumber: 741,
        columnNumber: 11
      }, this),
      botState.repairHistory.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "p-8 rounded-2xl bg-slate-950 border border-slate-800 text-center font-mono text-xs text-slate-500", children: "Brak zarejestrowanych awarii. Robot stale monitoruje aplikację w trybie ciągłym." }, void 0, false, {
        fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
        lineNumber: 757,
        columnNumber: 13
      }, this) : /* @__PURE__ */ jsxDEV("div", { className: "space-y-2.5 font-mono text-xs", children: botState.repairHistory.map((rep, idx) => /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all space-y-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/60 font-bold text-[10px]", children: rep.defectType }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 766,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-white font-bold", children: rep.targetComponent }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 769,
              columnNumber: 23
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 765,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-slate-400 text-[11px]", children: [
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Czas: ",
              rep.timestamp
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 772,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 773,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400", children: [
              "Czas naprawy: ",
              rep.recoveryDurationMs,
              " ms"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
              lineNumber: 774,
              columnNumber: 23
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 771,
            columnNumber: 21
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 764,
          columnNumber: 19
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-slate-300 text-[11px]", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Diagnoza:" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 779,
            columnNumber: 21
          }, this),
          " ",
          rep.diagnosticDetails
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 778,
          columnNumber: 19
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-cyan-300 text-[11px] bg-slate-900/60 p-2 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Wykonana akcja naprawcza:" }, void 0, false, {
            fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
            lineNumber: 783,
            columnNumber: 21
          }, this),
          " ",
          rep.repairActionExecuted
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
          lineNumber: 782,
          columnNumber: 19
        }, this)
      ] }, rep.id || idx, true, {
        fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
        lineNumber: 763,
        columnNumber: 17
      }, this)) }, void 0, false, {
        fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
        lineNumber: 761,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
      lineNumber: 740,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/SentinelWatchdogBotPanel.tsx",
    lineNumber: 86,
    columnNumber: 5
  }, this);
};

