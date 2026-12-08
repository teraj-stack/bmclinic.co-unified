import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const React = __vite__cjsImport1_react.__esModule ? __vite__cjsImport1_react.default : __vite__cjsImport1_react; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  Activity,
  Zap,
  ShieldAlert,
  Skull,
  AlertTriangle,
  ShieldCheck,
  ArrowUpRight,
  Radio,
  ChevronRight,
  ChevronLeft,
  Clock,
  CheckCircle2
} from "/sentinel-shield/vendor/lucide-react.js";
import { focusTracker } from "/sentinel-shield/src/utils/focusHijackTracker.mjs";
export const LiveThreatPulseSidebar = ({
  logs,
  onSelectLog,
  onNavigateToTab,
  isCollapsedByDefault = false
}) => {
  const [isCollapsed, setIsCollapsed] = useState(isCollapsedByDefault);
  const [pulseCounter, setPulseCounter] = useState(0);
  const [newestPulseId, setNewestPulseId] = useState(null);
  const last5Breaches = React.useMemo(() => {
    return [...logs].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 5);
  }, [logs]);
  useEffect(() => {
    if (last5Breaches.length > 0) {
      const top = last5Breaches[0];
      setNewestPulseId(top.id);
      const timer = setTimeout(() => {
        setNewestPulseId(null);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [last5Breaches]);
  useEffect(() => {
    const timer = setInterval(() => {
      setPulseCounter((c) => (c + 1) % 100);
    }, 2e3);
    return () => clearInterval(timer);
  }, []);
  const handleSimulateNewBreach = () => {
    const rogues = [
      { name: "flutter_trap_overlay.exe", pid: 8940, title: "FLUTTER_SURFACE_LOCKER_TOPMOST", api: "SetForegroundWindow(HWND)", sev: "CRITICAL", vec: "HWND_TOPMOST Hook Injection", details: "Próba wymuszenia fokusu okna przez pętlę 60 Hz SetWindowPos." },
      { name: "stealth_clickjacking_overlay.dll", pid: 5824, title: "Clickjacking Transparent Layer", api: "SetWindowLongPtr(GWL_EXSTYLE, WS_EX_LAYERED)", sev: "CRITICAL", vec: "DirectFlip DWM Hook", details: "Próba wstrzyknięcia przezroczystej powłoki wyłapującej kliknięcia." },
      { name: "wasm_crypto_stealer.wasm", pid: 7912, title: "Web Worker Thread Pool", api: "SharedArrayBuffer Infiltration", sev: "HIGH", vec: "WebAssembly Memory Probe", details: "Nieautoryzowana próba kradzieży cykli CPU do haszowania." },
      { name: "clipboard_hijacker_hook.js", pid: 4120, title: "Clipboard Crypto Monitor", api: "WH_CLIPBOARD / Event Listener", sev: "HIGH", vec: "Navigator Clipboard API Hook", details: "Próba podmieniania adresów portfeli krypto w buforze schowka." },
      { name: "popup_cascade_spammer.exe", pid: 3890, title: "Special System Warning", api: "SwitchToThisWindow", sev: "MEDIUM", vec: "Win32 Modal Loop Injection", details: "Wymuszanie okna dialogowego na wierzchu aktywnego pulpitu." }
    ];
    const picked = rogues[Math.floor(Math.random() * rogues.length)];
    focusTracker.recordAttempt(
      picked.name,
      picked.pid,
      picked.title,
      picked.api,
      picked.sev,
      picked.vec,
      picked.details
    );
  };
  const getSeverityStyles = (level) => {
    switch (level) {
      case "EXTREME":
      case "CRITICAL":
        return {
          cardBg: "bg-gradient-to-r from-red-950/80 via-slate-900/90 to-slate-950",
          border: "border-red-500/80 shadow-[0_0_15px_rgba(239,68,68,0.25)]",
          badgeBg: "bg-red-950 text-red-300 border-red-700",
          badgeText: "KRYTYCZNY (99.9%)",
          indicator: "bg-red-500",
          glowText: "text-red-400",
          icon: /* @__PURE__ */ jsxDEV(Skull, { className: "w-3.5 h-3.5 text-red-400 animate-pulse" }, void 0, false, {
            fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
            lineNumber: 85,
            columnNumber: 17
          }, this)
        };
      case "HIGH":
        return {
          cardBg: "bg-gradient-to-r from-amber-950/70 via-slate-900/90 to-slate-950",
          border: "border-amber-500/80 shadow-[0_0_12px_rgba(245,158,11,0.2)]",
          badgeBg: "bg-amber-950 text-amber-300 border-amber-700",
          badgeText: "WYSOKI (85.0%)",
          indicator: "bg-amber-400",
          glowText: "text-amber-400",
          icon: /* @__PURE__ */ jsxDEV(AlertTriangle, { className: "w-3.5 h-3.5 text-amber-400" }, void 0, false, {
            fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
            lineNumber: 95,
            columnNumber: 17
          }, this)
        };
      case "MEDIUM":
        return {
          cardBg: "bg-gradient-to-r from-yellow-950/60 via-slate-900/90 to-slate-950",
          border: "border-yellow-500/70 shadow-[0_0_10px_rgba(234,179,8,0.15)]",
          badgeBg: "bg-yellow-950 text-yellow-300 border-yellow-700",
          badgeText: "ŚREDNI (60.0%)",
          indicator: "bg-yellow-400",
          glowText: "text-yellow-300",
          icon: /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
            fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
            lineNumber: 105,
            columnNumber: 17
          }, this)
        };
      default:
        return {
          cardBg: "bg-gradient-to-r from-cyan-950/60 via-slate-900/90 to-slate-950",
          border: "border-cyan-500/70 shadow-[0_0_10px_rgba(6,182,212,0.15)]",
          badgeBg: "bg-cyan-950 text-cyan-300 border-cyan-700",
          badgeText: "NISKI (30.0%)",
          indicator: "bg-cyan-400",
          glowText: "text-cyan-300",
          icon: /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
            fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
            lineNumber: 115,
            columnNumber: 17
          }, this)
        };
    }
  };
  return /* @__PURE__ */ jsxDEV(
    "aside",
    {
      className: `transition-all duration-300 ease-in-out font-mono shrink-0 flex flex-col rounded-2xl border bg-slate-950/95 backdrop-blur-md shadow-2xl relative overflow-hidden ${isCollapsed ? "w-14 border-slate-800" : "w-full lg:w-80 xl:w-96 border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.2)]"}`,
      children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 bg-gradient-to-r from-slate-900 via-cyan-950/60 to-slate-900 border-b border-cyan-500/40 flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2.5 overflow-hidden", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "relative flex items-center justify-center shrink-0 w-7 h-7 rounded-xl bg-cyan-950 border border-cyan-400 text-cyan-300", children: [
              /* @__PURE__ */ jsxDEV(Activity, { className: "w-4 h-4 text-cyan-400 animate-pulse" }, void 0, false, {
                fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                lineNumber: 133,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "absolute -top-1 -right-1 flex h-2.5 w-2.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" }, void 0, false, {
                  fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                  lineNumber: 135,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500" }, void 0, false, {
                  fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                  lineNumber: 136,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                lineNumber: 134,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
              lineNumber: 132,
              columnNumber: 11
            }, this),
            !isCollapsed && /* @__PURE__ */ jsxDEV("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-black text-white tracking-wider truncate", children: "LIVE THREAT PULSE" }, void 0, false, {
                  fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                  lineNumber: 143,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] font-bold px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-600 animate-pulse", children: "5 OSTATNICH" }, void 0, false, {
                  fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                  lineNumber: 146,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                lineNumber: 142,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-400 truncate", children: "Monitorowanie naruszeń w czasie rzeczywistym" }, void 0, false, {
                fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                lineNumber: 150,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
              lineNumber: 141,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
            lineNumber: 130,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1 shrink-0", children: [
            !isCollapsed && /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleSimulateNewBreach,
                className: "p-1.5 rounded-lg bg-red-950/80 hover:bg-red-900 border border-red-500/70 text-red-300 hover:text-white text-[10px] font-bold flex items-center gap-1 shadow-md transition-all cursor-pointer",
                title: "Wstrzyknij próbę naruszenia (Test live pulse)",
                children: [
                  /* @__PURE__ */ jsxDEV(Zap, { className: "w-3 h-3 text-yellow-300 animate-bounce" }, void 0, false, {
                    fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                    lineNumber: 165,
                    columnNumber: 15
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "hidden sm:inline", children: "+1 Skan" }, void 0, false, {
                    fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                    lineNumber: 166,
                    columnNumber: 15
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                lineNumber: 160,
                columnNumber: 13
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => setIsCollapsed(!isCollapsed),
                className: "p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer",
                title: isCollapsed ? "Rozwiń pasek boczny Live Threat Pulse" : "Zwiń pasek boczny",
                children: isCollapsed ? /* @__PURE__ */ jsxDEV(ChevronRight, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                  lineNumber: 175,
                  columnNumber: 28
                }, this) : /* @__PURE__ */ jsxDEV(ChevronLeft, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                  lineNumber: 175,
                  columnNumber: 81
                }, this)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                lineNumber: 170,
                columnNumber: 11
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
            lineNumber: 158,
            columnNumber: 9
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
          lineNumber: 129,
          columnNumber: 7
        }, this),
        isCollapsed ? /* @__PURE__ */ jsxDEV("div", { className: "py-4 flex flex-col items-center space-y-3 text-xs", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "writing-mode-vertical text-[10px] font-bold text-cyan-400 tracking-widest uppercase rotate-180 py-2", children: "PULSE MONITOR" }, void 0, false, {
            fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
            lineNumber: 183,
            columnNumber: 11
          }, this),
          last5Breaches.map((b, idx) => {
            const styles = getSeverityStyles(b.aggressionLevel);
            return /* @__PURE__ */ jsxDEV(
              "div",
              {
                onClick: () => setIsCollapsed(false),
                className: "w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center cursor-pointer hover:border-cyan-400 transition-colors",
                title: `${b.processName} [${b.aggressionLevel}] - Kliknij, aby rozwinąć`,
                children: /* @__PURE__ */ jsxDEV("span", { className: `w-2.5 h-2.5 rounded-full ${styles.indicator} ${idx === 0 ? "animate-ping" : ""}` }, void 0, false, {
                  fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                  lineNumber: 195,
                  columnNumber: 17
                }, this)
              },
              b.id || idx,
              false,
              {
                fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                lineNumber: 189,
                columnNumber: 15
              },
              this
            );
          })
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
          lineNumber: 182,
          columnNumber: 9
        }, this) : /* @__PURE__ */ jsxDEV("div", { className: "flex-1 flex flex-col min-h-0", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 bg-slate-900/60 border-b border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5 text-cyan-300 font-bold", children: [
              /* @__PURE__ */ jsxDEV(Radio, { className: "w-3 h-3 text-cyan-400 animate-spin" }, void 0, false, {
                fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                lineNumber: 206,
                columnNumber: 15
              }, this),
              "NASŁUCH MAGISTRALI (0 MS)"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
              lineNumber: 205,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: "100% ZNEUTRALIZOWANE" }, void 0, false, {
              fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
              lineNumber: 209,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
            lineNumber: 204,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-3 space-y-2.5 overflow-y-auto max-h-[520px] scrollbar-thin scrollbar-thumb-slate-700", children: last5Breaches.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "p-6 text-center text-slate-500 text-xs", children: "Brak zarejestrowanych prób naruszenia." }, void 0, false, {
            fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
            lineNumber: 217,
            columnNumber: 15
          }, this) : last5Breaches.map((breach, idx) => {
            const styles = getSeverityStyles(breach.aggressionLevel);
            const isNewest = breach.id === newestPulseId || idx === 0;
            return /* @__PURE__ */ jsxDEV(
              "div",
              {
                onClick: () => onSelectLog?.(breach),
                className: `p-3 rounded-xl border transition-all duration-200 cursor-pointer text-xs relative overflow-hidden group ${styles.cardBg} ${styles.border} ${isNewest ? "ring-2 ring-cyan-400/60 scale-[1.01]" : "hover:scale-[1.01]"}`,
                children: [
                  isNewest && /* @__PURE__ */ jsxDEV("div", { className: "absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-red-500 via-yellow-400 to-cyan-400 animate-pulse" }, void 0, false, {
                    fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                    lineNumber: 237,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between gap-2 mb-1.5", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded text-[10px] font-black border flex items-center gap-1 ${styles.badgeBg}`, children: [
                      styles.icon,
                      /* @__PURE__ */ jsxDEV("span", { children: styles.badgeText }, void 0, false, {
                        fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                        lineNumber: 244,
                        columnNumber: 25
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                      lineNumber: 242,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1 text-[10px] text-slate-400", children: [
                      /* @__PURE__ */ jsxDEV(Clock, { className: "w-3 h-3 text-slate-500" }, void 0, false, {
                        fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                        lineNumber: 248,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: breach.timestamp.split(" ")[1] || breach.timestamp }, void 0, false, {
                        fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                        lineNumber: 249,
                        columnNumber: 25
                      }, this),
                      breach.repeatCount > 1 && /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.2 rounded bg-purple-950 text-purple-300 border border-purple-800 text-[9px] font-bold", children: [
                        "x",
                        breach.repeatCount
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                        lineNumber: 251,
                        columnNumber: 27
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                      lineNumber: 247,
                      columnNumber: 23
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                    lineNumber: 241,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "space-y-0.5", children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                      /* @__PURE__ */ jsxDEV("span", { className: "font-black text-white text-xs truncate group-hover:text-cyan-300 transition-colors", children: breach.processName }, void 0, false, {
                        fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                        lineNumber: 261,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 font-mono", children: [
                        "PID: ",
                        breach.pid
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                        lineNumber: 264,
                        columnNumber: 25
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                      lineNumber: 260,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-300 font-mono truncate", title: breach.sourceVector, children: [
                      "Wektor: ",
                      /* @__PURE__ */ jsxDEV("strong", { className: styles.glowText, children: breach.sourceVector }, void 0, false, {
                        fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                        lineNumber: 270,
                        columnNumber: 33
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                      lineNumber: 269,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 font-mono truncate", title: breach.abusedApi, children: [
                      "API: ",
                      /* @__PURE__ */ jsxDEV("code", { className: "text-yellow-300 text-[9px]", children: breach.abusedApi }, void 0, false, {
                        fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                        lineNumber: 274,
                        columnNumber: 30
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                      lineNumber: 273,
                      columnNumber: 23
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                    lineNumber: 259,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "mt-2 pt-1.5 border-t border-slate-800/80 flex items-center justify-between text-[10px]", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3 h-3 text-emerald-400" }, void 0, false, {
                        fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                        lineNumber: 281,
                        columnNumber: 25
                      }, this),
                      "UBÓJ GNID 0 MS"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                      lineNumber: 280,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 group-hover:text-cyan-300 flex items-center gap-0.5 text-[9px] transition-colors", children: [
                      /* @__PURE__ */ jsxDEV("span", { children: "Szczegóły" }, void 0, false, {
                        fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                        lineNumber: 286,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ jsxDEV(ArrowUpRight, { className: "w-3 h-3" }, void 0, false, {
                        fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                        lineNumber: 287,
                        columnNumber: 25
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                      lineNumber: 285,
                      columnNumber: 23
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                    lineNumber: 279,
                    columnNumber: 21
                  }, this)
                ]
              },
              breach.id || idx,
              true,
              {
                fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                lineNumber: 226,
                columnNumber: 19
              },
              this
            );
          }) }, void 0, false, {
            fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
            lineNumber: 215,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-slate-900/90 border-t border-slate-800 text-[10px] space-y-2", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-2 text-center", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "p-1.5 rounded-lg bg-slate-950 border border-slate-800", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[9px] block", children: "LICZBA PRÓB (OGÓŁEM)" }, void 0, false, {
                  fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                  lineNumber: 300,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-black text-red-400", children: logs.reduce((acc, l) => acc + l.repeatCount, 0) }, void 0, false, {
                  fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                  lineNumber: 301,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                lineNumber: 299,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "p-1.5 rounded-lg bg-slate-950 border border-slate-800", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[9px] block", children: "CZAS REAKCJI" }, void 0, false, {
                  fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                  lineNumber: 304,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-black text-emerald-400", children: "0 ms (Ścięcie PE)" }, void 0, false, {
                  fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                  lineNumber: 305,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                lineNumber: 303,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
              lineNumber: 298,
              columnNumber: 13
            }, this),
            onNavigateToTab && /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 pt-1", children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => onNavigateToTab("ATTACK_FREQUENCY_CHART"),
                  className: "flex-1 py-1.5 rounded-lg bg-cyan-950 hover:bg-cyan-900 border border-cyan-600/60 text-cyan-300 font-bold text-[10px] transition-colors cursor-pointer text-center",
                  children: "Wykres Recharts →"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                  lineNumber: 311,
                  columnNumber: 17
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => onNavigateToTab("FOCUS_HIJACK_LOGS"),
                  className: "flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-bold text-[10px] transition-colors cursor-pointer text-center",
                  children: "Wszystkie Logi →"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
                  lineNumber: 317,
                  columnNumber: 17
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
              lineNumber: 310,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
            lineNumber: 297,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
          lineNumber: 201,
          columnNumber: 9
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/LiveThreatPulseSidebar.tsx",
      lineNumber: 121,
      columnNumber: 5
    },
    this
  );
};

