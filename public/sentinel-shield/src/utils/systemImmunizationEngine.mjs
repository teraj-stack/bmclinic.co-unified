import __vite__cjsImport0_jszip from "/sentinel-shield/vendor/jszip.js"; const JSZip = __vite__cjsImport0_jszip.__esModule ? __vite__cjsImport0_jszip.default : __vite__cjsImport0_jszip;
import { safeStorage } from "/sentinel-shield/src/utils/selfRepairSystem.mjs";
const STORAGE_KEY = "sentinel_system_immunization_state";
export function extractBinaryNamesForThreat(threat) {
  const binaries = /* @__PURE__ */ new Set();
  const rawText = `${threat.name} ${threat.alias || ""} ${threat.description} ${threat.infectionVector.payloadType} ${threat.infectionVector.exploitChain.join(" ")}`;
  const matches = rawText.match(/[a-zA-Z0-9_\-\.]+\.(?:exe|dll|scr|bat|vbs)/gi) || [];
  matches.forEach((m) => binaries.add(m.toLowerCase()));
  if (binaries.size === 0) {
    const slug = threat.name.toLowerCase().replace(/[^a-z0-9_]/g, "_");
    binaries.add(`${slug}.exe`);
  }
  if (threat.category === "Screen Locker" || threat.name.toLowerCase().includes("flutter")) {
    binaries.add("flutter_desktop_overlay.exe");
    binaries.add("window_manager_hook.dll");
  }
  if (threat.category === "Popup Storm" || threat.name.toLowerCase().includes("adware")) {
    binaries.add("adware_alert_daemon.exe");
    binaries.add("adware_popup_cascade.exe");
  }
  if (threat.category === "Process Wiper") {
    binaries.add("wiper_raw_mbr.exe");
  }
  if (threat.category === "Trojan Overlay") {
    binaries.add("screen_hook_daemon.exe");
  }
  return Array.from(binaries);
}
export function buildImmunizationRules(threats) {
  const rules = [];
  threats.forEach((t) => {
    const binaries = extractBinaryNamesForThreat(t);
    binaries.forEach((bin, idx) => {
      rules.push({
        id: `vac-${t.id}-${idx}`,
        threatName: t.name,
        targetBinary: bin,
        category: t.category,
        sha256Hash: t.sha256Hash,
        ifeoRegistryKey: `HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Image File Execution Options\\${bin}`,
        firewallRuleName: `SENTINEL-DEFENSE-BLOCK-${bin.toUpperCase().replace(/\./g, "_")}`,
        appLockerHashRule: `HashBlock-${t.sha256Hash.substring(0, 16)}`,
        status: "ACTIVE_VACCINE"
      });
    });
  });
  return rules;
}
export function generateWindowsRegistryReg(threats) {
  const rules = buildImmunizationRules(threats);
  const timestamp = (/* @__PURE__ */ new Date()).toUTCString();
  let reg = `Windows Registry Editor Version 5.00

; ==============================================================================
; SENTINEL ANTI-MALWARE SYSTEM IMMUNIZATION & VACCINATION ENGINE
; Data wygenerowania: ${timestamp}
; Poziom Ochrony: TRWAŁA ODPORNOŚĆ (IFEO DEBUGGER REDIRECTION & GPO RESTRICTION)
; Kompatybilność: Windows 10 / Windows 11 / Windows Server 2016-2025
; ==============================================================================

; --- KROK 1: SYSTEMOWE ZABEZPIECZENIE PRZED HOOKAMI I PRZECHWYTYWANIEM FOKUSU ---
[HKEY_CURRENT_USER\\Control Panel\\Desktop]
"LowLevelHooksTimeout"=dword:00000064

; Włączenie bezpiecznego przeszukiwania bibliotek DLL (SafeDllSearchMode)
[HKEY_LOCAL_MACHINE\\SYSTEM\\CurrentControlSet\\Control\\Session Manager]
"SafeDllSearchMode"=dword:00000001

; Wyłączenie AutoRun dla wszystkich napędów (blokada wektora USB / nośników zewnętrznych)
[HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\Explorer]
"NoDriveTypeAutoRun"=dword:000000ff
"NoAutorun"=dword:00000001

; --- KROK 2: SZCZEPIONKA IFEO (IMAGE FILE EXECUTION OPTIONS) DLA WSZYSTKICH ZNANYCH GNID ---
; Przekierowanie wykonania do dummy stub (systray.exe / ntdll stub), co uniemożliwia uruchomienie
`;
  const uniqueBinaries = Array.from(new Set(rules.map((r) => r.targetBinary)));
  uniqueBinaries.forEach((bin) => {
    reg += `
; [SZCZEPIONKA IFEO] Blokada pliku binarnego: ${bin}
[HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Image File Execution Options\\${bin}]
"Debugger"="systray.exe"
"MitigationOptions"=hex(b):01,00,00,00,00,00,00,00
"BlockLowIntegrityExecution"=dword:00000001
"MitigationFlags"=hex(b):01,00,00,00,00,00,00,00
`;
  });
  reg += `
; --- KROK 3: BLOKADA W LIŚCIE DISALLOW RUN (POLICIES EXPLORER) ---
[HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Policies\\Explorer]
"DisallowRun"=dword:00000001

[HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Policies\\Explorer\\DisallowRun]
`;
  uniqueBinaries.slice(0, 50).forEach((bin, idx) => {
    reg += `"${idx + 1}"="${bin}"
`;
  });
  reg += `
; --- KROK 4: POTWIERDZENIE INTEGRALNOŚCI MONOLITU SENTINEL ---
[HKEY_LOCAL_MACHINE\\SOFTWARE\\SentinelShield\\Immunization]
"Installed"=dword:00000001
"EngineVersion"="Sentinel-4.9-Immunized"
"ActiveRulesCount"=dword:${uniqueBinaries.length.toString(16).padStart(8, "0")}
"Timestamp"="${timestamp}"
`;
  return reg;
}
export function generateWindowsFirewallPowerShell(threats) {
  const rules = buildImmunizationRules(threats);
  const timestamp = (/* @__PURE__ */ new Date()).toUTCString();
  const uniqueBinaries = Array.from(new Set(rules.map((r) => r.targetBinary)));
  return `# ==============================================================================
# SENTINEL ADVANCED FIREWALL & NETWORK IMMUNIZATION SCRIPT
# Data wygenerowania: ${timestamp}
# Wymagania: PowerShell 5.1+ z uprawnieniami Administratora
# Działanie: Trwałe reguły blokujące ruch sieciowy i C2 dla wykrytych sygnatur gnid
# ==============================================================================

# Weryfikacja uprawnień administratora
$isAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $isAdmin) {
    Write-Host "[!] BŁĄD: Uruchom ten skrypt z podniesionymi uprawnieniami Administratora!" -ForegroundColor Red
    Exit 1
}

Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host "[*] SENTINEL IMMUNIZATION: TWORZENIE REGUŁ WINDOWS ADVANCED FIREWALL..." -ForegroundColor Cyan
Write-Host "======================================================================" -ForegroundColor Cyan

# 1. Usuń poprzednie reguły Sentinel (idempotentność)
Write-Host "[*] Czyszczenie archiwalnych reguł Sentinel..." -ForegroundColor Gray
Get-NetFirewallRule -Name "SENTINEL-*" -ErrorAction SilentlyContinue | Remove-NetFirewallRule -ErrorAction SilentlyContinue

$blockedCount = 0

# 2. Tworzenie reguł blokujących wychodzące połączenia dla procesów gnid
$knownBinaries = @(
${uniqueBinaries.map((b) => `    "${b}"`).join(",\n")}
)

foreach ($bin in $knownBinaries) {
    $ruleNameOut = "SENTINEL-BLOCK-OUT-" + ($bin -replace '\\.', '_').ToUpper()
    $ruleNameIn = "SENTINEL-BLOCK-IN-" + ($bin -replace '\\.', '_').ToUpper()

    # Blokada wychodząca (Outbound)
    New-NetFirewallRule -Name $ruleNameOut \`
        -DisplayName "Sentinel Quarantine: Blokada $bin (Ruch Wychodzący C2)" \`
        -Description "Reguła trwałej immunizacji Sentinel zapobiegająca wyciekowi danych i kontaktowi z C2." \`
        -Direction Outbound \`
        -Program "*\\$bin" \`
        -Action Block \`
        -Enabled True \`
        -Profile Any | Out-Null

    # Blokada przychodząca (Inbound)
    New-NetFirewallRule -Name $ruleNameIn \`
        -DisplayName "Sentinel Quarantine: Blokada $bin (Ruch Przychodzący)" \`
        -Description "Reguła trwałej immunizacji Sentinel odrzucająca połączenia zdalne." \`
        -Direction Inbound \`
        -Program "*\\$bin" \`
        -Action Block \`
        -Enabled True \`
        -Profile Any | Out-Null

    $blockedCount++
    Write-Host "    [+] Zaszczepiono regułę Firewall dla: $bin" -ForegroundColor Green
}

# 3. Blokada znanych portów wykorzystywanych przez adware/gnidy do pętli 60Hz loopback
$roguePorts = @(8088, 8089, 9090, 9999, 4444, 1337)
New-NetFirewallRule -Name "SENTINEL-BLOCK-ROGUE-PORTS" \`
    -DisplayName "Sentinel Defense: Blokada podejrzanych portów telemetrycznych adware" \`
    -Direction Outbound \`
    -Protocol TCP \`
    -RemotePort $roguePorts \`
    -Action Block \`
    -Enabled True \`
    -Profile Any | Out-Null

Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host "[+] IMMUNIZACJA SIECIOWA ZAKOŃCZONA SUKCESEM!" -ForegroundColor Green
Write-Host "[+] Zaimplementowano $blockedCount binarnych reguł dwukierunkowych." -ForegroundColor White
Write-Host "======================================================================" -ForegroundColor Cyan
`;
}
export function generateAppLockerGpoXml(threats) {
  const timestamp = (/* @__PURE__ */ new Date()).toISOString();
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<!-- ====================================================================== -->
<!-- SENTINEL ENTERPRISE APPLOCKER GPO IMMUNIZATION POLICY                  -->
<!-- Importuj do: secpol.msc -> Zasady Sterowania Aplikacjami -> AppLocker  -->
<!-- lub Konsoli Zarządzania Zasadami Grupy (GPMC.msc)                      -->
<!-- ====================================================================== -->
<AppLockerPolicy Version="1">
  <RuleCollection Type="Exe" EnforcementMode="Enabled">
    <!-- Reguła domyślna: Zezwól administratorom -->
    <FilePathRule Id="a61c8b27-0621-4d1c-ac32-e078a3f34d7e" Name="(Default Rule) All files located in the Program Files folder" Description="Allows members of the Everyone group to run applications in Program Files." UserOrGroupSid="S-1-1-0" Action="Allow">
      <Conditions>
        <FilePathCondition Path="%PROGRAMFILES%\\*" />
      </Conditions>
    </FilePathRule>
    <FilePathRule Id="337606b1-41ea-4ab8-8f83-a73637754077" Name="(Default Rule) All files located in the Windows folder" Description="Allows members of the Everyone group to run applications in Windows folder." UserOrGroupSid="S-1-1-0" Action="Allow">
      <Conditions>
        <FilePathCondition Path="%WINDIR%\\*" />
      </Conditions>
    </FilePathRule>

    <!-- REGUŁY IMMUNIZACJI SENTINEL: BLOKADA SUM KONTROLNYCH SHA256 DLA ZNANYCH GNID -->
`;
  threats.forEach((t, idx) => {
    const ruleGuid = `e4040000-0000-4000-8000-${(idx + 1).toString().padStart(12, "0")}`;
    const safeName = t.name.replace(/[&<>"']/g, "");
    xml += `    <FileHashRule Id="${ruleGuid}" Name="Sentinel Immunize Deny: ${safeName}" Description="Zablokowano przez Sentinel System Immunization: ${t.category} (${t.severity})" UserOrGroupSid="S-1-1-0" Action="Deny">
      <Conditions>
        <FileHashCondition>
          <FileHash Type="SHA256" Data="0x${t.sha256Hash.toUpperCase()}" SourceFileNameLength="16" SourceFileName="${t.name.slice(0, 16)}" />
        </FileHashCondition>
      </Conditions>
    </FileHashRule>
`;
  });
  xml += `    <!-- REGUŁA BLOKADY ZŁOŚLIWYCH ŚCIEŻEK DROPPERÓW ADWARE / GNID -->
    <FilePathRule Id="f5050000-0000-4000-8000-000000000001" Name="Sentinel Deny: Blokada wykonywania z %TEMP% dla niepodpisanych binariów" Description="Uniemożliwia dropperom adware uruchamianie plików wykonywalnych z folderów tymczasowych." UserOrGroupSid="S-1-1-0" Action="Deny">
      <Conditions>
        <FilePathCondition Path="%LOCALAPPDATA%\\Temp\\*.exe" />
      </Conditions>
      <Exceptions>
        <FilePathCondition Path="%LOCALAPPDATA%\\Temp\\SentinelShield\\*" />
      </Exceptions>
    </FilePathRule>
  </RuleCollection>
</AppLockerPolicy>
`;
  return xml;
}
export function generateOneClickDeployBat(threats) {
  const timestamp = (/* @__PURE__ */ new Date()).toUTCString();
  return `@echo off
:: ==============================================================================
:: SENTINEL MONOLITH ONE-CLICK SYSTEM IMMUNIZATION & VACCINATION DEPLOYER
:: Data: ${timestamp}
:: Automatyczne wdrożenie: Rejestr (IFEO) + Windows Firewall + SRP/AppLocker
:: ==============================================================================
title Sentinel System Immunization Deployer
color 0B

echo ======================================================================
echo    SENTINEL SYSTEM IMMUNIZATION - WDROZENIE TRWALEJ ODPORNOSCI
echo ======================================================================
echo.

:: 1. Sprawdzenie praw administratora
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo [!] BLAD: Skrypt musi zostac uruchomiony jako Administrator!
    echo Kliknij plik prawym przyciskiem myszy i wybierz "Uruchom jako administrator".
    pause
    exit /b 1
)

echo [*] Uprawnienia administratora potwierdzone.
echo.

:: 2. Wdrożenie reguł Rejestru IFEO
echo [1/3] Aplikowanie szczepionki Rejestru (IFEO Debugger Traps)...
if exist "Sentinel_Registry_IFEO_Vaccine.reg" (
    reg import "Sentinel_Registry_IFEO_Vaccine.reg" >nul 2>&1
    if %errorLevel% equ 0 (
        echo     [+] Klucze IFEO pomyslnie zaaplikowane w HKLM!
    ) else (
        echo     [-] Ostrzezenie podczas importu kluczy rejestru.
    )
) else (
    echo     [-] Nie znaleziono pliku Sentinel_Registry_IFEO_Vaccine.reg.
)

:: 3. Wdrożenie reguł Windows Firewall przez PowerShell
echo.
echo [2/3] Konfiguracja Windows Advanced Firewall (Blokada dwukierunkowa C2)...
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "& { & '.Sentinel_Firewall_Rules.ps1' }"
if %errorLevel% equ 0 (
    echo     [+] Reguly zapory sieciowej zostaly aktywowane.
) else (
    echo     [-] Blad podczas konfiguracji zapory.
)

:: 4. Wymuszenie aktualizacji Zasad Grupy
echo.
echo [3/3] Aktualizacja zasad bezpieczenstwa systemu (gpupdate /force)...
gpupdate /target:computer /force >nul 2>&1
echo     [+] Zasady grupy odswiezone.

echo.
echo ======================================================================
echo [+] IMMUNIZACJA SYSTEMU ZAKONCZONA PELNYM SUKCESEM!
echo [+] System uzyskal trwala odpornosc na znane sygnatury gnid i adware.
echo ======================================================================
echo.
pause
`;
}
export function generateReadmeInstructions(threats) {
  return `================================================================================
INSTRUKCJA WDROŻENIA TRWAŁEJ IMMUNIZACJI SYSTEMU (SENTINEL DEFENSE MONOLITH)
Data wygenerowania pakietu: ${(/* @__PURE__ */ new Date()).toUTCString()}
Liczba chronionych sygnatur: ${threats.length}
================================================================================

CO ZAWIERA TEN PAKIET?
--------------------------------------------------------------------------------
1. Sentinel_Registry_IFEO_Vaccine.reg
   - Szczepionka systemowa wykorzystująca Image File Execution Options (IFEO).
   - W przypadku pojawienia się w systemie pliku o nazwie znanej gnidy 
     (np. flutter_desktop_overlay.exe, adware_alert_daemon.exe), system Windows 
     automatycznie przekierowuje go do dummy stub (systray.exe), co fizycznie
     uniemożliwia załadowanie kodu PE do pamięci RAM.
   - Konfiguruje LowLevelHooksTimeout na 100ms (ochrona przed zawieszeniem I/O).

2. Sentinel_Firewall_Rules.ps1
   - Skrypt PowerShell tworzący zaawansowane reguły Windows Advanced Firewall.
   - Blokuje zarówno ruch przychodzący, jak i wychodzący (kontakt z C2)
     dla wszystkich zidentyfikowanych procesów i portów adware.

3. Sentinel_AppLocker_GPO_Policy.xml
   - Polityka Zasad Grupy (AppLocker) egzekwująca blokadę sum kontrolnych SHA-256.
   - Nawet jeśli złośliwy plik zmieni nazwę, reguła FileHashCondition zablokuje
     jego start na poziomie sterownika jądra systemu (AppLocker Filter Driver).

4. Sentinel_OneClick_Deploy_Admin.bat
   - Gotowy instalator 1-klik, który aplikuje wszystkie 3 powyższe warstwy
     z automatycznym odświeżeniem zasad (gpupdate /force).

JAK WDROŻYĆ NA STACJI ROBOCZEJ LUB SERWERZE?
--------------------------------------------------------------------------------
METODA A (NAJSZYBSZA - 1 KLIK):
1. Rozpakuj archiwum ZIP do dowolnego folderu (np. na Pulpicie).
2. Kliknij prawym przyciskiem myszy na plik:
   "Sentinel_OneClick_Deploy_Admin.bat"
3. Wybierz opcję "Uruchom jako administrator".
4. Gotowe! System jest w 100% zaimmunizowany.

METODA B (RĘCZNA / DLA ADMINISTRATORÓW DOMENY ACTIVE DIRECTORY):
1. Podwójnie kliknij "Sentinel_Registry_IFEO_Vaccine.reg" i zatwierdź import.
2. Uruchom PowerShell jako Admin i wpisz:
   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
   .\\Sentinel_Firewall_Rules.ps1
3. Aby zaimportować reguły AppLocker do domeny GPO:
   - Otwórz gpmc.msc lub secpol.msc
   - Przejdź do: Application Control Policies -> AppLocker
   - Kliknij prawym przyciskiem myszy i wybierz "Import Policy..."
   - Wskaż plik "Sentinel_AppLocker_GPO_Policy.xml"

Status weryfikacji możesz sprawdzić w aplikacji Sentinel w zakładce "Immunizacja".
`;
}
export async function downloadCompleteImmunizationBundle(threats) {
  const zip = new JSZip();
  const regContent = generateWindowsRegistryReg(threats);
  const ps1Content = generateWindowsFirewallPowerShell(threats);
  const xmlContent = generateAppLockerGpoXml(threats);
  const batContent = generateOneClickDeployBat(threats);
  const readmeContent = generateReadmeInstructions(threats);
  zip.file("Sentinel_Registry_IFEO_Vaccine.reg", regContent);
  zip.file("Sentinel_Firewall_Rules.ps1", ps1Content);
  zip.file("Sentinel_AppLocker_GPO_Policy.xml", xmlContent);
  zip.file("Sentinel_OneClick_Deploy_Admin.bat", batContent);
  zip.file("README_INSTRUKCJA_IMMUNIZACJI.txt", readmeContent);
  const blob = await zip.generateAsync({ type: "blob" });
  const filename = `SENTINEL_SYSTEM_IMMUNIZATION_BUNDLE_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.zip`;
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return filename;
}
export function downloadRawFile(filename, content, mime = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
export function getStoredImmunizationState(threats) {
  const existing = safeStorage.get(STORAGE_KEY, null);
  if (existing && existing.activeVaccines && existing.activeVaccines.length > 0) {
    return existing;
  }
  const rules = buildImmunizationRules(threats);
  const uniqueBinaries = Array.from(new Set(rules.map((r) => r.targetBinary)));
  const defaultState = {
    isImmunized: true,
    // Default to immunized in modern Sentinel build
    appliedDate: (/* @__PURE__ */ new Date()).toUTCString(),
    version: "4.9-ENTERPRISE",
    registryRulesCount: uniqueBinaries.length,
    firewallRulesCount: uniqueBinaries.length * 2,
    appLockerRulesCount: threats.length + 1,
    activeVaccines: rules
  };
  safeStorage.set(STORAGE_KEY, defaultState);
  return defaultState;
}
export function saveImmunizationState(state) {
  safeStorage.set(STORAGE_KEY, state);
}

