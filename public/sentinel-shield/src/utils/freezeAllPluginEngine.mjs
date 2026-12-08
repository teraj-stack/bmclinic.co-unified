import { safeStorage } from "/sentinel-shield/src/utils/selfRepairSystem.mjs";
export const INITIAL_MOCK_PROCESSES = [
  {
    pid: 8944,
    name: "flutter_overlay_host.exe",
    executablePath: "C:\\Users\\User\\AppData\\Local\\Temp\\overlay\\flutter_overlay_host.exe",
    matchedKeywords: ["overlay", "window_manager"],
    detectedModules: [
      "flutter_windows.dll",
      "window_manager_plugin.dll",
      "flutter_overlay_window.dll"
    ],
    cpuUsage: 34.5,
    memoryMb: 142.8,
    status: "ACTIVE",
    windowTitle: "System Alert Overlay [TOPMOST]",
    hasTopMostHook: true
  },
  {
    pid: 10420,
    name: "bitsdojo_screen_locker.exe",
    executablePath: "C:\\ProgramData\\bitsdojo\\bitsdojo_screen_locker.exe",
    matchedKeywords: ["bitsdojo"],
    detectedModules: [
      "bitsdojo_window_plugin.dll",
      "bitsdojo_window_windows.dll",
      "user32_hook.dll"
    ],
    cpuUsage: 28.2,
    memoryMb: 89.4,
    status: "ACTIVE",
    windowTitle: "BitsDojo Frameless Locker",
    hasTopMostHook: true
  },
  {
    pid: 6188,
    name: "window_manager_daemon.exe",
    executablePath: "C:\\Users\\User\\Downloads\\window_manager_daemon.exe",
    matchedKeywords: ["window_manager", "overlay"],
    detectedModules: [
      "window_manager_plugin.dll",
      "screen_retriever_plugin.dll",
      "transparent_pointer_barrier.dll"
    ],
    cpuUsage: 19.8,
    memoryMb: 64.1,
    status: "ACTIVE",
    windowTitle: "Transparent Modal Shield (DWM)",
    hasTopMostHook: true
  }
];
export function generateFreezeAllPythonScript(targets, config) {
  const pidsList = targets.map((t) => t.pid).join(", ");
  return `#!/usr/bin/env python3
# ==============================================================================
#  SENTINEL 'FREEZE-ALL' PLUGIN MODULE (WINDOWS / WIN32 NTDLL KERNEL ENGINE)
#  Plik: freeze_all_overlay_bitsdojo.py
#  Opis: Skanowanie wszystkich aktywnych procesów w poszukiwaniu ścieżek
#        i modułów zawierających 'overlay', 'window_manager' lub 'bitsdojo',
#        a następnie natychmiastowe wywołanie ntdll.NtSuspendProcess dla każdego PID.
#  Wymagania: Python 3.7+ (Standard Library: ctypes, sys, os, subprocess)
# ==============================================================================

import os
import sys
import time
import ctypes
from ctypes import wintypes

# ------------------------------------------------------------------------------
# 1. KONFIGURACJA SŁÓW KLUCZOWYCH & PARAMETRÓW WIN32
# ------------------------------------------------------------------------------
TARGET_KEYWORDS = ['overlay', 'window_manager', 'bitsdojo']
PROCESS_SUSPEND_RESUME = 0x0800  # Wymagane uprawnienie do zawieszenia/wznowienia procesu
PROCESS_QUERY_INFORMATION = 0x0400
PROCESS_VM_READ = 0x0010

# Inicjalizacja bibliotek Win32 NTDLL i KERNEL32
try:
    ntdll = ctypes.windll.ntdll
    kernel32 = ctypes.windll.kernel32
    psapi = ctypes.windll.psapi
except AttributeError:
    print("[-] Ten moduł wymaga systemu Windows (biblioteki ntdll.dll / kernel32.dll).")
    sys.exit(1)

# Definicja funkcji jądra NT
# NTSTATUS NTAPI NtSuspendProcess(IN HANDLE ProcessHandle);
NtSuspendProcess = ntdll.NtSuspendProcess
NtSuspendProcess.argtypes = [wintypes.HANDLE]
NtSuspendProcess.restype = wintypes.LONG

# NTSTATUS NTAPI NtResumeProcess(IN HANDLE ProcessHandle);
NtResumeProcess = ntdll.NtResumeProcess
NtResumeProcess.argtypes = [wintypes.HANDLE]
NtResumeProcess.restype = wintypes.LONG

def is_admin() -> bool:
    """Sprawdzenie czy skrypt jest uruchomiony z uprawnieniami Administratora."""
    try:
        return ctypes.windll.shell32.IsUserAnAdmin() != 0
    except Exception:
        return False

def get_process_executable_and_modules(pid: int) -> tuple[str, list[str]]:
    """Pobiera ścieżkę wykonywalną oraz załadowane moduły DLL procesu o podanym PID."""
    h_proc = kernel32.OpenProcess(PROCESS_QUERY_INFORMATION | PROCESS_VM_READ, False, pid)
    if not h_proc:
        return "", []
    
    exe_path = ""
    modules = []
    
    try:
        # Pobranie ścieżki pliku .exe
        buf = ctypes.create_unicode_buffer(1024)
        size = wintypes.DWORD(1024)
        if kernel32.QueryFullProcessImageNameW(h_proc, 0, buf, ctypes.byref(size)):
            exe_path = buf.value

        # Pobranie listy załadowanych bibliotek DLL
        h_mods = (wintypes.HMODULE * 1024)()
        cb_needed = wintypes.DWORD()
        if psapi.EnumProcessModules(h_proc, ctypes.byref(h_mods), ctypes.sizeof(h_mods), ctypes.byref(cb_needed)):
            mod_count = int(cb_needed.value / ctypes.sizeof(wintypes.HMODULE))
            for i in range(min(mod_count, 1024)):
                mod_name_buf = ctypes.create_unicode_buffer(1024)
                if psapi.GetModuleBaseNameW(h_proc, h_mods[i], mod_name_buf, 1024):
                    modules.append(mod_name_buf.value)
    except Exception as e:
        pass
    finally:
        kernel32.CloseHandle(h_proc)
        
    return exe_path, modules

def scan_all_processes_for_overlay_targets() -> list[dict]:
    """
    Skanuje wszystkie aktywne procesy w systemie.
    Wyszukuje ścieżki lub moduły zawierające 'overlay', 'window_manager' lub 'bitsdojo'.
    """
    matched_processes = []
    
    # Pobranie listy wszystkich PID-ów
    pids = (wintypes.DWORD * 4096)()
    cb_needed = wintypes.DWORD()
    if not psapi.EnumProcesses(ctypes.byref(pids), ctypes.sizeof(pids), ctypes.byref(cb_needed)):
        print("[-] Nie udało się pobrać listy procesów przez EnumProcesses.")
        return []
    
    total_pids = int(cb_needed.value / ctypes.sizeof(wintypes.DWORD))
    current_pid = os.getpid()

    for i in range(total_pids):
        pid = pids[i]
        if pid == 0 or pid == 4 or pid == current_pid:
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
    """
    Wywołuje bezpośrednio ntdll.NtSuspendProcess dla podanego PID.
    Zawiesza wszystkie wątki procesu w pamięci RAM w czasie 0 ms.
    """
    h_proc = kernel32.OpenProcess(PROCESS_SUSPEND_RESUME, False, pid)
    if not h_proc:
        err = kernel32.GetLastError()
        print(f"  [-] [PID: {pid}] OpenProcess(0x0800) nie powiodło się. Błąd: {err}")
        return False
        
    try:
        nt_status = NtSuspendProcess(h_proc)
        if nt_status == 0:
            print(f"  [+] ❄️ [PID: {pid}] NtSuspendProcess(0x{h_proc:X}) -> SUKCES! Wątki unieruchomione w RAM (0 ms).")
            return True
        else:
            print(f"  [-] [PID: {pid}] NtSuspendProcess zwróciło kod NTSTATUS: 0x{nt_status:08X}")
            return False
    finally:
        kernel32.CloseHandle(h_proc)

def main():
    print("=" * 80)
    print("  🛡️  SENTINEL 'FREEZE-ALL' PLUGIN - WIN32 OVERLAY & BITSDOJO IMMOBILIZER")
    print("=" * 80)
    
    if not is_admin():
        print("[!] OSTRZEŻENIE: Skrypt nie posiada uprawnień Administratora.")
        print("    Zalecane uruchomienie jako Administrator, aby zawieszać procesy systemowe.")
        print("-" * 80)
        
    print(f"[*] Rozpoczynam skanowanie aktywnych procesów pod kątem słów: {TARGET_KEYWORDS}...")
    start_time = time.time()
    targets = scan_all_processes_for_overlay_targets()
    elapsed = (time.time() - start_time) * 1000
    
    print(f"[*] Skanowanie zakończone w {elapsed:.2f} ms. Wykryto celów: {len(targets)}")
    print("-" * 80)
    
    if not targets:
        print("[+] Brak złośliwych procesów overlay/bitsdojo/window_manager aktywnych w systemie!")
        return

    frozen_count = 0
    for target in targets:
        pid = target["pid"]
        path = target["path"]
        keywords = ", ".join(target["keywords"])
        print(f"\\n🎯 Wykryto proces: PID={pid} | Słowa kluczowe: [{keywords}]")
        print(f"   Ścieżka: {path}")
        
        # Wywołanie procedury zamrożenia NtSuspendProcess
        if freeze_process_by_pid(pid):
            frozen_count += 1

    print("\\n" + "=" * 80)
    print(f"  [👑 RAPORT KOŃCOWY] Pomyślnie zamrożono {frozen_count}/{len(targets)} procesów w RAM.")
    print("  Kursor myszy, okna i klawiatura zostały odblokowane. Procesy pozostają uśpione.")
    print("=" * 80)

if __name__ == '__main__':
    main()
`;
}
class FreezeAllPluginManager {
  constructor() {
    this.processes = INITIAL_MOCK_PROCESSES;
    this.config = {
      autoFreezeOnDetection: true,
      scanIntervalMs: 2500,
      includeChildProcesses: true,
      createMemoryDumpBeforeFreeze: false,
      logToSystemEventLog: true
    };
    this.scanCount = 1;
    this.listeners = [];
    const saved = safeStorage.get("sentinel_freezeall_processes", this.processes);
    const savedCfg = safeStorage.get("sentinel_freezeall_config", this.config);
    if (saved) this.processes = saved;
    if (savedCfg) this.config = savedCfg;
  }
  getProcesses() {
    return this.processes;
  }
  getConfig() {
    return this.config;
  }
  updateConfig(newCfg) {
    this.config = { ...this.config, ...newCfg };
    this.notify();
  }
  subscribe(cb) {
    this.listeners.push(cb);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== cb);
    };
  }
  notify() {
    safeStorage.set("sentinel_freezeall_processes", this.processes);
    safeStorage.set("sentinel_freezeall_config", this.config);
    this.listeners.forEach((cb) => cb());
  }
  scanNow() {
    this.scanCount += 1;
    this.processes = this.processes.map((p) => ({
      ...p,
      cpuUsage: p.status === "FROZEN_IN_RAM" ? 0 : Math.round((15 + Math.random() * 30) * 10) / 10
    }));
    this.notify();
    return this.processes;
  }
  freezeAll() {
    this.processes = this.processes.map((p) => ({
      ...p,
      status: "FROZEN_IN_RAM",
      cpuUsage: 0
    }));
    this.notify();
    return this.processes.length;
  }
  resumeAll() {
    this.processes = this.processes.map((p) => ({
      ...p,
      status: "RESUMED",
      cpuUsage: Math.round((10 + Math.random() * 20) * 10) / 10
    }));
    this.notify();
    return this.processes.length;
  }
  freezeSinglePid(pid) {
    this.processes = this.processes.map(
      (p) => p.pid === pid ? { ...p, status: "FROZEN_IN_RAM", cpuUsage: 0 } : p
    );
    this.notify();
  }
  resumeSinglePid(pid) {
    this.processes = this.processes.map(
      (p) => p.pid === pid ? { ...p, status: "RESUMED", cpuUsage: 14.5 } : p
    );
    this.notify();
  }
}
export const freezeAllPluginManager = new FreezeAllPluginManager();

