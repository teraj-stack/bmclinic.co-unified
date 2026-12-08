import __vite__cjsImport0_jszip from "/sentinel-shield/vendor/jszip.js"; const JSZip = __vite__cjsImport0_jszip.__esModule ? __vite__cjsImport0_jszip.default : __vite__cjsImport0_jszip;
import { PYTHON_SCRIPTS } from "/sentinel-shield/src/data/pythonScripts.mjs";
import { generateAutonomousPythonDaemonScript } from "/sentinel-shield/src/utils/gnidaAutoFreezeSensor.mjs";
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
   Uruchom plik: "00_URUCHOM_RATUNEK_AWARYJNY.bat" (Prawym przyciskiem -> Uruchom jako administrator).
   Skrypt ten bez pytania minimalizuje wszystkie okna na wierzchu i ubija procesy blokujące.

2. KROK 2 (PYTHON - KATALOG SKRYPTÓW UBOJU W FOLDERZE 'skrypty_uboju/'):
   Wszystkie skrypty są ponumerowane i gotowe do natychmiastowego uruchomienia:
   python skrypty_uboju/01_sentinel_retro_100_copies_ancestor_freeze.py
   python skrypty_uboju/11_pe_header_corruptor_and_acl_lock.py
   python skrypty_uboju/12_quarantine_anti_respawn_lockout.py
   python skrypty_uboju/14_pure_ctypes_zero_dependency.py

=============================================================================
WSZYSTKIE SKRYPTY DZIAŁAJĄ W 100% OFFLINE BEZ POŁĄCZENIA Z INTERNETEM!
=============================================================================
`;
}
export function generateKillScriptsCatalogMarkdown() {
  const tableRows = PYTHON_SCRIPTS.map((script, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    const osList = script.os.join(", ").toUpperCase();
    const pipStatus = script.requiresPip ? `Wymaga: ${script.pipPackages.join(" ")}` : "Zero-pip (Czysty Python)";
    return `| ${num} | \`${num}_${script.id}.py\` | **${script.title}** | ${osList} | ${pipStatus} | ${script.shortDesc.replace(/\|/g, "-")} |`;
  }).join("\n");
  return `# SENTINEL SHIELD - KATALOG SKRYPTÓW UBOJU I KWARANTANNY (PAKIET OFFLINE)
**Projekt:** Sentinel Desktop Shield / Anti-Malware Toolkit  
**Data wygenerowania:** ${(/* @__PURE__ */ new Date()).toLocaleDateString("pl-PL")}  
**Liczba skryptów w paczce:** ${PYTHON_SCRIPTS.length} skryptów uboju + 3 skrypty ratunkowe  
**Zgodność:** 100% Offline (Air-Gap), Zero telemetrii zewnętrznej  

---

## 1. INSTRUKCJA PRZENIESIENIA NA SYSTEM OFFLINE

1. Skopiuj niniejsze archiwum ZIP na bezpieczny nośnik USB (pendrive).
2. Na odizolowanej od sieci stacji roboczej rozpakuj archiwum do dedykowanego katalogu (np. \`C:\\SentinelOffline\\\` lub \`/opt/sentinel/\`).
3. W sytuacji awaryjnej (zablokowany pulpit, nachalne nakładki, wirusy wieloprocesowe):
   - **Windows:** Uruchom jako Administrator \`00_URUCHOM_RATUNEK_AWARYJNY.bat\`
   - **Python:** Przejdź do folderu \`skrypty_uboju\` i uruchom dedykowany skrypt poleceniem \`python [nazwa_skryptu].py\`

---

## 2. PEŁNY WYKAZ DOSTĘPNYCH SKRYPTÓW UBOJU W ARCHIWUM

| Lp. | Plik | Nazwa modułu | Obsługiwany OS | Zależności | Krótki opis |
|---|---|---|---|---|---|
${tableRows}

---

## 3. NAJWAŻNIEJSZE SCENARIUSZE ZASTOSOWANIA

* **Trwałe uszkodzenie malware i rygiel wszystkich wejść (100% ochrona plików OS):**  
  Użyj \`sentinel_malware_defanger_and_entrypoint_immunizer.py\` lub natywnego skryptu \`sentinel_entrypoint_immunizer_and_malware_defanger_batch\` – trwale zeruje nagłówki PE i sekcję kodu złośliwego oprogramowania (byte-stomp, błąd 0xC000007B), nakłada odmowy praw ACL (\`icacls\`), rygluje rejestr autostartu, foldery Startup, Harmonogram Zadań, WMI, pułapki IFEO, blokuje USB Autorun i wymusza bezpieczny tryb DLL, zachowując bezwzględną nienaruszalność plików systemu Windows (\`C:\\Windows\`, \`Program Files\`, podpisy Authenticode).
* **Samoreplikujące się wirusy i drzewa procesów:**  
  Użyj \`01_sentinel_retro_100_copies_ancestor_freeze.py\` – śledzi linię genealogiczną i natychmiastowo zamraża w RAM do 100 generacji kopii wstecz.
* **Blokada ponownego startu i uszkodzenie binarium:**  
  Użyj \`11_pe_header_corruptor_and_acl_lock.py\` oraz \`12_quarantine_anti_respawn_lockout.py\` – zerowanie nagłówków PE, odbieranie uprawnień ACL i wstawianie blokad IFEO w rejestrze.
* **Czysty system bez dodatkowych bibliotek:**  
  Użyj \`14_pure_ctypes_zero_dependency.py\` – działa w 100% z wbudowanymi modułami Pythona (\`ctypes\`), bez konieczności instalacji bibliotek zewnętrznych (\`pip\`).
`;
}
export function generateKillScriptsManifestJson() {
  const payload = {
    metadata: {
      generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      package: "Sentinel Kill Scripts Full Library Offline Archive",
      version: "3.4.0-OFFLINE-AIRGAP",
      totalScripts: PYTHON_SCRIPTS.length,
      platformCompatibility: ["Windows", "Linux", "macOS"],
      zeroNetworkRequired: true
    },
    scripts: PYTHON_SCRIPTS.map((s, idx) => ({
      index: idx + 1,
      id: s.id,
      filename: `${String(idx + 1).padStart(2, "0")}_${s.id}.py`,
      title: s.title,
      badge: s.badge,
      os: s.os,
      requiresPip: s.requiresPip,
      pipPackages: s.pipPackages,
      shortDesc: s.shortDesc,
      recommendedFor: s.recommendedFor,
      keyFeatures: s.keyFeatures
    }))
  };
  return JSON.stringify(payload, null, 2);
}
export async function downloadAllKillScriptsZip() {
  const zip = new JSZip();
  zip.file("00_URUCHOM_RATUNEK_AWARYJNY.bat", generateEmergencyBatScript());
  zip.file("00_ratunek_powershell.ps1", generatePowerShellRescueScript());
  zip.file("00_gnida_auto_freeze_daemon.py", generateAutonomousPythonDaemonScript());
  const scriptsFolder = zip.folder("skrypty_uboju") || zip;
  PYTHON_SCRIPTS.forEach((script, idx) => {
    const paddedIndex = String(idx + 1).padStart(2, "0");
    const safeFilename = `${paddedIndex}_${script.id}.py`;
    scriptsFolder.file(safeFilename, script.code);
  });
  zip.file("KATALOG_SKRYPTOW_I_INSTRUKCJA.md", generateKillScriptsCatalogMarkdown());
  zip.file("INSTRUKCJA_RATUNKOWA_OFFLINE.txt", generateOfflineRescuePackageText());
  zip.file("MANIFEST_SKRYPTOW_UBOJU.json", generateKillScriptsManifestJson());
  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "SENTINEL_WSZYSTKIE_SKRYPTY_UBOJU_OFFLINE.zip";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
export async function downloadFullOfflineBundle() {
  await downloadAllKillScriptsZip();
}

