import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import { motion, AnimatePresence } from "/sentinel-shield/vendor/framer-motion.js";
import {
  Zap,
  Copy,
  Check,
  Terminal,
  Layers,
  Unlink,
  RefreshCw,
  Code2,
  CheckCircle2,
  Sparkles
} from "/sentinel-shield/vendor/lucide-react.js";
import {
  ultraFreezeManager,
  ULTRA_SHORT_COMMANDS
} from "/sentinel-shield/src/utils/ultraFreezeLinksEngine.mjs";
export const UltraShortFreezeModal = ({
  isOpen,
  onClose
}) => {
  const [plugins, setPlugins] = useState(() => ultraFreezeManager.getPlugins());
  const [links, setLinks] = useState(() => ultraFreezeManager.getLinks());
  const [telemetry, setTelemetry] = useState(() => ultraFreezeManager.getTelemetry());
  const [selectedCmdKey, setSelectedCmdKey] = useState("powershell");
  const [selectedPluginId, setSelectedPluginId] = useState(plugins[0]?.id || "plug-01");
  const [copiedKey, setCopiedKey] = useState(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionSuccessBanner, setExecutionSuccessBanner] = useState(null);
  useEffect(() => {
    const unsub = ultraFreezeManager.subscribe(() => {
      setPlugins(ultraFreezeManager.getPlugins());
      setLinks(ultraFreezeManager.getLinks());
      setTelemetry(ultraFreezeManager.getTelemetry());
    });
    return () => unsub();
  }, []);
  if (!isOpen) return null;
  const currentCmd = ULTRA_SHORT_COMMANDS[selectedCmdKey];
  const selectedPlugin = plugins.find((p) => p.id === selectedPluginId) || plugins[0];
  const handleCopyCommand = (key, text) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };
  const handleExecuteAll = () => {
    setIsExecuting(true);
    setTimeout(() => {
      const res = ultraFreezeManager.executeUltraFreezeAndPluginImmobilization();
      setIsExecuting(false);
      setExecutionSuccessBanner({
        processes: res.processesFrozen,
        links: res.linksSevered,
        plugins: res.pluginsImmobilized
      });
      setTimeout(() => setExecutionSuccessBanner(null), 6e3);
    }, 900);
  };
  const handleReset = () => {
    ultraFreezeManager.resetAll();
    setExecutionSuccessBanner(null);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto font-sans", children: /* @__PURE__ */ jsxDEV(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.95, y: 10 },
      animate: { opacity: 1, scale: 1, y: 0 },
      exit: { opacity: 0, scale: 0.95, y: 10 },
      className: "w-full max-w-5xl bg-slate-950 border border-purple-500/50 rounded-2xl shadow-[0_0_50px_rgba(168,85,247,0.25)] overflow-hidden flex flex-col max-h-[92vh]",
      children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 sm:p-5 bg-gradient-to-r from-purple-950 via-slate-900 to-slate-950 border-b border-purple-500/40 flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "p-2.5 rounded-xl bg-purple-900/80 border border-purple-400/60 text-purple-200 shadow-lg shadow-purple-950", children: /* @__PURE__ */ jsxDEV(Zap, { className: "w-5 h-5 text-yellow-300 animate-bounce" }, void 0, false, {
              fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
              lineNumber: 87,
              columnNumber: 15
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
              lineNumber: 86,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxDEV("h2", { className: "text-lg sm:text-xl font-black text-white tracking-tight flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { children: "Maksymalnie Krótkie Polecenie Freeze & Wstrzykiwacz Wtyczek" }, void 0, false, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 92,
                  columnNumber: 19
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 91,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-700 text-[10px] font-mono font-bold", children: "0 ms NtSuspend + Reparse Severing" }, void 0, false, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 94,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 90,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 mt-0.5", children: "Błyskawiczne zamrożenie każdego typu malware, odcięcie złączy i linków plików oraz wstrzyknięcie kodu unieruchamiającego do wszystkich wtyczek w systemie." }, void 0, false, {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 98,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
              lineNumber: 89,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
            lineNumber: 85,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: onClose,
              className: "p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer",
              title: "Zamknij okno",
              children: "✕"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
              lineNumber: 104,
              columnNumber: 11
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
          lineNumber: 84,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(AnimatePresence, { children: executionSuccessBanner && /* @__PURE__ */ jsxDEV(
          motion.div,
          {
            initial: { height: 0, opacity: 0 },
            animate: { height: "auto", opacity: 1 },
            exit: { height: 0, opacity: 0 },
            className: "bg-gradient-to-r from-emerald-950 via-teal-950 to-emerald-950 border-b border-emerald-500/80 p-3 px-5 text-xs font-mono text-emerald-200 flex items-center justify-between",
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-4 h-4 text-emerald-400 animate-pulse shrink-0" }, void 0, false, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 123,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  /* @__PURE__ */ jsxDEV("strong", { children: "SUKCES WYKONANIA (0 MS):" }, void 0, false, {
                    fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                    lineNumber: 125,
                    columnNumber: 19
                  }, this),
                  " Zamrożono ",
                  /* @__PURE__ */ jsxDEV("strong", { children: executionSuccessBanner.processes }, void 0, false, {
                    fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                    lineNumber: 125,
                    columnNumber: 71
                  }, this),
                  " procesów malware, odcięto ",
                  /* @__PURE__ */ jsxDEV("strong", { children: executionSuccessBanner.links }, void 0, false, {
                    fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                    lineNumber: 125,
                    columnNumber: 149
                  }, this),
                  " złączy plików i zablokowano ",
                  /* @__PURE__ */ jsxDEV("strong", { children: executionSuccessBanner.plugins }, void 0, false, {
                    fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                    lineNumber: 125,
                    columnNumber: 225
                  }, this),
                  " wtyczek w systemie!"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 124,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 122,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-emerald-900 border border-emerald-500 text-[10px] font-bold", children: "100% ZABEZPIECZONE" }, void 0, false, {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 128,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
            lineNumber: 116,
            columnNumber: 13
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
          lineNumber: 114,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 sm:p-6 overflow-y-auto space-y-6 flex-1 text-xs font-mono", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 142,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "font-black text-white text-sm uppercase tracking-wider", children: "1. MAKSYMALNIE KRÓTKIE POLECENIE ZAMRAŻAJĄCE (ULTRA-SHORT 1-LINER)" }, void 0, false, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 143,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 141,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] text-purple-300 font-bold", children: [
                "Długość: ",
                /* @__PURE__ */ jsxDEV("strong", { className: "text-yellow-300", children: [
                  currentCmd.charCount,
                  " znaków"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 148,
                  columnNumber: 26
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 147,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
              lineNumber: 140,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-5 gap-2", children: Object.keys(ULTRA_SHORT_COMMANDS).map((k) => /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => setSelectedCmdKey(k),
                className: `p-2 rounded-xl border text-center transition-all cursor-pointer ${selectedCmdKey === k ? "bg-purple-900/90 text-white border-purple-400 shadow-md shadow-purple-950 font-black" : "bg-slate-900/80 text-slate-400 border-slate-800 hover:text-white"}`,
                children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] truncate", children: ULTRA_SHORT_COMMANDS[k].title.split("(")[0] }, void 0, false, {
                    fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                    lineNumber: 164,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-purple-300 opacity-80", children: [
                    ULTRA_SHORT_COMMANDS[k].charCount,
                    " zn."
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                    lineNumber: 165,
                    columnNumber: 19
                  }, this)
                ]
              },
              k,
              true,
              {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 155,
                columnNumber: 17
              },
              this
            )) }, void 0, false, {
              fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
              lineNumber: 153,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2 relative", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-slate-300", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] text-purple-300 font-bold flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-3.5 h-3.5 text-yellow-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                    lineNumber: 174,
                    columnNumber: 19
                  }, this),
                  currentCmd.title
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 173,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => handleCopyCommand(selectedCmdKey, currentCmd.command),
                    className: "px-3 py-1 rounded-lg bg-purple-950 hover:bg-purple-900 border border-purple-600 text-purple-200 flex items-center gap-1.5 transition-colors cursor-pointer text-[11px] font-bold",
                    children: copiedKey === selectedCmdKey ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
                      /* @__PURE__ */ jsxDEV(Check, { className: "w-3 h-3 text-emerald-400" }, void 0, false, {
                        fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                        lineNumber: 183,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: "Skopiowano!" }, void 0, false, {
                        fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                        lineNumber: 184,
                        columnNumber: 23
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                      lineNumber: 182,
                      columnNumber: 21
                    }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
                      /* @__PURE__ */ jsxDEV(Copy, { className: "w-3 h-3" }, void 0, false, {
                        fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                        lineNumber: 188,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: "Kopiuj 1-Liner" }, void 0, false, {
                        fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                        lineNumber: 189,
                        columnNumber: 23
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                      lineNumber: 187,
                      columnNumber: 21
                    }, this)
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                    lineNumber: 177,
                    columnNumber: 17
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 172,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("pre", { className: "p-3 rounded-lg bg-black/90 text-emerald-400 font-mono text-[11px] overflow-x-auto border border-purple-900/50 select-all whitespace-pre-wrap break-all", children: currentCmd.command }, void 0, false, {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 195,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-400", children: [
                "ℹ️ ",
                currentCmd.explanation
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 199,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
              lineNumber: 171,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
            lineNumber: 139,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-3 pt-3 border-t border-slate-800", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                /* @__PURE__ */ jsxDEV(Unlink, { className: "w-4 h-4 text-red-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 209,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "font-black text-white text-sm uppercase tracking-wider", children: "2. ODCIĘCIE ZŁĄCZY I LINKÓW MIĘDZY PLIKAMI (NTFS JUNCTIONS, SYMLINKS, IPC)" }, void 0, false, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 210,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 208,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] text-slate-400", children: [
                "Zidentyfikowano: ",
                /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: [
                  links.length,
                  " złączy"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 215,
                  columnNumber: 34
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 214,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
              lineNumber: 207,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-2.5", children: links.map((link) => {
              const isSevered = link.status === "SEVERED_FREEZED";
              return /* @__PURE__ */ jsxDEV(
                "div",
                {
                  className: `p-3 rounded-xl border transition-all ${isSevered ? "bg-emerald-950/40 border-emerald-500/60" : "bg-slate-900/80 border-red-500/40"}`,
                  children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between gap-2 mb-1", children: [
                      /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-purple-300 text-[10px] font-bold", children: link.linkType }, void 0, false, {
                        fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                        lineNumber: 232,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded text-[10px] font-bold border ${isSevered ? "bg-emerald-950 text-emerald-300 border-emerald-600" : "bg-red-950 text-red-300 border-red-700 animate-pulse"}`, children: isSevered ? "ODCIĘTE & ZAMROŻONE (0 MS)" : `RYZYKO ESKALACJI: ${link.riskScore}%` }, void 0, false, {
                        fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                        lineNumber: 235,
                        columnNumber: 23
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                      lineNumber: 231,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "space-y-0.5 text-[10px]", children: [
                      /* @__PURE__ */ jsxDEV("div", { className: "text-slate-300 truncate", title: link.sourcePath, children: [
                        "Źródło: ",
                        /* @__PURE__ */ jsxDEV("code", { className: "text-yellow-300", children: link.sourcePath }, void 0, false, {
                          fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                          lineNumber: 246,
                          columnNumber: 33
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                        lineNumber: 245,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400 truncate", title: link.targetTarget, children: [
                        "Cel / Hook: ",
                        /* @__PURE__ */ jsxDEV("code", { className: "text-red-300", children: link.targetTarget }, void 0, false, {
                          fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                          lineNumber: 249,
                          columnNumber: 37
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                        lineNumber: 248,
                        columnNumber: 23
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                      lineNumber: 244,
                      columnNumber: 21
                    }, this)
                  ]
                },
                link.id,
                true,
                {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 223,
                  columnNumber: 19
                },
                this
              );
            }) }, void 0, false, {
              fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
              lineNumber: 219,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
            lineNumber: 206,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-3 pt-3 border-t border-slate-800", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                /* @__PURE__ */ jsxDEV(Layers, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 262,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "font-black text-white text-sm uppercase tracking-wider", children: "3. KOD UNIERUCHAMIAJĄCY WPISANY W KAŻDĄ WTYCZKĘ SYSTEMOWĄ" }, void 0, false, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 263,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 261,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] text-cyan-300", children: [
                "Wtyczki w systemie: ",
                /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: [
                  plugins.length,
                  " chronionych"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 268,
                  columnNumber: 37
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 267,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
              lineNumber: 260,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-4", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-5 space-y-2", children: plugins.map((plugin) => {
                const isSelected = plugin.id === selectedPluginId;
                const isImmobilized = plugin.status === "IMMOBILIZED";
                return /* @__PURE__ */ jsxDEV(
                  "div",
                  {
                    onClick: () => setSelectedPluginId(plugin.id),
                    className: `p-2.5 rounded-xl border cursor-pointer transition-all ${isSelected ? "bg-cyan-950/80 border-cyan-400 shadow-md shadow-cyan-950" : "bg-slate-900/80 border-slate-800 hover:border-slate-700"}`,
                    children: [
                      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                        /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-white text-[11px] truncate", children: plugin.name }, void 0, false, {
                          fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                          lineNumber: 292,
                          columnNumber: 25
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { className: `px-1.5 py-0.2 rounded text-[9px] font-bold border ${isImmobilized ? "bg-emerald-950 text-emerald-300 border-emerald-600" : "bg-yellow-950 text-yellow-300 border-yellow-700"}`, children: isImmobilized ? "ZABLOKOWANA" : "GOTOWA" }, void 0, false, {
                          fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                          lineNumber: 295,
                          columnNumber: 25
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                        lineNumber: 291,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 mt-1 truncate", children: plugin.categoryLabel }, void 0, false, {
                        fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                        lineNumber: 304,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-cyan-300 font-mono mt-0.5 truncate", children: [
                        "Wstrzyknięcie: ",
                        plugin.immobilizationMethod
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                        lineNumber: 308,
                        columnNumber: 23
                      }, this)
                    ]
                  },
                  plugin.id,
                  true,
                  {
                    fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                    lineNumber: 282,
                    columnNumber: 21
                  },
                  this
                );
              }) }, void 0, false, {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 276,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-7 bg-slate-900/90 rounded-xl border border-slate-800 p-3 space-y-2 flex flex-col justify-between", children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-slate-300 mb-1", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-cyan-300 text-[11px] flex items-center gap-1.5", children: [
                      /* @__PURE__ */ jsxDEV(Code2, { className: "w-3.5 h-3.5" }, void 0, false, {
                        fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                        lineNumber: 321,
                        columnNumber: 23
                      }, this),
                      "Kod Wstrzykiwany: ",
                      selectedPlugin.categoryLabel
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                      lineNumber: 320,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV(
                      "button",
                      {
                        onClick: () => handleCopyCommand(selectedPlugin.id, selectedPlugin.codeSnippet),
                        className: "px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-[10px] font-bold transition-colors cursor-pointer",
                        children: copiedKey === selectedPlugin.id ? "Skopiowano!" : "Kopiuj Kod Wtyczki"
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                        lineNumber: 324,
                        columnNumber: 21
                      },
                      this
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                    lineNumber: 319,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("pre", { className: "p-2.5 rounded-lg bg-black text-cyan-300 font-mono text-[10px] overflow-x-auto border border-cyan-900/40 max-h-56 select-all whitespace-pre", children: selectedPlugin.codeSnippet }, void 0, false, {
                    fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                    lineNumber: 332,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 318,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded bg-slate-950 border border-slate-800 text-[10px] text-slate-400", children: [
                  "Ścieżka instalacji: ",
                  /* @__PURE__ */ jsxDEV("code", { className: "text-yellow-300", children: selectedPlugin.path }, void 0, false, {
                    fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                    lineNumber: 338,
                    columnNumber: 39
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 337,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 317,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
              lineNumber: 273,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
            lineNumber: 259,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
          lineNumber: 136,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 bg-slate-900/90 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-slate-400", children: [
            /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
              lineNumber: 350,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Ostatnie wykonanie: ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: telemetry.lastRunTimestamp }, void 0, false, {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 351,
                columnNumber: 39
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
              lineNumber: 351,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
            lineNumber: 349,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 w-full sm:w-auto", children: [
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleReset,
                className: "px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-bold transition-colors cursor-pointer",
                children: "Resetuj"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 355,
                columnNumber: 13
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleExecuteAll,
                disabled: isExecuting,
                className: "flex-1 sm:flex-initial px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 hover:from-purple-500 hover:to-red-500 text-white font-black shadow-lg shadow-purple-950/60 border border-purple-400/40 flex items-center justify-center gap-2 transition-all cursor-pointer",
                children: isExecuting ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
                  /* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-4 h-4 animate-spin" }, void 0, false, {
                    fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                    lineNumber: 369,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Wstrzykiwanie w toku..." }, void 0, false, {
                    fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                    lineNumber: 370,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 368,
                  columnNumber: 17
                }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
                  /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-yellow-300 animate-bounce" }, void 0, false, {
                    fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                    lineNumber: 374,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Uruchom Polecenie & Wstrzyknij do Wszystkich Wtyczek (0 ms)" }, void 0, false, {
                    fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                    lineNumber: 375,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                  lineNumber: 373,
                  columnNumber: 17
                }, this)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
                lineNumber: 362,
                columnNumber: 13
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
            lineNumber: 354,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
          lineNumber: 348,
          columnNumber: 9
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
      lineNumber: 77,
      columnNumber: 7
    },
    this
  ) }, void 0, false, {
    fileName: "/app/applet/src/components/UltraShortFreezeModal.tsx",
    lineNumber: 76,
    columnNumber: 5
  }, this);
};

