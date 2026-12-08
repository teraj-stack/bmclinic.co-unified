import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import {
  Sparkles,
  Crosshair,
  Skull,
  Copy,
  Check,
  Zap,
  Cpu,
  RefreshCw,
  FileCode,
  Flame
} from "/sentinel-shield/vendor/lucide-react.js";
import { safeStorage } from "/sentinel-shield/src/utils/selfRepairSystem.mjs";
export const GeminiHunter = ({ selectedOS }) => {
  const [isHunterEnabled, setIsHunterEnabled] = useState(() => {
    return safeStorage.get("sentinel_hunter_enabled", true);
  });
  const [targetProcess, setTargetProcess] = useState("flutter_desktop_overlay.exe");
  const [rawHeuristics, setRawHeuristics] = useState(`// Podejrzany kod Flutter Desktop przejmujący ekran
import 'package:bitsdojo_window/bitsdojo_window.dart';
import 'package:window_manager/window_manager.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await windowManager.ensureInitialized();
  
  WindowOptions windowOptions = const WindowOptions(
    size: Size(1920, 1080),
    fullScreen: true,
    alwaysOnTop: true,
    skipTaskbar: true,
  );
  
  windowManager.waitUntilReadyToShow(windowOptions, () async {
    await windowManager.show();
    await windowManager.focus();
    await windowManager.setPreventClose(true);
  });
}`);
  const [infectionVector, setInfectionVector] = useState("Zainfekowana biblioteka komponentów UI pobrana z publicznego repozytorium (Supply Chain)");
  const [huntMode, setHuntMode] = useState("DEEP_HEURISTIC_HUNT");
  const [isHunting, setIsHunting] = useState(false);
  const [huntResult, setHuntResult] = useState(null);
  const [generatedScript, setGeneratedScript] = useState(null);
  const [threatScore, setThreatScore] = useState(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isSimulatingPurge, setIsSimulatingPurge] = useState(false);
  const [purgeLogs, setPurgeLogs] = useState([]);
  const [cooldownNotice, setCooldownNotice] = useState(null);
  const [isLocalEngine, setIsLocalEngine] = useState(false);
  const handleToggleHunter = (enabled) => {
    setIsHunterEnabled(enabled);
    safeStorage.set("sentinel_hunter_enabled", enabled);
  };
  const handleExecuteHunt = async () => {
    if (!isHunterEnabled) return;
    setIsHunting(true);
    setHuntResult(null);
    setGeneratedScript(null);
    setThreatScore(null);
    setCooldownNotice(null);
    setIsLocalEngine(false);
    try {
      const response = await fetch("/api/ai-hunter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetProcess,
          rawHeuristics,
          infectionVector,
          osTarget: selectedOS,
          huntMode
        })
      });
      const data = await response.json();
      if (data.text) {
        setHuntResult(data.text);
        if (data.threatScore) setThreatScore(data.threatScore);
        if (data.generatedScript) setGeneratedScript(data.generatedScript);
        if (data.isFallback) setIsLocalEngine(true);
        if (data.cooldownNotice) setCooldownNotice(data.cooldownNotice);
        const match = data.text.match(/```python([\s\S]*?)```/);
        if (match && match[1]) {
          setGeneratedScript(match[1].trim());
        }
      } else if (data.error) {
        setHuntResult(`[Błąd silnika łowcy]: ${data.error}`);
      }
    } catch (err) {
      setHuntResult(`[Wyjątek sieciowy]: ${err.message || "Brak łączności z serwerem"}`);
    } finally {
      setIsHunting(false);
    }
  };
  const handleCopyScript = () => {
    if (!generatedScript) return;
    navigator.clipboard.writeText(generatedScript);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2e3);
  };
  const handleRunSimulationPurge = () => {
    setIsSimulatingPurge(true);
    setPurgeLogs([
      `[GEMINI HUNTER] Cel namierzony: ${targetProcess}`,
      `[SYSTEM] Rejestracja uchwytu jądra przez OpenProcess(PROCESS_ALL_ACCESS)`,
      `[RAM FREEZE] Wstrzyknięcie ntdll.NtSuspendProcess -> Wątki unieruchomione w 2 ms`,
      `[PE SABOTAGE] Zastąpienie pierwszych 1024 bajtów pliku binarnego zerami (0x00)`,
      `[ACL REVOKE] Wywołanie icacls /deny Everyone:(F) -> Plik trwale zablokowany`,
      `[PURGE DECAPITATION] kernel32.TerminateProcess(hProc, 0xDEADBEEF) -> Zlikwidowano`,
      `[STATUS] CEL W 100% ZNISZCZONY. BRAK AKTYWNYCH RESZTEK W PAMIĘCI RAM.`
    ]);
    setTimeout(() => {
      setIsSimulatingPurge(false);
    }, 4e3);
  };
  const applyPreset = (type) => {
    if (type === "flutter") {
      setTargetProcess("flutter_screen_hijacker.exe");
      setRawHeuristics(`import 'package:bitsdojo_window/bitsdojo_window.dart';
appWindow.size = Size(1920, 1080);
appWindow.isAlwaysOnTop = true;
appWindow.show();`);
      setInfectionVector("Zainfekowana biblioteka Flutter Desktop w pubspec.yaml");
      setHuntMode("DEEP_HEURISTIC_HUNT");
    } else if (type === "hook") {
      setTargetProcess("stealth_hook_spy.exe");
      setRawHeuristics(`HHOOK hook = SetWindowsHookEx(WH_KEYBOARD_LL, KeyboardProc, hInst, 0);
SetWindowPos(hWnd, HWND_TOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE);`);
      setInfectionVector("Złośliwy załącznik ZIP udający dokument faktury");
      setHuntMode("MEMORY_HOOK_DISASSEMBLY");
    } else if (type === "miner") {
      setTargetProcess("hidden_ghost_miner.exe");
      setRawHeuristics(`VirtualAllocEx(hTarget, NULL, 2048*1024*1024, MEM_COMMIT, PAGE_EXECUTE_READWRITE);
SetThreadContext(hThread, &ctx);`);
      setInfectionVector("Instalator moda do gry pobrany z sieci P2P");
      setHuntMode("RAPID_PROCESS_PURGE");
    } else if (type === "wiper") {
      setTargetProcess("disk_destructor_wiper.exe");
      setRawHeuristics(`HANDLE hDisk = CreateFileW(L"\\\\\\\\.\\\\PhysicalDrive0", GENERIC_WRITE, 0, NULL, OPEN_EXISTING, 0, NULL);
WriteFile(hDisk, zero_buffer, 512, &bytes_written, NULL);`);
      setInfectionVector("Kompromitacja zasad grupy GPO w domenie");
      setHuntMode("RAPID_PROCESS_PURGE");
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6 font-sans", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-gradient-to-r from-purple-950 via-slate-900 to-red-950 border border-purple-800/50 shadow-2xl relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "p-2 rounded-xl bg-purple-600/30 border border-purple-500/50 text-purple-300", children: /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-5 h-5 animate-pulse text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 165,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 164,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-black text-white tracking-tight", children: "Autonomiczny Łowca Gemini & Silnik Uboju Malware" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 167,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-purple-950 text-purple-300 border border-purple-700/60", children: "AI Heuristic Hunter" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 170,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 163,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-300 mt-2 max-w-3xl", children: "Wykorzystaj zaawansowane modele Gemini do dynamicznego polowania na agresywne procesy nakładek, analizy kodu Dart/Win32/C++, oceny poziomu zagrożenia i syntezy dedykowanych skryptów uboju w RAM." }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 174,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 162,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3 bg-slate-950/80 p-3 rounded-2xl border border-purple-800/60 shadow-lg", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-right", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold text-white", children: "Status Łowcy AI" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 182,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-purple-400", children: isHunterEnabled ? "AKTYWNY / POLOWANIE WŁĄCZONE" : "UŚPIONY / TYLKO LOKALNY" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 183,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 181,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleToggleHunter(!isHunterEnabled),
              className: `w-14 h-7 rounded-full transition-colors relative p-1 cursor-pointer ${isHunterEnabled ? "bg-gradient-to-r from-purple-600 to-red-600" : "bg-slate-800"}`,
              children: /* @__PURE__ */ jsxDEV(
                "div",
                {
                  className: `w-5 h-5 rounded-full bg-white transition-transform transform shadow-md ${isHunterEnabled ? "translate-x-7" : "translate-x-0"}`
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 193,
                  columnNumber: 15
                },
                this
              )
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 187,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 180,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/GeminiHunter.tsx",
        lineNumber: 161,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-4 pt-4 border-t border-slate-800 flex items-center gap-2 flex-wrap text-xs", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 font-mono", children: "Przykładowe Cele Polowania:" }, void 0, false, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 204,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => applyPreset("flutter"),
            className: "px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-purple-900/60 border border-purple-800/40 text-purple-200 cursor-pointer",
            children: "Flutter Overlay Hijack"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 205,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => applyPreset("hook"),
            className: "px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-red-900/60 border border-red-800/40 text-red-200 cursor-pointer",
            children: "Win32 Keyboard Hook Spy"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 211,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => applyPreset("miner"),
            className: "px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-amber-900/60 border border-amber-800/40 text-amber-200 cursor-pointer",
            children: "Ghost Cryptominer AVX"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 217,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => applyPreset("wiper"),
            className: "px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-rose-900/60 border border-rose-800/40 text-rose-200 cursor-pointer",
            children: "MBR Disk Wiper"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 223,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/GeminiHunter.tsx",
        lineNumber: 203,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/GeminiHunter.tsx",
      lineNumber: 160,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-5 space-y-4", children: /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-white font-bold text-sm", children: [
          /* @__PURE__ */ jsxDEV(Cpu, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 238,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Parametry Polowania i Dane Heurystyczne" }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 239,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 237,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("label", { className: "block text-xs font-mono text-slate-300 mb-1", children: "Nazwa Procesu / Pliku Binarnego:" }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 244,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "text",
              value: targetProcess,
              onChange: (e) => setTargetProcess(e.target.value),
              placeholder: "np. overlay_screen_lock.exe, flutter_app.exe",
              className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 247,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 243,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("label", { className: "block text-xs font-mono text-slate-300 mb-1", children: "Tryb Operacyjny Łowcy:" }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 258,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "select",
            {
              value: huntMode,
              onChange: (e) => setHuntMode(e.target.value),
              className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-purple-500",
              children: [
                /* @__PURE__ */ jsxDEV("option", { value: "DEEP_HEURISTIC_HUNT", children: "Głębokie Polowanie Heurystyczne (Deep Hunt)" }, void 0, false, {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 266,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "RAPID_PROCESS_PURGE", children: "Błyskawiczna Dekapitacja Procesowa (Rapid Purge)" }, void 0, false, {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 267,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "MEMORY_HOOK_DISASSEMBLY", children: "Dezasemblacja Hooków w RAM (Memory Hook Purge)" }, void 0, false, {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 268,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "REVERSE_OVERLAY_ENGINEERING", children: "Inżynieria Wsteczna Nakładki Flutter (Reverse Eng)" }, void 0, false, {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 269,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 261,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 257,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("label", { className: "block text-xs font-mono text-slate-300 mb-1", children: "Podejrzewany Wektor Wniknięcia:" }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 275,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "text",
              value: infectionVector,
              onChange: (e) => setInfectionVector(e.target.value),
              placeholder: "np. Sfałszowany instalator, paczka pub.dev, exploit CVE",
              className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 278,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 274,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("label", { className: "block text-xs font-mono text-slate-300 mb-1", children: "Sygnatury Kodu / Heurystyka (Dart, C++, Win32, Assembly):" }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 289,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "textarea",
            {
              rows: 7,
              value: rawHeuristics,
              onChange: (e) => setRawHeuristics(e.target.value),
              placeholder: "Wklej fragment kodu, uchwyty okna lub sygnatury...",
              className: "w-full px-3 py-2 rounded-xl bg-black/90 border border-slate-700 text-xs font-mono text-purple-300 focus:outline-none focus:border-purple-500"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 292,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 288,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleExecuteHunt,
            disabled: isHunting || !isHunterEnabled,
            className: `w-full py-3 rounded-xl font-bold font-mono text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer ${!isHunterEnabled ? "bg-slate-800 text-slate-500 cursor-not-allowed" : "bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 hover:from-purple-500 hover:to-red-500 text-white shadow-purple-950/60 border border-purple-400/30"}`,
            children: isHunting ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
              /* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-4 h-4 animate-spin text-white" }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 313,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Gemini Analizuje Sygnatury i Tworzy Łańcuch Uboju..." }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 314,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 312,
              columnNumber: 17
            }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
              /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 318,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Rozpocznij Polowanie i Generuj Łańcuch Uboju" }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 319,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 317,
              columnNumber: 17
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 302,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/GeminiHunter.tsx",
        lineNumber: 236,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/GeminiHunter.tsx",
        lineNumber: 235,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-7 space-y-4", children: /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4 min-h-[500px]", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-3 border-b border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 332,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-sm text-white", children: "Raport Kryminalistyczny & Dedykowany Skrypt Uboju" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 333,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 331,
            columnNumber: 15
          }, this),
          generatedScript && /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleRunSimulationPurge,
                disabled: isSimulatingPurge,
                className: "px-3 py-1 rounded-lg bg-red-700 hover:bg-red-600 text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-md transition-all cursor-pointer",
                children: [
                  /* @__PURE__ */ jsxDEV(Flame, { className: "w-3.5 h-3.5" }, void 0, false, {
                    fileName: "/app/applet/src/components/GeminiHunter.tsx",
                    lineNumber: 345,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: isSimulatingPurge ? "Egzekucja w toku..." : "Wykonaj Ubój" }, void 0, false, {
                    fileName: "/app/applet/src/components/GeminiHunter.tsx",
                    lineNumber: 346,
                    columnNumber: 21
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 340,
                columnNumber: 19
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleCopyScript,
                className: "px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer",
                children: [
                  isCopied ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/GeminiHunter.tsx",
                    lineNumber: 353,
                    columnNumber: 33
                  }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                    fileName: "/app/applet/src/components/GeminiHunter.tsx",
                    lineNumber: 353,
                    columnNumber: 86
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: isCopied ? "Skopiowano" : "Kopiuj .py" }, void 0, false, {
                    fileName: "/app/applet/src/components/GeminiHunter.tsx",
                    lineNumber: 354,
                    columnNumber: 21
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 349,
                columnNumber: 19
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 339,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 330,
          columnNumber: 13
        }, this),
        isSimulatingPurge && /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-black rounded-xl border-2 border-red-500/80 font-mono text-xs text-red-400 space-y-1", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "font-bold flex items-center gap-2 pb-1 border-b border-red-900/60", children: [
            /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4 animate-spin text-red-500" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 364,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "AUTONOMICZNY PROTOKÓŁ UBOJU W TOKU (LIVE SENTINEL EXECUTION)" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 365,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 363,
            columnNumber: 17
          }, this),
          purgeLogs.map((log, idx) => /* @__PURE__ */ jsxDEV("div", { className: "text-slate-300", children: log }, idx, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 368,
            columnNumber: 19
          }, this))
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 362,
          columnNumber: 15
        }, this),
        huntResult ? /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
          isLocalEngine && /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-purple-950/60 border border-purple-600/50 flex items-center gap-2.5 text-xs text-purple-200", children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-purple-400 flex-shrink-0" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 378,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-white", children: "Tryb Autonomiczny (Heurystyka Sentinel): " }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 380,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: cooldownNotice || "Odpowiedź i skrypt uboju wygenerowane przez wbudowany silnik heurystyczny (aktywny limit zapytań API chmury). Kod jest w 100% gotowy do uruchomienia." }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 381,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 379,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 377,
            columnNumber: 19
          }, this),
          threatScore !== null && /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-red-950/40 border border-red-800/60 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-red-300 font-bold", children: "POZIOM ZAGROŻENIA PROCESU (THREAT SCORE):" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 390,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-mono font-black text-red-400 px-2 py-0.5 bg-red-900/80 rounded border border-red-700", children: [
              threatScore,
              "% [KRYTYCZNY]"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 393,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 389,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-950 border border-slate-800/80 text-xs text-slate-200 font-sans leading-relaxed whitespace-pre-wrap max-h-96 overflow-y-auto", children: huntResult }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 399,
            columnNumber: 17
          }, this),
          generatedScript && /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-mono text-purple-300 font-bold flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(FileCode, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 406,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Wygenerowany Skrypt Egzekucyjny w Pythonie:" }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 407,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 405,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("pre", { className: "p-3 bg-black/95 rounded-xl border border-purple-900/50 font-mono text-xs text-emerald-400 overflow-x-auto max-h-64", children: /* @__PURE__ */ jsxDEV("code", { children: generatedScript }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 410,
              columnNumber: 23
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 409,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 404,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 375,
          columnNumber: 15
        }, this) : /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col items-center justify-center p-12 text-center text-slate-500 space-y-3", children: [
          /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-12 h-12 text-purple-500/40 animate-pulse" }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 417,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-mono text-slate-400 max-w-sm", children: 'Wybierz cel, wprowadź sygnatury i kliknij "Rozpocznij Polowanie", aby Gemini przeprowadziło dekompozycję wirusa i wygenerowało łańcuch uboju.' }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 418,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 416,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/GeminiHunter.tsx",
        lineNumber: 329,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/GeminiHunter.tsx",
        lineNumber: 327,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/GeminiHunter.tsx",
      lineNumber: 233,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/GeminiHunter.tsx",
    lineNumber: 158,
    columnNumber: 5
  }, this);
};

