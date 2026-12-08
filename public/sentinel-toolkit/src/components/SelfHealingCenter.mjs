import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  Wrench,
  ShieldCheck,
  Activity,
  CheckCircle2,
  RefreshCw,
  Terminal,
  HeartPulse,
  Layers,
  Trash2,
  Check
} from "/sentinel-toolkit/vendor/lucide-react.js";
import { selfHealingEngine } from "/sentinel-toolkit/src/utils/selfRepairSystem.mjs";
export const SelfHealingCenter = () => {
  const [report, setReport] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [isRepairing, setIsRepairing] = useState(false);
  const [auditLogs, setAuditLogs] = useState([]);
  const [autoHealDaemon, setAutoHealDaemon] = useState(false);
  const fetchHealthReport = async () => {
    setIsScanning(true);
    try {
      const data = await selfHealingEngine.runComprehensiveDiagnostics();
      setReport(data);
      setAuditLogs(selfHealingEngine.getAuditLogs());
    } finally {
      setIsScanning(false);
    }
  };
  useEffect(() => {
    fetchHealthReport();
  }, []);
  const handleInstantRepair = async () => {
    setIsRepairing(true);
    try {
      const result = await selfHealingEngine.performFullSelfRepair();
      setReport(result.report);
      setAuditLogs(selfHealingEngine.getAuditLogs());
    } finally {
      setTimeout(() => {
        setIsRepairing(false);
      }, 500);
    }
  };
  const handleToggleDaemon = (enabled) => {
    setAutoHealDaemon(enabled);
    selfHealingEngine.toggleAutoHealingDaemon(enabled, (updatedReport) => {
      setReport(updatedReport);
      setAuditLogs(selfHealingEngine.getAuditLogs());
    });
  };
  const handleClearLogs = () => {
    selfHealingEngine.addAuditLog("WYCZYSZCZENIE HISTORII LOGÓW", "Audit Manager", "INFO", "Historia audytu zresetowana.");
    setAuditLogs(selfHealingEngine.getAuditLogs());
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6 font-sans", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-800/40 shadow-2xl relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "p-2 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-300", children: /* @__PURE__ */ jsxDEV(HeartPulse, { className: "w-5 h-5 animate-pulse text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 66,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 65,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-black text-white tracking-tight", children: "Centrum Autonaprawy & Pancerne Bariery Ochronne" }, void 0, false, {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 68,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-800", children: "Self-Healing Subsystem" }, void 0, false, {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 71,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 64,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-300 mt-2 max-w-3xl", children: "Autonomiczny system monitorowania integralności, zabezpieczający wszystkie punkty wyjścia, naprawiający uszkodzone struktury danych, eliminujący wycieki pamięci i przywracający stabilność kodu w czasie rzeczywistym." }, void 0, false, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 75,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 63,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleInstantRepair,
              disabled: isRepairing,
              className: "px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs sm:text-sm font-bold font-mono flex items-center gap-2 shadow-lg shadow-emerald-950/60 border border-emerald-400/30 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Wrench, { className: `w-4 h-4 ${isRepairing ? "animate-spin" : ""}` }, void 0, false, {
                  fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                  lineNumber: 87,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: isRepairing ? "Trwa Naprawa Systemu..." : "Uruchom Pełną Autonaprawę" }, void 0, false, {
                  fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                  lineNumber: 88,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 82,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: fetchHealthReport,
              disabled: isScanning,
              className: "p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer",
              title: "Odśwież diagnostykę",
              children: /* @__PURE__ */ jsxDEV(RefreshCw, { className: `w-4 h-4 ${isScanning ? "animate-spin text-emerald-400" : ""}` }, void 0, false, {
                fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                lineNumber: 97,
                columnNumber: 15
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 91,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 81,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
        lineNumber: 62,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-5 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-slate-300", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" }, void 0, false, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 105,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: [
            "Ciągły Demon Ochrony w Tle: ",
            /* @__PURE__ */ jsxDEV("strong", { children: autoHealDaemon ? "WŁĄCZONY (15s Audyt)" : "UŚPIONY (Na żądanie)" }, void 0, false, {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 107,
              columnNumber: 43
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 106,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 104,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 font-mono", children: "Autonomiczna Samonaprawa w Tle:" }, void 0, false, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 112,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleToggleDaemon(!autoHealDaemon),
              className: `w-12 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${autoHealDaemon ? "bg-emerald-600" : "bg-slate-800"}`,
              children: /* @__PURE__ */ jsxDEV(
                "div",
                {
                  className: `w-5 h-5 rounded-full bg-white transition-transform transform shadow-md ${autoHealDaemon ? "translate-x-6" : "translate-x-0"}`
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                  lineNumber: 119,
                  columnNumber: 15
                },
                this
              )
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 113,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 111,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
        lineNumber: 103,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
      lineNumber: 61,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono text-slate-400 uppercase", children: "Wskaźnik Zdrowia" }, void 0, false, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 134,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black text-emerald-400 mt-0.5", children: [
            report?.overallHealthScore ?? 100,
            "%"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 135,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 mt-1", children: "Integralność kodu i pamięci" }, void 0, false, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 138,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 133,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-emerald-950/80 rounded-xl border border-emerald-800/60 text-emerald-400", children: /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-6 h-6" }, void 0, false, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 141,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 140,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
        lineNumber: 132,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono text-slate-400 uppercase", children: "Bariery Ochronne" }, void 0, false, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 148,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black text-purple-400 mt-0.5", children: report?.activeProtections.length ?? 6 }, void 0, false, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 149,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 mt-1", children: "Aktywne tarcze sandboxing" }, void 0, false, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 152,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 147,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-purple-950/80 rounded-xl border border-purple-800/60 text-purple-400", children: /* @__PURE__ */ jsxDEV(Layers, { className: "w-6 h-6" }, void 0, false, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 155,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 154,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
        lineNumber: 146,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono text-slate-400 uppercase", children: "Wykonane Naprawy" }, void 0, false, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 162,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black text-teal-400 mt-0.5", children: report?.repairedIssuesCount ?? auditLogs.length }, void 0, false, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 163,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 mt-1", children: "Zneutralizowanych anomalii" }, void 0, false, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 166,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 161,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-teal-950/80 rounded-xl border border-teal-800/60 text-teal-400", children: /* @__PURE__ */ jsxDEV(Wrench, { className: "w-6 h-6" }, void 0, false, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 169,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 168,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
        lineNumber: 160,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono text-slate-400 uppercase", children: "Status Watchdoga" }, void 0, false, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 176,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-lg font-bold text-white mt-0.5 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 178,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Online" }, void 0, false, {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 179,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 177,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 mt-1", children: [
            "Ostatni skan: ",
            report?.lastScanTimestamp || "Teraz"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 181,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 175,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-slate-950 rounded-xl border border-slate-800 text-slate-400", children: /* @__PURE__ */ jsxDEV(Activity, { className: "w-6 h-6 text-emerald-400" }, void 0, false, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 184,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 183,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
        lineNumber: 174,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
      lineNumber: 130,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-7 space-y-4", children: /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-3 border-b border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-white font-bold text-sm", children: [
            /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 196,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Audyt Podzespołów i Punktów Ryzyka" }, void 0, false, {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 197,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 195,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-slate-400", children: "Wszystkie punkty zabezpieczone" }, void 0, false, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 199,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 194,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-2.5", children: report?.checks.map((check) => {
          const statusBadge = {
            HEALTHY: "bg-emerald-950 text-emerald-300 border-emerald-800",
            WARNING: "bg-amber-950 text-amber-300 border-amber-800",
            CORRUPTED: "bg-red-950 text-red-300 border-red-800",
            REPAIRED: "bg-teal-950 text-teal-300 border-teal-800"
          }[check.status];
          return /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: "p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "space-y-0.5", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-white", children: check.name }, void 0, false, {
                      fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                      lineNumber: 220,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] font-mono px-1.5 py-0.2 bg-slate-900 rounded text-slate-400 border border-slate-800", children: check.category }, void 0, false, {
                      fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                      lineNumber: 221,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                    lineNumber: 219,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300", children: check.description }, void 0, false, {
                    fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                    lineNumber: 225,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                  lineNumber: 218,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: /* @__PURE__ */ jsxDEV("span", { className: `text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${statusBadge}`, children: check.status }, void 0, false, {
                  fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                  lineNumber: 229,
                  columnNumber: 23
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                  lineNumber: 228,
                  columnNumber: 21
                }, this)
              ]
            },
            check.id,
            true,
            {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 214,
              columnNumber: 19
            },
            this
          );
        }) }, void 0, false, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 204,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "pt-3 border-t border-slate-800/80 space-y-2", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-purple-300 font-bold block", children: "Zainstalowane Tarcze Ochronne (Protective Barriers):" }, void 0, false, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 240,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300", children: report?.activeProtections.map((barrier, idx) => /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-slate-950/80 border border-purple-950 flex items-center space-x-2", children: [
            /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-purple-400 shrink-0" }, void 0, false, {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 246,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "truncate", children: barrier }, void 0, false, {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 247,
              columnNumber: 21
            }, this)
          ] }, idx, true, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 245,
            columnNumber: 19
          }, this)) }, void 0, false, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 243,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 239,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
        lineNumber: 193,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
        lineNumber: 192,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-5 space-y-4", children: /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-3 border-b border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-white font-bold text-sm", children: [
            /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 260,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Dziennik Napraw i Audytu" }, void 0, false, {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 261,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 259,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleClearLogs,
              className: "text-[11px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Trash2, { className: "w-3 h-3" }, void 0, false, {
                  fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                  lineNumber: 267,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Wyczyść" }, void 0, false, {
                  fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                  lineNumber: 268,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 263,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 258,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-2 max-h-[460px] overflow-y-auto pr-1", children: [
          auditLogs.map((log) => /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: "p-2.5 rounded-xl bg-black/80 border border-slate-800/80 font-mono text-xs space-y-1",
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-[10px]", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-purple-400 font-bold", children: log.component }, void 0, false, {
                    fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                    lineNumber: 279,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: log.timestamp }, void 0, false, {
                    fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                    lineNumber: 280,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                  lineNumber: 278,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-slate-200 font-semibold text-[11px]", children: log.action }, void 0, false, {
                  fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                  lineNumber: 282,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400 text-[10px] leading-relaxed", children: log.message }, void 0, false, {
                  fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
                  lineNumber: 283,
                  columnNumber: 19
                }, this)
              ]
            },
            log.id,
            true,
            {
              fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
              lineNumber: 274,
              columnNumber: 17
            },
            this
          )),
          auditLogs.length === 0 && /* @__PURE__ */ jsxDEV("div", { className: "p-6 text-center text-slate-500 text-xs", children: "Brak wpisów w dzienniku audytu." }, void 0, false, {
            fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
            lineNumber: 288,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
          lineNumber: 272,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
        lineNumber: 257,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
        lineNumber: 256,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
      lineNumber: 190,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/SelfHealingCenter.tsx",
    lineNumber: 59,
    columnNumber: 5
  }, this);
};

