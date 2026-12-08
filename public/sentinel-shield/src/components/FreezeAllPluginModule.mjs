import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import { motion, AnimatePresence } from "/sentinel-shield/vendor/framer-motion.js";
import {
  Zap,
  ShieldCheck,
  Lock,
  Play,
  RefreshCw,
  Cpu,
  Terminal,
  Download,
  Copy,
  Check,
  Layers,
  AlertOctagon,
  CheckCircle2
} from "/sentinel-shield/vendor/lucide-react.js";
import {
  freezeAllPluginManager,
  generateFreezeAllPythonScript
} from "/sentinel-shield/src/utils/freezeAllPluginEngine.mjs";
import { CodeBlock } from "/sentinel-shield/src/components/CodeBlock.mjs";
import { downloadFile } from "/sentinel-shield/src/utils/offlinePackageExporter.mjs";
export const FreezeAllPluginModule = () => {
  const [processes, setProcesses] = useState(() => freezeAllPluginManager.getProcesses());
  const [config, setConfig] = useState(() => freezeAllPluginManager.getConfig());
  const [isScanning, setIsScanning] = useState(false);
  const [isFreezingAll, setIsFreezingAll] = useState(false);
  const [selectedTab, setSelectedTab] = useState("PROCESSES");
  const [copiedKey, setCopiedKey] = useState(null);
  const [statusMessage, setStatusMessage] = useState(null);
  useEffect(() => {
    const unsub = freezeAllPluginManager.subscribe(() => {
      setProcesses(freezeAllPluginManager.getProcesses());
      setConfig(freezeAllPluginManager.getConfig());
    });
    return () => unsub();
  }, []);
  const generatedPythonCode = generateFreezeAllPythonScript(processes, config);
  const powerShell1Liner = `powershell -nop -c "$n=Add-Type -MemberDefinition '[DllImport(\\"ntdll.dll\\")]public static extern int NtSuspendProcess(IntPtr h);' -Name 'N' -Namespace 'S' -PassThru;Get-Process|?{$_.Path -match '(?i)overlay|window_manager|bitsdojo' -or $_.Modules.ModuleName -match '(?i)overlay|window_manager|bitsdojo'}|%{$n::NtSuspendProcess($_.Handle);Write-Host \\"Frozen PID: $($_.Id)\\" -F Cyan}"`;
  const handleScanNow = () => {
    setIsScanning(true);
    setTimeout(() => {
      const updated = freezeAllPluginManager.scanNow();
      setIsScanning(false);
      setStatusMessage(`Przeskanowano pamięć RAM: zidentyfikowano ${updated.length} procesów ze słowami 'overlay', 'window_manager' lub 'bitsdojo'.`);
      setTimeout(() => setStatusMessage(null), 5e3);
    }, 600);
  };
  const handleFreezeAll = () => {
    setIsFreezingAll(true);
    setTimeout(() => {
      const count = freezeAllPluginManager.freezeAll();
      setIsFreezingAll(false);
      setStatusMessage(`❄️ [NtSuspendProcess] Pomyślnie zamrożono ${count} procesów w pamięci RAM w czasie 0 ms!`);
      setTimeout(() => setStatusMessage(null), 6e3);
    }, 700);
  };
  const handleResumeAll = () => {
    const count = freezeAllPluginManager.resumeAll();
    setStatusMessage(`▶️ [NtResumeProcess] Wznowiono wykonywanie ${count} procesów.`);
    setTimeout(() => setStatusMessage(null), 4e3);
  };
  const handleDownloadPythonScript = () => {
    downloadFile(generatedPythonCode, "freeze_all_overlay_bitsdojo.py", "text/x-python");
    setStatusMessage("💾 Wyeksportowano skrypt freeze_all_overlay_bitsdojo.py (100% OFFLINE).");
    setTimeout(() => setStatusMessage(null), 4e3);
  };
  const handleCopyCode = (code, key) => {
    navigator.clipboard.writeText(code);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };
  const frozenCount = processes.filter((p) => p.status === "FROZEN_IN_RAM").length;
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6 font-sans", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-gradient-to-r from-slate-950 via-cyan-950/80 to-slate-950 border border-cyan-800/60 shadow-2xl relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 relative z-10", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "p-2.5 rounded-xl bg-cyan-600/20 border border-cyan-500/50 text-cyan-300 shadow-lg shadow-cyan-950", children: /* @__PURE__ */ jsxDEV(Zap, { className: "w-6 h-6 animate-pulse text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 84,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 83,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { children: "Moduł Wtyczki 'Freeze-All' (Overlay & BitsDojo Immobilizer)" }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 89,
                  columnNumber: 21
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 88,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-600 text-xs font-mono font-bold", children: "NtSuspendProcess 0 ms" }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 91,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                lineNumber: 87,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-xs font-mono text-cyan-400 mt-0.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-cyan-400 animate-ping" }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 96,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "FILTRY: 'overlay' • 'window_manager' • 'bitsdojo' | BEZPOŚREDNIE WYWOŁANIE NTDLL" }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 97,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                lineNumber: 95,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 86,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 82,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-300 mt-2 max-w-3xl", children: [
            "Autonomiczny moduł wtyczki skanujący pamięć procesu i załadowane moduły DLL pod kątem agresywnych bibliotek okienkowych. Generuje i uruchamia zoptymalizowany skrypt Pythona wywołujący ",
            /* @__PURE__ */ jsxDEV("code", { className: "text-cyan-300 font-mono", children: "ntdll.dll!NtSuspendProcess" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 102,
              columnNumber: 199
            }, this),
            " dla każdego wykrytego PID-u."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 101,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 81,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleScanNow,
              disabled: isScanning,
              className: "px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(RefreshCw, { className: `w-4 h-4 text-cyan-400 ${isScanning ? "animate-spin" : ""}` }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 113,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: isScanning ? "Skanowanie..." : "Skanuj Procesy" }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 114,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 108,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleFreezeAll,
              disabled: isFreezingAll,
              className: "px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-mono flex items-center gap-2 shadow-lg transition-all cursor-pointer bg-gradient-to-r from-cyan-600 via-teal-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 text-white shadow-cyan-950/60 border border-cyan-400/40",
              children: [
                /* @__PURE__ */ jsxDEV(Lock, { className: `w-4 h-4 ${isFreezingAll ? "animate-spin" : "animate-bounce"}` }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 122,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: isFreezingAll ? "Zamrażanie w RAM..." : "❄️ Uruchom Freeze-All (0 ms)" }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 123,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 117,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleResumeAll,
              className: "p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer",
              title: "Wznów wykonywanie procesów (NtResumeProcess)",
              children: /* @__PURE__ */ jsxDEV(Play, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                lineNumber: 131,
                columnNumber: 15
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 126,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 107,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
        lineNumber: 80,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(AnimatePresence, { children: statusMessage && /* @__PURE__ */ jsxDEV(
        motion.div,
        {
          initial: { opacity: 0, y: -10 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0 },
          className: "mt-4 p-2.5 rounded-xl bg-cyan-950/90 border border-cyan-400 text-xs font-mono text-cyan-200 flex items-center justify-between",
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
              /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                lineNumber: 146,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: statusMessage }, void 0, false, {
                fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                lineNumber: 147,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 145,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-cyan-400 font-bold", children: "100% BEZPIECZNE" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 149,
              columnNumber: 15
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 139,
          columnNumber: 13
        },
        this
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
        lineNumber: 137,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80 text-xs font-mono", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/90 p-2.5 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[10px] uppercase block", children: "Wykryte Zagrożenia" }, void 0, false, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 157,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-base font-black text-cyan-400", children: [
            processes.length,
            " procesy"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 158,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 156,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/90 p-2.5 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[10px] uppercase block", children: "Stan Zamrożenia w RAM" }, void 0, false, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 162,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-base font-black text-emerald-400", children: [
            frozenCount,
            "/",
            processes.length,
            " zamrożonych"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 163,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 161,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/90 p-2.5 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[10px] uppercase block", children: "Słowa Kluczowe Filtra" }, void 0, false, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 167,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-yellow-300", children: "overlay, window_manager, bitsdojo" }, void 0, false, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 168,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 166,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/90 p-2.5 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[10px] uppercase block", children: "Funkcja Jądra Win32" }, void 0, false, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 172,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-purple-300", children: "ntdll!NtSuspendProcess" }, void 0, false, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 173,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 171,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
        lineNumber: 155,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
      lineNumber: 79,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 border-b border-slate-800 pb-2 text-xs font-mono flex-wrap gap-y-2", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setSelectedTab("PROCESSES"),
          className: `px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors cursor-pointer ${selectedTab === "PROCESSES" ? "bg-cyan-600 text-white shadow-lg shadow-cyan-950" : "bg-slate-900 text-slate-400 hover:text-white"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Cpu, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 188,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Wykryte Procesy (",
              processes.length,
              ")"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 189,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 180,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setSelectedTab("PYTHON_CODE"),
          className: `px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors cursor-pointer ${selectedTab === "PYTHON_CODE" ? "bg-cyan-600 text-white shadow-lg shadow-cyan-950" : "bg-slate-900 text-slate-400 hover:text-white"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 200,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Skrypt Pythona (NtSuspendProcess)" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 201,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 192,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setSelectedTab("POWERSHELL"),
          className: `px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors cursor-pointer ${selectedTab === "POWERSHELL" ? "bg-cyan-600 text-white shadow-lg shadow-cyan-950" : "bg-slate-900 text-slate-400 hover:text-white"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 212,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "PowerShell 1-Liner" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 213,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 204,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setSelectedTab("DOCS"),
          className: `px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors cursor-pointer ${selectedTab === "DOCS" ? "bg-cyan-600 text-white shadow-lg shadow-cyan-950" : "bg-slate-900 text-slate-400 hover:text-white"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Layers, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 224,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Architektura Unieruchomienia Win32" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 225,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 216,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
      lineNumber: 179,
      columnNumber: 7
    }, this),
    selectedTab === "PROCESSES" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-4 font-mono text-xs", children: /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 gap-3", children: processes.map((proc) => {
      const isFrozen = proc.status === "FROZEN_IN_RAM";
      return /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: `p-4 rounded-xl border transition-all ${isFrozen ? "bg-emerald-950/40 border-emerald-500/70 shadow-lg shadow-emerald-950/20" : "bg-slate-900/90 border-cyan-900/60 hover:border-cyan-500/60"}`,
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-3 pb-2 border-b border-slate-800/80", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: `p-2 rounded-lg border ${isFrozen ? "bg-emerald-900/80 border-emerald-400 text-emerald-200" : "bg-red-900/60 border-red-500 text-red-200 animate-pulse"}`, children: isFrozen ? /* @__PURE__ */ jsxDEV(Lock, { className: "w-4 h-4 text-emerald-300" }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 252,
                  columnNumber: 37
                }, this) : /* @__PURE__ */ jsxDEV(AlertOctagon, { className: "w-4 h-4 text-red-300" }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 252,
                  columnNumber: 85
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 247,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-white text-sm", children: proc.name }, void 0, false, {
                      fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                      lineNumber: 256,
                      columnNumber: 27
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.2 rounded bg-slate-950 border border-slate-700 text-slate-300 text-[10px]", children: [
                      "PID: ",
                      /* @__PURE__ */ jsxDEV("strong", { className: "text-yellow-300", children: proc.pid }, void 0, false, {
                        fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                        lineNumber: 258,
                        columnNumber: 34
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                      lineNumber: 257,
                      columnNumber: 27
                    }, this),
                    proc.hasTopMostHook && /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.2 rounded bg-red-950 border border-red-800 text-[9px] text-red-300 font-bold", children: "HWND_TOPMOST" }, void 0, false, {
                      fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                      lineNumber: 261,
                      columnNumber: 29
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                    lineNumber: 255,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-slate-400 mt-0.5", children: [
                    "Tytuł okna: ",
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-200", children: proc.windowTitle }, void 0, false, {
                      fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                      lineNumber: 267,
                      columnNumber: 39
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                    lineNumber: 266,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 254,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                lineNumber: 246,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 self-end md:self-auto", children: [
                /* @__PURE__ */ jsxDEV("span", { className: `px-2.5 py-1 rounded-full text-[10px] font-bold border ${isFrozen ? "bg-emerald-950 text-emerald-300 border-emerald-500" : "bg-red-950 text-red-300 border-red-600"}`, children: isFrozen ? "ZAMROŻONY W RAM (0 ms)" : "AKTYWNY (ZAGROŻENIE)" }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 273,
                  columnNumber: 23
                }, this),
                isFrozen ? /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => freezeAllPluginManager.resumeSinglePid(proc.pid),
                    className: "px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors cursor-pointer",
                    children: "Wznów PID"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                    lineNumber: 282,
                    columnNumber: 25
                  },
                  this
                ) : /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => freezeAllPluginManager.freezeSinglePid(proc.pid),
                    className: "px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-colors cursor-pointer shadow-md shadow-cyan-950",
                    children: "❄️ Zamroź PID (0 ms)"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                    lineNumber: 289,
                    columnNumber: 25
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                lineNumber: 272,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 245,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "mt-3 space-y-1.5 text-[11px]", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400", children: [
                "Ścieżka pliku: ",
                /* @__PURE__ */ jsxDEV("code", { className: "text-yellow-300 bg-slate-950 px-1.5 py-0.5 rounded", children: proc.executablePath }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 302,
                  columnNumber: 38
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                lineNumber: 301,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 flex-wrap", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Dopasowane słowa kluczowe:" }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 306,
                  columnNumber: 23
                }, this),
                proc.matchedKeywords.map((kw) => /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.2 rounded bg-cyan-950 border border-cyan-600 text-cyan-300 text-[10px] font-bold", children: kw }, kw, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 308,
                  columnNumber: 25
                }, this))
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                lineNumber: 305,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 flex-wrap", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Wykryte biblioteki DLL:" }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 315,
                  columnNumber: 23
                }, this),
                proc.detectedModules.map((mod) => /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.2 rounded bg-slate-950 border border-slate-800 text-purple-300 text-[10px]", children: mod }, mod, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 317,
                  columnNumber: 25
                }, this))
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                lineNumber: 314,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 300,
              columnNumber: 19
            }, this)
          ]
        },
        proc.pid,
        true,
        {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 237,
          columnNumber: 17
        },
        this
      );
    }) }, void 0, false, {
      fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
      lineNumber: 232,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
      lineNumber: 231,
      columnNumber: 9
    }, this),
    selectedTab === "PYTHON_CODE" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 p-4 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-white font-bold text-sm", children: [
            /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 336,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "freeze_all_overlay_bitsdojo.py" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 337,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 335,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-0.5", children: [
            "Autonomiczny skrypt Pythona (100% offline, brak zewnętrznych zależności pip - tylko biblioteki standardowe ",
            /* @__PURE__ */ jsxDEV("code", { className: "text-cyan-300", children: "ctypes" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 340,
              columnNumber: 124
            }, this),
            ")."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 339,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 334,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopyCode(generatedPythonCode, "py_code"),
              className: "px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer",
              children: copiedKey === "py_code" ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
                /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 351,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Skopiowano!" }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 352,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                lineNumber: 350,
                columnNumber: 19
              }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
                /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 356,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Kopiuj Kod" }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 357,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                lineNumber: 355,
                columnNumber: 19
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 345,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleDownloadPythonScript,
              className: "px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-lg shadow-cyan-950 cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 366,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Pobierz .py (Offline)" }, void 0, false, {
                  fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
                  lineNumber: 367,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 362,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 344,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
        lineNumber: 333,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(
        CodeBlock,
        {
          code: generatedPythonCode,
          language: "python",
          filename: "freeze_all_overlay_bitsdojo.py"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 372,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
      lineNumber: 332,
      columnNumber: 9
    }, this),
    selectedTab === "POWERSHELL" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-3", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-white text-sm flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-yellow-300" }, void 0, false, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 386,
            columnNumber: 17
          }, this),
          "PowerShell 1-Liner (Ekspresowe Zamrożenie bez Plików)"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 385,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => handleCopyCode(powerShell1Liner, "ps_1liner"),
            className: "px-3 py-1 rounded-lg bg-cyan-950 hover:bg-cyan-900 border border-cyan-600 text-cyan-200 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer",
            children: copiedKey === "ps_1liner" ? "Skopiowano!" : "Kopiuj 1-Liner"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 389,
            columnNumber: 15
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
        lineNumber: 384,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("pre", { className: "p-3.5 rounded-lg bg-black text-cyan-300 font-mono text-xs overflow-x-auto border border-cyan-900/50 select-all whitespace-pre-wrap break-all", children: powerShell1Liner }, void 0, false, {
        fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
        lineNumber: 397,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400", children: [
        "💡 ",
        /* @__PURE__ */ jsxDEV("strong", { children: "Instrukcja:" }, void 0, false, {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 402,
          columnNumber: 18
        }, this),
        " Wklej to polecenie bezpośrednio do konsoli PowerShell uruchomionej jako Administrator. Zamraża ono procesy natychmiastowo poprzez interfejs P/Invoke ",
        /* @__PURE__ */ jsxDEV("code", { className: "text-cyan-300", children: "ntdll.dll!NtSuspendProcess" }, void 0, false, {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 402,
          columnNumber: 196
        }, this),
        "."
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
        lineNumber: 401,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
      lineNumber: 383,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
      lineNumber: 382,
      columnNumber: 9
    }, this),
    selectedTab === "DOCS" && /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 p-5 rounded-xl border border-slate-800 space-y-4 text-xs font-mono text-slate-300 leading-relaxed", children: [
      /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-bold text-white flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-5 h-5 text-cyan-400" }, void 0, false, {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 412,
          columnNumber: 13
        }, this),
        "Zasada Działania Unieruchomienia w RAM (NtSuspendProcess)"
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
        lineNumber: 411,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold block", children: "1. Skanowanie Ścieżek & DLL" }, void 0, false, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 418,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400", children: [
            "Wyszukiwanie bibliotek ",
            /* @__PURE__ */ jsxDEV("code", { className: "text-yellow-300", children: "bitsdojo_window" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 420,
              columnNumber: 40
            }, this),
            ", ",
            /* @__PURE__ */ jsxDEV("code", { className: "text-yellow-300", children: "window_manager" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 420,
              columnNumber: 98
            }, this),
            " oraz ",
            /* @__PURE__ */ jsxDEV("code", { className: "text-yellow-300", children: "overlay" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 420,
              columnNumber: 159
            }, this),
            " w przestrzeni adresowej procesu."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 419,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 417,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold block", children: "2. Uchwyt PROCESS_SUSPEND_RESUME" }, void 0, false, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 425,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400", children: [
            "Otwarcie procesu z flagą ",
            /* @__PURE__ */ jsxDEV("code", { className: "text-yellow-300", children: "0x0800" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 427,
              columnNumber: 42
            }, this),
            ", co pozwala na zawieszenie wątków bez ubijania procesu."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 426,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 424,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold block", children: "3. Zamrożenie 0 ms w Kernelu" }, void 0, false, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 432,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400", children: [
            "Wywołanie nieudokumentowanej funkcji ",
            /* @__PURE__ */ jsxDEV("code", { className: "text-yellow-300", children: "NtSuspendProcess" }, void 0, false, {
              fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
              lineNumber: 434,
              columnNumber: 54
            }, this),
            " natychmiast zatrzymuje planowanie wątków przez scheduler Windows."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
            lineNumber: 433,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
          lineNumber: 431,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
        lineNumber: 416,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
      lineNumber: 410,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/FreezeAllPluginModule.tsx",
    lineNumber: 77,
    columnNumber: 5
  }, this);
};

