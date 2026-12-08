import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import { Terminal, ShieldCheck, Download, Filter, Zap } from "/sentinel-toolkit/vendor/lucide-react.js";
import { PYTHON_SCRIPTS } from "/sentinel-toolkit/src/data/pythonScripts.mjs";
import { CodeBlock } from "/sentinel-toolkit/src/components/CodeBlock.mjs";
import { downloadFullOfflineBundle } from "/sentinel-toolkit/src/utils/offlinePackageExporter.mjs";
export const ScriptsLibrary = ({ selectedOS }) => {
  const [selectedScriptId, setSelectedScriptId] = useState(PYTHON_SCRIPTS[0].id);
  const [filterOS, setFilterOS] = useState("all");
  const filteredScripts = PYTHON_SCRIPTS.filter((s) => {
    if (filterOS === "all") return true;
    return s.os.includes(filterOS);
  });
  const selectedScript = PYTHON_SCRIPTS.find((s) => s.id === selectedScriptId) || PYTHON_SCRIPTS[0];
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute -top-12 -right-12 w-48 h-48 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" }, void 0, false, {
        fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
        lineNumber: 27,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-purple-400 text-xs uppercase font-bold tracking-wider mb-1", children: [
            /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 31,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Kompletne Skrypty Ochronne (100% OFFLINE)" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 32,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 30,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-bold text-white", children: "Katalog Skryptów Pythona: Unieruchomienie, Kwarantanna i Likwidacja" }, void 0, false, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 34,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-sm text-slate-400 mt-1 max-w-2xl", children: [
            "Wybierz odpowiednią strategię: od zamrażania w pamięci RAM i trwałej kwarantanny binarnej (",
            /* @__PURE__ */ jsxDEV("code", { className: "text-purple-400 font-mono", children: "NtSuspendProcess + icacls + IFEO" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 38,
              columnNumber: 106
            }, this),
            "), po bezwzględne zamykanie nakładek Win32 TopMost."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 37,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
          lineNumber: 29,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-end sm:items-center gap-3", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: downloadFullOfflineBundle,
              className: "flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-purple-700 via-pink-700 to-red-700 hover:from-purple-600 hover:to-red-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-purple-950/40 border border-purple-400/30 transition-all",
              title: "Pobierz wszystkie skrypty .py oraz skrypt ratunkowy .bat do uruchomienia offline",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                  lineNumber: 49,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Pakiet Offline (.bat + .py)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                  lineNumber: 50,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 44,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs", children: [
            /* @__PURE__ */ jsxDEV(Filter, { className: "w-3.5 h-3.5 text-slate-500 ml-1.5" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 55,
              columnNumber: 15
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
                lineNumber: 56,
                columnNumber: 15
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
                lineNumber: 64,
                columnNumber: 15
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
                lineNumber: 72,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 54,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
          lineNumber: 42,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
        lineNumber: 28,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
      lineNumber: 26,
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
                    lineNumber: 105,
                    columnNumber: 19
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-1 text-[10px] text-slate-500 font-mono", children: script.requiresPip ? /* @__PURE__ */ jsxDEV("span", { className: "text-amber-400", children: "pip install" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                  lineNumber: 119,
                  columnNumber: 23
                }, this) : /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400", children: "Zero-pip (Offline)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                  lineNumber: 121,
                  columnNumber: 23
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                  lineNumber: 117,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 104,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-white mt-2", children: script.title }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 126,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed", children: script.shortDesc }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 127,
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
                  lineNumber: 133,
                  columnNumber: 21
                },
                this
              )) }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 131,
                columnNumber: 17
              }, this)
            ]
          },
          script.id,
          true,
          {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 93,
            columnNumber: 15
          },
          this
        );
      }) }, void 0, false, {
        fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
        lineNumber: 88,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-7 space-y-5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 mb-1", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-md text-xs font-bold bg-purple-950 text-purple-300 border border-purple-800/60", children: selectedScript.badge }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 152,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-slate-400", children: [
                "System: ",
                selectedScript.os.join(", ").toUpperCase()
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 155,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-emerald-400 font-bold ml-auto", children: "● 100% OFFLINE READY" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 158,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 151,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("h3", { className: "text-lg sm:text-xl font-bold text-white", children: selectedScript.title }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 162,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-300 mt-1", children: selectedScript.shortDesc }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 163,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 150,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300 flex items-start space-x-2.5", children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 168,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-white block mb-0.5", children: "Kiedy zastosować to rozwiązanie:" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 170,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: selectedScript.recommendedFor }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 171,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 169,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 167,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold uppercase text-slate-300 block", children: "Zasada działania algorytmu:" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 177,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("ul", { className: "space-y-1.5 pl-1", children: selectedScript.explanation.map((exp, idx) => /* @__PURE__ */ jsxDEV("li", { className: "flex items-start space-x-2 text-xs text-slate-400", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0 mt-1.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 183,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: exp }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 184,
                columnNumber: 21
              }, this)
            ] }, idx, true, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 182,
              columnNumber: 19
            }, this)) }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 180,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 176,
            columnNumber: 13
          }, this),
          selectedScript.requiresPip ? /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs font-mono flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Instalacja zależności:" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 193,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("code", { className: "text-emerald-400 font-bold", children: [
              "pip install ",
              selectedScript.pipPackages.join(" ")
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 194,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 192,
            columnNumber: 15
          }, this) : /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-3 rounded-lg border border-emerald-800/40 text-xs font-mono flex items-center gap-2 text-emerald-400", children: [
            /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 200,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Ten skrypt nie wymaga uruchamiania 'pip install'. Działa od razu w czystym Pythonie." }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 201,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 199,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
          lineNumber: 149,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs text-slate-400", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-white flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 210,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Kod źródłowy skryptu Python" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
                lineNumber: 211,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 209,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-mono text-[11px]", children: "Brak telemetrii / 100% lokalne" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
              lineNumber: 213,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
            lineNumber: 208,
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
              lineNumber: 216,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
          lineNumber: 207,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
        lineNumber: 147,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
      lineNumber: 86,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ScriptsLibrary.tsx",
    lineNumber: 24,
    columnNumber: 5
  }, this);
};

