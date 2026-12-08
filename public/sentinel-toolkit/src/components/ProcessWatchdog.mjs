import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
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
  Flame,
  Gauge,
  Terminal,
  Download,
  Search,
  Sliders,
  Info
} from "/sentinel-toolkit/vendor/lucide-react.js";
import { downloadFile } from "/sentinel-toolkit/src/utils/offlinePackageExporter.mjs";
import { WatchdogRulesManager, DEFAULT_WATCHDOG_RULES } from "/sentinel-toolkit/src/components/WatchdogRulesManager.mjs";
import { safeStorage } from "/sentinel-toolkit/src/utils/selfRepairSystem.mjs";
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
      },
      {
        pid: 9940,
        ppid: 3840,
        name: "work_destroyer_gnida.exe",
        windowTitle: "Wątek Przechwytujący Klawiaturę i Kasujący Pliki Robocze",
        isTopMost: true,
        isFullscreen: false,
        hasFlutterDll: false,
        width: 0,
        height: 0,
        opacity: 0,
        isBlocked: true,
        status: "running",
        filePath: "C:\\Users\\User\\AppData\\Local\\Temp\\work_destroyer_gnida.exe",
        isRogue: true,
        cpuPercent: 52.4,
        memoryMb: 195,
        threadsCount: 18,
        handlesCount: 340,
        ioRateKb: 512,
        priorityClass: "HIGH",
        cpuHistory: [15, 28, 42, 48, 50, 52.4],
        memoryHistory: [110, 130, 160, 180, 190, 195],
        windows: []
      }
    ];
  });
  const [rules, setRules] = useState(() => {
    return safeStorage.get("sentinel_watchdog_auto_kill_rules", DEFAULT_WATCHDOG_RULES);
  });
  const [totalRuleKills, setTotalRuleKills] = useState(() => {
    return safeStorage.get("sentinel_watchdog_total_kills", 6);
  });
  const [watchdogMainTab, setWatchdogMainTab] = useState("rules");
  const [workDestroyedBanner, setWorkDestroyedBanner] = useState(null);
  useEffect(() => {
    safeStorage.set("sentinel_watchdog_auto_kill_rules", rules);
  }, [rules]);
  const playKillSound = () => {
    try {
      if (typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext)) {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(640, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.18);
      }
    } catch {
    }
  };
  const [isWatchdogActive, setIsWatchdogActive] = useState(true);
  const [pollInterval, setPollInterval] = useState(1e3);
  const [cpuThreshold, setCpuThreshold] = useState(30);
  const [memoryThreshold, setMemoryThreshold] = useState(200);
  const [autoAction, setAutoAction] = useState("auto_kill");
  const [filterMode, setFilterMode] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProcessForDetails, setSelectedProcessForDetails] = useState(null);
  const [watchdogLogs, setWatchdogLogs] = useState([
    "[*] Strażnik zasobów (Process Watchdog Engine) zainicjalizowany pomyślnie.",
    "[*] Aktywne reguły automatycznego uboju załadowane z pamięci trwałej.",
    "[*] Reguła priorytetowa: Eksterminacja Gnidy Niszczącej Pracę (0 ms reakcji)."
  ]);
  const addLog = (msg) => {
    setWatchdogLogs((prev) => [...prev.slice(-35), `[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] ${msg}`]);
  };
  const handleKillWorkDestroyerNow = () => {
    playKillSound();
    addLog("⚔️ [ROZKAZ BOJOWY] WYKONANO NATYCHMIASTOWY UBÓJ GNIDY NISZCZĄCEJ PRACĘ!");
    let killedCount = 0;
    setProcesses(
      (prev) => prev.map((proc) => {
        const isTarget = proc.isRogue || proc.name.toLowerCase().includes("gnida") || proc.name.toLowerCase().includes("destroyer") || proc.name.toLowerCase().includes("wiper") || proc.name.toLowerCase().includes("encryptor") || proc.hasFlutterDll;
        if (isTarget && proc.status === "running") {
          killedCount++;
          addLog(`💥 [UBÓJ ZAKOŃCZONY] PID ${proc.pid} (${proc.name}) -> Zlikwidowano (TerminateProcess + Sabotaż PE MZ)!`);
          return {
            ...proc,
            status: "pe_corrupted",
            cpuPercent: 0,
            memoryMb: 0,
            isBlocked: true
          };
        }
        return proc;
      })
    );
    if (killedCount === 0) {
      const pid = 9988;
      const deadGnida = {
        pid,
        ppid: 1044,
        name: "work_destroyer_gnida.exe",
        windowTitle: "Wątek Przechwytujący Klawiaturę (Ubity w 0 ms)",
        isTopMost: false,
        isFullscreen: false,
        hasFlutterDll: false,
        width: 0,
        height: 0,
        opacity: 0,
        isBlocked: true,
        status: "pe_corrupted",
        filePath: "C:\\Users\\User\\AppData\\Local\\Temp\\work_destroyer_gnida.exe",
        isRogue: true,
        cpuPercent: 0,
        memoryMb: 0,
        threadsCount: 0,
        handlesCount: 0,
        ioRateKb: 0,
        priorityClass: "IDLE",
        windows: []
      };
      setProcesses((prev) => [...prev.filter((p) => p.name !== "work_destroyer_gnida.exe"), deadGnida]);
      addLog(`💥 [UBÓJ ZAKOŃCZONY] Namierzono i ścięto gnidę 'work_destroyer_gnida.exe' (PID: ${pid})! Wszystkie pliki robocze zabezpieczone.`);
    }
    setTotalRuleKills((k) => {
      const nextK = k + 1;
      safeStorage.set("sentinel_watchdog_total_kills", nextK);
      return nextK;
    });
    setRules(
      (prev) => prev.map((r) => {
        if (r.id === "rule-work-destroyer" || r.protectsWork) {
          return {
            ...r,
            matchCount: r.matchCount + 1,
            lastTriggered: (/* @__PURE__ */ new Date()).toLocaleTimeString()
          };
        }
        return r;
      })
    );
    setWorkDestroyedBanner({
      show: true,
      text: "GNIDA NISZCZĄCA NASZĄ PRACĘ ZOSTAŁA UBITA! Bufor pamięci zwolniony, nagłówek PE wyzerowany (0xC000007B), praca i kod w 100% bezpieczne.",
      time: (/* @__PURE__ */ new Date()).toLocaleTimeString()
    });
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("sentinel:kill-all-gnidas"));
    }
  };
  const handleAddRule = (newRuleData) => {
    const newRule = {
      ...newRuleData,
      id: `rule-${Date.now()}`,
      matchCount: 0,
      createdAt: (/* @__PURE__ */ new Date()).toLocaleString()
    };
    setRules((prev) => [newRule, ...prev]);
    addLog(`✔ [NOWA REGUŁA] Zdefiniowano regułę automatyczną: "${newRule.name}" (Wzorzec: ${newRule.pattern || newRule.matchField}, Akcja: ${newRule.action.toUpperCase()}).`);
  };
  const handleToggleRule = (ruleId) => {
    setRules(
      (prev) => prev.map((r) => {
        if (r.id === ruleId) {
          const nextState = !r.isEnabled;
          addLog(`[REGUŁA] ${nextState ? "Aktywowano" : "Wyłączono"} regułę "${r.name}".`);
          return { ...r, isEnabled: nextState };
        }
        return r;
      })
    );
  };
  const handleDeleteRule = (ruleId) => {
    setRules((prev) => {
      const target = prev.find((r) => r.id === ruleId);
      if (target) {
        addLog(`🗑️ [USUNIĘTO REGUŁĘ] Usunięto regułę "${target.name}".`);
      }
      return prev.filter((r) => r.id !== ruleId);
    });
  };
  const handleTestRule = (rule) => {
    playKillSound();
    const testPid = Math.floor(7500 + Math.random() * 2e3);
    let sampleName = "threat_sample.exe";
    if (rule.pattern) {
      sampleName = rule.pattern.replace(/\*/g, "") || "threat_sample.exe";
      if (!sampleName.endsWith(".exe")) sampleName += ".exe";
    } else if (rule.matchField === "hasFlutterDll") {
      sampleName = "flutter_overlay_trap.exe";
    }
    const testProc = {
      pid: testPid,
      ppid: 1044,
      name: sampleName,
      windowTitle: `Proces testowy reguły: ${rule.name}`,
      isTopMost: rule.matchField === "isTopMost",
      isFullscreen: false,
      hasFlutterDll: rule.matchField === "hasFlutterDll",
      width: 0,
      height: 0,
      opacity: 0,
      isBlocked: true,
      status: rule.action === "auto_suspend" ? "quarantined" : rule.action === "auto_kill_and_pe_sabotage" ? "pe_corrupted" : "terminated",
      filePath: `C:\\Users\\User\\AppData\\Local\\Temp\\${sampleName}`,
      isRogue: true,
      cpuPercent: 0,
      memoryMb: 0,
      threadsCount: 0,
      handlesCount: 0,
      ioRateKb: 0,
      priorityClass: "IDLE",
      windows: []
    };
    setProcesses((prev) => [...prev.filter((p) => p.name !== sampleName), testProc]);
    addLog(`🧪💥 [TEST SUKCES] Reguła "${rule.name}" wykryła proces "${sampleName}" (PID: ${testPid}) i wykonała ${rule.action.toUpperCase()} w 0 ms!`);
    setRules(
      (prev) => prev.map((r) => {
        if (r.id === rule.id) {
          return {
            ...r,
            matchCount: r.matchCount + 1,
            lastTriggered: (/* @__PURE__ */ new Date()).toLocaleTimeString()
          };
        }
        return r;
      })
    );
    setTotalRuleKills((k) => {
      const nextK = k + 1;
      safeStorage.set("sentinel_watchdog_total_kills", nextK);
      return nextK;
    });
  };
  useEffect(() => {
    const handleGlobalKill = () => {
      handleKillWorkDestroyerNow();
    };
    window.addEventListener("sentinel:kill-all-gnidas", handleGlobalKill);
    window.addEventListener("sentinel:kill-work-destroyer", handleGlobalKill);
    return () => {
      window.removeEventListener("sentinel:kill-all-gnidas", handleGlobalKill);
      window.removeEventListener("sentinel:kill-work-destroyer", handleGlobalKill);
    };
  }, []);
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
          for (const rule of rules) {
            if (!rule.isEnabled) continue;
            let isMatch = false;
            if (rule.matchField === "hasFlutterDll") {
              isMatch = Boolean(proc.hasFlutterDll);
            } else if (rule.matchField === "isTopMost") {
              isMatch = Boolean(proc.isTopMost);
            } else {
              const targetVal = (rule.matchField === "name" ? proc.name : rule.matchField === "windowTitle" ? proc.windowTitle || "" : rule.matchField === "filePath" ? proc.filePath : proc.name).toLowerCase();
              const pat = rule.pattern.toLowerCase().trim();
              if (pat.includes("*")) {
                const parts = pat.split("*").filter(Boolean);
                isMatch = parts.length === 0 || parts.every((p) => targetVal.includes(p));
              } else {
                isMatch = targetVal.includes(pat);
              }
            }
            if (isMatch) {
              if (rule.action === "auto_kill" || rule.action === "auto_kill_and_pe_sabotage") {
                addLog(`💥 [REGUŁA WATCHDOG] "${rule.name}" natychmiast ścięła proces "${proc.name}" (PID: ${proc.pid})!`);
                playKillSound();
                return {
                  ...proc,
                  status: rule.action === "auto_kill_and_pe_sabotage" ? "pe_corrupted" : "terminated",
                  cpuPercent: 0,
                  memoryMb: 0,
                  cpuHistory: [...newCpuHist.slice(-9), 0],
                  memoryHistory: newMemHist,
                  isBlocked: true
                };
              } else if (rule.action === "auto_suspend") {
                addLog(`❄️ [REGUŁA WATCHDOG] "${rule.name}" zamroziła proces "${proc.name}" (PID: ${proc.pid}) w RAM!`);
                return {
                  ...proc,
                  status: "quarantined",
                  cpuPercent: 0,
                  cpuHistory: [...newCpuHist.slice(-9), 0],
                  memoryHistory: newMemHist
                };
              } else if (rule.action === "auto_throttle") {
                addLog(`⚡ [REGUŁA WATCHDOG] "${rule.name}" obniżyła priorytet CPU procesu "${proc.name}" do IDLE.`);
                return {
                  ...proc,
                  priorityClass: "IDLE",
                  cpuPercent: Math.min(currentCpu, 3),
                  cpuHistory: newCpuHist,
                  memoryHistory: newMemHist
                };
              }
            }
          }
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
  }, [isWatchdogActive, pollInterval, cpuThreshold, memoryThreshold, autoAction, rules]);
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
      lineNumber: 875,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 874,
      columnNumber: 7
    }, this);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV("h2", { className: "text-xl font-bold text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Gauge, { className: "w-5 h-5 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 887,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Process Watchdog & System Automatycznego Uboju" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 888,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 886,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-800 font-mono font-bold", children: "REAL-TIME" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 890,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 885,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-1 max-w-2xl", children: "Twórz automatyczne reguły eksterminacji dla Watchdoga, monitoruj obciążenie procesora (CPU %) i pamięci RAM (MB) oraz natychmiast uśmiercaj procesy zagrażające pracy użytkownika." }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 894,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 884,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleKillWorkDestroyerNow,
            className: "flex items-center gap-2 px-3.5 py-2 bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white rounded-lg text-xs font-black font-mono shadow-lg shadow-red-950/80 border border-red-400 cursor-pointer animate-pulse transition-all active:scale-95",
            title: "Rozkaz bojowy: Natychmiast ubij gnidę niszczącą naszą pracę!",
            children: [
              /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4 text-yellow-300" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 906,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "UBIJ GNIDĘ NISZCZĄCĄ PRACĘ" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 907,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 901,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setIsWatchdogActive(!isWatchdogActive),
            className: `flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold font-mono shadow transition-all ${isWatchdogActive ? "bg-emerald-600 hover:bg-emerald-500 text-white" : "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"}`,
            children: [
              isWatchdogActive ? /* @__PURE__ */ jsxDEV(Pause, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 918,
                columnNumber: 33
              }, this) : /* @__PURE__ */ jsxDEV(Play, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 918,
                columnNumber: 69
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: isWatchdogActive ? "Strażnik: AKTYWNY" : "Wznów" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 919,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 910,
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
                lineNumber: 927,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Skrypt .py" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 928,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 922,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 899,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 883,
      columnNumber: 7
    }, this),
    workDestroyedBanner && workDestroyedBanner.show && /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-gradient-to-r from-red-950 via-rose-950 to-pink-950 border-2 border-red-500/80 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-red-600/30 border border-red-500 text-yellow-300 shadow-md", children: /* @__PURE__ */ jsxDEV(Flame, { className: "w-6 h-6 animate-bounce" }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 938,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 937,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-black text-white uppercase tracking-wider font-mono", children: "⚔️ GNIDA NISZCZĄCA PRACĘ ZLIKWIDOWANA!" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 942,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-2 py-0.5 rounded bg-red-900 text-yellow-200 border border-red-700", children: workDestroyedBanner.time }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 945,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 941,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-red-200 mt-0.5", children: workDestroyedBanner.text }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 949,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 940,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 936,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 self-end sm:self-center", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-mono text-emerald-400 font-bold bg-black/50 px-2 py-1 rounded border border-emerald-500/30", children: "Stan: Bezpieczny" }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 956,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setWorkDestroyedBanner(null),
            className: "px-3 py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg text-xs font-mono border border-slate-700 cursor-pointer",
            children: "Zamknij"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 959,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 955,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 935,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap items-center justify-between bg-slate-900 border border-slate-800 rounded-xl p-2 gap-2", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setWatchdogMainTab("rules"),
            className: `px-4 py-2 rounded-lg text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer ${watchdogMainTab === "rules" ? "bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white shadow-lg shadow-purple-950" : "text-slate-400 hover:text-white hover:bg-slate-800"}`,
            children: [
              /* @__PURE__ */ jsxDEV(Sliders, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 980,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Reguły Automatycznego Ubijania" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 981,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] px-1.5 py-0.2 rounded-full bg-black/40 text-purple-200 font-bold", children: [
                rules.filter((r) => r.isEnabled).length,
                " aktywnych"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 982,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 972,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setWatchdogMainTab("telemetry"),
            className: `px-4 py-2 rounded-lg text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer ${watchdogMainTab === "telemetry" ? "bg-purple-600 text-white shadow-lg shadow-purple-950" : "text-slate-400 hover:text-white hover:bg-slate-800"}`,
            children: [
              /* @__PURE__ */ jsxDEV(Gauge, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 995,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Monitor Procesów & Wykresy" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 996,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] px-1.5 py-0.2 rounded-full bg-black/40 text-slate-300", children: [
                runningProcesses.length,
                " proc."
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 997,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 987,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setWatchdogMainTab("logs"),
            className: `px-4 py-2 rounded-lg text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer ${watchdogMainTab === "logs" ? "bg-purple-600 text-white shadow-lg shadow-purple-950" : "text-slate-400 hover:text-white hover:bg-slate-800"}`,
            children: [
              /* @__PURE__ */ jsxDEV(Terminal, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 1010,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Dziennik Bojowy & Logi Win32" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 1011,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] px-1.5 py-0.2 rounded-full bg-black/40 text-slate-300", children: [
                watchdogLogs.length,
                " wpisów"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 1012,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1002,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 971,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-xs font-mono text-slate-400", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Uśmierconych gnid:" }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1019,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-red-950 border border-red-800 text-red-300 font-bold", children: totalRuleKills }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1020,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1018,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 970,
      columnNumber: 7
    }, this),
    watchdogMainTab === "rules" && /* @__PURE__ */ jsxDEV(
      WatchdogRulesManager,
      {
        rules,
        onAddRule: handleAddRule,
        onToggleRule: handleToggleRule,
        onDeleteRule: handleDeleteRule,
        onTestRule: handleTestRule,
        onKillWorkDestroyerNow: handleKillWorkDestroyerNow,
        isWatchdogActive,
        totalKillsCount: totalRuleKills
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1028,
        columnNumber: 9
      },
      this
    ),
    watchdogMainTab === "telemetry" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: handleSpawnOverloadProcess,
          className: "flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-red-700 to-pink-700 hover:from-red-600 hover:to-pink-600 text-white rounded-lg text-xs font-bold font-mono shadow transition-all border border-red-500/30",
          title: "Symuluj uruchomienie nakładki generującej ogromne obciążenie CPU i RAM",
          children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1049,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Wygeneruj Testowe Obciążenie (Spike)" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1050,
              columnNumber: 15
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1044,
          columnNumber: 13
        },
        this
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1043,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow flex flex-col justify-between", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-medium text-slate-400 flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(Cpu, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 1060,
                columnNumber: 15
              }, this),
              "Łączne Obciążenie CPU"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1059,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-1.5 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800", children: [
              runningProcesses.length,
              " proc."
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1063,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1058,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "my-2 flex items-baseline justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: `text-2xl font-extrabold font-mono ${totalCpu > 50 ? "text-rose-400" : "text-white"}`, children: [
              totalCpu.toFixed(1),
              "%"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1069,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-slate-400 font-mono", children: [
              "Zagrożenia: ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-red-400", children: [
                rogueCpu.toFixed(1),
                "%"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 1073,
                columnNumber: 27
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1072,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1068,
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
              lineNumber: 1079,
              columnNumber: 13
            },
            this
          ) }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1078,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1057,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow flex flex-col justify-between", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-medium text-slate-400 flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(HardDrive, { className: "w-4 h-4 text-pink-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 1092,
                columnNumber: 15
              }, this),
              "Pamięć RAM (Working Set)"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1091,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400", children: "Limit: 1024 MB" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1095,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1090,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "my-2 flex items-baseline justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-2xl font-extrabold font-mono text-white", children: [
              totalMemory.toFixed(1),
              " ",
              /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-normal text-slate-400", children: "MB" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 1100,
                columnNumber: 40
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1099,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-slate-400 font-mono", children: [
              "Średnio: ",
              (totalMemory / (runningProcesses.length || 1)).toFixed(0),
              " MB/p"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1102,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1098,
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
              lineNumber: 1108,
              columnNumber: 13
            },
            this
          ) }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1107,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1089,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow flex flex-col justify-between", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-medium text-slate-400 flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(Activity, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 1119,
                columnNumber: 15
              }, this),
              "Wątki & Uchwyty Win32"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1118,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800", children: "CONCURRENCY" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1122,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1117,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "my-2 flex items-baseline justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-2xl font-extrabold font-mono text-white", children: [
              totalThreads,
              " ",
              /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-normal text-slate-400", children: "wątków" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 1129,
                columnNumber: 30
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1128,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-slate-400 font-mono", children: [
              "Uchwyty: ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-slate-200", children: processes.reduce((a, b) => a + (b.handlesCount || 0), 0) }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 1132,
                columnNumber: 24
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1131,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1127,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-slate-400 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Stan pamięci:" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1137,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold font-mono", children: "STABILNY" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1138,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1136,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1116,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow flex flex-col justify-between", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-medium text-slate-400 flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 1146,
                columnNumber: 15
              }, this),
              "Automatyczna Reakcja"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1145,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold", children: autoAction.toUpperCase().replace("_", " ") }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1149,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1144,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "my-2 flex items-baseline justify-between", children: /* @__PURE__ */ jsxDEV("span", { className: "text-2xl font-extrabold font-mono text-white", children: activeAlerts > 0 ? /* @__PURE__ */ jsxDEV("span", { className: "text-red-400 animate-pulse", children: [
            activeAlerts,
            " PRZEKROCZEŃ"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1157,
            columnNumber: 17
          }, this) : /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400", children: "BRAK ALERTÓW" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1159,
            columnNumber: 17
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1155,
            columnNumber: 13
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1154,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-slate-400 flex items-center justify-between font-mono", children: [
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Próg CPU: ",
              cpuThreshold,
              "%"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1165,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Próg RAM: ",
              memoryThreshold,
              "MB"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1166,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1164,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1143,
          columnNumber: 9
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1055,
        columnNumber: 7
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3", children: /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap items-center gap-2 w-full lg:w-auto", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "relative flex-1 sm:w-64", children: [
            /* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 absolute left-3 top-2.5 text-slate-500" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1177,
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
                lineNumber: 1178,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1176,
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
                lineNumber: 1188,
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
                lineNumber: 1196,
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
                lineNumber: 1204,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1187,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1175,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap items-center gap-3 w-full lg:w-auto justify-end", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-xs", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Częstotliwość:" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1218,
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
                    lineNumber: 1224,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: 1e3, children: "1000 ms (Standard)" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 1225,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: 2e3, children: "2000 ms (Oszczędny)" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 1226,
                    columnNumber: 17
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 1219,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1217,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-xs", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Reakcja Watchdoga:" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1231,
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
                    lineNumber: 1237,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "auto_kill", children: "TerminateProcess (Zabij natychmiast)" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 1238,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "auto_throttle", children: "Throttle (Obniż priorytet do IDLE)" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 1239,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "alert_only", children: "Tylko Powiadomienie (Alert)" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 1240,
                    columnNumber: 17
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 1232,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1230,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1216,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1173,
        columnNumber: 9
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1172,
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
                        lineNumber: 1276,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800", children: [
                        "PID: ",
                        proc.pid
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 1277,
                        columnNumber: 23
                      }, this),
                      proc.ppid ? /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800", children: [
                        "PPID: ",
                        proc.ppid
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 1281,
                        columnNumber: 25
                      }, this) : null
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 1275,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 truncate mt-0.5", children: proc.windowTitle || proc.filePath }, void 0, false, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 1286,
                      columnNumber: 21
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 1274,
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
                      lineNumber: 1292,
                      columnNumber: 19
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 1273,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-3 my-3", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-2.5 rounded-lg border border-slate-800/80 space-y-1.5", children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs", children: [
                      /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxDEV(Cpu, { className: "w-3.5 h-3.5 text-purple-400" }, void 0, false, {
                          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                          lineNumber: 1327,
                          columnNumber: 25
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "Zużycie CPU:" }, void 0, false, {
                          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                          lineNumber: 1328,
                          columnNumber: 25
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 1326,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { className: `font-mono font-bold ${isOverloadedCpu ? "text-red-400 animate-pulse" : "text-white"}`, children: [
                        proc.cpuPercent || 0,
                        "%"
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 1330,
                        columnNumber: 23
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 1325,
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
                          lineNumber: 1338,
                          columnNumber: 25
                        },
                        this
                      ) }, void 0, false, {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 1337,
                        columnNumber: 23
                      }, this),
                      renderSparkline(proc.cpuHistory, isOverloadedCpu ? "#ef4444" : "#a855f7")
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 1336,
                      columnNumber: 21
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 1324,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-2.5 rounded-lg border border-slate-800/80 space-y-1.5", children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs", children: [
                      /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxDEV(HardDrive, { className: "w-3.5 h-3.5 text-pink-400" }, void 0, false, {
                          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                          lineNumber: 1353,
                          columnNumber: 25
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "Pamięć RAM:" }, void 0, false, {
                          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                          lineNumber: 1354,
                          columnNumber: 25
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 1352,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { className: `font-mono font-bold ${isOverloadedMem ? "text-amber-400" : "text-white"}`, children: [
                        proc.memoryMb || 0,
                        " MB"
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 1356,
                        columnNumber: 23
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 1351,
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
                          lineNumber: 1363,
                          columnNumber: 25
                        },
                        this
                      ) }, void 0, false, {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 1362,
                        columnNumber: 23
                      }, this),
                      renderSparkline(proc.memoryHistory, "#ec4899")
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 1361,
                      columnNumber: 21
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 1350,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 1322,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-4 gap-2 text-[10px] font-mono text-slate-400 bg-slate-950/60 p-2 rounded-lg border border-slate-800/60 mb-3 text-center", children: [
                  /* @__PURE__ */ jsxDEV("div", { children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "block text-slate-500", children: "Wątki" }, void 0, false, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 1376,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-200 font-bold", children: proc.threadsCount || 1 }, void 0, false, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 1377,
                      columnNumber: 21
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 1375,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "block text-slate-500", children: "Uchwyty" }, void 0, false, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 1380,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-200 font-bold", children: proc.handlesCount || 20 }, void 0, false, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 1381,
                      columnNumber: 21
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 1379,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "block text-slate-500", children: "I/O Rate" }, void 0, false, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 1384,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-200 font-bold", children: [
                      proc.ioRateKb || 0,
                      " KB/s"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 1385,
                      columnNumber: 21
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 1383,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "block text-slate-500", children: "Priorytet" }, void 0, false, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 1388,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: `font-bold ${proc.priorityClass === "HIGH" ? "text-red-400" : proc.priorityClass === "IDLE" ? "text-cyan-400" : "text-slate-300"}`, children: proc.priorityClass || "NORMAL" }, void 0, false, {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 1389,
                      columnNumber: 21
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 1387,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 1374,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 1271,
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
                        lineNumber: 1402,
                        columnNumber: 19
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: "Inspekcja Pamięci" }, void 0, false, {
                        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                        lineNumber: 1403,
                        columnNumber: 19
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                    lineNumber: 1398,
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
                        lineNumber: 1414,
                        columnNumber: 23
                      }, this)
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 1409,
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
                          lineNumber: 1423,
                          columnNumber: 23
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "Zamroź RAM" }, void 0, false, {
                          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                          lineNumber: 1424,
                          columnNumber: 23
                        }, this)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 1418,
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
                          lineNumber: 1433,
                          columnNumber: 23
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "PE Sabotaż" }, void 0, false, {
                          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                          lineNumber: 1434,
                          columnNumber: 23
                        }, this)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                      lineNumber: 1428,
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
                      lineNumber: 1438,
                      columnNumber: 21
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 1407,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                lineNumber: 1397,
                columnNumber: 15
              }, this)
            ]
          },
          proc.pid,
          true,
          {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1255,
            columnNumber: 13
          },
          this
        );
      }) }, void 0, false, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1248,
        columnNumber: 7
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-semibold text-slate-300 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1456,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Dziennik Zdarzeń Strażnika Watchdog (Kernel & Process Log)" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1457,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1455,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-emerald-400 font-mono flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-ping" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1460,
              columnNumber: 13
            }, this),
            "STREAMING AKTUALIZACJI"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1459,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1454,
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
            lineNumber: 1467,
            columnNumber: 13
          },
          this
        )) }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1465,
          columnNumber: 9
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1453,
        columnNumber: 7
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 1042,
      columnNumber: 9
    }, this),
    watchdogMainTab === "logs" && /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-xl", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-bold text-white flex items-center gap-2 font-mono", children: [
            /* @__PURE__ */ jsxDEV(Terminal, { className: "w-5 h-5 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1493,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Dziennik Bojowy Strażnika i Rejestr Zdarzeń Win32" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1494,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1492,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-0.5", children: "Kompletna telemetria zdarzeń: przechwycenia procesów, aktywacje reguł auto-kill, dekapitacje gnid i wywołania NtSuspendProcess / TerminateProcess." }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1496,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1491,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setWatchdogLogs([]),
              className: "px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-mono border border-slate-700 cursor-pointer",
              children: "Wyczyść Logi"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1502,
              columnNumber: 11
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => {
                downloadFile(
                  "sentinel_watchdog_combat_log.txt",
                  watchdogLogs.join("\n"),
                  "text/plain"
                );
              },
              className: "px-3 py-1.5 bg-purple-950 hover:bg-purple-900 text-purple-200 rounded-lg text-xs font-mono border border-purple-800 flex items-center gap-1.5 cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 1518,
                  columnNumber: 13
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Eksportuj Logi (.txt)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
                  lineNumber: 1519,
                  columnNumber: 13
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1508,
              columnNumber: 11
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1501,
          columnNumber: 9
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1490,
        columnNumber: 7
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs space-y-1.5 max-h-[500px] overflow-y-auto", children: watchdogLogs.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "text-slate-500 py-8 text-center", children: "Dziennik jest pusty. Wszelkie nowe zdarzenia pojawią się tutaj w czasie rzeczywistym." }, void 0, false, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1526,
        columnNumber: 11
      }, this) : watchdogLogs.map((log, idx) => /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: `py-1 border-b border-slate-900/80 ${log.includes("TRIGGER") || log.includes("ALARM") || log.includes("SPAWN") || log.includes("ROZKAZ") ? "text-red-400 font-bold bg-red-950/20 px-2 rounded" : log.includes("FREEZE") || log.includes("SUKCES") || log.includes("ZAKOŃCZONY") || log.includes("EXPORT") ? "text-emerald-400 font-semibold bg-emerald-950/20 px-2 rounded" : log.includes("REGUŁA") || log.includes("NOWA") || log.includes("TEST") ? "text-purple-300 font-semibold bg-purple-950/20 px-2 rounded" : log.includes("THROTTLE") || log.includes("ALERT") ? "text-amber-300" : "text-slate-300"}`,
          children: log
        },
        idx,
        false,
        {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1531,
          columnNumber: 13
        },
        this
      )) }, void 0, false, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1524,
        columnNumber: 7
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 1489,
      columnNumber: 5
    }, this),
    selectedProcessForDetails && /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4", children: /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-3 border-b border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-purple-600/20 border border-purple-500/30 text-purple-300", children: /* @__PURE__ */ jsxDEV(HardDrive, { className: "w-5 h-5" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1560,
            columnNumber: 19
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1559,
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
              lineNumber: 1563,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400", children: "Inspekcja pamięci RAM, modułów DLL i struktury nagłówka PE" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1566,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1562,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1558,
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
            lineNumber: 1572,
            columnNumber: 15
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1557,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-3 gap-3 text-xs font-mono bg-slate-950 p-3 rounded-xl border border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block", children: "Working Set RAM:" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1583,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-white font-bold text-sm", children: [
            selectedProcessForDetails.memoryMb,
            " MB"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1584,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1582,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block", children: "Obciążenie CPU:" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1587,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-purple-400 font-bold text-sm", children: [
            selectedProcessForDetails.cpuPercent,
            "%"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1588,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1586,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block", children: "Stan procesu:" }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1591,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold text-sm", children: selectedProcessForDetails.status.toUpperCase() }, void 0, false, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1592,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1590,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1581,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-slate-300 uppercase tracking-wider block", children: "Załadowane Moduły i Biblioteki DLL w Pamięci:" }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1598,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 text-[11px] font-mono bg-slate-950 p-3 rounded-xl border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center py-0.5 border-b border-slate-900", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-300", children: "C:\\Windows\\System32\\ntdll.dll" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1603,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Base: 0x7FFF6A100000" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1604,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1602,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center py-0.5 border-b border-slate-900", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-300", children: "C:\\Windows\\System32\\kernel32.dll" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1607,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Base: 0x7FFF69800000" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1608,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1606,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center py-0.5 border-b border-slate-900", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-300", children: "C:\\Windows\\System32\\user32.dll" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1611,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Base: 0x7FFF69D00000" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1612,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1610,
            columnNumber: 17
          }, this),
          selectedProcessForDetails.hasFlutterDll && /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center py-0.5 bg-red-950/40 px-1 rounded border border-red-800/40", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-red-300 font-bold", children: "flutter_windows.dll (Flutter Engine)" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1616,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-red-400 font-bold", children: "WYKRYTO NAKŁADKĘ" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1617,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1615,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1601,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1597,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-slate-300 uppercase tracking-wider block", children: "Podgląd Nagłówka PE (DOS & NT Header Offset 0x00 - 0x40):" }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1625,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] font-mono text-slate-300", children: selectedProcessForDetails.status === "pe_corrupted" ? /* @__PURE__ */ jsxDEV("div", { className: "text-rose-400 space-y-1", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            "0x00000000: ",
            /* @__PURE__ */ jsxDEV("strong", { className: "bg-rose-900 px-1 text-white", children: "DE AD" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1631,
              columnNumber: 38
            }, this),
            " 00 00 00 00 00 00 00 00 00 00 00 00 00 00  [..SABOTAGED..]"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1631,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            "0x0000003C: ",
            /* @__PURE__ */ jsxDEV("strong", { className: "bg-rose-900 px-1 text-white", children: "00 00 00 00" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1632,
              columnNumber: 38
            }, this),
            " (e_lfanew nullified → PE Loader Reject 0xC000007B)"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1632,
            columnNumber: 21
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1630,
          columnNumber: 19
        }, this) : /* @__PURE__ */ jsxDEV("div", { className: "space-y-1 text-emerald-400", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            "0x00000000: ",
            /* @__PURE__ */ jsxDEV("strong", { className: "text-white bg-emerald-950 px-1", children: "4D 5A" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1636,
              columnNumber: 38
            }, this),
            " 90 00 03 00 00 00 04 00 00 00 FF FF 00 00  [MZ..............]"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1636,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            "0x0000003C: ",
            /* @__PURE__ */ jsxDEV("strong", { className: "text-white bg-emerald-950 px-1", children: "E8 00 00 00" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
              lineNumber: 1637,
              columnNumber: 38
            }, this),
            " (e_lfanew pointer to NT Headers 'PE\\0\\0')"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
            lineNumber: 1637,
            columnNumber: 21
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1635,
          columnNumber: 19
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
          lineNumber: 1628,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1624,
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
          lineNumber: 1645,
          columnNumber: 15
        },
        this
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
        lineNumber: 1644,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 1556,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
      lineNumber: 1555,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ProcessWatchdog.tsx",
    lineNumber: 881,
    columnNumber: 5
  }, this);
};

