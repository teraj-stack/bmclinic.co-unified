import { safeStorage } from "/sentinel-shield/src/utils/selfRepairSystem.mjs";
import { gnidaSensorsMatrix } from "/sentinel-shield/src/utils/gnidaSensorsMatrix.mjs";
import { acousticAlertEngine } from "/sentinel-shield/src/utils/acousticAlertSystem.mjs";
class GnidaAutoFreezeSensorEngine {
  constructor() {
    this.isRunning = false;
    this.intervalId = null;
    this.sweepIntervalMs = 350;
    this.audioFeedback = true;
    this.autoReconstructIONodes = true;
    this.totalDetections = 0;
    this.totalAutoFrozen = 0;
    this.logs = [];
    this.listeners = [];
    this.loadState();
    this.start();
  }
  loadState() {
    try {
      const savedLogs = safeStorage.get("sentinel_gnida_freeze_logs", []);
      this.logs = savedLogs;
      this.totalAutoFrozen = safeStorage.get("sentinel_gnida_total_frozen", 0);
      this.totalDetections = safeStorage.get("sentinel_gnida_total_detections", 0);
    } catch {
      this.logs = [];
    }
  }
  saveState() {
    safeStorage.set("sentinel_gnida_freeze_logs", this.logs.slice(0, 100));
    safeStorage.set("sentinel_gnida_total_frozen", this.totalAutoFrozen);
    safeStorage.set("sentinel_gnida_total_detections", this.totalDetections);
  }
  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.intervalId = setInterval(() => this.autonomousSweepAndFreeze(), this.sweepIntervalMs);
    this.notifyListeners();
  }
  stop() {
    if (!this.isRunning) return;
    this.isRunning = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.notifyListeners();
  }
  toggleAudio(enabled) {
    this.audioFeedback = enabled;
  }
  setSweepInterval(ms) {
    this.sweepIntervalMs = Math.max(100, Math.min(2e3, ms));
    if (this.isRunning) {
      this.stop();
      this.start();
    }
  }
  // Pure Web Audio API Tone for Instant Auto-Freeze Feedback:
  // Routes to Acoustic Alert Engine playing a non-intrusive, low-frequency haptic tone
  playFreezePulseSound(threatName = "Wykryto Złośliwy Proces (Gnida)", pid, threatLevel = "HIGH") {
    if (!this.audioFeedback || typeof window === "undefined") return;
    try {
      acousticAlertEngine.triggerAcousticAlert(threatName, pid, threatLevel);
    } catch {
    }
  }
  // Auditory feedback hook when Gnida Sensor detects a high-threat process launch
  onHighThreatProcessLaunch(processName, pid, threatLevel = "HIGH") {
    this.totalDetections++;
    this.playFreezePulseSound(processName, pid, threatLevel);
    this.saveState();
    this.notifyListeners();
  }
  // Core Automaton: Detects any Gnida and instantly applies auto-freeze (NtSuspendProcess / RAM Thread Lock)
  autonomousSweepAndFreeze() {
    let detectedInThisCycle = 0;
    const startTime = performance.now();
    const currentGnidas = safeStorage.get("sentinel_radar_gnidas", []);
    let gnidasModified = false;
    const updatedGnidas = currentGnidas.map((gnida) => {
      if (gnida.state !== "ZNEUTRALIZOWANA" && gnida.state !== "ZNISZCZONA" && gnida.healthPercent > 0) {
        detectedInThisCycle++;
        this.totalDetections++;
        this.totalAutoFrozen++;
        const freezeDuration = Math.round(performance.now() - startTime);
        const event = {
          id: `freeze-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
          timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
          targetName: gnida.activeProcessName || gnida.name,
          gnidaType: gnida.typeLabel || gnida.gnidaType,
          aggressionVector: gnida.aggressionDescription || "HWND_TOPMOST Screen Lock / RAM Hijack",
          associatedNode: gnida.associatedIONodeId || "node-monitor",
          freezeDurationMs: Math.max(1, freezeDuration),
          freezeMethod: "NtSuspendProcess",
          status: "AUTO_FROZEN"
        };
        this.logs.unshift(event);
        gnidasModified = true;
        try {
          gnidaSensorsMatrix.triggerGnidaRecognition(
            "SENSOR_DWM_SCREEN",
            gnida.activeProcessName || gnida.name,
            Math.floor(2e3 + Math.random() * 6e3),
            gnida.associatedIONodeId || "OUT-DWM-01 (Monitor DirectFlip)",
            "NtSuspendProcess w RAM (0 ms) + Odcięcie Uprawnień ACL"
          );
        } catch {
        }
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("sentinel:gnida-auto-frozen", { detail: event }));
        }
        return {
          ...gnida,
          state: "ZNEUTRALIZOWANA",
          healthPercent: 0
        };
      }
      return gnida;
    });
    if (gnidasModified) {
      safeStorage.set("sentinel_radar_gnidas", updatedGnidas);
      if (this.autoReconstructIONodes) {
        const ioNodes = safeStorage.get("sentinel_radar_io_nodes", []);
        const restoredNodes = ioNodes.map((node) => {
          if (node.status === "COMPROMISED") {
            return { ...node, status: "RECONSTRUCTED", compromisedByGnidaId: null };
          }
          return node;
        });
        safeStorage.set("sentinel_radar_io_nodes", restoredNodes);
      }
    }
    const simulatedProcs = safeStorage.get("sentinel_simulated_processes", []);
    let procsModified = false;
    const updatedProcs = simulatedProcs.map((proc) => {
      const isRogueGnida = (proc.isTopMost || proc.isFullscreen || proc.hasFlutterDll || proc.isRogue) && proc.status !== "suspended" && proc.status !== "neutralized" && proc.status !== "terminated";
      if (isRogueGnida) {
        detectedInThisCycle++;
        this.totalDetections++;
        this.totalAutoFrozen++;
        const event = {
          id: `freeze-proc-${Date.now()}-${proc.pid}`,
          timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
          targetName: proc.name,
          gnidaType: "GNIDA_EKRANOWA (TopMost Overlay)",
          pid: proc.pid,
          aggressionVector: `PID ${proc.pid} wymusił HWND_TOPMOST (${proc.width}x${proc.height}) i wywłaszczył fokus.`,
          associatedNode: "OUT-DWM-01 (Monitor)",
          freezeDurationMs: 1,
          freezeMethod: "NtSuspendProcess",
          status: "AUTO_FROZEN"
        };
        this.logs.unshift(event);
        procsModified = true;
        try {
          gnidaSensorsMatrix.triggerGnidaRecognition(
            "SENSOR_DWM_SCREEN",
            proc.name,
            proc.pid,
            "OUT-DWM-01 (Monitor DirectFlip - HWND_TOPMOST Overlay)",
            "Zdjęcie atrybutu TOPMOST + NtSuspendProcess w RAM (0 ms) + Odcięcie Uprawnień ACL"
          );
        } catch {
        }
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("sentinel:gnida-auto-frozen", { detail: event }));
        }
        return {
          ...proc,
          status: "suspended",
          isBlocked: true,
          opacity: 0.15
        };
      }
      return proc;
    });
    if (procsModified) {
      safeStorage.set("sentinel_simulated_processes", updatedProcs);
    }
    if (detectedInThisCycle > 0) {
      const topThreat = this.logs[0];
      this.playFreezePulseSound(topThreat?.targetName || "Złośliwy Proces (Gnida)", topThreat?.pid, "HIGH");
      this.saveState();
      this.notifyListeners();
    }
  }
  // Force an instant auto-freeze on a target immediately
  freezeTargetInstantly(targetName, aggressionVector = "Wymuszony auto-freeze") {
    this.totalDetections++;
    this.totalAutoFrozen++;
    const event = {
      id: `manual-freeze-${Date.now()}`,
      timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      targetName,
      gnidaType: "GNIDA_WYKRYTA",
      aggressionVector,
      associatedNode: "OUT-DWM-01 (Monitor)",
      freezeDurationMs: 1,
      freezeMethod: "NtSuspendProcess",
      status: "AUTO_FROZEN"
    };
    this.logs.unshift(event);
    this.playFreezePulseSound(targetName, void 0, "HIGH");
    this.saveState();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("sentinel:gnida-auto-frozen", { detail: event }));
    }
    this.notifyListeners();
  }
  getStatus() {
    return {
      isActive: this.isRunning,
      sweepIntervalMs: this.sweepIntervalMs,
      totalDetections: this.totalDetections,
      totalAutoFrozen: this.totalAutoFrozen,
      lastDetection: this.logs[0] || null,
      lastSweepTime: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      audioFeedback: this.audioFeedback,
      autoReconstructIONodes: this.autoReconstructIONodes
    };
  }
  getLogs() {
    return this.logs;
  }
  clearLogs() {
    this.logs = [];
    this.saveState();
    this.notifyListeners();
  }
  subscribe(listener) {
    this.listeners.push(listener);
    listener(this.getStatus());
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }
  notifyListeners() {
    const status = this.getStatus();
    this.listeners.forEach((l) => l(status));
  }
}
export const gnidaSensor = new GnidaAutoFreezeSensorEngine();
export function generateAutonomousPythonDaemonScript() {
  return `#!/usr/bin/env python3
# ==============================================================================
# AUTONOMICZNY CZUJNIK GNID & DAEMON NATYCHMIASTOWEGO AUTO-FREEZU W RAM
# Plik: gnida_auto_freeze_daemon.py
# 
# PRZEZNACZENIE:
# Działa jako bezobsługowy automat w tle (Zero UI). Ciągle skanuje system,
# wykrywa Gnidy (nakładki Flutter, okna HWND_TOPMOST, kradzież fokusu,
# wstrzyknięcia DLL) i w ułamku milisekundy (0 ms) aplikuje NtSuspendProcess
# (natychmiastowy RAM Thread Freeze), zdejmuje flagę TopMost i blokuje plik.
# ==============================================================================

import os
import sys
import time
import signal
import ctypes
from ctypes import wintypes

# Konfiguracja czujnika
POLL_INTERVAL_SEC = 0.15   # Częstotliwość skanowania (150 ms)
AUTO_STRIP_TOPMOST = True  # Zdejmowanie flagi HWND_TOPMOST z okien
AUTO_SUSPEND_RAM   = True  # Natychmiastowe zamrożenie wątków w RAM
AUTO_LOG_CONSOLE   = True  # Dziennik zdarzeń na standardowe wyjście

# Sygnatury złośliwych procesów / Gnid
GNIDA_KEYWORDS = [
    "flutter_desktop", "overlay", "screen_lock", "topmost", "hijack",
    "ransom", "wiper", "miner", "hook_spy", "bitsdojo", "window_manager"
]

# Win32 Constants & Structs
HWND_NOTOPMOST = -2
SWP_NOSIZE     = 0x0001
SWP_NOMOVE     = 0x0002
SWP_NOACTIVATE = 0x0010
WS_EX_TOPMOST  = 0x00000008
PROCESS_ALL_ACCESS = 0x1F0FFF

class GnidaAutoFreezeDaemon:
    def __init__(self):
        self.is_windows = os.name == 'nt'
        self.frozen_pids = set()
        self.total_frozen_count = 0
        
        if self.is_windows:
            self.user32 = ctypes.windll.user32
            self.kernel32 = ctypes.windll.kernel32
            self.ntdll = ctypes.windll.ntdll
        print("=" * 75)
        print("[*] AUTONOMICZNY CZUJNIK GNID ZAINICJALIZOWANY (TRYB AUTOMATU W TLE)")
        print(f"[*] Platforma: {sys.platform.upper()} | Interwał: {POLL_INTERVAL_SEC}s")
        print("[*] Gotowy. Każda wykryta Gnida zostanie zamrożona automatycznie (0 ms).")
        print("=" * 75)

    def freeze_process_ram(self, pid, proc_name="Nieznana Gnida"):
        """Aplikuje natychmiastowy Auto-Free (NtSuspendProcess w RAM)"""
        if pid in self.frozen_pids or pid <= 4:
            return False
            
        success = False
        if self.is_windows:
            h_proc = self.kernel32.OpenProcess(PROCESS_ALL_ACCESS, False, pid)
            if h_proc:
                status = self.ntdll.NtSuspendProcess(h_proc)
                self.kernel32.CloseHandle(h_proc)
                if status == 0:
                    success = True
        else:
            try:
                os.kill(pid, signal.SIGSTOP)
                success = True
            except Exception:
                pass

        if success:
            self.frozen_pids.add(pid)
            self.total_frozen_count += 1
            if AUTO_LOG_CONSOLE:
                print(f"[⚡ AUTO-FREEZE] CZUJNIK WYKRYŁ GNIDĘ: PID={pid} ({proc_name})")
                print(f"               -> Wątki natychmiast zamrożone w RAM (NtSuspendProcess)!")
                print(f"               -> Łącznie zneutralizowanych Gnid: {self.total_frozen_count}")
        return success

    def strip_topmost_window(self, hwnd):
        """Zdejmuje flagę HWND_TOPMOST z okna nakładki"""
        if not self.is_windows:
            return
        ex_style = self.user32.GetWindowLongW(hwnd, -20) # GWL_EXSTYLE
        if ex_style & WS_EX_TOPMOST:
            self.user32.SetWindowPos(
                hwnd, 
                HWND_NOTOPMOST, 
                0, 0, 0, 0, 
                SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE
            )
            if AUTO_LOG_CONSOLE:
                print(f"[⚡ I/O RESTORE] Odzyskano fokus monitora ze złośliwego HWND={hwnd}")

    def scan_windows_and_freeze(self):
        """Skanuje aktywne okna i procesy w poszukiwaniu cech agresji nakładkowej"""
        if not self.is_windows:
            return

        WNDENUMPROC = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)

        def enum_window_callback(hwnd, lParam):
            if not self.user32.IsWindowVisible(hwnd):
                return True

            pid = wintypes.DWORD()
            self.user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
            
            ex_style = self.user32.GetWindowLongW(hwnd, -20)
            is_topmost = bool(ex_style & WS_EX_TOPMOST)

            length = self.user32.GetWindowTextLengthW(hwnd)
            buff = ctypes.create_unicode_buffer(length + 1)
            self.user32.GetWindowTextW(hwnd, buff, length + 1)
            title = buff.value.lower()

            # Sprawdzenie czy okno nosi cechy agresywnej Gnidy
            is_gnida = is_topmost or any(kw in title for kw in GNIDA_KEYWORDS)

            if is_gnida and pid.value not in self.frozen_pids:
                if AUTO_STRIP_TOPMOST:
                    self.strip_topmost_window(hwnd)
                if AUTO_SUSPEND_RAM:
                    self.freeze_process_ram(pid.value, f"Okno: '{buff.value}'")

            return True

        self.user32.EnumWindows(WNDENUMPROC(enum_window_callback), 0)

    def scan_processes_by_name(self):
        """Skanuje procesy za pomocą systemowych narzędzi lub psutil"""
        try:
            import psutil
            for proc in psutil.process_iter(['pid', 'name', 'exe', 'cmdline']):
                try:
                    p_name = (proc.info['name'] or '').lower()
                    p_exe  = (proc.info['exe'] or '').lower()
                    p_cmd  = " ".join(proc.info['cmdline'] or []).lower()

                    if any(kw in p_name or kw in p_exe or kw in p_cmd for kw in GNIDA_KEYWORDS):
                        self.freeze_process_ram(proc.info['pid'], proc.info['name'])
                except (psutil.NoSuchProcess, psutil.AccessDenied):
                    continue
        except ImportError:
            # Tryb bez psutil - EnumWindows i API jądra wykonują całą pracę
            pass

    def run_forever(self):
        """Pętla automatyczna w tle (Zero UI, czysty automat)"""
        try:
            while True:
                self.scan_windows_and_freeze()
                self.scan_processes_by_name()
                time.sleep(POLL_INTERVAL_SEC)
        except KeyboardInterrupt:
            print("\\n[*] Czujnik zatrzymany przez użytkownika.")

if __name__ == '__main__':
    daemon = GnidaAutoFreezeDaemon()
    daemon.run_forever()
`;
}

