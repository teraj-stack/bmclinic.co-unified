import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import { Terminal, Check, ShieldCheck, Download, Filter, Zap, Archive, FolderArchive } from "/sentinel-shield/vendor/lucide-react.js";
import { PYTHON_SCRIPTS } from "/sentinel-shield/src/data/pythonScripts.mjs";
import { CodeBlock } from "/sentinel-shield/src/components/CodeBlock.mjs";
import { downloadAllKillScriptsZip, downloadFile } from "/sentinel-shield/src/utils/offlinePackageExporter.mjs";
import { UltraShortFreezeModal } from "/sentinel-shield/src/components/UltraShortFreezeModal.mjs";
export const ScriptsLibrary = ({ selectedOS }) => {
  const [selectedScriptId, setSelectedScriptId] = useState(PYTHON_SCRIPTS[0].id);
  const [filterOS, setFilterOS] = useState("all");
  const [isUltraFreezeModalOpen, setIsUltraFreezeModalOpen] = useState(false);
  const [isExportingZip, setIsExportingZip] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const handleExportAllZip = async () => {
    setIsExportingZip(true);
    setExportSuccess(false);
    try {
      await downloadAllKillScriptsZip();
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 4e3);
    } catch (err) {
      console.error("Błąd podczas pakowania skryptów do ZIP:", err);
    } finally {
      setIsExportingZip(false);
    }
  };
  const filteredScripts = PYTHON_SCRIPTS.filter((s) => {
    if (filterOS === "all") return true;
    return s.os.includes(filterOS);
  });
  const selectedScript = PYTHON_SCRIPTS.find((s) => s.id === selectedScriptId) || PYTHON_SCRIPTS[0];
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute -top-12 -right-12 w-48 h-48 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" }, void 0, false, {
        fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
        lineNumber: 45,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-purple-400 text-xs uppercase font-bold tracking-wider mb-1", children: [
            /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 49,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Kompletne Skrypty Ochronne (100% OFFLINE)" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 50,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 48,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Katalog Skryptów Pythona: Unieruchomienie, Kwarantanna i Likwidacja" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 53,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs px-2.5 py-0.5 rounded-full bg-purple-950/80 border border-purple-600/50 text-purple-300 font-mono", children: [
              PYTHON_SCRIPTS.length,
              " skryptów uboju"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 54,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 52,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-sm text-slate-400 mt-1 max-w-2xl", children: [
            "Wybierz odpowiednią strategię: od zamrażania w pamięci RAM i trwałej kwarantanny binarnej (",
            /* @__PURE__ */ jsxDEV("code", { className: "text-purple-400 font-mono", children: "NtSuspendProcess + icacls + IFEO" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 59,
              columnNumber: 106
            }, this),
            "), po bezwzględne zamykanie nakładek Win32 TopMost."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 58,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
          lineNumber: 47,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setIsUltraFreezeModalOpen(true),
              className: "flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-gradient-to-r from-amber-500 via-orange-600 to-red-600 hover:from-amber-400 hover:to-red-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-orange-950/40 border border-amber-300/40 transition-all cursor-pointer",
              title: "Generuj maksymalnie krótkie polecenie freeze, odetnij złącza i wstrzyknij kod do wtyczek",
              children: [
                /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-yellow-200" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                  lineNumber: 70,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "⚡ Mikro-Polecenie Freeze" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                  lineNumber: 71,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 65,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleExportAllZip,
              disabled: isExportingZip,
              className: "flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-purple-950/50 border border-purple-400/40 transition-all cursor-pointer disabled:opacity-60",
              title: `Eksportuj wszystkie ${PYTHON_SCRIPTS.length} skryptów uboju do pojedynczego archiwum .ZIP`,
              children: exportSuccess ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
                /* @__PURE__ */ jsxDEV(Check, { className: "w-4 h-4 text-emerald-300" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                  lineNumber: 83,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-200", children: "Pobrano archiwum .ZIP!" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                  lineNumber: 84,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 82,
                columnNumber: 17
              }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
                /* @__PURE__ */ jsxDEV(FolderArchive, { className: "w-4 h-4 text-purple-200" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                  lineNumber: 88,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: isExportingZip ? "Pakowanie archiwum ZIP..." : `Eksportuj Wszystkie Skrypty (.ZIP)` }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                  lineNumber: 89,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 87,
                columnNumber: 17
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 75,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
          lineNumber: 63,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
        lineNumber: 46,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-4 pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(Archive, { className: "w-4 h-4 text-purple-400 shrink-0" }, void 0, false, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 99,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: [
            /* @__PURE__ */ jsxDEV("strong", { className: "text-slate-200", children: "Przenoszenie na stację offline (Air-Gap):" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 101,
              columnNumber: 15
            }, this),
            " Pojedyncze archiwum ",
            /* @__PURE__ */ jsxDEV("code", { className: "text-purple-300 font-mono", children: "SENTINEL_WSZYSTKIE_SKRYPTY_UBOJU_OFFLINE.zip" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 101,
              columnNumber: 121
            }, this),
            " zawiera komplet ",
            PYTHON_SCRIPTS.length,
            " skryptów ",
            /* @__PURE__ */ jsxDEV("code", { className: "text-cyan-300 font-mono", children: ".py" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 101,
              columnNumber: 266
            }, this),
            ", skrypty wsadowe ",
            /* @__PURE__ */ jsxDEV("code", { className: "text-yellow-300 font-mono", children: ".bat" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 101,
              columnNumber: 336
            }, this),
            " / ",
            /* @__PURE__ */ jsxDEV("code", { className: "text-blue-300 font-mono", children: ".ps1" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 101,
              columnNumber: 394
            }, this),
            " oraz katalog z instrukcją."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 100,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
          lineNumber: 98,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs shrink-0 self-end sm:self-auto", children: [
          /* @__PURE__ */ jsxDEV(Filter, { className: "w-3.5 h-3.5 text-slate-500 ml-1.5" }, void 0, false, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 107,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setFilterOS("all"),
              className: `px-2.5 py-1 rounded-lg font-medium transition-colors ${filterOS === "all" ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white"}`,
              children: [
                "Wszystkie (",
                PYTHON_SCRIPTS.length,
                ")"
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 108,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setFilterOS("windows"),
              className: `px-2.5 py-1 rounded-lg font-medium transition-colors ${filterOS === "windows" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"}`,
              children: "Windows"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 116,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setFilterOS("linux"),
              className: `px-2.5 py-1 rounded-lg font-medium transition-colors ${filterOS === "linux" ? "bg-amber-600 text-white" : "text-slate-400 hover:text-white"}`,
              children: "Linux"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 124,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
          lineNumber: 106,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
        lineNumber: 97,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
      lineNumber: 44,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-5 space-y-3", children: filteredScripts.map((script) => {
        const isSelected = script.id === selectedScriptId;
        const isQuarantine = script.id === "quarantine_anti_respawn_lockout";
        return /* @__PURE__ */ jsxDEV(
          "div",
          {
            onClick: () => setSelectedScriptId(script.id),
            className: `p-4 rounded-xl border cursor-pointer transition-all ${isSelected ? isQuarantine ? "bg-purple-950/50 border-purple-500 text-white shadow-xl shadow-purple-950/40 ring-1 ring-purple-500" : "bg-slate-900 border-red-500/80 shadow-xl shadow-red-950/30 ring-1 ring-red-500/50" : "bg-slate-900/60 border-slate-800 hover:bg-slate-900/90 hover:border-slate-700"}`,
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxDEV(
                  "span",
                  {
                    className: `text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${isQuarantine ? "bg-purple-900 text-purple-200 border-purple-600" : isSelected ? "bg-red-950 text-red-300 border-red-800/80" : "bg-slate-800 text-slate-400 border-slate-700"}`,
                    children: script.badge
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                    lineNumber: 156,
                    columnNumber: 19
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-1 text-[10px] text-slate-500 font-mono", children: script.requiresPip ? /* @__PURE__ */ jsxDEV("span", { className: "text-amber-400", children: "pip install" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                  lineNumber: 170,
                  columnNumber: 23
                }, this) : /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400", children: "Zero-pip (Offline)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                  lineNumber: 172,
                  columnNumber: 23
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                  lineNumber: 168,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 155,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-white mt-2", children: script.title }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 177,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed", children: script.shortDesc }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 178,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 mt-3 pt-2 border-t border-slate-800/60 flex-wrap", children: script.keyFeatures.slice(0, 2).map((feat, idx) => /* @__PURE__ */ jsxDEV(
                "span",
                {
                  className: "text-[10px] bg-slate-950 text-slate-300 px-2 py-0.5 rounded border border-slate-800 truncate max-w-[200px]",
                  children: [
                    "✓ ",
                    feat
                  ]
                },
                idx,
                true,
                {
                  fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                  lineNumber: 184,
                  columnNumber: 21
                },
                this
              )) }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 182,
                columnNumber: 17
              }, this)
            ]
          },
          script.id,
          true,
          {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 144,
            columnNumber: 15
          },
          this
        );
      }) }, void 0, false, {
        fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
        lineNumber: 139,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-7 space-y-5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 mb-1", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-md text-xs font-bold bg-purple-950 text-purple-300 border border-purple-800/60", children: selectedScript.badge }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 203,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-slate-400", children: [
                "System: ",
                selectedScript.os.join(", ").toUpperCase()
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 206,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-emerald-400 font-bold ml-auto", children: "● 100% OFFLINE READY" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 209,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 202,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("h3", { className: "text-lg sm:text-xl font-bold text-white", children: selectedScript.title }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 213,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-300 mt-1", children: selectedScript.shortDesc }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 214,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 201,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300 flex items-start space-x-2.5", children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 219,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-white block mb-0.5", children: "Kiedy zastosować to rozwiązanie:" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 221,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: selectedScript.recommendedFor }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 222,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 220,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 218,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold uppercase text-slate-300 block", children: "Zasada działania algorytmu:" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 228,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("ul", { className: "space-y-1.5 pl-1", children: selectedScript.explanation.map((exp, idx) => /* @__PURE__ */ jsxDEV("li", { className: "flex items-start space-x-2 text-xs text-slate-400", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0 mt-1.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 234,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: exp }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 235,
                columnNumber: 21
              }, this)
            ] }, idx, true, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 233,
              columnNumber: 19
            }, this)) }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 231,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 227,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => downloadFile(`${selectedScript.id}.py`, selectedScript.code, "text/x-python;charset=utf-8"),
                  className: "flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-mono transition-colors",
                  title: "Pobierz tylko ten pojedynczy skrypt .py",
                  children: [
                    /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                      fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                      lineNumber: 249,
                      columnNumber: 19
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: [
                      "Pobierz plik (",
                      selectedScript.id,
                      ".py)"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                      lineNumber: 250,
                      columnNumber: 19
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                  lineNumber: 244,
                  columnNumber: 17
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: handleExportAllZip,
                  disabled: isExportingZip,
                  className: "flex items-center gap-1.5 px-3 py-1.5 bg-purple-950/80 hover:bg-purple-900/80 text-purple-200 border border-purple-700/50 rounded-lg text-xs font-mono transition-colors disabled:opacity-60",
                  title: "Pobierz wszystkie 17 skryptów w jednym pliku .zip",
                  children: [
                    /* @__PURE__ */ jsxDEV(FolderArchive, { className: "w-3.5 h-3.5 text-purple-300" }, void 0, false, {
                      fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                      lineNumber: 259,
                      columnNumber: 19
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: isExportingZip ? "Pakowanie..." : "Pobierz Całą Paczkę (.ZIP)" }, void 0, false, {
                      fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                      lineNumber: 260,
                      columnNumber: 19
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                  lineNumber: 253,
                  columnNumber: 17
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 243,
              columnNumber: 15
            }, this),
            selectedScript.requiresPip ? /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono text-amber-400", children: [
              "pip install ",
              selectedScript.pipPackages.join(" ")
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 265,
              columnNumber: 17
            }, this) : /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono text-emerald-400 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 270,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Czysty Python (Zero-pip)" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 271,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 269,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 242,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
          lineNumber: 200,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs text-slate-400", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-white flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 281,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Kod źródłowy skryptu Python" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 282,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 280,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-mono text-[11px]", children: "Brak telemetrii / 100% lokalne" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 284,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 279,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            CodeBlock,
            {
              code: selectedScript.code,
              language: "python",
              filename: `${selectedScript.id}.py`
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 287,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
          lineNumber: 278,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
        lineNumber: 198,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
      lineNumber: 137,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(
      UltraShortFreezeModal,
      {
        isOpen: isUltraFreezeModalOpen,
        onClose: () => setIsUltraFreezeModalOpen(false)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
        lineNumber: 297,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
    lineNumber: 42,
    columnNumber: 5
  }, this);
};

