import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  Activity,
  Cpu,
  HardDrive,
  ShieldAlert,
  Zap,
  Play,
  Pause,
  Lock,
  Skull,
  Gauge,
  Terminal,
  Download,
  Search,
  Info,
  Snowflake
} from "/sentinel-shield/vendor/lucide-react.js";
import { downloadFile } from "/sentinel-shield/src/utils/offlinePackageExporter.mjs";
import { CpuThermalGovernorPanel } from "/sentinel-shield/src/components/CpuThermalGovernorPanel.mjs";
export const ProcessWatchdog = ({ initialProcesses }) => {
  const [processes, setProcesses] = useState(() => {
    if (initialProcesses && initialProcesses.length > 0) {
      return initialProcesses.map((p) => ({
        ...p,
        cpuPercent: p.cpuPercent ?? (p.isTopMost ? 34.8 : p.isParentDropper ? 12.4 : 1.2),
        memoryMb: p.memoryMb ?? (p.isTopMost ? 218.4 : p.isParentDropper ? 45.2 : 110.5),
        threadsCount: p.threadsCount ?? (p.isTopMost ? 18 : p.isParentDropper ? 6 : 24),
        handlesCount: p.handlesCount ?? (p.isTopMost ? 340 : p.isParentDropper ? 95 : 512),
        ioRateKb: p.ioRateKb ?? (p.isTopMost ? 142.5 : p.isParentDropper ? 18.2 : 4.1),
        priorityClass: p.priorityClass ?? (p.isTopMost ? "HIGH" : "NORMAL"),
        cpuHistory: p.cpuHistory ?? [15, 22, 28, 30, 35, 34.8],
        memoryHistory: p.memoryHistory ?? [180, 195, 205, 212, 215, 218.4]
      }));
    }
    return [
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
        cpuPercent: 1.8,
        memoryMb: 142,
        threadsCount: 42,
        handlesCount: 1250,
        ioRateKb: 8.5,
        priorityClass: "NORMAL",
        cpuHistory: [2.1, 1.9, 2.5, 1.8, 1.7, 1.8],
        memoryHistory: [140, 141, 141.5, 142, 142, 142],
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
        cpuPercent: 4.2,
        memoryMb: 320.5,
        threadsCount: 36,
        handlesCount: 890,
        ioRateKb: 24.1,
        priorityClass: "NORMAL",
        cpuHistory: [3.8, 5.1, 4.5, 6.2, 4, 4.2],
        memoryHistory: [310, 312, 315, 318, 320, 320.5],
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
        cpuPercent: 14.6,
        memoryMb: 58.2,
        threadsCount: 8,
        handlesCount: 145,
        ioRateKb: 65.4,
        priorityClass: "NORMAL",
        cpuHistory: [10, 12, 18, 14, 15, 14.6],
        memoryHistory: [45, 48, 52, 55, 57, 58.2],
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
        cpuPercent: 48.5,
        memoryMb: 264.8,
        threadsCount: 22,
        handlesCount: 460,
        ioRateKb: 210.8,
        priorityClass: "HIGH",
        cpuHistory: [25, 38, 42, 51, 46, 48.5],
        memoryHistory: [180, 210, 235, 250, 260, 264.8],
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
          }
        ]
      }
    ];
  });
  const [isWatchdogActive, setIsWatchdogActive] = useState(true);
  const [pollInterval, setPollInterval] = useState(1e3);
  const [cpuThreshold, setCpuThreshold] = useState(30);
  const [memoryThreshold, setMemoryThreshold] = useState(200);
  const [autoAction, setAutoAction] = useState("auto_suspend");
  const [filterMode, setFilterMode] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProcessForDetails, setSelectedProcessForDetails] = useState(null);
  const [showThermalGovernor, setShowThermalGovernor] = useState(true);
  const [watchdogLogs, setWatchdogLogs] = useState([
    "[*] Strażnik zasobów (Process Watchdog Engine) zainicjalizowany pomyślnie.",
    "[*] Monitorowanie zużycia CPU (GetProcessTimes) i pamięci RAM (K32GetProcessMemoryInfo).",
    "[*] Reguła automatycznej reakcji: Wstrzymanie procesu (NtSuspendProcess), gdy CPU > 30% lub RAM > 200MB."
  ]);
  const addLog = (msg) => {
    setWatchdogLogs((prev) => [...prev.slice(-25), `[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] ${msg}`]);
  };
  useEffect(() => {
    if (!isWatchdogActive) return;
    const intervalId = setInterval(() => {
      setProcesses((prevProcesses) => {
        return prevProcesses.map((proc) => {
          if (proc.status !== "running") {
            return {
              ...proc,
              cpuPercent: 0,
              ioRateKb: 0
            };
          }
          let cpuBase = proc.cpuPercent || 1;
          let memBase = proc.memoryMb || 100;
          if (proc.isTopMost || proc.name.includes("flutter")) {
            const deltaCpu = Math.random() * 12 - 5.5;
            cpuBase = Math.max(18, Math.min(85, cpuBase + deltaCpu));
            const deltaMem = Math.random() * 2.5 - 0.4;
            memBase = Math.max(150, Math.min(480, memBase + deltaMem));
          } else if (proc.isParentDropper) {
            const spike = Math.random() > 0.7 ? 12 : -3;
            cpuBase = Math.max(2, Math.min(30, cpuBase + spike));
            memBase = Math.max(30, Math.min(90, memBase + (Math.random() * 0.8 - 0.3)));
          } else {
            const delta = Math.random() * 2 - 1;
            cpuBase = Math.max(0.5, Math.min(15, cpuBase + delta));
            memBase = Math.max(80, Math.min(450, memBase + (Math.random() * 0.4 - 0.2)));
          }
          const currentCpu = parseFloat(cpuBase.toFixed(1));
          const currentMem = parseFloat(memBase.toFixed(1));
          const newCpuHist = [...(proc.cpuHistory || []).slice(-9), currentCpu];
          const newMemHist = [...(proc.memoryHistory || []).slice(-9), currentMem];
          if ((currentCpu >= cpuThreshold || currentMem >= memoryThreshold) && (proc.isRogue || proc.isTopMost || proc.hasFlutterDll)) {
            if (autoAction === "auto_suspend") {
              addLog(`🚨 [WATCHDOG TRIGGER] PID ${proc.pid} (${proc.name}) przekroczył limit (CPU: ${currentCpu}%, RAM: ${currentMem}MB)! Wywołano NtSuspendProcess!`);
              return {
                ...proc,
                status: "quarantined",
                cpuPercent: 0,
                cpuHistory: [...newCpuHist.slice(-9), 0],
                memoryHistory: newMemHist
              };
            } else if (autoAction === "auto_kill") {
              addLog(`💥 [WATCHDOG TRIGGER] PID ${proc.pid} (${proc.name}) przekroczył próg zasobów! Wywołano TerminateProcess(PID, 9)!`);
              return {
                ...proc,
                status: "terminated",
                cpuPercent: 0,
                cpuHistory: [...newCpuHist.slice(-9), 0],
                memoryHistory: newMemHist
              };
            } else if (autoAction === "auto_throttle") {
              addLog(`⚠️ [WATCHDOG TRIGGER] PID ${proc.pid} (${proc.name}) ograniczono priorytet CPU do IDLE_PRIORITY_CLASS.`);
              return {
                ...proc,
                priorityClass: "IDLE",
                cpuPercent: Math.min(currentCpu, 5),
                cpuHistory: newCpuHist,
                memoryHistory: newMemHist
              };
            } else {
              addLog(`⚠️ [WATCHDOG ALERT] Wykryto nadmierne obciążenie w PID ${proc.pid} (${proc.name}): CPU ${currentCpu}%, RAM ${currentMem}MB.`);
            }
          }
          return {
            ...proc,
            cpuPercent: currentCpu,
            memoryMb: currentMem,
            cpuHistory: newCpuHist,
            memoryHistory: newMemHist,
            ioRateKb: parseFloat((Math.random() * (proc.isTopMost ? 150 : 20) + 5).toFixed(1))
          };
        });
      });
    }, pollInterval);
    return () => clearInterval(intervalId);
  }, [isWatchdogActive, pollInterval, cpuThreshold, memoryThreshold, autoAction]);
  const runningProcesses = processes.filter((p) => p.status === "running");
  const totalCpu = runningProcesses.reduce((acc, p) => acc + (p.cpuPercent || 0), 0);
  const totalMemory = runningProcesses.reduce((acc, p) => acc + (p.memoryMb || 0), 0);
  const rogueCpu = runningProcesses.filter((p) => p.isRogue || p.isTopMost || p.hasFlutterDll).reduce((acc, p) => acc + (p.cpuPercent || 0), 0);
  const totalThreads = runningProcesses.reduce((acc, p) => acc + (p.threadsCount || 0), 0);
  const activeAlerts = runningProcesses.filter(
    (p) => (p.cpuPercent || 0) > cpuThreshold || (p.memoryMb || 0) > memoryThreshold
  ).length;
  const handleSuspendProcess = (pid) => {
    setProcesses(
      (prev) => prev.map((p) => {
        if (p.pid === pid) {
          addLog(`[MANUAL FREEZE] NtSuspendProcess(PID: ${pid} - ${p.name}) -> Zamrożono wątki w pamięci RAM.`);
          return { ...p, status: "quarantined", cpuPercent: 0 };
        }
        return p;
      })
    );
  };
  const handleKillProcess = (pid) => {
    setProcesses(
      (prev) => prev.map((p) => {
        if (p.pid === pid) {
          addLog(`[MANUAL KILL] TerminateProcess(PID: ${pid} - ${p.name}) -> Zwolniono wszystkie uchwyty i pamięć.`);
          return { ...p, status: "terminated", cpuPercent: 0 };
        }
        return p;
      })
    );
  };
  const handleThrottleProcess = (pid) => {
    setProcesses(
      (prev) => prev.map((p) => {
        if (p.pid === pid) {
          addLog(`[THROTTLE] SetPriorityClass(PID: ${pid}, IDLE_PRIORITY_CLASS) -> Obniżono priorytet wątków do minimum.`);
          return { ...p, priorityClass: "IDLE", cpuPercent: 2.1 };
        }
        return p;
      })
    );
  };
  const handleSabotagePE = (pid) => {
    setProcesses(
      (prev) => prev.map((p) => {
        if (p.pid === pid) {
          addLog(`💥 [PE SABOTAGE] Nadpisano nagłówek MZ zerami dla ${p.name} (PID: ${pid}) -> 0xC000007B!`);
          addLog(`🔒 [ACL LOCKOUT] icacls "${p.filePath}" /deny Everyone:(F,X)`);
          return { ...p, status: "pe_corrupted", cpuPercent: 0 };
        }
        return p;
      })
    );
  };
  const handleSpawnOverloadProcess = () => {
    const newPid = Math.floor(7e3 + Math.random() * 2e3);
    const newProc = {
      pid: newPid,
      ppid: 3840,
      name: "flutter_crypto_miner_overlay.exe",
      windowTitle: "Hardware Accelerated Fullscreen Lock (High Load)",
      isTopMost: true,
      isFullscreen: true,
      hasFlutterDll: true,
      width: 1920,
      height: 1080,
      opacity: 0.95,
      isBlocked: true,
      status: "running",
      filePath: "C:\\Users\\User\\AppData\\Local\\Temp\\flutter_crypto_miner_overlay.exe",
      isRogue: true,
      cpuPercent: 68.4,
      memoryMb: 340.2,
      threadsCount: 28,
      handlesCount: 620,
      ioRateKb: 412,
      priorityClass: "HIGH",
      cpuHistory: [40, 52, 60, 65, 68, 68.4],
      memoryHistory: [250, 280, 310, 330, 335, 340.2],
      windows: [
        {
          hwnd: `0x00${Math.floor(1e5 + Math.random() * 8e5).toString(16)}`,
          title: "Hardware Accelerated Fullscreen Lock",
          className: "FLUTTER_SURFACE_VIEW",
          isTopMost: true,
          isFullscreen: true,
          isLayered: false,
          bounds: { width: 1920, height: 1080 },
          zOrder: 999
        }
      ]
    };
    setProcesses((prev) => [...prev, newProc]);
    addLog(`[SPAWN] Uruchomiono proces przeciążający: ${newProc.name} (PID: ${newProc.pid}) generujący ~68% CPU!`);
  };
  const filteredProcesses = processes.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.pid.toString().includes(searchQuery) || p.windowTitle && p.windowTitle.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (filterMode === "rogue_only") {
      return p.isRogue || p.isTopMost || p.hasFlutterDll;
    }
    if (filterMode === "high_resource") {
      return (p.cpuPercent || 0) > cpuThreshold || (p.memoryMb || 0) > memoryThreshold;
    }
    return true;
  });
  const exportPythonWatchdogScript = () => {
    const scriptCode = `"""
=============================================================================
PROCESS RESOURCE WATCHDOG DAEMON (100% OFFLINE / ZERO-DEPENDENCY)
=============================================================================
Automatyczny strażnik monitorujący zużycie CPU i pamięci RAM przez procesy
nakładek ekranowych Flutter / TopMost. W przypadku wykrycia przeciążenia
natychmiast zamraża proces w RAM (NtSuspendProcess) lub zrywa uprawnienia.
=============================================================================
"""
import ctypes
from ctypes import wintypes
import time
import os
import sys

# Windows API Bindings
user32 = ctypes.windll.user32
kernel32 = ctypes.windll.kernel32
ntdll = ctypes.windll.ntdll
psapi = ctypes.windll.psapi

PROCESS_QUERY_INFORMATION = 0x0400
PROCESS_VM_READ = 0x0010
PROCESS_SUSPEND_RESUME = 0x0800
PROCESS_TERMINATE = 0x0001

# Konfiguracja progów Watchdoga
CPU_THRESHOLD_PERCENT = ${cpuThreshold}
MEMORY_THRESHOLD_MB = ${memoryThreshold}
POLL_INTERVAL_SECONDS = ${pollInterval / 1e3}
AUTO_ACTION = "${autoAction}" # 'auto_suspend', 'auto_kill', 'auto_throttle'

class PROCESS_MEMORY_COUNTERS(ctypes.Structure):
    _fields_ = [
        ("cb", wintypes.DWORD),
        ("PageFaultCount", wintypes.DWORD),
        ("PeakWorkingSetSize", ctypes.c_size_t),
        ("WorkingSetSize", ctypes.c_size_t),
        ("QuotaPeakPagedPoolUsage", ctypes.c_size_t),
        ("QuotaPagedPoolUsage", ctypes.c_size_t),
        ("QuotaPeakNonPagedPoolUsage", ctypes.c_size_t),
        ("QuotaNonPagedPoolUsage", ctypes.c_size_t),
        ("PagefileUsage", ctypes.c_size_t),
        ("PeakPagefileUsage", ctypes.c_size_t),
    ]

def get_process_memory_mb(h_process):
    """Zwraca zużycie pamięci RAM Working Set w megabajtach."""
    counters = PROCESS_MEMORY_COUNTERS()
    counters.cb = ctypes.sizeof(PROCESS_MEMORY_COUNTERS)
    if psapi.GetProcessMemoryInfo(h_process, ctypes.byref(counters), counters.cb):
        return counters.WorkingSetSize / (1024 * 1024)
    return 0.0

def freeze_process(pid):
    """Błyskawicznie zamraża wszystkie wątki w pamięci RAM."""
    h = kernel32.OpenProcess(PROCESS_SUSPEND_RESUME, False, pid)
    if h:
        ntdll.NtSuspendProcess(h)
        kernel32.CloseHandle(h)
        print(f"[!] [FREEZE] NtSuspendProcess(PID: {pid}) -> Zamrożono wątki w pamięci RAM!")

def terminate_process(pid):
    """Trwale ubija proces."""
    h = kernel32.OpenProcess(PROCESS_TERMINATE, False, pid)
    if h:
        kernel32.TerminateProcess(h, 9)
        kernel32.CloseHandle(h)
        print(f"[!] [KILL] TerminateProcess(PID: {pid}) -> Usunięto z RAM!")

def run_watchdog_loop():
    print("=" * 70)
    print("  PROCESS WATCHDOG DAEMON: MONITOROWANIE CPU & RAM")
    print(f"  Progi: CPU > {CPU_THRESHOLD_PERCENT}% | RAM > {MEMORY_THRESHOLD_MB} MB")
    print(f"  Akcja automatyczna: {AUTO_ACTION.upper()}")
    print("=" * 70)

    try:
        while True:
            # Skanowanie aktywnych okien TopMost
            def enum_proc(hwnd, lparam):
                if not user32.IsWindowVisible(hwnd):
                    return True
                
                ex_style = user32.GetWindowLongW(hwnd, -20) # GWL_EXSTYLE
                is_topmost = bool(ex_style & 0x00000008)

                if is_topmost:
                    pid = wintypes.DWORD()
                    user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
                    h_proc = kernel32.OpenProcess(PROCESS_QUERY_INFORMATION | PROCESS_VM_READ, False, pid.value)
                    if h_proc:
                        ram_mb = get_process_memory_mb(h_proc)
                        kernel32.CloseHandle(h_proc)

                        if ram_mb >= MEMORY_THRESHOLD_MB:
                            print(f"[🚨 ALARM] Wykryto przeciążenie RAM w PID {pid.value}: {ram_mb:.1f} MB (Limit: {MEMORY_THRESHOLD_MB} MB)")
                            if AUTO_ACTION == "auto_suspend":
                                freeze_process(pid.value)
                            elif AUTO_ACTION == "auto_kill":
                                terminate_process(pid.value)

                return True

            cb = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)(enum_proc)
            user32.EnumWindows(cb, 0)
            time.sleep(POLL_INTERVAL_SECONDS)

    except KeyboardInterrupt:
        print("\\n[*] Zatrzymano strażnika Watchdog.")

if __name__ == "__main__":
    run_watchdog_loop()
`;
    downloadFile("process_watchdog_daemon.py", scriptCode, "text/x-python");
    addLog("✔ [EXPORT] Pobrano skrypt Pythona: process_watchdog_daemon.py");
  };
  const renderSparkline = (data = [], color = "#a855f7") => {
    if (!data || data.length < 2) return null;
    const max = Math.max(...data, 1);
    const min = Math.min(...data, 0);
    const range = max - min || 1;
    const height = 24;
    const width = 64;
    const points = data.map((val, idx) => {
      const x = idx / (data.length - 1) * width;
      const y = height - (val - min) / range * (height - 4) - 2;
      return `${x},${y}`;
    }).join(" ");
    return /* @__PURE__ */ jsxDEV("svg", { width, height, className: "overflow-visible inline-block", children: /* @__PURE__ */ jsxDEV("polyline", { fill: "none", stroke: color, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", points }, void 0, false, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 553,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 552,
      columnNumber: 7
    }, this);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("h2", { className: "text-xl font-bold text-white flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(Gauge, { className: "w-5 h-5 text-purple-400" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 564,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Process Watchdog Dashboard & Telemetria Zasobów" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 565,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-800 font-mono font-bold", children: "REAL-TIME METRICS" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 566,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 563,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-1 max-w-2xl", children: "Monitoruj na żywo zużycie procesora (CPU %), pamięci operacyjnej (RAM MB), wątków i uchwytów okien nakładek Fluttera. Automatycznie zamrażaj lub niszcz procesy przekraczające dozwolone progi obciążenia." }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 570,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 562,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setIsWatchdogActive(!isWatchdogActive),
            className: `flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold font-mono shadow transition-all ${isWatchdogActive ? "bg-emerald-600 hover:bg-emerald-500 text-white animate-pulse" : "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"}`,
            children: [
              isWatchdogActive ? /* @__PURE__ */ jsxDEV(Pause, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 584,
                columnNumber: 33
              }, this) : /* @__PURE__ */ jsxDEV(Play, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 584,
                columnNumber: 69
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: isWatchdogActive ? "Strażnik: AKTYWNY" : "Wznów Strażnika" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 585,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 576,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleSpawnOverloadProcess,
            className: "flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-red-700 to-pink-700 hover:from-red-600 hover:to-pink-600 text-white rounded-lg text-xs font-bold font-mono shadow transition-all border border-red-500/30",
            title: "Symuluj uruchomienie nakładki generującej ogromne obciążenie CPU i RAM",
            children: [
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 593,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Wygeneruj Obciążenie (Spike)" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 594,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 588,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setShowThermalGovernor(!showThermalGovernor),
            className: `flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold font-mono shadow transition-all border ${showThermalGovernor ? "bg-indigo-950 text-indigo-200 border-indigo-500 shadow-indigo-950" : "bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700"}`,
            title: "Pokaż / Ukryj Zarządcę Termicznego CPU & Chłodzenie Kriogeniczne",
            children: [
              /* @__PURE__ */ jsxDEV(Snowflake, { className: `w-3.5 h-3.5 ${showThermalGovernor ? "text-cyan-400 animate-spin" : "text-indigo-400"}` }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 606,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Temp CPU & Kriogenika" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 607,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 597,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: exportPythonWatchdogScript,
            className: "flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold border border-slate-700 transition-all",
            title: "Pobierz skrypt demona Pythona do monitorowania CPU/RAM w systemie Windows",
            children: [
              /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5 text-purple-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 615,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Skrypt .py" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 616,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 610,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 575,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 561,
      columnNumber: 7
    }, this),
    showThermalGovernor && /* @__PURE__ */ jsxDEV(CpuThermalGovernorPanel, {}, void 0, false, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 623,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow flex flex-col justify-between", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-medium text-slate-400 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(Cpu, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 632,
              columnNumber: 15
            }, this),
            "Łączne Obciążenie CPU"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 631,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-1.5 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800", children: [
            runningProcesses.length,
            " proc."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 635,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 630,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "my-2 flex items-baseline justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: `text-2xl font-extrabold font-mono ${totalCpu > 50 ? "text-rose-400" : "text-white"}`, children: [
            totalCpu.toFixed(1),
            "%"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 641,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-slate-400 font-mono", children: [
            "Zagrożenia: ",
            /* @__PURE__ */ jsxDEV("strong", { className: "text-red-400", children: [
              rogueCpu.toFixed(1),
              "%"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 645,
              columnNumber: 27
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 644,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 640,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800", children: /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: `h-full transition-all duration-300 ${totalCpu > 60 ? "bg-red-500" : totalCpu > 30 ? "bg-amber-500" : "bg-purple-500"}`,
            style: { width: `${Math.min(totalCpu, 100)}%` }
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 651,
            columnNumber: 13
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 650,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 629,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow flex flex-col justify-between", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-medium text-slate-400 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(HardDrive, { className: "w-4 h-4 text-pink-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 664,
              columnNumber: 15
            }, this),
            "Pamięć RAM (Working Set)"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 663,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400", children: "Limit: 1024 MB" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 667,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 662,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "my-2 flex items-baseline justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-2xl font-extrabold font-mono text-white", children: [
            totalMemory.toFixed(1),
            " ",
            /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-normal text-slate-400", children: "MB" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 672,
              columnNumber: 40
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 671,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-slate-400 font-mono", children: [
            "Średnio: ",
            (totalMemory / (runningProcesses.length || 1)).toFixed(0),
            " MB/p"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 674,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 670,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800", children: /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: "h-full bg-gradient-to-r from-pink-600 to-purple-500 transition-all duration-300",
            style: { width: `${Math.min(totalMemory / 1024 * 100, 100)}%` }
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 680,
            columnNumber: 13
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 679,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 661,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow flex flex-col justify-between", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-medium text-slate-400 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(Activity, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 691,
              columnNumber: 15
            }, this),
            "Wątki & Uchwyty Win32"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 690,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800", children: "CONCURRENCY" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 694,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 689,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "my-2 flex items-baseline justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-2xl font-extrabold font-mono text-white", children: [
            totalThreads,
            " ",
            /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-normal text-slate-400", children: "wątków" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 701,
              columnNumber: 30
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 700,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-slate-400 font-mono", children: [
            "Uchwyty: ",
            /* @__PURE__ */ jsxDEV("strong", { className: "text-slate-200", children: processes.reduce((a, b) => a + (b.handlesCount || 0), 0) }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 704,
              columnNumber: 24
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 703,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 699,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-slate-400 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "Stan pamięci:" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 709,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold font-mono", children: "STABILNY" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 710,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 708,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 688,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow flex flex-col justify-between", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-medium text-slate-400 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 718,
              columnNumber: 15
            }, this),
            "Automatyczna Reakcja"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 717,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold", children: autoAction.toUpperCase().replace("_", " ") }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 721,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 716,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "my-2 flex items-baseline justify-between", children: /* @__PURE__ */ jsxDEV("span", { className: "text-2xl font-extrabold font-mono text-white", children: activeAlerts > 0 ? /* @__PURE__ */ jsxDEV("span", { className: "text-red-400 animate-pulse", children: [
          activeAlerts,
          " PRZEKROCZEŃ"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 729,
          columnNumber: 17
        }, this) : /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400", children: "BRAK ALERTÓW" }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 731,
          columnNumber: 17
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 727,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 726,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-slate-400 flex items-center justify-between font-mono", children: [
          /* @__PURE__ */ jsxDEV("span", { children: [
            "Próg CPU: ",
            cpuThreshold,
            "%"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 737,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: [
            "Próg RAM: ",
            memoryThreshold,
            "MB"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 738,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 736,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 715,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 627,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3", children: /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap items-center gap-2 w-full lg:w-auto", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "relative flex-1 sm:w-64", children: [
          /* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 absolute left-3 top-2.5 text-slate-500" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 749,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "text",
              placeholder: "Szukaj po PID, nazwie, oknie...",
              value: searchQuery,
              onChange: (e) => setSearchQuery(e.target.value),
              className: "w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 font-mono"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 750,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 748,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setFilterMode("all"),
              className: `px-2.5 py-1 rounded font-medium transition-all ${filterMode === "all" ? "bg-purple-600 text-white" : "text-slate-400 hover:text-white"}`,
              children: [
                "Wszystkie (",
                processes.length,
                ")"
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 760,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setFilterMode("rogue_only"),
              className: `px-2.5 py-1 rounded font-medium transition-all ${filterMode === "rogue_only" ? "bg-red-600 text-white" : "text-slate-400 hover:text-white"}`,
              children: [
                "Zagrożenia (",
                processes.filter((p) => p.isRogue || p.isTopMost).length,
                ")"
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 768,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setFilterMode("high_resource"),
              className: `px-2.5 py-1 rounded font-medium transition-all ${filterMode === "high_resource" ? "bg-amber-600 text-slate-950 font-bold" : "text-slate-400 hover:text-white"}`,
              children: [
                "Wysokie Zasoby (",
                processes.filter((p) => (p.cpuPercent || 0) > cpuThreshold || (p.memoryMb || 0) > memoryThreshold).length,
                ")"
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 776,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 759,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 747,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap items-center gap-3 w-full lg:w-auto justify-end", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-xs", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Częstotliwość:" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 790,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "select",
            {
              value: pollInterval,
              onChange: (e) => setPollInterval(Number(e.target.value)),
              className: "bg-slate-950 border border-slate-800 rounded px-2 py-1 text-slate-200 text-xs font-mono",
              children: [
                /* @__PURE__ */ jsxDEV("option", { value: 500, children: "500 ms (Real-Time)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 796,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: 1e3, children: "1000 ms (Standard)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 797,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: 2e3, children: "2000 ms (Oszczędny)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 798,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 791,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 789,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-xs", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Reakcja Watchdoga:" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 803,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "select",
            {
              value: autoAction,
              onChange: (e) => setAutoAction(e.target.value),
              className: "bg-slate-950 border border-slate-800 rounded px-2 py-1 text-purple-300 font-bold text-xs font-mono",
              children: [
                /* @__PURE__ */ jsxDEV("option", { value: "auto_suspend", children: "NtSuspendProcess (Zamroź RAM)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 809,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "auto_kill", children: "TerminateProcess (Zabij natychmiast)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 810,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "auto_throttle", children: "Throttle (Obniż priorytet do IDLE)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 811,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "alert_only", children: "Tylko Powiadomienie (Alert)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 812,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 804,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 802,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 788,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 745,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 744,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-4", children: filteredProcesses.map((proc) => {
      const isOverloadedCpu = (proc.cpuPercent || 0) > cpuThreshold;
      const isOverloadedMem = (proc.memoryMb || 0) > memoryThreshold;
      const isRunning = proc.status === "running";
      return /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: `rounded-xl border p-4 transition-all duration-200 flex flex-col justify-between shadow-lg ${proc.status === "pe_corrupted" ? "bg-rose-950/40 border-rose-600/60 text-rose-300" : proc.status === "quarantined" ? "bg-purple-950/40 border-purple-800/60 text-purple-300" : proc.status === "terminated" ? "bg-slate-950/60 border-slate-800 opacity-50" : proc.isRogue || proc.isTopMost ? "bg-red-950/30 border-red-800/80" : proc.isParentDropper ? "bg-amber-950/30 border-amber-800/80" : "bg-slate-900/90 border-slate-800"}`,
          children: [
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between gap-2 pb-3 border-b border-slate-800/80", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "truncate", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "font-mono font-bold text-sm text-white truncate", children: proc.name }, void 0, false, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 848,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800", children: [
                      "PID: ",
                      proc.pid
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 849,
                      columnNumber: 23
                    }, this),
                    proc.ppid ? /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800", children: [
                      "PPID: ",
                      proc.ppid
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 853,
                      columnNumber: 25
                    }, this) : null
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 847,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 truncate mt-0.5", children: proc.windowTitle || proc.filePath }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 858,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 846,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "span",
                  {
                    className: `px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase flex-shrink-0 ${proc.status === "pe_corrupted" ? "bg-rose-900 text-rose-200 border border-rose-600" : proc.status === "quarantined" ? "bg-purple-900 text-purple-200 border border-purple-600" : proc.status === "terminated" ? "bg-slate-800 text-slate-400" : proc.isTopMost ? "bg-red-900 text-red-200 border border-red-700 animate-pulse" : proc.isParentDropper ? "bg-amber-900 text-amber-200 border border-amber-700" : "bg-emerald-950 text-emerald-300 border border-emerald-800"}`,
                    children: proc.status === "pe_corrupted" ? "💥 PE 0xC000007B" : proc.status === "quarantined" ? "ZAMROŻONY W RAM" : proc.status === "terminated" ? "ZABITY" : proc.isTopMost ? "TOPMOST OVERLAY" : proc.isParentDropper ? "PARENT DROPPER" : "NORMALNY"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 864,
                    columnNumber: 19
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 845,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-3 my-3", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-2.5 rounded-lg border border-slate-800/80 space-y-1.5", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxDEV(Cpu, { className: "w-3.5 h-3.5 text-purple-400" }, void 0, false, {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 899,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: "Zużycie CPU:" }, void 0, false, {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 900,
                        columnNumber: 25
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 898,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: `font-mono font-bold ${isOverloadedCpu ? "text-red-400 animate-pulse" : "text-white"}`, children: [
                      proc.cpuPercent || 0,
                      "%"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 902,
                      columnNumber: 23
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 897,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between gap-2", children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "flex-1 bg-slate-900 h-2 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxDEV(
                      "div",
                      {
                        className: `h-full transition-all duration-300 ${isOverloadedCpu ? "bg-red-500" : "bg-purple-500"}`,
                        style: { width: `${Math.min((proc.cpuPercent || 0) * 1.5, 100)}%` }
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 910,
                        columnNumber: 25
                      },
                      this
                    ) }, void 0, false, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 909,
                      columnNumber: 23
                    }, this),
                    renderSparkline(proc.cpuHistory, isOverloadedCpu ? "#ef4444" : "#a855f7")
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 908,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 896,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-2.5 rounded-lg border border-slate-800/80 space-y-1.5", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxDEV(HardDrive, { className: "w-3.5 h-3.5 text-pink-400" }, void 0, false, {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 925,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: "Pamięć RAM:" }, void 0, false, {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 926,
                        columnNumber: 25
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 924,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: `font-mono font-bold ${isOverloadedMem ? "text-amber-400" : "text-white"}`, children: [
                      proc.memoryMb || 0,
                      " MB"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 928,
                      columnNumber: 23
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 923,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between gap-2", children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "flex-1 bg-slate-900 h-2 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxDEV(
                      "div",
                      {
                        className: "h-full bg-gradient-to-r from-pink-600 to-purple-500 transition-all duration-300",
                        style: { width: `${Math.min((proc.memoryMb || 0) / 400 * 100, 100)}%` }
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 935,
                        columnNumber: 25
                      },
                      this
                    ) }, void 0, false, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 934,
                      columnNumber: 23
                    }, this),
                    renderSparkline(proc.memoryHistory, "#ec4899")
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 933,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 922,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 894,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-4 gap-2 text-[10px] font-mono text-slate-400 bg-slate-950/60 p-2 rounded-lg border border-slate-800/60 mb-3 text-center", children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "block text-slate-500", children: "Wątki" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 948,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-200 font-bold", children: proc.threadsCount || 1 }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 949,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 947,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "block text-slate-500", children: "Uchwyty" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 952,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-200 font-bold", children: proc.handlesCount || 20 }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 953,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 951,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "block text-slate-500", children: "I/O Rate" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 956,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-200 font-bold", children: [
                    proc.ioRateKb || 0,
                    " KB/s"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 957,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 955,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "block text-slate-500", children: "Priorytet" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 960,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: `font-bold ${proc.priorityClass === "HIGH" ? "text-red-400" : proc.priorityClass === "IDLE" ? "text-cyan-400" : "text-slate-300"}`, children: proc.priorityClass || "NORMAL" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 961,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 959,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 946,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 843,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => setSelectedProcessForDetails(proc),
                  className: "text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1 font-mono font-medium",
                  children: [
                    /* @__PURE__ */ jsxDEV(Info, { className: "w-3.5 h-3.5" }, void 0, false, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 974,
                      columnNumber: 19
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Inspekcja Pamięci" }, void 0, false, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 975,
                      columnNumber: 19
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 970,
                  columnNumber: 17
                },
                this
              ),
              isRunning && /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-1.5", children: [
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => handleThrottleProcess(proc.pid),
                    className: "px-2 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded text-[10px] font-mono border border-slate-700 transition-all flex items-center gap-1",
                    title: "Ogranicz priorytet procesora do IDLE_PRIORITY_CLASS",
                    children: /* @__PURE__ */ jsxDEV("span", { children: "Throttle" }, void 0, false, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 986,
                      columnNumber: 23
                    }, this)
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 981,
                    columnNumber: 21
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => handleSuspendProcess(proc.pid),
                    className: "px-2 py-1 bg-purple-900/60 hover:bg-purple-800 text-purple-200 rounded text-[10px] font-mono border border-purple-700 transition-all flex items-center gap-1",
                    title: "Zamroź wszystkie wątki w RAM za pomocą NtSuspendProcess",
                    children: [
                      /* @__PURE__ */ jsxDEV(Lock, { className: "w-3 h-3 text-purple-300" }, void 0, false, {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 995,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: "Zamroź RAM" }, void 0, false, {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 996,
                        columnNumber: 23
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 990,
                    columnNumber: 21
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => handleSabotagePE(proc.pid),
                    className: "px-2 py-1 bg-rose-950 hover:bg-rose-800 text-rose-200 rounded text-[10px] font-mono border border-rose-700 transition-all flex items-center gap-1",
                    title: "Zniszcz nagłówek PE i odetnij DACL",
                    children: [
                      /* @__PURE__ */ jsxDEV(Skull, { className: "w-3 h-3 text-pink-400" }, void 0, false, {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 1005,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: "PE Sabotaż" }, void 0, false, {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 1006,
                        columnNumber: 23
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 1e3,
                    columnNumber: 21
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => handleKillProcess(proc.pid),
                    className: "px-2.5 py-1 bg-red-700 hover:bg-red-600 text-white rounded text-[10px] font-mono font-bold transition-all shadow",
                    children: "Zabij"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 1010,
                    columnNumber: 21
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 979,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 969,
              columnNumber: 15
            }, this)
          ]
        },
        proc.pid,
        true,
        {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 827,
          columnNumber: 13
        },
        this
      );
    }) }, void 0, false, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 820,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-semibold text-slate-300 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1028,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Dziennik Zdarzeń Strażnika Watchdog (Kernel & Process Log)" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1029,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1027,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-emerald-400 font-mono flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-ping" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1032,
            columnNumber: 13
          }, this),
          "STREAMING AKTUALIZACJI"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1031,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1026,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-3 rounded-lg border border-slate-800 text-[11px] font-mono space-y-1 h-36 overflow-y-auto", children: watchdogLogs.map((log, idx) => /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: log.includes("TRIGGER") || log.includes("ALARM") || log.includes("SPAWN") ? "text-red-400 font-bold" : log.includes("FREEZE") || log.includes("SUKCES") || log.includes("EXPORT") ? "text-emerald-400" : log.includes("THROTTLE") || log.includes("ALERT") ? "text-amber-300" : "text-slate-400",
          children: log
        },
        idx,
        false,
        {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1039,
          columnNumber: 13
        },
        this
      )) }, void 0, false, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1037,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 1025,
      columnNumber: 7
    }, this),
    selectedProcessForDetails && /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4", children: /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-3 border-b border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-purple-600/20 border border-purple-500/30 text-purple-300", children: /* @__PURE__ */ jsxDEV(HardDrive, { className: "w-5 h-5" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1064,
            columnNumber: 19
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1063,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-bold text-white font-mono", children: [
              selectedProcessForDetails.name,
              " (PID: ",
              selectedProcessForDetails.pid,
              ")"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1067,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400", children: "Inspekcja pamięci RAM, modułów DLL i struktury nagłówka PE" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1070,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1066,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1062,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setSelectedProcessForDetails(null),
            className: "px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-mono",
            children: "Zamknij [ESC]"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1076,
            columnNumber: 15
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1061,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-3 gap-3 text-xs font-mono bg-slate-950 p-3 rounded-xl border border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block", children: "Working Set RAM:" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1087,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-white font-bold text-sm", children: [
            selectedProcessForDetails.memoryMb,
            " MB"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1088,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1086,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block", children: "Obciążenie CPU:" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1091,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-purple-400 font-bold text-sm", children: [
            selectedProcessForDetails.cpuPercent,
            "%"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1092,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1090,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block", children: "Stan procesu:" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1095,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold text-sm", children: selectedProcessForDetails.status.toUpperCase() }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1096,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1094,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1085,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-slate-300 uppercase tracking-wider block", children: "Załadowane Moduły i Biblioteki DLL w Pamięci:" }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1102,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 text-[11px] font-mono bg-slate-950 p-3 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center py-0.5 border-b border-slate-900", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-300", children: "C:\\Windows\\System32\\ntdll.dll" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1107,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Base: 0x7FFF6A100000" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1108,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1106,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center py-0.5 border-b border-slate-900", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-300", children: "C:\\Windows\\System32\\kernel32.dll" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1111,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Base: 0x7FFF69800000" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1112,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1110,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center py-0.5 border-b border-slate-900", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-300", children: "C:\\Windows\\System32\\user32.dll" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1115,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Base: 0x7FFF69D00000" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1116,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1114,
            columnNumber: 17
          }, this),
          selectedProcessForDetails.hasFlutterDll && /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center py-0.5 bg-red-950/40 px-1 rounded border border-red-800/40", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-red-300 font-bold", children: "flutter_windows.dll (Flutter Engine)" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1120,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-red-400 font-bold", children: "WYKRYTO NAKŁADKĘ" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1121,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1119,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1105,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1101,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-slate-300 uppercase tracking-wider block", children: "Podgląd Nagłówka PE (DOS & NT Header Offset 0x00 - 0x40):" }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1129,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] font-mono text-slate-300", children: selectedProcessForDetails.status === "pe_corrupted" ? /* @__PURE__ */ jsxDEV("div", { className: "text-rose-400 space-y-1", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            "0x00000000: ",
            /* @__PURE__ */ jsxDEV("strong", { className: "bg-rose-900 px-1 text-white", children: "DE AD" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1135,
              columnNumber: 38
            }, this),
            " 00 00 00 00 00 00 00 00 00 00 00 00 00 00  [..SABOTAGED..]"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1135,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            "0x0000003C: ",
            /* @__PURE__ */ jsxDEV("strong", { className: "bg-rose-900 px-1 text-white", children: "00 00 00 00" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1136,
              columnNumber: 38
            }, this),
            " (e_lfanew nullified → PE Loader Reject 0xC000007B)"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1136,
            columnNumber: 21
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1134,
          columnNumber: 19
        }, this) : /* @__PURE__ */ jsxDEV("div", { className: "space-y-1 text-emerald-400", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            "0x00000000: ",
            /* @__PURE__ */ jsxDEV("strong", { className: "text-white bg-emerald-950 px-1", children: "4D 5A" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1140,
              columnNumber: 38
            }, this),
            " 90 00 03 00 00 00 04 00 00 00 FF FF 00 00  [MZ..............]"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1140,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            "0x0000003C: ",
            /* @__PURE__ */ jsxDEV("strong", { className: "text-white bg-emerald-950 px-1", children: "E8 00 00 00" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1141,
              columnNumber: 38
            }, this),
            " (e_lfanew pointer to NT Headers 'PE\\0\\0')"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1141,
            columnNumber: 21
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1139,
          columnNumber: 19
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1132,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1128,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "pt-3 border-t border-slate-800 flex justify-end space-x-2", children: /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setSelectedProcessForDetails(null),
          className: "px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-semibold",
          children: "Zamknij"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1149,
          columnNumber: 15
        },
        this
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1148,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 1060,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 1059,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
    lineNumber: 559,
    columnNumber: 5
  }, this);
};

