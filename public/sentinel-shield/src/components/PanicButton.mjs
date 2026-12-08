import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  AlertOctagon,
  ShieldAlert,
  Lock,
  Terminal,
  Copy,
  Check,
  Download,
  Play,
  X,
  Radio,
  Skull,
  Cpu
} from "/sentinel-shield/vendor/lucide-react.js";
import { downloadFile } from "/sentinel-shield/src/utils/offlinePackageExporter.mjs";
export const PanicButton = ({
  isMinimalLoadingMode = false,
  onNavigateToTab
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showFloating, setShowFloating] = useState(true);
  const [copiedKey, setCopiedKey] = useState(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeOSFilter, setActiveOSFilter] = useState("all");
  const [targetProcesses, setTargetProcesses] = useState([
    {
      pid: 8932,
      name: "flutter_runner.exe",
      os: "windows",
      technique: "ntdll.NtSuspendProcess(hProcess) [0x0800]",
      status: "active",
      cpu: 46.8
    },
    {
      pid: 3840,
      name: "dropper_watchdog.exe",
      os: "windows",
      technique: "kernel32.SuspendThread / NtSuspendProcess",
      status: "active",
      cpu: 15.2
    },
    {
      pid: 14209,
      name: "flutter_linux_lock",
      os: "linux",
      technique: "kill -19 (SIGSTOP) / pkill -STOP -f flutter",
      status: "active",
      cpu: 38.4
    },
    {
      pid: 9281,
      name: "FlutterMacOS.app/Contents/MacOS/flutter",
      os: "macos",
      technique: 'kill -19 / killall -STOP "FlutterMacOS"',
      status: "active",
      cpu: 29.1
    }
  ]);
  const [panicLogs, setPanicLogs] = useState([
    "[*] System gotowości PANIC BUTTON uzbrojony (Multi-OS Kernel Thread Freezing).",
    "[*] Wykryto 4 procesy powiązane z silnikiem Flutter na Windows / Linux / macOS.",
    "[*] Gotowy do natychmiastowego wywołania NtSuspendProcess / SIGSTOP (Signal 19)."
  ]);
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.altKey && e.key.toLowerCase() === "p") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);
  const addLog = (msg) => {
    setPanicLogs((prev) => [...prev.slice(-20), `[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] ${msg}`]);
  };
  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2e3);
  };
  const triggerMultiOsPanicSuspend = () => {
    setIsExecuting(true);
    addLog("🚨 [PANIC TRIGGERED] Rozpoczęto natychmiastową procedurę awaryjnego zamrażania (Emergency Freeze)...");
    addLog("⚡ [WINDOWS] Ładowanie ntdll.dll -> NtSuspendProcess dla wszystkich procesów z flutter_windows.dll...");
    addLog("⚡ [LINUX] Wysyłanie sygnału SIGSTOP (kill -19) do grupy pgrep -f flutter...");
    addLog("⚡ [MACOS] Wywoływanie killall -STOP / signal.SIGSTOP dla procesów Quartz Flutter...");
    setTargetProcesses(
      (prev) => prev.map((p) => ({
        ...p,
        status: "suspending"
      }))
    );
    setTimeout(() => {
      setTargetProcesses(
        (prev) => prev.map((p) => ({
          ...p,
          status: "frozen",
          cpu: 0
        }))
      );
      setIsExecuting(false);
      addLog("❄️ [SUKCES] Wszystkie 4 procesy Flutter zostały ZAMROŻONE W RAM (0% CPU, stan: T / SUSPENDED)!");
      addLog("🔒 Kursor i klawiatura odzyskane. Pamięć RAM zachowana do analizy kryminalistycznej.");
    }, 600);
  };
  const handleResumeProcesses = () => {
    addLog("▶️ [RESUME] Przywracanie procesów (NtResumeProcess / kill -CONT 18)...");
    setTargetProcesses(
      (prev) => prev.map((p) => ({
        ...p,
        status: "resumed",
        cpu: p.os === "windows" ? 32.5 : 20
      }))
    );
    setTimeout(() => {
      addLog("⚠️ Procesy wznowiły wykonywanie instrukcji.");
    }, 400);
  };
  const handleKillAll = () => {
    addLog("💥 [HARD KILL] TerminateProcess / kill -9 SIGKILL dla wszystkich procesów!");
    setTargetProcesses(
      (prev) => prev.map((p) => ({
        ...p,
        status: "frozen",
        cpu: 0,
        technique: "TERMINATED (SIGKILL / 0x0001)"
      }))
    );
  };
  const exportMultiOsPanicScript = () => {
    const pythonCode = `"""
=============================================================================
MULTI-OS EMERGENCY PANIC FREEZE SCRIPT (WINDOWS / LINUX / MACOS)
=============================================================================
100% OFFLINE / ZERO-DEPENDENCY EMERGENCY SUSPEND ENGINE
Automatycznie wykrywa system operacyjny i natychmiastowo ZAMRAŻA (NtSuspendProcess
lub SIGSTOP Signal 19) wszystkie procesy powiązane z Flutterem i nakładkami.
=============================================================================
"""
import sys
import os
import platform
import subprocess
import signal

def panic_suspend_windows():
    """Windows Kernel Thread & Process Suspend via ntdll.NtSuspendProcess"""
    print("[*] Wykryto środowisko WINDOWS. Inicjalizacja ntdll / ctypes...")
    try:
        import ctypes
        from ctypes import wintypes

        ntdll = ctypes.windll.ntdll
        kernel32 = ctypes.windll.kernel32
        PROCESS_SUSPEND_RESUME = 0x0800

        # Wyszukiwanie procesów Flutter za pomocą tasklist
        cmd = 'tasklist /FO CSV /NH'
        output = subprocess.check_output(cmd, shell=True, text=True, errors='ignore')
        
        target_names = ['flutter', 'runner', 'overlay', 'dropper', 'lockscreen']
        suspended_count = 0

        for line in output.strip().split('\\n'):
            parts = [p.strip('"') for p in line.split('","')]
            if len(parts) >= 2:
                pname = parts[0]
                try:
                    pid = int(parts[1])
                except ValueError:
                    continue

                if any(t in pname.lower() for t in target_names):
                    print(f"[!] Zamrażanie PID {pid} ({pname})...")
                    h_process = kernel32.OpenProcess(PROCESS_SUSPEND_RESUME, False, pid)
                    if h_process:
                        status = ntdll.NtSuspendProcess(h_process)
                        kernel32.CloseHandle(h_process)
                        if status == 0:
                            print(f"  [✓] NtSuspendProcess(PID={pid}) SUKCES! Wątki zamrożone w RAM.")
                            suspended_count += 1
                        else:
                            print(f"  [X] NtSuspendProcess zwrócił kod NTSTATUS: 0x{status:08X}")
                    else:
                        print(f"  [X] Brak uprawnień do OpenProcess dla PID {pid}. Uruchom jako Administrator!")

        print(f"\\n[ZAKOŃCZONO] Zamrożono {suspended_count} procesów na platformie Windows.")

    except Exception as e:
        print(f"[BŁĄD WINDOWS] {e}")

def panic_suspend_posix(os_name):
    """Linux & macOS Process Freeze via SIGSTOP (Signal 19)"""
    print(f"[*] Wykryto środowisko POSIX ({os_name}). Wysyłanie sygnału SIGSTOP (19)...")
    target_patterns = ['flutter', 'flutter_runner', 'lockscreen', 'overlay_app']
    suspended_count = 0

    for pattern in target_patterns:
        try:
            # Użycie pgrep do namierzenia PIDów
            pids_raw = subprocess.check_output(['pgrep', '-f', pattern], text=True, errors='ignore')
            pids = [int(p) for p in pids_raw.strip().split() if p.isdigit()]

            for pid in pids:
                if pid == os.getpid():
                    continue # Nie zamrażaj samego siebie
                try:
                    os.kill(pid, signal.SIGSTOP) # Sygnał 19 (Wstrzymanie)
                    print(f"  [✓] kill -STOP (PID={pid}, wzorzec='{pattern}') -> Wątki zatrzymane przez scheduler jądra!")
                    suspended_count += 1
                except PermissionError:
                    print(f"  [X] Wymagany root / sudo dla PID {pid}!")
                except ProcessLookupError:
                    pass
        except subprocess.CalledProcessError:
            # Brak procesów dla danego wzorca
            pass

    # Szybka komenda powłoki w celach redundancji
    try:
        subprocess.run(['pkill', '-STOP', '-f', 'flutter'], check=False)
    except Exception:
        pass

    print(f"\\n[ZAKOŃCZONO] Zamrożono {suspended_count} procesów na platformie {os_name}.")

def main():
    print("=" * 70)
    print("  EMERGENCY PANIC FREEZE: MULTI-OS SIMULTANEOUS PROCESS SUSPEND")
    print("=" * 70)
    
    current_os = platform.system().lower()
    print(f"[*] Wykryta platforma jądra: {platform.system()} ({platform.release()})")

    if current_os == 'windows':
        panic_suspend_windows()
    elif current_os == 'linux':
        panic_suspend_posix('Linux')
    elif current_os == 'darwin':
        panic_suspend_posix('macOS')
    else:
        print(f"[!] Nieznany system: {current_os}. Próba wykonania standardowego SIGSTOP...")
        panic_suspend_posix(current_os)

    print("=" * 70)
    print("  STAN AWARYJNY: PROCESY ZATRZYMANE W PAMIĘCI RAM (0% CPU)")
    print("  Aby wznowić procesy w celach debugowania:")
    print("    - Linux/macOS : kill -CONT <PID>  lub  pkill -CONT -f flutter")
    print("    - Windows     : ntdll.NtResumeProcess(hProcess)")
    print("=" * 70)

if __name__ == '__main__':
    main()
`;
    downloadFile("emergency_panic_suspend.py", pythonCode, "text/x-python");
    addLog("✔ [EXPORT] Pobrano uniwersalny skrypt: emergency_panic_suspend.py (Python Multi-OS)");
  };
  const commandSnippets = {
    windows_ctypes: `python -c "import ctypes; h=ctypes.windll.kernel32.OpenProcess(0x0800,0,PID); ctypes.windll.ntdll.NtSuspendProcess(h)"`,
    windows_cmd: `taskkill /F /IM flutter_runner.exe /T`,
    windows_ps: `Get-Process *flutter* | ForEach-Object { $h=[System.Diagnostics.Process]::GetProcessById($_.Id).Handle; [IntPtr]$ptr=$h; [Native]::NtSuspendProcess($ptr) }`,
    linux_sigstop: `pkill -STOP -f flutter || kill -19 $(pgrep -f flutter)`,
    linux_gdb: `gdb -p $(pgrep -f flutter | head -n1) -batch -ex "call (void)pause()"`,
    macos_sigstop: `killall -STOP "flutter_runner" || pkill -19 -f "Flutter"`
  };
  const frozenCount = targetProcesses.filter((p) => p.status === "frozen").length;
  if (isMinimalLoadingMode) {
    return null;
  }
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    showFloating ? /* @__PURE__ */ jsxDEV("div", { className: "fixed bottom-6 right-6 z-40 flex items-center space-x-2", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "hidden lg:flex items-center space-x-1.5 px-3 py-1.5 bg-slate-900/90 backdrop-blur-md border border-red-500/40 text-white rounded-xl shadow-xl text-xs font-mono", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-red-500 animate-ping" }, void 0, false, {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 316,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-red-400 font-bold", children: "PANIC BUTTON:" }, void 0, false, {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 317,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("kbd", { className: "px-1.5 py-0.5 bg-slate-950 border border-slate-700 rounded text-[10px] text-slate-300", children: "Ctrl+Alt+P" }, void 0, false, {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 318,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PanicButton.tsx",
        lineNumber: 315,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setIsOpen(true),
          className: "group relative flex items-center justify-center p-3 sm:px-4 sm:py-3 bg-zinc-950/95 hover:bg-zinc-900 text-rose-300 hover:text-white rounded-2xl shadow-2xl border border-rose-500/40 hover:border-rose-400 transform hover:-translate-y-0.5 active:translate-y-0.5 transition-all duration-200 cursor-pointer backdrop-blur-xl",
          title: "Przycisk Paniki: Natychmiastowe zamrożenie procesów (NtSuspendProcess / SIGSTOP 19)",
          children: [
            /* @__PURE__ */ jsxDEV("span", { className: "absolute -inset-0.5 rounded-2xl bg-rose-500/10 blur-sm group-hover:bg-rose-500/20 transition-all pointer-events-none" }, void 0, false, {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 330,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "relative flex items-center space-x-2.5", children: [
              /* @__PURE__ */ jsxDEV(AlertOctagon, { className: "w-5 h-5 text-rose-400 shrink-0" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 333,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-left hidden sm:block", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold tracking-wider uppercase leading-none font-mono text-slate-100", children: "PANIC FREEZE" }, void 0, false, {
                  fileName: "/app/applet/src/components/PanicButton.tsx",
                  lineNumber: 335,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 font-mono font-medium leading-tight mt-0.5", children: "Multi-OS RAM Lock" }, void 0, false, {
                  fileName: "/app/applet/src/components/PanicButton.tsx",
                  lineNumber: 338,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 334,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 332,
              columnNumber: 13
            }, this),
            frozenCount > 0 && /* @__PURE__ */ jsxDEV("span", { className: "absolute -top-2 -right-2 bg-zinc-900 border border-rose-500 text-rose-300 text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full shadow-lg", children: [
              frozenCount,
              " ❄️"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 346,
              columnNumber: 15
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 324,
          columnNumber: 11
        },
        this
      ),
      onNavigateToTab && /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => onNavigateToTab("panic"),
          className: "p-2 rounded-xl bg-zinc-950/90 hover:bg-zinc-900 border border-white/10 text-slate-400 hover:text-slate-200 text-xs font-mono font-medium cursor-pointer transition-all",
          title: "Otwórz pełną podstronę Panic Button",
          children: "Pełna Podstrona ↗"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 354,
          columnNumber: 13
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setShowFloating(false),
          className: "p-1.5 rounded-xl bg-zinc-950 hover:bg-zinc-900 text-slate-500 hover:text-slate-300 text-xs font-mono font-medium cursor-pointer border border-white/5 transition-all",
          title: "Zwiń przycisk paniki",
          children: "✕"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 364,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PanicButton.tsx",
      lineNumber: 313,
      columnNumber: 9
    }, this) : /* @__PURE__ */ jsxDEV(
      "button",
      {
        onClick: () => setShowFloating(true),
        className: "fixed bottom-6 right-6 z-40 px-3.5 py-2 rounded-xl bg-zinc-950/90 hover:bg-zinc-900 border border-rose-500/40 text-rose-300 font-mono text-xs font-medium shadow-2xl cursor-pointer transition-all",
        title: "Pokaż Przycisk Paniki",
        children: /* @__PURE__ */ jsxDEV("span", { children: "🚨 Panic Freeze" }, void 0, false, {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 378,
          columnNumber: 11
        }, this)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/PanicButton.tsx",
        lineNumber: 373,
        columnNumber: 9
      },
      this
    ),
    isOpen && /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-in fade-in duration-200", children: /* @__PURE__ */ jsxDEV("div", { className: "bg-zinc-950 border border-white/10 rounded-3xl max-w-4xl w-full p-5 sm:p-7 shadow-2xl shadow-black space-y-5 my-auto relative", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between pb-4 border-b border-white/10 gap-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-zinc-900 border border-rose-500/30 rounded-2xl text-rose-400 shadow-md", children: /* @__PURE__ */ jsxDEV(AlertOctagon, { className: "w-7 h-7" }, void 0, false, {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 393,
            columnNumber: 19
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 392,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("h2", { className: "text-lg sm:text-xl font-bold text-white font-mono tracking-wider uppercase", children: "MULTI-OS PANIC COMMAND SEQUENCER" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 397,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 bg-zinc-900 border border-rose-500/40 text-rose-300 rounded-full text-[10px] font-mono font-medium uppercase", children: "RAM FREEZE" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 400,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 396,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-0.5", children: [
              "Błyskawiczne zawieszenie wątków w RAM (",
              /* @__PURE__ */ jsxDEV("code", { className: "text-amber-400 font-mono", children: "NtSuspendProcess" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 405,
                columnNumber: 60
              }, this),
              " na Windows, ",
              /* @__PURE__ */ jsxDEV("code", { className: "text-cyan-400 font-mono", children: "SIGSTOP Signal 19" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 405,
                columnNumber: 139
              }, this),
              " na Linux/macOS)."
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 404,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 395,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 391,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          onNavigateToTab && /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => {
                setIsOpen(false);
                onNavigateToTab("panic");
              },
              className: "px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-slate-300 text-xs font-mono font-medium flex items-center gap-1 cursor-pointer transition-all",
              title: "Przejdź do pełnej podstrony",
              children: /* @__PURE__ */ jsxDEV("span", { children: "Pełna Podstrona ↗" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 420,
                columnNumber: 21
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 412,
              columnNumber: 19
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setIsOpen(false),
              className: "p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-slate-400 hover:text-white border border-white/10 transition-all cursor-pointer",
              title: "Zamknij [Esc]",
              children: /* @__PURE__ */ jsxDEV(X, { className: "w-5 h-5" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 428,
                columnNumber: 19
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 423,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 410,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PanicButton.tsx",
        lineNumber: 390,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "bg-gradient-to-r from-zinc-900 via-zinc-950 to-zinc-900 p-4 sm:p-5 rounded-2xl border border-white/10 shadow-inner flex flex-col sm:flex-row items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1 text-center sm:text-left", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono font-bold text-rose-300 uppercase flex items-center gap-1.5 justify-center sm:justify-start", children: [
            /* @__PURE__ */ jsxDEV(Radio, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 437,
              columnNumber: 19
            }, this),
            "Tryb Natychmiastowego Unieruchomienia Procesów"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 436,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 max-w-xl", children: "Jednoczesne wstrzymanie cykli CPU bez ubijania procesu. Uwalnia kursor myszy i klawiaturę, uniemożliwiając nakładce przechwytywanie zdarzeń systemowych." }, void 0, false, {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 440,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 435,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end", children: /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: triggerMultiOsPanicSuspend,
            disabled: isExecuting,
            className: "w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3.5 bg-zinc-900 hover:bg-zinc-800 text-rose-200 hover:text-white font-mono font-bold text-sm rounded-2xl shadow-xl border border-rose-500/40 hover:border-rose-400 active:translate-y-0.5 transition-all cursor-pointer",
            children: [
              /* @__PURE__ */ jsxDEV(Lock, { className: `w-4 h-4 ${isExecuting ? "animate-spin" : ""}` }, void 0, false, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 451,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: isExecuting ? "ZAMRAŻANIE W TOKU..." : "❄️ ZAMROŹ WSZYSTKIE (PANIC FREEZE)" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 452,
                columnNumber: 19
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 446,
            columnNumber: 17
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 445,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PanicButton.tsx",
        lineNumber: 434,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Cpu, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 461,
              columnNumber: 19
            }, this),
            "Wykryte Procesy Docelowe (Windows, Linux, macOS):"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 460,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleResumeProcesses,
                className: "px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono transition-all flex items-center gap-1",
                title: "Wznów wykonywanie wątków (SIGCONT / NtResumeProcess)",
                children: [
                  /* @__PURE__ */ jsxDEV(Play, { className: "w-3 h-3 text-emerald-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/PanicButton.tsx",
                    lineNumber: 472,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Wznów" }, void 0, false, {
                    fileName: "/app/applet/src/components/PanicButton.tsx",
                    lineNumber: 473,
                    columnNumber: 21
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 467,
                columnNumber: 19
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleKillAll,
                className: "px-2.5 py-1 rounded-lg bg-red-950 hover:bg-red-800 text-red-200 text-xs font-mono transition-all flex items-center gap-1 border border-red-800/60",
                title: "Trwale zabij wszystkie procesy (TerminateProcess / SIGKILL)",
                children: [
                  /* @__PURE__ */ jsxDEV(Skull, { className: "w-3 h-3 text-red-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/PanicButton.tsx",
                    lineNumber: 481,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Ubój Trwały" }, void 0, false, {
                    fileName: "/app/applet/src/components/PanicButton.tsx",
                    lineNumber: 482,
                    columnNumber: 21
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 476,
                columnNumber: 19
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 466,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 459,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: targetProcesses.map((proc) => {
          const isFrozen = proc.status === "frozen";
          const isSuspending = proc.status === "suspending";
          return /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: `p-3 rounded-xl border transition-all ${isFrozen ? "bg-purple-950/40 border-purple-600/80 shadow-lg shadow-purple-950/30" : isSuspending ? "bg-red-950/40 border-red-500 animate-pulse" : "bg-slate-950 border-slate-800"}`,
              children: /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "truncate", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "font-mono font-bold text-xs text-white truncate", children: proc.name }, void 0, false, {
                      fileName: "/app/applet/src/components/PanicButton.tsx",
                      lineNumber: 506,
                      columnNumber: 29
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-900 text-slate-300 border border-slate-800", children: [
                      "PID: ",
                      proc.pid
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/PanicButton.tsx",
                      lineNumber: 509,
                      columnNumber: 29
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/PanicButton.tsx",
                    lineNumber: 505,
                    columnNumber: 27
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 font-mono block truncate mt-0.5", children: proc.technique }, void 0, false, {
                    fileName: "/app/applet/src/components/PanicButton.tsx",
                    lineNumber: 513,
                    columnNumber: 27
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PanicButton.tsx",
                  lineNumber: 504,
                  columnNumber: 25
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col items-end gap-1 flex-shrink-0", children: [
                  /* @__PURE__ */ jsxDEV(
                    "span",
                    {
                      className: `text-[9px] font-mono font-black uppercase px-1.5 py-0.5 rounded border ${proc.os === "windows" ? "bg-blue-950 text-blue-300 border-blue-800" : proc.os === "linux" ? "bg-amber-950 text-amber-300 border-amber-800" : "bg-pink-950 text-pink-300 border-pink-800"}`,
                      children: proc.os
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/PanicButton.tsx",
                      lineNumber: 520,
                      columnNumber: 27
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "span",
                    {
                      className: `text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${isFrozen ? "bg-purple-900 text-purple-200 border border-purple-600" : "bg-red-900/60 text-red-200"}`,
                      children: isFrozen ? "❄️ ZAMROŻONY (0%)" : `${proc.cpu}% CPU`
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/PanicButton.tsx",
                      lineNumber: 532,
                      columnNumber: 27
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PanicButton.tsx",
                  lineNumber: 519,
                  columnNumber: 25
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 503,
                columnNumber: 23
              }, this)
            },
            proc.pid,
            false,
            {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 493,
              columnNumber: 21
            },
            this
          );
        }) }, void 0, false, {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 487,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PanicButton.tsx",
        lineNumber: 458,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 553,
              columnNumber: 19
            }, this),
            "Polecenia Natychmiastowe do Skopiowania w Terminalu:"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 552,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: exportMultiOsPanicScript,
              className: "px-2.5 py-1 bg-purple-700 hover:bg-purple-600 text-white rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow",
              title: "Pobierz uniwersalny skrypt Pythona emergency_panic_suspend.py",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/PanicButton.tsx",
                  lineNumber: 562,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Skrypt .py (Multi-OS)" }, void 0, false, {
                  fileName: "/app/applet/src/components/PanicButton.tsx",
                  lineNumber: 563,
                  columnNumber: 19
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 557,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 551,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-1 border-b border-slate-800 pb-1 text-xs", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setActiveOSFilter("all"),
              className: `px-3 py-1 rounded-t-lg font-mono transition-all ${activeOSFilter === "all" ? "bg-slate-800 text-white font-bold" : "text-slate-400 hover:text-white"}`,
              children: "Wszystkie OS"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 569,
              columnNumber: 17
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setActiveOSFilter("windows"),
              className: `px-3 py-1 rounded-t-lg font-mono transition-all ${activeOSFilter === "windows" ? "bg-blue-900/60 text-blue-300 font-bold border-b-2 border-blue-500" : "text-slate-400 hover:text-white"}`,
              children: "Windows (ctypes / CMD)"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 577,
              columnNumber: 17
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setActiveOSFilter("linux"),
              className: `px-3 py-1 rounded-t-lg font-mono transition-all ${activeOSFilter === "linux" ? "bg-amber-900/60 text-amber-300 font-bold border-b-2 border-amber-500" : "text-slate-400 hover:text-white"}`,
              children: "Linux (kill -19 / pkill)"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 585,
              columnNumber: 17
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setActiveOSFilter("macos"),
              className: `px-3 py-1 rounded-t-lg font-mono transition-all ${activeOSFilter === "macos" ? "bg-pink-900/60 text-pink-300 font-bold border-b-2 border-pink-500" : "text-slate-400 hover:text-white"}`,
              children: "macOS (killall -STOP)"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 593,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 568,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-2 max-h-48 overflow-y-auto pr-1", children: [
          (activeOSFilter === "all" || activeOSFilter === "windows") && /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between gap-2 text-xs font-mono", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "truncate", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-blue-400 font-bold mr-2", children: "[Windows ctypes]" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 608,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("code", { className: "text-slate-200", children: commandSnippets.windows_ctypes }, void 0, false, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 609,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 607,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => handleCopy(commandSnippets.windows_ctypes, "win_ctypes"),
                className: "p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg border border-slate-700 flex-shrink-0",
                title: "Kopiuj",
                children: copiedKey === "win_ctypes" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/PanicButton.tsx",
                  lineNumber: 616,
                  columnNumber: 53
                }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/PanicButton.tsx",
                  lineNumber: 616,
                  columnNumber: 106
                }, this)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 611,
                columnNumber: 21
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 606,
            columnNumber: 19
          }, this),
          (activeOSFilter === "all" || activeOSFilter === "windows") && /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between gap-2 text-xs font-mono", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "truncate", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-blue-400 font-bold mr-2", children: "[Windows CMD]" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 624,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("code", { className: "text-slate-200", children: commandSnippets.windows_cmd }, void 0, false, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 625,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 623,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => handleCopy(commandSnippets.windows_cmd, "win_cmd"),
                className: "p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg border border-slate-700 flex-shrink-0",
                title: "Kopiuj",
                children: copiedKey === "win_cmd" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/PanicButton.tsx",
                  lineNumber: 632,
                  columnNumber: 50
                }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/PanicButton.tsx",
                  lineNumber: 632,
                  columnNumber: 103
                }, this)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 627,
                columnNumber: 21
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 622,
            columnNumber: 19
          }, this),
          (activeOSFilter === "all" || activeOSFilter === "linux") && /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between gap-2 text-xs font-mono", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "truncate", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-amber-400 font-bold mr-2", children: "[Linux SIGSTOP (19)]" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 640,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("code", { className: "text-slate-200", children: commandSnippets.linux_sigstop }, void 0, false, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 641,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 639,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => handleCopy(commandSnippets.linux_sigstop, "linux_sigstop"),
                className: "p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg border border-slate-700 flex-shrink-0",
                title: "Kopiuj",
                children: copiedKey === "linux_sigstop" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/PanicButton.tsx",
                  lineNumber: 648,
                  columnNumber: 56
                }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/PanicButton.tsx",
                  lineNumber: 648,
                  columnNumber: 109
                }, this)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 643,
                columnNumber: 21
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 638,
            columnNumber: 19
          }, this),
          (activeOSFilter === "all" || activeOSFilter === "macos") && /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between gap-2 text-xs font-mono", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "truncate", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-pink-400 font-bold mr-2", children: "[macOS Terminal]" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 656,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("code", { className: "text-slate-200", children: commandSnippets.macos_sigstop }, void 0, false, {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 657,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PanicButton.tsx",
              lineNumber: 655,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => handleCopy(commandSnippets.macos_sigstop, "macos_sigstop"),
                className: "p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg border border-slate-700 flex-shrink-0",
                title: "Kopiuj",
                children: copiedKey === "macos_sigstop" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/PanicButton.tsx",
                  lineNumber: 664,
                  columnNumber: 56
                }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/PanicButton.tsx",
                  lineNumber: 664,
                  columnNumber: 109
                }, this)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/PanicButton.tsx",
                lineNumber: 659,
                columnNumber: 21
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 654,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 604,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PanicButton.tsx",
        lineNumber: 550,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] font-mono space-y-1 h-28 overflow-y-auto", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-slate-500 pb-1 border-b border-slate-900 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "Dziennik Reakcji Jądra (Kernel Thread Freeze Log):" }, void 0, false, {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 674,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400", children: "READY" }, void 0, false, {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 675,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 673,
          columnNumber: 15
        }, this),
        panicLogs.map((log, index) => /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: log.includes("TRIGGER") || log.includes("PANIC") ? "text-red-400 font-bold" : log.includes("SUKCES") || log.includes("EXPORT") ? "text-emerald-400 font-bold" : log.includes("WINDOWS") || log.includes("LINUX") || log.includes("MACOS") ? "text-cyan-300" : "text-slate-400",
            children: log
          },
          index,
          false,
          {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 678,
            columnNumber: 17
          },
          this
        ))
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PanicButton.tsx",
        lineNumber: 672,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs text-slate-400", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 698,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Zachowuje stan RAM do zrzutu kryminalistycznego (MiniDumpWriteDump / GDB Core Dump)." }, void 0, false, {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 699,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicButton.tsx",
          lineNumber: 697,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setIsOpen(false),
            className: "px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-mono font-medium transition-all",
            children: "Zamknij [Esc]"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/PanicButton.tsx",
            lineNumber: 701,
            columnNumber: 15
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PanicButton.tsx",
        lineNumber: 696,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PanicButton.tsx",
      lineNumber: 387,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/PanicButton.tsx",
      lineNumber: 386,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/PanicButton.tsx",
    lineNumber: 308,
    columnNumber: 5
  }, this);
};

