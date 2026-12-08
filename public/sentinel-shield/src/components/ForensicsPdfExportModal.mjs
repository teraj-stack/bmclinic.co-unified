import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import {
  X,
  CheckCircle2,
  Clock,
  Settings2,
  FileDown,
  Filter
} from "/sentinel-shield/vendor/lucide-react.js";
import { downloadNeutralizedThreatsPdf } from "/sentinel-shield/src/utils/forensicsPdfExporter.mjs";
export const ForensicsPdfExportModal = ({
  isOpen,
  onClose,
  threats,
  focusLogs
}) => {
  const [reportTitle, setReportTitle] = useState("SENTINEL INCIDENT RESPONSE & FORENSICS AUDIT DOSSIER");
  const [classification, setClassification] = useState("RESTRICTED FORENSIC LOG");
  const [investigatorUnit, setInvestigatorUnit] = useState("Sentinel Cyber Defense Lab / Forensic Unit Alpha-4E04");
  const [stationNode, setStationNode] = useState("WORKSTATION-SECURE-NODE");
  const [severityFilter, setSeverityFilter] = useState("ALL");
  const [includeFocusLogs, setIncludeFocusLogs] = useState(true);
  const [includeKillSnippets, setIncludeKillSnippets] = useState(true);
  const [includeExploitChains, setIncludeExploitChains] = useState(true);
  const [customNotes, setCustomNotes] = useState("");
  const [isExporting, setIsExporting] = useState(false);
  const [lastExportResult, setLastExportResult] = useState(null);
  if (!isOpen) return null;
  const targetThreatsCount = severityFilter === "ALL" ? threats.length : threats.filter((t) => t.severity === severityFilter).length;
  const handleExportPdf = async () => {
    setIsExporting(true);
    setLastExportResult(null);
    try {
      await new Promise((r) => setTimeout(r, 120));
      const result = await downloadNeutralizedThreatsPdf(threats, focusLogs, {
        reportTitle,
        classification,
        investigatorUnit,
        stationNode,
        filterSeverity: severityFilter,
        includeFocusLogs,
        includeKillSnippets,
        includeExploitChains,
        customNotes: customNotes.trim()
      });
      setLastExportResult({
        filename: result.filename,
        timestamp: result.timestamp,
        reportHash: result.reportHash,
        pages: result.stats.pages,
        threatsCount: result.stats.totalThreats
      });
    } catch (err) {
      console.error("Błąd podczas generowania raportu PDF:", err);
      alert("Nie udało się wygenerować raportu PDF: " + (err instanceof Error ? err.message : String(err)));
    } finally {
      setIsExporting(false);
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn", children: /* @__PURE__ */ jsxDEV(
    "div",
    {
      className: "w-full max-w-3xl bg-slate-900 border border-purple-500/40 rounded-2xl shadow-2xl shadow-purple-950/80 overflow-hidden flex flex-col max-h-[92vh]",
      onClick: (e) => e.stopPropagation(),
      children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-5 bg-gradient-to-r from-purple-950 via-slate-900 to-slate-900 border-b border-purple-800/40 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "p-2.5 rounded-xl bg-purple-600/20 border border-purple-500/40 text-purple-300", children: /* @__PURE__ */ jsxDEV(FileDown, { className: "w-6 h-6" }, void 0, false, {
              fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
              lineNumber: 93,
              columnNumber: 15
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
              lineNumber: 92,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV("h3", { className: "text-lg font-black text-white tracking-tight", children: "Eksport Raportu Kryminalistycznego PDF" }, void 0, false, {
                  fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                  lineNumber: 97,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-purple-900/60 text-purple-300 border border-purple-700/50", children: "ISO/IEC 27037 & RFC 3161" }, void 0, false, {
                  fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                  lineNumber: 100,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 96,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-0.5", children: "Generuj sformatowany, ostemplowany czasowo dokument PDF z podpisem kryptograficznym SHA-256 do celów audytu bezpieczeństwa i logów incydentów." }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 104,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
              lineNumber: 95,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
            lineNumber: 91,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: onClose,
              className: "p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 border border-transparent hover:border-slate-700 transition-all cursor-pointer",
              children: /* @__PURE__ */ jsxDEV(X, { className: "w-5 h-5" }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 113,
                columnNumber: 13
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
              lineNumber: 109,
              columnNumber: 11
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
          lineNumber: 90,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-5 overflow-y-auto space-y-5 text-sm", children: [
          lastExportResult && /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-emerald-950/80 border border-emerald-500/50 flex items-start gap-3 animate-fadeIn", children: [
            /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-5 h-5 text-emerald-400 shrink-0 mt-0.5" }, void 0, false, {
              fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
              lineNumber: 122,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex-1", children: [
              /* @__PURE__ */ jsxDEV("h4", { className: "text-sm font-bold text-emerald-200", children: "Raport PDF został pomyślnie wygenerowany i pobrany!" }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 124,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-emerald-300/90", children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Plik:" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                    lineNumber: 129,
                    columnNumber: 21
                  }, this),
                  " ",
                  lastExportResult.filename
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                  lineNumber: 128,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Objętość:" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                    lineNumber: 132,
                    columnNumber: 21
                  }, this),
                  " ",
                  lastExportResult.pages,
                  " stron (",
                  lastExportResult.threatsCount,
                  " zagrożeń)"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                  lineNumber: 131,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "sm:col-span-2 truncate", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Hash SHA-256:" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                    lineNumber: 135,
                    columnNumber: 21
                  }, this),
                  " ",
                  lastExportResult.reportHash
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                  lineNumber: 134,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 127,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
              lineNumber: 123,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
            lineNumber: 121,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400 uppercase", children: "Zagrożeń w rejestrze" }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 145,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-lg font-black text-cyan-400 mt-0.5", children: targetThreatsCount }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 146,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500", children: [
                "z ",
                threats.length,
                " dostępnych"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 147,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
              lineNumber: 144,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400 uppercase", children: "Wpisy Fokusu" }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 150,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-lg font-black text-amber-400 mt-0.5", children: focusLogs.length }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 151,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500", children: "zdarzeń w RAM/Storage" }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 152,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
              lineNumber: 149,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400 uppercase", children: "Standard Daty" }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 155,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-lg font-black text-emerald-400 mt-0.5", children: "RFC 3339" }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 156,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500", children: "ISO 8601 UTC + Local" }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 157,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
              lineNumber: 154,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400 uppercase", children: "Pieczęć Integralności" }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 160,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-lg font-black text-purple-400 mt-0.5", children: "SHA-256" }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 161,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500", children: "Non-Repudiation Seal" }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 162,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
              lineNumber: 159,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
            lineNumber: 143,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxDEV("h4", { className: "text-xs font-black font-mono text-slate-300 uppercase tracking-wider flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV(Settings2, { className: "w-3.5 h-3.5 text-purple-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 169,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Parametry Raportu i Klauzule Bezpieczeństwa" }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 170,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
              lineNumber: 168,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("label", { className: "block text-xs font-bold text-slate-300 mb-1", children: "Tytuł Raportu Kryminalistycznego" }, void 0, false, {
                  fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                  lineNumber: 175,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "input",
                  {
                    type: "text",
                    value: reportTitle,
                    onChange: (e) => setReportTitle(e.target.value),
                    className: "w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500 font-sans"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                    lineNumber: 178,
                    columnNumber: 17
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 174,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("label", { className: "block text-xs font-bold text-slate-300 mb-1", children: "Klauzula Klasyfikacji (Security Clearance)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                  lineNumber: 187,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "select",
                  {
                    value: classification,
                    onChange: (e) => setClassification(e.target.value),
                    className: "w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500 font-mono",
                    children: [
                      /* @__PURE__ */ jsxDEV("option", { value: "RESTRICTED FORENSIC LOG", children: "RESTRICTED FORENSIC LOG (Domyślny Audyt)" }, void 0, false, {
                        fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                        lineNumber: 195,
                        columnNumber: 19
                      }, this),
                      /* @__PURE__ */ jsxDEV("option", { value: "TLP:AMBER", children: "TLP:AMBER (Ograniczone Rozpowszechnianie)" }, void 0, false, {
                        fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                        lineNumber: 196,
                        columnNumber: 19
                      }, this),
                      /* @__PURE__ */ jsxDEV("option", { value: "TLP:RED", children: "TLP:RED (Ściśle Tajne / Incydent Krytyczny)" }, void 0, false, {
                        fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                        lineNumber: 197,
                        columnNumber: 19
                      }, this),
                      /* @__PURE__ */ jsxDEV("option", { value: "TLP:GREEN", children: "TLP:GREEN (Współdzielenie w Zespole)" }, void 0, false, {
                        fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                        lineNumber: 198,
                        columnNumber: 19
                      }, this),
                      /* @__PURE__ */ jsxDEV("option", { value: "TLP:CLEAR", children: "TLP:CLEAR (Raport Jawny / Post-Mortem)" }, void 0, false, {
                        fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                        lineNumber: 199,
                        columnNumber: 19
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                    lineNumber: 190,
                    columnNumber: 17
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 186,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("label", { className: "block text-xs font-bold text-slate-300 mb-1", children: "Jednostka Śledcza / Operator" }, void 0, false, {
                  fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                  lineNumber: 204,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "input",
                  {
                    type: "text",
                    value: investigatorUnit,
                    onChange: (e) => setInvestigatorUnit(e.target.value),
                    className: "w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500 font-sans"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                    lineNumber: 207,
                    columnNumber: 17
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 203,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("label", { className: "block text-xs font-bold text-slate-300 mb-1", children: "Identyfikator Węzła / Stacji Roboczej" }, void 0, false, {
                  fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                  lineNumber: 216,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "input",
                  {
                    type: "text",
                    value: stationNode,
                    onChange: (e) => setStationNode(e.target.value),
                    className: "w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                    lineNumber: 219,
                    columnNumber: 17
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 215,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
              lineNumber: 173,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-3", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2", children: [
                /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-bold text-slate-300 flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxDEV(Filter, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                    lineNumber: 232,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Zakres Zagrożeń (Filtr Poziomu Ryzyka):" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                    lineNumber: 233,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                  lineNumber: 231,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 flex-wrap", children: ["ALL", "CRITICAL", "EXTREME", "HIGH"].map((sev) => /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSeverityFilter(sev),
                    className: `px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${severityFilter === sev ? "bg-purple-600 text-white shadow-md shadow-purple-900/50" : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"}`,
                    children: sev === "ALL" ? "Wszystkie (" + threats.length + ")" : sev
                  },
                  sev,
                  false,
                  {
                    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                    lineNumber: 237,
                    columnNumber: 21
                  },
                  this
                )) }, void 0, false, {
                  fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                  lineNumber: 235,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 230,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-2", children: [
                /* @__PURE__ */ jsxDEV("label", { className: "flex items-center space-x-2 text-xs text-slate-300 cursor-pointer select-none", children: [
                  /* @__PURE__ */ jsxDEV(
                    "input",
                    {
                      type: "checkbox",
                      checked: includeFocusLogs,
                      onChange: (e) => setIncludeFocusLogs(e.target.checked),
                      className: "rounded border-slate-700 text-purple-600 focus:ring-purple-500 bg-slate-900"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                      lineNumber: 256,
                      columnNumber: 19
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV("span", { children: "Rejestr Przechwyceń Fokusu" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                    lineNumber: 262,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                  lineNumber: 255,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("label", { className: "flex items-center space-x-2 text-xs text-slate-300 cursor-pointer select-none", children: [
                  /* @__PURE__ */ jsxDEV(
                    "input",
                    {
                      type: "checkbox",
                      checked: includeKillSnippets,
                      onChange: (e) => setIncludeKillSnippets(e.target.checked),
                      className: "rounded border-slate-700 text-purple-600 focus:ring-purple-500 bg-slate-900"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                      lineNumber: 266,
                      columnNumber: 19
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV("span", { children: "Kody Likwidacji (Python Kill-Chain)" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                    lineNumber: 272,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                  lineNumber: 265,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("label", { className: "flex items-center space-x-2 text-xs text-slate-300 cursor-pointer select-none", children: [
                  /* @__PURE__ */ jsxDEV(
                    "input",
                    {
                      type: "checkbox",
                      checked: includeExploitChains,
                      onChange: (e) => setIncludeExploitChains(e.target.checked),
                      className: "rounded border-slate-700 text-purple-600 focus:ring-purple-500 bg-slate-900"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                      lineNumber: 276,
                      columnNumber: 19
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV("span", { children: "Łańcuchy Eksploatacji (Exploit Chain)" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                    lineNumber: 282,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                  lineNumber: 275,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 254,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
              lineNumber: 229,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("label", { className: "block text-xs font-bold text-slate-300 mb-1", children: "Notatka Kryminalistyczna Śledczego (Opcjonalnie):" }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 289,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV(
                "textarea",
                {
                  value: customNotes,
                  onChange: (e) => setCustomNotes(e.target.value),
                  placeholder: "Np.: Potwierdzono neutralizację nakładki Flutter Desktop na stacji roboczej. Wszystkie uchwyty okienne odzyskane.",
                  rows: 2,
                  className: "w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500 resize-none font-sans"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                  lineNumber: 292,
                  columnNumber: 15
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
              lineNumber: 288,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
            lineNumber: 167,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
          lineNumber: 118,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-slate-400 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(Clock, { className: "w-3.5 h-3.5 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
              lineNumber: 306,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Format: Standardowy dokument PDF (A4) ze stopkami i numeracją stron" }, void 0, false, {
              fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
              lineNumber: 307,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
            lineNumber: 305,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 w-full sm:w-auto", children: [
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                type: "button",
                onClick: onClose,
                className: "flex-1 sm:flex-none px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all cursor-pointer",
                children: "Zamknij"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 311,
                columnNumber: 13
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                type: "button",
                onClick: handleExportPdf,
                disabled: isExporting,
                className: "flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white text-xs font-black font-mono flex items-center justify-center gap-2 shadow-lg shadow-purple-950/60 border border-purple-400/50 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
                children: isExporting ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                    lineNumber: 327,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Generowanie PDF..." }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                    lineNumber: 328,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                  lineNumber: 326,
                  columnNumber: 17
                }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
                  /* @__PURE__ */ jsxDEV(FileDown, { className: "w-4 h-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                    lineNumber: 332,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Raport PDF (Forensics)" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                    lineNumber: 333,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                  lineNumber: 331,
                  columnNumber: 17
                }, this)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
                lineNumber: 319,
                columnNumber: 13
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
            lineNumber: 310,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
          lineNumber: 304,
          columnNumber: 9
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
      lineNumber: 85,
      columnNumber: 7
    },
    this
  ) }, void 0, false, {
    fileName: "/app/applet/src/components/ForensicsPdfExportModal.tsx",
    lineNumber: 84,
    columnNumber: 5
  }, this);
};

