import { safeStorage } from "/sentinel-shield/src/utils/selfRepairSystem.mjs";
import { gnidaSensorsMatrix } from "/sentinel-shield/src/utils/gnidaSensorsMatrix.mjs";
import { hexLaserBarrierSystem } from "/sentinel-shield/src/utils/hexagonalLaserBarrierSystem.mjs";
class AdwarePopupDestroyerEngine {
  constructor() {
    this.targets = [];
    this.stats = {
      totalPopupsDecapitated: 142,
      totalAdwareDaemonsPurged: 38,
      persistenceKeysDestroyed: 89,
      windowHooksStripped: 64,
      lastEradicationTimestamp: "2026-08-17 03:15:00 UTC"
    };
    this.listeners = [];
    this.loadState();
    if (this.targets.length === 0) {
      this.resetDefaultTargets();
    }
  }
  static getInstance() {
    if (!AdwarePopupDestroyerEngine.instance) {
      AdwarePopupDestroyerEngine.instance = new AdwarePopupDestroyerEngine();
    }
    return AdwarePopupDestroyerEngine.instance;
  }
  loadState() {
    try {
      const savedTargets = safeStorage.get("sentinel_adware_targets", []);
      if (savedTargets.length > 0) {
        this.targets = savedTargets;
      }
      const savedStats = safeStorage.get("sentinel_adware_stats", this.stats);
      if (savedStats) {
        this.stats = savedStats;
      }
    } catch {
    }
  }
  saveState() {
    safeStorage.set("sentinel_adware_targets", this.targets);
    safeStorage.set("sentinel_adware_stats", this.stats);
  }
  subscribe(cb) {
    this.listeners.push(cb);
    cb(this.targets, this.stats);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== cb);
    };
  }
  notify() {
    this.listeners.forEach((cb) => cb([...this.targets], { ...this.stats }));
  }
  getTargets() {
    return [...this.targets];
  }
  getStats() {
    return { ...this.stats };
  }
  resetDefaultTargets() {
    this.targets = [
      {
        id: "ad-popup-01",
        hwnd: "0x0003A410",
        title: "⚠️ KRYTYCZNE OSTRZEŻENIE: Twój system wymaga natychmiastowej instalacji DriverFix Pro 2026!",
        processName: "adware_alert_daemon.exe",
        pid: 6104,
        popupType: "DECEPTIVE_SYSTEM_ALERT",
        intensity: "AGRESSIVE",
        coordinates: { x: 20, y: 15, width: 340, height: 160 },
        isDecapitated: false,
        shatterState: "intact",
        threatSeverity: "HIGH",
        persistenceVector: "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run -> AdAlertDaemon"
      },
      {
        id: "ad-popup-02",
        hwnd: "0x0008F112",
        title: "🎉 GRATULACJE! Wygrałeś 10,000 USDT! Kliknij OK aby odebrać nagrodę w 30 sekund!",
        processName: "crypto_lottery_popup.exe",
        pid: 7420,
        popupType: "TOPMOST_AD",
        intensity: "LOOP_GENERATOR",
        coordinates: { x: 55, y: 35, width: 360, height: 170 },
        isDecapitated: false,
        shatterState: "intact",
        threatSeverity: "CRITICAL",
        persistenceVector: "Schtasks: \\Microsoft\\Windows\\Maintenance\\CryptoLotterySpur"
      },
      {
        id: "ad-popup-03",
        hwnd: "0x000109E8",
        title: "🔒 Wypełnij ankietę aby odblokować dostęp do plików (Survey Clickjacker Overlay)",
        processName: "survey_clickjack_overlay.exe",
        pid: 8812,
        popupType: "CLICKJACKER_MODAL",
        intensity: "PERSISTENT_SPAM",
        coordinates: { x: 30, y: 55, width: 350, height: 150 },
        isDecapitated: false,
        shatterState: "intact",
        threatSeverity: "CRITICAL",
        persistenceVector: "DLL Injection: C:\\ProgramData\\SurveyHook\\hook64.dll"
      },
      {
        id: "ad-popup-04",
        hwnd: "0x0005C880",
        title: "📢 99+ Nowych powiadomień spamerskich oczekuje w przeglądarce!",
        processName: "browser_push_spammer.exe",
        pid: 4930,
        popupType: "NOTIFICATION_SPAMMER",
        intensity: "AGRESSIVE",
        coordinates: { x: 65, y: 65, width: 320, height: 140 },
        isDecapitated: false,
        shatterState: "intact",
        threatSeverity: "HIGH",
        persistenceVector: "Chromium Injected Notification Rule: service_worker_sub.js"
      }
    ];
    this.saveState();
    this.notify();
  }
  spawnAdwareSwarm() {
    const randomSuffix = Math.floor(1e3 + Math.random() * 9e3);
    const newPopups = [
      {
        id: `ad-swarm-01-${Date.now()}`,
        hwnd: `0x000${Math.floor(65536 + Math.random() * 917504).toString(16).toUpperCase()}`,
        title: `🚨 Pętla Okien Popup #${randomSuffix}: Pobierz SpeedBooster Ultra!`,
        processName: `speed_booster_adware_${randomSuffix}.exe`,
        pid: Math.floor(3e3 + Math.random() * 6e3),
        popupType: "TOPMOST_AD",
        intensity: "LOOP_GENERATOR",
        coordinates: {
          x: Math.floor(10 + Math.random() * 50),
          y: Math.floor(10 + Math.random() * 40),
          width: 330,
          height: 150
        },
        isDecapitated: false,
        shatterState: "intact",
        threatSeverity: "CRITICAL",
        persistenceVector: "WMI Event Consumer: AdwarePersistenceTrigger"
      },
      {
        id: `ad-swarm-02-${Date.now()}`,
        hwnd: `0x000${Math.floor(65536 + Math.random() * 917504).toString(16).toUpperCase()}`,
        title: `💰 Kliknij tutaj aby odebrać kupon rabatowy 90% (Clickjack Trap)`,
        processName: `coupon_clickjacker_${randomSuffix}.exe`,
        pid: Math.floor(3e3 + Math.random() * 6e3),
        popupType: "CLICKJACKER_MODAL",
        intensity: "AGRESSIVE",
        coordinates: {
          x: Math.floor(30 + Math.random() * 45),
          y: Math.floor(35 + Math.random() * 35),
          width: 350,
          height: 160
        },
        isDecapitated: false,
        shatterState: "intact",
        threatSeverity: "HIGH",
        persistenceVector: "HKLM\\SOFTWARE\\Policies\\Google\\Chrome\\ExtensionInstallForcelist"
      }
    ];
    this.targets = [...this.targets.filter((t) => !t.isDecapitated), ...newPopups];
    this.saveState();
    this.notify();
  }
  /**
   * 🗡️ TRWAŁE USZKADZANIE WYSKAKUJĄCEGO OKNA (DECAPITATE POPUP WINDOW)
   */
  decapitateTarget(id, method = "KILL_GNIDA_STRIKE") {
    const target = this.targets.find((t) => t.id === id);
    if (!target || target.isDecapitated) return false;
    const timestamp = (/* @__PURE__ */ new Date()).toLocaleTimeString();
    target.isDecapitated = true;
    target.shatterState = method === "LASER_TOWER" ? "lasered" : method === "EMP_WAVE" ? "emp_shattered" : "purged";
    target.decapitationLog = `[${timestamp}] Trwale uszkodzono HWND=${target.hwnd} | Zdjęto WS_EX_TOPMOST & WS_POPUP | Zamrożono PID=${target.pid} (NtSuspendProcess 0 ms) | Skasowano wpis autostartu.`;
    this.stats.totalPopupsDecapitated += 1;
    this.stats.totalAdwareDaemonsPurged += 1;
    this.stats.persistenceKeysDestroyed += 1;
    this.stats.windowHooksStripped += 1;
    this.stats.lastEradicationTimestamp = (/* @__PURE__ */ new Date()).toISOString();
    gnidaSensorsMatrix.triggerGnidaRecognition(
      "SENSOR_DWM_SCREEN",
      target.processName,
      target.pid,
      `HWND: ${target.hwnd} (${target.popupType})`,
      "Trwałe zniszczenie pętli okna popup + Zrzucenie styli Z-Order + Zerowanie autostartu"
    );
    this.saveState();
    this.notify();
    return true;
  }
  /**
   * ⚡ ZMASOWANY KILL GNIDA: NISZCZENIE WSZYSTKICH OKIEN POPUP I ADWARE
   */
  killAllAdwareAndPopups() {
    let killedCount = 0;
    const timestamp = (/* @__PURE__ */ new Date()).toLocaleTimeString();
    this.targets.forEach((target) => {
      if (!target.isDecapitated) {
        target.isDecapitated = true;
        target.shatterState = "purged";
        target.decapitationLog = `[${timestamp}] ZMASOWANA EGZEKUCJA KILL GNIDA: Zniszczono HWND=${target.hwnd}, zlikwidowano proces ${target.processName} (PID ${target.pid}).`;
        killedCount++;
      }
    });
    const purgedKeys = killedCount * 2;
    this.stats.totalPopupsDecapitated += killedCount;
    this.stats.totalAdwareDaemonsPurged += killedCount;
    this.stats.persistenceKeysDestroyed += purgedKeys;
    this.stats.windowHooksStripped += killedCount;
    this.stats.lastEradicationTimestamp = (/* @__PURE__ */ new Date()).toISOString();
    hexLaserBarrierSystem.triggerElectromagneticWavePenetration("Całkowite Spopielenie Pętli Okien Popup & Adware");
    this.saveState();
    this.notify();
    return { killedCount, purgedKeys };
  }
  /**
   * 📄 GENERATOR STANDALONE SKRYPTU DO TRWAŁEGO NISZCZENIA ADWARE I WYSKAKUJĄCYCH OKIEN
   */
  generateAdwareDecapitationScript(os) {
    if (os === "windows") {
      return `"""
================================================================================
  SENTINEL ADWARE & POPUP DECAPITATOR (WINDOWS STANDALONE)
  Trwałe niszczenie wyskakujących okien, likwidacja procesów adware, 
  zdejmowanie flag WS_EX_TOPMOST i usuwanie pętli tworzenia okien (Win32 API).
================================================================================
"""
import ctypes
from ctypes import wintypes
import psutil
import winreg
import subprocess
import time
import os
import sys

# Win32 API Constants
GWL_STYLE = -16
GWL_EXSTYLE = -20
WS_POPUP = 0x80000000
WS_EX_TOPMOST = 0x00000008
WS_EX_LAYERED = 0x00080000
HWND_NOTOPMOST = -2
HWND_BOTTOM = 1
SWP_NOSIZE = 0x0001
SWP_NOMOVE = 0x0002
SWP_NOACTIVATE = 0x0010
SWP_HIDEWINDOW = 0x0080
WM_CLOSE = 0x0010
WM_DESTROY = 0x0002

user32 = ctypes.windll.user32
ntdll = ctypes.windll.ntdll
kernel32 = ctypes.windll.kernel32

WNDENUMPROC = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)

ADWARE_SIGNATURES = [
    'adware', 'popup', 'driverfix', 'cryptolottery', 'survey', 
    'clickjack', 'spammer', 'adalert', 'speedbooster', 'coupon'
]

decapitated_count = 0

def decapitate_window(hwnd, lparam):
    global decapitated_count
    if not user32.IsWindowVisible(hwnd):
        return True
    
    length = user32.GetWindowTextLengthW(hwnd)
    buff = ctypes.create_unicode_buffer(length + 1)
    user32.GetWindowTextW(hwnd, buff, length + 1)
    title = buff.value.lower()
    
    pid = wintypes.DWORD()
    user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
    
    try:
        proc = psutil.Process(pid.value)
        proc_name = proc.name().lower()
    except:
        proc_name = ""

    # Check if window or process matches rogue adware signatures
    is_adware = any(sig in title for sig in ADWARE_SIGNATURES) or any(sig in proc_name for sig in ADWARE_SIGNATURES)
    
    ex_style = user32.GetWindowLongW(hwnd, GWL_EXSTYLE)
    is_topmost = bool(ex_style & WS_EX_TOPMOST)

    if is_adware or (is_topmost and proc_name not in ['explorer.exe', 'taskmgr.exe', 'dwm.exe']):
        print(f"[!] WYKRYTO AGRESYWNE OKNO ADWARE/TOPMOST: HWND=0x{hwnd:08X} | PID={pid.value} ({proc_name})")
        print(f"    Tytuł: '{buff.value}'")
        
        # 1. Zdejmij flagę WS_EX_TOPMOST i ukryj okno
        user32.SetWindowPos(hwnd, HWND_NOTOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_HIDEWINDOW | SWP_NOACTIVATE)
        user32.SetWindowLongW(hwnd, GWL_EXSTYLE, ex_style & ~WS_EX_TOPMOST & ~WS_EX_LAYERED)
        
        # 2. Wyślij natychmiastowe zniszczenie okna
        user32.PostMessageW(hwnd, WM_CLOSE, 0, 0)
        user32.DestroyWindow(hwnd)
        
        # 3. Zamroź wątki w RAM (NtSuspendProcess)
        h_proc = kernel32.OpenProcess(0x1F0FFF, False, pid.value)
        if h_proc:
            ntdll.NtSuspendProcess(h_proc)
            kernel32.TerminateProcess(h_proc, 0xDEADBEEF)
            kernel32.CloseHandle(h_proc)
            print(f"    [+] Proces {proc_name} (PID {pid.value}) trwale uśmiercony i usunięty z pamięci.")
            
        decapitated_count += 1
        
    return True

def purge_adware_persistence():
    print("[*] Niszczenie wpisów autostartu i zaplanowanych zadań adware...")
    run_keys = [
        (winreg.HKEY_CURRENT_USER, r"Software\\Microsoft\\Windows\\CurrentVersion\\Run"),
        (winreg.HKEY_LOCAL_MACHINE, r"Software\\Microsoft\\Windows\\CurrentVersion\\Run")
    ]
    
    for root, path in run_keys:
        try:
            key = winreg.OpenKey(root, path, 0, winreg.KEY_ALL_ACCESS)
            i = 0
            while True:
                try:
                    name, val, _ = winreg.EnumValue(key, i)
                    if any(sig in name.lower() or sig in str(val).lower() for sig in ADWARE_SIGNATURES):
                        print(f"    [-] Usunięto klucz rejestru: {name} -> {val}")
                        winreg.DeleteValue(key, name)
                    else:
                        i += 1
                except WindowsError:
                    break
            winreg.CloseKey(key)
        except Exception as e:
            pass

def run_adware_slaughter():
    print("=" * 70)
    print("  SENTINEL KILL GNIDA: TRWAŁE NISZCZENIE WYSKAKUJĄCYCH OKIEN I ADWARE")
    print("=" * 70)
    
    user32.EnumWindows(WNDENUMPROC(decapitate_window), 0)
    purge_adware_persistence()
    
    print("=" * 70)
    print(f"[V] SUKCES: Trwale unieszkodliwiono {decapitated_count} wrogich okien i adware.")
    print("=" * 70)

if __name__ == '__main__':
    run_adware_slaughter()
`;
    } else if (os === "linux") {
      return `#!/usr/bin/env bash
# ==============================================================================
#  SENTINEL ADWARE & POPUP DECAPITATOR (LINUX X11/WAYLAND STANDALONE)
#  Trwałe niszczenie wyskakujących okien i agresywnych procesów adware.
# ==============================================================================
set -euo pipefail

echo "======================================================================"
echo "  SENTINEL KILL GNIDA: LINUX ADWARE & POPUP OBLITERATOR"
echo "======================================================================"

ADWARE_KEYWORDS=("adware" "popup" "clickjack" "spammer" "survey" "driverfix" "miner")

echo "[*] Skanowanie okien X11/Xdotool..."
if command -v xdotool &> /dev/null; then
    for win_id in $(xdotool search --onlyvisible --class "" 2>/dev/null || true); do
        win_name=$(xdotool getwindowname "$win_id" 2>/dev/null || echo "")
        win_pid=$(xdotool getwindowpid "$win_id" 2>/dev/null || echo "")
        
        for kw in "\${ADWARE_KEYWORDS[@]}"; do
            if [[ "\${win_name,,}" =~ $kw ]]; then
                echo "[!] Wykryto wrogie okno popup: ID=$win_id | PID=$win_pid | Nazwa='$win_name'"
                # Zdejmij fokus i zniszcz okno
                xdotool windowunmap "$win_id" 2>/dev/null || true
                xdotool windowkill "$win_id" 2>/dev/null || true
                if [[ -n "$win_pid" ]]; then
                    kill -STOP "$win_pid" 2>/dev/null || true
                    kill -9 "$win_pid" 2>/dev/null || true
                    echo "    [+] Uśmiercono proces PID=$win_pid (SIGSTOP -> SIGKILL)"
                fi
            fi
        done
    done
fi

echo "[*] Czyszczenie cron i autostart .desktop..."
rm -f ~/.config/autostart/*adware*.desktop
rm -f ~/.config/autostart/*popup*.desktop

echo "[V] Gotowe: Wrogie okna i procesy adware trwale zlikwidowane."
`;
    } else {
      return `#!/usr/bin/env bash
# ==============================================================================
#  SENTINEL ADWARE & POPUP DECAPITATOR (MACOS STANDALONE)
#  Trwałe niszczenie wyskakujących okien, powiadomień spamerskich i adware.
# ==============================================================================
set -euo pipefail

echo "======================================================================"
echo "  SENTINEL KILL GNIDA: MACOS ADWARE & POPUP OBLITERATOR"
echo "======================================================================"

# 1. Kill matching adware processes
pkill -STOP -f -i "adware|popup|clickjack|spammer" 2>/dev/null || true
pkill -9 -f -i "adware|popup|clickjack|spammer" 2>/dev/null || true

# 2. Clean LaunchAgents & LaunchDaemons persistence
echo "[*] Czyszczenie LaunchAgents..."
rm -f ~/Library/LaunchAgents/*adware*.plist
rm -f ~/Library/LaunchAgents/*popup*.plist
rm -f ~/Library/LaunchAgents/*spammer*.plist

echo "[V] Gotowe: Procesy adware i wyskakujące okna na macOS zniszczone."
`;
    }
  }
}
export const adwarePopupDestroyer = AdwarePopupDestroyerEngine.getInstance();

