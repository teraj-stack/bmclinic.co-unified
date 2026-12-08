import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useMemo = __vite__cjsImport1_react["useMemo"];
import {
  Shield,
  Sliders,
  Terminal,
  Download,
  Eye,
  Zap,
  Plus,
  X,
  ShieldAlert,
  Lock,
  Ban,
  Skull,
  KeyRound,
  Flame,
  FileCode2
} from "/sentinel-toolkit/vendor/lucide-react.js";
import { generateCustomPythonScript } from "/sentinel-toolkit/src/utils/customScriptBuilder.mjs";
import { CodeBlock } from "/sentinel-toolkit/src/components/CodeBlock.mjs";
import { downloadFullOfflineBundle } from "/sentinel-toolkit/src/utils/offlinePackageExporter.mjs";
import { ScriptWritingStudio } from "/sentinel-toolkit/src/components/ScriptWritingStudio.mjs";
export const ScriptGenerator = ({ initialOS }) => {
  const [subTab, setSubTab] = useState("studio");
  const [config, setConfig] = useState({
    os: initialOS || "windows",
    action: "hybrid_sabotage",
    pollIntervalMs: 300,
    checkFlutterDlls: true,
    checkFullScreenBounds: true,
    checkTopMostFlag: true,
    hotkey: "ctrl+alt+k",
    whitelist: ["explorer.exe", "taskmgr.exe", "discord.exe", "chrome.exe", "code.exe"],
    processKeywords: ["flutter", "flutter_runner", "dart.exe"],
    playAlertSound: true,
    logToConsole: true,
    runAsDaemon: false,
    enableFileQuarantine: true,
    enableIfeoBlock: true,
    peCorruptionMethod: "zero_mz_and_pe",
    aclInheritanceRemoval: true,
    aclDenyFullControl: true
  });
  const [newWhitelistItem, setNewWhitelistItem] = useState("");
  const [newKeywordItem, setNewKeywordItem] = useState("");
  const generatedCode = useMemo(() => {
    return generateCustomPythonScript(config);
  }, [config]);
  const handleAddWhitelist = () => {
    if (newWhitelistItem.trim() && !config.whitelist.includes(newWhitelistItem.trim().toLowerCase())) {
      setConfig({
        ...config,
        whitelist: [...config.whitelist, newWhitelistItem.trim().toLowerCase()]
      });
      setNewWhitelistItem("");
    }
  };
  const handleRemoveWhitelist = (item) => {
    setConfig({
      ...config,
      whitelist: config.whitelist.filter((w) => w !== item)
    });
  };
  const handleAddKeyword = () => {
    if (newKeywordItem.trim() && !config.processKeywords.includes(newKeywordItem.trim().toLowerCase())) {
      setConfig({
        ...config,
        processKeywords: [...config.processKeywords, newKeywordItem.trim().toLowerCase()]
      });
      setNewKeywordItem("");
    }
  };
  const handleRemoveKeyword = (item) => {
    setConfig({
      ...config,
      processKeywords: config.processKeywords.filter((k) => k !== item)
    });
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute -right-10 -bottom-10 w-48 h-48 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" }, void 0, false, {
        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
        lineNumber: 84,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-purple-400 text-xs uppercase font-bold tracking-wider mb-1", children: [
            /* @__PURE__ */ jsxDEV(Sliders, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 88,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Interaktywny Generator Kodu Python (100% OFFLINE)" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 89,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptGenerator.tsx",
            lineNumber: 87,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-bold text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Generator Skryptów: Uszkodzenie PE & Blokada ACL" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 92,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs px-2.5 py-0.5 rounded-full bg-red-950 text-red-300 border border-red-800 font-mono", children: "PE Sabotage Ready" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 93,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptGenerator.tsx",
            lineNumber: 91,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-sm text-slate-400 mt-1 max-w-2xl", children: [
            "Wygeneruj skrypt Pythona implementujący **trwałe uszkodzenie nagłówka PE (zerowanie sygnatury MZ/PE)**, **pancerną blokadę ACL (`icacls /inheritance:r /deny Everyone`)** oraz zamrażanie w RAM (",
            /* @__PURE__ */ jsxDEV("code", { className: "text-purple-400 font-mono", children: "NtSuspendProcess" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 98,
              columnNumber: 208
            }, this),
            ")."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptGenerator.tsx",
            lineNumber: 97,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptGenerator.tsx",
          lineNumber: 86,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: downloadFullOfflineBundle,
              className: "flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-purple-700 to-pink-700 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg text-xs font-semibold shadow-lg transition-all",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 107,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Pakiet (.bat + .py)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 108,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 103,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "select",
            {
              value: config.os,
              onChange: (e) => setConfig({ ...config, os: e.target.value }),
              className: "bg-slate-950 text-slate-200 border border-slate-700 rounded-lg px-3 py-2 text-xs font-semibold focus:outline-none focus:border-purple-500",
              children: [
                /* @__PURE__ */ jsxDEV("option", { value: "windows", children: "Windows 10 / 11" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 115,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "linux", children: "Linux (X11 / Wayland)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 116,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "macos", children: "macOS" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 117,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 110,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptGenerator.tsx",
          lineNumber: 102,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
        lineNumber: 85,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 pt-4 mt-4 border-t border-slate-800", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setSubTab("studio"),
            className: `px-4 py-2 rounded-xl text-xs font-black font-mono flex items-center gap-2 cursor-pointer transition-all ${subTab === "studio" ? "bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg shadow-purple-950/50" : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"}`,
            children: [
              /* @__PURE__ */ jsxDEV(FileCode2, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 132,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Studio Pisania Skryptów & Narzędzia Wypierania Gnid" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 133,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] bg-pink-950 text-pink-300 px-1.5 py-0.5 rounded border border-pink-700", children: "NOWE" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 134,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ScriptGenerator.tsx",
            lineNumber: 124,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setSubTab("generator"),
            className: `px-4 py-2 rounded-xl text-xs font-bold font-mono flex items-center gap-2 cursor-pointer transition-all ${subTab === "generator" ? "bg-purple-600 text-white shadow-lg shadow-purple-950/50" : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"}`,
            children: [
              /* @__PURE__ */ jsxDEV(Sliders, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 145,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Kreator Parametryczny & Generator PE Sabotage" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 146,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ScriptGenerator.tsx",
            lineNumber: 137,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
        lineNumber: 123,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ScriptGenerator.tsx",
      lineNumber: 83,
      columnNumber: 7
    }, this),
    subTab === "studio" ? /* @__PURE__ */ jsxDEV(ScriptWritingStudio, {}, void 0, false, {
      fileName: "/app/applet/src/components/ScriptGenerator.tsx",
      lineNumber: 152,
      columnNumber: 9
    }, this) : (
      /* Two Column Layout: Options and Generated Code */
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-5 space-y-5", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3", children: [
            /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-bold uppercase text-slate-300 flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 162,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Główna Metoda Reakcji & Neutralizacji" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 163,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 161,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-purple-400 font-mono font-bold", children: "TAKTYKA OBRONNA" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 165,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 160,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  type: "button",
                  onClick: () => setConfig({ ...config, action: "hybrid_sabotage" }),
                  className: `w-full p-3 rounded-xl text-left border transition-all ${config.action === "hybrid_sabotage" ? "bg-gradient-to-br from-purple-950/90 to-red-950/80 border-purple-400 text-purple-100 shadow-lg shadow-purple-950/50 ring-1 ring-purple-400/50" : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"}`,
                  children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold flex items-center justify-between text-purple-200", children: [
                      /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ jsxDEV(Flame, { className: "w-4 h-4 text-pink-400 animate-pulse" }, void 0, false, {
                          fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                          lineNumber: 181,
                          columnNumber: 21
                        }, this),
                        "★ HYBRYDOWY SABOTAŻ (PE Corrupt + ACL Deny + IFEO)"
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 180,
                        columnNumber: 19
                      }, this),
                      config.action === "hybrid_sabotage" && /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] bg-purple-500/30 text-purple-300 px-2 py-0.5 rounded font-mono font-bold", children: "MAKSYMALNA OCHRONA" }, void 0, false, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 185,
                        columnNumber: 21
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                      lineNumber: 179,
                      columnNumber: 17
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-purple-300/80 mt-1.5 leading-relaxed", children: "Najwyższy poziom restrykcji: natychmiastowe zamrożenie w RAM, fizyczne zniszczenie nagłówka PE pliku na dysku, zerwanie dziedziczenia ACL i blokada rejestru IFEO." }, void 0, false, {
                      fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                      lineNumber: 190,
                      columnNumber: 17
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 170,
                  columnNumber: 15
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  type: "button",
                  onClick: () => setConfig({ ...config, action: "corrupt_pe" }),
                  className: `w-full p-3 rounded-xl text-left border transition-all ${config.action === "corrupt_pe" ? "bg-red-950/80 border-red-500 text-red-100 shadow-md shadow-red-950/40 ring-1 ring-red-500/40" : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"}`,
                  children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold flex items-center justify-between text-red-200", children: [
                      /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4 text-red-400" }, void 0, false, {
                          fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                          lineNumber: 207,
                          columnNumber: 21
                        }, this),
                        "💥 Trwałe Uszkodzenie Nagłówka PE (DOS & NT Header Corruption)"
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 206,
                        columnNumber: 19
                      }, this),
                      config.action === "corrupt_pe" && /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-red-400" }, void 0, false, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 210,
                        columnNumber: 54
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                      lineNumber: 205,
                      columnNumber: 17
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-red-300/80 mt-1", children: [
                      "Nadpisuje bajty sygnatury ",
                      /* @__PURE__ */ jsxDEV("code", { className: "bg-red-950/80 px-1 rounded font-mono", children: "MZ" }, void 0, false, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 213,
                        columnNumber: 45
                      }, this),
                      " (0x5A4D) i nagłówka PE zerami. Windows odrzuca plik z błędem ",
                      /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-mono", children: "0xC000007B (STATUS_INVALID_IMAGE_FORMAT)" }, void 0, false, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 213,
                        columnNumber: 171
                      }, this),
                      "."
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                      lineNumber: 212,
                      columnNumber: 17
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 196,
                  columnNumber: 15
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  type: "button",
                  onClick: () => setConfig({ ...config, action: "acl_lockout" }),
                  className: `w-full p-3 rounded-xl text-left border transition-all ${config.action === "acl_lockout" ? "bg-amber-950/80 border-amber-500 text-amber-100 shadow-md shadow-amber-950/40 ring-1 ring-amber-500/40" : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"}`,
                  children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold flex items-center justify-between text-amber-200", children: [
                      /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ jsxDEV(KeyRound, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
                          fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                          lineNumber: 229,
                          columnNumber: 21
                        }, this),
                        "🔒 Blokada ACL (DACL Lockout / icacls /deny Everyone)"
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 228,
                        columnNumber: 19
                      }, this),
                      config.action === "acl_lockout" && /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-amber-400" }, void 0, false, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 232,
                        columnNumber: 55
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                      lineNumber: 227,
                      columnNumber: 17
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-amber-300/80 mt-1", children: [
                      "Odina wszelkie prawa (Execute, Read, Write) grupie Wszyscy (",
                      /* @__PURE__ */ jsxDEV("code", { className: "bg-amber-950/80 px-1 rounded font-mono", children: "*S-1-1-0" }, void 0, false, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 235,
                        columnNumber: 79
                      }, this),
                      "). Próba uruchomienia kończy się ",
                      /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-mono", children: "Access Denied (Błąd 5)" }, void 0, false, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 235,
                        columnNumber: 184
                      }, this),
                      "."
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                      lineNumber: 234,
                      columnNumber: 17
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 218,
                  columnNumber: 15
                },
                this
              ),
              /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-2 pt-1", children: [
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    type: "button",
                    onClick: () => setConfig({ ...config, action: "quarantine_lock" }),
                    className: `p-2.5 rounded-lg text-left border transition-all ${config.action === "quarantine_lock" ? "bg-purple-950/70 border-purple-500 text-purple-200" : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"}`,
                    children: [
                      /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-3.5 h-3.5 text-purple-400" }, void 0, false, {
                          fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                          lineNumber: 251,
                          columnNumber: 21
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "Kwarantanna Pliku" }, void 0, false, {
                          fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                          lineNumber: 252,
                          columnNumber: 21
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 250,
                        columnNumber: 19
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 mt-0.5", children: "Zmiana nazwy na .quarantine" }, void 0, false, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 254,
                        columnNumber: 19
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 241,
                    columnNumber: 17
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    type: "button",
                    onClick: () => setConfig({ ...config, action: "kill" }),
                    className: `p-2.5 rounded-lg text-left border transition-all ${config.action === "kill" ? "bg-rose-950/70 border-rose-500 text-rose-200" : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"}`,
                    children: [
                      /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxDEV(Ban, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
                          fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                          lineNumber: 267,
                          columnNumber: 21
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "Zwykły Kill (SIGKILL)" }, void 0, false, {
                          fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                          lineNumber: 268,
                          columnNumber: 21
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 266,
                        columnNumber: 19
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 mt-0.5", children: "Natychmiastowe zabicie" }, void 0, false, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 270,
                        columnNumber: 19
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 257,
                    columnNumber: 17
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 240,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 168,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptGenerator.tsx",
            lineNumber: 159,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3", children: [
            /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-bold uppercase text-slate-300 flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV(FileCode2, { className: "w-4 h-4 text-pink-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 280,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Parametry Sabotażu Binarnego (PE & ACL)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 281,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 279,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-pink-400 font-mono", children: "WIN32 INTERNALS" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 283,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 278,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-2.5 text-xs", children: [
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-300 font-medium block mb-1", children: "Metoda uszkodzenia struktury Portable Executable (PE):" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 288,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "select",
                  {
                    value: config.peCorruptionMethod || "zero_mz_and_pe",
                    onChange: (e) => setConfig({
                      ...config,
                      peCorruptionMethod: e.target.value
                    }),
                    className: "w-full bg-slate-950 text-slate-200 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono focus:outline-none focus:border-pink-500",
                    children: [
                      /* @__PURE__ */ jsxDEV("option", { value: "zero_mz_and_pe", children: "Zerowanie sygnatury DOS 'MZ' (0x5A4D) + wskaźnika PE (0x3C e_lfanew)" }, void 0, false, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 301,
                        columnNumber: 19
                      }, this),
                      /* @__PURE__ */ jsxDEV("option", { value: "wipe_first_1kb", children: "Całkowite wyzerowanie pierwszych 1024 bajtów nagłówka (\\\\x00 * 1024)" }, void 0, false, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 304,
                        columnNumber: 19
                      }, this),
                      /* @__PURE__ */ jsxDEV("option", { value: "random_urandom", children: "Kryptograficzne nadpisanie losowymi śmieciami (os.urandom 2048 bajtów)" }, void 0, false, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 307,
                        columnNumber: 19
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 291,
                    columnNumber: 17
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 287,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("label", { className: "flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 cursor-pointer hover:border-slate-700", children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-slate-200 block", children: "Zerwanie dziedziczenia ACL (/inheritance:r)" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 315,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[11px]", children: "Odłącza plik od uprawnień nadrzędnego folderu (C:\\\\Users\\\\...)" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 316,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 314,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "input",
                  {
                    type: "checkbox",
                    checked: config.aclInheritanceRemoval !== false,
                    onChange: (e) => setConfig({ ...config, aclInheritanceRemoval: e.target.checked }),
                    className: "w-4 h-4 rounded text-pink-600 focus:ring-pink-500 bg-slate-900 border-slate-700"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 318,
                    columnNumber: 17
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 313,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("label", { className: "flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 cursor-pointer hover:border-slate-700", children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-slate-200 block", children: "Blokada ponownego startu w Rejestrze (IFEO)" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 328,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[11px]", children: "Image File Execution Options przekierowuje start na atrapę" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 329,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 327,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "input",
                  {
                    type: "checkbox",
                    checked: config.enableIfeoBlock,
                    onChange: (e) => setConfig({ ...config, enableIfeoBlock: e.target.checked }),
                    className: "w-4 h-4 rounded text-purple-600 focus:ring-purple-500 bg-slate-900 border-slate-700"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 331,
                    columnNumber: 17
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 326,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 286,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptGenerator.tsx",
            lineNumber: 277,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3", children: [
            /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-bold uppercase text-slate-300 flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(Eye, { className: "w-4 h-4 text-red-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 344,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Warunki Detekcji Złośliwych Okien / Modułów" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 345,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 343,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-2 text-xs", children: [
              /* @__PURE__ */ jsxDEV("label", { className: "flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800/80 cursor-pointer hover:border-slate-700", children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-slate-200 block", children: "Flaga WS_EX_TOPMOST (Always-On-Top)" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 351,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[11px]", children: "Wykrywaj okna z wymuszeniem wierzchniej warstwy Z-Order" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 352,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 350,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "input",
                  {
                    type: "checkbox",
                    checked: config.checkTopMostFlag,
                    onChange: (e) => setConfig({ ...config, checkTopMostFlag: e.target.checked }),
                    className: "w-4 h-4 rounded text-red-600 focus:ring-red-500 bg-slate-900 border-slate-700"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 354,
                    columnNumber: 17
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 349,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("label", { className: "flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800/80 cursor-pointer hover:border-slate-700", children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-slate-200 block", children: "Pełne pokrycie ekranu (Fullscreen >= 90%)" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 364,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[11px]", children: "Wykrywaj okna zasłaniające pasek zadań" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 365,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 363,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "input",
                  {
                    type: "checkbox",
                    checked: config.checkFullScreenBounds,
                    onChange: (e) => setConfig({ ...config, checkFullScreenBounds: e.target.checked }),
                    className: "w-4 h-4 rounded text-red-600 focus:ring-red-500 bg-slate-900 border-slate-700"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 367,
                    columnNumber: 17
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 362,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("label", { className: "flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800/80 cursor-pointer hover:border-slate-700", children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-slate-200 block", children: "Skanowanie pamięci RAM pod kątem bibliotek Flutter" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 377,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[11px]", children: "flutter_windows.dll / flutter_engine.dll" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 378,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 376,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "input",
                  {
                    type: "checkbox",
                    checked: config.checkFlutterDlls,
                    onChange: (e) => setConfig({ ...config, checkFlutterDlls: e.target.checked }),
                    className: "w-4 h-4 rounded text-red-600 focus:ring-red-500 bg-slate-900 border-slate-700"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 380,
                    columnNumber: 17
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 375,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 348,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptGenerator.tsx",
            lineNumber: 342,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3", children: [
            /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-bold uppercase text-slate-300 flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV(Shield, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 394,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Biała lista procesów (Chronione)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 395,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 393,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] text-slate-400 font-normal", children: "Nigdy nie uszkadzaj" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 397,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 392,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap gap-1.5", children: config.whitelist.map((item) => /* @__PURE__ */ jsxDEV(
              "span",
              {
                className: "inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700",
                children: [
                  /* @__PURE__ */ jsxDEV("span", { children: item }, void 0, false, {
                    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                    lineNumber: 406,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      onClick: () => handleRemoveWhitelist(item),
                      className: "text-slate-500 hover:text-red-400",
                      children: /* @__PURE__ */ jsxDEV(X, { className: "w-3 h-3" }, void 0, false, {
                        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                        lineNumber: 411,
                        columnNumber: 21
                      }, this)
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                      lineNumber: 407,
                      columnNumber: 19
                    },
                    this
                  )
                ]
              },
              item,
              true,
              {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 402,
                columnNumber: 17
              },
              this
            )) }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 400,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 pt-1", children: [
              /* @__PURE__ */ jsxDEV(
                "input",
                {
                  type: "text",
                  placeholder: "np. obs64.exe",
                  value: newWhitelistItem,
                  onChange: (e) => setNewWhitelistItem(e.target.value),
                  onKeyDown: (e) => e.key === "Enter" && handleAddWhitelist(),
                  className: "flex-1 bg-slate-950 text-slate-200 border border-slate-700 rounded-lg px-2.5 py-1 text-xs font-mono"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 418,
                  columnNumber: 15
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: handleAddWhitelist,
                  className: "px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs flex items-center gap-1 border border-slate-700",
                  children: [
                    /* @__PURE__ */ jsxDEV(Plus, { className: "w-3.5 h-3.5" }, void 0, false, {
                      fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                      lineNumber: 430,
                      columnNumber: 17
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Dodaj" }, void 0, false, {
                      fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                      lineNumber: 431,
                      columnNumber: 17
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 426,
                  columnNumber: 15
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 417,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptGenerator.tsx",
            lineNumber: 391,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptGenerator.tsx",
          lineNumber: 157,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-7 space-y-4", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
              /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-pink-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 441,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-bold text-white", children: [
                "Wygenerowany plik Python: ",
                /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-pink-400", children: "custom_overlay_sentinel.py" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 443,
                  columnNumber: 43
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 442,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 440,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5", children: /* @__PURE__ */ jsxDEV("span", { className: "text-xs px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-mono font-bold", children: "100% OFFLINE" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 447,
              columnNumber: 15
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 446,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptGenerator.tsx",
            lineNumber: 439,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV(
            CodeBlock,
            {
              code: generatedCode,
              language: "python",
              filename: "custom_overlay_sentinel.py"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 453,
              columnNumber: 11
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "bg-red-950/40 border border-red-800/60 rounded-xl p-3 text-xs space-y-1", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-red-300 flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4 text-red-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 463,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Skutek Uszkodzenia Nagłówka PE:" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 464,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 462,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-slate-300 text-[11px] leading-relaxed", children: [
                "Gdy Windows PE Loader (",
                /* @__PURE__ */ jsxDEV("code", { className: "text-red-300 font-mono", children: "ntdll.dll!LdrpInitializeProcess" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 467,
                  columnNumber: 40
                }, this),
                ") wykryje brak sygnatury ",
                /* @__PURE__ */ jsxDEV("code", { className: "text-red-300 font-mono", children: "MZ" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 467,
                  columnNumber: 144
                }, this),
                " lub niepoprawny offset ",
                /* @__PURE__ */ jsxDEV("code", { className: "text-red-300 font-mono", children: "e_lfanew" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 467,
                  columnNumber: 218
                }, this),
                ", zwróci błąd ",
                /* @__PURE__ */ jsxDEV("span", { className: "text-red-200 font-bold", children: "0xC000007B (STATUS_INVALID_IMAGE_FORMAT)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 467,
                  columnNumber: 288
                }, this),
                "."
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 466,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 461,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "bg-amber-950/40 border border-amber-800/60 rounded-xl p-3 text-xs space-y-1", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-amber-300 flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV(Lock, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 473,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Skutek Blokady ACL (icacls Deny):" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 474,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 472,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-slate-300 text-[11px] leading-relaxed", children: [
                "Security Reference Monitor (SRM) w NTFS odrzuca wszelkie żądania otwarcia pliku (",
                /* @__PURE__ */ jsxDEV("code", { className: "text-amber-300 font-mono", children: "FILE_EXECUTE / FILE_READ_DATA" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 477,
                  columnNumber: 98
                }, this),
                "). Windows zwraca natychmiast błąd ",
                /* @__PURE__ */ jsxDEV("span", { className: "text-amber-200 font-bold", children: "Access Denied (0x5)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 477,
                  columnNumber: 212
                }, this),
                "."
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 476,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 471,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptGenerator.tsx",
            lineNumber: 460,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-xs text-slate-300 space-y-2", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "font-semibold text-white flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-pink-400 animate-ping" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 485,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Instrukcja uruchomienia skryptu w trybie offline:" }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 486,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 484,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("ol", { className: "list-decimal list-inside space-y-1 text-slate-400 pl-1", children: [
              /* @__PURE__ */ jsxDEV("li", { children: [
                "Zapisz wygenerowany kod jako plik ",
                /* @__PURE__ */ jsxDEV("code", { className: "bg-slate-950 px-1.5 py-0.5 rounded text-pink-300 font-mono", children: "custom_overlay_sentinel.py" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 490,
                  columnNumber: 51
                }, this),
                " na dysku C: lub pulpicie."
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 489,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("li", { children: "Otwórz Wiersz Poleceń (CMD) jako **Administrator** (Prawy przycisk myszy → *Uruchom jako administrator*)." }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 492,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("li", { children: [
                "Wpisz polecenie: ",
                /* @__PURE__ */ jsxDEV("code", { className: "bg-slate-950 px-1.5 py-0.5 rounded text-pink-300 font-mono", children: "python custom_overlay_sentinel.py" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 496,
                  columnNumber: 34
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 495,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("li", { children: [
                "Skrypt w ułamku sekundy wykryje blokujące okno/proces, zamrozi go w RAM (",
                /* @__PURE__ */ jsxDEV("code", { className: "text-purple-300 font-mono", children: "NtSuspendProcess" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                  lineNumber: 499,
                  columnNumber: 90
                }, this),
                ") i trwale unieszkodliwi plik wykonywalny na dysku, uniemożliwiając jego ponowne uruchomienie."
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptGenerator.tsx",
                lineNumber: 498,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScriptGenerator.tsx",
              lineNumber: 488,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptGenerator.tsx",
            lineNumber: 483,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptGenerator.tsx",
          lineNumber: 438,
          columnNumber: 9
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScriptGenerator.tsx",
        lineNumber: 155,
        columnNumber: 9
      }, this)
    )
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ScriptGenerator.tsx",
    lineNumber: 81,
    columnNumber: 5
  }, this);
};

