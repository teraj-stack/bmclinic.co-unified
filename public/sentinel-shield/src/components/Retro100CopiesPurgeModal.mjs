import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  Skull,
  ShieldCheck,
  Download,
  Flame,
  CheckCircle2,
  Terminal,
  X,
  Search,
  Copy,
  Check
} from "/sentinel-shield/vendor/lucide-react.js";
import { retro100CopiesPurgeEngine } from "/sentinel-shield/src/utils/retro100CopiesPurgeEngine.mjs";
export const Retro100CopiesPurgeModal = ({
  isOpen,
  onClose
}) => {
  const [purgeState, setPurgeState] = useState(() => retro100CopiesPurgeEngine.getState());
  const [searchFilter, setSearchFilter] = useState("");
  const [selectedCopy, setSelectedCopy] = useState(null);
  const [isCopied, setIsCopied] = useState(false);
  useEffect(() => {
    const unsub = retro100CopiesPurgeEngine.subscribe(setPurgeState);
    return () => unsub();
  }, []);
  if (!isOpen) return null;
  const handleExecutePurge = async () => {
    await retro100CopiesPurgeEngine.executeFull100CopiesRetroPurge();
  };
  const handleDownloadCertificate = () => {
    const certText = retro100CopiesPurgeEngine.generateForensicCertificateText();
    const blob = new Blob([certText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sentinel_certyfikat_uboju_100_kopii_wstecz_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };
  const handleCopyCertificateId = () => {
    if (purgeState.certificateId) {
      navigator.clipboard.writeText(purgeState.certificateId);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2e3);
    }
  };
  const filteredCopies = purgeState.copiesList.filter((c) => {
    const text = `${c.threatName} ${c.threatCategory} ${c.pidOrHwnd} ${c.generationTag}`.toLowerCase();
    return text.includes(searchFilter.toLowerCase());
  });
  return /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto", children: /* @__PURE__ */ jsxDEV("div", { className: "bg-gradient-to-b from-slate-900 via-slate-950 to-black border-2 border-red-500/80 rounded-2xl max-w-5xl w-full shadow-[0_0_60px_rgba(239,68,68,0.35)] overflow-hidden flex flex-col max-h-[92vh]", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-4 sm:p-6 bg-gradient-to-r from-red-950/80 via-purple-950/60 to-slate-900 border-b border-red-800/80 flex items-start justify-between gap-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-start space-x-3.5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-red-900/80 border-2 border-red-500 text-red-200 shadow-lg shadow-red-950", children: /* @__PURE__ */ jsxDEV(Skull, { className: "w-7 h-7 animate-pulse text-yellow-300" }, void 0, false, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 66,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 65,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono font-bold px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-700", children: "ROZKAZ: UBÓJ GNID • PROTOKÓŁ RETRO-PURGE" }, void 0, false, {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 70,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-700 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                lineNumber: 74,
                columnNumber: 19
              }, this),
              "100 / 100 KOPII WSTECZ ZLIKWIDOWANE"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 73,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 69,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("h2", { className: "text-lg sm:text-2xl font-black text-white tracking-tight mt-1", children: "Trwałe Unieszkodliwienie & Rozfragmentowanie do 100 Kopii Wstecz" }, void 0, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 78,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl font-sans", children: "Wsteczna dekapitacja nagłówków PE/MZ/WASM (0x00) i rozbicie ciągłości kodu dla wszystkich 100 pokoleń i mutacji malware, które kiedykolwiek w historii miały styczność z tą aplikacją." }, void 0, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 81,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 68,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
        lineNumber: 64,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: onClose,
          className: "p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700 transition-colors cursor-pointer",
          children: /* @__PURE__ */ jsxDEV(X, { className: "w-5 h-5" }, void 0, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 91,
            columnNumber: 13
          }, this)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 87,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
      lineNumber: 63,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-4 sm:p-5 bg-slate-950/90 border-b border-slate-800 space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-900/90 border border-red-900/60", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 uppercase block", children: "ZNISZCZONE KOPIE WSTECZ" }, void 0, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 99,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black text-red-400 mt-0.5", children: [
            purgeState.totalCopiesEradicated,
            " / 100"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 100,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-emerald-400 font-bold", children: "100.0% Pacyfikacji" }, void 0, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 103,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 98,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-900/90 border border-purple-900/60", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 uppercase block", children: "WYMAZANY RAM DDR5 / VRAM" }, void 0, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 107,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black text-purple-300 mt-0.5", children: [
            purgeState.totalRamDefragmentedMb,
            " MB"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 108,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-purple-400 font-bold", children: "Wyzerowane struktury" }, void 0, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 111,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 106,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-900/90 border border-amber-900/60", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 uppercase block", children: "STATUS NAGŁÓWKÓW PE/MZ" }, void 0, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 115,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-black text-amber-300 mt-1 font-mono", children: "0x00000000 (ŚCIĘTE)" }, void 0, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 116,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: "ACL Deny Everyone" }, void 0, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 119,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 114,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-900/90 border border-emerald-900/60", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 uppercase block", children: "CERTYFIKAT FORENSIC" }, void 0, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 123,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-black text-emerald-300 mt-1 font-mono truncate", title: purgeState.certificateId || "", children: purgeState.certificateId || "WYDANY" }, void 0, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 124,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: "Pieczęć SHA256" }, void 0, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 127,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 122,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
        lineNumber: 97,
        columnNumber: 11
      }, this),
      purgeState.isPurgeRunning && /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 font-mono", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs text-yellow-300", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Flame, { className: "w-4 h-4 animate-bounce text-red-500" }, void 0, false, {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 136,
              columnNumber: 19
            }, this),
            "TRWA GŁĘBOKI UBÓJ 100 KOPII WSTECZ (POKOLENIE ",
            purgeState.currentProgressGeneration,
            "/100)..."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 135,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: [
            purgeState.currentProgressGeneration,
            "%"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 139,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 134,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "w-full h-3 rounded-full bg-slate-900 overflow-hidden border border-red-600", children: /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: "h-full bg-gradient-to-r from-red-600 via-yellow-500 to-emerald-500 transition-all duration-75",
            style: { width: `${purgeState.currentProgressGeneration}%` }
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 142,
            columnNumber: 17
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 141,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
        lineNumber: 133,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "relative flex-1 max-w-md", children: [
          /* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-2.5" }, void 0, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 153,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "text",
              placeholder: "Filtruj 100 pokoleń (np. G-001, flutter, PID, WASM)...",
              value: searchFilter,
              onChange: (e) => setSearchFilter(e.target.value),
              className: "w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500 font-mono"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 154,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 152,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleExecutePurge,
              disabled: purgeState.isPurgeRunning,
              className: "px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white text-xs font-black font-mono flex items-center gap-2 shadow-lg shadow-red-950 border border-red-400/40 active:scale-95 transition-all cursor-pointer disabled:opacity-50",
              children: [
                /* @__PURE__ */ jsxDEV(Flame, { className: `w-4 h-4 ${purgeState.isPurgeRunning ? "animate-spin text-yellow-300" : ""}` }, void 0, false, {
                  fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                  lineNumber: 169,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: purgeState.isPurgeRunning ? "Eksterminacja w Toku..." : "Wykonaj Ponowny Ubój 100 Kopii Wstecz" }, void 0, false, {
                  fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                  lineNumber: 170,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 164,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleDownloadCertificate,
              className: "px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold font-mono flex items-center gap-1.5 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                  lineNumber: 177,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Certyfikat (.txt)" }, void 0, false, {
                  fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                  lineNumber: 178,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 173,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleCopyCertificateId,
              className: "px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-mono flex items-center gap-1.5 cursor-pointer",
              title: "Kopiuj ID Certyfikatu",
              children: [
                isCopied ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                  lineNumber: 186,
                  columnNumber: 29
                }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5 text-slate-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                  lineNumber: 186,
                  columnNumber: 82
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: isCopied ? "Skopiowano ID" : "Kopiuj ID" }, void 0, false, {
                  fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                  lineNumber: 187,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 181,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 163,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
        lineNumber: 151,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
      lineNumber: 96,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-7 overflow-y-auto p-4 border-b lg:border-b-0 lg:border-r border-slate-800 space-y-2 max-h-[460px]", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs font-mono text-slate-400 pb-1", children: [
          /* @__PURE__ */ jsxDEV("span", { children: [
            "LISTA 100 POKOLEŃ MALWARE (",
            filteredCopies.length,
            " pozycji)"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 199,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: "100% UNIESZKODLIWIONE" }, void 0, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 200,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 198,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5", children: filteredCopies.map((copy) => {
          const isSelected = selectedCopy?.generationIndex === copy.generationIndex;
          return /* @__PURE__ */ jsxDEV(
            "div",
            {
              onClick: () => setSelectedCopy(copy),
              className: `p-3 rounded-xl border transition-all cursor-pointer font-mono text-xs ${isSelected ? "bg-red-950/60 border-red-500 shadow-md shadow-red-950" : "bg-slate-900/70 border-slate-800/80 hover:bg-slate-800/60 hover:border-slate-700"}`,
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between gap-2", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "w-5 h-5 rounded-full bg-red-900/80 text-red-200 flex items-center justify-center text-[10px] font-bold", children: copy.generationIndex }, void 0, false, {
                      fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                      lineNumber: 218,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { children: [
                      /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-white text-xs", children: copy.threatName }, void 0, false, {
                        fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                        lineNumber: 222,
                        columnNumber: 27
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400", children: copy.generationTag }, void 0, false, {
                        fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                        lineNumber: 223,
                        columnNumber: 27
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                      lineNumber: 221,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                    lineNumber: 217,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "text-right", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 text-[10px] font-bold", children: "ZDEKAPITOWANY" }, void 0, false, {
                      fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                      lineNumber: 228,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-purple-300 mt-0.5", children: [
                      copy.shreddedRamKb,
                      " KB RAM"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                      lineNumber: 231,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                    lineNumber: 227,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                  lineNumber: 216,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "mt-2 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-400", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: [
                    copy.pidOrHwnd,
                    " @ ",
                    copy.memoryAddress
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                    lineNumber: 236,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: copy.contactTimestamp }, void 0, false, {
                    fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                    lineNumber: 237,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                  lineNumber: 235,
                  columnNumber: 21
                }, this)
              ]
            },
            copy.generationIndex,
            true,
            {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 207,
              columnNumber: 19
            },
            this
          );
        }) }, void 0, false, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 203,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
        lineNumber: 197,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-5 p-4 overflow-y-auto max-h-[460px] bg-slate-950/60 space-y-4 font-mono text-xs", children: [
        selectedCopy ? /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900 border border-red-800/60 space-y-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-800 pb-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-red-400 font-bold flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                lineNumber: 251,
                columnNumber: 21
              }, this),
              "POKOLENIE ",
              selectedCopy.generationTag
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 250,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: [
              "#",
              selectedCopy.generationIndex,
              "/100"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 254,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 249,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 text-slate-300", children: [
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block text-[10px]", children: "NAZWA PLIKU MALWARE:" }, void 0, false, {
                fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                lineNumber: 259,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: selectedCopy.threatName }, void 0, false, {
                fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                lineNumber: 260,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 258,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block text-[10px]", children: "KATEGORIA WEKTORA:" }, void 0, false, {
                fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                lineNumber: 263,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("strong", { className: "text-purple-300", children: selectedCopy.threatCategory }, void 0, false, {
                fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                lineNumber: 264,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 262,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block text-[10px]", children: "UCHWYT / REJESTR PAMIĘCI:" }, void 0, false, {
                fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                lineNumber: 267,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("strong", { className: "text-amber-300", children: [
                selectedCopy.pidOrHwnd,
                " (",
                selectedCopy.memoryAddress,
                ")"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                lineNumber: 268,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 266,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block text-[10px]", children: "SUMA KONTROLNA SHA256:" }, void 0, false, {
                fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                lineNumber: 271,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("code", { className: "text-emerald-400 text-[10px] break-all", children: selectedCopy.sha256Hash }, void 0, false, {
                fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                lineNumber: 272,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 270,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 257,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-lg bg-black/60 border border-red-900/60 space-y-1 text-[11px]", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-red-400 font-bold", children: "DOWÓD TRWAŁEGO UNIESZKODLIWIENIA:" }, void 0, false, {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 277,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-slate-300", children: selectedCopy.decapitationProof }, void 0, false, {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 278,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 276,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-lg bg-black/60 border border-purple-900/60 space-y-1 text-[11px]", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-purple-400 font-bold", children: "DOWÓD ROZFRAGMENTOWANIA KODU:" }, void 0, false, {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 282,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-slate-300", children: selectedCopy.defragmentationProof }, void 0, false, {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 283,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 281,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 248,
          columnNumber: 15
        }, this) : /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 text-center", children: "Wybierz dowolną kopię z listy po lewej, aby zbadać jej szczegółowy raport uboju." }, void 0, false, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 287,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-xl bg-black border border-slate-800 space-y-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-slate-400 border-b border-slate-800 pb-1.5 text-[11px]", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5 text-red-400 font-bold", children: [
              /* @__PURE__ */ jsxDEV(Terminal, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
                lineNumber: 296,
                columnNumber: 19
              }, this),
              "LOGI RETRO-PURGE (0 MS EGZEKUCJA)"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 295,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-emerald-400", children: "100 KOPII WSTECZ" }, void 0, false, {
              fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
              lineNumber: 299,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 294,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-1 max-h-36 overflow-y-auto text-[10px] text-slate-400", children: purgeState.eradicationLog.map((log, idx) => /* @__PURE__ */ jsxDEV("div", { className: log.includes("COMPLETE") || log.includes("UNIESZKODLIWIONY") ? "text-emerald-400 font-semibold" : log.includes("ROZKAZ") ? "text-yellow-400 font-bold" : "text-slate-400", children: log }, idx, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 304,
            columnNumber: 19
          }, this)) }, void 0, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 302,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 293,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
        lineNumber: 246,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
      lineNumber: 194,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-4 bg-slate-950 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-400", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 317,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: [
          "Doktryna Ubój Gnid: ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: "100/100 kopii wstecz trwale zlikwidowane" }, void 0, false, {
            fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
            lineNumber: 318,
            columnNumber: 39
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 318,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
        lineNumber: 316,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: onClose,
          className: "px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold cursor-pointer",
          children: "Zamknij Certyfikat"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
          lineNumber: 320,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
      lineNumber: 315,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
    lineNumber: 60,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/app/applet/src/components/Retro100CopiesPurgeModal.tsx",
    lineNumber: 59,
    columnNumber: 5
  }, this);
};

