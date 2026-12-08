import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useRef = __vite__cjsImport1_react["useRef"];
import {
  X,
  Download,
  Copy,
  Check,
  FileJson,
  Share2,
  Upload,
  ShieldCheck,
  AlertCircle,
  Database,
  Lock,
  Terminal,
  HardDrive,
  Cpu,
  CheckCircle2,
  FileDown
} from "/sentinel-shield/vendor/lucide-react.js";
import {
  downloadThreatDatabaseJson,
  exportThreatsToJsonString,
  validateAndParseSentinelJson,
  mergeImportedThreats,
  extractGnidaSignatures
} from "/sentinel-shield/src/utils/threatDatabaseExporter.mjs";
import { downloadNeutralizedThreatsPdf } from "/sentinel-shield/src/utils/forensicsPdfExporter.mjs";
import { safeStorage } from "/sentinel-shield/src/utils/selfRepairSystem.mjs";
export const ThreatDatabaseExportModal = ({
  isOpen,
  onClose,
  threats,
  focusLogs,
  onThreatsUpdated
}) => {
  const [exportType, setExportType] = useState("FULL_THREAT_LEDGER");
  const [activeTab, setActiveTab] = useState("EXPORT");
  const [copied, setCopied] = useState(false);
  const [importStatus, setImportStatus] = useState(null);
  const fileInputRef = useRef(null);
  if (!isOpen) return null;
  const signatures = extractGnidaSignatures(threats);
  const jsonPreview = exportThreatsToJsonString(threats, focusLogs, true, exportType);
  const handleCopyJson = () => {
    navigator.clipboard.writeText(jsonPreview);
    setCopied(true);
    setTimeout(() => setCopied(false), 2e3);
  };
  const handleDownload = () => {
    downloadThreatDatabaseJson(threats, focusLogs, exportType);
  };
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result;
      if (!content) return;
      const result = validateAndParseSentinelJson(content);
      if (!result.valid || !result.packageData) {
        setImportStatus({
          success: false,
          message: result.error || "Nie udało się przetworzyć pliku JSON."
        });
        return;
      }
      const incomingThreats = result.packageData.neutralizedThreats || [];
      if (incomingThreats.length === 0) {
        setImportStatus({
          success: true,
          message: `Wczytano pomyślnie ${result.packageData.gnidaSignatures?.length || 0} sygnatur gnid (tryb sygnaturowy).`,
          added: 0,
          updated: 0
        });
        return;
      }
      const mergeResult = mergeImportedThreats(incomingThreats, threats);
      safeStorage.set("sentinel_custom_threats", mergeResult.merged);
      onThreatsUpdated(mergeResult.merged);
      setImportStatus({
        success: true,
        message: `Pomyślnie scalono bazę zagrożeń z zewnętrznej jednostki Sentinel!`,
        added: mergeResult.addedCount,
        updated: mergeResult.updatedCount
      });
    };
    reader.readAsText(file);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200", children: /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 border-2 border-cyan-500/60 rounded-2xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl shadow-cyan-950/60 overflow-hidden font-sans", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-5 bg-gradient-to-r from-slate-900 via-cyan-950/80 to-slate-900 border-b border-cyan-500/40 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-cyan-950 border border-cyan-400 text-cyan-300 shadow-md", children: /* @__PURE__ */ jsxDEV(Share2, { className: "w-6 h-6 text-cyan-300 animate-pulse" }, void 0, false, {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 109,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 108,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("h2", { className: "text-lg font-black text-white font-mono tracking-wide", children: "WSPÓŁDZIELENIE BAZY ZAGROŻEŃ & SYGNATUR GNID (JSON AIR-GAP)" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 113,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-cyan-900/80 text-cyan-300 border border-cyan-400/50 text-[10px] font-bold font-mono", children: "v4.2 SYNC" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 116,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 112,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 font-mono mt-0.5", children: "Eksportuj i importuj sygnatury zneutralizowanych gnid w formatach JSON między odizolowanymi stacjami roboczymi." }, void 0, false, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 120,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 111,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
        lineNumber: 107,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: onClose,
          className: "p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700 transition-colors cursor-pointer",
          children: /* @__PURE__ */ jsxDEV(X, { className: "w-5 h-5" }, void 0, false, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 130,
            columnNumber: 13
          }, this)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 126,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
      lineNumber: 106,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex border-b border-slate-800 bg-slate-900/60 px-5 pt-3 gap-2", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("EXPORT"),
          className: `px-4 py-2 rounded-t-xl font-mono text-xs font-bold flex items-center gap-2 border-t border-x transition-all cursor-pointer ${activeTab === "EXPORT" ? "bg-slate-950 text-cyan-300 border-cyan-500/50 shadow-md" : "bg-transparent text-slate-400 border-transparent hover:text-slate-200"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 144,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Eksport Bazy JSON (",
              threats.length,
              " Zagrożeń)"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 145,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 136,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("SIGNATURES_BROWSER"),
          className: `px-4 py-2 rounded-t-xl font-mono text-xs font-bold flex items-center gap-2 border-t border-x transition-all cursor-pointer ${activeTab === "SIGNATURES_BROWSER" ? "bg-slate-950 text-purple-300 border-purple-500/50 shadow-md" : "bg-transparent text-slate-400 border-transparent hover:text-slate-200"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Database, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 156,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Przeglądarka Sygnatur Gnid (",
              signatures.length,
              ")"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 157,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 148,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("IMPORT_MERGE"),
          className: `px-4 py-2 rounded-t-xl font-mono text-xs font-bold flex items-center gap-2 border-t border-x transition-all cursor-pointer ${activeTab === "IMPORT_MERGE" ? "bg-slate-950 text-emerald-300 border-emerald-500/50 shadow-md" : "bg-transparent text-slate-400 border-transparent hover:text-slate-200"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Upload, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 168,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Importuj & Scal Bazę z Innej Jednostki" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 169,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 160,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
      lineNumber: 135,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex-1 overflow-y-auto p-5 space-y-4", children: [
      activeTab === "EXPORT" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3", children: [
          /* @__PURE__ */ jsxDEV(
            "div",
            {
              onClick: () => setExportType("FULL_THREAT_LEDGER"),
              className: `p-3.5 rounded-xl border cursor-pointer transition-all ${exportType === "FULL_THREAT_LEDGER" ? "bg-cyan-950/40 border-cyan-400 shadow-lg shadow-cyan-950/40" : "bg-slate-900/60 border-slate-800 hover:border-slate-700"}`,
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between mb-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-xs font-mono text-cyan-300", children: "Pełna Kartoteka Zagrożeń" }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                    lineNumber: 190,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV(FileJson, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                    lineNumber: 191,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 189,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400", children: "Zawiera wszystkie szczegóły kryminalistyczne, wektory ataku, kroki uboju, skrypty Pythona i sygnatury." }, void 0, false, {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 193,
                  columnNumber: 19
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 181,
              columnNumber: 17
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "div",
            {
              onClick: () => setExportType("GNIDA_SIGNATURES_ONLY"),
              className: `p-3.5 rounded-xl border cursor-pointer transition-all ${exportType === "GNIDA_SIGNATURES_ONLY" ? "bg-purple-950/40 border-purple-400 shadow-lg shadow-purple-950/40" : "bg-slate-900/60 border-slate-800 hover:border-slate-700"}`,
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between mb-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-xs font-mono text-purple-300", children: "Tylko Sygnatury Gnid" }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                    lineNumber: 207,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV(Cpu, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                    lineNumber: 208,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 206,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400", children: "Kompaktowy słownik sum SHA256, reguł YARA, słów kluczowych i kodów zamrażania dla demonów." }, void 0, false, {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 210,
                  columnNumber: 19
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 198,
              columnNumber: 17
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "div",
            {
              onClick: () => setExportType("AIRGAP_RAPID_SYNC"),
              className: `p-3.5 rounded-xl border cursor-pointer transition-all ${exportType === "AIRGAP_RAPID_SYNC" ? "bg-emerald-950/40 border-emerald-400 shadow-lg shadow-emerald-950/40" : "bg-slate-900/60 border-slate-800 hover:border-slate-700"}`,
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between mb-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-xs font-mono text-emerald-300", children: "Szybki Pakiet Air-Gap" }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                    lineNumber: 224,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV(HardDrive, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                    lineNumber: 225,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 223,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400", children: "Zoptymalizowany pod kątem przenoszenia pendrive'em USB między wieloma jednostkami Sentinel." }, void 0, false, {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 227,
                  columnNumber: 19
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 215,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 180,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-inner", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs font-mono", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-slate-300", children: [
              /* @__PURE__ */ jsxDEV(Terminal, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                lineNumber: 237,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: [
                "Podgląd Wyjściowy JSON (",
                exportType,
                ")"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                lineNumber: 238,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 236,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => {
                    downloadNeutralizedThreatsPdf(threats, focusLogs, {
                      reportTitle: "SENTINEL INCIDENT RESPONSE & FORENSICS AUDIT DOSSIER",
                      classification: "RESTRICTED FORENSIC LOG"
                    });
                  },
                  className: "px-3 py-1 rounded bg-purple-700 hover:bg-purple-600 text-white font-bold flex items-center gap-1 cursor-pointer transition-colors shadow-md shadow-purple-950/60",
                  title: "Pobierz pełny sformatowany i ostemplowany czasowo raport PDF",
                  children: [
                    /* @__PURE__ */ jsxDEV(FileDown, { className: "w-3 h-3 text-yellow-300" }, void 0, false, {
                      fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                      lineNumber: 251,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Raport PDF (Forensics)" }, void 0, false, {
                      fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                      lineNumber: 252,
                      columnNumber: 23
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 241,
                  columnNumber: 21
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: handleCopyJson,
                  className: "px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center gap-1 cursor-pointer transition-colors",
                  children: [
                    copied ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3 h-3 text-emerald-400" }, void 0, false, {
                      fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                      lineNumber: 258,
                      columnNumber: 33
                    }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3 h-3" }, void 0, false, {
                      fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                      lineNumber: 258,
                      columnNumber: 82
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: copied ? "Skopiowano!" : "Kopiuj JSON" }, void 0, false, {
                      fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                      lineNumber: 259,
                      columnNumber: 23
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 254,
                  columnNumber: 21
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: handleDownload,
                  className: "px-3 py-1 rounded bg-cyan-600 hover:bg-cyan-500 text-black font-bold flex items-center gap-1 cursor-pointer transition-colors",
                  children: [
                    /* @__PURE__ */ jsxDEV(Download, { className: "w-3 h-3" }, void 0, false, {
                      fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                      lineNumber: 265,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Plik .json" }, void 0, false, {
                      fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                      lineNumber: 266,
                      columnNumber: 23
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 261,
                  columnNumber: 21
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 240,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 235,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("pre", { className: "p-4 text-[11px] font-mono text-cyan-300/90 bg-black/70 overflow-x-auto max-h-[300px] leading-relaxed select-all", children: jsonPreview }, void 0, false, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 270,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 234,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-mono text-slate-400 flex items-start gap-2.5", children: [
          /* @__PURE__ */ jsxDEV(Lock, { className: "w-4 h-4 text-cyan-400 shrink-0 mt-0.5" }, void 0, false, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 277,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-200 font-bold", children: "100% ZGODNOŚĆ Z AIR-GAP & OFFLINE MONOLITH:" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 279,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "mt-0.5", children: [
              "Plik JSON zawiera sumę kontrolną autentyczności ",
              /* @__PURE__ */ jsxDEV("code", { children: "airGapSyncHash" }, void 0, false, {
                fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                lineNumber: 281,
                columnNumber: 69
              }, this),
              ", co pozwala innym jednostkom Sentinel natychmiast zweryfikować integralność bazy bez potrzeby połączenia z siecią."
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 280,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 278,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 276,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
        lineNumber: 178,
        columnNumber: 13
      }, this),
      activeTab === "SIGNATURES_BROWSER" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs font-mono text-slate-400 pb-2 border-b border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { children: [
            "Zarejestrowane Sygnatury Gnid (",
            signatures.length,
            "):"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 292,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-purple-400", children: "YARA & Win32 PE Heuristics" }, void 0, false, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 293,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 291,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[460px] overflow-y-auto pr-1", children: signatures.map((sig) => /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: "p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-purple-500/50 transition-all space-y-2",
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800/60 font-bold", children: sig.signatureId }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                    lineNumber: 304,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("h4", { className: "text-sm font-bold text-white font-mono mt-1", children: sig.threatName }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                    lineNumber: 307,
                    columnNumber: 25
                  }, this),
                  sig.alias && /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 font-mono", children: [
                    "Alias: ",
                    sig.alias
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                    lineNumber: 308,
                    columnNumber: 39
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 303,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded text-[10px] font-bold font-mono ${sig.severity === "CRITICAL" ? "bg-red-950 text-red-300 border border-red-800" : "bg-amber-950 text-amber-300 border border-amber-800"}`, children: sig.severity }, void 0, false, {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 310,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                lineNumber: 302,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono text-slate-400 space-y-1", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "SHA256:" }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                    lineNumber: 319,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("code", { className: "text-cyan-300 text-[10px] truncate max-w-[280px]", children: sig.sha256Hash }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                    lineNumber: 320,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 318,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Kategoria:" }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                    lineNumber: 323,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-300", children: sig.category }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                    lineNumber: 324,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 322,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 flex-wrap", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Flagi PE:" }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                    lineNumber: 327,
                    columnNumber: 25
                  }, this),
                  sig.peStructuralFlags.map((flag, idx) => /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.5 rounded bg-slate-800 text-[9px] text-purple-300 border border-purple-800/40", children: flag }, idx, false, {
                    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                    lineNumber: 329,
                    columnNumber: 27
                  }, this))
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 326,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                lineNumber: 317,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-slate-800 text-[10px] font-mono text-slate-500 flex items-center justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Status: ",
                  /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-400", children: sig.status }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                    lineNumber: 337,
                    columnNumber: 37
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 337,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Entropia: ",
                  sig.entropy,
                  "/8.0"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 338,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                lineNumber: 336,
                columnNumber: 21
              }, this)
            ]
          },
          sig.signatureId,
          true,
          {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 298,
            columnNumber: 19
          },
          this
        )) }, void 0, false, {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 296,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
        lineNumber: 290,
        columnNumber: 13
      }, this),
      activeTab === "IMPORT_MERGE" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-dashed border-emerald-500/40 text-center space-y-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "w-12 h-12 mx-auto rounded-full bg-emerald-950 border border-emerald-400 flex items-center justify-center text-emerald-300", children: /* @__PURE__ */ jsxDEV(Upload, { className: "w-6 h-6 animate-bounce" }, void 0, false, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 351,
            columnNumber: 19
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 350,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-bold text-white font-mono", children: "Wgraj Plik Bazy Zagrożeń (.json) z Innej Jednostki Sentinel" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 354,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 font-mono mt-1 max-w-lg mx-auto", children: "Obsługuje pliki wyeksportowane z dowolnego węzła Sentinel Shield (Full Threat Ledger, Signatures Bundle lub AirGap Rapid Sync)." }, void 0, false, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 357,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 353,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "file",
              ref: fileInputRef,
              onChange: handleFileUpload,
              accept: ".json,application/json",
              className: "hidden"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 362,
              columnNumber: 17
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => fileInputRef.current?.click(),
              className: "px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-black font-bold font-mono text-xs shadow-lg shadow-emerald-950 transition-all cursor-pointer inline-flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsxDEV(Upload, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 374,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Wybierz Plik JSON z Dysku" }, void 0, false, {
                  fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                  lineNumber: 375,
                  columnNumber: 19
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 370,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 349,
          columnNumber: 15
        }, this),
        importStatus && /* @__PURE__ */ jsxDEV("div", { className: `p-4 rounded-xl border font-mono text-xs flex items-start gap-3 ${importStatus.success ? "bg-emerald-950/60 border-emerald-500/60 text-emerald-200" : "bg-red-950/60 border-red-500/60 text-red-200"}`, children: [
          importStatus.success ? /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-5 h-5 text-emerald-400 shrink-0 mt-0.5" }, void 0, false, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 386,
            columnNumber: 21
          }, this) : /* @__PURE__ */ jsxDEV(AlertCircle, { className: "w-5 h-5 text-red-400 shrink-0 mt-0.5" }, void 0, false, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 388,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "font-bold", children: importStatus.message }, void 0, false, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 391,
              columnNumber: 21
            }, this),
            importStatus.success && importStatus.added !== void 0 && /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-emerald-300/80 mt-1", children: [
              "Dodano nowych incydentów: ",
              /* @__PURE__ */ jsxDEV("strong", { children: importStatus.added }, void 0, false, {
                fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                lineNumber: 394,
                columnNumber: 51
              }, this),
              " | Zaktualizowano istniejących: ",
              /* @__PURE__ */ jsxDEV("strong", { children: importStatus.updated }, void 0, false, {
                fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                lineNumber: 394,
                columnNumber: 120
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 393,
              columnNumber: 23
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 390,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 380,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2 font-mono text-xs text-slate-400", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-slate-200 font-bold flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 404,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Procedura Dystrybucji Air-Gap w Odizolowanych Środowiskach:" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 405,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 403,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("ol", { className: "list-decimal list-inside space-y-1 text-[11px] leading-relaxed text-slate-400", children: [
            /* @__PURE__ */ jsxDEV("li", { children: "Wyeksportuj plik JSON na komputerze laboratoryjnym jednostki Sentinel." }, void 0, false, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 408,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("li", { children: "Zapisz plik na sformatowanym nośniku USB (FAT32/exFAT)." }, void 0, false, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 409,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("li", { children: [
              "Przenieś nośnik na odizolowaną maszynę i kliknij ",
              /* @__PURE__ */ jsxDEV("em", { children: '"Wybierz Plik JSON z Dysku"' }, void 0, false, {
                fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                lineNumber: 410,
                columnNumber: 72
              }, this),
              "."
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 410,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("li", { children: "System automatycznie zaktualizuje bazę sygnatur i zintegruje reguły uboju z lokalnym demonem NtSuspendProcess." }, void 0, false, {
              fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
              lineNumber: 411,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 407,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 402,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
        lineNumber: 348,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
      lineNumber: 174,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-4 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between text-xs font-mono", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3 text-slate-400", children: [
        /* @__PURE__ */ jsxDEV("span", { children: [
          "Baza aktywna: ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-cyan-300", children: [
            threats.length,
            " zagrożeń"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 421,
            columnNumber: 33
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 421,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 422,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: [
          "Sygnatury: ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-purple-300", children: [
            signatures.length,
            " reguł"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 423,
            columnNumber: 30
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
          lineNumber: 423,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
        lineNumber: 420,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleDownload,
            className: "px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold flex items-center gap-1.5 cursor-pointer shadow transition-all",
            children: [
              /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                lineNumber: 431,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Eksportuj Baza JSON" }, void 0, false, {
                fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
                lineNumber: 432,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 427,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: onClose,
            className: "px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold cursor-pointer transition-colors",
            children: "Zamknij"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
            lineNumber: 434,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
        lineNumber: 426,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
      lineNumber: 419,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
    lineNumber: 103,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/app/applet/src/components/ThreatDatabaseExportModal.tsx",
    lineNumber: 102,
    columnNumber: 5
  }, this);
};

