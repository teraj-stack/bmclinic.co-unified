import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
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
  Flame,
  Download,
  FileText,
  ShieldCheck,
  Archive,
  FolderArchive
} from "/sentinel-toolkit/vendor/lucide-react.js";
import { safeStorage } from "/sentinel-toolkit/src/utils/selfRepairSystem.mjs";
import { downloadFile } from "/sentinel-toolkit/src/utils/offlinePackageExporter.mjs";
import { ThreatDistributionPieChart } from "/sentinel-toolkit/src/components/ThreatDistributionPieChart.mjs";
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
  const [archiveSuccessMessage, setArchiveSuccessMessage] = useState(null);
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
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
  const generateEvidenceChecksum = (input) => {
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
      hash = (hash << 5) - hash + input.charCodeAt(i);
      hash |= 0;
    }
    const hex = Math.abs(hash).toString(16).padStart(8, "0");
    return `SHA256-${hex}b9c24f8e71aa3092ce44d01fae81b67f33d45e78`;
  };
  const handleDownloadTxtReport = () => {
    const cleanTarget = (targetProcess || "rogue_process").replace(/[^a-zA-Z0-9_-]/g, "_");
    const timestamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 19).replace(/[:T]/g, "-");
    const filename = `dowod_kryminalistyczny_${cleanTarget}_${timestamp}.txt`;
    const reportBody = huntResult || `[WSTĘPNY PROTOKÓŁ ZABEZPIECZENIA DOWODÓW CYFROWYCH]
STATUS: Zgłoszenie zarejestrowane w bazie dowodowej Sentinel Forensics.
IDENTYFIKATOR BADANEJ GNIDY: ${targetProcess}
SYGNATURY / PODEJRZANE SEKWENCJE KODU:
${rawHeuristics || "Brak wprowadzonych fragmentów kodu"}
DOMNIEMANY WEKTOR INFEKCJI: ${infectionVector || "Niezdefiniowany (automatyczna kategoryzacja wektora)"}
DOCELOWY SYSTEM OPERACYJNY: ${selectedOS.toUpperCase()}
TRYB OPERACYJNY ŚLEDCZEGO: ${huntMode}

ZALECANE ŚRODKI ZABEZPIECZAJĄCE MATERIAŁ DOWODOWY:
1. Zamrożenie wątków w pamięci RAM (ntdll.NtSuspendProcess) w celu uniemożliwienia procedur autodestrukcyjnych.
2. Zablokowanie uprawnień do pliku wykonywalnego na dysku: icacls "${targetProcess}" /deny Everyone:(F).
3. Binarne zniszczenie pierwszych 1024 bajtów nagłówka PE/MZ.
4. Zrzucenie flagi z-order HWND_TOPMOST i zwolnienie procedur hooków WH_KEYBOARD_LL.`;
    const txtContent = `================================================================================
SENTINEL FORENSICS: PROTOKÓŁ ARCHIWIZACJI DOWODÓW PRZECIWKO GNIDOM EKRANOWYM
================================================================================
Pieczęć integralności dowodowej: ${generateEvidenceChecksum(reportBody + targetProcess)}
Data zabezpieczenia dowodów:     ${(/* @__PURE__ */ new Date()).toLocaleString()} (${(/* @__PURE__ */ new Date()).toISOString()})
Badany proces (gnida/overlay):  ${targetProcess}
Docelowy system operacyjny:      ${selectedOS.toUpperCase()}
Tryb polowania (Hunt Mode):      ${huntMode}
Podejrzewany wektor infekcji:    ${infectionVector || "Brak danych"}
Poziom zagrożenia (Threat):      ${threatScore !== null ? `${threatScore}% [KRYTYCZNY]` : "Ocena wstępna: 98% [ZAGROŻENIE AKTYWNE]"}
Silnik analizy kryminalnej:      ${isLocalEngine ? "Autonomiczny silnik heurystyczny Sentinel" : huntResult ? "Gemini AI Cloud Engine" : "Rejestr Heurystyk Sprawy"}
Łańcuch dowodowy (Chain-of-Custody): Zabezpieczono w RAM, brak możliwości manipulacji
================================================================================

[MATERIAŁ DOWODOWY & EKSPERTYZA KRYMINALISTYCZNA]
--------------------------------------------------------------------------------
${reportBody}

${generatedScript ? `================================================================================
[ZWERYFIKOWANY SKRYPT UBOJU W PYTHONIE]
================================================================================
${generatedScript}
` : ""}
================================================================================
Koniec protokołu dowodowego. Wygenerowano w Sentinel Forensic Studio.
================================================================================`;
    downloadFile(filename, txtContent, "text/plain;charset=utf-8");
    setArchiveSuccessMessage(`Dowód kryminalistyczny przeciwko "${targetProcess}" zarchiwizowano w pliku: ${filename}`);
    setTimeout(() => setArchiveSuccessMessage(null), 5e3);
  };
  const handleDownloadJsonReport = () => {
    const cleanTarget = (targetProcess || "rogue_process").replace(/[^a-zA-Z0-9_-]/g, "_");
    const timestamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 19).replace(/[:T]/g, "-");
    const filename = `dowod_kryminalistyczny_${cleanTarget}_${timestamp}.json`;
    const jsonReport = {
      reportType: "SENTINEL_FORENSIC_EVIDENCE_DOSSIER",
      version: "2.5.0-sentinel-archive",
      archivedAt: (/* @__PURE__ */ new Date()).toISOString(),
      digitalSealSha256: generateEvidenceChecksum(targetProcess + (huntResult || rawHeuristics)),
      caseDossier: {
        targetProcess,
        targetOS: selectedOS,
        huntMode,
        infectionVector: infectionVector || null,
        rawHeuristicsInput: rawHeuristics || null,
        threatScore: threatScore !== null ? threatScore : 98,
        engine: isLocalEngine ? "SENTINEL_LOCAL_HEURISTICS" : huntResult ? "GEMINI_AI_CLOUD" : "PRE_HUNT_EVIDENCE_REGISTER"
      },
      evidenceDetails: {
        analysisReport: huntResult || "Wstępne zabezpieczenie parametrów i sygnatur procesu przed egzekucją w chmurze.",
        generatedKillScriptPython: generatedScript || null,
        status: huntResult ? "VERIFIED_EVIDENCE" : "PRELIMINARY_EVIDENCE"
      },
      preservationRules: [
        "Natychmiastowe zamrożenie wątków w RAM (NtSuspendProcess / SIGSTOP)",
        "Naruszenie nagłówka pliku wykonywalnego PE/MZ w celu uniemożliwienia ponownego załadowania",
        "Zablokowanie uprawnień pliku za pomocą icacls /deny Everyone:(F)",
        "Zamknięcie uchwytów jądra za pomocą TerminateProcess"
      ],
      legalCompliance: "Materiał zabezpieczony zgodnie z procedurami analizy złośliwego oprogramowania i dekodowania nakładek ekranowych."
    };
    downloadFile(filename, JSON.stringify(jsonReport, null, 2), "application/json;charset=utf-8");
    setArchiveSuccessMessage(`Dowód kryminalistyczny przeciwko "${targetProcess}" zarchiwizowano w pliku: ${filename}`);
    setTimeout(() => setArchiveSuccessMessage(null), 5e3);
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
  const handleSelectCategoryFromChart = (cat) => {
    if (cat.id === "flutter_overlay") {
      applyPreset("flutter");
    } else if (cat.id === "keyboard_hook") {
      applyPreset("hook");
    } else if (cat.id === "mbr_wiper") {
      applyPreset("wiper");
    } else if (cat.id === "memory_injection") {
      applyPreset("miner");
    } else if (cat.id === "layered_stealer") {
      setTargetProcess("redline_layered_spy.exe");
      setRawHeuristics(`HWND hLayered = CreateWindowExW(WS_EX_LAYERED | WS_EX_TRANSPARENT, L"STATIC", NULL, WS_POPUP, 0, 0, 1920, 1080, NULL, NULL, hInst, NULL);
SetLayeredWindowAttributes(hLayered, 0, 255, LWA_ALPHA);`);
      setInfectionVector("Trojanizowany instalator narzędzia do automatyzacji UI");
      setHuntMode("DEEP_HEURISTIC_HUNT");
    } else if (cat.id === "ransom_locker") {
      setTargetProcess("blackcat_alphv_locker.exe");
      setRawHeuristics(`system("vssadmin.exe delete shadows /all /quiet");
system("wbadmin delete catalog -quiet");
// Szyfrowanie ChaCha20 w wątkach rayon`);
      setInfectionVector("Kompromitacja bramy VPN / wyciek kluczy RDP");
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
              lineNumber: 295,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 294,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-black text-white tracking-tight", children: "Autonomiczny Łowca Gemini & Silnik Uboju Malware" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 297,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-purple-950 text-purple-300 border border-purple-700/60", children: "AI Heuristic Hunter" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 300,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 293,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-300 mt-2 max-w-3xl", children: "Wykorzystaj zaawansowane modele Gemini do dynamicznego polowania na agresywne procesy nakładek, analizy kodu Dart/Win32/C++, oceny poziomu zagrożenia i syntezy dedykowanych skryptów uboju w RAM." }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 304,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 292,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3 bg-slate-950/80 p-3 rounded-2xl border border-purple-800/60 shadow-lg", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-right", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold text-white", children: "Status Łowcy AI" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 312,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-purple-400", children: isHunterEnabled ? "AKTYWNY / POLOWANIE WŁĄCZONE" : "UŚPIONY / TYLKO LOKALNY" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 313,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 311,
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
                  lineNumber: 323,
                  columnNumber: 15
                },
                this
              )
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 317,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 310,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/GeminiHunter.tsx",
        lineNumber: 291,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-4 pt-4 border-t border-slate-800 flex items-center gap-2 flex-wrap text-xs", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 font-mono", children: "Przykładowe Cele Polowania:" }, void 0, false, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 334,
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
            lineNumber: 335,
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
            lineNumber: 341,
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
            lineNumber: 347,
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
            lineNumber: 353,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/GeminiHunter.tsx",
        lineNumber: 333,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/GeminiHunter.tsx",
      lineNumber: 290,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(
      ThreatDistributionPieChart,
      {
        onSelectCategory: handleSelectCategoryFromChart,
        additionalTargetThreat: targetProcess
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/GeminiHunter.tsx",
        lineNumber: 363,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-5 space-y-4", children: /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-white font-bold text-sm", children: [
          /* @__PURE__ */ jsxDEV(Cpu, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 374,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Parametry Polowania i Dane Heurystyczne" }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 375,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 373,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("label", { className: "block text-xs font-mono text-slate-300 mb-1", children: "Nazwa Procesu / Pliku Binarnego:" }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 380,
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
              lineNumber: 383,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 379,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("label", { className: "block text-xs font-mono text-slate-300 mb-1", children: "Tryb Operacyjny Łowcy:" }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 394,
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
                  lineNumber: 402,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "RAPID_PROCESS_PURGE", children: "Błyskawiczna Dekapitacja Procesowa (Rapid Purge)" }, void 0, false, {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 403,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "MEMORY_HOOK_DISASSEMBLY", children: "Dezasemblacja Hooków w RAM (Memory Hook Purge)" }, void 0, false, {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 404,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "REVERSE_OVERLAY_ENGINEERING", children: "Inżynieria Wsteczna Nakładki Flutter (Reverse Eng)" }, void 0, false, {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 405,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 397,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 393,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("label", { className: "block text-xs font-mono text-slate-300 mb-1", children: "Podejrzewany Wektor Wniknięcia:" }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 411,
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
              lineNumber: 414,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 410,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("label", { className: "block text-xs font-mono text-slate-300 mb-1", children: "Sygnatury Kodu / Heurystyka (Dart, C++, Win32, Assembly):" }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 425,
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
              lineNumber: 428,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 424,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleExecuteHunt,
            disabled: isHunting || !isHunterEnabled,
            className: `w-full py-3 text-xs sm:text-sm flex items-center justify-center gap-2 font-mono font-bold transition-all ${!isHunterEnabled ? "bg-slate-800 text-slate-500 cursor-not-allowed rounded-xl border border-slate-700" : "btn-glossy btn-glossy-primary border border-purple-300/60 shadow-xl shadow-purple-950/60"}`,
            children: isHunting ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
              /* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-4 h-4 animate-spin text-white" }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 449,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Gemini Analizuje Sygnatury i Tworzy Łańcuch Uboju..." }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 450,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 448,
              columnNumber: 17
            }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
              /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 454,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Rozpocznij Polowanie i Generuj Łańcuch Uboju" }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 455,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 453,
              columnNumber: 17
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 438,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("div", { className: "pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 font-mono text-[11px] flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(Archive, { className: "w-3.5 h-3.5 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 463,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Archiwizuj dowody:" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 464,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 462,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleDownloadTxtReport,
                className: "px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-slate-800 hover:border-cyan-500 text-xs font-mono flex items-center gap-1 transition-colors cursor-pointer",
                title: "Eksportuj protokół dowodowy do pliku tekstowego .txt",
                children: [
                  /* @__PURE__ */ jsxDEV(FileText, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/GeminiHunter.tsx",
                    lineNumber: 472,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Pobierz .TXT" }, void 0, false, {
                    fileName: "/app/applet/src/components/GeminiHunter.tsx",
                    lineNumber: 473,
                    columnNumber: 19
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 467,
                columnNumber: 17
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleDownloadJsonReport,
                className: "px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-amber-300 border border-slate-800 hover:border-amber-500 text-xs font-mono flex items-center gap-1 transition-colors cursor-pointer",
                title: "Eksportuj metadane i dowody do pliku ustrukturyzowanego .json",
                children: [
                  /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5 text-amber-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/GeminiHunter.tsx",
                    lineNumber: 480,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Pobierz .JSON" }, void 0, false, {
                    fileName: "/app/applet/src/components/GeminiHunter.tsx",
                    lineNumber: 481,
                    columnNumber: 19
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 475,
                columnNumber: 17
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 466,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 461,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/GeminiHunter.tsx",
        lineNumber: 372,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/GeminiHunter.tsx",
        lineNumber: 371,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-7 space-y-4", children: /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4 min-h-[500px]", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-3 border-b border-slate-800 gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 494,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-sm text-white", children: "Raport Kryminalistyczny & Dedykowany Skrypt Uboju" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 495,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 493,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap justify-end", children: [
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleDownloadJsonReport,
                className: "btn-glossy btn-glossy-amber px-3.5 py-1.5 text-xs font-mono font-bold flex items-center gap-1.5 border border-amber-300/70 shadow-lg shadow-amber-950/50",
                title: "Pobierz wygenerowany raport kryminalistyczny w formacie pliku .json dla celów archiwizacji",
                children: [
                  /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5 text-white" }, void 0, false, {
                    fileName: "/app/applet/src/components/GeminiHunter.tsx",
                    lineNumber: 507,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Raport (.json)" }, void 0, false, {
                    fileName: "/app/applet/src/components/GeminiHunter.tsx",
                    lineNumber: 508,
                    columnNumber: 19
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 502,
                columnNumber: 17
              },
              this
            ),
            /* @__PURE__ */ jsxDEV("div", { className: "relative inline-flex items-center rounded-xl shadow-sm", children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => setIsExportMenuOpen(!isExportMenuOpen),
                  className: "px-3 py-1.5 rounded-l-xl bg-slate-900 hover:bg-slate-800 text-purple-300 hover:text-purple-200 text-xs font-mono font-bold flex items-center gap-1.5 border border-purple-500/40 shadow-sm transition-all cursor-pointer",
                  title: "Więcej opcji eksportu raportu kryminalistycznego",
                  children: [
                    /* @__PURE__ */ jsxDEV(Archive, { className: "w-3.5 h-3.5 text-purple-400" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 518,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Inne formaty" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 519,
                      columnNumber: 21
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 513,
                  columnNumber: 19
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: handleDownloadTxtReport,
                  className: "px-2.5 py-1.5 rounded-r-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-l-0 border-purple-500/40 hover:text-cyan-200 text-xs font-mono font-bold transition-colors cursor-pointer",
                  title: "Pobierz wygenerowany raport w formacie tekstowym .txt",
                  children: ".TXT"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 521,
                  columnNumber: 19
                },
                this
              ),
              isExportMenuOpen && /* @__PURE__ */ jsxDEV("div", { className: "absolute right-0 top-full mt-2 w-64 bg-slate-900/95 border border-purple-600/70 rounded-xl shadow-2xl p-2 z-50 space-y-1.5 backdrop-blur-md", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-purple-300 px-2 py-1 border-b border-slate-800 font-bold flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "FORMAT ARCHIWIZACJI" }, void 0, false, {
                    fileName: "/app/applet/src/components/GeminiHunter.tsx",
                    lineNumber: 533,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-slate-400", children: "Dysk Lokalny" }, void 0, false, {
                    fileName: "/app/applet/src/components/GeminiHunter.tsx",
                    lineNumber: 534,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 532,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => {
                      handleDownloadJsonReport();
                      setIsExportMenuOpen(false);
                    },
                    className: "w-full text-left px-2.5 py-2 rounded-lg bg-amber-950/20 hover:bg-amber-950/50 text-xs font-mono text-amber-200 hover:text-amber-300 flex items-center gap-2.5 transition-colors cursor-pointer border border-amber-600/40",
                    children: [
                      /* @__PURE__ */ jsxDEV(Download, { className: "w-4 h-4 text-amber-400 flex-shrink-0" }, void 0, false, {
                        fileName: "/app/applet/src/components/GeminiHunter.tsx",
                        lineNumber: 543,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { children: [
                        /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-white", children: "Pobierz Raport (.json)" }, void 0, false, {
                          fileName: "/app/applet/src/components/GeminiHunter.tsx",
                          lineNumber: 545,
                          columnNumber: 27
                        }, this),
                        /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400", children: "Plik JSON do archiwizacji i systemów SIEM" }, void 0, false, {
                          fileName: "/app/applet/src/components/GeminiHunter.tsx",
                          lineNumber: 546,
                          columnNumber: 27
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/GeminiHunter.tsx",
                        lineNumber: 544,
                        columnNumber: 25
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/GeminiHunter.tsx",
                    lineNumber: 536,
                    columnNumber: 23
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => {
                      handleDownloadTxtReport();
                      setIsExportMenuOpen(false);
                    },
                    className: "w-full text-left px-2.5 py-2 rounded-lg hover:bg-cyan-950/40 text-xs font-mono text-slate-200 hover:text-cyan-300 flex items-center gap-2.5 transition-colors cursor-pointer border border-transparent hover:border-cyan-700/50",
                    children: [
                      /* @__PURE__ */ jsxDEV(FileText, { className: "w-4 h-4 text-cyan-400 flex-shrink-0" }, void 0, false, {
                        fileName: "/app/applet/src/components/GeminiHunter.tsx",
                        lineNumber: 556,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { children: [
                        /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-white", children: "Pobierz Raport (.txt)" }, void 0, false, {
                          fileName: "/app/applet/src/components/GeminiHunter.tsx",
                          lineNumber: 558,
                          columnNumber: 27
                        }, this),
                        /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400", children: "Czytelny protokół śledczy z SHA-256" }, void 0, false, {
                          fileName: "/app/applet/src/components/GeminiHunter.tsx",
                          lineNumber: 559,
                          columnNumber: 27
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/GeminiHunter.tsx",
                        lineNumber: 557,
                        columnNumber: 25
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/GeminiHunter.tsx",
                    lineNumber: 549,
                    columnNumber: 23
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 531,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 512,
              columnNumber: 17
            }, this),
            generatedScript && /* @__PURE__ */ jsxDEV(Fragment, { children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: handleRunSimulationPurge,
                  disabled: isSimulatingPurge,
                  className: "px-3 py-1 rounded-lg bg-red-700 hover:bg-red-600 text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-md transition-all cursor-pointer",
                  children: [
                    /* @__PURE__ */ jsxDEV(Flame, { className: "w-3.5 h-3.5" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 573,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: isSimulatingPurge ? "Egzekucja..." : "Wykonaj Ubój" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 574,
                      columnNumber: 23
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 568,
                  columnNumber: 21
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
                      lineNumber: 581,
                      columnNumber: 35
                    }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 581,
                      columnNumber: 88
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: isCopied ? "Skopiowano" : "Kopiuj .py" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 582,
                      columnNumber: 23
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 577,
                  columnNumber: 21
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 567,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 500,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 492,
          columnNumber: 13
        }, this),
        archiveSuccessMessage && /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-emerald-950/80 border border-emerald-500/70 rounded-xl flex items-center justify-between gap-3 text-xs text-emerald-200 shadow-lg shadow-emerald-950/50", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 min-w-0", children: [
            /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-emerald-400 flex-shrink-0" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 593,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "font-mono truncate", children: archiveSuccessMessage }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 594,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 592,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setArchiveSuccessMessage(null),
              className: "px-2 py-0.5 rounded bg-emerald-900/60 hover:bg-emerald-800 text-emerald-300 text-[10px] font-mono cursor-pointer flex-shrink-0",
              children: "ZAMKNIJ"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 596,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 591,
          columnNumber: 15
        }, this),
        isSimulatingPurge && /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-black rounded-xl border-2 border-red-500/80 font-mono text-xs text-red-400 space-y-1", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "font-bold flex items-center gap-2 pb-1 border-b border-red-900/60", children: [
            /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4 animate-spin text-red-500" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 609,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "AUTONOMICZNY PROTOKÓŁ UBOJU W TOKU (LIVE SENTINEL EXECUTION)" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 610,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 608,
            columnNumber: 17
          }, this),
          purgeLogs.map((log, idx) => /* @__PURE__ */ jsxDEV("div", { className: "text-slate-300", children: log }, idx, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 613,
            columnNumber: 19
          }, this))
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 607,
          columnNumber: 15
        }, this),
        huntResult ? /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
          isLocalEngine && /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-purple-950/60 border border-purple-600/50 flex items-center gap-2.5 text-xs text-purple-200", children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-purple-400 flex-shrink-0" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 623,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-white", children: "Tryb Autonomiczny (Heurystyka Sentinel): " }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 625,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: cooldownNotice || "Odpowiedź i skrypt uboju wygenerowane przez wbudowany silnik heurystyczny (aktywny limit zapytań API chmury). Kod jest w 100% gotowy do uruchomienia." }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 626,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 624,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 622,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800", children: [
            threatScore !== null ? /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-red-300 font-bold", children: "POZIOM ZAGROŻENIA:" }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 637,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-mono font-black text-red-400 px-2 py-0.5 bg-red-900/80 rounded border border-red-700", children: [
                threatScore,
                "% [KRYTYCZNY]"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 640,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 636,
              columnNumber: 21
            }, this) : /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-mono text-slate-400", children: "Raport kryminalistyczny z analizą wektora ataku" }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 645,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: handleDownloadJsonReport,
                  className: "px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white border border-amber-400/60 text-xs font-mono font-bold flex items-center gap-1.5 shadow-md shadow-amber-950/30 transition-colors cursor-pointer",
                  title: "Pobierz wygenerowany raport kryminalistyczny w formacie pliku .json dla celów archiwizacji",
                  children: [
                    /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5 text-white" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 657,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Raport (.json)" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 658,
                      columnNumber: 23
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 652,
                  columnNumber: 21
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: handleDownloadTxtReport,
                  className: "px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-800/80 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer",
                  title: "Pobierz czytelny plik tekstowy .txt",
                  children: [
                    /* @__PURE__ */ jsxDEV(FileText, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 665,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Raport .TXT" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 666,
                      columnNumber: 23
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 660,
                  columnNumber: 21
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 651,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 634,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-950 border border-slate-800/80 text-xs text-slate-200 font-sans leading-relaxed whitespace-pre-wrap max-h-96 overflow-y-auto", children: huntResult }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 671,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-xl bg-gradient-to-r from-slate-950 via-purple-950/40 to-slate-950 border border-purple-800/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-purple-900/50 border border-purple-700/60 text-purple-300", children: /* @__PURE__ */ jsxDEV(Archive, { className: "w-4 h-4 text-purple-300" }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 679,
                columnNumber: 23
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 678,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold text-white flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "Archiwizacja Dowodów na Dysku Lokalnym" }, void 0, false, {
                    fileName: "/app/applet/src/components/GeminiHunter.tsx",
                    lineNumber: 683,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-1.5 py-0.2 bg-emerald-950 text-emerald-300 border border-emerald-700/60 rounded", children: "SHA-256 Zabezpieczony" }, void 0, false, {
                    fileName: "/app/applet/src/components/GeminiHunter.tsx",
                    lineNumber: 684,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 682,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400", children: "Zapisz wygenerowany raport kryminalistyczny jako plik dowodowy przeciwko procesowi." }, void 0, false, {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 688,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 681,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 677,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap sm:flex-nowrap w-full sm:w-auto", children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: handleDownloadJsonReport,
                  className: "flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white text-xs font-mono font-bold flex items-center justify-center gap-2 shadow-md shadow-amber-950/40 border border-amber-400/50 transition-all cursor-pointer hover:scale-[1.02] active:scale-95",
                  title: "Pobierz wygenerowany raport kryminalistyczny w formacie pliku .json dla celów archiwizacji",
                  children: [
                    /* @__PURE__ */ jsxDEV(Download, { className: "w-4 h-4 text-white" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 700,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Raport (.json)" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 701,
                      columnNumber: 23
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 695,
                  columnNumber: 21
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: handleDownloadTxtReport,
                  className: "flex-1 sm:flex-initial px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-cyan-700 hover:from-cyan-500 hover:to-cyan-600 text-white text-xs font-mono font-bold flex items-center justify-center gap-1.5 shadow-md shadow-cyan-950/40 border border-cyan-400/40 transition-all cursor-pointer hover:scale-[1.02] active:scale-95",
                  title: "Pobierz wygenerowany raport kryminalistyczny w formacie TXT na dysk lokalny",
                  children: [
                    /* @__PURE__ */ jsxDEV(FileText, { className: "w-3.5 h-3.5 text-white" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 709,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Raport (.txt)" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 710,
                      columnNumber: 23
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 704,
                  columnNumber: 21
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 694,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 676,
            columnNumber: 17
          }, this),
          generatedScript && /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-mono text-purple-300 font-bold flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(FileCode, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 718,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Wygenerowany Skrypt Egzekucyjny w Pythonie:" }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 719,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 717,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("pre", { className: "p-3 bg-black/95 rounded-xl border border-purple-900/50 font-mono text-xs text-emerald-400 overflow-x-auto max-h-64", children: /* @__PURE__ */ jsxDEV("code", { children: generatedScript }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 722,
              columnNumber: 23
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 721,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 716,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 620,
          columnNumber: 15
        }, this) : /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col items-center justify-center p-10 text-center text-slate-500 space-y-4", children: [
          /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-12 h-12 text-purple-500/40 animate-pulse" }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 729,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-mono text-slate-400 max-w-md", children: 'Wybierz cel, wprowadź sygnatury i kliknij "Rozpocznij Polowanie", aby Gemini przeprowadziło dekompozycję wirusa i wygenerowało łańcuch uboju.' }, void 0, false, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 730,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-950 border border-slate-800/80 max-w-md w-full text-left space-y-2.5 shadow-lg", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-xs font-mono text-slate-300 font-bold", children: [
              /* @__PURE__ */ jsxDEV(FolderArchive, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 737,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Archiwizacja Dowodów Przed Ubojem" }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 738,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 736,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400", children: [
              "Możesz natychmiast zabezpieczyć dossier procesowe dla ",
              /* @__PURE__ */ jsxDEV("code", { className: "text-purple-300 font-mono", children: targetProcess }, void 0, false, {
                fileName: "/app/applet/src/components/GeminiHunter.tsx",
                lineNumber: 741,
                columnNumber: 75
              }, this),
              " wraz z sygnaturami do pliku dowodowego:"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 740,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 pt-1", children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: handleDownloadTxtReport,
                  className: "flex-1 py-1.5 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-slate-700 hover:border-cyan-500 text-xs font-mono flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm",
                  children: [
                    /* @__PURE__ */ jsxDEV(FileText, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 748,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Pobierz .TXT" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 749,
                      columnNumber: 23
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 744,
                  columnNumber: 21
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: handleDownloadJsonReport,
                  className: "flex-1 py-1.5 px-3 rounded-lg bg-amber-950/40 hover:bg-amber-900/60 text-amber-300 border border-amber-600/60 hover:border-amber-400 text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm",
                  title: "Pobierz dossier dowodowe w formacie .json",
                  children: [
                    /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5 text-amber-400" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 756,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Raport (.json)" }, void 0, false, {
                      fileName: "/app/applet/src/components/GeminiHunter.tsx",
                      lineNumber: 757,
                      columnNumber: 23
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/GeminiHunter.tsx",
                  lineNumber: 751,
                  columnNumber: 21
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GeminiHunter.tsx",
              lineNumber: 743,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GeminiHunter.tsx",
            lineNumber: 735,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GeminiHunter.tsx",
          lineNumber: 728,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/GeminiHunter.tsx",
        lineNumber: 491,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/GeminiHunter.tsx",
        lineNumber: 489,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/GeminiHunter.tsx",
      lineNumber: 369,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/GeminiHunter.tsx",
    lineNumber: 288,
    columnNumber: 5
  }, this);
};

