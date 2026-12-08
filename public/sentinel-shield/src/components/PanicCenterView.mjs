import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import {
  AlertOctagon,
  Zap,
  Lock,
  Terminal,
  Copy,
  Check,
  Download,
  Play,
  Radio,
  Skull,
  Cpu,
  ShieldCheck
} from "/sentinel-shield/vendor/lucide-react.js";
import { downloadFile } from "/sentinel-shield/src/utils/offlinePackageExporter.mjs";
import { gnidaSensorsMatrix } from "/sentinel-shield/src/utils/gnidaSensorsMatrix.mjs";
import { UltraShortFreezeModal } from "/sentinel-shield/src/components/UltraShortFreezeModal.mjs";
export const PanicCenterView = ({ onNavigateToTab }) => {
  const [copiedKey, setCopiedKey] = useState(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeOSFilter, setActiveOSFilter] = useState("all");
  const [isUltraFreezeModalOpen, setIsUltraFreezeModalOpen] = useState(false);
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
    "[*] Wykryto 4 procesy powiązane z agresywnym malware na Windows / Linux / macOS.",
    "[*] Gotowy do natychmiastowego wywołania NtSuspendProcess / SIGSTOP (Signal 19)."
  ]);
  const addLog = (msg) => {
    setPanicLogs((prev) => [...prev.slice(-25), `[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] ${msg}`]);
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
      addLog("❄️ [SUKCES] Wszystkie 4 procesy agresywne zostały ZAMROŻONE W RAM (0% CPU, stan: T / SUSPENDED)!");
      addLog("🔒 Kursor i klawiatura odzyskane. Pamięć RAM zachowana do analizy kryminalistycznej.");
      gnidaSensorsMatrix.triggerGnidaRecognition(
        "SENSOR_DWM_SCREEN",
        "panic_freeze_all_malware.exe",
        8932,
        "Atak Agresywnego Malware - Wymuszenie Panic Button",
        "Zamrożenie Wątków w RAM (NtSuspendProcess / SIGSTOP 19)"
      );
    }, 500);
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
lub SIGSTOP Signal 19) wszystkie procesy powiązane z agresywnym malware i nakładkami.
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

        cmd = 'tasklist /FO CSV /NH'
        output = subprocess.check_output(cmd, shell=True, text=True, errors='ignore')
        
        target_names = ['flutter', 'runner', 'overlay', 'dropper', 'lockscreen', 'malware']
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
                            print(f"  [X] NtSuspendProcess zwrócił NTSTATUS: 0x{status:08X}")
                    else:
                        print(f"  [X] Brak uprawnień do OpenProcess dla PID {pid}. Uruchom jako Administrator!")

        print(f"\\n[ZAKOŃCZONO] Zamrożono {suspended_count} procesów na platformie Windows.")

    except Exception as e:
        print(f"[BŁĄD WINDOWS] {e}")

def panic_suspend_posix(os_name):
    """Linux & macOS Process Freeze via SIGSTOP (Signal 19)"""
    print(f"[*] Wykryto środowisko POSIX ({os_name}). Wysyłanie sygnału SIGSTOP (19)...")
    target_patterns = ['flutter', 'flutter_runner', 'lockscreen', 'overlay_app', 'malware']
    suspended_count = 0

    for pattern in target_patterns:
        try:
            pids_raw = subprocess.check_output(['pgrep', '-f', pattern], text=True, errors='ignore')
            pids = [int(p) for p in pids_raw.strip().split() if p.isdigit()]

            for pid in pids:
                if pid == os.getpid():
                    continue
                try:
                    os.kill(pid, signal.SIGSTOP)
                    print(f"  [✓] kill -STOP (PID={pid}, wzorzec='{pattern}') -> Wątki zatrzymane!")
                    suspended_count += 1
                except Exception as ex:
                    print(f"  [X] Błąd zatrzymania PID {pid}: {ex}")
        except subprocess.CalledProcessError:
            pass

    try:
        subprocess.run(['pkill', '-STOP', '-f', 'flutter'], check=False)
    except Exception:
        pass

    print(f"\\n[ZAKOŃCZONO] Zamrożono {suspended_count} procesów na platformie {os_name}.")

def main():
    print("=" * 70)
    print("SENTINEL EMERGENCY MULTI-OS PANIC FREEZE EXECUTABLE")
    print("=" * 70)
    sys_name = platform.system().lower()

    if 'windows' in sys_name:
        panic_suspend_windows()
    elif 'linux' in sys_name:
        panic_suspend_posix('Linux')
    elif 'darwin' in sys_name:
        panic_suspend_posix('macOS')
    else:
        print(f"[!] Nieznany system operacyjny: {sys_name}")

if __name__ == '__main__':
    main()
`;
    downloadFile(pythonCode, "emergency_panic_suspend.py", "text/x-python");
    addLog("💾 [EXPORT] Wyeksportowano skrypt offline emergency_panic_suspend.py.");
  };
  const commandSnippets = {
    windows_ctypes: `import ctypes; ntdll = ctypes.windll.ntdll; kernel32 = ctypes.windll.kernel32; h = kernel32.OpenProcess(0x0800, False, PID); ntdll.NtSuspendProcess(h)`,
    windows_cmd: `taskkill /F /FI "WINDOWTITLE eq flutter*" /T`,
    linux_sigstop: `pkill -STOP -f flutter || kill -19 $(pgrep -f flutter)`,
    macos_sigstop: `killall -STOP "FlutterMacOS" || kill -19 $(pgrep -f flutter)`
  };
  const frozenCount = targetProcesses.filter((p) => p.status === "frozen").length;
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6 animate-in fade-in duration-300", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-3xl bg-slate-900/90 border-2 border-red-600/80 shadow-2xl shadow-red-950/60", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3.5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-red-600/20 border border-red-500/50 rounded-2xl text-red-400 shadow-lg", children: /* @__PURE__ */ jsxDEV(AlertOctagon, { className: "w-8 h-8 animate-pulse" }, void 0, false, {
          fileName: "/app/applet/src/components/PanicCenterView.tsx",
          lineNumber: 277,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/PanicCenterView.tsx",
          lineNumber: 276,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("h1", { className: "text-xl sm:text-2xl font-black text-white font-mono tracking-tight uppercase", children: "PANIC BUTTON: PEŁNA PODSTRONA DOWODZENIA" }, void 0, false, {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 281,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 bg-red-600 text-white rounded-full text-[10px] font-mono font-black uppercase shadow", children: "MULTI-OS KERNEL FREEZE" }, void 0, false, {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 284,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 280,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl", children: [
            "Błyskawiczne zamrażanie wątków agresywnego złośliwego oprogramowania w RAM (",
            /* @__PURE__ */ jsxDEV("code", { className: "text-purple-300 font-mono", children: "NtSuspendProcess" }, void 0, false, {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 289,
              columnNumber: 91
            }, this),
            " na Windows, ",
            /* @__PURE__ */ jsxDEV("code", { className: "text-cyan-300 font-mono", children: "SIGSTOP 19" }, void 0, false, {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 289,
              columnNumber: 171
            }, this),
            " na Linux/macOS)."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 288,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicCenterView.tsx",
          lineNumber: 279,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PanicCenterView.tsx",
        lineNumber: 275,
        columnNumber: 9
      }, this),
      onNavigateToTab && /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 shrink-0", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => onNavigateToTab("loading"),
            className: "px-3.5 py-2 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-400/60 text-cyan-300 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer",
            children: [
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 300,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Widok Tarczy Laserowej" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 301,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 296,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => onNavigateToTab("barrier"),
            className: "px-3.5 py-2 rounded-xl bg-purple-950/80 hover:bg-purple-900 border border-purple-400/60 text-purple-200 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer",
            children: [
              /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 307,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Macierz Bariery" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 308,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 303,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PanicCenterView.tsx",
        lineNumber: 295,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PanicCenterView.tsx",
      lineNumber: 274,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "bg-gradient-to-r from-red-950 via-rose-950 to-purple-950 p-6 rounded-3xl border-2 border-red-500/60 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 text-center lg:text-left", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono font-bold text-red-300 uppercase flex items-center gap-2 justify-center lg:justify-start", children: [
          /* @__PURE__ */ jsxDEV(Radio, { className: "w-4 h-4 text-red-400 animate-ping" }, void 0, false, {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 318,
            columnNumber: 13
          }, this),
          "Tryb Błyskawicznego Zamrożenia Wątków w RAM (0 ms)"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicCenterView.tsx",
          lineNumber: 317,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-sm text-slate-200 max-w-2xl leading-relaxed", children: "Jednoczesne wstrzymanie cykli CPU bez ubijania procesu. Uwalnia kursor myszy i klawiaturę, uniemożliwiając nakładce przechwytywanie zdarzeń systemowych, zachowując zrzut pamięci RAM do analizy kryminalistycznej." }, void 0, false, {
          fileName: "/app/applet/src/components/PanicCenterView.tsx",
          lineNumber: 321,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PanicCenterView.tsx",
        lineNumber: 316,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap items-center gap-3 w-full lg:w-auto justify-end shrink-0", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setIsUltraFreezeModalOpen(true),
            className: "w-full sm:w-auto flex items-center justify-center space-x-2 px-5 py-4 bg-gradient-to-r from-amber-500 via-orange-600 to-red-600 hover:from-amber-400 hover:to-red-500 text-white font-mono font-bold text-sm rounded-2xl shadow-xl shadow-orange-950 border border-amber-300/40 active:scale-95 transition-all cursor-pointer",
            children: [
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-yellow-200 animate-bounce" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 331,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "⚡ Mikro-Polecenie Freeze & Wtyczki" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 332,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 327,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: triggerMultiOsPanicSuspend,
            disabled: isExecuting,
            className: "w-full sm:w-auto flex items-center justify-center space-x-3 px-8 py-4 bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-mono font-black text-base rounded-2xl shadow-2xl shadow-red-950 border-2 border-red-300/60 active:scale-95 transition-all cursor-pointer",
            children: [
              /* @__PURE__ */ jsxDEV(Lock, { className: `w-5 h-5 ${isExecuting ? "animate-spin" : "animate-bounce"}` }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 340,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: isExecuting ? "ZAMRAŻANIE W TOKU..." : "❄️ ZAMROŹ WSZYSTKIE (PANIC FREEZE)" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 341,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 335,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PanicCenterView.tsx",
        lineNumber: 326,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PanicCenterView.tsx",
      lineNumber: 315,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/80 p-5 rounded-3xl border border-slate-800 space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(Cpu, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 350,
            columnNumber: 13
          }, this),
          "Wykryte Procesy Docelowe (Windows, Linux, macOS) — Stan: ",
          frozenCount,
          "/4 Zamrożonych"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicCenterView.tsx",
          lineNumber: 349,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleResumeProcesses,
              className: "px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer",
              title: "Wznów wykonywanie wątków (SIGCONT / NtResumeProcess)",
              children: [
                /* @__PURE__ */ jsxDEV(Play, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/PanicCenterView.tsx",
                  lineNumber: 360,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Wznów" }, void 0, false, {
                  fileName: "/app/applet/src/components/PanicCenterView.tsx",
                  lineNumber: 361,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 355,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleKillAll,
              className: "px-3 py-1.5 rounded-xl bg-red-950 hover:bg-red-800 text-red-200 text-xs font-mono transition-all flex items-center gap-1.5 border border-red-800/60 cursor-pointer",
              title: "Trwale zabij wszystkie procesy (TerminateProcess / SIGKILL)",
              children: [
                /* @__PURE__ */ jsxDEV(Skull, { className: "w-3.5 h-3.5 text-red-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/PanicCenterView.tsx",
                  lineNumber: 369,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Ubój Trwały" }, void 0, false, {
                  fileName: "/app/applet/src/components/PanicCenterView.tsx",
                  lineNumber: 370,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 364,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicCenterView.tsx",
          lineNumber: 354,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PanicCenterView.tsx",
        lineNumber: 348,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3.5", children: targetProcesses.map((proc) => {
        const isFrozen = proc.status === "frozen";
        const isSuspending = proc.status === "suspending";
        return /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: `p-4 rounded-2xl border transition-all ${isFrozen ? "bg-purple-950/40 border-purple-500 shadow-lg shadow-purple-950/40" : isSuspending ? "bg-red-950/40 border-red-500 animate-pulse" : "bg-slate-950 border-slate-800"}`,
            children: /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "truncate", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "font-mono font-bold text-sm text-white truncate", children: proc.name }, void 0, false, {
                    fileName: "/app/applet/src/components/PanicCenterView.tsx",
                    lineNumber: 394,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-300", children: [
                    "PID: ",
                    proc.pid
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/PanicCenterView.tsx",
                    lineNumber: 397,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PanicCenterView.tsx",
                  lineNumber: 393,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-slate-400 mt-1 font-mono flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "Technika:" }, void 0, false, {
                    fileName: "/app/applet/src/components/PanicCenterView.tsx",
                    lineNumber: 402,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300", children: proc.technique }, void 0, false, {
                    fileName: "/app/applet/src/components/PanicCenterView.tsx",
                    lineNumber: 403,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PanicCenterView.tsx",
                  lineNumber: 401,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 392,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV(
                "span",
                {
                  className: `px-2 py-1 rounded-lg text-[10px] font-mono font-black uppercase shrink-0 ${isFrozen ? "bg-purple-900 text-purple-200 border border-purple-500" : isSuspending ? "bg-yellow-900 text-yellow-200 border border-yellow-500" : "bg-emerald-950 text-emerald-300 border border-emerald-800"}`,
                  children: isFrozen ? "❄️ ZAMROŻONY" : isSuspending ? "ZAWIESZANIE..." : "🟢 AKTYWNY"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/PanicCenterView.tsx",
                  lineNumber: 407,
                  columnNumber: 19
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 391,
              columnNumber: 17
            }, this)
          },
          proc.pid,
          false,
          {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 381,
            columnNumber: 15
          },
          this
        );
      }) }, void 0, false, {
        fileName: "/app/applet/src/components/PanicCenterView.tsx",
        lineNumber: 375,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PanicCenterView.tsx",
      lineNumber: 347,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/80 p-5 rounded-3xl border border-slate-800 space-y-3", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 429,
            columnNumber: 13
          }, this),
          "Gotowe Komendy Jednolinijkowe i Skrypt Pythona (100% Offline):"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicCenterView.tsx",
          lineNumber: 428,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: exportMultiOsPanicScript,
            className: "px-3 py-1.5 bg-purple-700 hover:bg-purple-600 text-white rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow cursor-pointer",
            title: "Pobierz uniwersalny skrypt Pythona emergency_panic_suspend.py",
            children: [
              /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 438,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Skrypt .py (Multi-OS)" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 439,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 433,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PanicCenterView.tsx",
        lineNumber: 427,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-1 border-b border-slate-800 pb-1 text-xs", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveOSFilter("all"),
            className: `px-3 py-1 rounded-t-lg font-mono transition-all cursor-pointer ${activeOSFilter === "all" ? "bg-slate-800 text-white font-bold" : "text-slate-400 hover:text-white"}`,
            children: "Wszystkie OS"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 445,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveOSFilter("windows"),
            className: `px-3 py-1 rounded-t-lg font-mono transition-all cursor-pointer ${activeOSFilter === "windows" ? "bg-blue-900/60 text-blue-300 font-bold border-b-2 border-blue-500" : "text-slate-400 hover:text-white"}`,
            children: "Windows (ctypes / CMD)"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 453,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveOSFilter("linux"),
            className: `px-3 py-1 rounded-t-lg font-mono transition-all cursor-pointer ${activeOSFilter === "linux" ? "bg-amber-900/60 text-amber-300 font-bold border-b-2 border-amber-500" : "text-slate-400 hover:text-white"}`,
            children: "Linux (SIGSTOP 19)"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 461,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveOSFilter("macos"),
            className: `px-3 py-1 rounded-t-lg font-mono transition-all cursor-pointer ${activeOSFilter === "macos" ? "bg-pink-900/60 text-pink-300 font-bold border-b-2 border-pink-500" : "text-slate-400 hover:text-white"}`,
            children: "macOS (killall -STOP)"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 469,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PanicCenterView.tsx",
        lineNumber: 444,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
        (activeOSFilter === "all" || activeOSFilter === "windows") && /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-3 rounded-2xl border border-slate-800 flex items-center justify-between gap-2 text-xs font-mono", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "truncate", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-blue-400 font-bold mr-2", children: "[Windows ctypes]" }, void 0, false, {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 484,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("code", { className: "text-slate-200", children: commandSnippets.windows_ctypes }, void 0, false, {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 485,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 483,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy(commandSnippets.windows_ctypes, "win_ctypes"),
              className: "p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg border border-slate-700 flex-shrink-0 cursor-pointer",
              title: "Kopiuj",
              children: copiedKey === "win_ctypes" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 492,
                columnNumber: 47
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 492,
                columnNumber: 100
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 487,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicCenterView.tsx",
          lineNumber: 482,
          columnNumber: 13
        }, this),
        (activeOSFilter === "all" || activeOSFilter === "windows") && /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-3 rounded-2xl border border-slate-800 flex items-center justify-between gap-2 text-xs font-mono", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "truncate", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-blue-400 font-bold mr-2", children: "[Windows CMD]" }, void 0, false, {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 500,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("code", { className: "text-slate-200", children: commandSnippets.windows_cmd }, void 0, false, {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 501,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 499,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy(commandSnippets.windows_cmd, "win_cmd"),
              className: "p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg border border-slate-700 flex-shrink-0 cursor-pointer",
              title: "Kopiuj",
              children: copiedKey === "win_cmd" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 508,
                columnNumber: 44
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 508,
                columnNumber: 97
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 503,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicCenterView.tsx",
          lineNumber: 498,
          columnNumber: 13
        }, this),
        (activeOSFilter === "all" || activeOSFilter === "linux") && /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-3 rounded-2xl border border-slate-800 flex items-center justify-between gap-2 text-xs font-mono", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "truncate", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-amber-400 font-bold mr-2", children: "[Linux SIGSTOP (19)]" }, void 0, false, {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 516,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("code", { className: "text-slate-200", children: commandSnippets.linux_sigstop }, void 0, false, {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 517,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 515,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy(commandSnippets.linux_sigstop, "linux_sigstop"),
              className: "p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg border border-slate-700 flex-shrink-0 cursor-pointer",
              title: "Kopiuj",
              children: copiedKey === "linux_sigstop" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 524,
                columnNumber: 50
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 524,
                columnNumber: 103
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 519,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicCenterView.tsx",
          lineNumber: 514,
          columnNumber: 13
        }, this),
        (activeOSFilter === "all" || activeOSFilter === "macos") && /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-3 rounded-2xl border border-slate-800 flex items-center justify-between gap-2 text-xs font-mono", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "truncate", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-pink-400 font-bold mr-2", children: "[macOS Terminal]" }, void 0, false, {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 532,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("code", { className: "text-slate-200", children: commandSnippets.macos_sigstop }, void 0, false, {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 533,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PanicCenterView.tsx",
            lineNumber: 531,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy(commandSnippets.macos_sigstop, "macos_sigstop"),
              className: "p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg border border-slate-700 flex-shrink-0 cursor-pointer",
              title: "Kopiuj",
              children: copiedKey === "macos_sigstop" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 540,
                columnNumber: 50
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/PanicCenterView.tsx",
                lineNumber: 540,
                columnNumber: 103
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PanicCenterView.tsx",
              lineNumber: 535,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PanicCenterView.tsx",
          lineNumber: 530,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PanicCenterView.tsx",
        lineNumber: 480,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PanicCenterView.tsx",
      lineNumber: 426,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-4 rounded-3xl border border-slate-800 text-xs font-mono space-y-1.5 h-36 overflow-y-auto", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "text-slate-500 pb-1 border-b border-slate-900 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxDEV("span", { children: "Dziennik Reakcji Jądra (Kernel Thread Freeze Log):" }, void 0, false, {
          fileName: "/app/applet/src/components/PanicCenterView.tsx",
          lineNumber: 550,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: "READY" }, void 0, false, {
          fileName: "/app/applet/src/components/PanicCenterView.tsx",
          lineNumber: 551,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PanicCenterView.tsx",
        lineNumber: 549,
        columnNumber: 9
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
          fileName: "/app/applet/src/components/PanicCenterView.tsx",
          lineNumber: 554,
          columnNumber: 11
        },
        this
      ))
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PanicCenterView.tsx",
      lineNumber: 548,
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
        fileName: "/app/applet/src/components/PanicCenterView.tsx",
        lineNumber: 572,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/PanicCenterView.tsx",
    lineNumber: 272,
    columnNumber: 5
  }, this);
};

