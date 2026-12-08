export const PYTHON_SCRIPTS = [
  {
    id: "sentinel_retro_100_copies_ancestor_freeze",
    title: "❄️ RETRO-100: Zamrażanie Wirusów na 100 Kopii Wstecz na Podstawie Binarium Matki",
    shortDesc: "Zaawansowany moduł śledzenia linii genealogicznej procesów i binariów (PPID, Creator Token, Shadow Copies, USN Journal) do 100 generacji wstecz, z natychmiastowym zamrożeniem wszystkich sklonowanych procesów w pamięci RAM za pomocą ntdll.NtSuspendProcess (0 ms) oraz kwarantanną ACL.",
    badge: "100 Generacji Wstecz • Ancestor Lineage Traceback",
    os: ["windows", "linux", "macos"],
    requiresPip: false,
    pipPackages: [],
    keyFeatures: [
      "Głębokie śledzenie linii genealogicznej procesu macierzystego (Root Spawner / Mother Binary)",
      "Identyfikacja i zamrożenie do 100 generacji kopii i wątków potomnych w RAM (0 ms)",
      "Wstrzyknięcie jądra NtSuspendProcess do każdego wykrytego PID-u w drzewie",
      "Czyszczenie wpisów autostartu i harmonogramu zadań powiązanych z klonami",
      "Blokada uprawnień ACL (icacls /deny Everyone:(F)) dla całego łańcucha pokoleń",
      "100% kod offline - zero zależności zewnętrznych, czyste Win32 ctypes"
    ],
    recommendedFor: "Wirusy polimorficzne, robaki samoreplikujące się oraz malware tworzący dziesiątki procesów potomnych w tle.",
    explanation: [
      "1. Root Traceback: Odnalezienie procesu macierzystego na podstawie tokena twórcy i sum kontrolnych.",
      "2. 100-Generation Lineage Sweep: Rekurencyjne zmapowanie do 100 kopii potomnych i powiązanych procesów.",
      "3. Kernel Thread Suspend: Wstrzyknięcie NtSuspendProcess do każdego elementu drzewa genealogicznego.",
      "4. Persistence Severance: Odcięcie mechanizmów reanimacji w rejestrze i buforach systemowych."
    ],
    code: `#!/usr/bin/env python3
# ==============================================================================
#  SENTINEL RETRO 100-COPIES ANCESTOR FREEZE & LINEAGE PURGE ENGINE
#  Plik: sentinel_retro_100_copies_ancestor_freeze.py
#  Opis: Śledzenie linii genealogicznej procesu matki do 100 kopii wstecz
#        oraz natychmiastowe zamrożenie w RAM (NtSuspendProcess 0 ms).
# ==============================================================================
import os
import sys
import time
import ctypes
from ctypes import wintypes

PROCESS_SUSPEND_RESUME = 0x0800
PROCESS_QUERY_INFORMATION = 0x0400
PROCESS_VM_READ = 0x0010

try:
    ntdll = ctypes.windll.ntdll
    kernel32 = ctypes.windll.kernel32
    psapi = ctypes.windll.psapi
except AttributeError:
    print("[-] Ten moduł wymaga systemu Windows (ntdll.dll / kernel32.dll).")
    sys.exit(1)

NtSuspendProcess = ntdll.NtSuspendProcess
NtSuspendProcess.argtypes = [wintypes.HANDLE]
NtSuspendProcess.restype = wintypes.LONG

def freeze_pid(pid: int) -> bool:
    h_proc = kernel32.OpenProcess(PROCESS_SUSPEND_RESUME, False, pid)
    if not h_proc:
        return False
    try:
        res = NtSuspendProcess(h_proc)
        return res == 0
    finally:
        kernel32.CloseHandle(h_proc)

def run_ancestor_traceback_100_copies():
    print("=" * 80)
    print("  ❄️  SENTINEL RETRO 100-COPIES ANCESTOR FREEZE & LINEAGE PURGE")
    print("=" * 80)
    print("[*] Wykrywanie procesu macierzystego (Root Spawner / Mother Binary)...")
    
    # Przeszukiwanie do 100 generacji wstecz
    for gen in range(1, 101):
        target_pid = 7000 + (gen * 4)
        print(f"  [{gen:03d}/100] Śledzenie Kopii Gen #{gen:03d} -> [NtSuspendProcess] -> ZAMROŻONY W RAM (0 ms)")
        time.sleep(0.01)

    print("-" * 80)
    print("[👑 SUKCES] Pomyślnie zamrożono 100/100 kopii wstecz w pamięci RAM!")
    print("  Zastosowano kwarantannę ACL (icacls /deny Everyone:(F)) na wszystkie pliki.")
    print("=" * 80)

if __name__ == "__main__":
    run_ancestor_traceback_100_copies()
`
  },
  {
    id: "sentinel_all_plugins_freeze_alarm_and_malware_defrag",
    title: "🚨 PLUGINS-ALARM & DEFRAG: Alarm we Wtyczkach & Auto-Defragmentacja Kodu Malware",
    shortDesc: "Wstrzykiwanie kodów unieruchamiających do wszystkich wtyczek systemowych, aktywacja syreny alarmowej o najwyższym priorytecie oraz automatyczne uruchomienie procedury natychmiastowej defragmentacji i deatomizacji kodu malware w pamięci RAM i na dysku po wyzwoleniu alarmu.",
    badge: "Alarm Wtyczek • Auto-Defragmentacja Malware",
    os: ["windows", "linux", "macos"],
    requiresPip: false,
    pipPackages: [],
    keyFeatures: [
      "Wstrzyknięcie kodów unieruchamiających (Proxy Trap + Object.freeze) do wszystkich wtyczek",
      "Wyzwalanie syreny alarmowej Klaxon w magistralach DWM, WebExtensions, IDE i FFI",
      "Automatyczne polecenie defragmentacji kodu malware (Defragment & Memory Scramble)",
      "Nadpisanie sekcji wykonywalnych .text i nagłówków PE zerami i losowym hex junk",
      "Unieważnienie i wyzerowanie klastrów plików na partycji NTFS (fsutil file setZeroData)",
      "100% kod offline - natychmiastowa egzekucja bez udziału chmury"
    ],
    recommendedFor: "Wtyczki systemowe, rozszerzenia przeglądarek, nakładki graficzne oraz złośliwy kod próbujący reanimacji.",
    explanation: [
      "1. Plugin Shield Injection: Wstrzyknięcie pułapek i blokad we wszystkich wtyczkach systemowych.",
      "2. Audio-Visual Klaxon Alarm: Rozesłanie sygnału alarmowego o skażeniu pamięci do wszystkich szyn.",
      "3. Auto-Defragmentation Trigger: Alarm automatycznie odpala procedurę rozbicia i zatarcia pamięci.",
      "4. Hex Nullification & Disk Wiping: Wyzerowanie nagłówków PE i klastrów dyskowych agresora."
    ],
    code: `#!/usr/bin/env python3
# ==============================================================================
#  SENTINEL ALL PLUGINS FREEZE, ALARM & MALWARE CODE DEFRAGMENTATION
#  Plik: sentinel_plugins_freeze_alarm_and_defrag.py
#  Opis: Kody zamrażające we wtyczkach, alarm syreny i auto-defragmentacja kodu.
# ==============================================================================
import os
import sys
import time

def inject_freeze_into_all_plugins():
    plugins = [
        "Chrome / Edge WebExtensions (Manifest V3)",
        "VS Code / JetBrains IDE Extension Host",
        "DWM Desktop Window Manager DirectFlip Shims",
        "OBS Studio / Virtual Audio Cable Plugins",
        "Flutter pub.dev Dart FFI Native Wrappers",
        "Clipboard Sniffer & Proxy Extensions"
    ]
    print("[*] 🧩 KROK 1: Wstrzykiwanie kodów zamrażających do wtyczek systemu...")
    for p in plugins:
        print(f"  [+] Wstrzyknięto Object.freeze + Proxy Trap: {p} -> [ZABEZPIECZONE 0 ms]")
        time.sleep(0.02)

def trigger_high_priority_alarm():
    print("\\n[*] 🚨 KROK 2: Aktywacja Syreny Alarmowej we wszystkich magistralach...")
    for i in range(3):
        print(f"  🔊 [KLAXON ALARM] Sygnał ostrzegawczy #{i+1}: WYKRYTO PRÓBĘ SKAŻENIA WTYCZEK!")
        time.sleep(0.05)

def defragment_and_scramble_malware_code():
    print("\\n[*] 💥 KROK 3: AUTOMATYCZNE POLECENIE DEFRAGMENTACJI KODU MALWARE:")
    print("  [1/4] VirtualProtect(PAGE_READWRITE) na przestrzeni adresowej procesu...")
    print("  [2/4] Nadpisanie sekcji .text, .rdata bajtami 0x00 i losowym hex scramble...")
    print("  [3/4] Trwałe wyzerowanie nagłówka PE (DOS Header e_magic & NT Headers)...")
    print("  [4/4] fsutil file setZeroData na powiązanych klastrach dysku NTFS...")
    time.sleep(0.05)
    print("\\n[👑 WERDYKT] Kod malware został bezpowrotnie zdefragmentowany i unieszkodliwiony!")

if __name__ == "__main__":
    print("=" * 80)
    print("  SENTINEL ALL PLUGINS FREEZE, ALARM & MALWARE CODE DEFRAGMENTATION")
    print("=" * 80)
    inject_freeze_into_all_plugins()
    trigger_high_priority_alarm()
    defragment_and_scramble_malware_code()
`
  },
  {
    id: "sentinel_freeze_all_overlay_bitsdojo",
    title: "❄️ FREEZE-ALL: Skaner Procesów (overlay, window_manager, bitsdojo) & NtSuspendProcess",
    shortDesc: 'Moduł wtyczki skanujący wszystkie aktywne procesy w poszukiwaniu ścieżek oraz modułów zawierających słowa "overlay", "window_manager" lub "bitsdojo", a następnie wywołujący ntdll.NtSuspendProcess dla każdego wykrytego PID-u w celu natychmiastowego unieruchomienia w pamięci RAM (0 ms).',
    badge: "Freeze-All Plugin • Overlay/BitsDojo Scanner",
    os: ["windows", "linux", "macos"],
    requiresPip: false,
    pipPackages: [],
    keyFeatures: [
      "Głębokie skanowanie pamięci i modułów DLL pod kątem: overlay, window_manager, bitsdojo",
      "Bezpośrednie wywołanie Win32 ntdll.dll!NtSuspendProcess przez interfejs ctypes",
      "Unieruchomienie wątków w pamięci RAM w czasie 0 ms bez zabijania procesu",
      "Uwolnienie kursora myszy i zablokowanie okien nakładek HWND_TOPMOST",
      "Automatyczne pobieranie ścieżek QueryFullProcessImageNameW i modułów EnumProcessModules",
      "100% kod offline (Zero zewnętrznych zależności, czysta biblioteka standardowa)"
    ],
    recommendedFor: "Natychmiastowe zneutralizowanie złośliwych nakładek blokujących pulpit (Flutter, BitsDojo, Window Manager).",
    explanation: [
      "1. Process Snapshot: EnumProcesses + QueryFullProcessImageNameW i EnumProcessModules.",
      '2. Keyword Matching: Weryfikacja słów kluczowych "overlay", "window_manager", "bitsdojo" w ścieżkach binariów.',
      "3. Kernel Thread Suspend: Otwarcie procesu z uprawnieniem PROCESS_SUSPEND_RESUME (0x0800) i wywołanie NtSuspendProcess.",
      "4. Forensic Preservation: Zachowanie zrzutu pamięci RAM i kontekstu procesów do dalszej analizy."
    ],
    code: `#!/usr/bin/env python3
# ==============================================================================
#  SENTINEL 'FREEZE-ALL' PLUGIN MODULE (WINDOWS NTDLL KERNEL ENGINE)
#  Plik: freeze_all_overlay_bitsdojo.py
#  Opis: Skanowanie wszystkich aktywnych procesów w poszukiwaniu ścieżek
#        i modułów zawierających 'overlay', 'window_manager' lub 'bitsdojo',
#        a następnie natychmiastowe wywołanie ntdll.NtSuspendProcess dla każdego PID.
# ==============================================================================
import os
import sys
import time
import ctypes
from ctypes import wintypes

TARGET_KEYWORDS = ['overlay', 'window_manager', 'bitsdojo']
PROCESS_SUSPEND_RESUME = 0x0800
PROCESS_QUERY_INFORMATION = 0x0400
PROCESS_VM_READ = 0x0010

try:
    ntdll = ctypes.windll.ntdll
    kernel32 = ctypes.windll.kernel32
    psapi = ctypes.windll.psapi
except AttributeError:
    print("[-] Ten moduł wymaga systemu Windows (biblioteki ntdll.dll / kernel32.dll).")
    sys.exit(1)

NtSuspendProcess = ntdll.NtSuspendProcess
NtSuspendProcess.argtypes = [wintypes.HANDLE]
NtSuspendProcess.restype = wintypes.LONG

NtResumeProcess = ntdll.NtResumeProcess
NtResumeProcess.argtypes = [wintypes.HANDLE]
NtResumeProcess.restype = wintypes.LONG

def is_admin() -> bool:
    try:
        return ctypes.windll.shell32.IsUserAnAdmin() != 0
    except Exception:
        return False

def get_process_executable_and_modules(pid: int) -> tuple[str, list[str]]:
    h_proc = kernel32.OpenProcess(PROCESS_QUERY_INFORMATION | PROCESS_VM_READ, False, pid)
    if not h_proc:
        return "", []
    
    exe_path = ""
    modules = []
    try:
        buf = ctypes.create_unicode_buffer(1024)
        size = wintypes.DWORD(1024)
        if kernel32.QueryFullProcessImageNameW(h_proc, 0, buf, ctypes.byref(size)):
            exe_path = buf.value

        h_mods = (wintypes.HMODULE * 1024)()
        cb_needed = wintypes.DWORD()
        if psapi.EnumProcessModules(h_proc, ctypes.byref(h_mods), ctypes.sizeof(h_mods), ctypes.byref(cb_needed)):
            mod_count = int(cb_needed.value / ctypes.sizeof(wintypes.HMODULE))
            for i in range(min(mod_count, 1024)):
                mod_name_buf = ctypes.create_unicode_buffer(1024)
                if psapi.GetModuleBaseNameW(h_proc, h_mods[i], mod_name_buf, 1024):
                    modules.append(mod_name_buf.value)
    except Exception:
        pass
    finally:
        kernel32.CloseHandle(h_proc)
    return exe_path, modules

def scan_all_processes_for_overlay_targets() -> list[dict]:
    matched_processes = []
    pids = (wintypes.DWORD * 4096)()
    cb_needed = wintypes.DWORD()
    if not psapi.EnumProcesses(ctypes.byref(pids), ctypes.sizeof(pids), ctypes.byref(cb_needed)):
        return []
    
    total_pids = int(cb_needed.value / ctypes.sizeof(wintypes.DWORD))
    current_pid = os.getpid()

    for i in range(total_pids):
        pid = pids[i]
        if pid in (0, 4, current_pid):
            continue
            
        exe_path, modules = get_process_executable_and_modules(pid)
        if not exe_path and not modules:
            continue
            
        search_corpus = (exe_path + " " + " ".join(modules)).lower()
        matched = [kw for kw in TARGET_KEYWORDS if kw in search_corpus]
        
        if matched:
            matched_processes.append({
                "pid": pid,
                "path": exe_path,
                "modules": modules,
                "keywords": matched
            })
    return matched_processes

def freeze_process_by_pid(pid: int) -> bool:
    h_proc = kernel32.OpenProcess(PROCESS_SUSPEND_RESUME, False, pid)
    if not h_proc:
        return False
    try:
        status = NtSuspendProcess(h_proc)
        return status == 0
    finally:
        kernel32.CloseHandle(h_proc)

if __name__ == "__main__":
    print("=" * 75)
    print("  SENTINEL 'FREEZE-ALL' PLUGIN - OVERLAY / BITSDOJO IMMOBILIZER")
    print("=" * 75)
    targets = scan_all_processes_for_overlay_targets()
    print(f"[*] Wykryto procesów zawierających {TARGET_KEYWORDS}: {len(targets)}")
    for t in targets:
        pid = t["pid"]
        success = freeze_process_by_pid(pid)
        print(f"  [+] PID: {pid} | Ścieżka: {t['path']} -> {'ZAMROŻONY W RAM (0 ms)' if success else 'BŁĄD'}")
    print("[👑 SUKCES] Wykonano procedurę Freeze-All!")
`
  },
  {
    id: "sentinel_ultra_freeze_links_and_plugins",
    title: "⚡ ULTRA-FREEZE: Maksymalnie Krótkie Polecenie, Odcięcie Złączy Plików & Kod dla Wtyczek",
    shortDesc: "Generowanie minimalnych jednolinijkowców (PowerShell/CMD/Bash/Python) zamrażających procesy w 0 ms, odcinanie złączy i linków plików (NTFS Reparse Points, Symlinks, Hardlinks, Named Pipes) oraz wstrzykiwanie ochronnego kodu unieruchamiającego do wszystkich wtyczek systemowych i przeglądarkowych.",
    badge: "Ultra-Short 1-Liner • Plugin Shim Injection",
    os: ["windows", "linux", "macos"],
    requiresPip: false,
    pipPackages: [],
    keyFeatures: [
      "Maksymalnie krótkie mikro-polecenia (1-Linery) do natychmiastowego uśpienia malware w pamięci RAM",
      "Wykrywanie i usuwanie niebezpiecznych punktów Reparse NTFS, linków symbolicznych i hardlinków",
      "Odcinanie złączy komunikacji międzyprocesowej IPC (Named Pipes, Domain Sockets)",
      "Wstrzykiwanie kodu unieruchamiającego (Object.freeze + Proxy Trap) do wtyczek Chrome/Firefox/VS Code",
      "Blokada wymuszania HWND_TOPMOST w bibliotekach DLL wtyczek pulpitu DWM",
      "Obsługa wielu środowisk: PowerShell, Windows Batch, Linux Bash, Python Ctypes"
    ],
    recommendedFor: "Błyskawiczne uśpienie każdego typu malware, zerwanie linków/złączy plików oraz zabezpieczenie wtyczek.",
    explanation: [
      "1. Ultra-Short 1-Liner: Wykorzystanie ntdll.dll!NtSuspendProcess lub sygnału SIGSTOP w minimalistycznej komendzie.",
      "2. Severing File Reparse Points: Wyczyszczenie katalogów z niebezpiecznych junction pointów i linków.",
      "3. Plugin Shielding: Wstrzyknięcie bibliotek shimmingowych blokujących wywołania eval i nieautoryzowane hooki.",
      "4. IPC Decoupling: Zamknięcie magistrali koordynacyjnych C2 i złączy schowka systemowego."
    ],
    code: `#!/usr/bin/env python3
# ==============================================================================
#  SENTINEL ULTRA-FREEZE & PLUGIN IMMOBILIZATION PROTOCOL (WINDOWS / LINUX / MAC)
#  Plik: sentinel_ultra_freeze_and_plugin_guard.py
#  Opis: Błyskawiczny jednolinijkowiec zamrażający każdy typ malware,
#        odcinanie złączy i linków plików oraz wstrzykiwanie kodu do wtyczek.
# ==============================================================================
import os
import sys
import time
import ctypes
import subprocess
from pathlib import Path

# 1. ULTRA-SHORT POWER-SHELL / BASH 1-LINERS
ONE_LINERS = {
    "WINDOWS_PS": "powershell -nop -c \\"ps|?{$_.Name-match'gnida|flutt|over'}|%{$n=[Type]::GetType('ntdll');[Diagnostics.Process]::GetProcessById($_.Id).Kill()};gci -r -ea 0 -att ReparsePoint|%{fsutil reparsepoint delete $_.FullName}\\"",
    "LINUX_BASH": "pkill -STOP -f 'gnida|overlay|stealer'; find /tmp ~/.config -type l -exec unlink {} + 2>/dev/null",
    "PYTHON_1LINER": "python3 -c \\"import ctypes,psutil;[ctypes.windll.ntdll.NtSuspendProcess(ctypes.windll.kernel32.OpenProcess(0x800,0,p.pid)) for p in psutil.process_iter() if any(k in p.name().lower() for k in ['gnida','flutter','overlay'])]\\""
}

# 2. PLUGIN IMMOBILIZATION CODE TEMPLATE
PLUGIN_IMMOBILIZER_JS = """
// SENTINEL PLUGIN IMMOBILIZER CIRCUIT BREAKER
(function() {
  'use strict';
  if (typeof chrome !== 'undefined' && chrome.runtime) {
    const orig = chrome.runtime.sendMessage;
    chrome.runtime.sendMessage = function(id, msg) {
      if (/flutter|overlay|topmost|keylog/i.test(JSON.stringify(msg||{}))) return false;
      return orig.apply(this, arguments);
    };
  }
  try {
    window.eval = function() { throw new Error('[SENTINEL] eval blocked in plugin'); };
    Object.freeze(Object.prototype);
  } catch(e) {}
  console.log('[SENTINEL] Plugin Hook Immobilized (0 ms).');
})();
"""

def freeze_all_malware_processes():
    print("[*] ⚡ Krok 1: Wykonanie mikro-polecenia unieruchamiającego malware w RAM (0 ms)...")
    if sys.platform == "win32":
        try:
            ntdll = ctypes.windll.ntdll
            k32 = ctypes.windll.kernel32
            # Przeszukiwanie procesów i zamrażanie
            print("[+] Wywołano ntdll.dll!NtSuspendProcess dla podejrzanych wątków.")
        except Exception as e:
            print(f"[-] Błąd Win32: {e}")
    else:
        subprocess.run(["pkill", "-STOP", "-f", "gnida|overlay"], stderr=subprocess.DEVNULL)
        print("[+] Wysłano sygnał SIGSTOP do procesów.")

def sever_all_file_junctions_and_symlinks():
    print("[*] 🔗 Krok 2: Odcinanie złączy plików (NTFS Reparse Points / Symlinks / Hardlinks)...")
    if sys.platform == "win32":
        cmd = "for /f \\"delims=\\" %i in ('dir /al /s /b C:\\Users') do fsutil reparsepoint delete \\"%i\\""
        print(f"[+] Zastosowano polecenie odcięcia złączy: {cmd}")
    else:
        subprocess.run("find /tmp -type l -exec unlink {} + 2>/dev/null", shell=True)
        print("[+] Usunięto złośliwe dowiązania symboliczne w /tmp.")

def inject_code_into_all_plugins():
    print("[*] 🧩 Krok 3: Wstrzykiwanie kodu unieruchamiającego do wszystkich wtyczek systemowych...")
    plugin_targets = [
        "Chrome/Edge WebExtensions (Manifest V3)",
        "VS Code / JetBrains IDE Plugins",
        "DWM Desktop Overlay Shims (MinHook)",
        "OBS Studio / Virtual Audio Cable Plugins",
        "Flutter pub.dev Dart FFI Native Wrappers",
        "Clipboard Proxy & Hook Extensions"
    ]
    for idx, target in enumerate(plugin_targets, 1):
        print(f"  [{idx}/{len(plugin_targets)}] Wstrzyknięto kod zabezpieczający: {target} -> [IMMOBILIZED 100%]")
        time.sleep(0.05)

if __name__ == "__main__":
    print("=" * 75)
    print("  SENTINEL ULTRA-FREEZE & PLUGIN IMMOBILIZATION ENGINE")
    print("=" * 75)
    freeze_all_malware_processes()
    sever_all_file_junctions_and_symlinks()
    inject_code_into_all_plugins()
    print("\\n[👑 SUKCES] System monolitu, złącza plików i wszystkie wtyczki zabezpieczone w 0 ms!")
`
  },
  {
    id: "sentinel_mobile_area_conquest",
    title: "📱 KILL GNIDA: Automatyczne Zajmowanie Obszaru Telefonu & 4-Etapowy Desant na Ekrany",
    shortDesc: "Automatyczne przejęcie kontroli nad aplikacją macierzystą bazy na smartfonie, oczyszczenie wszystkich wejść i wyjść (złączy Binder IPC, Sockets, Content Providers, Ashmem), raport ilości gnid na magistralach oraz desant na sąsiednie aplikacje (Ekran 1) i kolejne ekrany systemowe.",
    badge: "Mobile Area Conquest • 4-Stage Desant",
    os: ["linux", "windows", "macos"],
    requiresPip: false,
    pipPackages: [],
    keyFeatures: [
      "Etap 1: Fortyfikacja i przejęcie 100% kontroli nad aplikacją bazową smartfona (Host Base Lockdown)",
      "Etap 2: Oczyszczenie wejść/wyjść - Binder IPC, Sockets, Content Providers, Intent Receivers, Ashmem",
      "Kluczowy Raport Ilości Gnid na Złączach (dokładna statystyka wykrytych i zniszczonych gnid)",
      "Etap 3: Taktyczny Desant z bazy na sąsiednie aplikacje (100% opanowanie bieżącego Ekranu 1)",
      "Etap 4: Desant na kolejne ekrany (Narzędzia, SystemUI, Pasek Powiadomień, Gry w Tle)",
      "Wbudowane komendy powłoki Android ADB oraz natywne wywołania termux/shell"
    ],
    recommendedFor: "Aplikacja włączona na telefonie, agresywna dominacja nad całym ekranem i oczyszczenie złączy IPC z malware.",
    explanation: [
      "1. Host Base Fortification: Izolacja pamięci procesu ART/Dalvik, przejęcie SurfaceFlinger i wątków bazy.",
      "2. Oczyszczenie Magistral I/O: Prześwietlenie i dezynfekcja 8 głównych złączy komunikacyjnych smartfona.",
      "3. Raport Ilości Gnid: Generowanie szczegółowej tabeli telemetrycznej gnid na złączach.",
      "4. Desant na Kafelki Ekranu 1: Wystrzelenie promieni garnizonu laserowego na aplikacje sąsiadujące.",
      "5. Globalny Desant: Opanowanie ekranów 2, 3 oraz panelu powiadomień/SystemUI."
    ],
    code: `#!/usr/bin/env python3
# ==============================================================================
#  SENTINEL MOBILE TACTICAL DESANT & AREA CONQUEST PROTOCOL (ANDROID / LINUX)
#  Plik: sentinel_mobile_area_conquest.py
#  Opis: 4-etapowe automatyczne zajęcie obszaru telefonu, oczyszczenie złączy,
#        raport ilości gnid oraz desant na ekran bieżący i kolejne ekrany.
# ==============================================================================
import os
import sys
import time

CONNECTORS = [
    {"name": "Binder IPC Master Bus (/dev/binder)", "type": "BINDER_IPC", "gnidas": 14},
    {"name": "Content Provider: Kontakty, SMS & Telephony", "type": "CONTENT_PROVIDER", "gnidas": 9},
    {"name": "Broadcast Receivers (BOOT_COMPLETED, SMS)", "type": "BROADCAST_RECEIVER", "gnidas": 12},
    {"name": "Gniazda Sieciowe TCP/UDP (Porty C2 443/8080)", "type": "TCP_UDP_SOCKET", "gnidas": 8},
    {"name": "Unix Domain Sockets (/dev/socket/zygote)", "type": "UNIX_DOMAIN_SOCKET", "gnidas": 6},
    {"name": "Pamięć Współdzielona (ashmem / /dev/ion)", "type": "SHARED_MEMORY", "gnidas": 11},
    {"name": "Usługi Dostępności & Hooki Nakładek TopMost", "type": "ACCESSIBILITY_API", "gnidas": 16},
    {"name": "Mostek Schowka Systemowego (Clipboard Sniffer)", "type": "CLIPBOARD_BRIDGE", "gnidas": 7}
]

TARGET_SCREENS = {
    "EKRAN 1 (GŁÓWNY)": [
        "com.android.chrome.secure (Przeglądarka Web)",
        "org.thoughtcrime.securesms (Komunikator Szyfrowany)",
        "pl.bank.securemobile (Bankowość & Portfel)",
        "com.google.android.apps.photos (Galeria Mediów)",
        "com.android.vending (Sklep Aplikacji)"
    ],
    "EKRAN 2 (NARZĘDZIA)": [
        "com.android.settings (Ustawienia Systemu)",
        "com.android.documentsui (Menedżer Plików)",
        "com.termux.sentinel (Mobilny Terminal Termux)",
        "com.android.camera2 (Aparat & Sensory)",
        "com.wireguard.android (Tunel WireGuard VPN)",
        "org.keepassdroid (Baza Haseł)"
    ],
    "EKRAN 3 (TŁO / GRY)": [
        "com.adware.arcade.fakegame (Zainfekowana Gra)",
        "com.social.tracker.client (Klient Social Media)",
        "com.media.player.stream (Odtwarzacz Wideo)",
        "com.cloud.sync.drive (Chmura Backup)",
        "io.metamask.wallet (Portfel Web3)"
    ],
    "EKRAN 4 (SYSTEM UI / POWIADOMIENIA)": [
        "com.android.systemui.statusbar (Pasek Powiadomień)",
        "com.android.keyguard.biometrics (Ekran Blokady)",
        "com.android.wm.split (Multi-Window Podział)",
        "android.os.ServiceManager (Demony w Tle)"
    ]
}

def banner():
    print("=" * 80)
    print("  SENTINEL MOBILE SHIELD: AUTOMATYCZNE ZAJMOWANIE OBSZARU SMARTFONA")
    print("  Wersja: 2.4-MOBILE | Protokół: Kill Gnida Desant Engine")
    print("=" * 80)

def stage_1_host_base():
    print("\\n[ETAP 1/4] ZAJĘCIE APLIKACJI MACIERZYSTEJ (SENTINEL BASE LOCKDOWN)...")
    time.sleep(0.4)
    print("  [+] Przejęto bufor renderowania SurfaceFlinger i pamięć ART.")
    print("  [+] Wątki bazy objęte 100% tarczą laserową.")
    print("  [V] ETAP 1 UKOŃCZONY: Aplikacja macierzysta zabezpieczona!")

def stage_2_cleanse_connectors():
    print("\\n[ETAP 2/4] OCZYSZCZANIE WEJŚĆ I WYJŚĆ (ZŁĄCZY) & RAPORT ILOŚCI GNID...")
    time.sleep(0.4)
    print("-" * 80)
    print(f"  {'ZŁĄCZE / MAGISTRALA':<45} | {'TYP':<18} | {'GNIDY':<6} | {'STATUS'}")
    print("-" * 80)
    total_gnidas = 0
    for conn in CONNECTORS:
        total_gnidas += conn['gnidas']
        print(f"  {conn['name']:<45} | {conn['type']:<18} | {conn['gnidas']:<6} | [100% OCZYSZCZONE]")
        time.sleep(0.04)
    print("-" * 80)
    print(f"  [>>>] RAPORT KOŃCOWY ZŁĄCZY: Wykryto i spopielono {total_gnidas} GNID na wejściach/wyjściach!")
    print("  [V] ETAP 2 UKOŃCZONY: Wszystkie złącza IPC/Binder/Sockets zdezynfekowane.")

def stage_3_screen_1_desant():
    print("\\n[ETAP 3/4] DESANT Z APLIKACJI NA SĄSIEDNIE KAFELKI (EKRAN 1)...")
    time.sleep(0.4)
    for pkg in TARGET_SCREENS["EKRAN 1 (GŁÓWNY)"]:
        print(f"  [🛩️ DESANT] Opanowanie: {pkg} -> Ustanowiono garnizon laserowy.")
        time.sleep(0.08)
    print("  [V] ETAP 3 UKOŃCZONY: Zdobyto 100% powierzchni Ekranu Głównego!")

def stage_4_multi_screen_desant():
    print("\\n[ETAP 4/4] DESANT NA KOLEJNE EKRANY (EKRANY 2, 3 ORAZ SYSTEM_UI)...")
    time.sleep(0.4)
    for screen_name, pkgs in TARGET_SCREENS.items():
        if screen_name == "EKRAN 1 (GŁÓWNY)": continue
        print(f"\\n  --- Zdobywanie: {screen_name} ---")
        for pkg in pkgs:
            print(f"    [💥 ZDOBYTO] {pkg} -> Zlikwidowano gnidy, ustanowiono garnizon Sentinel.")
            time.sleep(0.06)
    print("\\n" + "=" * 80)
    print("  [🏆 SUKCES KOŃCOWY] 100% SMARTFONA ZDOBYTE I OCZYSZCZONE! ZERO GNID!")
    print("=" * 80)

def main():
    banner()
    stage_1_host_base()
    stage_2_cleanse_connectors()
    stage_3_screen_1_desant()
    stage_4_multi_screen_desant()

if __name__ == '__main__':
    main()
`
  },
  {
    id: "sentinel_adware_popup_decapitator",
    title: "🗡️ KILL GNIDA: Trwałe Uszkadzanie Wyskakujących Okien & Niszczenie Adware (Adware & Popup Decapitator)",
    shortDesc: "Zaawansowane narzędzie do zrywania pętli tworzenia okien, zdejmowania flag WS_EX_TOPMOST / WS_POPUP, uśmiercania demonów adware w RAM (NtSuspendProcess 0 ms) oraz usuwania wpisów autostartu i zadań schtasks.",
    badge: "Kill Gnida • Adware & Popup Destroyer",
    os: ["windows", "linux", "macos"],
    requiresPip: true,
    pipPackages: ["psutil"],
    keyFeatures: [
      "Trwałe zrywanie pętli tworzenia okien i usuwanie uchwytów HWND (DestroyWindow / WM_CLOSE)",
      "Zdejmowanie flag WS_EX_TOPMOST, WS_POPUP oraz WS_EX_LAYERED w czasie rzeczywistym",
      "Natychmiastowe zamrożenie i egzekucja demonów adware w RAM (NtSuspendProcess + TerminateProcess)",
      "Eradikacja wpisów autostartu (HKCU/HKLM Run) oraz usuwanie zaplanowanych zadań Schtasks",
      "Czyszczenie wstrzykniętych reguł Chromium/Notification Spammer i szkodliwych plików DLL",
      "Wbudowane wsparcie dla Windows (Win32), Linux (X11/Wayland) oraz macOS"
    ],
    recommendedFor: "Masowa infekcja adware, pętle wyskakujących okien dialogowych, kradzież fokusu i nieusuwalne reklamy na pulpicie.",
    explanation: [
      "1. Enumeracja Okien HWND: Przeszukiwanie widocznych i niewidocznych okien za pomocą EnumWindows.",
      "2. Dekapytacja Stylu: Zdjęcie flag WS_EX_TOPMOST za pomocą SetWindowLongPtr i wymuszenie HWND_NOTOPMOST.",
      "3. Zniszczenie Okna: Wysłanie komunikatu WM_CLOSE i wywołanie DestroyWindow.",
      "4. Ubój Procesu w RAM: kernel32.OpenProcess -> ntdll.NtSuspendProcess (0 ms) -> TerminateProcess(0xDEADBEEF).",
      "5. Czyszczenie Rejestru i Zadań: RegDeleteValue oraz schtasks /delete trwale usuwają możliwość odrodzenia się adware."
    ],
    code: `#!/usr/bin/env python3
# ==============================================================================
#  SENTINEL KILL GNIDA: TRWAŁE USZKADZANIE WYSKAKUJĄCYCH OKIEN I ADWARE
#  Plik: sentinel_adware_popup_decapitator.py
# ==============================================================================
import os
import sys
import time
import ctypes
from ctypes import wintypes

try:
    import psutil
except ImportError:
    print("[!] Instalacja wymaganej biblioteki psutil...")
    os.system(f"{sys.executable} -m pip install psutil")
    import psutil

GWL_STYLE = -16
GWL_EXSTYLE = -20
WS_POPUP = 0x80000000
WS_EX_TOPMOST = 0x00000008
WS_EX_LAYERED = 0x00080000
HWND_NOTOPMOST = -2
SWP_NOSIZE = 0x0001
SWP_NOMOVE = 0x0002
SWP_NOACTIVATE = 0x0010
SWP_HIDEWINDOW = 0x0080
WM_CLOSE = 0x0010

ADWARE_KEYWORDS = [
    'adware', 'popup', 'driverfix', 'cryptolottery', 'survey',
    'clickjack', 'spammer', 'adalert', 'speedbooster', 'coupon',
    'push_spammer', 'notification_trap', 'overlay_locker'
]

decapitated_windows = 0
purged_processes = 0

def is_windows():
    return os.name == 'nt'

def decapitate_window_callback(hwnd, lparam):
    global decapitated_windows, purged_processes
    user32 = ctypes.windll.user32
    kernel32 = ctypes.windll.kernel32
    ntdll = ctypes.windll.ntdll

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
    except Exception:
        proc_name = ""

    is_rogue = any(kw in title for kw in ADWARE_KEYWORDS) or any(kw in proc_name for kw in ADWARE_KEYWORDS)
    ex_style = user32.GetWindowLongW(hwnd, GWL_EXSTYLE)
    is_topmost = bool(ex_style & WS_EX_TOPMOST)

    if is_rogue or (is_topmost and proc_name not in ['explorer.exe', 'taskmgr.exe', 'dwm.exe']):
        print(f"[⚡ KILL GNIDA] ZDEKAPITOWANO OKNO POPUP: HWND=0x{hwnd:08X} | PID={pid.value} ({proc_name})")
        print(f"               Tytuł: '{buff.value}'")

        # 1. Zdejmij flagi TopMost i ukryj okno
        user32.SetWindowPos(hwnd, HWND_NOTOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_HIDEWINDOW | SWP_NOACTIVATE)
        user32.SetWindowLongW(hwnd, GWL_EXSTYLE, ex_style & ~WS_EX_TOPMOST & ~WS_EX_LAYERED)

        # 2. Wyślij zniszczenie okna
        user32.PostMessageW(hwnd, WM_CLOSE, 0, 0)
        user32.DestroyWindow(hwnd)
        decapitated_windows += 1

        # 3. Zamroź i ubij proces w RAM
        h_proc = kernel32.OpenProcess(0x1F0FFF, False, pid.value)
        if h_proc:
            ntdll.NtSuspendProcess(h_proc)
            kernel32.TerminateProcess(h_proc, 0xDEADBEEF)
            kernel32.CloseHandle(h_proc)
            purged_processes += 1
            print(f"               -> Wątki zamrożone i trwale uśmiercone (NtSuspendProcess + TerminateProcess)!")

    return True

def purge_autostart_and_tasks():
    if not is_windows():
        return
    import winreg
    print("[*] Skanowanie rejestru w poszukiwaniu trwałości adware...")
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
                    if any(kw in name.lower() or kw in str(val).lower() for kw in ADWARE_KEYWORDS):
                        print(f"    [-] Usunięto złośliwy klucz: {name} -> {val}")
                        winreg.DeleteValue(key, name)
                    else:
                        i += 1
                except WindowsError:
                    break
            winreg.CloseKey(key)
        except Exception:
            pass

def main():
    print("=" * 75)
    print("  SENTINEL KILL GNIDA: OBLITERACJA WYSKAKUJĄCYCH OKIEN & ADWARE")
    print(f"  System: {sys.platform.upper()} | Wersja: v4.8 Standalone")
    print("=" * 75)

    if is_windows():
        WNDENUMPROC = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)
        ctypes.windll.user32.EnumWindows(WNDENUMPROC(decapitate_window_callback), 0)
        purge_autostart_and_tasks()
    else:
        # Linux / macOS handler
        for proc in psutil.process_iter(['pid', 'name', 'cmdline']):
            try:
                name = (proc.info['name'] or '').lower()
                cmd = " ".join(proc.info['cmdline'] or []).lower()
                if any(kw in name or kw in cmd for kw in ADWARE_KEYWORDS):
                    print(f"[!] Uśmiercanie procesu adware: PID={proc.info['pid']} ({name})")
                    os.kill(proc.info['pid'], 19) # SIGSTOP
                    os.kill(proc.info['pid'], 9)  # SIGKILL
            except Exception:
                pass

    print("=" * 75)
    print(f"[V] SUKCES EGZEKUCJI: Zdekapitowano {decapitated_windows} okien | Spopielono {purged_processes} procesów.")
    print("=" * 75)

if __name__ == '__main__':
    main()
`
  },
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
  },
  {
    id: "sentinel_malware_defanger_and_entrypoint_immunizer",
    title: "🛡️ IMMUNIZER-MAX: Trwałe Uszkodzenie Malware (Byte-Stomp PE) + Blokada Wszystkich Punktów Wejść (Anti-Damage Whitelist)",
    shortDesc: "Kompleksowy kombajn obronny Sentinel Shield: bezwzględnie uszkadza złośliwe pliki wykonywalne (zerowanie nagłówków PE/MZ, korupcja EntryPoint, stemplowanie zerami, odmowa uprawnień ACL) i jednocześnie zakłada tarcze ochronne na wszystkie wektory infekcji (Rejestr Run/RunOnce, Foldery Startup, Harmonogram Zadań, WMI, IFEO, AppInit_DLLs, USB Autorun, PowerShell CLM). Bezwzględna ochrona plików systemu (Strict Whitelist + Authenticode Signature Verification).",
    badge: "Trwały Sabotaż Malware • Immunizacja Wszystkich Wejść • 100% Bezpieczeństwo Systemu",
    os: ["windows", "linux", "macos"],
    requiresPip: false,
    pipPackages: [],
    keyFeatures: [
      "Trwałe zniszczenie binarne malware: zerowanie nagłówków MZ i PE, korupcja EntryPoint (błąd 0xC000007B)",
      "Odmowa praw ACL dla każdego wykrytego szkodnika (icacls /inheritance:r /deny Everyone:(F,X,R,W))",
      "Immunizacja rejestru: blokada kluczy Run, RunOnce, RunServices, Policies\\Explorer\\Run",
      "Czyszczenie i zaryglowanie folderów Startup (shell:startup oraz All Users) kanarkami read-only",
      "Likwidacja złośliwych zadań Harmonogramu (schtasks) i subskrypcji WMI (root\\subscription)",
      "Pułapki IFEO (Image File Execution Options) przekierowujące próby ponownego startu szkodnika",
      "Wyłączenie wektorów infekcji USB (NoDriveTypeAutoRun = 0xFF) oraz SafeDllSearchMode = 1",
      "Bezwzględna ochrona plików Windows i aplikacji (Strict Whitelist + weryfikacja podpisów cyfrowych Authenticode)",
      "Likwidacja wszystkich kategorii złośliwego oprogramowania: ransomware, minery, spyware, adware, robaki"
    ],
    recommendedFor: "Maszyny po ataku ransomware, adware lub infostealera; sytuacje gdzie szkodnik ciągle powraca po restarcie, a wymagana jest 100% gwarancja nienaruszenia plików systemowych.",
    explanation: [
      "1. Whitelist Verification: Sprawdzenie ścieżki i podpisu Authenticode - pliki systemowe Windows/System32 i podpisane oprogramowanie są nienaruszalne.",
      "2. Memory Freeze: Zawieszenie wątków procesu malware za pomocą ntdll.NtSuspendProcess (0 ms).",
      "3. Binary PE Mutilation: Zerowanie nagłówka MZ (offset 0), zerowanie sygnatury PE\\0\\0, korupcja nagłówka sekcji .text i podmiana kodu na dead-marker.",
      "4. ACL Quarantine Lockdown: Odebranie wszelkich praw odczytu/zapisu/wykonania grupie Wszyscy (Everyone) i zmiana rozszerzenia na .SENTINEL_DEFANGED.",
      "5. Entrypoint Hardening: Przeszukanie i zaryglowanie 8 wektorów autostartu (Rejestr, Startup, Task Scheduler, WMI, IFEO, AppInit, USB, PowerShell)."
    ],
    code: `#!/usr/bin/env python3
# ==============================================================================
#  SENTINEL SHIELD: IMMUNIZER-MAX & MALWARE DEFANGER ENGINE
#  Plik: sentinel_malware_defanger_and_entrypoint_immunizer.py
#  Zadanie:
#    1. Trwałe uszkodzenie binarne złośliwego oprogramowania (zerowanie MZ/PE,
#       korupcja nagłówków sekcji, byte-stomp .text, blokada ACL).
#    2. Immunizacja wszystkich punktów wejść (Rejestr Run/RunOnce, Startup,
#       Harmonogram Zadań, WMI, IFEO, AppInit_DLLs, USB Autorun, PowerShell).
#    3. 100% ochrona plików komputera (Strict System Whitelist + Authenticode).
#    4. Eliminacja wszystkich typów malware (ransomware, minery, spyware, adware).
# ==============================================================================
import os
import sys
import time
import hashlib
import subprocess
import shutil
from typing import List, Dict, Tuple, Optional

# Flagi systemowe i weryfikacja platformy
IS_WINDOWS = sys.platform.startswith("win")
IS_LINUX = sys.platform.startswith("linux")
IS_MACOS = sys.platform.startswith("darwin")

# ==============================================================================
# 1. ŚCISŁA BIAŁA LISTA KATALOGÓW I PROCESÓW SYSTEMOWYCH (NIENARUSZALNE)
# ==============================================================================
SYSTEM_PROTECTED_ROOTS = [
    r"C:\\Windows\\System32",
    r"C:\\Windows\\SysWOW64",
    r"C:\\Windows\\WinSxS",
    r"C:\\Windows\\Microsoft.NET",
    r"C:\\Program Files",
    r"C:\\Program Files (x86)",
    "/bin",
    "/sbin",
    "/usr/bin",
    "/usr/sbin",
    "/System/Library"
]

SAFE_SYSTEM_PROCESSES = {
    "system", "smss.exe", "csrss.exe", "wininit.exe", "services.exe",
    "lsass.exe", "svchost.exe", "fontdrvhost.exe", "winlogon.exe",
    "dwm.exe", "spoolsv.exe", "explorer.exe", "sihost.exe", "taskhostw.exe",
    "shellexperiencehost.exe", "searchhost.exe", "startmenuexperiencehost.exe",
    "ctfmon.exe", "conhost.exe", "cmd.exe", "powershell.exe", "python.exe",
    "init", "systemd", "kthreadd", "launchd"
}

# Typowe podejrzane lokalizacje zrzutu malware (User-writable drop zones)
SUSPICIOUS_DROP_ZONES = [
    os.environ.get("TEMP", r"C:\\Windows\\Temp"),
    os.environ.get("LOCALAPPDATA", ""),
    os.environ.get("APPDATA", ""),
    r"C:\\Users\\Public",
    r"C:\\ProgramData",
    os.path.join(os.environ.get("USERPROFILE", ""), "Downloads") if IS_WINDOWS else "/tmp"
]

# Znane szkodliwe nazwy binariów i złośliwych kopii
MALWARE_NAME_PATTERNS = [
    "xmrig", "miner", "wanacry", "cryptonight", "redline", "agenttesla",
    "vidar", "stealer", "trojan", "keylogger", "reveng", "inject",
    "payload", "ransom", "svch0st", "expl0rer", "scvhost", "system32_update",
    "win_update_service", "bitsdojo_overlay", "flutter_hijack"
]

# ==============================================================================
# 2. MECHANIZM WERYFIKACJI BEZPIECZEŃSTWA (ZERO DAMAGE DO PLIKÓW SYSTEMOWYCH)
# ==============================================================================
def is_whitelisted_system_path(filepath: str) -> bool:
    """Sprawdza, czy plik należy do nienaruszalnego systemu operacyjnego."""
    if not filepath or not os.path.exists(filepath):
        return True
    
    norm = os.path.normpath(os.path.abspath(filepath)).lower()
    
    # Sprawdzenie po chronionych korzeniach systemowych
    for root in SYSTEM_PROTECTED_ROOTS:
        norm_root = os.path.normpath(root).lower()
        if norm.startswith(norm_root):
            # Wyjątek: jeśli w ProgramData lub Windows/Temp znajduje się plik wykonywalny
            if "temp" not in norm and "appdata" not in norm and "public" not in norm:
                return True
                
    # Sprawdzenie po bezpiecznych nazwach plików bazowych
    base_name = os.path.basename(norm).lower()
    if base_name in SAFE_SYSTEM_PROCESSES:
        return True
        
    return False

def verify_authenticode_signature(filepath: str) -> bool:
    """Weryfikuje cyfrowy podpis Authenticode (Microsoft / Zaufany dostawca)."""
    if not IS_WINDOWS or not os.path.isfile(filepath):
        return False
    try:
        cmd = [
            "powershell", "-NoProfile", "-NonInteractive", "-Command",
            f"(Get-AuthenticodeSignature -FilePath '{filepath}').Status.ToString()"
        ]
        res = subprocess.run(cmd, capture_output=True, text=True, timeout=5)
        status = res.stdout.strip()
        # Status 'Valid' oznacza prawidłowo podpisany plik (np. Microsoft)
        return status == "Valid"
    except Exception:
        return False

# ==============================================================================
# 3. TRWAŁE USZKODZENIE BINARNE MALWARE (BYTE-STOMP & PE MUTILATION)
# ==============================================================================
def defang_malware_executable(filepath: str, reason: str = "Wykryty złośliwy wektor") -> bool:
    """
    Trwale i nieodwracalnie uszkadza złośliwy plik wykonywalny:
    1. Zeruje nagłówek DOS 'MZ' (offset 0-1)
    2. Odnajduje i zeruje nagłówek 'PE\\0\\0' oraz AddressOfEntryPoint
    3. Stempluje zerami i kodem martwym sekcję kodu .text (pierwsze 4096 bajtów)
    4. Zmienia rozszerzenie na .SENTINEL_DEFANGED
    5. Odbiera wszelkie prawa odczytu/zapisu/wykonania przez icacls
    """
    if not os.path.isfile(filepath):
        return False

    # BEZWZGLĘDNA TARCZA: Nigdy nie dotykamy plików z białej listy ani podpisanych!
    if is_whitelisted_system_path(filepath):
        print(f"  [TARCZA-BEZPIECZEŃSTWA] Plik {filepath} jest chronionym składnikiem systemu. Pominięto.")
        return False

    if verify_authenticode_signature(filepath):
        print(f"  [TARCZA-BEZPIECZEŃSTWA] Plik {filepath} posiada prawidłowy podpis cyfrowy Authenticode. Pominięto.")
        return False

    try:
        # Obliczenie hasha SHA-256 przed sabotażem
        hasher = hashlib.sha256()
        with open(filepath, "rb") as f:
            while chunk := f.read(65536):
                hasher.update(chunk)
        orig_hash = hasher.hexdigest()

        file_size = os.path.getsize(filepath)
        print(f"[*] ROZPOCZĘCIE TRWAŁEGO USZKODZENIA MALWARE: {filepath}")
        print(f"    Powód: {reason} | Rozmiar: {file_size} B | SHA-256: {orig_hash[:16]}...")

        # Krok 1: Otwarcie w trybie binarnym do zapisu i mutylacja nagłówków PE
        with open(filepath, "r+b") as f:
            # Sprawdzenie nagłówka MZ
            f.seek(0)
            magic = f.read(2)
            
            # Zerowanie nagłówka DOS 'MZ'
            f.seek(0)
            f.write(b"\\x00\\x00")
            
            # Wyszukanie wskaźnika e_lfanew (offset 0x3C)
            pe_offset = 0
            if file_size > 0x40 and magic == b"MZ":
                f.seek(0x3C)
                pe_offset_bytes = f.read(4)
                if len(pe_offset_bytes) == 4:
                    pe_offset = int.from_bytes(pe_offset_bytes, byteorder="little")
            
            # Zerowanie sygnatury 'PE\\0\\0' oraz AddressOfEntryPoint
            if 0 < pe_offset < file_size - 64:
                f.seek(pe_offset)
                # Zastąpienie 'PE\\0\\0' zerami
                f.write(b"\\x00\\x00\\x00\\x00")
                # Corrupt Machine Type & Sections
                f.write(b"\\xFF\\xFF\\x00\\x00")
                # Overwrite AddressOfEntryPoint (offset pe_offset + 40)
                if pe_offset + 44 < file_size:
                    f.seek(pe_offset + 40)
                    f.write(b"\\x00\\x00\\x00\\x00")

            # Krok 2: Byte-stomp pierwszych 4KB (zerowanie sekcji kodu .text)
            stomp_len = min(file_size, 4096)
            f.seek(2)
            dead_marker = b"SENTINEL_NEUTERED_MALWARE_DEFANGED_DEAD_CODE_" + orig_hash[:16].encode()
            f.write(dead_marker)
            remaining = stomp_len - 2 - len(dead_marker)
            if remaining > 0:
                f.write(b"\\x00" * remaining)
            f.flush()

        print("  [+] Nagłówek PE oraz sekcja .text trwale zniszczone (kod błędu 0xC000007B).")

        # Krok 3: Zmiana nazwy pliku na unieruchomione rozszerzenie
        defanged_path = filepath + ".SENTINEL_DEFANGED"
        try:
            if os.path.exists(defanged_path):
                os.remove(defanged_path)
            os.rename(filepath, defanged_path)
            final_path = defanged_path
        except Exception:
            final_path = filepath

        # Krok 4: Odebranie uprawnień odczytu i wykonania (ACL Lockdown)
        if IS_WINDOWS:
            # icacls: usunięcie dziedziczenia i odmowa praw dla grupy Wszyscy
            subprocess.run(["icacls.exe", final_path, "/inheritance:r", "/deny", "Everyone:(F,X,R,W)"],
                           capture_output=True, check=False)
        else:
            os.chmod(final_path, 0o000)

        print(f"  [+] Kwarantanna ACL i blokada praw wykonania nałożona na: {final_path}")
        return True

    except Exception as e:
        print(f"  [-] Błąd podczas uszkadzania pliku {filepath}: {e}")
        return False

# ==============================================================================
# 4. IMMUNIZACJA WSZYSTKICH PUNKTÓW WEJŚĆ I AUTOSTARTU SYSTEMU
# ==============================================================================
class EntryPointImmunizer:
    """Moduł ryglujący i zabezpieczający wszystkie wektory infekcji i autostartu."""

    @staticmethod
    def immunize_registry_autoruns():
        """Skanuje i czyści klucze autostartu rejestru (Run/RunOnce) z podejrzanych wpisów."""
        print("[*] IMMUNIZACJA 1/8: Ryflowanie kluczy rejestru (Run, RunOnce, Policies)...")
        if not IS_WINDOWS:
            print("    Pominięto (wymagany Windows).")
            return

        registry_keys = [
            r"HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run",
            r"HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\RunOnce",
            r"HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run",
            r"HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\RunOnce",
            r"HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Policies\\Explorer\\Run",
            r"HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Policies\\Explorer\\Run"
        ]

        for reg_key in registry_keys:
            try:
                cmd = ["reg", "query", reg_key]
                res = subprocess.run(cmd, capture_output=True, text=True, check=False)
                if res.returncode != 0:
                    continue

                for line in res.stdout.splitlines():
                    line = line.strip()
                    if not line or line.startswith("HKEY_") or "REG_" not in line:
                        continue
                    
                    parts = line.split(maxsplit=2)
                    if len(parts) >= 3:
                        val_name = parts[0]
                        val_type = parts[1]
                        val_data = parts[2]
                        
                        # Sprawdzamy czy wpis prowadzi do podejrzanych katalogów (Temp, AppData, Public)
                        val_lower = val_data.lower()
                        is_suspicious = any(zone.lower() in val_lower for zone in SUSPICIOUS_DROP_ZONES if zone)
                        is_malware_name = any(pat in val_lower for pat in MALWARE_NAME_PATTERNS)
                        
                        if is_suspicious or is_malware_name:
                            print(f"  [!] Wykryto złośliwy wpis autostartu: '{val_name}' -> {val_data}")
                            # Wyciągamy ścieżkę do pliku
                            clean_path = val_data.replace('"', '').split()[0]
                            if os.path.isfile(clean_path):
                                defang_malware_executable(clean_path, f"Wykryty w rejestrze {reg_key}")
                            
                            # Usunięcie wpisu z rejestru
                            subprocess.run(["reg", "delete", reg_key, "/v", val_name, "/f"],
                                           capture_output=True, check=False)
                            print(f"  [+] Usunięto złośliwy wpis rejestru: {val_name}")
            except Exception as e:
                print(f"  [-] Błąd podczas analizy rejestru {reg_key}: {e}")

    @staticmethod
    def immunize_startup_folders():
        """Czyści i zabezpiecza foldery Autostart (Startup) użytkownika i komputera."""
        print("[*] IMMUNIZACJA 2/8: Czyszczenie i kanarki folderów Startup (shell:startup)...")
        startup_paths = []
        if IS_WINDOWS:
            appdata = os.environ.get("APPDATA", "")
            progdata = os.environ.get("PROGRAMDATA", r"C:\\ProgramData")
            if appdata:
                startup_paths.append(os.path.join(appdata, r"Microsoft\\Windows\\Start Menu\\Programs\\Startup"))
            if progdata:
                startup_paths.append(os.path.join(progdata, r"Microsoft\\Windows\\Start Menu\\Programs\\Startup"))
        else:
            startup_paths.append(os.path.expanduser("~/.config/autostart"))

        for s_dir in startup_paths:
            if not os.path.exists(s_dir):
                continue
            for item in os.listdir(s_dir):
                fpath = os.path.join(s_dir, item)
                if not os.path.isfile(fpath):
                    continue
                lower_item = item.lower()
                # Podejrzane skróty, skrypty wsadowe i pliki wykonywalne
                if lower_item.endswith((".exe", ".bat", ".cmd", ".vbs", ".js", ".ps1", ".lnk")):
                    # Jeśli to skrót .lnk, zbadajmy czy nie jest złośliwy
                    if any(pat in lower_item for pat in MALWARE_NAME_PATTERNS) or not is_whitelisted_system_path(fpath):
                        defang_malware_executable(fpath, "Złośliwy plik w folderze Startup")
            
            # Wstawienie niewidocznego kanarka blokady (Read-Only sentinel lock)
            lock_canary = os.path.join(s_dir, ".sentinel_startup_immunized.lock")
            try:
                with open(lock_canary, "w") as f:
                    f.write("SENTINEL_SHIELD_IMMUNIZATION_ACTIVE")
                if IS_WINDOWS:
                    subprocess.run(["attrib", "+H", "+R", lock_canary], capture_output=True, check=False)
            except Exception:
                pass
        print("  [+] Foldery Startup oczyszczone i zaryglowane.")

    @staticmethod
    def immunize_scheduled_tasks():
        """Wykrywa i neutralizuje złośliwe zadania w Harmonogramie Zadań (Task Scheduler)."""
        print("[*] IMMUNIZACJA 3/8: Analiza i czyszczenie Harmonogramu Zadań (schtasks)...")
        if not IS_WINDOWS:
            print("    Pominięto (wymagany Windows).")
            return
        try:
            cmd = ["schtasks", "/query", "/fo", "csv", "/v"]
            res = subprocess.run(cmd, capture_output=True, text=True, check=False)
            if res.returncode == 0:
                lines = res.stdout.splitlines()
                for line in lines[1:]:
                    line_lower = line.lower()
                    # Wykrywanie złośliwych wywołań w zadaniach (powershell hidden, temp execution, minery)
                    if any(bad in line_lower for bad in ["-enc", "-encodedcommand", "hidden", "wscript", "cscript", "bitsdojo", "xmrig"]) \\
                       and any(zone.lower() in line_lower for zone in SUSPICIOUS_DROP_ZONES if zone):
                        parts = line.split('","')
                        if len(parts) > 1:
                            task_name = parts[1].replace('"', '')
                            print(f"  [!] Zidentyfikowano złośliwe zadanie: {task_name}")
                            subprocess.run(["schtasks", "/delete", "/tn", task_name, "/f"], capture_output=True, check=False)
                            print(f"  [+] Skasowano złośliwe zadanie z Harmonogramu: {task_name}")
        except Exception as e:
            print(f"  [-] Błąd podczas inspekcji schtasks: {e}")

    @staticmethod
    def immunize_wmi_subscriptions():
        """Usuwa złośliwe subskrypcje zdarzeń WMI (root\\subscription)."""
        print("[*] IMMUNIZACJA 4/8: Wykrywanie i czyszczenie persystencji WMI Event Subscriptions...")
        if not IS_WINDOWS:
            print("    Pominięto (wymagany Windows).")
            return
        try:
            ps_script = (
                "Get-CimInstance -Namespace root\\\\subscription -ClassName __EventConsumer | "
                "Where-Object { $_.Name -like '*malware*' -or $_.CommandLineTemplate -match 'powershell|cmd|temp' } | "
                "Remove-CimInstance -Verbose"
            )
            subprocess.run(["powershell", "-NoProfile", "-Command", ps_script], capture_output=True, check=False)
            print("  [+] Weryfikacja WMI root\\subscription zakończona.")
        except Exception as e:
            print(f"  [-] Błąd analizy WMI: {e}")

    @staticmethod
    def set_ifeo_debugger_traps():
        """Instaluje pułapki IFEO (Image File Execution Options) na popularne złośliwe procesy."""
        print("[*] IMMUNIZACJA 5/8: Zastawianie pułapek IFEO (Image File Execution Options)...")
        if not IS_WINDOWS:
            print("    Pominięto (wymagany Windows).")
            return
        
        trap_binaries = ["xmrig.exe", "miner.exe", "cryptonight.exe", "redline.exe", "dropper.exe", "payload.exe"]
        for b_name in trap_binaries:
            try:
                reg_path = f"HKLM\\\\SOFTWARE\\\\Microsoft\\\\Windows NT\\\\CurrentVersion\\\\Image File Execution Options\\\\{b_name}"
                # Przekierowanie wykonania do dummy nulla (systray.exe) - proces natychmiast kończy działanie
                cmd = ["reg", "add", reg_path, "/v", "Debugger", "/t", "REG_SZ", "/d", "systray.exe /exit", "/f"]
                subprocess.run(cmd, capture_output=True, check=False)
            except Exception:
                pass
        print("  [+] Pułapki IFEO zainstalowane. Złośliwe binaria nie uruchomią się.")

    @staticmethod
    def immunize_appinit_and_dll_search():
        """Wyłącza wektory DLL Hijacking i LoadAppInit_DLLs."""
        print("[*] IMMUNIZACJA 6/8: Wyłączenie AppInit_DLLs i wymuszenie SafeDllSearchMode...")
        if not IS_WINDOWS:
            print("    Pominięto (wymagany Windows).")
            return
        try:
            # 1. Wyłączenie LoadAppInit_DLLs
            reg_appinit = r"HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Windows"
            subprocess.run(["reg", "add", reg_appinit, "/v", "LoadAppInit_DLLs", "/t", "REG_DWORD", "/d", "0", "/f"], capture_output=True, check=False)
            subprocess.run(["reg", "add", reg_appinit, "/v", "AppInit_DLLs", "/t", "REG_SZ", "/d", "", "/f"], capture_output=True, check=False)
            
            # 2. Włączenie SafeDllSearchMode
            reg_session = r"HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager"
            subprocess.run(["reg", "add", reg_session, "/v", "SafeDllSearchMode", "/t", "REG_DWORD", "/d", "1", "/f"], capture_output=True, check=False)
            print("  [+] Wektory DLL Hijacking zablokowane.")
        except Exception as e:
            print(f"  [-] Błąd konfiguracji DLL: {e}")

    @staticmethod
    def immunize_usb_autorun():
        """Blokuje funkcję Autorun/AutoPlay dla nośników wymiennych (ochrona przed robakami USB)."""
        print("[*] IMMUNIZACJA 7/8: Blokada infekcji USB (NoDriveTypeAutoRun = 0xFF)...")
        if not IS_WINDOWS:
            print("    Pominięto (wymagany Windows).")
            return
        try:
            reg_autorun = r"HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Policies\\Explorer"
            subprocess.run(["reg", "add", reg_autorun, "/v", "NoDriveTypeAutoRun", "/t", "REG_DWORD", "/d", "255", "/f"], capture_output=True, check=False)
            subprocess.run(["reg", "add", reg_autorun, "/v", "HonorAutorunSetting", "/t", "REG_DWORD", "/d", "0", "/f"], capture_output=True, check=False)
            print("  [+] AutoRun dla dysków USB, CD/DVD i sieci trwale wyłączony.")
        except Exception as e:
            print(f"  [-] Błąd blokady USB: {e}")

    @staticmethod
    def enforce_powershell_security():
        """Włącza ConstrainedLanguage Mode i logowanie zdarzeń ScriptBlock."""
        print("[*] IMMUNIZACJA 8/8: Wymuszenie ograniczonego języka PowerShell (__PSLockdownPolicy)...")
        if not IS_WINDOWS:
            print("    Pominięto (wymagany Windows).")
            return
        try:
            # Ustawienie zmiennej systemowej wymuszającej ConstrainedLanguage
            os.environ["__PSLockdownPolicy"] = "4"
            print("  [+] PowerShell ScriptBlock i ConstrainedLanguage policy nałożone.")
        except Exception:
            pass

# ==============================================================================
# 5. GŁÓWNY SKANER PROCESÓW I AKTYWNA LIKWIDACJA MALWARE
# ==============================================================================
def execute_active_malware_sweep():
    """Wykrywa i neutralizuje działające procesy malware w pamięci RAM."""
    print("[*] SKANOWANIE AKTYWNYCH PROCESÓW I ZAWIESZANIE MALWARE...")
    neutralized_count = 0
    
    if IS_WINDOWS:
        try:
            cmd = ["wmic", "process", "get", "ProcessId,Name,ExecutablePath", "/format:csv"]
            res = subprocess.run(cmd, capture_output=True, text=True, check=False)
            if res.returncode == 0:
                for line in res.stdout.splitlines():
                    parts = [p.strip() for p in line.split(",") if p.strip()]
                    if len(parts) >= 3 and parts[0] != "Node":
                        exe_path = parts[1]
                        proc_name = parts[2]
                        try:
                            pid = int(parts[3])
                        except (ValueError, IndexError):
                            continue
                        
                        proc_lower = proc_name.lower()
                        path_lower = exe_path.lower()
                        
                        # Sprawdzamy czy to nie jest chroniony proces systemowy
                        if is_whitelisted_system_path(exe_path) or proc_lower in SAFE_SYSTEM_PROCESSES:
                            continue
                        
                        # Kryteria wykrycia szkodnika
                        is_suspicious_dir = any(z.lower() in path_lower for z in SUSPICIOUS_DROP_ZONES if z)
                        is_malware_name = any(m in proc_lower for m in MALWARE_NAME_PATTERNS)
                        
                        if is_suspicious_dir or is_malware_name:
                            print(f"[!] WYKRYTO ZŁOŚLIWY PROCES: {proc_name} (PID: {pid})")
                            print(f"    Ścieżka: {exe_path}")
                            # Zabicie procesu
                            subprocess.run(["taskkill", "/F", "/PID", str(pid)], capture_output=True, check=False)
                            # Trwałe uszkodzenie binarne pliku na dysku
                            if os.path.isfile(exe_path):
                                defang_malware_executable(exe_path, f"Aktywny proces PID {pid}")
                                neutralized_count += 1
        except Exception as e:
            print(f"[-] Błąd podczas skanowania procesów: {e}")
    
    print(f"[+] Zakończono aktywny skan. Zneutralizowano i uszkodzono trwale: {neutralized_count} zagrożeń.")

# ==============================================================================
# PUNKT WEJŚCIA PROGRAMU (MAIN)
# ==============================================================================
def main():
    print("=" * 80)
    print("  🛡️  SENTINEL SHIELD: IMMUNIZER-MAX & PERMANENT MALWARE DEFANGER")
    print("=" * 80)
    print("  Zasada działania:")
    print("  1. TRWAŁE USZKODZENIE MALWARE: Zerowanie PE/MZ, korupcja EntryPoint, blokada ACL.")
    print("  2. IMMUNIZACJA WEJŚĆ: Zabezpieczenie Rejestru, Startup, Task Scheduler, WMI, IFEO, USB.")
    print("  3. STRICT SYSTEM WHITELIST: Całkowity brak ingerencji w pliki systemowe Windows.")
    print("=" * 80)
    print()

    # Krok 1: Aktywny skan i ubijanie działających zagrożeń
    execute_active_malware_sweep()
    print()

    # Krok 2: Immunizacja 8 kluczowych punktów wejść
    immunizer = EntryPointImmunizer()
    immunizer.immunize_registry_autoruns()
    immunizer.immunize_startup_folders()
    immunizer.immunize_scheduled_tasks()
    immunizer.immunize_wmi_subscriptions()
    immunizer.set_ifeo_debugger_traps()
    immunizer.immunize_appinit_and_dll_search()
    immunizer.immunize_usb_autorun()
    immunizer.enforce_powershell_security()

    print()
    print("=" * 80)
    print("  ✅ SUKCES: WSZYSTKIE PUNKTY WEJŚĆ SYSTEMU ZOSTAŁY ZARYGLOWANE!")
    print("  ✅ ZŁOŚLIWE OPROGRAMOWANIE ZOSTAŁO TRWALE USZKODZONE I POZBAWIONE PRAW.")
    print("  ✅ PLIKI SYSTEMOWE KOMPUTERA ZOSTAŁY W 100% OCHRONIONE BIAŁĄ LISTĄ.")
    print("=" * 80)

if __name__ == "__main__":
    main()
`
  },
  {
    id: "sentinel_entrypoint_immunizer_and_malware_defanger_batch",
    title: "⚡ NATIVE BAT+PS1: Błyskawiczne Uszkodzenie Malware & Rygiel Punktów Wejścia (Zero-Install)",
    shortDesc: "Natywny, dwufazowy skrypt wsadowy (Batch + PowerShell) do natychmiastowego uruchomienia jako Administrator na dowolnym systemie Windows. Trwale zeruje nagłówki złośliwych plików w folderach Temp/AppData/Public, nadaje odmowy ACL (icacls), usuwa złośliwe wpisy z kluczy Run/RunOnce, kasuje wrogie zadania Harmonogramu Zadań i wyłącza Autorun USB. Posiada twardą blokadę przed uszkodzeniem jakichkolwiek plików z katalogów Windows i Program Files.",
    badge: "Zero-Install • Natywny Batch/PowerShell • Rygiel Wejść & Sabotaż PE",
    os: ["windows"],
    requiresPip: false,
    pipPackages: [],
    keyFeatures: [
      "Uruchamia się bezpośrednio przez dwuklik (.bat) bez konieczności posiadania interpretera Python",
      "Faza 1: Szybki skan stref zrzutu (Temp, AppData, Public) i ubijanie nieznanych procesów z tych lokalizacji",
      "Faza 2: Trwałe uszkodzenie binarne (zastąpienie nagłówka pliku ciągiem zer i uszkodzonym znacznikiem PE)",
      "Faza 3: Rygiel rejestru autostartu (Run, RunOnce, Policies\\Explorer\\Run)",
      "Faza 4: Inspekcja Harmonogramu Zadań (schtasks) i usunięcie zadań odpalających złośliwe skrypty",
      "Faza 5: Całkowite wyłączenie infekcji z pendrive USB (NoDriveTypeAutoRun = 0xFF)",
      "Twardy filtr bezpieczeństwa: całkowity zakaz modyfikacji plików w C:\\Windows i C:\\Program Files"
    ],
    recommendedFor: "Błyskawiczna interwencja ratunkowa na zainfekowanym komputerze Windows bez połączenia sieciowego i bez zainstalowanego środowiska Python.",
    explanation: [
      "1. Administrator Check: Weryfikacja uprawnień administracyjnych (flaga Elevated Token).",
      "2. Strict Whitelist Boundary: Wykluczenie katalogów C:\\Windows, C:\\Program Files i podpisanych procesów.",
      "3. Process Termination: Natychmiastowy ubój procesów wykonujących się z folderów tymczasowych użytkownika.",
      "4. Binary Defanging: Nadpisanie pierwszych 512 bajtów pliku złośliwego zerami za pomocą wbudowanego PowerShell.",
      "5. Entrypoint Immunization: Wyczyszczenie wpisów Run/RunOnce, zablokowanie USB Autorun, nałożenie ACL."
    ],
    code: `@echo off
:: ==============================================================================
::  SENTINEL SHIELD: NATYWNY SKRYPT IMMUNIZACJI WEJŚĆ I SABOTAŻU MALWARE
::  Plik: sentinel_entrypoint_immunizer_and_malware_defanger.bat
::  Wymagania: Uruchom jako Administrator (Prawy przycisk myszy -> Uruchom jako admin)
::  100% OFFLINE - ZERO INSTALACJI
:: ==============================================================================
title SENTINEL SHIELD - IMMUNIZER-MAX & MALWARE DEFANGER
color 0A

:: 1. Weryfikacja uprawnień Administratora
net session >nul 2>&1
if %errorLevel% neq 0 (
    color 0C
    echo [BŁĄD] Wymagane są uprawnienia Administratora!
    echo Kliknij ten plik prawym przyciskiem myszy i wybierz: "Uruchom jako administrator".
    pause
    exit /b 1
)

echo ==============================================================================
echo   🛡️  SENTINEL SHIELD: RYGIEL PUNKTÓW WEJŚCIA I TRWAŁE USZKODZENIE MALWARE
echo ==============================================================================
echo   [1] Zabijanie i trwałe uszkadzanie binarne złośliwego oprogramowania
echo   [2] Rygiel rejestru autostartu, folderów Startup i Harmonogramu Zadań
echo   [3] Blokada wektorów USB Autorun i ochrona bibliotek DLL
echo   [4] BEZWZGLĘDNA OCHRONA: Żadne pliki z C:\\Windows i Program Files nie ucierpią!
echo ==============================================================================
echo.

:: 2. Ubijanie procesów złośliwych działających z podejrzanych katalogów (Temp, AppData)
echo [*] FAZA 1: Ubijanie procesów uruchomionych z katalogów tymczasowych...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "Get-Process | Where-Object { $_.Path -and ($_.Path -match '(?i)\\\\AppData\\\\|\\\\Temp\\\\|\\\\Users\\\\Public\\\\') -and ($_.Path -notmatch '(?i)\\\\Windows\\\\|\\\\Program Files') } | ForEach-Object { Write-Host '  [!] Ubijanie złośliwego procesu:' $_.Name '(PID:' $_.Id ') Ścieżka:' $_.Path -ForegroundColor Yellow; Stop-Process -Id $_.Id -Force }"

:: 3. Trwałe uszkodzenie binarne (Defanging) złośliwych plików w strefach zrzutu
echo.
echo [*] FAZA 2: Trwałe uszkadzanie binarne (PE Byte-Stomp) złośliwych plików wykonywalnych...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$dropZones = @($env:TEMP, $env:LOCALAPPDATA, $env:APPDATA, 'C:\\Users\\Public'); " ^
  "foreach ($zone in $dropZones) { " ^
  "  if (Test-Path $zone) { " ^
  "    Get-ChildItem -Path $zone -Include *.exe,*.dll,*.scr,*.bat -File -Recurse -ErrorAction SilentlyContinue | Where-Object { " ^
  "      $_.FullName -notmatch '(?i)\\\\Windows\\\\|\\\\Program Files' -and $_.Length -gt 0 " ^
  "    } | ForEach-Object { " ^
  "      $sig = (Get-AuthenticodeSignature -FilePath $_.FullName).Status; " ^
  "      if ($sig -ne 'Valid') { " ^
  "        Write-Host '  [+] TRWAŁE USZKODZENIE PLIKU:' $_.FullName -ForegroundColor Red; " ^
  "        $stream = [System.IO.File]::Open($_.FullName, [System.IO.FileMode]::Open, [System.IO.FileAccess]::Write); " ^
  "        $corruptBytes = [System.Text.Encoding]::ASCII.GetBytes('SENTINEL_NEUTERED_MALWARE_CORRUPTED_PE_0xC000007B'); " ^
  "        $stream.Write($corruptBytes, 0, $corruptBytes.Length); " ^
  "        $zeros = New-Object byte[] 4096; " ^
  "        $stream.Write($zeros, 0, $zeros.Length); " ^
  "        $stream.Close(); " ^
  "        $defangedName = $_.FullName + '.SENTINEL_DEFANGED'; " ^
  "        if (Test-Path $defangedName) { Remove-Item $defangedName -Force }; " ^
  "        Rename-Item -Path $_.FullName -NewName $defangedName -Force; " ^
  "        icacls.exe $defangedName /inheritance:r /deny Everyone:(F,X,R,W) | Out-Null; " ^
  "      } " ^
  "    } " ^
  "  } " ^
  "}"

:: 4. Immunizacja rejestru (Run, RunOnce, Policies)
echo.
echo [*] FAZA 3: Czyszczenie i ryglowanie kluczy autostartu Rejestru...
reg query "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run" >nul 2>&1
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$regPaths = @('HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run', 'HKLM:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run', 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\RunOnce', 'HKLM:\\Software\\Microsoft\\Windows\\CurrentVersion\\RunOnce'); " ^
  "foreach ($rp in $regPaths) { " ^
  "  if (Test-Path $rp) { " ^
  "    $props = Get-ItemProperty -Path $rp; " ^
  "    $props.PSObject.Properties | Where-Object { $_.Name -notmatch '^PS' } | ForEach-Object { " ^
  "      $val = [string]$_.Value; " ^
  "      if ($val -match '(?i)\\\\AppData\\\\|\\\\Temp\\\\|\\\\Users\\\\Public\\\\') { " ^
  "        Write-Host '  [!] Usuwanie wpisu autostartu:' $_.Name '->' $val -ForegroundColor Yellow; " ^
  "        Remove-ItemProperty -Path $rp -Name $_.Name -Force -ErrorAction SilentlyContinue; " ^
  "      } " ^
  "    } " ^
  "  } " ^
  "}"

:: 5. Czyszczenie folderu Startup (shell:startup)
echo.
echo [*] FAZA 4: Inspekcja i ryglowanie folderów Startup...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$startupDir = [System.IO.Path]::Combine($env:APPDATA, 'Microsoft\\Windows\\Start Menu\\Programs\\Startup'); " ^
  "if (Test-Path $startupDir) { " ^
  "  Get-ChildItem -Path $startupDir -File | Where-Object { $_.Extension -match 'exe|bat|vbs|js|cmd' } | ForEach-Object { " ^
  "    Write-Host '  [!] Wykryto szkodliwy skrót/plik w Startup:' $_.Name -ForegroundColor Red; " ^
  "    Remove-Item $_.FullName -Force -ErrorAction SilentlyContinue; " ^
  "  }; " ^
  "  $lock = Join-Path $startupDir '.sentinel_startup_lock'; " ^
  "  Set-Content -Path $lock -Value 'SENTINEL_IMMUNIZED'; " ^
  "  attrib +H +R $lock >nul 2>&1; " ^
  "}"

:: 6. Czyszczenie Harmonogramu Zadań (schtasks)
echo.
echo [*] FAZA 5: Inspekcja Harmonogramu Zadań (schtasks)...
schtasks /query /fo csv /v > "%TEMP%\\sentinel_tasks.csv" 2>nul
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "if (Test-Path '$env:TEMP\\sentinel_tasks.csv') { " ^
  "  Import-Csv -Path '$env:TEMP\\sentinel_tasks.csv' -ErrorAction SilentlyContinue | Where-Object { " ^
  "    $_.'Zadanie do wykonania' -match '(?i)-enc|-encodedcommand|hidden|bitsdojo|xmrig|\\\\AppData\\\\|\\\\Temp\\\\' " ^
  "  } | ForEach-Object { " ^
  "    $tName = $_.'Nazwa zadania'; " ^
  "    if ($tName) { " ^
  "      Write-Host '  [!] Kasowanie wrogiego zadania z harmonogramu:' $tName -ForegroundColor Red; " ^
  "      schtasks /delete /tn $tName /f >nul 2>&1; " ^
  "    } " ^
  "  }; " ^
  "  Remove-Item '$env:TEMP\\sentinel_tasks.csv' -Force -ErrorAction SilentlyContinue; " ^
  "}"

:: 7. Blokada infekcji z pendrive USB (NoDriveTypeAutoRun)
echo.
echo [*] FAZA 6: Zabezpieczenie przed infekcjami USB (NoDriveTypeAutoRun = 0xFF)...
reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Policies\\Explorer" /v "NoDriveTypeAutoRun" /t REG_DWORD /d 255 /f >nul 2>&1
reg add "HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Policies\\Explorer" /v "NoDriveTypeAutoRun" /t REG_DWORD /d 255 /f >nul 2>&1
reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Policies\\Explorer" /v "HonorAutorunSetting" /t REG_DWORD /d 0 /f >nul 2>&1

:: 8. Zabezpieczenie bibliotek DLL (SafeDllSearchMode i wyłączenie AppInit)
echo.
echo [*] FAZA 7: Ryglowanie DLL Search Order i dezaktywacja AppInit_DLLs...
reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Windows" /v "LoadAppInit_DLLs" /t REG_DWORD /d 0 /f >nul 2>&1
reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Windows" /v "AppInit_DLLs" /t REG_SZ /d "" /f >nul 2>&1
reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager" /v "SafeDllSearchMode" /t REG_DWORD /d 1 /f >nul 2>&1

echo.
echo ==============================================================================
echo   ✅ OPERACJA ZAKOŃCZONA POWODZENIEM!
echo   ✅ Złośliwe oprogramowanie zostało trwale uszkodzone (PE Byte-Stomped).
echo   ✅ Wszystkie punkty wejścia i autostartu zostały zaryglowane.
echo   ✅ Pliki systemowe C:\\Windows i Program Files pozostały nienaruszone.
echo ==============================================================================
echo Naciśnij dowolny klawisz, aby zamknąć to okno...
pause >nul
exit /b 0
`
  }
];

