import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  Play,
  Pause,
  RefreshCw,
  ShieldCheck,
  AlertTriangle,
  Terminal,
  Monitor,
  Lock,
  Eye,
  Zap,
  Crosshair,
  ShieldAlert,
  FileX,
  Download,
  FolderTree,
  Layers,
  Skull,
  Gauge
} from "/sentinel-shield/vendor/lucide-react.js";
import { downloadFullOfflineBundle } from "/sentinel-shield/src/utils/offlinePackageExporter.mjs";
import { ProcessTreeView } from "/sentinel-shield/src/components/ProcessTreeView.mjs";
import { ProcessWatchdog } from "/sentinel-shield/src/components/ProcessWatchdog.mjs";
import { safeStorage } from "/sentinel-shield/src/utils/selfRepairSystem.mjs";
import { gnidaSensor } from "/sentinel-shield/src/utils/gnidaAutoFreezeSensor.mjs";
import { AcousticAlertMonitor } from "/sentinel-shield/src/components/AcousticAlertMonitor.mjs";
export const InteractiveSimulator = () => {
  const [activeTab, setActiveTab] = useState("integrated");
  const [processes, setProcesses] = useState([
    {
      pid: 1044,
      ppid: 0,
      name: "explorer.exe",
      windowTitle: "Eksplorator Windows",
      isTopMost: false,
      isFullscreen: false,
      hasFlutterDll: false,
      width: 1024,
      height: 700,
      opacity: 1,
      isBlocked: false,
      status: "running",
      filePath: "C:\\Windows\\explorer.exe",
      isRogue: false,
      windows: [
        {
          hwnd: "0x0001004A",
          title: "Pasek Zadań Windows & Pulpit",
          className: "Shell_TrayWnd",
          isTopMost: false,
          isFullscreen: false,
          isLayered: false,
          bounds: { width: 1920, height: 48 },
          zOrder: 0
        }
      ]
    },
    {
      pid: 4820,
      ppid: 1044,
      name: "chrome.exe",
      windowTitle: "Google Chrome - Stack Overflow",
      isTopMost: false,
      isFullscreen: false,
      hasFlutterDll: false,
      width: 1280,
      height: 800,
      opacity: 1,
      isBlocked: false,
      status: "running",
      filePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
      isRogue: false,
      windows: [
        {
          hwnd: "0x00045A12",
          title: "Google Chrome - Stack Overflow",
          className: "Chrome_WidgetWin_1",
          isTopMost: false,
          isFullscreen: false,
          isLayered: false,
          bounds: { width: 1280, height: 800 },
          zOrder: 1
        }
      ]
    },
    {
      pid: 3840,
      ppid: 1044,
      name: "dropper_watchdog.exe",
      windowTitle: "Background Watchdog Service (Hidden Dropper)",
      isTopMost: false,
      isFullscreen: false,
      hasFlutterDll: false,
      width: 0,
      height: 0,
      opacity: 1,
      isBlocked: true,
      status: "running",
      filePath: "C:\\Users\\User\\AppData\\Local\\Temp\\dropper_watchdog.exe",
      isParentDropper: true,
      isRogue: true,
      windows: []
    },
    {
      pid: 8932,
      ppid: 3840,
      name: "flutter_runner.exe",
      windowTitle: "Flutter Fullscreen Lockscreen Overlay [WS_EX_TOPMOST]",
      isTopMost: true,
      isFullscreen: true,
      hasFlutterDll: true,
      width: 1920,
      height: 1080,
      opacity: 0.92,
      isBlocked: true,
      status: "running",
      filePath: "C:\\Users\\User\\AppData\\Local\\Temp\\flutter_runner.exe",
      isRogue: true,
      windows: [
        {
          hwnd: "0x004F1A02",
          title: "Flutter Fullscreen Lockscreen Overlay [WS_EX_TOPMOST]",
          className: "FLUTTER_RUNNER_WINDOW",
          isTopMost: true,
          isFullscreen: true,
          isLayered: false,
          bounds: { width: 1920, height: 1080 },
          zOrder: 999
        },
        {
          hwnd: "0x004F1A88",
          title: "Layered Transparent ClickTrap",
          className: "FLUTTER_SUBVIEW_MODAL",
          isTopMost: true,
          isFullscreen: true,
          isLayered: true,
          bounds: { width: 1920, height: 1080 },
          zOrder: 1e3
        }
      ]
    }
  ]);
  const [isRunningWatchdog, setIsRunningWatchdog] = useState(false);
  const [logs, setLogs] = useState([
    "[*] Inicjalizacja środowiska symulacji Win32 API & PPID Lineage Engine...",
    "[*] Załadowano mapę relacji procesów: [explorer.exe -> dropper_watchdog.exe -> flutter_runner.exe]",
    "[*] Gotowy do detekcji i unieruchamiania w trybie 100% OFFLINE."
  ]);
  const addLog = (msg) => {
    setLogs((prev) => [...prev.slice(-20), `[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] ${msg}`]);
  };
  const spawnOverlay = (type) => {
    const parentPid = Math.floor(2e3 + Math.random() * 2e3);
    const childPid = Math.floor(6e3 + Math.random() * 3e3);
    let parentProc;
    let childProc;
    if (type === "kiosk") {
      parentProc = {
        pid: parentPid,
        ppid: 1044,
        name: "kiosk_updater_service.exe",
        windowTitle: "Service Daemon (Auto-Restart Watchdog)",
        isTopMost: false,
        isFullscreen: false,
        hasFlutterDll: false,
        width: 0,
        height: 0,
        opacity: 1,
        isBlocked: true,
        status: "running",
        filePath: "C:\\Users\\User\\AppData\\Roaming\\kiosk_updater_service.exe",
        isParentDropper: true,
        isRogue: true,
        windows: []
      };
      childProc = {
        pid: childPid,
        ppid: parentPid,
        name: "flutter_kiosk_app.exe",
        windowTitle: "Flutter Kiosk Lock Overlay [ALWAYS_ON_TOP]",
        isTopMost: true,
        isFullscreen: true,
        hasFlutterDll: true,
        width: 1920,
        height: 1080,
        opacity: 0.95,
        isBlocked: true,
        status: "running",
        filePath: "C:\\Users\\User\\AppData\\Roaming\\flutter_kiosk_app.exe",
        isRogue: true,
        windows: [
          {
            hwnd: `0x00${Math.floor(1e5 + Math.random() * 8e5).toString(16)}`,
            title: "Flutter Kiosk Lock Overlay [ALWAYS_ON_TOP]",
            className: "FLUTTER_RUNNER_WINDOW",
            isTopMost: true,
            isFullscreen: true,
            isLayered: false,
            bounds: { width: 1920, height: 1080 },
            zOrder: 999
          }
        ]
      };
    } else if (type === "stealth_flutter") {
      parentProc = {
        pid: parentPid,
        ppid: 1044,
        name: "malware_loader.exe",
        windowTitle: "Stealth Loader Subsystem",
        isTopMost: false,
        isFullscreen: false,
        hasFlutterDll: false,
        width: 0,
        height: 0,
        opacity: 1,
        isBlocked: true,
        status: "running",
        filePath: "C:\\Users\\User\\AppData\\Local\\Temp\\malware_loader.exe",
        isParentDropper: true,
        isRogue: true,
        windows: []
      };
      childProc = {
        pid: childPid,
        ppid: parentPid,
        name: "svchost_helper.exe",
        windowTitle: "System Alert (Flutter Engine Module)",
        isTopMost: true,
        isFullscreen: true,
        hasFlutterDll: true,
        width: 1920,
        height: 1080,
        opacity: 0.88,
        isBlocked: true,
        status: "running",
        filePath: "C:\\Users\\User\\AppData\\Local\\Temp\\svchost_helper.exe",
        isRogue: true,
        windows: [
          {
            hwnd: `0x00${Math.floor(1e5 + Math.random() * 8e5).toString(16)}`,
            title: "System Alert (Flutter Engine Module)",
            className: "FLUTTER_HOST_WINDOW",
            isTopMost: true,
            isFullscreen: true,
            isLayered: false,
            bounds: { width: 1920, height: 1080 },
            zOrder: 999
          }
        ]
      };
    } else {
      parentProc = {
        pid: parentPid,
        ppid: 1044,
        name: "browser_injector.exe",
        windowTitle: "Transparent Overlay Spawner",
        isTopMost: false,
        isFullscreen: false,
        hasFlutterDll: false,
        width: 0,
        height: 0,
        opacity: 1,
        isBlocked: true,
        status: "running",
        filePath: "C:\\Users\\User\\Downloads\\browser_injector.exe",
        isParentDropper: true,
        isRogue: true,
        windows: []
      };
      childProc = {
        pid: childPid,
        ppid: parentPid,
        name: "flutter_overlay_clicktrap.exe",
        windowTitle: "Glass Overlay (Layered Transparent ClickTrap)",
        isTopMost: true,
        isFullscreen: true,
        hasFlutterDll: true,
        width: 1920,
        height: 1080,
        opacity: 0.4,
        isBlocked: true,
        status: "running",
        filePath: "C:\\Users\\User\\Downloads\\flutter_overlay_clicktrap.exe",
        isRogue: true,
        windows: [
          {
            hwnd: `0x00${Math.floor(1e5 + Math.random() * 8e5).toString(16)}`,
            title: "Glass Overlay (Layered Transparent ClickTrap)",
            className: "FLUTTER_CLICKTRAP_WINDOW",
            isTopMost: true,
            isFullscreen: true,
            isLayered: true,
            bounds: { width: 1920, height: 1080 },
            zOrder: 1e3
          }
        ]
      };
    }
    setProcesses((prev) => [...prev.filter((p) => p.status === "running"), parentProc, childProc]);
    addLog(`[SPAWN] Uruchomiono proces rodzica: ${parentProc.name} (PID: ${parentProc.pid}) -> wygenerował potomka: ${childProc.name} (PID: ${childProc.pid})`);
    gnidaSensor.onHighThreatProcessLaunch(childProc.name, childProc.pid, "HIGH");
  };
  const handleKillSingleProcess = (pid) => {
    const target = processes.find((p) => p.pid === pid);
    if (!target) return;
    addLog(`[KILL] TerminateProcess(PID: ${pid}, 9) -> Zamknięto proces ${target.name}.`);
    if (target.ppid && target.isRogue) {
      const parent = processes.find((p) => p.pid === target.ppid && p.status === "running");
      if (parent) {
        addLog(`[⚠️ OSTRZEŻENIE FORENSIC] Proces-rodzic '${parent.name}' (PID: ${parent.pid}) wciąż działa! Może wkrótce zrestartować okno Fluttera.`);
      }
    }
    setProcesses(
      (prev) => prev.map((p) => p.pid === pid ? { ...p, status: "terminated" } : p)
    );
  };
  const handleKillProcessTree = (rootPid) => {
    addLog("=".repeat(60));
    addLog(`🌳 [TREE-KILL /T] Rozpoczęto likwidację poddrzewa procesów od PID ${rootPid}...`);
    const pidsToKill = /* @__PURE__ */ new Set();
    const findChildren = (currentPid) => {
      pidsToKill.add(currentPid);
      processes.forEach((p) => {
        if (p.ppid === currentPid && !pidsToKill.has(p.pid)) {
          findChildren(p.pid);
        }
      });
    };
    findChildren(rootPid);
    pidsToKill.forEach((pid) => {
      const p = processes.find((item) => item.pid === pid);
      if (p) {
        addLog(`  -> [ZABITO] PID ${pid} (${p.name}) - Zwolniono uchwyty okien HWND.`);
      }
    });
    setProcesses(
      (prev) => prev.map((p) => pidsToKill.has(p.pid) ? { ...p, status: "terminated" } : p)
    );
    addLog(`✔ [SUKCES] Całe poddrzewo (${pidsToKill.size} procesów) zostało definitywnie usunięte z RAM.`);
    addLog("=".repeat(60));
  };
  const handleSuspendTree = (rootPid) => {
    addLog("=".repeat(60));
    addLog(`❄️ [FREEZE TREE] Zamrażanie wszystkich wątków w poddrzewie PID ${rootPid} (NtSuspendProcess)...`);
    const pidsToSuspend = /* @__PURE__ */ new Set();
    const findChildren = (currentPid) => {
      pidsToSuspend.add(currentPid);
      processes.forEach((p) => {
        if (p.ppid === currentPid && !pidsToSuspend.has(p.pid)) {
          findChildren(p.pid);
        }
      });
    };
    findChildren(rootPid);
    pidsToSuspend.forEach((pid) => {
      const p = processes.find((item) => item.pid === pid);
      if (p) {
        addLog(`  -> [ZAMROŻONO RAM] PID ${pid} (${p.name}) - Zatrzymano czas procesora.`);
      }
    });
    setProcesses(
      (prev) => prev.map((p) => pidsToSuspend.has(p.pid) ? { ...p, status: "quarantined" } : p)
    );
    addLog(`✔ [SUKCES] Zneutralizowano ${pidsToSuspend.size} procesów w pamięci.`);
    addLog("=".repeat(60));
  };
  const handleSabotageTree = (rootPid) => {
    addLog("=".repeat(65));
    addLog(`💥 [SABOTAŻ PE DRZEWA] Trwałe niszczenie nagłówków PE dla całego łańcucha PID ${rootPid}...`);
    const pidsToSabotage = /* @__PURE__ */ new Set();
    const findChildren = (currentPid) => {
      pidsToSabotage.add(currentPid);
      processes.forEach((p) => {
        if (p.ppid === currentPid && !pidsToSabotage.has(p.pid)) {
          findChildren(p.pid);
        }
      });
    };
    findChildren(rootPid);
    pidsToSabotage.forEach((pid) => {
      const p = processes.find((item) => item.pid === pid);
      if (p && p.filePath) {
        addLog(`  -> [PE CORRUPT] ${p.name} (PID ${pid}): Nadpisano nagłówek MZ zerami -> 0xC000007B!`);
        addLog(`  -> [ACL DENY] icacls "${p.filePath}" /inheritance:r /deny *S-1-1-0:(F,X,R,W)`);
      }
    });
    setProcesses(
      (prev) => prev.map((p) => pidsToSabotage.has(p.pid) ? { ...p, status: "pe_corrupted" } : p)
    );
    addLog(`✔ [SUKCES] Zniszczono binarnie ${pidsToSabotage.size} plików wykonywalnych na dysku.`);
    addLog("=".repeat(65));
  };
  const runDetectionCycle = () => {
    addLog(">> [Python] EnumWindows() & PPID Inspector skanuje listę okien i procesów...");
    setProcesses(
      (prev) => prev.map((proc) => {
        if (proc.status !== "running") return proc;
        const isTopmost = proc.isTopMost;
        const isFullscreen = proc.isFullscreen;
        const isFlutter = proc.hasFlutterDll || proc.name.includes("flutter");
        if (isTopmost && isFullscreen || isFlutter && isTopmost) {
          addLog(`[!] WYKRYTO: HWND PID ${proc.pid} (${proc.name}) [PPID: ${proc.ppid || "N/A"}] -> WS_EX_TOPMOST=${isTopmost}, Fullscreen=${isFullscreen}`);
          addLog(`[+] [KILL] psutil.Process(${proc.pid}).kill() -> PROCES ZLIKWIDOWANY!`);
          return { ...proc, status: "terminated" };
        }
        return proc;
      })
    );
  };
  const triggerQuarantineLockout = () => {
    addLog("=".repeat(55));
    addLog("⚡ [KWARANTANNA CAŁEGO ŁAŃCUCHA] Uruchomiono procedurę trwałego unieruchomienia!");
    setProcesses(
      (prev) => prev.map((proc) => {
        if (proc.status === "running" && (proc.isTopMost || proc.hasFlutterDll || proc.isBlocked || proc.isParentDropper)) {
          addLog(`[KROK 1] NtSuspendProcess(PID: ${proc.pid} - ${proc.name}) -> Zamrożono wątki w RAM.`);
          addLog(`[KROK 2] icacls "${proc.filePath}" /deny Everyone:(X,W) -> Zablokowano uprawnienia na dysku.`);
          addLog(`[KROK 3] IFEO Lock: Zablokowano ponowny start pliku '${proc.name}'.`);
          addLog(`[KROK 4] TerminateProcess(PID: ${proc.pid}) -> Zakończono proces.`);
          return { ...proc, status: "quarantined" };
        }
        return proc;
      })
    );
    addLog("✔ [SUKCES] Wszelkie złośliwe procesy (wraz z rodzicami) zostały spetryfikowane.");
    addLog("=".repeat(55));
  };
  const triggerPeSabotageAndAclLock = () => {
    addLog("=".repeat(60));
    addLog("💥 [SABOTAŻ PE & ACL] Uruchomiono trwałe uszkodzenie plików wykonywalnych!");
    setProcesses(
      (prev) => prev.map((proc) => {
        if (proc.status === "running" && (proc.isTopMost || proc.hasFlutterDll || proc.isBlocked || proc.isParentDropper)) {
          addLog(`[1. FREEZE] NtSuspendProcess(PID: ${proc.pid} - ${proc.name}) -> Zamrożenie wątków w RAM.`);
          addLog(`[2. KILL] TerminateProcess(PID: ${proc.pid}) -> Odblokowanie uchwytu pliku.`);
          addLog(`[3. PE SABOTAGE] Nadpisano sygnaturę DOS 'MZ' (0x5A4D) -> 'DEAD' oraz wyzerowano nagłówek PE.`);
          addLog(`    -> Windows PE Loader zwraca teraz błąd: 0xC000007B (STATUS_INVALID_IMAGE_FORMAT)!`);
          addLog(`[4. ACL LOCKOUT] icacls "${proc.filePath}" /inheritance:r /deny *S-1-1-0:(F,X,R,W)`);
          return { ...proc, status: "pe_corrupted" };
        }
        return proc;
      })
    );
    addLog("✔ [SUKCES] Pliki .exe (rodzic i dzieci) zostały trwale zniszczone binarnie!");
    addLog("=".repeat(60));
  };
  useEffect(() => {
    safeStorage.set("sentinel_simulated_processes", processes);
  }, [processes]);
  useEffect(() => {
    const handleAutoFrozen = (e) => {
      const detail = e.detail;
      if (detail && detail.pid) {
        addLog(`[⚡ CZUJNIK GNID AUTO-FREEZE] Natychmiastowe zamrożenie w RAM (0 ms): PID ${detail.pid} (${detail.targetName})`);
        setProcesses((prev) => prev.map((p) => {
          if (p.pid === detail.pid) {
            return { ...p, status: "suspended", isBlocked: true, opacity: 0.2 };
          }
          return p;
        }));
      }
    };
    if (typeof window !== "undefined") {
      window.addEventListener("sentinel:gnida-auto-frozen", handleAutoFrozen);
    }
    let interval;
    if (isRunningWatchdog) {
      addLog("[*] Uruchomiono pętlę ciągłego monitorowania (Watchdog Daemon co 1200ms)");
      interval = setInterval(() => {
        runDetectionCycle();
      }, 1200);
    }
    return () => {
      if (interval) clearInterval(interval);
      if (typeof window !== "undefined") {
        window.removeEventListener("sentinel:gnida-auto-frozen", handleAutoFrozen);
      }
    };
  }, [isRunningWatchdog]);
  const triggerPanicHotkey = () => {
    addLog("[PANIC] Wciśnięto globalny skrót awaryjny [Ctrl + Alt + Shift + K]!");
    setProcesses(
      (prev) => prev.map((proc) => {
        if (proc.status === "running" && (proc.isTopMost || proc.hasFlutterDll)) {
          addLog(`[PANIC KILL] Zlikwidowano natychmiast PID ${proc.pid} (${proc.name})`);
          return { ...proc, status: "terminated" };
        }
        return proc;
      })
    );
  };
  const resetAll = () => {
    setProcesses([
      {
        pid: 1044,
        ppid: 0,
        name: "explorer.exe",
        windowTitle: "Eksplorator Windows",
        isTopMost: false,
        isFullscreen: false,
        hasFlutterDll: false,
        width: 1024,
        height: 700,
        opacity: 1,
        isBlocked: false,
        status: "running",
        filePath: "C:\\Windows\\explorer.exe",
        isRogue: false,
        windows: [
          {
            hwnd: "0x0001004A",
            title: "Pasek Zadań Windows & Pulpit",
            className: "Shell_TrayWnd",
            isTopMost: false,
            isFullscreen: false,
            isLayered: false,
            bounds: { width: 1920, height: 48 },
            zOrder: 0
          }
        ]
      },
      {
        pid: 4820,
        ppid: 1044,
        name: "chrome.exe",
        windowTitle: "Google Chrome - Pulpit",
        isTopMost: false,
        isFullscreen: false,
        hasFlutterDll: false,
        width: 1280,
        height: 800,
        opacity: 1,
        isBlocked: false,
        status: "running",
        filePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
        isRogue: false,
        windows: [
          {
            hwnd: "0x00045A12",
            title: "Google Chrome - Pulpit",
            className: "Chrome_WidgetWin_1",
            isTopMost: false,
            isFullscreen: false,
            isLayered: false,
            bounds: { width: 1280, height: 800 },
            zOrder: 1
          }
        ]
      },
      {
        pid: 3840,
        ppid: 1044,
        name: "dropper_watchdog.exe",
        windowTitle: "Background Watchdog Service (Hidden Dropper)",
        isTopMost: false,
        isFullscreen: false,
        hasFlutterDll: false,
        width: 0,
        height: 0,
        opacity: 1,
        isBlocked: true,
        status: "running",
        filePath: "C:\\Users\\User\\AppData\\Local\\Temp\\dropper_watchdog.exe",
        isParentDropper: true,
        isRogue: true,
        windows: []
      },
      {
        pid: 8932,
        ppid: 3840,
        name: "flutter_runner.exe",
        windowTitle: "Flutter Fullscreen Lockscreen Overlay [WS_EX_TOPMOST]",
        isTopMost: true,
        isFullscreen: true,
        hasFlutterDll: true,
        width: 1920,
        height: 1080,
        opacity: 0.92,
        isBlocked: true,
        status: "running",
        filePath: "C:\\Users\\User\\AppData\\Local\\Temp\\flutter_runner.exe",
        isRogue: true,
        windows: [
          {
            hwnd: "0x004F1A02",
            title: "Flutter Fullscreen Lockscreen Overlay [WS_EX_TOPMOST]",
            className: "FLUTTER_RUNNER_WINDOW",
            isTopMost: true,
            isFullscreen: true,
            isLayered: false,
            bounds: { width: 1920, height: 1080 },
            zOrder: 999
          },
          {
            hwnd: "0x004F1A88",
            title: "Layered Transparent ClickTrap",
            className: "FLUTTER_SUBVIEW_MODAL",
            isTopMost: true,
            isFullscreen: true,
            isLayered: true,
            bounds: { width: 1920, height: 1080 },
            zOrder: 1e3
          }
        ]
      }
    ]);
    addLog("[RESET] Zresetowano listę procesów i zrekonstruowano drzewo PPID.");
  };
  const activeOverlay = processes.find(
    (p) => p.status === "running" && (p.isTopMost || p.isFullscreen)
  );
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("h2", { className: "text-xl font-bold text-white flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(Monitor, { className: "w-5 h-5 text-red-500" }, void 0, false, {
            fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
            lineNumber: 655,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Interaktywny Symulator Pamięci, Ekranu & Drzewa Procesów" }, void 0, false, {
            fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
            lineNumber: 656,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-800 font-mono font-bold", children: "TREE-VIEW & PPID TRACER" }, void 0, false, {
            fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
            lineNumber: 657,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
          lineNumber: 654,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-1 max-w-2xl", children: [
          "Wizualizuj relacje między procesem-matką (Dropper/Watchdog) a oknami nakładek Fluttera (",
          /* @__PURE__ */ jsxDEV("code", { className: "text-purple-400 font-mono", children: "HWND" }, void 0, false, {
            fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
            lineNumber: 662,
            columnNumber: 101
          }, this),
          "). Zidentyfikuj prawdziwe źródło złośliwego okna i zlikwiduj całe drzewo od korzenia."
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
          lineNumber: 661,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
        lineNumber: 653,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: downloadFullOfflineBundle,
          className: "flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-purple-700 to-pink-700 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg text-xs font-semibold shadow transition-all",
          title: "Pobierz gotowy pakiet skryptów ratunkowych .bat i .py na dysk",
          children: [
            /* @__PURE__ */ jsxDEV(Download, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
              lineNumber: 672,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Pakiet Offline (.bat + .py)" }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
              lineNumber: 673,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
          lineNumber: 667,
          columnNumber: 11
        },
        this
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
        lineNumber: 666,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
      lineNumber: 652,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between bg-slate-900/80 p-1.5 rounded-xl border border-slate-800", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-1", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("integrated"),
            className: `px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${activeTab === "integrated" ? "bg-purple-600 text-white shadow-md" : "text-slate-400 hover:text-white hover:bg-slate-800"}`,
            children: [
              /* @__PURE__ */ jsxDEV(Layers, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                lineNumber: 689,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Widok Zintegrowany (Pulpit + Drzewo)" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                lineNumber: 690,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
            lineNumber: 681,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("tree"),
            className: `px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${activeTab === "tree" ? "bg-purple-600 text-white shadow-md" : "text-slate-400 hover:text-white hover:bg-slate-800"}`,
            children: [
              /* @__PURE__ */ jsxDEV(FolderTree, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                lineNumber: 701,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Drzewo Procesów & Detektor Pochodzenia (Tree-View)" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                lineNumber: 702,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
            lineNumber: 693,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("desktop"),
            className: `px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${activeTab === "desktop" ? "bg-purple-600 text-white shadow-md" : "text-slate-400 hover:text-white hover:bg-slate-800"}`,
            children: [
              /* @__PURE__ */ jsxDEV(Monitor, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                lineNumber: 713,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Wirtualny Pulpit & Podgląd RAM" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                lineNumber: 714,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
            lineNumber: 705,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("watchdog"),
            className: `px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${activeTab === "watchdog" ? "bg-purple-600 text-white shadow-md" : "text-slate-400 hover:text-white hover:bg-slate-800"}`,
            children: [
              /* @__PURE__ */ jsxDEV(Gauge, { className: "w-3.5 h-3.5 text-pink-400" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                lineNumber: 725,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Process Watchdog (CPU / RAM Live)" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                lineNumber: 726,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
            lineNumber: 717,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
        lineNumber: 680,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-slate-400 font-mono hidden sm:flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV("span", { children: [
          "Aktywne procesy: ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: processes.filter((p) => p.status === "running").length }, void 0, false, {
            fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
            lineNumber: 731,
            columnNumber: 34
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
          lineNumber: 731,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
          lineNumber: 732,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: [
          "Zagrożenia: ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-red-400", children: processes.filter((p) => p.status === "running" && p.isRogue).length }, void 0, false, {
            fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
            lineNumber: 733,
            columnNumber: 29
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
          lineNumber: 733,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
        lineNumber: 730,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
      lineNumber: 679,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(AcousticAlertMonitor, {}, void 0, false, {
      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
      lineNumber: 738,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-slate-400 uppercase tracking-wider block", children: "1. Wygeneruj Zdarzenie Zagrożenia" }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
          lineNumber: 744,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => spawnOverlay("kiosk"),
              className: "w-full flex items-center justify-between px-3 py-2 bg-slate-800 hover:bg-slate-700 text-red-300 rounded-lg text-xs font-medium border border-red-900/40 transition-colors",
              children: [
                /* @__PURE__ */ jsxDEV("span", { children: "Pełny Ekran (Dropper + Kiosk)" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 752,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV(AlertTriangle, { className: "w-4 h-4 text-red-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 753,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
              lineNumber: 748,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => spawnOverlay("stealth_flutter"),
              className: "w-full flex items-center justify-between px-3 py-2 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-lg text-xs font-medium border border-amber-900/40 transition-colors",
              children: [
                /* @__PURE__ */ jsxDEV("span", { children: "Zakamuflowany (Loader + DLL)" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 760,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV(Lock, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 761,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
              lineNumber: 756,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => spawnOverlay("translucent"),
              className: "w-full flex items-center justify-between px-3 py-2 bg-slate-800 hover:bg-slate-700 text-indigo-300 rounded-lg text-xs font-medium border border-indigo-900/40 transition-colors",
              children: [
                /* @__PURE__ */ jsxDEV("span", { children: "Przezroczysta Pułapka Myszki" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 768,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV(Eye, { className: "w-4 h-4 text-indigo-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 769,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
              lineNumber: 764,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
          lineNumber: 747,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
        lineNumber: 743,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3 lg:col-span-3", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-slate-400 uppercase tracking-wider block", children: "2. Wykonaj Akcję Obronną" }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
          lineNumber: 776,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: triggerPeSabotageAndAclLock,
              className: "flex items-center justify-center gap-1.5 px-3 py-2.5 bg-gradient-to-r from-red-700 via-rose-700 to-pink-700 hover:from-red-600 hover:to-pink-600 text-white rounded-lg text-xs font-bold shadow-lg shadow-red-900/40 transition-all border border-red-400/40 ring-1 ring-red-400/30",
              title: "Nadpisuje nagłówek PE (0x5A4D MZ -> DEAD) i odcina uprawnienia DACL (icacls /deny Everyone)",
              children: [
                /* @__PURE__ */ jsxDEV(FileX, { className: "w-4 h-4 text-amber-300 animate-pulse" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 786,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "💥 SABOTAŻ PE & ACL" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 787,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
              lineNumber: 781,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: triggerQuarantineLockout,
              className: "flex items-center justify-center gap-1.5 px-3 py-2.5 bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white rounded-lg text-xs font-bold shadow-lg shadow-purple-900/40 transition-all border border-purple-400/30",
              title: "Zamraża proces w RAM i odbiera uprawnienia plikowi na dysku",
              children: [
                /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 796,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "UNIERUCHOM W RAM" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 797,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
              lineNumber: 791,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: runDetectionCycle,
              className: "flex items-center justify-center gap-1.5 px-3 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs font-semibold shadow transition-all",
              children: [
                /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 805,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Skanuj & Zabij" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 806,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
              lineNumber: 801,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: triggerPanicHotkey,
              className: "flex items-center justify-center gap-1.5 px-3 py-2.5 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg text-xs shadow transition-all",
              children: [
                /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 814,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Skrót Paniki" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 815,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
              lineNumber: 810,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setIsRunningWatchdog(!isRunningWatchdog),
              className: `flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-semibold shadow transition-all ${isRunningWatchdog ? "bg-emerald-600 hover:bg-emerald-500 text-white animate-pulse" : "bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"}`,
              children: [
                isRunningWatchdog ? /* @__PURE__ */ jsxDEV(Pause, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 827,
                  columnNumber: 36
                }, this) : /* @__PURE__ */ jsxDEV(Play, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 827,
                  columnNumber: 68
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: isRunningWatchdog ? "Strażnik: ON" : "Demon Watchdog" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 828,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
              lineNumber: 819,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
          lineNumber: 779,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pt-1", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] text-slate-400", children: "Drzewo PPID: identyfikuje procesy nadrzędne (Droppery/Watchdogi), zapobiegając odradzaniu się okien." }, void 0, false, {
            fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
            lineNumber: 833,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: resetAll,
              className: "flex items-center gap-1 text-[11px] text-slate-400 hover:text-white",
              children: [
                /* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-3 h-3" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 840,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Reset symulatora" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 841,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
              lineNumber: 836,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
          lineNumber: 832,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
        lineNumber: 775,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
      lineNumber: 741,
      columnNumber: 7
    }, this),
    activeTab === "watchdog" ? /* @__PURE__ */ jsxDEV(ProcessWatchdog, { initialProcesses: processes }, void 0, false, {
      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
      lineNumber: 849,
      columnNumber: 9
    }, this) : activeTab === "tree" ? (
      /* Full Tree View Mode */
      /* @__PURE__ */ jsxDEV(
        ProcessTreeView,
        {
          processes,
          onKillProcess: handleKillSingleProcess,
          onKillProcessTree: handleKillProcessTree,
          onSuspendTree: handleSuspendTree,
          onSabotageTree: handleSabotageTree
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
          lineNumber: 852,
          columnNumber: 9
        },
        this
      )
    ) : (
      /* Split Integrated or Desktop View */
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-3 border-b border-slate-800 mb-3", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-semibold text-slate-300 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV(Monitor, { className: "w-4 h-4 text-blue-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 867,
                  columnNumber: 19
                }, this),
                "Wirtualny Pulpit Windows 11 (1920x1080)"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                lineNumber: 866,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500 font-mono", children: "Z-ORDER / LAYER RENDER" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                lineNumber: 870,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
              lineNumber: 865,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "relative aspect-video w-full bg-slate-950 rounded-lg border border-slate-800 overflow-hidden flex items-center justify-center shadow-inner", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 p-3 flex flex-col justify-between pointer-events-none opacity-60", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "space-y-3", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "w-8 h-8 rounded bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-[9px] font-bold text-blue-300", children: "Ten Komputer" }, void 0, false, {
                    fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                    lineNumber: 878,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "w-8 h-8 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-[9px] font-bold text-slate-300", children: "Kosz" }, void 0, false, {
                    fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                    lineNumber: 881,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 877,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-600 font-mono", children: "Pulpit bezpieczny (Tryb testowy)" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 885,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                lineNumber: 876,
                columnNumber: 17
              }, this),
              processes.filter((p) => p.status === "running" && !p.isFullscreen && p.width > 0).map((p) => /* @__PURE__ */ jsxDEV(
                "div",
                {
                  className: "absolute bg-slate-900/90 border border-slate-700 rounded shadow-xl p-2 text-[10px] text-slate-200",
                  style: {
                    width: `${p.width / 1920 * 100 * 0.7}%`,
                    height: `${p.height / 1080 * 100 * 0.7}%`,
                    top: "15%",
                    left: "15%"
                  },
                  children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-1 border-b border-slate-800 mb-1", children: [
                      /* @__PURE__ */ jsxDEV("span", { className: "font-bold truncate", children: p.windowTitle }, void 0, false, {
                        fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                        lineNumber: 905,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { className: "text-[8px] text-slate-500 font-mono", children: [
                        "PID ",
                        p.pid
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                        lineNumber: 906,
                        columnNumber: 25
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                      lineNumber: 904,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("p", { className: "text-slate-400 text-[9px]", children: "Aplikacja użytkownika działa poprawnie." }, void 0, false, {
                      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                      lineNumber: 908,
                      columnNumber: 23
                    }, this)
                  ]
                },
                p.pid,
                true,
                {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 894,
                  columnNumber: 21
                },
                this
              )),
              activeOverlay && /* @__PURE__ */ jsxDEV(
                "div",
                {
                  className: "absolute inset-0 bg-red-950/90 border-4 border-red-600 z-30 flex flex-col items-center justify-center p-6 text-center animate-pulse",
                  style: { opacity: activeOverlay.opacity },
                  children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-red-600/30 rounded-full border border-red-500 mb-2", children: /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-8 h-8 text-red-400" }, void 0, false, {
                      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                      lineNumber: 919,
                      columnNumber: 23
                    }, this) }, void 0, false, {
                      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                      lineNumber: 918,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-extrabold text-white tracking-wide uppercase", children: activeOverlay.windowTitle }, void 0, false, {
                      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                      lineNumber: 921,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-red-200 mt-1 max-w-sm", children: [
                      "Proces potomny: ",
                      /* @__PURE__ */ jsxDEV("code", { className: "bg-red-900/80 px-1 py-0.5 rounded font-mono", children: activeOverlay.name }, void 0, false, {
                        fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                        lineNumber: 925,
                        columnNumber: 39
                      }, this),
                      " (PID: ",
                      activeOverlay.pid,
                      ")"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                      lineNumber: 924,
                      columnNumber: 21
                    }, this),
                    activeOverlay.ppid ? /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-amber-300 mt-1 font-mono", children: [
                      "⚠️ Źródło / Rodzic (PPID: ",
                      activeOverlay.ppid,
                      "): ",
                      processes.find((p) => p.pid === activeOverlay.ppid)?.name || "Nieznany"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                      lineNumber: 928,
                      columnNumber: 23
                    }, this) : null,
                    /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-300 mt-2", children: [
                      "Atrybuty: ",
                      /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-bold", children: "WS_EX_TOPMOST" }, void 0, false, {
                        fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                        lineNumber: 933,
                        columnNumber: 33
                      }, this),
                      " | ",
                      /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-bold", children: "100% Ekranu" }, void 0, false, {
                        fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                        lineNumber: 933,
                        columnNumber: 99
                      }, this),
                      " | ",
                      /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-bold", children: "Przechwytywanie wejścia" }, void 0, false, {
                        fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                        lineNumber: 933,
                        columnNumber: 163
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                      lineNumber: 932,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "mt-4 flex flex-wrap gap-2 justify-center", children: [
                      /* @__PURE__ */ jsxDEV(
                        "button",
                        {
                          onClick: () => handleKillProcessTree(activeOverlay.ppid || activeOverlay.pid),
                          className: "px-3 py-1.5 bg-gradient-to-r from-red-700 to-pink-700 hover:from-red-600 hover:to-pink-600 text-white rounded text-xs font-bold shadow flex items-center gap-1",
                          children: [
                            /* @__PURE__ */ jsxDEV(Skull, { className: "w-3.5 h-3.5" }, void 0, false, {
                              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                              lineNumber: 940,
                              columnNumber: 25
                            }, this),
                            /* @__PURE__ */ jsxDEV("span", { children: "Zlikwiduj Całe Drzewo (/T)" }, void 0, false, {
                              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                              lineNumber: 941,
                              columnNumber: 25
                            }, this)
                          ]
                        },
                        void 0,
                        true,
                        {
                          fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                          lineNumber: 936,
                          columnNumber: 23
                        },
                        this
                      ),
                      /* @__PURE__ */ jsxDEV(
                        "button",
                        {
                          onClick: triggerQuarantineLockout,
                          className: "px-3 py-1.5 bg-purple-700 hover:bg-purple-600 text-white rounded text-xs font-bold shadow",
                          children: "Unieruchom w RAM & Kwarantanna"
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                          lineNumber: 943,
                          columnNumber: 23
                        },
                        this
                      )
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                      lineNumber: 935,
                      columnNumber: 21
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 914,
                  columnNumber: 19
                },
                this
              ),
              !activeOverlay && /* @__PURE__ */ jsxDEV("div", { className: "z-10 text-center text-slate-500", children: [
                /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-8 h-8 text-emerald-500 mx-auto mb-1 opacity-80" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 955,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-semibold text-emerald-400", children: "Pulpit czysty i odblokowany" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 956,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-500", children: "Brak niepożądanych nakładek na pierwszym planie." }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 957,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                lineNumber: 954,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
              lineNumber: 874,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
            lineNumber: 864,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-3 border-b border-slate-800 mb-3", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-semibold text-slate-300 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 967,
                  columnNumber: 19
                }, this),
                "Tabela Procesów & Stanu Win32"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                lineNumber: 966,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => setActiveTab("tree"),
                  className: "text-[10px] text-purple-400 hover:text-purple-300 flex items-center gap-1 font-mono",
                  children: [
                    /* @__PURE__ */ jsxDEV(FolderTree, { className: "w-3 h-3" }, void 0, false, {
                      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                      lineNumber: 974,
                      columnNumber: 19
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Otwórz Pełne Drzewo PPID →" }, void 0, false, {
                      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                      lineNumber: 975,
                      columnNumber: 19
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 970,
                  columnNumber: 17
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
              lineNumber: 965,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-2 overflow-y-auto max-h-[300px] pr-1", children: processes.map((p) => /* @__PURE__ */ jsxDEV(
              "div",
              {
                className: `p-2.5 rounded-lg border text-xs transition-all ${p.status === "pe_corrupted" ? "bg-rose-950/60 border-rose-600/80 text-rose-200 shadow-md shadow-rose-950/40" : p.status === "quarantined" ? "bg-purple-950/40 border-purple-800/60 text-purple-300" : p.status === "terminated" ? "bg-slate-950/60 border-slate-800 opacity-40 line-through" : p.isRogue || p.isTopMost ? "bg-red-950/30 border-red-800 text-red-200" : p.isParentDropper ? "bg-amber-950/30 border-amber-800 text-amber-200" : "bg-slate-950 border-slate-800 text-slate-300"}`,
                children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                      /* @__PURE__ */ jsxDEV("span", { className: "font-mono font-bold text-white", children: p.name }, void 0, false, {
                        fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                        lineNumber: 999,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500 font-mono", children: [
                        "PID: ",
                        p.pid,
                        " ",
                        p.ppid ? `(PPID: ${p.ppid})` : ""
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                        lineNumber: 1e3,
                        columnNumber: 25
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                      lineNumber: 998,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV(
                      "span",
                      {
                        className: `px-1.5 py-0.5 rounded text-[10px] font-bold font-mono ${p.status === "pe_corrupted" ? "bg-rose-900 text-rose-100 border border-rose-500 animate-pulse" : p.status === "quarantined" ? "bg-purple-900 text-purple-200 border border-purple-600" : p.status === "terminated" ? "bg-slate-800 text-slate-400" : p.isTopMost ? "bg-red-900 text-red-200 animate-pulse" : p.isParentDropper ? "bg-amber-900 text-amber-200" : "bg-emerald-950 text-emerald-300"}`,
                        children: p.status === "pe_corrupted" ? "💥 PE CORRUPTED" : p.status === "quarantined" ? "KWARANTANNA" : p.status === "terminated" ? "ZABITY" : p.isTopMost ? "TOPMOST OVERLAY" : p.isParentDropper ? "PARENT DROPPER" : "NORMALNY"
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                        lineNumber: 1005,
                        columnNumber: 23
                      },
                      this
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                    lineNumber: 997,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "mt-1 flex flex-wrap gap-1 text-[10px] text-slate-400", children: [
                    p.isTopMost && /* @__PURE__ */ jsxDEV("span", { className: "px-1 bg-red-900/50 text-red-300 rounded font-mono", children: "WS_EX_TOPMOST" }, void 0, false, {
                      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                      lineNumber: 1036,
                      columnNumber: 25
                    }, this),
                    p.hasFlutterDll && /* @__PURE__ */ jsxDEV("span", { className: "px-1 bg-amber-900/50 text-amber-300 rounded font-mono", children: "flutter_windows.dll" }, void 0, false, {
                      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                      lineNumber: 1041,
                      columnNumber: 25
                    }, this),
                    p.isParentDropper && /* @__PURE__ */ jsxDEV("span", { className: "px-1 bg-amber-950 text-amber-300 rounded font-mono border border-amber-800", children: [
                      "Parent Watchdog (PPID: ",
                      p.pid,
                      ")"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                      lineNumber: 1046,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                    lineNumber: 1034,
                    columnNumber: 21
                  }, this)
                ]
              },
              p.pid,
              true,
              {
                fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                lineNumber: 981,
                columnNumber: 19
              },
              this
            )) }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
              lineNumber: 979,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "mt-3 pt-3 border-t border-slate-800 flex-1 flex flex-col", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-mono font-semibold text-slate-400 mb-1.5 flex items-center justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { children: "Dziennik Zdarzeń Silnika Python / Win32:" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 1058,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-emerald-400", children: "● LIVE MONITOR" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 1059,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                lineNumber: 1057,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-[10px] font-mono text-slate-300 space-y-1 h-32 overflow-y-auto", children: logs.map((log, idx) => /* @__PURE__ */ jsxDEV(
                "div",
                {
                  className: log.includes("WYKRYTO") || log.includes("SPAWN") || log.includes("TREE-KILL") ? "text-amber-400" : log.includes("KILL") || log.includes("PANIC") || log.includes("OSTRZEŻENIE") ? "text-red-400 font-bold" : log.includes("KWARANTANNA") || log.includes("ZAMROŻONO") || log.includes("SUKCES") ? "text-emerald-400 font-bold" : "text-slate-400",
                  children: log
                },
                idx,
                false,
                {
                  fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                  lineNumber: 1063,
                  columnNumber: 21
                },
                this
              )) }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
                lineNumber: 1061,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
              lineNumber: 1056,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
            lineNumber: 964,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
          lineNumber: 862,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          ProcessTreeView,
          {
            processes,
            onKillProcess: handleKillSingleProcess,
            onKillProcessTree: handleKillProcessTree,
            onSuspendTree: handleSuspendTree,
            onSabotageTree: handleSabotageTree
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
            lineNumber: 1084,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
        lineNumber: 861,
        columnNumber: 9
      }, this)
    )
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/InteractiveSimulator.tsx",
    lineNumber: 650,
    columnNumber: 5
  }, this);
};

