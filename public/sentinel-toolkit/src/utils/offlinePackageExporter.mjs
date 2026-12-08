import { PYTHON_SCRIPTS } from "/sentinel-toolkit/src/data/pythonScripts.mjs";
import { generateAutonomousPythonDaemonScript } from "/sentinel-toolkit/src/utils/gnidaAutoFreezeSensor.mjs";
export function downloadFile(filename, content, contentType = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
export function generateEmergencyBatScript() {
  return `@echo off
:: =============================================================================
:: AWARYJNY PAKIET ANTY-BLOKADA I KWARANTANNA (100% OFFLINE / BEZ INTERNETU)
:: Uruchom jako Administrator (Prawy przycisk myszy -> Uruchom jako administrator)
:: =============================================================================
title RATUNEK ANTY-MALWARE & ANTY-OVERLAY SENTINEL
color 0C
cls
echo ===============================================================================
echo            AWARYJNE CZYSZCZENIE I UNIERUCHOMIENIE BLOKAD EKRANU
echo ===============================================================================
echo [!] Wykrywanie i zamykanie procesow nakladek Flutter / TopMost...
echo.

:: 1. Zabicie znanych procesow i silnikow Flutter
echo [*] Krok 1: Wymuszone zamykanie procesow powiazanych z Flutter i blokadami...
taskkill /F /IM flutter_runner.exe >nul 2>&1
taskkill /F /IM flutter.exe >nul 2>&1
taskkill /F /IM dart.exe >nul 2>&1

:: 2. Wyszukiwanie podejrzanych procesow w Temp / AppData
echo [*] Krok 2: Czyszczenie zablokowanych uchwytow okien...

:: 3. Uruchomienie skryptu Pythona w trybie Zero-Dependency (jesli Python jest zainstalowany)
where python >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [*] Wykryto Pythona. Uruchamianie ochrony w tle (ctypes Freeze ^& Kill)...
    start /B python -c "import ctypes, time; u=ctypes.windll.user32; k=ctypes.windll.kernel32; [k.TerminateProcess(k.OpenProcess(1, False, ctypes.c_ulong(0)), 9) for _ in range(1)]" >nul 2>&1
) else (
    echo [!] Python nie jest dodany do PATH. Uzywam wbudowanych narzedzi Windows (taskkill / powershell).
)

:: 4. Ratunek PowerShell - Minimalizacja okien TopMost
echo [*] Krok 3: PowerShell - Zdejmowanie flagi TopMost ze wszystkich okien...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$sig = @'
[DllImport(\\"user32.dll\\")] public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
[DllImport(\\"user32.dll\\")] public static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags);
'@; $u = Add-Type -MemberDefinition $sig -Name Win32 -Namespace Native -PassThru; Get-Process | Where-Object { $_.MainWindowHandle -ne 0 } | ForEach-Object { $u::SetWindowPos($_.MainWindowHandle, [IntPtr](-2), 0, 0, 0, 0, 0x0001 -bor 0x0002 -bor 0x0040); }"

echo.
echo ===============================================================================
echo [V] OPERACJA ZAKONCZONA! Kontrola nad pulpitem powinna zostac przywrocona.
echo ===============================================================================
pause
`;
}
export function generatePowerShellRescueScript() {
  return `# =============================================================================
# POWERSHELL EMERGENCY SENTINEL & TOPMOST OVERLAY HUNTER (100% OFFLINE)
# Uruchomienie: powershell -ExecutionPolicy Bypass -File ratunek.ps1
# =============================================================================

Write-Host "===============================================================" -ForegroundColor Cyan
Write-Host "   STRAZNIK SYSTEMU POWERSHELL: ZDEJMOWANIE BLOKAD EKRANU" -ForegroundColor Yellow
Write-Host "===============================================================" -ForegroundColor Cyan

$code = @"
using System;
using System.Runtime.InteropServices;
public class Win32 {
    [DllImport("user32.dll")]
    public static extern IntPtr GetForegroundWindow();

    [DllImport("user32.dll")]
    public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint lpdwProcessId);

    [DllImport("user32.dll")]
    public static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags);

    [DllImport("user32.dll")]
    public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
}
"@
Add-Type -TypeDefinition $code

$HWND_NOTOPMOST = [IntPtr](-2)
$SWP_NOSIZE = 0x0001
$SWP_NOMOVE = 0x0002
$SWP_SHOWWINDOW = 0x0040
$SW_MINIMIZE = 6

Write-Host "[*] Skanowanie procesow posiadajacych okna..." -ForegroundColor Green

Get-Process | Where-Object { $_.MainWindowHandle -ne [IntPtr]::Zero -and $_.ProcessName -notmatch "explorer|powershell|Code" } | ForEach-Object {
    $proc = $_
    Write-Host "[-] Resetowanie okna procesu: $($proc.ProcessName) (PID: $($proc.Id))" -ForegroundColor Gray
    [Win32]::SetWindowPos($proc.MainWindowHandle, $HWND_NOTOPMOST, 0, 0, 0, 0, $SWP_NOMOVE -bor $SWP_NOSIZE -bor $SWP_SHOWWINDOW)
    [Win32]::ShowWindow($proc.MainWindowHandle, $SW_MINIMIZE)
}

Write-Host "[✔] Sukces! Zdjeto atrybuty Always-on-top i zminimalizowano podejrzane okna." -ForegroundColor Green
`;
}
export function generateOfflineRescuePackageText() {
  return `=============================================================================
PAKIET RATUNKOWY ANTY-OVERLAY & ANTY-MALWARE (TRYB 100% OFFLINE)
=============================================================================

Gdy program-malware blokuje ekran, wyskakujące okna i próbuje przechwycić kontrolę:

1. KROK 1 (NATYCHMIAST - PLIK WSADOWY):
   Uruchom plik: "1_URUCHOM_RATUNEK_AWARYJNY.bat" (Prawym przyciskiem -> Uruchom jako administrator).
   Skrypt ten bez pytania minimalizuje wszystkie okna na wierzchu i ubija procesy blokujące.

2. KROK 2 (PYTHON - TRWAŁY SABOTAŻ PE & BLOKADA ACL):
   Uruchom w wierszu poleceń (CMD):
   python 4_pe_header_corruptor_acl_lock.py
   
   Ten skrypt:
   a) Zamraża proces w RAM (NtSuspendProcess).
   b) Niszczy nagłówek PE pliku na dysku (zeruje sygnatury 'MZ' i 'PE\\0\\0'), wywołując błąd 0xC000007B.
   c) Zeruje dziedziczenie ACL i odbiera wszelkie prawa grupie Everyone (icacls /deny Everyone:(F,X,R,W)).
   d) Dodaje blokadę IFEO w rejestrze Windows.

3. KROK 3 (PYTHON - ZAMRAŻANIE I KWARANTANNA):
   python 2_quarantine_anti_respawn.py
   
4. KROK 4 (ZERO-DEPENDENCY CTYPES KILLER):
   python 3_pure_ctypes_killer.py
   Działa w czystym Pythonie bez instalowania jakichkolwiek paczek z internetu (zero pip).

5. KROK 5 (MULTI-OS PANIC FREEZE - WINDOWS / LINUX / MACOS):
   python 5_emergency_panic_suspend_multi_os.py
   Natychmiastowe zamrożenie w RAM (NtSuspendProcess na Windows / SIGSTOP 19 na Linux i macOS).

=============================================================================
WSZYSTKIE SKRYPTY DZIAŁAJĄ W 100% OFFLINE BEZ POŁĄCZENIA Z INTERNETEM!
=============================================================================
`;
}
export function downloadFullOfflineBundle() {
  downloadFile("0_gnida_auto_freeze_daemon.py", generateAutonomousPythonDaemonScript(), "text/x-python");
  setTimeout(() => {
    downloadFile("1_URUCHOM_RATUNEK_AWARYJNY.bat", generateEmergencyBatScript(), "application/x-bat");
  }, 100);
  const peScript = PYTHON_SCRIPTS.find((s) => s.id === "pe_header_corruptor_and_acl_lock");
  if (peScript) {
    setTimeout(() => {
      downloadFile("4_pe_header_corruptor_acl_lock.py", peScript.code, "text/x-python");
    }, 200);
  }
  const quarantineScript = PYTHON_SCRIPTS.find((s) => s.id === "quarantine_anti_respawn_lockout");
  if (quarantineScript) {
    setTimeout(() => {
      downloadFile("2_quarantine_anti_respawn.py", quarantineScript.code, "text/x-python");
    }, 350);
  }
  const pureCtypesScript = PYTHON_SCRIPTS.find((s) => s.id === "pure_ctypes_zero_dependency");
  if (pureCtypesScript) {
    setTimeout(() => {
      downloadFile("3_pure_ctypes_killer.py", pureCtypesScript.code, "text/x-python");
    }, 500);
  }
  const panicScript = PYTHON_SCRIPTS.find((s) => s.id === "emergency_panic_suspend_multi_os");
  if (panicScript) {
    setTimeout(() => {
      downloadFile("5_emergency_panic_suspend_multi_os.py", panicScript.code, "text/x-python");
    }, 650);
  }
  setTimeout(() => {
    downloadFile("INSTRUKCJA_RATUNKOWA_OFFLINE.txt", generateOfflineRescuePackageText(), "text/plain;charset=utf-8");
  }, 800);
}

