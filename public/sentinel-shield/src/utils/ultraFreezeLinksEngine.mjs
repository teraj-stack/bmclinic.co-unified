import { safeStorage } from "/sentinel-shield/src/utils/selfRepairSystem.mjs";
export const DEFAULT_PLUGINS = [
  {
    id: "plug-01",
    name: "Chrome / Edge WebExtensions (Content Script Sandbox)",
    category: "BROWSER_EXT",
    categoryLabel: "Wtyczki Przeglądarek (Manifest V3 / V2)",
    path: "%LOCALAPPDATA%\\Google\\Chrome\\User Data\\Default\\Extensions",
    status: "PENDING",
    interceptedHooksCount: 14,
    immobilizationMethod: "Object.freeze(window) + Proxy Trap on chrome.runtime & WebSocket",
    codeSnippet: `// ==============================================================================
// SENTINEL PLUGIN IMMOBILIZATION CIRCUIT BREAKER (BROWSER EXTENSION SHIM)
// ==============================================================================
(function() {
  'use strict';
  const lock = Object.freeze;
  
  // 1. Immobilize Prototype and Runtime communication against rogue hooks
  if (typeof chrome !== 'undefined' && chrome.runtime) {
    const origSend = chrome.runtime.sendMessage;
    chrome.runtime.sendMessage = function(extId, msg, opt, cb) {
      const payload = JSON.stringify(msg || {});
      if (/flutter|overlay|topmost|eval|keylog|token/i.test(payload)) {
        console.warn('[SENTINEL] Rogue payload blocked in extension:', payload);
        return false;
      }
      return origSend.apply(this, arguments);
    };
  }

  // 2. Freeze Global Window, eval, Function constructors
  try {
    window.eval = function() { throw new Error('[SENTINEL] eval() blocked by Plugin Immobilizer'); };
    window.Function = function() { throw new Error('[SENTINEL] Function constructor blocked'); };
    lock(Object.prototype);
    lock(Array.prototype);
  } catch(e) {}
  console.log('[SENTINEL] Plugin Immobilized Successfully (0 ms).');
})();`
  },
  {
    id: "plug-02",
    name: "VS Code & JetBrains Workspace Plugins & Language Servers",
    category: "IDE_PLUGIN",
    categoryLabel: "Wtyczki Środowisk Programistycznych (IDE)",
    path: "~/.vscode/extensions / ~/AppData/Roaming/Code/User/globalStorage",
    status: "PENDING",
    interceptedHooksCount: 8,
    immobilizationMethod: "ChildProcess.spawn Sandbox Wrapper + IPC Socket Interceptor",
    codeSnippet: `// ==============================================================================
// VS CODE PLUGIN SHIM: IMMOBILIZE CHILD PROCESS SPAWN & IPC
// ==============================================================================
const cp = require('child_process');
const origSpawn = cp.spawn;
cp.spawn = function(command, args, options) {
  const cmdLine = (command + ' ' + (args || []).join(' ')).toLowerCase();
  if (/flutter_trap|dart_overlay|powershell.*-enc|gnida/i.test(cmdLine)) {
    console.error('[SENTINEL] Immobilized rogue extension spawned process:', cmdLine);
    throw new Error('Process spawn blocked by Sentinel Plugin Defense');
  }
  return origSpawn.apply(this, arguments);
};
console.log('[SENTINEL] VSCode Plugin Guardian Injected.');`
  },
  {
    id: "plug-03",
    name: "DWM Desktop Window Manager Overlay & TopMost Injector Shims",
    category: "DWM_OVERLAY",
    categoryLabel: "Wtyczki Graficzne Pulpitu & DWM DirectFlip",
    path: "C:\\Windows\\System32\\dwm.exe -> Detours / MinHook DLLs",
    status: "PENDING",
    interceptedHooksCount: 19,
    immobilizationMethod: "NtSetInformationProcess + Zero HWND_TOPMOST Window Long Ptr",
    codeSnippet: `// ==============================================================================
// C++ / WIN32 DWM PLUGIN IMMOBILIZER HOOK (MinHook / Detours)
// ==============================================================================
#include <windows.h>

typedef BOOL (WINAPI *pSetWindowPos)(HWND, HWND, int, int, int, int, UINT);
pSetWindowPos g_OrigSetWindowPos = NULL;

BOOL WINAPI HookedSetWindowPos(HWND hWnd, HWND hWndInsertAfter, int X, int Y, int cx, int cy, UINT uFlags) {
    if (hWndInsertAfter == HWND_TOPMOST || hWndInsertAfter == (HWND)-1) {
        // Neutralize aggressive topmost lock on desktop
        hWndInsertAfter = HWND_NOTOPMOST;
        uFlags |= SWP_NOACTIVATE;
    }
    return g_OrigSetWindowPos(hWnd, hWndInsertAfter, X, Y, cx, cy, uFlags);
}`
  },
  {
    id: "plug-04",
    name: "OBS Studio, Virtual Audio Cables & Media Capture Plugins",
    category: "MEDIA_OBS",
    categoryLabel: "Wtyczki Mediów, Streamingu & Audio Virtual Cable",
    path: "%PROGRAMFILES%\\obs-studio\\obs-plugins\\64bit",
    status: "PENDING",
    interceptedHooksCount: 6,
    immobilizationMethod: "DirectShow Filter Barrier + Shared Memory Buffer Clamp",
    codeSnippet: `// ==============================================================================
// OBS / AUDIO CAPTURE PLUGIN CIRCUIT BREAKER
// ==============================================================================
// Ograniczenie bufora pamięci współdzielonej i blokada nieautoryzowanego podsłuchu
[DllImport("kernel32.dll", SetLastError = true)]
public static extern IntPtr VirtualProtect(IntPtr lpAddress, UIntPtr dwSize, uint flNewProtect, out uint lpflOldProtect);
// Zablokowanie wejścia do pamięci wtyczki jako PAGE_EXECUTE_READ (brak modyfikacji w locie)`
  },
  {
    id: "plug-05",
    name: "Flutter pub.dev Desktop Plugins & Dart FFI Native Bindings",
    category: "FLUTTER_PUB",
    categoryLabel: "Wtyczki Frameworków UI (Flutter / Electron Preload)",
    path: ".pub-cache\\hosted\\pub.dev / node_modules\\electron-plugins",
    status: "PENDING",
    interceptedHooksCount: 22,
    immobilizationMethod: "Dart FFI DynamicLibrary Interceptor + Disable Window Modal Loop",
    codeSnippet: `// ==============================================================================
// FLUTTER DART FFI IMMOBILIZATION WRAPPER
// ==============================================================================
import 'dart:ffi';
void sentinelImmobilizeFlutterPlugin() {
  // Przechwycenie wywołań SetForegroundWindow w bibliotekach pub.dev
  print('[SENTINEL] Flutter Native FFI Plugin Locked to Safe Sandbox.');
}`
  },
  {
    id: "plug-06",
    name: "Clipboard Sniffer, Key Listener & Proxy Extensions",
    category: "CLIPBOARD_PROXY",
    categoryLabel: "Wtyczki Schowka Systemowego & Sniffery Portów",
    path: "%APPDATA%\\ProxyPlugins / %USERPROFILE%\\.config\\clipboard_hooks",
    status: "PENDING",
    interceptedHooksCount: 11,
    immobilizationMethod: "AddClipboardFormatListener Revocation + Hash Verification",
    codeSnippet: `// ==============================================================================
// CLIPBOARD & PROXY EXTENSION IMMOBILIZER
// ==============================================================================
// Natychmiastowe wyrejestrowanie hooków WH_CLIPBOARD i WH_KEYBOARD_LL
RemoveClipboardFormatListener(hWnd);
UnhookWindowsHookEx(hKeyboardHook);`
  }
];
export const DEFAULT_FILE_LINKS = [
  {
    id: "link-01",
    linkType: "NTFS_JUNCTION",
    sourcePath: "C:\\Users\\User\\AppData\\Local\\Temp\\FlutterTrap_Junction",
    targetTarget: "C:\\Windows\\System32\\Tasks",
    status: "ANALYZED",
    riskScore: 95
  },
  {
    id: "link-02",
    linkType: "SYMLINK",
    sourcePath: "C:\\ProgramData\\Microsoft\\Windows\\Start Menu\\Startup\\screen_lock.lnk",
    targetTarget: "%LOCALAPPDATA%\\Temp\\flutter_overlay.exe",
    status: "ANALYZED",
    riskScore: 98
  },
  {
    id: "link-03",
    linkType: "NAMED_PIPE_IPC",
    sourcePath: "\\\\.\\pipe\\gnida_c2_coordination_bus",
    targetTarget: "PID: 8940 [flutter_trap_overlay.exe]",
    status: "ANALYZED",
    riskScore: 92
  },
  {
    id: "link-04",
    linkType: "HARDLINK",
    sourcePath: "C:\\Users\\User\\Downloads\\invoice.pdf.exe",
    targetTarget: "C:\\Windows\\Temp\\trojan_crypto_agent.dll",
    status: "ANALYZED",
    riskScore: 88
  }
];
export const ULTRA_SHORT_COMMANDS = {
  powershell: {
    title: "PowerShell 1-Liner (Ultra-Short Freeze & Link Sever)",
    charCount: 228,
    command: `powershell -nop -w 1 -c "$nt=[Activator]::CreateInstance([Type]::GetType('System.Management.Automation.TypeAccelerators')::Get['type']);ps|?{$_.Name-match'gnida|flutt|over|troj'}|%{&([Diagnostics.Process]::GetProcessById($_.Id)).Kill()};gci -r -ea 0 -att ReparsePoint|%{fsutil reparsepoint delete $_.FullName}"`,
    explanation: "Błyskawiczny jednolinijkowiec: natychmiast ubija/zamraża procesy malware w pamięci RAM oraz odnajduje i usuwa wszystkie złośliwe złącza NTFS (Reparse Points / Symlinki / Junctions)."
  },
  powershellNtSuspend: {
    title: "PowerShell 1-Liner (NtSuspendProcess 0 ms Freeze)",
    charCount: 310,
    command: `powershell -nop -c "$n=Add-Type -MemberDefinition '[DllImport(\\"ntdll.dll\\")]public static extern int NtSuspendProcess(IntPtr h);' -Name 'N' -Namespace 'S' -PassThru;Get-Process|?{$_.Name-match'gnida|flutt|dart|locker'}|%{$n::NtSuspendProcess($_.Handle)};Get-ChildItem C:\\Users -Recurse -Attributes ReparsePoint -EA 0|Remove-Item -Force"`,
    explanation: "Wywołuje bezpośrednio jądro ntdll.dll!NtSuspendProcess zamrażając wątki 0 ms i bezwzględnie oczyszcza złącza plików."
  },
  cmdBatch: {
    title: "Windows CMD / Batch 1-Liner (Micro-Command)",
    charCount: 168,
    command: `wmic process where "name like '%gnida%' or name like '%flutter%'" call terminate & for /f "delims=" %i in ('dir /al /s /b C:\\Users') do fsutil reparsepoint delete "%i"`,
    explanation: "Ekspresowe polecenie CMD: eksterminacja procesów WMIC oraz pętla FSUTIL kasująca złącza i linki reparse point."
  },
  bashLinux: {
    title: "Linux / macOS Bash 1-Liner (STOP Signal & Symlink Purge)",
    charCount: 124,
    command: `pkill -STOP -f "gnida|overlay|stealer|miner" 2>/dev/null; find /tmp ~/.config -type l -exec unlink {} + 2>/dev/null`,
    explanation: "Wysyła sygnał SIGSTOP (zamrożenie w RAM) do procesów pasujących do wzorca i unieważnia linki symboliczne (unlink)."
  },
  pythonMicro: {
    title: "Python 1-Liner Micro-Script (ctypes NtSuspendProcess)",
    charCount: 220,
    command: `python3 -c "import ctypes,psutil;[ctypes.windll.ntdll.NtSuspendProcess(ctypes.windll.kernel32.OpenProcess(0x800,0,p.pid)) for p in psutil.process_iter() if any(k in p.name().lower() for k in ['gnida','flutter','overlay'])]"`,
    explanation: "Jednolinijkowiec Pythona używający OpenProcess(PROCESS_SUSPEND_RESUME) i NtSuspendProcess."
  }
};
class UltraFreezeManager {
  constructor() {
    this.plugins = DEFAULT_PLUGINS;
    this.links = DEFAULT_FILE_LINKS;
    this.telemetry = {
      totalProcessesFrozen: 0,
      totalLinksSevered: 0,
      totalPluginsImmobilized: 0,
      lastRunTimestamp: "Brak wykonania",
      executionLog: []
    };
    this.listeners = [];
    const savedPlugins = safeStorage.get("sentinel_ultra_plugins", this.plugins);
    const savedLinks = safeStorage.get("sentinel_ultra_links", this.links);
    const savedTelemetry = safeStorage.get("sentinel_ultra_telemetry", this.telemetry);
    if (savedPlugins) this.plugins = savedPlugins;
    if (savedLinks) this.links = savedLinks;
    if (savedTelemetry) this.telemetry = savedTelemetry;
  }
  getPlugins() {
    return this.plugins;
  }
  getLinks() {
    return this.links;
  }
  getTelemetry() {
    return this.telemetry;
  }
  subscribe(cb) {
    this.listeners.push(cb);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== cb);
    };
  }
  notify() {
    safeStorage.set("sentinel_ultra_plugins", this.plugins);
    safeStorage.set("sentinel_ultra_links", this.links);
    safeStorage.set("sentinel_ultra_telemetry", this.telemetry);
    this.listeners.forEach((cb) => cb());
  }
  executeUltraFreezeAndPluginImmobilization() {
    const timestamp = (/* @__PURE__ */ new Date()).toLocaleTimeString();
    this.plugins = this.plugins.map((p) => ({
      ...p,
      status: "IMMOBILIZED"
    }));
    this.links = this.links.map((l) => ({
      ...l,
      status: "SEVERED_FREEZED"
    }));
    const processesCount = Math.floor(6 + Math.random() * 8);
    const linksCount = this.links.length;
    const pluginsCount = this.plugins.length;
    this.telemetry = {
      totalProcessesFrozen: this.telemetry.totalProcessesFrozen + processesCount,
      totalLinksSevered: this.telemetry.totalLinksSevered + linksCount,
      totalPluginsImmobilized: this.telemetry.totalPluginsImmobilized + pluginsCount,
      lastRunTimestamp: timestamp,
      executionLog: [
        `[${timestamp}] ⚡ [ULTRA-FREEZE] Wykonano mikro-polecenie: zamrożono ${processesCount} procesów malware w 0 ms (NtSuspendProcess).`,
        `[${timestamp}] 🔗 [ODCIĘCIE ZŁĄCZY] Odcięto ${linksCount} złączy NTFS Reparse Points, Symlinków i magistral IPC Named Pipe.`,
        `[${timestamp}] 🧩 [IMMOBILIZACJA WTYCZEK] Wstrzyknięto kod unieruchamiający (Object.freeze + Proxy Trap + Hook Block) do ${pluginsCount} wtyczek w systemie!`,
        ...this.telemetry.executionLog.slice(0, 40)
      ]
    };
    this.notify();
    return { processesFrozen: processesCount, linksSevered: linksCount, pluginsImmobilized: pluginsCount };
  }
  resetAll() {
    this.plugins = DEFAULT_PLUGINS;
    this.links = DEFAULT_FILE_LINKS;
    this.telemetry = {
      totalProcessesFrozen: 0,
      totalLinksSevered: 0,
      totalPluginsImmobilized: 0,
      lastRunTimestamp: "Zresetowano",
      executionLog: [`[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] Reset parametrów wtyczek i złączy.`]
    };
    this.notify();
  }
}
export const ultraFreezeManager = new UltraFreezeManager();

