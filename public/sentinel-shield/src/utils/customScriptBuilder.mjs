export function generateCustomPythonScript(config) {
  const isPeCorruption = config.action === "corrupt_pe" || config.action === "hybrid_sabotage";
  const isAclLockout = config.action === "acl_lockout" || config.action === "hybrid_sabotage";
  const peMethod = config.peCorruptionMethod || "zero_mz_and_pe";
  const inheritanceStrip = config.aclInheritanceRemoval !== false;
  if (config.os === "linux") {
    return `"""
=============================================================================
NIESTANDARDOWY SKRYPT PYTHON - LINUX FLUTTER OVERLAY KILLER & SABOTAŻ ELF (100% OFFLINE)
=============================================================================
Konfiguracja:
- Interwał sprawdzania: ${config.pollIntervalMs} ms
- Akcja: ${config.action === "corrupt_pe" ? "Trwałe uszkodzenie nagłówka ELF (Magic Byte Zeroing \\x7fELF)" : config.action === "acl_lockout" ? "Blokada uprawnień systemu plików (chmod 000 + chattr +i)" : config.action === "hybrid_sabotage" ? "Hybrydowy Sabotaż: Freeze (SIGSTOP) + Uszkodzenie ELF + chmod 000" : config.action === "quarantine_lock" ? "Kwarantanna (chmod 000 + SIGSTOP + SIGKILL)" : config.action === "suspend" ? "Zamrożenie procesu (SIGSTOP)" : "Zabicie procesu (SIGKILL)"}
=============================================================================
Instalacja narzędzi:
  sudo apt install xdotool wmctrl x11-utils
  pip install psutil
=============================================================================
"""
import subprocess
import time
import psutil
import os
import sys

WHITELIST = set(${JSON.stringify(config.whitelist)})
KEYWORDS = ${JSON.stringify(config.processKeywords)}

def corrupt_elf_header(file_path):
    """Trwale niszczy nagłówek ELF pliku binarnego Linux (Magic Bytes \\x7fELF)."""
    if not file_path or not os.path.exists(file_path):
        return False
    try:
        with open(file_path, "r+b") as f:
            magic = f.read(4)
            if magic == b"\\x7fELF":
                f.seek(0)
                # Zerowanie nagłówka ELF i pierwszego 1 KB pliku
                f.write(b"\\x00" * 1024)
                f.flush()
                print(f"[+] [SABOTAŻ ELF] Zniszczono nagłówek binarny pliku: {file_path}")
                print(f"    System Linux odrzuci próbę uruchomienia z błędem 'Exec format error' (ENOEXEC).")
                return True
    except Exception as e:
        print(f"[-] Błąd uszkadzania nagłówka ELF: {e}")
    return False

def lock_file_permissions(file_path):
    """Blokuje uprawnienia do pliku binarnego na poziomie systemu plików."""
    if not file_path or not os.path.exists(file_path):
        return False
    try:
        # 1. Odebranie wszelkich uprawnień (rwx) dla wszystkich użytkowników
        os.chmod(file_path, 0o000)
        print(f"[+] [BLOKADA ACL] Nadano uprawnienia chmod 000 dla: {file_path}")
        
        # 2. Próba nadania atrybutu immutable (niezmienny)
        try:
            subprocess.run(["chattr", "+i", file_path], stderr=subprocess.DEVNULL, stdout=subprocess.DEVNULL)
            print(f"[+] [IMMUTABLE] Nadano atrybut 'chattr +i' (plik zablokowany przed modyfikacją).")
        except Exception:
            pass
        return True
    except Exception as e:
        print(f"[-] Błąd blokowania uprawnień: {e}")
        return False

def process_action(proc):
    pid = proc.info['pid']
    name = proc.info['name']
    print("=" * 65)
    print(f"[!] WYKRYTO FLUTTERA / MALWARE: PID {pid} ({name})")
    
    ${config.action === "corrupt_pe" ? `try:
        proc.suspend()
        exe_path = proc.exe()
        corrupt_elf_header(exe_path)
        proc.kill()
        print(f"[+] [SUKCES] Plik {name} trwale uszkodzony i proces PID {pid} zabity.")
    except Exception as e:
        print(f"[-] Błąd akcji: {e}")` : config.action === "acl_lockout" ? `try:
        proc.suspend()
        exe_path = proc.exe()
        lock_file_permissions(exe_path)
        proc.kill()
        print(f"[+] [SUKCES] Uprawnienia pliku {name} zablokowane i proces PID {pid} zabity.")
    except Exception as e:
        print(f"[-] Błąd akcji: {e}")` : config.action === "hybrid_sabotage" ? `try:
        proc.suspend()
        print(f"[+] [1. FREEZE] Proces PID {pid} zamrożony w RAM.")
        exe_path = proc.exe()
        corrupt_elf_header(exe_path)
        lock_file_permissions(exe_path)
        proc.kill()
        print(f"[+] [SUKCES] Pełny sabotaż i likwidacja procesu {name} zakończona sukcesem.")
    except Exception as e:
        print(f"[-] Błąd akcji: {e}")` : config.action === "quarantine_lock" ? `try:
        proc.suspend()
        exe_path = proc.exe()
        lock_file_permissions(exe_path)
        proc.kill()
        print(f"[+] [SUKCES] Kwarantanna i zabicie PID {pid}")
    except Exception as e:
        os.system(f"kill -9 {pid}")` : config.action === "suspend" ? `proc.suspend()
    print(f"[+] [ZAMROŻONO] Wstrzymano proces (SIGSTOP) PID {pid}")` : `proc.kill()
    print(f"[+] [ZLIKWIDOWANO] Zabito proces PID {pid}")`}
    print("=" * 65)

def kill_flutter_overlay():
    for proc in psutil.process_iter(['pid', 'name', 'cmdline']):
        try:
            name = proc.info['name'].lower()
            cmdline = " ".join(proc.info['cmdline'] or []).lower()

            if name in WHITELIST:
                continue

            matches_keyword = any(k in name or k in cmdline for k in KEYWORDS)
            if matches_keyword:
                process_action(proc)
        except (psutil.NoSuchProcess, psutil.AccessDenied):
            pass

if __name__ == "__main__":
    print("[*] Skaner Linux aktywny (100% OFFLINE). Interwał: ${config.pollIntervalMs} ms...")
    try:
        while True:
            kill_flutter_overlay()
            time.sleep(${config.pollIntervalMs / 1e3})
    except KeyboardInterrupt:
        print("\\n[*] Zatrzymano.")
`;
  }
  return `"""
=============================================================================
SPERSONALIZOWANY STRAŻNIK ANTY-OVERLAY & ANTY-MALWARE (WINDOWS)
TRWAŁY SABOTAŻ PLIKU WYKONYWALNEGO (PE HEADER CORRUPTION & ACL LOCKOUT)
=============================================================================
Tryb pracy: 100% OFFLINE (Brak połączeń sieciowych, pełna integralność lokalna)
Konfiguracja:
- Wykrywanie TopMost: ${config.checkTopMostFlag ? "TAK" : "NIE"}
- Wykrywanie Pełnego Ekranu: ${config.checkFullScreenBounds ? "TAK" : "NIE"}
- Skanowanie DLL Fluttera: ${config.checkFlutterDlls ? "TAK" : "NIE"}
- Akcja Defensywna: ${config.action === "corrupt_pe" ? "TRWAŁE USZKODZENIE NAGŁÓWKA PE (DOS MZ & PE Signature Invalidation)" : config.action === "acl_lockout" ? "BLOKADA ACL (icacls /inheritance:r /deny Everyone:(F,X,R,W))" : config.action === "hybrid_sabotage" ? "HYBRYDOWY PANCERNY SABOTAŻ (Freeze RAM + Uszkodzenie PE + Blokada ACL + IFEO)" : config.action === "quarantine_lock" ? "UNIERUCHOMIENIE & KWARANTANNA (Freeze RAM + icacls + IFEO)" : config.action.toUpperCase()}
- Metoda Sabotażu PE: ${peMethod === "zero_mz_and_pe" ? "Zerowanie sygnatury MZ (0x5A4D) i offsetu PE w nagłówku" : peMethod === "random_urandom" ? "Kryptograficzne nadpisanie pierwszego 1 KB nagłówka (os.urandom)" : "Wyczyszczenie pierwszego 1024 bajtów zerami (0x00)"}
- Usunięcie dziedziczenia ACL: ${inheritanceStrip ? "TAK (/inheritance:r)" : "NIE"}
- Blokada rejestru IFEO (Anti-Respawn): ${config.enableIfeoBlock ? "TAK" : "NIE"}
- Interwał skanowania: ${config.pollIntervalMs} ms
=============================================================================
Uruchomienie w wierszu poleceń jako Administrator:
  python custom_overlay_sentinel.py
=============================================================================
"""
import time
import os
import sys
import struct
import ctypes
from ctypes import wintypes
import psutil
${config.hotkey ? "import keyboard\n" : ""}
user32 = ctypes.windll.user32
kernel32 = ctypes.windll.kernel32
ntdll = ctypes.windll.ntdll
advapi32 = ctypes.windll.advapi32

# Stałe Win32 API
GWL_EXSTYLE = -20
WS_EX_TOPMOST = 0x00000008
SW_MINIMIZE = 6
HWND_NOTOPMOST = -2
SWP_NOSIZE = 0x0001
SWP_NOMOVE = 0x0002
SWP_SHOWWINDOW = 0x0040
PROCESS_TERMINATE = 0x0001
PROCESS_SUSPEND_RESUME = 0x0800
PROCESS_QUERY_LIMITED_INFORMATION = 0x1000

# Bezpieczne pobieranie funkcji stylu okna (kompatybilność x86 / x64)
if hasattr(user32, "GetWindowLongPtrW"):
    GetWindowLongPtr = user32.GetWindowLongPtrW
    GetWindowLongPtr.argtypes = [wintypes.HWND, ctypes.c_int]
    GetWindowLongPtr.restype = wintypes.LPARAM
else:
    GetWindowLongPtr = user32.GetWindowLongW
    GetWindowLongPtr.argtypes = [wintypes.HWND, ctypes.c_int]
    GetWindowLongPtr.restype = wintypes.LONG

# Biała lista procesów chronionych przed jakimkolwiek sabotażem
WHITELIST = set(${JSON.stringify(config.whitelist.map((w) => w.toLowerCase()))})

# Słowa kluczowe procesów i biblioteki Fluttera
FLUTTER_MODULES = {"flutter_windows.dll", "flutter_engine.dll", "flutter_embedder.dll"}
PROCESS_KEYWORDS = ${JSON.stringify(config.processKeywords.map((k) => k.toLowerCase()))}

def get_screen_size():
    return user32.GetSystemMetrics(0), user32.GetSystemMetrics(1)

def is_topmost_window(hwnd):
    try:
        ex_style = GetWindowLongPtr(hwnd, GWL_EXSTYLE)
        return bool(ex_style & WS_EX_TOPMOST)
    except Exception:
        return False

def is_fullscreen_window(hwnd, screen_w, screen_h):
    rect = wintypes.RECT()
    if user32.GetWindowRect(hwnd, ctypes.byref(rect)):
        w = rect.right - rect.left
        h = rect.bottom - rect.top
        return (w >= screen_w * 0.9 and h >= screen_h * 0.9), w, h
    return False, 0, 0

def inspect_process(hwnd):
    pid = wintypes.DWORD()
    user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
    if pid.value == 0:
        return None, None
    try:
        proc = psutil.Process(pid.value)
        return pid.value, proc
    except Exception:
        return pid.value, None

def get_exe_path(pid):
    """Pobiera pełną ścieżkę do pliku wykonywalnego na dysku."""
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

def freeze_process_threads(pid):
    """Błyskawicznie zamraża wszystkie wątki procesu w pamięci RAM."""
    h = kernel32.OpenProcess(PROCESS_SUSPEND_RESUME, False, pid)
    if h:
        ntdll.NtSuspendProcess(h)
        kernel32.CloseHandle(h)
        return True
    return False

# =============================================================================
# MODUŁ 1: TRWAŁE USZKADZANIE NAGŁÓWKA PE (DOS MZ & PE HEADER CORRUPTION)
# =============================================================================
def corrupt_pe_header(exe_path):
    """
    Trwale niszczy strukturę Portable Executable (PE) pliku wykonywalnego na dysku.
    Zeruje sygnaturę DOS 'MZ' (0x5A4D), wskaźnik e_lfanew (0x3C) oraz sygnaturę PE 'PE\\0\\0'.
    
    REZULTAT:
    System Windows PE Loader (ntdll.dll!LdrpInitializeProcess) przy jakiejkolwiek
    próbie uruchomienia zwróci błąd krytyczny STATUS_INVALID_IMAGE_FORMAT (0xC000007B)
    z komunikatem: 'Ta aplikacja nie może działać na Twoim komputerze'.
    Plik staje się w 100% bezużyteczny i niemożliwy do uruchomienia.
    """
    if not exe_path or not os.path.exists(exe_path):
        print(f"[-] [SABOTAŻ PE] Plik nie istnieje lub brak ścieżki: {exe_path}")
        return False

    try:
        # Zdejmij atrybuty tylko-do-odczytu/ukryty jeśli istnieją
        kernel32.SetFileAttributesW(exe_path, 0x80) # FILE_ATTRIBUTE_NORMAL
        
        with open(exe_path, "r+b") as f:
            # 1. Sprawdź sygnaturę DOS (0x00 - 0x02)
            f.seek(0)
            dos_magic = f.read(2)
            if dos_magic != b"MZ":
                print(f"[!] [SABOTAŻ PE] Plik nie posiada sygnatury MZ lub został już wcześniej uszkodzony.")
            
            # 2. Odczytaj offset nagłówka PE (e_lfanew pod adresem 0x3C)
            f.seek(0x3C)
            e_lfanew_bytes = f.read(4)
            pe_offset = 0
            if len(e_lfanew_bytes) == 4:
                pe_offset = struct.unpack("<I", e_lfanew_bytes)[0]

            # 3. Zastosuj wybraną metodę zniszczenia nagłówka
            ${peMethod === "random_urandom" ? `f.seek(0)
            # Nadpisanie pierwszych 2048 bajtów losowymi śmieciami kryptograficznymi
            garbage = os.urandom(2048)
            f.write(garbage)
            f.flush()` : peMethod === "wipe_first_1kb" ? `f.seek(0)
            # Wyzerowanie całego bloku nagłówków DOS i NT (1024 bajty)
            f.write(b"\\x00" * 1024)
            f.flush()` : `# Precyzyjny sabotaż:
            # a) Zniszcz sygnaturę DOS MZ (zamiana na \\x00\\x00 lub \\xDE\\xAD)
            f.seek(0)
            f.write(b"\\xDE\\xAD")
            
            # b) Zniszcz wskaźnik do nagłówka PE pod adresem 0x3C
            f.seek(0x3C)
            f.write(b"\\xFF\\xFF\\xFF\\xFF")
            
            # c) Jeśli zlokalizowano nagłówek PE, nadpisz sygnaturę 'PE\\0\\0' (0x50 0x45 0x00 0x00)
            if 0 < pe_offset < 1048576:
                try:
                    f.seek(pe_offset)
                    f.write(b"\\x00\\x00\\x00\\x00\\xFF\\xFF\\xFF\\xFF")
                except Exception:
                    pass
            
            # d) Nadpisz pierwsze 512 bajtów zerami
            f.seek(2)
            f.write(b"\\x00" * 510)
            f.flush()`}

        print(f"[+] [SUKCES - SABOTAŻ PE] Pomyślnie zniszczono nagłówek PE pliku: {exe_path}")
        print(f"    [!] Loader Windows (LdrpInitializeProcess) odrzuci plik z błędem 0xC000007B (STATUS_INVALID_IMAGE_FORMAT).")
        return True
    except PermissionError:
        print(f"[-] [SABOTAŻ PE] Plik zablokowany przez proces. Próba wymuszenia po zabiciu wątków...")
        return False
    except Exception as e:
        print(f"[-] [SABOTAŻ PE] Błąd podczas modyfikacji binarnej: {e}")
        return False

# =============================================================================
# MODUŁ 2: BLOKADA UPRAWNIEŃ SYSTEMU PLIKÓW (ACL / DACL LOCKOUT)
# =============================================================================
def lock_file_acl(exe_path):
    """
    Definitywnie blokuje uprawnienia na poziomie Access Control List (DACL) w NTFS.
    Odbiera uprawnienia do uruchamiania (Execute), odczytu (Read), zapisu (Write)
    i pełnej kontroli dla wszystkich użytkowników (SID S-1-1-0 / Everyone / Wszyscy)
    oraz zeruje dziedziczenie uprawnień.
    """
    if not exe_path or not os.path.exists(exe_path):
        return False

    try:
        print(f"[*] [BLOKADA ACL] Konfiguracja restrykcji NTFS dla: {exe_path}")
        
        # 1. Usunięcie dziedziczenia uprawnień (izolacja obiektu)
        ${inheritanceStrip ? `cmd_inherit = f'icacls "{exe_path}" /inheritance:r >nul 2>&1'
        os.system(cmd_inherit)` : ""}

        # 2. Nadanie explicite reguły DENY dla grupy Wszyscy (SID: *S-1-1-0 / Everyone)
        # Uprawnienia: F = Pełna kontrola, X = Wykonywanie, R = Odczyt, W = Zapis
        cmd_deny = f'icacls "{exe_path}" /deny *S-1-1-0:(F,X,R,W) >nul 2>&1'
        os.system(cmd_deny)

        # 3. Dodatkowa blokada przez standardową nazwę grupy Everyone
        os.system(f'icacls "{exe_path}" /deny Everyone:(F,X,R,W) >nul 2>&1')

        # 4. Ustawienie atrybutów systemowych (Ukryty + Systemowy + Tylko do odczytu)
        kernel32.SetFileAttributesW(exe_path, 0x01 | 0x02 | 0x04) # READONLY | HIDDEN | SYSTEM

        print(f"[+] [SUKCES - BLOKADA ACL] Uprawnienia pliku zostały odcięte (Access Denied).")
        print(f"    Żaden użytkownik ani proces potomny nie może odczytać ani uruchomić tego pliku.")
        return True
    except Exception as e:
        print(f"[-] [BLOKADA ACL] Błąd konfiguracji ACL: {e}")
        return False

def block_via_ifeo(proc_name):
    """Rejestruje atrapę debuggera w Image File Execution Options (IFEO)."""
    try:
        cmd = f'reg add "HKLM\\\\SOFTWARE\\\\Microsoft\\\\Windows NT\\\\CurrentVersion\\\\Image File Execution Options\\\\{proc_name}" /v Debugger /t REG_SZ /d "systray.exe" /f >nul 2>&1'
        os.system(cmd)
        print(f"[+] [IFEO LOCK] Dodano wpis rejestru blokujący autostart '{proc_name}'.")
    except Exception:
        pass

def check_flutter_signatures(proc):
    if not proc:
        return False, ""
    try:
        name = proc.name().lower()
        if name in WHITELIST:
            return False, "whitelist"
        
        if any(k in name for k in PROCESS_KEYWORDS):
            return True, f"Nazwa procesu '{name}'"

        cmdline = " ".join(proc.cmdline() or []).lower()
        if any(k in cmdline for k in PROCESS_KEYWORDS):
            return True, f"Wiersz poleceń: '{cmdline}'"

        ${config.checkFlutterDlls ? `if hasattr(proc, "memory_maps"):
            for mm in proc.memory_maps():
                dll = os.path.basename(mm.path).lower()
                if dll in FLUTTER_MODULES:
                    return True, f"Załadowana biblioteka silnika Fluttera: {dll}"` : ""}
    except Exception:
        pass
    return False, ""

def neutralize_overlay(hwnd, pid, proc_name, reason):
    print("=" * 70)
    print(f"[!] WYKRYTO BLOKUJĄCY PROCES MALWARE / OVERLAY!")
    print(f"    Proces : {proc_name} (PID: {pid})")
    print(f"    Powód  : {reason}")
    ${config.playAlertSound ? "ctypes.windll.user32.MessageBeep(0xFFFFFFFF)\n" : ""}
    
    # 1. Natychmiastowe ukrycie i minimalizacja okna z pulpitu
    try:
        user32.ShowWindow(hwnd, 0)
        user32.SetWindowPos(hwnd, 1, 0, 0, 0, 0, 0x0001 | 0x0002 | 0x0080)
    except Exception:
        pass

    ${config.action === "corrupt_pe" ? `# KROK 1: Zamrożenie wątków w pamięci RAM (NtSuspendProcess)
    freeze_process_threads(pid)
    print(f"[+] [1. FREEZE] Wszystkie wątki PID {pid} zostały zatrzymane w pamięci RAM.")

    # KROK 2: Pobranie ścieżki do pliku na dysku
    exe_file = get_exe_path(pid)

    # KROK 3: Zabicie procesu w pamięci, aby zwolnić uchwyt do pliku na dysku
    try:
        p = psutil.Process(pid)
        p.kill()
        time.sleep(0.05)
    except Exception:
        os.system(f"taskkill /F /PID {pid} >nul 2>&1")

    # KROK 4: TRWAŁE USZKODZENIE NAGŁÓWKA PE
    if exe_file:
        corrupt_pe_header(exe_file)

    print(f"[+] [SUKCES] Zlikwidowano proces {proc_name} i unieszkodliwiono plik binarany na dysku.")` : config.action === "acl_lockout" ? `# KROK 1: Zamrożenie wątków w RAM
    freeze_process_threads(pid)
    print(f"[+] [1. FREEZE] Zamrożono wątki PID {pid}.")

    # KROK 2: Pobranie ścieżki
    exe_file = get_exe_path(pid)

    # KROK 3: BLOKADA UPRAWNIEŃ ACL (icacls Deny)
    if exe_file:
        lock_file_acl(exe_file)

    # KROK 4: Zabicie procesu
    try:
        p = psutil.Process(pid)
        p.kill()
    except Exception:
        os.system(f"taskkill /F /PID {pid} >nul 2>&1")

    print(f"[+] [SUKCES] Uprawnienia pliku {proc_name} zostały całkowicie zablokowane.")` : config.action === "hybrid_sabotage" ? `# KROK 1: Błyskawiczne zamrożenie w RAM
    freeze_process_threads(pid)
    print(f"[+] [1. FREEZE] Zamrożono proces PID {pid} w pamięci RAM (NtSuspendProcess).")

    # KROK 2: Pobranie ścieżki do pliku wykonywalnego
    exe_file = get_exe_path(pid)

    # KROK 3: Zakończenie procesu w celu odblokowania uchwytu
    try:
        p = psutil.Process(pid)
        p.kill()
        time.sleep(0.05)
    except Exception:
        os.system(f"taskkill /F /PID {pid} >nul 2>&1")

    # KROK 4: USZKODZENIE NAGŁÓWKA PE + BLOKADA ACL + IFEO
    if exe_file:
        corrupt_pe_header(exe_file)
        lock_file_acl(exe_file)
    
    ${config.enableIfeoBlock ? "block_via_ifeo(proc_name)\n" : ""}
    print(f"[+] [SUKCES] Wykonano pełny potrójny sabotaż (PE Header Zeroing + ACL Deny + IFEO)!")` : config.action === "quarantine_lock" ? `# 1. ZAMROŻENIE WĄTKÓW (Freeze w RAM)
    freeze_process_threads(pid)
    print(f"[+] [ZAMROŻONO] Wszystkie wątki procesu PID {pid} są zatrzymane.")

    # 2. KWARANTANNA PLIKU NA DYSKU
    exe_file = get_exe_path(pid)
    if exe_file and os.path.exists(exe_file):
        try:
            # Zmiana nazwy na .quarantined_lock
            os.rename(exe_file, exe_file + ".quarantined_lock")
            print(f"[+] [KWARANTANNA] Zmieniono nazwę: {exe_file}.quarantined_lock")
        except Exception:
            # Fallback - odebranie uprawnień do uruchomienia
            lock_file_acl(exe_file)

    # 3. BLOKADA W REJESTRZE WINDOWS (IFEO)
    ${config.enableIfeoBlock ? `block_via_ifeo(proc_name)` : ""}

    # 4. DEFINITYWNE ZABICIE PROCESU
    try:
        p = psutil.Process(pid)
        p.kill()
        print(f"[+] [SUKCES] Zlikwidowano proces {proc_name} (PID: {pid})")
    except Exception:
        os.system(f"taskkill /F /PID {pid} >nul 2>&1")` : config.action === "suspend" ? `freeze_process_threads(pid)
    print(f"[+] [SUKCES] Proces PID {pid} został trwale ZAMROŻONY w pamięci RAM.")` : config.action === "strip_topmost" ? `user32.SetWindowPos(hwnd, HWND_NOTOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_SHOWWINDOW)
    user32.ShowWindow(hwnd, SW_MINIMIZE)
    print(f"[+] [SUKCES] Zdjęto atrybut TOPMOST i zminimalizowano okno!")` : config.action === "minimize" ? `user32.ShowWindow(hwnd, SW_MINIMIZE)
    print(f"[+] [SUKCES] Zminimalizowano okno nakładki.")` : `try:
        p = psutil.Process(pid)
        p.kill()
        print(f"[+] [SUKCES] Proces {proc_name} (PID: {pid}) został natychmiast ZABITY!")
    except Exception:
        os.system(f"taskkill /F /PID {pid} >nul 2>&1")`}
    print("=" * 70)

def scan_windows():
    screen_w, screen_h = get_screen_size()

    def callback(hwnd, lparam):
        if not user32.IsWindowVisible(hwnd):
            return True
        if hwnd in (user32.GetDesktopWindow(), user32.GetShellWindow()):
            return True

        pid, proc = inspect_process(hwnd)
        if not proc:
            return True

        proc_name = proc.name().lower()
        if proc_name in WHITELIST:
            return True

        is_top = is_topmost_window(hwnd) if ${config.checkTopMostFlag} else False
        is_full, w, h = is_fullscreen_window(hwnd, screen_w, screen_h) if ${config.checkFullScreenBounds} else (False, 0, 0)
        is_flt, flt_reason = check_flutter_signatures(proc)

        if (is_top and is_full) or (is_flt and (is_top or is_full)) or (is_flt and "flutter" in proc_name):
            reason = f"TopMost={is_top}, Fullscreen={is_full} ({w}x{h})"
            if is_flt:
                reason += f" | {flt_reason}"
            neutralize_overlay(hwnd, pid, proc_name, reason)

        return True

    EnumProc = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)
    user32.EnumWindows(EnumProc(callback), 0)

${config.hotkey ? `def on_panic_hotkey():
    print("\\n[!] Wciśnięto skrót awaryjny (${config.hotkey})! Błyskawiczny skan...")
    scan_windows()
` : ""}
if __name__ == "__main__":
    print("[*] ==========================================================================")
    print("[*] ANTY-OVERLAY SENTINEL: PE CORRUPTOR & ACL DEFENSE (100% OFFLINE)")
    print(f"[*] Interwał skanowania : ${config.pollIntervalMs} ms.")
    print(f"[*] Tryb reakcji        : ${config.action.toUpperCase()}")
    ${config.hotkey ? `print(f"[*] Skrót awaryjny      : [${config.hotkey.toUpperCase()}]")
    keyboard.add_hotkey("${config.hotkey}", on_panic_hotkey)` : ""}
    print("[*] Naciśnij Ctrl+C aby zatrzymać.")
    print("[*] ==========================================================================")
    
    try:
        while True:
            scan_windows()
            time.sleep(${config.pollIntervalMs / 1e3})
    except KeyboardInterrupt:
        print("\\n[*] Zakończono monitorowanie.")
`;
}

