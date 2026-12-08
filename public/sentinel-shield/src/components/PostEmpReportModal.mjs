import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import {
  X,
  Download,
  FileText,
  CheckCircle2,
  ShieldAlert,
  Cpu,
  HardDrive,
  Radio,
  Layers,
  Zap,
  Code
} from "/sentinel-shield/vendor/lucide-react.js";
import {
  downloadPostEmpReportFile,
  generatePostEmpReportText,
  generatePostEmpReportJson
} from "/sentinel-shield/src/utils/hexagonalLaserBarrierSystem.mjs";
export const PostEmpReportModal = ({
  report,
  isOpen,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState("overview");
  const [copied, setCopied] = useState(false);
  if (!isOpen || !report) return null;
  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2e3);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200", children: /* @__PURE__ */ jsxDEV("div", { className: "relative w-full max-w-5xl max-h-[90vh] bg-slate-950 border-2 border-cyan-500/80 rounded-2xl shadow-[0_0_60px_rgba(6,182,212,0.4)] flex flex-col overflow-hidden text-slate-200 font-sans", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between px-6 py-4 bg-gradient-to-r from-slate-900 via-cyan-950/80 to-slate-900 border-b border-cyan-500/40", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-cyan-950 border border-cyan-400 text-cyan-300 shadow-md", children: /* @__PURE__ */ jsxDEV(Zap, { className: "w-5 h-5 animate-bounce fill-cyan-400 text-cyan-300" }, void 0, false, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 43,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 42,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "text-lg font-black text-white tracking-wide font-mono", children: "RAPORT DIAGNOSTYCZNO-BOJOWY PO FALI ELEKTROMAGNETYCZNEJ" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 47,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500 text-emerald-300 font-mono text-xs font-bold", children: "100% UNIESZKODLIWIONYCH" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 50,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 46,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 font-mono mt-0.5", children: [
            "ID: ",
            /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300", children: report.id }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 55,
              columnNumber: 21
            }, this),
            " • Czas: ",
            /* @__PURE__ */ jsxDEV("span", { className: "text-yellow-300", children: report.reportTimestamp }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 55,
              columnNumber: 80
            }, this),
            " • Topologia: ",
            /* @__PURE__ */ jsxDEV("span", { className: "text-purple-300", children: "Model 4 Urządzeń (<=10m)" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 55,
              columnNumber: 159
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 54,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 45,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
        lineNumber: 41,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadPostEmpReportFile(report, "html"),
              className: "px-2.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-black font-mono font-bold text-xs flex items-center gap-1.5 shadow transition-all active:scale-95 cursor-pointer",
              title: "Pobierz gotowy raport HTML (do druku i offline)",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                  lineNumber: 68,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "HTML" }, void 0, false, {
                  fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                  lineNumber: 69,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 63,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadPostEmpReportFile(report, "json"),
              className: "px-2.5 py-1.5 rounded-lg bg-purple-900/80 hover:bg-purple-800 border border-purple-500/50 text-purple-200 font-mono font-bold text-xs flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer",
              title: "Pobierz surowe dane telemetryczne w formacie JSON",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                  lineNumber: 76,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "JSON" }, void 0, false, {
                  fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                  lineNumber: 77,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 71,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadPostEmpReportFile(report, "txt"),
              className: "px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono font-bold text-xs flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer",
              title: "Pobierz sformatowany log tekstowy TXT",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                  lineNumber: 84,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "TXT" }, void 0, false, {
                  fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                  lineNumber: 85,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 79,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 62,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: onClose,
            className: "p-2 rounded-xl bg-slate-900 hover:bg-red-950/60 border border-slate-800 hover:border-red-500/60 text-slate-400 hover:text-red-300 transition-all cursor-pointer",
            title: "Zamknij podgląd raportu",
            children: /* @__PURE__ */ jsxDEV(X, { className: "w-5 h-5" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 94,
              columnNumber: 15
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 89,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
        lineNumber: 60,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
      lineNumber: 40,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1 px-6 pt-3 bg-slate-900/90 border-b border-slate-800 text-xs font-mono overflow-x-auto", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("overview"),
          className: `px-4 py-2 rounded-t-lg font-bold transition-all cursor-pointer border-b-2 flex items-center gap-2 ${activeTab === "overview" ? "bg-slate-950 text-cyan-300 border-cyan-400 shadow-md" : "text-slate-400 hover:text-slate-200 border-transparent"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Layers, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 109,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Przegląd i Metryki" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 110,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 101,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("files"),
          className: `px-4 py-2 rounded-t-lg font-bold transition-all cursor-pointer border-b-2 flex items-center gap-2 ${activeTab === "files" ? "bg-slate-950 text-rose-400 border-rose-400 shadow-md" : "text-slate-400 hover:text-slate-200 border-transparent"}`,
          children: [
            /* @__PURE__ */ jsxDEV(HardDrive, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 121,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Unieszkodliwione w Plikach (",
              report.filesCount,
              ")"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 122,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 113,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("connectors"),
          className: `px-4 py-2 rounded-t-lg font-bold transition-all cursor-pointer border-b-2 flex items-center gap-2 ${activeTab === "connectors" ? "bg-slate-950 text-purple-400 border-purple-400 shadow-md" : "text-slate-400 hover:text-slate-200 border-transparent"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Cpu, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 133,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Unieszkodliwione w Złączach / PCIe / USB (",
              report.connectorsCount,
              ")"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 134,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 125,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("mesh4"),
          className: `px-4 py-2 rounded-t-lg font-bold transition-all cursor-pointer border-b-2 flex items-center gap-2 ${activeTab === "mesh4" ? "bg-slate-950 text-emerald-400 border-emerald-400 shadow-md" : "text-slate-400 hover:text-slate-200 border-transparent"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Radio, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 145,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Model 4 Urządzeń (< 10m)" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 146,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 137,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("rawText"),
          className: `px-4 py-2 rounded-t-lg font-bold transition-all cursor-pointer border-b-2 flex items-center gap-2 ${activeTab === "rawText" ? "bg-slate-950 text-yellow-400 border-yellow-400 shadow-md" : "text-slate-400 hover:text-slate-200 border-transparent"}`,
          children: [
            /* @__PURE__ */ jsxDEV(FileText, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 157,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Tekst TXT" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 158,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 149,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("rawJson"),
          className: `px-4 py-2 rounded-t-lg font-bold transition-all cursor-pointer border-b-2 flex items-center gap-2 ${activeTab === "rawJson" ? "bg-slate-950 text-cyan-400 border-cyan-400 shadow-md" : "text-slate-400 hover:text-slate-200 border-transparent"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Code, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 169,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "JSON Surowy" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 170,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 161,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
      lineNumber: 100,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex-1 overflow-y-auto p-6 space-y-6", children: [
      activeTab === "overview" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900 border border-slate-800 shadow-lg flex flex-col justify-between", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono text-slate-400 uppercase font-bold", children: "ŁĄCZNIE UNIESZKODLIWIONO" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 183,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-2xl sm:text-3xl font-black text-emerald-400 font-mono mt-1", children: [
              report.totalNeutralized,
              " / ",
              report.totalEvaluatedGnidas
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 184,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-emerald-500 font-mono mt-1 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3 h-3" }, void 0, false, {
                fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                lineNumber: 188,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Skuteczność: 100% PURGE" }, void 0, false, {
                fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                lineNumber: 189,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 187,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 182,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900 border border-rose-900/50 shadow-lg flex flex-col justify-between", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono text-rose-300 uppercase font-bold", children: "W PLIKACH (NTFS/EXE/DLL)" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 194,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-2xl sm:text-3xl font-black text-rose-400 font-mono mt-1", children: [
              report.filesCount,
              " ",
              /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-slate-400 font-normal", children: "zagrożeń" }, void 0, false, {
                fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                lineNumber: 196,
                columnNumber: 41
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 195,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-rose-400 font-mono mt-1", children: "Wyzerowany nagłówek MZ + ACL Deny" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 198,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 193,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900 border border-purple-900/50 shadow-lg flex flex-col justify-between", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono text-purple-300 uppercase font-bold", children: "W ZŁĄCZACH & MAGISTRALACH" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 204,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-2xl sm:text-3xl font-black text-purple-400 font-mono mt-1", children: [
              report.connectorsCount,
              " ",
              /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-slate-400 font-normal", children: "punktów" }, void 0, false, {
                fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                lineNumber: 206,
                columnNumber: 46
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 205,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-purple-300 font-mono mt-1", children: "PCIe, USB HID, RAM DDR5, Sockets" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 208,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 203,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900 border border-cyan-900/50 shadow-lg flex flex-col justify-between", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono text-cyan-300 uppercase font-bold", children: "PARAMETRY FALI EM" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 214,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-2xl sm:text-3xl font-black text-cyan-300 font-mono mt-1", children: [
              report.empWavePowerWatts,
              " ",
              /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-normal", children: "W" }, void 0, false, {
                fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                lineNumber: 216,
                columnNumber: 48
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 215,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-cyan-400 font-mono mt-1", children: [
              "Częstotliwość nośna: ",
              report.carrierFrequencyThz,
              " THz"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 218,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 213,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 181,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-cyan-950/40 to-slate-900 border border-cyan-500/40", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-cyan-300 font-mono font-bold text-sm mb-2", children: [
            /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 227,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "OCENA SKUTECZNOŚCI ROZWIĄZANIA (WARUNKI RZECZYWISTE):" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 228,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 226,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-300 leading-relaxed font-sans", children: report.conclusion }, void 0, false, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 230,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "mt-3 pt-3 border-t border-slate-800 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400", children: [
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Topologia Badawcza: ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: "Zamknięty Model 4 Urządzeń" }, void 0, false, {
                fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                lineNumber: 234,
                columnNumber: 45
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 234,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Promień Oddziaływania: ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-yellow-300", children: "<= 10 metrów" }, void 0, false, {
                fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                lineNumber: 235,
                columnNumber: 48
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 235,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Izolacja Oddziaływania Fali: ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-400", children: "W obrębie 1 urządzenia (lokalna neutralizacja)" }, void 0, false, {
                fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                lineNumber: 236,
                columnNumber: 54
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 236,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 233,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 225,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-800 pb-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-mono font-bold text-xs text-rose-300 flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV(HardDrive, { className: "w-4 h-4 text-rose-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                  lineNumber: 246,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Unieszkodliwione w Plikach (",
                  report.filesCount,
                  ")"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                  lineNumber: 247,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                lineNumber: 245,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => setActiveTab("files"),
                  className: "text-[11px] font-mono text-cyan-400 hover:underline cursor-pointer",
                  children: "Szczegóły →"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                  lineNumber: 249,
                  columnNumber: 21
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 244,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: report.filesBreakdown.slice(0, 4).map((f, i) => /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-slate-950 border border-rose-950 text-xs", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-slate-200 font-mono", children: f.name }, void 0, false, {
                fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                lineNumber: 259,
                columnNumber: 25
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 truncate font-mono", children: f.filePath }, void 0, false, {
                fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                lineNumber: 260,
                columnNumber: 25
              }, this)
            ] }, i, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 258,
              columnNumber: 23
            }, this)) }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 256,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 243,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-800 pb-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-mono font-bold text-xs text-purple-300 flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV(Cpu, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                  lineNumber: 270,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Unieszkodliwione w Złączach & Magistralach (",
                  report.connectorsCount,
                  ")"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                  lineNumber: 271,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                lineNumber: 269,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => setActiveTab("connectors"),
                  className: "text-[11px] font-mono text-cyan-400 hover:underline cursor-pointer",
                  children: "Szczegóły →"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                  lineNumber: 273,
                  columnNumber: 21
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 268,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: report.connectorsBreakdown.slice(0, 4).map((c, i) => /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-slate-950 border border-purple-950 text-xs", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-slate-200 font-mono flex items-center justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { children: c.name }, void 0, false, {
                  fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                  lineNumber: 284,
                  columnNumber: 27
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-purple-400", children: c.connectorType }, void 0, false, {
                  fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                  lineNumber: 285,
                  columnNumber: 27
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                lineNumber: 283,
                columnNumber: 25
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 truncate font-mono", children: c.hardwareAddressOrBus }, void 0, false, {
                fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
                lineNumber: 287,
                columnNumber: 25
              }, this)
            ] }, i, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 282,
              columnNumber: 23
            }, this)) }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 280,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 267,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 241,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
        lineNumber: 179,
        columnNumber: 13
      }, this),
      activeTab === "files" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-rose-950/40 border border-rose-800/40 text-xs text-rose-200 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { children: [
            "Wykryto i unieszkodliwiono ",
            /* @__PURE__ */ jsxDEV("strong", { children: [
              report.filesCount,
              " złośliwych binarek i bibliotek DLL"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 300,
              columnNumber: 50
            }, this),
            " na dysku NTFS."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 300,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "font-mono font-bold text-emerald-400", children: "STATUS: PE_WIPED / ACL_LOCKED" }, void 0, false, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 301,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 299,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "overflow-x-auto border border-slate-800 rounded-xl", children: /* @__PURE__ */ jsxDEV("table", { className: "w-full text-left text-xs font-mono", children: [
          /* @__PURE__ */ jsxDEV("thead", { className: "bg-slate-900 text-slate-300 border-b border-slate-800", children: /* @__PURE__ */ jsxDEV("tr", { children: [
            /* @__PURE__ */ jsxDEV("th", { className: "p-3", children: "Nazwa Pliku" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 308,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("th", { className: "p-3", children: "Ścieżka na Dysku" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 309,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("th", { className: "p-3", children: "Zastosowana Akcja" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 310,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("th", { className: "p-3", children: "Sabotaż PE" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 311,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("th", { className: "p-3", children: "Blokada ACL" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 312,
              columnNumber: 23
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 307,
            columnNumber: 21
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 306,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("tbody", { className: "divide-y divide-slate-800/60 bg-slate-950", children: report.filesBreakdown.map((f, i) => /* @__PURE__ */ jsxDEV("tr", { className: "hover:bg-slate-900/60 transition-colors", children: [
            /* @__PURE__ */ jsxDEV("td", { className: "p-3 font-bold text-rose-300", children: f.name }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 318,
              columnNumber: 25
            }, this),
            /* @__PURE__ */ jsxDEV("td", { className: "p-3 text-slate-400 truncate max-w-xs", children: f.filePath }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 319,
              columnNumber: 25
            }, this),
            /* @__PURE__ */ jsxDEV("td", { className: "p-3 text-slate-300", children: f.action }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 320,
              columnNumber: 25
            }, this),
            /* @__PURE__ */ jsxDEV("td", { className: "p-3", children: /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/50 text-[10px] font-bold", children: f.peSabotageStatus }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 322,
              columnNumber: 27
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 321,
              columnNumber: 25
            }, this),
            /* @__PURE__ */ jsxDEV("td", { className: "p-3", children: /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-500/50 text-[10px] font-bold", children: f.aclLockStatus }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 327,
              columnNumber: 27
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 326,
              columnNumber: 25
            }, this)
          ] }, i, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 317,
            columnNumber: 23
          }, this)) }, void 0, false, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 315,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 305,
          columnNumber: 17
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 304,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
        lineNumber: 298,
        columnNumber: 13
      }, this),
      activeTab === "connectors" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-purple-950/40 border border-purple-800/40 text-xs text-purple-200 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { children: [
            "Unieszkodliwiono ",
            /* @__PURE__ */ jsxDEV("strong", { children: [
              report.connectorsCount,
              " agresorów w magistralach sprzętowych i złączach wejścia/wyjścia"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 343,
              columnNumber: 40
            }, this),
            "."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 343,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "font-mono font-bold text-emerald-400", children: "STATUS: INTERFACES_PURGED" }, void 0, false, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 344,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 342,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "overflow-x-auto border border-slate-800 rounded-xl", children: /* @__PURE__ */ jsxDEV("table", { className: "w-full text-left text-xs font-mono", children: [
          /* @__PURE__ */ jsxDEV("thead", { className: "bg-slate-900 text-slate-300 border-b border-slate-800", children: /* @__PURE__ */ jsxDEV("tr", { children: [
            /* @__PURE__ */ jsxDEV("th", { className: "p-3", children: "Nazwa Zagrożenia" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 351,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("th", { className: "p-3", children: "Typ Złącza / Interfejsu" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 352,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("th", { className: "p-3", children: "Adres Sprzętowy / Magistrala" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 353,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("th", { className: "p-3", children: "Zastosowana Neutralizacja" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 354,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("th", { className: "p-3", children: "Stan Końcowy" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 355,
              columnNumber: 23
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 350,
            columnNumber: 21
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 349,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("tbody", { className: "divide-y divide-slate-800/60 bg-slate-950", children: report.connectorsBreakdown.map((c, i) => /* @__PURE__ */ jsxDEV("tr", { className: "hover:bg-slate-900/60 transition-colors", children: [
            /* @__PURE__ */ jsxDEV("td", { className: "p-3 font-bold text-purple-300", children: c.name }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 361,
              columnNumber: 25
            }, this),
            /* @__PURE__ */ jsxDEV("td", { className: "p-3", children: /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/50 text-[10px] font-bold", children: c.connectorType }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 363,
              columnNumber: 27
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 362,
              columnNumber: 25
            }, this),
            /* @__PURE__ */ jsxDEV("td", { className: "p-3 text-slate-400", children: c.hardwareAddressOrBus }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 367,
              columnNumber: 25
            }, this),
            /* @__PURE__ */ jsxDEV("td", { className: "p-3 text-slate-300", children: c.action }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 368,
              columnNumber: 25
            }, this),
            /* @__PURE__ */ jsxDEV("td", { className: "p-3", children: /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/50 text-[10px] font-bold", children: c.state }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 370,
              columnNumber: 27
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 369,
              columnNumber: 25
            }, this)
          ] }, i, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 360,
            columnNumber: 23
          }, this)) }, void 0, false, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 358,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 348,
          columnNumber: 17
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 347,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
        lineNumber: 341,
        columnNumber: 13
      }, this),
      activeTab === "mesh4" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900 border border-cyan-800/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h4", { className: "font-mono font-bold text-sm text-cyan-300", children: "ĆWICZENIA W WARUNKACH RZECZYWISTYCH: ZAMKNIĘTY MODEL 4 URZĄDZEŃ" }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 387,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-1 max-w-2xl", children: "Badanie skuteczności w obrębie niewielkich sieci lokalnych o dystansie do 10 metrów. Fala elektromagnetyczna propaguje przez sieć, lecz jej unieszkodliwianie działa precyzyjnie w obrębie danego urządzenia, nie uszkadzając połączeń mesh." }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 390,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 386,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-1.5 rounded-lg bg-cyan-950 border border-cyan-400 text-cyan-300 font-mono text-xs font-bold shrink-0", children: "ZASIĘG BADANIA: ≤ 10 METRÓW" }, void 0, false, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 394,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 385,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: report.devicesTelemetry.map((d) => /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-700", children: d.nodeId }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 403,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-yellow-300 font-bold", children: [
              d.distanceMeters,
              " m"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 406,
              columnNumber: 23
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 402,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-white text-xs font-mono", children: d.nodeName }, void 0, false, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 410,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-slate-400 font-mono", children: [
            "Rola: ",
            d.meshRole
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 411,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: d.status }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 413,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400", children: d.empImpact }, void 0, false, {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 414,
              columnNumber: 23
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 412,
            columnNumber: 21
          }, this)
        ] }, d.nodeId, true, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 401,
          columnNumber: 19
        }, this)) }, void 0, false, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 399,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
        lineNumber: 384,
        columnNumber: 13
      }, this),
      activeTab === "rawText" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-slate-400", children: "Sformatowany log raportu w formacie tekstowym:" }, void 0, false, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 426,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy(generatePostEmpReportText(report)),
              className: "px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-mono text-cyan-300 border border-slate-700 cursor-pointer",
              children: copied ? "✔ Skopiowano!" : "Kopiuj do Schowka"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 427,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 425,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("pre", { className: "p-4 rounded-xl bg-slate-900 text-slate-300 font-mono text-xs leading-relaxed overflow-x-auto border border-slate-800 max-h-96", children: generatePostEmpReportText(report) }, void 0, false, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 434,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
        lineNumber: 424,
        columnNumber: 13
      }, this),
      activeTab === "rawJson" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-slate-400", children: "Pełna struktura danych telemetrycznych w formacie JSON:" }, void 0, false, {
            fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
            lineNumber: 444,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy(generatePostEmpReportJson(report)),
              className: "px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-mono text-cyan-300 border border-slate-700 cursor-pointer",
              children: copied ? "✔ Skopiowano JSON!" : "Kopiuj JSON"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
              lineNumber: 445,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 443,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("pre", { className: "p-4 rounded-xl bg-slate-900 text-cyan-300 font-mono text-xs leading-relaxed overflow-x-auto border border-slate-800 max-h-96", children: generatePostEmpReportJson(report) }, void 0, false, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 452,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
        lineNumber: 442,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
      lineNumber: 175,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between px-6 py-3.5 bg-slate-900/90 border-t border-slate-800 text-xs font-mono text-slate-400", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "h-2 w-2 rounded-full bg-emerald-400 animate-pulse" }, void 0, false, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 463,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "Status: Raport zweryfikowany • Gotowy do archiwizacji i analizy powłamaniowej" }, void 0, false, {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 464,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
        lineNumber: 462,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: onClose,
          className: "px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold transition-all cursor-pointer",
          children: "Zamknij"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
          lineNumber: 466,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
      lineNumber: 461,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
    lineNumber: 37,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/app/applet/src/components/PostEmpReportModal.tsx",
    lineNumber: 36,
    columnNumber: 5
  }, this);
};

