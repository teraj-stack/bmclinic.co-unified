import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const React = __vite__cjsImport1_react.__esModule ? __vite__cjsImport1_react.default : __vite__cjsImport1_react; const useState = __vite__cjsImport1_react["useState"];
import {
  Skull,
  Flame,
  ShieldCheck,
  Download,
  Trash2,
  X,
  Sparkles
} from "/sentinel-shield/vendor/lucide-react.js";
import { browserMalwareAutoScanner } from "/sentinel-shield/src/utils/browserMalwareAutoScanner.mjs";
export const DecapitationReportModal = ({
  isOpen,
  onClose
}) => {
  const [scannerState, setScannerState] = useState(() => browserMalwareAutoScanner.getState());
  const [filterLevel, setFilterLevel] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  React.useEffect(() => {
    const unsub = browserMalwareAutoScanner.subscribe((s) => setScannerState(s));
    return () => unsub();
  }, []);
  if (!isOpen) return null;
  const handleDownloadTxt = () => {
    const reportText = browserMalwareAutoScanner.generateForensicDecapitationReportText();
    const blob = new Blob([reportText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sentinel_malware_decapitation_report_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const handleTriggerManualScan = () => {
    browserMalwareAutoScanner.performScanCycle(true);
  };
  const filteredHistory = scannerState.decapitatedHistory.filter((item) => {
    const matchesFilter = filterLevel === "ALL" || item.threatLevel === filterLevel;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.vectorLocation.toLowerCase().includes(searchQuery.toLowerCase()) || item.threatType.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });
  return /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200", children: /* @__PURE__ */ jsxDEV("div", { className: "relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl bg-slate-950 border-2 border-rose-500/80 shadow-[0_0_60px_rgba(244,63,94,0.35)] overflow-hidden", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-5 border-b border-rose-500/30 bg-gradient-to-r from-rose-950/80 via-slate-950 to-slate-900 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-2xl bg-rose-900/60 border border-rose-500/80 text-rose-300 shadow-md", children: /* @__PURE__ */ jsxDEV(Skull, { className: "w-6 h-6 animate-pulse" }, void 0, false, {
          fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
          lineNumber: 62,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
          lineNumber: 61,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "text-lg font-black font-mono text-white tracking-wider", children: "ROZKAZ: UBÓJ GNID • TRWAŁE UNIESZKODLIWIENIE & ROZFRAGMENTOWANIE" }, void 0, false, {
              fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
              lineNumber: 66,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-rose-950 border border-rose-500 text-rose-300", children: "REAKCJA 0 MS" }, void 0, false, {
              fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
              lineNumber: 69,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
            lineNumber: 65,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 font-mono mt-0.5", children: [
            /* @__PURE__ */ jsxDEV("strong", { className: "text-rose-400", children: 'Rozkaz "Ubój gnid"' }, void 0, false, {
              fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
              lineNumber: 74,
              columnNumber: 17
            }, this),
            " = Trwałe unieszkodliwienie (ścięcie PE/MZ, odebranie tokenów ACL) i natychmiastowe rozfragmentowanie kodu malware w pamięci RAM/VRAM."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
            lineNumber: 73,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
          lineNumber: 64,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
        lineNumber: 60,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: onClose,
          className: "p-2 rounded-xl bg-slate-900 hover:bg-rose-950 border border-slate-700 hover:border-rose-500/50 text-slate-400 hover:text-white transition-all cursor-pointer",
          children: /* @__PURE__ */ jsxDEV(X, { className: "w-5 h-5" }, void 0, false, {
            fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
            lineNumber: 83,
            columnNumber: 13
          }, this)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
          lineNumber: 79,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
      lineNumber: 59,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-slate-900/50 border-b border-slate-800 font-mono text-xs", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-slate-950/80 border border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-slate-500 text-[10px]", children: "STAN AUTOSKANERA" }, void 0, false, {
          fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
          lineNumber: 90,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-emerald-400 font-black flex items-center gap-1.5 mt-0.5", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-ping" }, void 0, false, {
            fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
            lineNumber: 92,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: scannerState.isAutoScanEnabled ? "WŁĄCZONY" : "WYŁĄCZONY" }, void 0, false, {
            fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
            lineNumber: 93,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
          lineNumber: 91,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
        lineNumber: 89,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-slate-950/80 border border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-slate-500 text-[10px]", children: "ŁĄCZNA LICZBA SKANÓW" }, void 0, false, {
          fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
          lineNumber: 98,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-cyan-300 font-black mt-0.5", children: [
          scannerState.totalScansCount,
          " cykli"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
          lineNumber: 99,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
        lineNumber: 97,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-slate-950/80 border border-rose-900/40", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-slate-500 text-[10px]", children: "ZDEKAPITOWANE MALWARE" }, void 0, false, {
          fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
          lineNumber: 103,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-rose-400 font-black mt-0.5", children: [
          scannerState.totalDecapitatedCount,
          " obiektów"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
          lineNumber: 104,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
        lineNumber: 102,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-slate-950/80 border border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-slate-500 text-[10px]", children: "WYFRAGMENTOWANY RAM" }, void 0, false, {
          fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
          lineNumber: 108,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-amber-400 font-black mt-0.5", children: [
          (scannerState.totalDefragmentedBytesKb / 1024).toFixed(2),
          " MB"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
          lineNumber: 109,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
        lineNumber: 107,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
      lineNumber: 88,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-4 bg-slate-950/90 border-b border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 font-mono text-xs", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => browserMalwareAutoScanner.toggleAutoScan(),
            className: `px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${scannerState.isAutoScanEnabled ? "bg-emerald-950 text-emerald-300 border-emerald-500 hover:bg-emerald-900" : "bg-slate-900 text-slate-400 border-slate-700 hover:text-white"}`,
            children: [
              /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                lineNumber: 124,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: scannerState.isAutoScanEnabled ? "Auto-Skan: WŁĄCZONY" : "Auto-Skan: WYŁĄCZONY" }, void 0, false, {
                fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                lineNumber: 125,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
            lineNumber: 116,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleTriggerManualScan,
            disabled: scannerState.isCurrentlyScanning,
            className: "px-3 py-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-black flex items-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer",
            children: [
              /* @__PURE__ */ jsxDEV(Flame, { className: `w-3.5 h-3.5 ${scannerState.isCurrentlyScanning ? "animate-spin" : "animate-bounce"}` }, void 0, false, {
                fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                lineNumber: 133,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: scannerState.isCurrentlyScanning ? "SKANOWANIE & DEKAPITACJA..." : "SKANUJ & DEKAPITUJ TERAZ" }, void 0, false, {
                fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                lineNumber: 134,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
            lineNumber: 128,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1 bg-slate-900 px-2 py-1 rounded-xl border border-slate-800 text-[10px]", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Interwał:" }, void 0, false, {
            fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
            lineNumber: 139,
            columnNumber: 15
          }, this),
          [2, 4, 8].map((sec) => /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => browserMalwareAutoScanner.setScanInterval(sec),
              className: `px-1.5 py-0.5 rounded cursor-pointer ${scannerState.scanIntervalSeconds === sec ? "bg-rose-500 text-white font-bold" : "text-slate-400 hover:text-white"}`,
              children: [
                sec,
                "s"
              ]
            },
            sec,
            true,
            {
              fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
              lineNumber: 141,
              columnNumber: 17
            },
            this
          ))
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
          lineNumber: 138,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
        lineNumber: 115,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV(
          "input",
          {
            type: "text",
            placeholder: "Filtruj malware...",
            value: searchQuery,
            onChange: (e) => setSearchQuery(e.target.value),
            className: "px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-rose-500 w-full sm:w-44"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
            lineNumber: 157,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleDownloadTxt,
            className: "px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/50 text-cyan-300 font-bold flex items-center gap-1.5 transition-all cursor-pointer shrink-0",
            title: "Pobierz pełny raport kryminalistyczny z dekapitacji i defragmentacji w pliku .txt",
            children: [
              /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                lineNumber: 170,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Raport .txt" }, void 0, false, {
                fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                lineNumber: 171,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
            lineNumber: 165,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
        lineNumber: 156,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
      lineNumber: 114,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex-1 overflow-y-auto p-4 space-y-3 max-h-[480px]", children: filteredHistory.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "text-center py-12 text-slate-500 font-mono text-xs", children: "Brak zarejestrowanych zagrożeń spełniających wybrane kryteria filtracji." }, void 0, false, {
      fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
      lineNumber: 179,
      columnNumber: 13
    }, this) : filteredHistory.map((threat) => /* @__PURE__ */ jsxDEV(
      "div",
      {
        className: "p-4 rounded-2xl bg-slate-900/90 border border-rose-900/50 hover:border-rose-500/60 transition-all font-mono space-y-2 text-xs",
        children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "p-1.5 rounded-lg bg-rose-950 border border-rose-600 text-rose-300", children: /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                lineNumber: 191,
                columnNumber: 23
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                lineNumber: 190,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("div", { className: "font-black text-white text-sm", children: threat.name }, void 0, false, {
                  fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                  lineNumber: 194,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400", children: [
                  threat.threatType,
                  " • ID/PID: ",
                  /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold", children: threat.pidOrHwnd }, void 0, false, {
                    fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                    lineNumber: 196,
                    columnNumber: 55
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                  lineNumber: 195,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                lineNumber: 193,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
              lineNumber: 189,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded-full text-[10px] font-bold border ${threat.threatLevel === "CRITICAL" ? "bg-rose-950 text-rose-300 border-rose-600" : threat.threatLevel === "HIGH" ? "bg-amber-950 text-amber-300 border-amber-600" : "bg-yellow-950 text-yellow-300 border-yellow-600"}`, children: threat.threatLevel }, void 0, false, {
                fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                lineNumber: 202,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500", children: threat.decapitationTimestamp }, void 0, false, {
                fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                lineNumber: 211,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
              lineNumber: 201,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
            lineNumber: 188,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px] pt-1 border-t border-slate-800/80", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-slate-950 border border-rose-900/60", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "text-rose-400 font-bold flex items-center gap-1 mb-0.5", children: [
                /* @__PURE__ */ jsxDEV(Flame, { className: "w-3 h-3 text-rose-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                  lineNumber: 218,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "TRWAŁE UNIESZKODLIWIENIE (ŚCIĘCIE PE/MZ):" }, void 0, false, {
                  fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                  lineNumber: 219,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                lineNumber: 217,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-slate-300 text-[10px] leading-relaxed", children: threat.decapitationMethod }, void 0, false, {
                fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                lineNumber: 221,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
              lineNumber: 216,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-slate-950 border border-amber-900/60", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "text-amber-400 font-bold flex items-center gap-1 mb-0.5", children: [
                /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-3 h-3 text-amber-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                  lineNumber: 226,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "ROZFRAGMENTOWANIE KODU (",
                  threat.shreddedBytesKb,
                  " KB):"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                  lineNumber: 227,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                lineNumber: 225,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-slate-300 text-[10px] leading-relaxed", children: threat.defragmentationStatus }, void 0, false, {
                fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                lineNumber: 229,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
              lineNumber: 224,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
            lineNumber: 215,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-[10px] text-slate-500 pt-1", children: [
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Wektor: ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-slate-400", children: threat.vectorLocation }, void 0, false, {
                fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
                lineNumber: 234,
                columnNumber: 33
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
              lineNumber: 234,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: [
              "Pewność: ",
              threat.confidenceScore,
              "%"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
              lineNumber: 235,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
            lineNumber: 233,
            columnNumber: 17
          }, this)
        ]
      },
      threat.id,
      true,
      {
        fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
        lineNumber: 184,
        columnNumber: 15
      },
      this
    )) }, void 0, false, {
      fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
      lineNumber: 177,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between font-mono text-xs", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "text-slate-500 text-[11px]", children: "Skanowanie Browser DWM / DOM / VRAM / WebSockets • Sentinel Auto-Decapitation Blade" }, void 0, false, {
        fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
        lineNumber: 244,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => browserMalwareAutoScanner.clearHistory(),
          className: "px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-rose-950 border border-slate-800 hover:border-rose-700/50 text-slate-400 hover:text-rose-300 flex items-center gap-1.5 cursor-pointer transition-all",
          children: [
            /* @__PURE__ */ jsxDEV(Trash2, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
              lineNumber: 251,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Wyczyść Historię" }, void 0, false, {
              fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
              lineNumber: 252,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
          lineNumber: 247,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
      lineNumber: 243,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
    lineNumber: 56,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/app/applet/src/components/DecapitationReportModal.tsx",
    lineNumber: 55,
    columnNumber: 5
  }, this);
};

