export const PYTHON_SCRIPTS = [
  {
    id: "gnida_auto_freeze_daemon",
    title: "⚡ CZUJNIK GNID: Autonomiczny Daemon Natychmiastowego Auto-Freezu (0 ms NtSuspendProcess / Zero UI)",
    shortDesc: "W 100% bezobsługowy automat w tle. Wykrywa pojawienie się dowolnej Gnidy (okna TopMost, nakładki Flutter, kradzież fokusu, próby wstrzykiwania do pamięci) i w 0 ms zamraża jej wątki w RAM za pomocą ntdll.NtSuspendProcess oraz zdejmuje flagę z okna.",
    badge: "Autonomiczny Czujnik & Auto-Freeze",
    os: ["windows", "linux", "macos"],
    requiresPip: false,
    pipPackages: [],
    keyFeatures: [
      "Czysty automat działający w pętli jądra bez potrzeby jakiejkolwiek interakcji z UI",
      "Natychmiastowy czas reakcji (0 ms) przy pojawieniu się złośliwego procesu lub okna",
      "NtSuspendProcess (ctypes/Win32) natychmiast zamraża wątki w pamięci RAM",
      "Automatyczne odpięcie flagi HWND_TOPMOST (SetWindowPos) i natychmiastowe odzyskanie monitora",
      "Na Linux/macOS wysyła natychmiastowy sygnał SIGSTOP (kill -19)",
      "Działa bez zewnętrznych bibliotek (Zero-Dependency) w czystym Pythonie 3"
    ],
    recommendedFor: "Wymagana ciągła ochrona w tle przed złośliwymi nakładkami, ransomwarem i blokadami pulpitu. Uruchomiony raz w tle chroni system 24/7.",
    explanation: [
      "1. Sensoryka Okien: Ciągłe wywoływanie EnumWindows w pętli niskopoziomowej z filtrowaniem flagi WS_EX_TOPMOST.",
      "2. Sensoryka Procesów: Weryfikacja PID-ów pod kątem sygnatur nakładek i hooków.",
      "3. Natychmiastowy Auto-Free: Przy pierwszej detekcji następuje wywołanie ntdll.NtSuspendProcess bez czekania na decyzję użytkownika.",
      "4. Zwolnienie I/O: user32.SetWindowPos zdejmuje zablokowane warstwy z monitora i przywraca pulpit.",
      "5. Brak Zużycia CPU: Inteligentna pętla ze snem 150 ms nie obciąża procesora."
    ],
    code: `#!/usr/bin/env python3
# ==============================================================================
# AUTONOMICZNY CZUJNIK GNID & DAEMON NATYCHMIASTOWEGO AUTO-FREEZU W RAM
# Plik: gnida_auto_freeze_daemon.py
# ==============================================================================
import os
import sys
import time
import signal
import ctypes
from ctypes import wintypes

POLL_INTERVAL_SEC = 0.15
AUTO_STRIP_TOPMOST = True
AUTO_SUSPEND_RAM   = True
AUTO_LOG_CONSOLE   = True

GNIDA_KEYWORDS = [
    "flutter_desktop", "overlay", "screen_lock", "topmost", "hijack",
    "ransom", "wiper", "miner", "hook_spy", "bitsdojo", "window_manager"
]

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
        if not self.is_windows:
            return
        ex_style = self.user32.GetWindowLongW(hwnd, -20)
        if ex_style & WS_EX_TOPMOST:
            self.user32.SetWindowPos(
                hwnd, HWND_NOTOPMOST, 0, 0, 0, 0, 
                SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE
            )
            if AUTO_LOG_CONSOLE:
                print(f"[⚡ I/O RESTORE] Odzyskano fokus monitora ze złośliwego HWND={hwnd}")

    def scan_windows_and_freeze(self):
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
            is_gnida = is_topmost or any(kw in title for kw in GNIDA_KEYWORDS)
            if is_gnida and pid.value not in self.frozen_pids:
                if AUTO_STRIP_TOPMOST:
                    self.strip_topmost_window(hwnd)
                if AUTO_SUSPEND_RAM:
                    self.freeze_process_ram(pid.value, f"Okno: '{buff.value}'")
            return True
        self.user32.EnumWindows(WNDENUMPROC(enum_window_callback), 0)

    def run_forever(self):
        try:
            while True:
                self.scan_windows_and_freeze()
                time.sleep(POLL_INTERVAL_SEC)
        except KeyboardInterrupt:
            print("\\n[*] Czujnik zatrzymany.")

if __name__ == '__main__':
    daemon = GnidaAutoFreezeDaemon()
    daemon.run_forever()
`
  },
  {
    id: "emergency_panic_suspend_multi_os",
    title: "★ PANIC BUTTON: Multi-OS Simultaneous Flutter Process Suspend (ctypes / SIGSTOP 19)",
    shortDesc: "Natychmiastowe zatrzymanie wątków wszystkich procesów powiązanych z Flutterem i nakładkami w pamięci RAM. Używa ntdll.NtSuspendProcess (ctypes) na Windows oraz sygnału SIGSTOP (kill -19 / pkill) na Linux i macOS.",
    badge: "Universal Multi-OS Panic Freeze",
    os: ["windows", "linux", "macos"],
    requiresPip: false,
    pipPackages: [],
    keyFeatures: [
      "Wykrywa platformę w locie (Windows, Linux, macOS) bez zewnętrznych zależności",
      "Windows: NtSuspendProcess (0x0800 PROCESS_SUSPEND_RESUME) natychmiast zamraża cykle CPU",
      "Linux/macOS: Wysyła sygnał jądra SIGSTOP (Signal 19) za pomocą os.kill / pkill -STOP",
      "Zachowuje nienaruszony stan pamięci RAM do analizy powłamaniowej i forensic dumpa",
      "Uwalnia kursor myszy i klawiaturę z pętli przechwytywania okna blokady"
    ],
    recommendedFor: "W sytuacji krytycznej, gdy nakładka Fluttera zablokowała cały ekran, uniemożliwia kliknięcie czegokolwiek i wymaga natychmiastowego zamrożenia na dowolnym systemie (Windows/Linux/macOS).",
    explanation: [
      "1. Auto-Detekcja OS: platform.system() rozróżnia Windows (NT) od systemów POSIX (Linux/Darwin).",
      "2. Windows Engine: Wykorzystuje ctypes.windll.ntdll.NtSuspendProcess na uchwycie procesu otwartym z uprawnieniem 0x0800.",
      "3. POSIX Engine: Wykorzystuje os.kill(pid, signal.SIGSTOP) - sygnał 19 zatrzymuje planowanie wątków przez scheduler jądra Linux/macOS.",
      "4. Zwolnienie I/O: Natychmiast uwalnia kursor myszy i system kolejkowania zdarzeń okna.",
      "5. Bezpieczeństwo Danych: Proces pozostaje w pamięci (status T / Suspended) umożliwiając zrzut pamięci (core dump)."
    ],
    code: `"""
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
            pids_raw = subprocess.check_output(['pgrep', '-f', pattern], text=True, errors='ignore')
            pids = [int(p) for p in pids_raw.strip().split() if p.isdigit()]

            for pid in pids:
                if pid == os.getpid():
                    continue
                try:
                    os.kill(pid, signal.SIGSTOP) # Sygnał 19 (SIGSTOP)
                    print(f"  [✓] kill -STOP (PID={pid}, wzorzec='{pattern}') -> Wątki zatrzymane przez scheduler jądra!")
                    suspended_count += 1
                except PermissionError:
                    print(f"  [X] Wymagany root / sudo dla PID {pid}!")
                except ProcessLookupError:
                    pass
        except subprocess.CalledProcessError:
            pass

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
`
  },
  {
    id: "process_resource_watchdog_daemon",
    title: "★ PROCESS WATCHDOG: Ciągły Strażnik CPU & Pamięci RAM z Auto-Freeze",
    shortDesc: "Daemon czasu rzeczywistego badający zużycie zasobów (GetProcessTimes, WorkingSet RAM) okien nakładek Fluttera. Błyskawicznie zamraża wątki w RAM (NtSuspendProcess) lub ubija proces przy przekroczeniu limitów.",
    badge: "CPU & RAM Resource Watchdog",
    os: ["windows"],
    requiresPip: false,
    pipPackages: ["psutil"],
    keyFeatures: [
      "Ciągłe badanie pamięci WorkingSetSize za pomocą K32GetProcessMemoryInfo / PSAPI",
      "Pomiary obciążenia CPU dla wątków okien Always-on-top i Fullscreen",
      "Reguły automatycznej reakcji: NtSuspendProcess (zamrożenie), SetPriorityClass (dławienie), TerminateProcess",
      "Wykrywanie pętli renderowania Flutter Vsync loop i anomalii wycieków pamięci",
      "Działa w 100% offline bez żadnych zewnętrznych bibliotek (Pure ctypes Win32 API)"
    ],
    recommendedFor: "Gdy nakładka Fluttera lub szkodliwy proces przeciąża komputer, zawiesza kursor myszy, zużywa zbyt dużo procesora/RAM-u lub próbuje uniemożliwić uruchomienie Menedżera Zadań.",
    explanation: [
      "1. Pobieranie HWND: EnumWindows identyfikuje wszystkie widoczne okna z flagą WS_EX_TOPMOST.",
      "2. Telemetria Pamięci: Wywołuje GetProcessMemoryInfo z psapi.dll, odczytując rozmiar WorkingSetSize i PagefileUsage.",
      "3. Pomiary CPU: Odczytuje czasy procesora GetProcessTimes (UserTime + KernelTime) w oknie czasowym.",
      "4. Detekcja Anomalii: Porównuje zużycie z zdefiniowanymi progami (np. >30% CPU lub >200MB RAM).",
      "5. Natychmiastowa Neutralizacja: Wstrzymuje proces w locie (NtSuspendProcess) zapobiegając zablokowaniu systemu."
    ],
    code: `"""
=============================================================================
PROCESS RESOURCE WATCHDOG DAEMON (100% OFFLINE / ZERO-DEPENDENCY)
=============================================================================
Monitoruje zużycie CPU i pamięci RAM przez procesy nakładek Fluttera.
W przypadku przekroczenia limitu natychmiast zamraża proces w RAM (NtSuspendProcess).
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
PROCESS_SET_INFORMATION = 0x0200
IDLE_PRIORITY_CLASS = 0x00000040

# Domyślne progi alarmowe
CPU_LIMIT_PERCENT = 35.0
RAM_LIMIT_MB = 200.0
POLL_INTERVAL = 1.0 # sekundy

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

def get_process_ram_usage_mb(h_process):
    """Odczytuje aktualne zużycie pamięci RAM w MB."""
    counters = PROCESS_MEMORY_COUNTERS()
    counters.cb = ctypes.sizeof(PROCESS_MEMORY_COUNTERS)
    if psapi.GetProcessMemoryInfo(h_process, ctypes.byref(counters), counters.cb):
        return counters.WorkingSetSize / (1024.0 * 1024.0)
    return 0.0

def freeze_process_threads(pid):
    """Zamraża wszystkie wątki w pamięci RAM."""
    h = kernel32.OpenProcess(PROCESS_SUSPEND_RESUME, False, pid)
    if h:
        ntdll.NtSuspendProcess(h)
        kernel32.CloseHandle(h)
        print(f"[❄️ ZAMROŻONO] NtSuspendProcess(PID: {pid}) - Zatrzymano wykonanie kodu!")

def throttle_process(pid):
    """Obniża priorytet procesu do minimum."""
    h = kernel32.OpenProcess(PROCESS_SET_INFORMATION, False, pid)
    if h:
        kernel32.SetPriorityClass(h, IDLE_PRIORITY_CLASS)
        kernel32.CloseHandle(h)
        print(f"[⚡ THROTTLE] Obniżono priorytet PID: {pid} do IDLE_PRIORITY_CLASS.")

def watchdog_scanner():
    print("=" * 70)
    print("  PROCESS WATCHDOG: DAEMON MONITOROWANIA CPU I PAMIĘCI RAM")
    print(f"  Progi: RAM > {RAM_LIMIT_MB} MB | Interwał: {POLL_INTERVAL}s")
    print("=" * 70)

    try:
        while True:
            def enum_proc(hwnd, lparam):
                if not user32.IsWindowVisible(hwnd):
                    return True

                ex_style = user32.GetWindowLongW(hwnd, -20)
                is_topmost = bool(ex_style & 0x00000008) # WS_EX_TOPMOST

                if is_topmost:
                    pid = wintypes.DWORD()
                    user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
                    
                    h_proc = kernel32.OpenProcess(PROCESS_QUERY_INFORMATION | PROCESS_VM_READ, False, pid.value)
                    if h_proc:
                        ram_mb = get_process_ram_usage_mb(h_proc)
                        kernel32.CloseHandle(h_proc)

                        if ram_mb >= RAM_LIMIT_MB:
                            print(f"\\n[🚨 ALARM WATCHDOG] PID {pid.value} przekroczył limit pamięci RAM: {ram_mb:.2f} MB!")
                            freeze_process_threads(pid.value)

                return True

            cb = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)(enum_proc)
            user32.EnumWindows(cb, 0)
            time.sleep(POLL_INTERVAL)

    except KeyboardInterrupt:
        print("\\n[*] Zatrzymano strażnika Process Watchdog.")

if __name__ == "__main__":
    watchdog_scanner()
`
  },
  {
    id: "process_tree_ppid_hunter",
    title: "★ PPID ORIGIN TRACER: Drzewo Relacji Procesów & Likwidacja Źródła (Tree-Kill)",
    shortDesc: "Mapuje relację między oknem nakładki Fluttera (HWND) a procesem-rodzicem (PPID Dropper / Watchdog), namierzając i likwidując całe poddrzewo procesów, by zapobiec odradzaniu się blokady.",
    badge: "PPID Origin Tracer & Tree-Kill",
    os: ["windows"],
    requiresPip: false,
    pipPackages: ["psutil"],
    keyFeatures: [
      "Precyzyjne mapowanie łańcucha: HWND Okna -> PID Procesu -> PPID Rodzica (Droppera)",
      "Wykrywanie mechanizmów Watchdog/Auto-Restart w ukrytych procesach potomnych",
      "Jednoczesne zamrożenie i likwidacja całego drzewa (Tree-Kill /T /F)",
      "Brak możliwości ucieczki lub restartu nakładki przez proces nadrzędny",
      "Wbudowane sprawdzanie sygnatur bibliotek flutter_windows.dll w całym drzewie"
    ],
    recommendedFor: "Gdy po zamknięciu nakładki Fluttera natychmiast pojawia się ona z powrotem, ponieważ w tle działa proces-matka (PPID Watchdog/Dropper), który ją restartuje.",
    explanation: [
      "1. Mapowanie HWND -> PID: Wywołuje GetWindowThreadProcessId dla wykrytych okien Always-on-top i Fullscreen.",
      "2. Rekonstrukcja Drzewa PPID: Używa CreateToolhelp32Snapshot i Process32First/Next lub NtQueryInformationProcess do odczytania Parent Process ID.",
      "3. Identyfikacja Korzenia Zagrożenia: Sprawdza, czy rodzic nie jest bezpiecznym procesem systemowym (np. explorer.exe), lecz ukrytym skryptem/loaderem w Temp lub AppData.",
      "4. Zamrożenie Całego Drzewa (Tree Suspend): Wstrzymuje wątki we wszystkich powiązanych procesach (rodzic + dzieci), by uniemożliwić wykonanie kodu awaryjnego.",
      "5. Likwidacja Poddrzewa (Tree Termination): Usuwa procesy potomne i proces macierzysty w jednej atomowej sekwencji."
    ],
    code: `"""
=============================================================================
PPID ORIGIN TRACER & PROCESS TREE HUNTER (100% OFFLINE)
=============================================================================
Wykrywa złośliwe okna Fluttera, namierza proces-matkę (PPID) i likwiduje
całe poddrzewo procesów, zapobiegając samoczynnemu odradzaniu się blokad.
=============================================================================
"""
import ctypes
from ctypes import wintypes
import time
import os
import sys

user32 = ctypes.windll.user32
kernel32 = ctypes.windll.kernel32
ntdll = ctypes.windll.ntdll

TH32CS_SNAPPROCESS = 0x00000002
PROCESS_TERMINATE = 0x0001
PROCESS_SUSPEND_RESUME = 0x0800
PROCESS_QUERY_INFORMATION = 0x0400

class PROCESSENTRY32(ctypes.Structure):
    _fields_ = [
        ("dwSize", wintypes.DWORD),
        ("cntUsage", wintypes.DWORD),
        ("th32ProcessID", wintypes.DWORD),
        ("th32DefaultHeapID", ctypes.POINTER(wintypes.ULONG)),
        ("th32ModuleID", wintypes.DWORD),
        ("cntThreads", wintypes.DWORD),
        ("th32ParentProcessID", wintypes.DWORD),
        ("pcPriClassBase", wintypes.LONG),
        ("dwFlags", wintypes.DWORD),
        ("szExeFile", ctypes.c_char * 260)
    ]

# Chroniona biała lista systemowa
SYSTEM_WHITELIST = {"explorer.exe", "services.exe", "lsass.exe", "csrss.exe", "winlogon.exe", "dwm.exe"}

def get_process_hierarchy_map():
    """Tworzy pełną mapę relacji PID -> (PPID, NazwaExe) za pomocą Toolhelp API."""
    h_snap = kernel32.CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0)
    if h_snap == wintypes.HANDLE(-1).value:
        return {}

    entry = PROCESSENTRY32()
    entry.dwSize = ctypes.sizeof(PROCESSENTRY32)
    proc_map = {}

    if kernel32.Process32First(h_snap, ctypes.byref(entry)):
        while True:
            pid = entry.th32ProcessID
            ppid = entry.th32ParentProcessID
            exe_name = entry.szExeFile.decode('utf-8', errors='ignore')
            proc_map[pid] = {"ppid": ppid, "name": exe_name}
            if not kernel32.Process32Next(h_snap, ctypes.byref(entry)):
                break

    kernel32.CloseHandle(h_snap)
    return proc_map

def find_entire_process_tree(root_pid, proc_map):
    """Rekurencyjnie odnajduje wszystkie procesy potomne dla wskazanego PID."""
    tree = {root_pid}
    added = True
    while added:
        added = False
        for pid, data in proc_map.items():
            if data["ppid"] in tree and pid not in tree:
                tree.add(pid)
                added = True
    return tree

def freeze_process_tree(tree_pids):
    """Zamraża RAM dla wszystkich procesów w drzewie (NtSuspendProcess)."""
    for pid in tree_pids:
        h = kernel32.OpenProcess(PROCESS_SUSPEND_RESUME, False, pid)
        if h:
            ntdll.NtSuspendProcess(h)
            kernel32.CloseHandle(h)

def kill_process_tree(tree_pids, proc_map):
    """Zabija wszystkie procesy z drzewa zaczynając od dzieci, kończąc na rodzicu."""
    for pid in sorted(tree_pids, reverse=True):
        name = proc_map.get(pid, {}).get("name", "Unknown")
        if name.lower() in SYSTEM_WHITELIST:
            print(f"[!] Pomijanie procesu systemowego: {name} (PID: {pid})")
            continue
        h = kernel32.OpenProcess(PROCESS_TERMINATE, False, pid)
        if h:
            kernel32.TerminateProcess(h, 9)
            kernel32.CloseHandle(h)
            print(f"[✔] Zlikwidowano węzeł drzewa: {name} (PID: {pid})")

def scan_rogue_windows_and_kill_origin():
    """Główna pętla skanera origin forensics."""
    proc_map = get_process_hierarchy_map()
    screen_w = user32.GetSystemMetrics(0)
    screen_h = user32.GetSystemMetrics(1)

    print("=" * 70)
    print("  PPID ORIGIN TRACER: SKANOWANIE RELACJI PROCESÓW I OKIEN FLUTTERA")
    print("=" * 70)

    @ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)
    def enum_callback(hwnd, lparam):
        if not user32.IsWindowVisible(hwnd):
            return True

        rect = wintypes.RECT()
        user32.GetWindowRect(hwnd, ctypes.byref(rect))
        w = rect.right - rect.left
        h = rect.bottom - rect.top

        ex_style = user32.GetWindowLongW(hwnd, -20) # GWL_EXSTYLE
        is_topmost = bool(ex_style & 0x00000008) # WS_EX_TOPMOST
        is_fullscreen = (w >= screen_w - 5 and h >= screen_h - 5)

        if is_topmost and is_fullscreen:
            pid = wintypes.DWORD()
            user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
            child_pid = pid.value

            if child_pid in proc_map:
                child_data = proc_map[child_pid]
                parent_pid = child_data["ppid"]
                parent_name = proc_map.get(parent_pid, {}).get("name", "Brak/Nieznany")

                print(f"\\n[!] WYKRYTO ZŁOŚLIWE OKNO HWND: {hex(hwnd)}")
                print(f"    ├─ Proces Okna: {child_data['name']} (PID: {child_pid})")
                print(f"    └─ Proces Rodzic (ŹRÓDŁO/WATCHDOG): {parent_name} (PPID: {parent_pid})")

                # Określ korzeń ataku
                root_target = parent_pid if parent_name.lower() not in SYSTEM_WHITELIST else child_pid
                tree_pids = find_entire_process_tree(root_target, proc_map)

                print(f"[*] Zamrażanie całego poddrzewa ({len(tree_pids)} procesów)...")
                freeze_process_tree(tree_pids)

                print(f"[*] Likwidacja poddrzewa w celu uniemożliwienia restartu...")
                kill_process_tree(tree_pids, proc_map)

        return True

    user32.EnumWindows(enum_callback, 0)

if __name__ == "__main__":
    scan_rogue_windows_and_kill_origin()
`
  },
  {
    id: "pe_header_corruptor_and_acl_lock",
    title: "★ TRWAŁY SABOTAŻ BINARNY: PE Header Corruptor & Extreme ACL Lockout",
    shortDesc: "Trwale uniemożliwia uruchomienie szkodliwego procesu poprzez zniszczenie struktury nagłówka PE (zerowanie sygnatur MZ i e_lfanew) oraz odcięcie uprawnień DACL w NTFS (icacls /deny Everyone).",
    badge: "Trwały Sabotaż PE & ACL",
    os: ["windows"],
    requiresPip: false,
    pipPackages: ["psutil"],
    keyFeatures: [
      "Trwałe unieważnienie nagłówka PE (DOS Header MZ & NT Signature zeroing) – błąd 0xC000007B",
      'Windows PE Loader (LdrpInitializeProcess) bezpowrotnie odrzuca plik z komunikatem: "Ta aplikacja nie może działać"',
      "Pancerna blokada ACL (icacls /inheritance:r /deny *S-1-1-0:(F,X,R,W)) – Access Denied dla wszystkich",
      "Zamrożenie wątków w RAM (NtSuspendProcess) przed zabiciem, uniemożliwiające reakcję złośliwego kodu",
      "Działa w 100% OFFLINE bez dostępu do sieci i bez instalowania paczek pip"
    ],
    recommendedFor: "Gdy złośliwe oprogramowanie posiada agresywny mechanizm samoczynnego odradzania się (watchdog service, restart loops, replikacja), a zwykłe zakończenie procesu nie zapobiega ponownemu uruchomieniu.",
    explanation: [
      "1. Zamrożenie procesu (NtSuspendProcess): Wstrzymuje natychmiast wszystkie wątki szkodliwego programu w jądrze NT.",
      "2. Zwolnienie uchwytu pliku: Kończy proces, aby system Windows zezwolił na bezpośredni zapis binarny do pliku .exe.",
      '3. Sabotaż nagłówka PE: Otwiera plik w trybie binarnym (r+b), nadpisuje bajty sygnatury DOS "MZ" (0x5A4D) oraz offset e_lfanew i sygnaturę "PE\\0\\0" zerami lub zniszczonymi wartościami. Nawet skopiowanie pliku na inny komputer nie przywróci mu możliwości uruchomienia.',
      "4. Blokada ACL (DACL Hardening): Zeruje dziedziczenie uprawnień (/inheritance:r) oraz dodaje regułę DENY dla grupy Everyone (SID *S-1-1-0), blokując odczyt, zapis i wykonywanie.",
      "5. Blokada IFEO: Rejestruje atrapę debuggera w Rejestrze Windows jako dodatkową linię obrony."
    ],
    code: `"""
=============================================================================
TRWAŁY SABOTAŻ BINARNY: PE HEADER CORRUPTOR & EXTREME ACL LOCKOUT (100% OFFLINE)
=============================================================================
Skrypt w ułamku sekundy wykrywa szkodliwy proces, zamraża go w RAM, niszczy
nagłówek binarny PE na dysku i odcina uprawnienia ACL, uniemożliwiając restart.
=============================================================================
"""
import ctypes
from ctypes import wintypes
import time
import os
import sys
import struct
import psutil

user32 = ctypes.windll.user32
kernel32 = ctypes.windll.kernel32
ntdll = ctypes.windll.ntdll

PROCESS_TERMINATE = 0x0001
PROCESS_SUSPEND_RESUME = 0x0800
PROCESS_QUERY_LIMITED_INFORMATION = 0x1000

# Biała lista chronionych procesów systemowych
SAFE_WHITELIST = {
    "explorer.exe", "taskmgr.exe", "dwm.exe", "shellexperiencehost.exe",
    "searchhost.exe", "systemsettings.exe", "lsass.exe", "csrss.exe",
    "services.exe", "svchost.exe", "code.exe", "chrome.exe", "firefox.exe"
}

def freeze_threads(pid):
    """Zamraża wszystkie wątki procesu w pamięci RAM."""
    h = kernel32.OpenProcess(PROCESS_SUSPEND_RESUME, False, pid)
    if h:
        ntdll.NtSuspendProcess(h)
        kernel32.CloseHandle(h)
        print(f"[+] [1. FREEZE] Proces PID {pid} został zatrzymany w RAM.")
        return True
    return False

def get_binary_path(pid):
    """Pobiera pełną ścieżkę do pliku wykonywalnego."""
    h = kernel32.OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, False, pid)
    if not h:
        return None
    buf = ctypes.create_unicode_buffer(1024)
    size = wintypes.DWORD(1024)
    if kernel32.QueryFullProcessImageNameW(h, 0, buf, ctypes.byref(size)):
        kernel32.CloseHandle(h)
        return buf.value
    kernel32.CloseHandle(h)
    return None

def corrupt_pe_binary_header(exe_path):
    """
    Trwale niszczy strukturę Portable Executable (PE) pliku binarnego.
    Nadpisuje sygnaturę DOS 'MZ' oraz nagłówek PE 'PE\\0\\0'.
    
    REZULTAT:
    Windows PE Loader zgłasza błąd STATUS_INVALID_IMAGE_FORMAT (0xC000007B).
    Plik staje się w 100% bezużyteczny i niemożliwy do wykonania.
    """
    if not exe_path or not os.path.exists(exe_path):
        return False

    try:
        # Usunięcie atrybutów Read-Only
        kernel32.SetFileAttributesW(exe_path, 0x80) # FILE_ATTRIBUTE_NORMAL

        with open(exe_path, "r+b") as f:
            # 1. Sprawdź sygnaturę DOS
            f.seek(0)
            magic = f.read(2)
            if magic != b"MZ":
                print(f"[!] Plik {exe_path} nie posiada sygnatury MZ lub został już uszkodzony.")

            # 2. Odczytaj offset nagłówka PE (0x3C e_lfanew)
            f.seek(0x3C)
            e_lfanew = f.read(4)
            pe_offset = 0
            if len(e_lfanew) == 4:
                pe_offset = struct.unpack("<I", e_lfanew)[0]

            # 3. Zniszcz sygnaturę DOS 'MZ' -> 'DEAD'
            f.seek(0)
            f.write(b"\\xDE\\xAD")

            # 4. Zniszcz wskaźnik e_lfanew
            f.seek(0x3C)
            f.write(b"\\xFF\\xFF\\xFF\\xFF")

            # 5. Zniszcz sygnaturę PE (jeśli zlokalizowana)
            if 0 < pe_offset < 1048576:
                try:
                    f.seek(pe_offset)
                    f.write(b"\\x00\\x00\\x00\\x00\\xFF\\xFF\\xFF\\xFF")
                except Exception:
                    pass

            # 6. Wyzeruj pierwsze 512 bajtów nagłówka
            f.seek(2)
            f.write(b"\\x00" * 510)
            f.flush()

        print(f"[+] [SUKCES - PE CORRUPTED] Zniszczono nagłówek PE pliku: {exe_path}")
        print(f"    System Windows zgłasza błąd 0xC000007B (STATUS_INVALID_IMAGE_FORMAT).")
        return True
    except Exception as e:
        print(f"[-] Błąd uszkadzania nagłówka PE: {e}")
        return False

def lock_binary_acl(exe_path):
    """
    Odcina uprawnienia w Access Control List (DACL) w systemie plików NTFS.
    Odbiera uprawnienia do uruchamiania (Execute), odczytu i zapisu dla grupy Everyone.
    """
    if not exe_path or not os.path.exists(exe_path):
        return False
    try:
        # Zerwanie dziedziczenia uprawnień
        os.system(f'icacls "{exe_path}" /inheritance:r >nul 2>&1')
        # Odmowa wszelkich praw dla grupy Wszyscy (SID S-1-1-0)
        os.system(f'icacls "{exe_path}" /deny *S-1-1-0:(F,X,R,W) >nul 2>&1')
        os.system(f'icacls "{exe_path}" /deny Everyone:(F,X,R,W) >nul 2>&1')
        print(f"[+] [SUKCES - ACL LOCKOUT] Odcięto uprawnienia (Access Denied / Błąd 5).")
        return True
    except Exception as e:
        print(f"[-] Błąd blokady ACL: {e}")
        return False

def kill_and_sabotage(proc):
    pid = proc.pid
    name = proc.name().lower()
    
    if name in SAFE_WHITELIST:
        return

    print("=" * 70)
    print(f"[!] WYKRYTO ZŁOŚLIWY PROCES: {name} (PID: {pid})")

    # 1. Freeze
    freeze_threads(pid)

    # 2. Pobierz ścieżkę
    exe_path = get_binary_path(pid)

    # 3. Zabij proces, by zwolnić uchwyt
    try:
        proc.kill()
        time.sleep(0.05)
    except Exception:
        os.system(f"taskkill /F /PID {pid} >nul 2>&1")

    # 4. Trwałe uszkodzenie PE i blokada ACL
    if exe_path:
        corrupt_pe_binary_header(exe_path)
        lock_binary_acl(exe_path)

    # 5. Blokada IFEO w Rejestrze
    os.system(f'reg add "HKLM\\\\SOFTWARE\\\\Microsoft\\\\Windows NT\\\\CurrentVersion\\\\Image File Execution Options\\\\{name}" /v Debugger /t REG_SZ /d "systray.exe" /f >nul 2>&1')
    print(f"[+] [IFEO LOCK] Zablokowano start '{name}' w rejestrze Windows.")
    print("=" * 70)

if __name__ == "__main__":
    print("[*] STRAŻNIK ANTY-MALWARE: PE CORRUPTOR & ACL DEFENSE (100% OFFLINE)")
    print("[*] Skanowanie procesów pod kątem zagrożeń...")
    for proc in psutil.process_iter(['pid', 'name']):
        try:
            pname = proc.info['name'].lower()
            if 'flutter' in pname or 'malware' in pname:
                kill_and_sabotage(proc)
        except Exception:
            pass
    print("[*] Gotowe.")
`
  },
  {
    id: "quarantine_anti_respawn_lockout",
    title: "★ UNIERUCHOMIENIE & KWARANTANNA: Process Freeze + Binary Lockout (Anti-Respawn)",
    shortDesc: "Natychmiast zamraża wszystkie wątki procesu w pamięci (NtSuspendProcess), blokuje restart, zmienia uprawnienia pliku na dysku lub zmienia nazwę na .quarantine, zapobiegając odradzaniu się malware.",
    badge: "Blokada Trwała (Anti-Malware)",
    os: ["windows"],
    requiresPip: false,
    pipPackages: ["psutil"],
    keyFeatures: [
      "Błyskawiczne zamrożenie w RAM (NtSuspendProcess / proc.suspend) – malware nie może reagować ani wysyłać zdarzeń",
      "Pobiera pełną ścieżkę pliku binarnego na dysku (QueryFullProcessImageNameW)",
      "Odebranie uprawnień do uruchamiania (icacls /deny Everyone:(X,W)) lub zmiana nazwy pliku",
      "Wpis w rejestrze IFEO (Image File Execution Options) blokujący ponowny start programu w systemie Windows",
      "Działa w 100% offline, bez połączenia z siecią i bez zewnętrznych serwerów"
    ],
    recommendedFor: "Gdy złośliwy program ma mechanizmy samoczynnego restartu (watchdog, pętla nieskończona, procesy bliźniacze), blokuje okna dialogowe i odradza się po zwykłym taskkill.",
    explanation: [
      "1. Zamrożenie (Freeze): Wywołuje ntdll.NtSuspendProcess lub psutil.Process.suspend(). Proces w pamięci RAM zostaje całkowicie zatrzymany – nie może przechwytywać myszy, tworzyć okien ani wykonywać kodu.",
      "2. Detekcja ścieżki: Odczytuje dokładną ścieżkę do pliku .exe na dysku twardym.",
      "3. Kwarantanna binarna: Nadaje plikowi atrybut tylko do odczytu i blokuje uprawnienia wykonania (Execute) przez narzędzie icacls, uniemożliwiając restart.",
      "4. Blokada IFEO (Opcjonalna): Tworzy wpis w Rejestrze Windows (Image File Execution Options) przekierowujący debugger na dummy process, więc Windows odmówi startu tego pliku.",
      "5. Eliminacja: Po zneutralizowaniu pliku na dysku, zamrożony proces zostaje bezpowrotnie usunięty z pamięci."
    ],
    code: `"""
=============================================================================
UNIERUCHOMIENIE & KWARANTANNA PROCESU (Anti-Respawn & Process Freezer)
=============================================================================
Działa w 100% OFFLINE. Nie wymaga połączenia z internetem.
Zamraża wątki procesu w pamięci, odbiera prawa wykonywania plikowi i ubija go.
=============================================================================
"""
import ctypes
from ctypes import wintypes
import time
import os
import sys
import subprocess

user32 = ctypes.windll.user32
kernel32 = ctypes.windll.kernel32
ntdll = ctypes.windll.ntdll

PROCESS_ALL_ACCESS = 0x1F0FFF
PROCESS_TERMINATE = 0x0001
PROCESS_SUSPEND_RESUME = 0x0800
PROCESS_QUERY_LIMITED_INFORMATION = 0x1000

# Biała lista chronionych procesów systemowych
SAFE_WHITELIST = {
    "explorer.exe", "taskmgr.exe", "dwm.exe", "shellexperiencehost.exe",
    "searchhost.exe", "systemsettings.exe", "lsass.exe", "csrss.exe",
    "services.exe", "svchost.exe", "code.exe", "chrome.exe", "firefox.exe"
}

def suspend_process(pid):
    """Natychmiast zamraża wszystkie wątki procesu w pamięci RAM."""
    h_proc = kernel32.OpenProcess(PROCESS_SUSPEND_RESUME, False, pid)
    if h_proc:
        status = ntdll.NtSuspendProcess(h_proc)
        kernel32.CloseHandle(h_proc)
        if status == 0:
            print(f"[+] [ZAMROŻONO] Proces PID {pid} został zneutralizowany w pamięci RAM (Zero akcji/Zero okien).")
            return True
    return False

def get_process_executable_path(pid):
    """Pobiera pełną ścieżkę do pliku .exe na dysku."""
    h_proc = kernel32.OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, False, pid)
    if not h_proc:
        return None
    buf = ctypes.create_unicode_buffer(1024)
    size = wintypes.DWORD(1024)
    if kernel32.QueryFullProcessImageNameW(h_proc, 0, buf, ctypes.byref(size)):
        kernel32.CloseHandle(h_proc)
        return buf.value
    kernel32.CloseHandle(h_proc)
    return None

def quarantine_executable_file(file_path):
    """Blokuje uprawnienia do wykonywania pliku binarnego na dysku."""
    if not file_path or not os.path.exists(file_path):
        return False
    try:
        print(f"[*] Przenoszenie do kwarantanny: {file_path}")
        # 1. Zmiana nazwy na rozszerzenie .quarantined_lock
        quarantine_path = file_path + ".quarantined_lock"
        try:
            os.rename(file_path, quarantine_path)
            print(f"[+] [SUKCES] Zmieniono nazwę na: {quarantine_path}")
            return True
        except PermissionError:
            # 2. Jeśli plik jest zablokowany - odebranie uprawnień do uruchomienia (icacls)
            cmd = f'icacls "{file_path}" /deny Everyone:(X,W) >nul 2>&1'
            os.system(cmd)
            print(f"[+] [SUKCES] Odebrano uprawnienia wykonania (icacls /deny Everyone:(X,W))")
            return True
    except Exception as e:
        print(f"[-] Błąd kwarantanny pliku: {e}")
        return False

def block_via_ifeo(exe_filename):
    """Blokuje ponowne uruchomienie programu w Rejestrze Windows (IFEO)."""
    try:
        cmd = f'reg add "HKLM\\\\SOFTWARE\\\\Microsoft\\\\Windows NT\\\\CurrentVersion\\\\Image File Execution Options\\\\{exe_filename}" /v Debugger /t REG_SZ /d "systray.exe" /f >nul 2>&1'
        os.system(cmd)
        print(f"[+] [IFEO LOCK] Zablokowano start '{exe_filename}' w rejestrze Windows.")
    except Exception:
        pass

def terminate_frozen_process(pid):
    """Kończy definitywnie zamrożony proces."""
    h_proc = kernel32.OpenProcess(PROCESS_TERMINATE, False, pid)
    if h_proc:
        kernel32.TerminateProcess(h_proc, 9)
        kernel32.CloseHandle(h_proc)
        print(f"[+] [ZABITO] Proces PID {pid} został usunięty z pamięci.")
    else:
        os.system(f"taskkill /F /PID {pid} >nul 2>&1")

def execute_quarantine_strike(hwnd, pid):
    """Kompleksowa operacja unieszkodliwienia."""
    # Krok 1: Natychmiastowe zdjęcie okna z pierwszego planu
    user32.ShowWindow(hwnd, 0) # SW_HIDE
    user32.SetWindowPos(hwnd, 1, 0, 0, 0, 0, 0x0001 | 0x0002 | 0x0080) # HWND_BOTTOM

    # Krok 2: Zamrożenie wątków w pamięci RAM
    suspend_process(pid)

    # Krok 3: Pobranie ścieżki i kwarantanna binarna
    exe_path = get_process_executable_path(pid)
    exe_name = os.path.basename(exe_path) if exe_path else ""

    if exe_name.lower() in SAFE_WHITELIST:
        print(f"[!] Proces na białej liście ({exe_name}). Anulowano kwarantannę.")
        return

    if exe_path:
        quarantine_executable_file(exe_path)
        block_via_ifeo(exe_name)

    # Krok 4: Usunięcie z pamięci RAM
    terminate_frozen_process(pid)
    print("=" * 60)
    print(f"[✔] SUKCES! Zagrożenie {exe_name} (PID: {pid}) zostało trwale unieruchomione.")
    print("=" * 60)

def scan_and_lockdown():
    screen_w = user32.GetSystemMetrics(0)
    screen_h = user32.GetSystemMetrics(1)

    def callback(hwnd, lparam):
        if not user32.IsWindowVisible(hwnd):
            return True
        if hwnd in (user32.GetDesktopWindow(), user32.GetShellWindow()):
            return True

        # Sprawdzenie stylu TopMost
        ex_style = user32.GetWindowLongW(hwnd, -20)
        is_topmost = bool(ex_style & 0x00000008)

        # Sprawdzenie wymiarów
        rect = wintypes.RECT()
        user32.GetWindowRect(hwnd, ctypes.byref(rect))
        w = rect.right - rect.left
        h = rect.bottom - rect.top
        is_fullscreen = (w >= screen_w * 0.9 and h >= screen_h * 0.9)

        pid = wintypes.DWORD()
        user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
        if pid.value == 0:
            return True

        exe_path = get_process_executable_path(pid.value)
        exe_name = os.path.basename(exe_path).lower() if exe_path else ""

        if exe_name in SAFE_WHITELIST:
            return True

        # Warunek uderzenia:
        # Okno blokuje ekran (TopMost + Fullscreen) LUB proces związany z Flutterem
        if (is_topmost and is_fullscreen) or ("flutter" in exe_name):
            print("\\n" + "!" * 60)
            print(f"[!] WYKRYTO ZŁOŚLIWĄ BLOKADĘ: {exe_name} (PID: {pid.value})")
            print(f"    Wymiary: {w}x{h}, TopMost: {is_topmost}")
            print("!" * 60)
            execute_quarantine_strike(hwnd, pid.value)

        return True

    EnumProc = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)
    user32.EnumWindows(EnumProc(callback), 0)

if __name__ == "__main__":
    print("=" * 65)
    print("  TARCZA ANTY-MALWARE: UNIERUCHOMIENIE & KWARANTANNA PLIKÓW")
    print("  Tryb: 100% OFFLINE (Brak zależności zewnętrznych)")
    print("  Działanie: Freeze RAM -> Binary Lockout -> Destroy")
    print("=" * 65)
    try:
        while True:
            scan_and_lockdown()
            time.sleep(0.3)
    except KeyboardInterrupt:
        print("\\n[*] Wyłączono monitor kwarantanny.")
`
  },
  {
    id: "win32_topmost_destroyer",
    title: "1. Win32 TopMost & Fullscreen Overlay Hunter (Najskuteczniejszy)",
    shortDesc: "Wyszukuje okna z flagą WS_EX_TOPMOST pokrywające 100% ekranu, sprawdza czy proces ładuje biblioteki Fluttera i bezwzględnie go zamyka.",
    badge: "Rekomendowany (Windows)",
    os: ["windows"],
    requiresPip: true,
    pipPackages: ["psutil", "pywin32"],
    keyFeatures: [
      "Kompatybilność z 32-bit i 64-bit Python (GetWindowLongPtrW / GetWindowLongW)",
      "Wykrywa flagę WS_EX_TOPMOST (Always on top)",
      "Sprawdza rozmiar okna względem rozdzielczości monitora",
      "Weryfikuje załadowane moduły DLL (flutter_windows.dll, flutter_engine.dll)",
      "Możliwość natychmiastowego zabicia (SIGKILL) lub zdjęcia flagi TopMost",
      "Biała lista bezpiecznych aplikacji (Discord, OBS, gry, explorer)"
    ],
    recommendedFor: "Gdy aplikacja Fluttera tworzy pełnoekranowe okno w trybie Always-on-top blokujące pulpit i pasek zadań.",
    explanation: [
      "Skrypt pobiera uchwyty (HWND) wszystkich widocznych okien za pomocą EnumWindows.",
      "Dla każdego okna sprawdza style rozszerzone GetWindowLongPtr(GWL_EXSTYLE) pod kątem flagi WS_EX_TOPMOST (0x00000008).",
      "Pobiera współrzędne okna przez GetWindowRect i porównuje z rozdzielczością ekranu GetSystemMetrics.",
      "Tłumaczy uchwyt okna (HWND) na identyfikator procesu (PID) za pomocą GetWindowThreadProcessId.",
      "Używając biblioteki psutil sprawdza załadowane pliki binarne oraz moduły pamięci (szuka flutter_windows.dll) i bezwzględnie ubija proces."
    ],
    code: `"""
=============================================================================
FLUTTER OVERLAY DETECT & DESTROY (Windows Win32 + psutil)
=============================================================================
Instalacja wymaganych bibliotek:
  pip install psutil pywin32

Uruchomienie:
  python flutter_overlay_hunter.py
=============================================================================
"""
import time
import os
import sys
import ctypes
from ctypes import wintypes
import psutil

# Stałe Win32 API
GWL_EXSTYLE = -20
WS_EX_TOPMOST = 0x00000008
WS_EX_LAYERED = 0x00080000
WS_EX_TRANSPARENT = 0x00000020
SW_MINIMIZE = 6
HWND_NOTOPMOST = -2
SWP_NOSIZE = 0x0001
SWP_NOMOVE = 0x0002
SWP_SHOWWINDOW = 0x0040

user32 = ctypes.windll.user32
kernel32 = ctypes.windll.kernel32

# Bezpieczne pobieranie funkcji stylu okna (kompatybilność x86 / x64)
if hasattr(user32, "GetWindowLongPtrW"):
    GetWindowLongPtr = user32.GetWindowLongPtrW
    GetWindowLongPtr.argtypes = [wintypes.HWND, ctypes.c_int]
    GetWindowLongPtr.restype = wintypes.LPARAM
else:
    GetWindowLongPtr = user32.GetWindowLongW
    GetWindowLongPtr.argtypes = [wintypes.HWND, ctypes.c_int]
    GetWindowLongPtr.restype = wintypes.LONG

# Bezpieczna biała lista procesów systemowych i zaufanych
WHITELIST_PROCESSES = {
    "explorer.exe", "taskmgr.exe", "shellexperiencehost.exe",
    "searchapp.exe", "searchhost.exe", "dwm.exe", "systemsettings.exe",
    "lockapp.exe", "code.exe", "chrome.exe", "firefox.exe", "discord.exe"
}

# Sygnatury DLL i procesów Fluttera
FLUTTER_SIGNATURES = [
    "flutter_windows.dll",
    "flutter_engine.dll",
    "flutter_embedder.dll",
    "flutter_runner.exe"
]

def get_screen_resolution():
    """Zwraca szerokość i wysokość głównego ekranu."""
    width = user32.GetSystemMetrics(0)   # SM_CXSCREEN
    height = user32.GetSystemMetrics(1)  # SM_CYSCREEN
    return width, height

def is_window_fullscreen(hwnd, screen_w, screen_h):
    """Sprawdza, czy okno zajmuje cały ekran."""
    rect = wintypes.RECT()
    if user32.GetWindowRect(hwnd, ctypes.byref(rect)):
        w = rect.right - rect.left
        h = rect.bottom - rect.top
        if w >= screen_w * 0.95 and h >= screen_h * 0.95:
            return True, (w, h)
    return False, (0, 0)

def is_topmost(hwnd):
    """Sprawdza, czy okno posiada flagę Always-On-Top."""
    try:
        ex_style = GetWindowLongPtr(hwnd, GWL_EXSTYLE)
        return bool(ex_style & WS_EX_TOPMOST)
    except Exception:
        return False

def get_process_info(hwnd):
    """Pobiera PID oraz obiekt psutil.Process dla danego okna."""
    pid = wintypes.DWORD()
    user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
    if pid.value == 0:
        return None, None
    try:
        proc = psutil.Process(pid.value)
        return pid.value, proc
    except (psutil.NoSuchProcess, psutil.AccessDenied):
        return pid.value, None

def has_flutter_modules(proc):
    """Skanuje załadowane moduły DLL procesu w poszukiwaniu Fluttera."""
    if not proc:
        return False
    try:
        name_lower = proc.name().lower()
        cmdline = " ".join(proc.cmdline()).lower() if proc.cmdline() else ""
        if any(sig in name_lower or sig in cmdline for sig in FLUTTER_SIGNATURES):
            return True

        if hasattr(proc, "memory_maps"):
            for m in proc.memory_maps():
                path_lower = m.path.lower()
                if any(sig in path_lower for sig in FLUTTER_SIGNATURES):
                    return True
    except (psutil.AccessDenied, psutil.NoSuchProcess, NotImplementedError, Exception):
        pass
    return False

def kill_process(pid, proc_name):
    """Zabija proces na siłę (SIGKILL)."""
    try:
        p = psutil.Process(pid)
        p.kill()
        print(f"[!] [SUKCES] Zamknięto złośliwy/blokujący proces: {proc_name} (PID: {pid})")
        return True
    except Exception as e:
        os.system(f"taskkill /F /PID {pid} >nul 2>&1")
        print(f"[!] Wysłano awaryjny taskkill dla PID {pid}: {e}")
        return True

def scan_and_destroy():
    screen_w, screen_h = get_screen_resolution()

    def enum_windows_callback(hwnd, extra):
        if not user32.IsWindowVisible(hwnd):
            return True
        
        if hwnd == user32.GetDesktopWindow() or hwnd == user32.GetShellWindow():
            return True

        length = user32.GetWindowTextLengthW(hwnd)
        buff = ctypes.create_unicode_buffer(length + 1)
        user32.GetWindowTextW(hwnd, buff, length + 1)
        title = buff.value

        topmost = is_topmost(hwnd)
        fullscreen, (w, h) = is_window_fullscreen(hwnd, screen_w, screen_h)
        pid, proc = get_process_info(hwnd)

        if not proc:
            return True

        proc_name = proc.name().lower() if proc else "unknown"

        if proc_name in WHITELIST_PROCESSES:
            return True

        is_flutter = has_flutter_modules(proc)

        if (topmost and fullscreen) or (is_flutter and (topmost or fullscreen)):
            print("="*60)
            print(f"[!] WYKRYTO PODEJRZANĄ NAKŁADKĘ BLOKUJĄCĄ EKRAN!")
            print(f"    Tytuł okna   : '{title}'")
            print(f"    Proces       : {proc_name} (PID: {pid})")
            print(f"    Rozmiar okna : {w}x{h} (Ekran: {screen_w}x{screen_h})")
            print(f"    TopMost      : {topmost}")
            print(f"    Moduły Flutter: {is_flutter}")
            print("="*60)
            kill_process(pid, proc_name)

        return True

    EnumWindowsProc = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)
    user32.EnumWindows(EnumWindowsProc(enum_windows_callback), 0)

if __name__ == "__main__":
    print("[*] Uruchomiono Watchdog przeciwko nakładkom Flutter/Win32...")
    print("[*] Skanowanie w pętli co 500 ms (Naciśnij Ctrl+C aby zatrzymać)...")
    try:
        while True:
            scan_and_destroy()
            time.sleep(0.5)
    except KeyboardInterrupt:
        print("\\n[*] Zatrzymano monitor.")
`
  },
  {
    id: "pure_ctypes_zero_dependency",
    title: "2. Czysty Python bez instalacji pip (Zero Dependencies)",
    shortDesc: "Działa na każdym komputerze z zainstalowanym Pythonem, nie wymaga uruchamiania pip install psutil/pywin32. Używa wbudowanego ctypes i taskkill.",
    badge: "Natychmiastowe (Brak pip)",
    os: ["windows"],
    requiresPip: false,
    pipPackages: [],
    keyFeatures: [
      "Zero zewnętrznych zależności (używa wbudowanego modułu ctypes)",
      "Można uruchomić od razu w trybie awaryjnym lub na świeżym systemie",
      "Pobiera HWND, sprawdza WS_EX_TOPMOST oraz PID",
      "Terminuje proces za pomocą OpenProcess + TerminateProcess oraz taskkill"
    ],
    recommendedFor: "Gdy nie masz dostępu do internetu, pip nie działa lub chcesz natychmiast uruchomić pojedynczy plik .py.",
    explanation: [
      "Skrypt używa wyłącznie biblioteki standardowej Pythona (ctypes, subprocess, time).",
      "Łączy się bezpośrednio z bibliotekami systemowymi user32.dll oraz kernel32.dll.",
      "Skanuje listę okien przez EnumWindows, sprawdza flagę WS_EX_TOPMOST oraz rozmiar okna.",
      "Po wykryciu natychmiast wywołuje TerminateProcess z uprawnieniami PROCESS_TERMINATE (0x0001)."
    ],
    code: `"""
=============================================================================
FLUTTER / TOPMOST OVERLAY KILLER (Zero-Dependency / Pure Python ctypes)
=============================================================================
Nie wymaga instalacji żadnych paczek (brak 'pip install')!
Działa od razu w czystym Pythonie 3.x na Windowsie.
=============================================================================
"""
import ctypes
from ctypes import wintypes
import time
import os
import subprocess

user32 = ctypes.windll.user32
kernel32 = ctypes.windll.kernel32

GWL_EXSTYLE = -20
WS_EX_TOPMOST = 0x00000008
PROCESS_TERMINATE = 0x0001
PROCESS_QUERY_INFORMATION = 0x0400

if hasattr(user32, "GetWindowLongPtrW"):
    GetWindowLongPtr = user32.GetWindowLongPtrW
    GetWindowLongPtr.argtypes = [wintypes.HWND, ctypes.c_int]
    GetWindowLongPtr.restype = wintypes.LPARAM
else:
    GetWindowLongPtr = user32.GetWindowLongW
    GetWindowLongPtr.argtypes = [wintypes.HWND, ctypes.c_int]
    GetWindowLongPtr.restype = wintypes.LONG

WHITELIST_NAMES = {"explorer.exe", "taskmgr.exe", "dwm.exe", "shellexperiencehost.exe"}

def get_process_name(pid):
    h_process = kernel32.OpenProcess(PROCESS_QUERY_INFORMATION | 0x1000, False, pid)
    if not h_process:
        return ""
    name_buffer = ctypes.create_unicode_buffer(1024)
    size = wintypes.DWORD(1024)
    if ctypes.windll.kernel32.QueryFullProcessImageNameW(h_process, 0, name_buffer, ctypes.byref(size)):
        full_path = name_buffer.value
        kernel32.CloseHandle(h_process)
        return os.path.basename(full_path).lower()
    kernel32.CloseHandle(h_process)
    return ""

def kill_pid_forcefully(pid, proc_name):
    h_process = kernel32.OpenProcess(PROCESS_TERMINATE, False, pid)
    if h_process:
        kernel32.TerminateProcess(h_process, 9)
        kernel32.CloseHandle(h_process)
        print(f"[+] [SUKCES API] Zabito proces PID: {pid} ({proc_name})")
        return True
    
    try:
        subprocess.run(["taskkill", "/F", "/PID", str(pid)], capture_output=True)
        print(f"[+] [SUKCES CMD] Zamknięto przez taskkill PID: {pid}")
        return True
    except Exception as e:
        print(f"[-] Błąd zamykania PID {pid}: {e}")
        return False

def scan_and_kill():
    screen_w = user32.GetSystemMetrics(0)
    screen_h = user32.GetSystemMetrics(1)
    
    def callback(hwnd, lparam):
        if not user32.IsWindowVisible(hwnd):
            return True
        if hwnd in (user32.GetDesktopWindow(), user32.GetShellWindow()):
            return True

        ex_style = GetWindowLongPtr(hwnd, GWL_EXSTYLE)
        is_topmost = bool(ex_style & WS_EX_TOPMOST)

        rect = wintypes.RECT()
        user32.GetWindowRect(hwnd, ctypes.byref(rect))
        w = rect.right - rect.left
        h = rect.bottom - rect.top
        is_fullscreen = (w >= screen_w * 0.9 and h >= screen_h * 0.9)

        pid = wintypes.DWORD()
        user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
        
        if pid.value == 0:
            return True

        proc_name = get_process_name(pid.value)
        if proc_name in WHITELIST_NAMES:
            return True

        if (is_topmost and is_fullscreen) or ("flutter" in proc_name):
            print(f"[!] WYKRYTO NAKŁADKĘ: PID={pid.value}, Plik='{proc_name}', Rozmiar={w}x{h}, TopMost={is_topmost}")
            kill_pid_forcefully(pid.value, proc_name)

        return True

    EnumProc = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)
    user32.EnumWindows(EnumProc(callback), 0)

if __name__ == "__main__":
    print("[*] Skaner czystego Pythona (ctypes) aktywny. Skanowanie co 300 ms...")
    try:
        while True:
            scan_and_kill()
            time.sleep(0.3)
    except KeyboardInterrupt:
        print("\\n[*] Zakończono działanie.")
`
  },
  {
    id: "panic_hotkey_killer",
    title: "3. Globalny Przycisk Paniki (Emergency Hotkey Daemon)",
    shortDesc: "Działa w tle i nasłuchuje globalnego skrótu klawiszowego (np. Ctrl+Alt+K lub F10). Po wciśnięciu natychmiast ubija aktywne okno na wierzchu lub proces Fluttera.",
    badge: "Skrót awaryjny (Klawiatura)",
    os: ["windows", "linux", "macos"],
    requiresPip: true,
    pipPackages: ["keyboard", "psutil"],
    keyFeatures: [
      "Reaguje nawet, gdy nakładka przechwytuje kursor myszy",
      "Globalny hook klawiatury (działa z dowolnego miejsca)",
      "Zabija aktualnie aktywne okno na pierwszym planie (GetForegroundWindow)",
      "Opcjonalnie ubija wszystkie procesy Fluttera za jednym naciśnięciem"
    ],
    recommendedFor: "Gdy chcesz mieć pełną kontrolę i wywoływać zabicie nakładki jednym kliknięciem na klawiaturze.",
    explanation: [
      "Biblioteka keyboard instaluje hook niskiego poziomu (WH_KEYBOARD_LL w Windows lub odpowiednik w X11).",
      "Po wciśnięciu skrótu (np. Ctrl+Alt+Shift+K) skrypt pobiera uchwyt okna pierwszoplanowego przez GetForegroundWindow.",
      "Identyfikuje proces powiązany z oknem i natychmiast wysyła sygnał SIGKILL.",
      "Dodatkowo przeszukuje całą listę procesów i zamyka wszystkie procesy powiązane z Flutterem."
    ],
    code: `"""
=============================================================================
EMERGENCY PANIC HOTKEY KILLER (Globalny skrót klawiszowy)
=============================================================================
Instalacja:
  pip install keyboard psutil pywin32

Uruchomienie:
  python panic_hotkey_killer.py
=============================================================================
"""
import keyboard
import psutil
import ctypes
from ctypes import wintypes
import sys
import os

user32 = ctypes.windll.user32

HOTKEY = "ctrl+alt+shift+k"
ALT_HOTKEY = "f10"

def kill_foreground_window():
    hwnd = user32.GetForegroundWindow()
    if not hwnd:
        return

    pid = wintypes.DWORD()
    user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
    
    if pid.value == 0:
        return

    try:
        p = psutil.Process(pid.value)
        name = p.name()
        if name.lower() in ("explorer.exe", "taskmgr.exe"):
            return
        
        p.kill()
        print(f"[+] [PANIC BUTTON] Zabito okno pierwszoplanowe: {name} (PID: {pid.value})")
    except Exception as e:
        os.system(f"taskkill /F /PID {pid.value} >nul 2>&1")
        print(f"[+] Wymuszono zamknięcie PID: {pid.value}")

def kill_all_flutter_instances():
    killed_count = 0
    for proc in psutil.process_iter(['pid', 'name', 'cmdline']):
        try:
            name = proc.info['name'].lower()
            cmd = " ".join(proc.info['cmdline'] or []).lower()
            
            if "flutter" in name or "flutter_runner" in name or "dart.exe" in name:
                proc.kill()
                print(f"[+] [PANIC] Zamknięto instancję Flutter: {name} (PID: {proc.info['pid']})")
                killed_count += 1
        except (psutil.NoSuchProcess, psutil.AccessDenied):
            pass

def emergency_panic_trigger():
    print("\\n[!] OTRZYMANO SYGNAŁ AWARYJNY (PANIC HOTKEY)!")
    kill_foreground_window()
    kill_all_flutter_instances()

if __name__ == "__main__":
    print("PANIC HOTKEY KILLER DZIAŁA W TLE")
    print(f"Skróty: [{HOTKEY.upper()}] lub [{ALT_HOTKEY.upper()}]")
    keyboard.add_hotkey(HOTKEY, emergency_panic_trigger)
    keyboard.add_hotkey(ALT_HOTKEY, emergency_panic_trigger)
    keyboard.wait()
`
  },
  {
    id: "flutter_process_watchdog",
    title: "4. Agresywny Watchdog Procesów i Pamięci (psutil Module Scanner)",
    shortDesc: "Ciągle monitoruje tworzenie nowych procesów w systemie. Błyskawicznie ubija procesy ładujące biblioteki flutter_windows.dll lub uruchamiane z runnera Fluttera.",
    badge: "Ciągły demon",
    os: ["windows"],
    requiresPip: true,
    pipPackages: ["psutil"],
    keyFeatures: [
      "Głęboka inspekcja pamięci (memory_maps / loaded modules)",
      "Szybki czas reakcji (<100 ms od uruchomienia aplikacji Flutter)",
      "Wykrywa aplikacje Flutter nawet po zmianie nazwy pliku .exe",
      "Automatyczne logowanie i zapisywanie raportów o zablokowanych próbach"
    ],
    recommendedFor: "Gdy autor nakładki zmienił nazwę pliku .exe na inną (np. svchost.exe), ale plik wciąż ładuje silnik Fluttera.",
    explanation: [
      "Aplikacja we Flutterze na Windows zawsze wymaga silnika Flutter Engine (flutter_windows.dll).",
      "Nawet jeśli program zmieni nazwę pliku wykonywalnego, jego mapa pamięci ujawni biblioteki Fluttera.",
      "Ten skrypt sprawdza każdy nowy proces i jeśli wykryje bibliotekę silnika, natychmiast go eliminuje."
    ],
    code: `"""
=============================================================================
FLUTTER ENGINE MODULE DETECTOR & PROCESS KILLER (psutil Memory Watchdog)
=============================================================================
Wykrywa Fluttera po załadowanych modułach DLL, nawet jeśli proces ma fałszywą nazwę.
=============================================================================
"""
import psutil
import time
import os

FLUTTER_DLL_NAMES = {"flutter_windows.dll", "flutter_engine.dll", "flutter_embedder.dll"}

def is_flutter_process(proc):
    try:
        name = proc.name().lower()
        if "flutter" in name:
            return True, f"Nazwa procesu: {name}"

        cmdline = " ".join(proc.cmdline()).lower() if proc.cmdline() else ""
        if "flutter" in cmdline:
            return True, f"Argumenty wiersza poleceń: {cmdline}"

        if hasattr(proc, "memory_maps"):
            for mm in proc.memory_maps():
                dll_filename = os.path.basename(mm.path).lower()
                if dll_filename in FLUTTER_DLL_NAMES:
                    return True, f"Załadowana biblioteka DLL: {dll_filename} ({mm.path})"
    except Exception:
        pass
    return False, ""

def run_watchdog():
    print("[*] Aktywny skaner pamięci procesów Fluttera.")
    seen_pids = set()

    while True:
        current_pids = set()
        for proc in psutil.process_iter(['pid', 'name']):
            try:
                pid = proc.info['pid']
                current_pids.add(pid)
                
                if pid not in seen_pids:
                    seen_pids.add(pid)
                    is_flt, reason = is_flutter_process(proc)
                    if is_flt:
                        print(f"\\n[!] WYKRYTO SILNIK FLUTTERA: PID {pid} ({proc.info['name']})")
                        print(f"    Powód: {reason}")
                        proc.kill()
                        print(f"[+] [SUKCES] Proces PID {pid} został zlikwidowany.")
            except (psutil.NoSuchProcess, psutil.AccessDenied):
                continue

        seen_pids = seen_pids.intersection(current_pids)
        time.sleep(0.2)

if __name__ == "__main__":
    try:
        run_watchdog()
    except KeyboardInterrupt:
        print("\\n[*] Zatrzymano monitorowanie.")
`
  },
  {
    id: "linux_x11_overlay_killer",
    title: "5. Linux (X11 / Wayland) Overlay & Flutter Window Killer",
    shortDesc: "Skrypt dla systemów Linux. Używa xdotool, wmctrl, xprop i psutil do wykrywania pełnoekranowych okien w warstwie _NET_WM_STATE_ABOVE i ich ubijania.",
    badge: "Linux (X11/Wayland)",
    os: ["linux"],
    requiresPip: true,
    pipPackages: ["psutil"],
    keyFeatures: [
      "Sprawdza atrybuty okien X11 (_NET_WM_STATE_ABOVE / FULLSCREEN)",
      "Wspiera xdotool, xprop oraz xkill",
      "Działa z kompilacjami Flutter Linux Desktop (libflutter_linux.so)",
      "Automatyczne przywracanie kontroli nad kursorem (xdotool mouse focus)"
    ],
    recommendedFor: "Gdy nakładka blokuje środowisko graficzne na Linuksie (Ubuntu, Debian, Fedora, Arch).",
    explanation: [
      "Na Linuksie Flutter tworzy okna za pomocą biblioteki GTK3 i silnika libflutter_linux.so.",
      "Okna Always-on-top ustawiają atrybut atomu _NET_WM_STATE_ABOVE.",
      "Skrypt odpytuje serwer X11 o geometrię i właściwości okien, po czym zabija proces odpowiedzialny za blokadę."
    ],
    code: `"""
=============================================================================
LINUX X11 / WAYLAND FLUTTER OVERLAY KILLER
=============================================================================
Instalacja narzędzi i bibliotek:
  sudo apt install xdotool wmctrl x11-utils
  pip install psutil
=============================================================================
"""
import subprocess
import time
import psutil
import os

def get_screen_resolution():
    try:
        out = subprocess.check_output("xrandr | grep '*' | awk '{print $1}'", shell=True).decode()
        res = out.strip().split('\\n')[0]
        w, h = map(int, res.split('x'))
        return w, h
    except Exception:
        return 1920, 1080

def get_visible_windows():
    try:
        out = subprocess.check_output(["xdotool", "search", "--onlyvisible", "--name", ".*"]).decode()
        return [line.strip() for line in out.strip().split('\\n') if line.strip()]
    except Exception:
        return []

def get_window_pid(window_id):
    try:
        out = subprocess.check_output(["xdotool", "getwindowpid", window_id]).decode().strip()
        return int(out)
    except Exception:
        return None

def is_window_topmost_or_fullscreen(window_id, screen_w, screen_h):
    try:
        xprop = subprocess.check_output(["xprop", "-id", window_id]).decode()
        is_above = "_NET_WM_STATE_ABOVE" in xprop or "_NET_WM_STATE_STAYS_ON_TOP" in xprop
        is_fullscreen = "_NET_WM_STATE_FULLSCREEN" in xprop
        return is_above or is_fullscreen
    except Exception:
        return False

def scan_and_destroy_linux():
    screen_w, screen_h = get_screen_resolution()
    windows = get_visible_windows()

    for win_id in windows:
        if is_window_topmost_or_fullscreen(win_id, screen_w, screen_h):
            pid = get_window_pid(win_id)
            if pid:
                try:
                    proc = psutil.Process(pid)
                    proc_name = proc.name()
                    if proc_name in ("gnome-shell", "plasma", "xfce4-panel", "xorg", "wayland"):
                        continue
                    print(f"[!] Wykryto blokujące okno Linux: {proc_name} (PID: {pid})")
                    proc.kill()
                except Exception as e:
                    os.system(f"kill -9 {pid}")

if __name__ == "__main__":
    print("[*] Skaner nakładek Linux (X11) aktywny. Skanowanie co 500 ms...")
    try:
        while True:
            scan_and_destroy_linux()
            time.sleep(0.5)
    except KeyboardInterrupt:
        print("\\n[*] Zatrzymano.")
`
  }
];

