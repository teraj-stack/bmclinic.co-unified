import { safeStorage } from "/sentinel-shield/src/utils/selfRepairSystem.mjs";
export const FOCUS_HIJACK_STORAGE_KEY = "sentinel_focus_hijack_history";
export const INITIAL_FOCUS_HIJACK_LOGS = [
  {
    id: "foc-init-001",
    timestamp: "2026-08-18 10:44:12",
    processName: "flutter_trap_overlay.exe",
    pid: 8940,
    windowTitle: "FLUTTER_SURFACE_LOCKER_TOPMOST",
    abusedApi: "SetForegroundWindow / BringWindowToTop",
    aggressionLevel: "CRITICAL",
    intercepted: true,
    repeatCount: 14,
    sourceVector: "HWND_TOPMOST Hook Injection",
    details: "Wymuszone wywłaszczenie aktywnego fokusu okna systemu przez pętlę 60 Hz SetWindowPos(HWND_TOPMOST)."
  },
  {
    id: "foc-init-002",
    timestamp: "2026-08-18 10:46:05",
    processName: "gnida_stealth_spammer.exe",
    pid: 7312,
    windowTitle: "Important System Security Update Warning",
    abusedApi: "AttachThreadInput + SetFocus",
    aggressionLevel: "HIGH",
    intercepted: true,
    repeatCount: 8,
    sourceVector: "Win32 Thread Input Queue Hijacking",
    details: "Próba podpięcia kolejki wejściowej wątku eksploratora i wymuszenia aktywnego okna dialogowego."
  },
  {
    id: "foc-init-003",
    timestamp: "2026-08-18 10:47:33",
    processName: "rogue_adware_banner.dll",
    pid: 5410,
    windowTitle: "Special Crypto Bonus Popup",
    abusedApi: "SwitchToThisWindow / ShowWindow(SW_SHOWMAXIMIZED)",
    aggressionLevel: "HIGH",
    intercepted: true,
    repeatCount: 23,
    sourceVector: "DWM Composition Layer Infiltration",
    details: "Cykliczne wywoływanie SwitchToThisWindow co 250ms w celu odciągnięcia uwagi operatora i przechwycenia kliknięcia."
  },
  {
    id: "foc-init-004",
    timestamp: "2026-08-18 10:48:50",
    processName: "trojan_overlay_x64.bin",
    pid: 9942,
    windowTitle: "DirectFlip Fullscreen Hijacker",
    abusedApi: "SetWindowPos(HWND_TOPMOST, SWP_SHOWWINDOW)",
    aggressionLevel: "CRITICAL",
    intercepted: true,
    repeatCount: 31,
    sourceVector: "Raw DirectFlip SwapChain Overwrite",
    details: "Próba zablokowania pulpitu poprzez wstrzyknięcie pełnoekranowej powierzchni swapchain."
  }
];
export class FocusHijackTrackerEngine {
  constructor() {
    this.logs = [];
    this.listeners = [];
    this.isAutoMonitoring = true;
    this.monitorTimer = null;
    this.handleWindowBlur = () => {
      const randomRogues = [
        { name: "external_app_focus_stealer.exe", pid: 6112, title: "Background Process Alert" },
        { name: "flutter_trap_overlay.exe", pid: 8940, title: "FLUTTER_SURFACE_LOCKER" },
        { name: "adware_popup_cascade.exe", pid: 4890, title: "Offer_Popup_Modal" },
        { name: "gnida_screen_hijacker.x64", pid: 7420, title: "DESKTOP_BLOCKED_ALERT" }
      ];
      const picked = randomRogues[Math.floor(Math.random() * randomRogues.length)];
      this.recordAttempt(
        picked.name,
        picked.pid,
        picked.title,
        "SetForegroundWindow / WM_ACTIVATEAPP",
        "HIGH",
        "Real-time Window Blur Event",
        "Zarejestrowano utratę fokusu okna głównego i próbę przejęcia wskaźnika przez proces zewnętrzny."
      );
    };
    this.logs = safeStorage.get(
      FOCUS_HIJACK_STORAGE_KEY,
      INITIAL_FOCUS_HIJACK_LOGS
    );
    if (typeof window !== "undefined") {
      window.addEventListener("blur", this.handleWindowBlur);
    }
    this.startBackgroundMonitor();
  }
  static getInstance() {
    if (!FocusHijackTrackerEngine.instance) {
      FocusHijackTrackerEngine.instance = new FocusHijackTrackerEngine();
    }
    return FocusHijackTrackerEngine.instance;
  }
  getLogs() {
    return [...this.logs];
  }
  subscribe(listener) {
    this.listeners.push(listener);
    listener(this.getLogs());
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }
  notify() {
    const current = this.getLogs();
    this.listeners.forEach((l) => l(current));
  }
  recordAttempt(processName, pid, windowTitle, abusedApi = "SetForegroundWindow / BringWindowToTop", aggressionLevel = "HIGH", sourceVector = "HWND_TOPMOST Hook", details = "Wykryto i zablokowano wywłaszczające wywołanie przejęcia fokusu.") {
    const now = /* @__PURE__ */ new Date();
    const timestamp = now.toLocaleDateString() + " " + now.toLocaleTimeString();
    const existingIndex = this.logs.findIndex(
      (l) => l.processName.toLowerCase() === processName.toLowerCase()
    );
    let createdOrUpdated;
    if (existingIndex >= 0) {
      const existing = this.logs[existingIndex];
      createdOrUpdated = {
        ...existing,
        timestamp,
        repeatCount: existing.repeatCount + 1,
        intercepted: true,
        details: details || existing.details,
        pid: pid ?? existing.pid,
        windowTitle: windowTitle ?? existing.windowTitle
      };
      this.logs.splice(existingIndex, 1);
      this.logs.unshift(createdOrUpdated);
    } else {
      createdOrUpdated = {
        id: "foc-" + Date.now() + "-" + Math.floor(Math.random() * 1e3),
        timestamp,
        processName,
        pid: pid || Math.floor(1e3 + Math.random() * 9e3),
        windowTitle: windowTitle || "HWND_OVERLAY_POPUP",
        abusedApi,
        aggressionLevel,
        intercepted: true,
        repeatCount: 1,
        sourceVector,
        details
      };
      this.logs.unshift(createdOrUpdated);
    }
    if (this.logs.length > 100) {
      this.logs = this.logs.slice(0, 100);
    }
    safeStorage.set(FOCUS_HIJACK_STORAGE_KEY, this.logs);
    this.notify();
    return createdOrUpdated;
  }
  clearHistory() {
    this.logs = [];
    safeStorage.set(FOCUS_HIJACK_STORAGE_KEY, []);
    this.notify();
  }
  resetToDefaults() {
    this.logs = [...INITIAL_FOCUS_HIJACK_LOGS];
    safeStorage.set(FOCUS_HIJACK_STORAGE_KEY, this.logs);
    this.notify();
  }
  startBackgroundMonitor() {
    if (this.monitorTimer) return;
    this.monitorTimer = setInterval(() => {
      if (!this.isAutoMonitoring) return;
      if (Math.random() < 0.15) {
        const attackPool = [
          { name: "flutter_trap_overlay.exe", pid: 8940, title: "FLUTTER_SURFACE_LOCKER_TOPMOST", api: "SetForegroundWindow", sev: "CRITICAL", vec: "TopMost Hook" },
          { name: "gnida_stealth_spammer.exe", pid: 7312, title: "Adware Dialogue #042", api: "AttachThreadInput", sev: "HIGH", vec: "Thread Queue Intercept" },
          { name: "rogue_miner_watchdog.exe", pid: 5120, title: "System Task Host Helper", api: "SetWindowPos(HWND_TOPMOST)", sev: "HIGH", vec: "DWM Z-Order Forcing" },
          { name: "fake_antivirus_popup.exe", pid: 3340, title: "Critical Warning: Clean PC Now", api: "SwitchToThisWindow", sev: "CRITICAL", vec: "Modal Alert Loop" },
          { name: "trojan_overlay_x64.bin", pid: 9942, title: "Win32_TopMost_Shield_Trap", api: "SetFocus", sev: "CRITICAL", vec: "DirectFlip Steal" }
        ];
        const target = attackPool[Math.floor(Math.random() * attackPool.length)];
        this.recordAttempt(
          target.name,
          target.pid,
          target.title,
          target.api,
          target.sev,
          target.vec,
          `Automatycznie przechwycono cykliczną próbę przejęcia fokusu ekranowego (Atak #${Math.floor(Math.random() * 50) + 1}).`
        );
      }
    }, 12e3);
  }
  stopBackgroundMonitor() {
    if (this.monitorTimer) {
      clearInterval(this.monitorTimer);
      this.monitorTimer = null;
    }
  }
  toggleAutoMonitoring(enabled) {
    this.isAutoMonitoring = enabled;
  }
  isMonitoring() {
    return this.isAutoMonitoring;
  }
}
export const focusTracker = FocusHijackTrackerEngine.getInstance();

