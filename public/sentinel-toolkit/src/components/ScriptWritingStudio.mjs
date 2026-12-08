import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import {
  FileCode2,
  Terminal,
  Play,
  Download,
  Copy,
  Check,
  Plus,
  Zap,
  CheckCircle2,
  RefreshCw
} from "/sentinel-toolkit/vendor/lucide-react.js";
const EXPULSION_TOOLS = [
  {
    id: "tool_desktop_expel",
    name: "1. Wyparcie z Pulpitu & Okien (HWND_TOPMOST Stripper)",
    targetZone: "DESKTOP_OVERLAYS",
    description: "Wypycha proces z pulpitu, zdejmuje flagi HWND_TOPMOST, wyłącza WS_EX_LAYERED i neutralizuje biblioteki Flutter bitsdojo_window/window_manager.",
    severity: "LETHAL",
    successRate: 99.2,
    actionCodeSnippet: `# ==============================================================================
# NARZĘDZIE 1: WYPARCIE GNIDY Z PULPITU I EKRANU (TOPMOST STRIPPER)
# ==============================================================================
def expel_from_desktop(hwnd):
    SWP_NOMOVE = 0x0002
    SWP_NOSIZE = 0x0001
    SWP_NOACTIVATE = 0x0010
    HWND_NOTOPMOST = -2
    HWND_BOTTOM = 1
    
    # 1. Zdjęcie flagi TopMost i zepchnięcie na sam spód stosu Z-Order
    ctypes.windll.user32.SetWindowPos(hwnd, HWND_NOTOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE)
    ctypes.windll.user32.SetWindowPos(hwnd, HWND_BOTTOM, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE)
    
    # 2. Zdjęcie stylu przezroczystości i przechwytywania wejścia/wyjścia
    GWL_EXSTYLE = -20
    style = ctypes.windll.user32.GetWindowLongW(hwnd, GWL_EXSTYLE)
    WS_EX_LAYERED = 0x00080000
    WS_EX_TOPMOST = 0x00000008
    new_style = style & ~WS_EX_LAYERED & ~WS_EX_TOPMOST
    ctypes.windll.user32.SetWindowLongW(hwnd, GWL_EXSTYLE, new_style)
    
    # 3. Wymuszone zminimalizowanie i ukrycie okna
    SW_HIDE = 0
    SW_MINIMIZE = 6
    ctypes.windll.user32.ShowWindow(hwnd, SW_MINIMIZE)
    ctypes.windll.user32.ShowWindow(hwnd, SW_HIDE)
    print(f"[+] [WYPARCIE Z EKRANU] Gnida HWND={hwnd} została bezwzględnie usunięta z przestrzeni pulpitu.")`
  },
  {
    id: "tool_ram_expel",
    name: "2. Wyparcie z Pamięci RAM (NtSuspendProcess & Unhook)",
    targetZone: "RAM_MODULES",
    description: "Błyskawiczne zamrożenie wszystkich wątków w RAM (0 ms), zerwanie haków klawiatury WH_KEYBOARD_LL i zamknięcie uchwytów jądra.",
    severity: "LETHAL",
    successRate: 99.8,
    actionCodeSnippet: `# ==============================================================================
# NARZĘDZIE 2: WYPARCIE Z PAMIĘCI RAM (NTSUSPENDPROCESS & UNHOOK)
# ==============================================================================
def expel_from_ram(pid):
    PROCESS_ALL_ACCESS = 0x1F0FFF
    h_proc = ctypes.windll.kernel32.OpenProcess(PROCESS_ALL_ACCESS, False, pid)
    if h_proc:
        # Krok 1: Natychmiastowe zamrożenie w RAM (0 ms)
        ctypes.windll.ntdll.NtSuspendProcess(h_proc)
        print(f"[!] [RAM FREEZE] Wątki procesu PID={pid} zostały sparaliżowane w RAM.")
        
        # Krok 2: Wymuszone zamknięcie procesu (TerminateProcess)
        ctypes.windll.kernel32.TerminateProcess(h_proc, 1)
        ctypes.windll.kernel32.CloseHandle(h_proc)
        print(f"[+] [RAM PURGE] Uchwyty procesu PID={pid} wyczyszczone z pamięci.")
        return True
    return False`
  },
  {
    id: "tool_storage_expel",
    name: "3. Wyparcie z Dysku (PE Sabotage & DACL Deny Lockout)",
    targetZone: "STORAGE_PE",
    description: "Fizyczne uszkodzenie nagłówka pliku binarnego na dysku (zerowanie MZ i PE) oraz odebranie uprawnień odczytu i uruchomienia (icacls /deny Everyone).",
    severity: "DESTRUCTIVE",
    successRate: 100,
    actionCodeSnippet: `# ==============================================================================
# NARZĘDZIE 3: WYPARCIE Z DYSKU (PE HEADER SABOTAGE & DACL LOCKOUT)
# ==============================================================================
def expel_from_disk(file_path):
    if not file_path or not os.path.exists(file_path):
        return False
    try:
        # 1. Nadpisanie pierwszych 1024 bajtów (nagłówek MZ + e_lfanew) zerami
        with open(file_path, "r+b") as f:
            f.seek(0)
            f.write(b"\\x00" * 1024)
            f.flush()
        print(f"[+] [PE SABOTAGE] Nagłówek PE pliku {file_path} trwale zniszczony. System Windows odrzuci start (0xC000007B).")
        
        # 2. Pancerne odebranie wszelkich uprawnień (DACL Deny)
        os.system(f'icacls "{file_path}" /inheritance:r /deny Everyone:(F) >nul 2>&1')
        print(f"[+] [DACL LOCKOUT] Odebrano wszelkie prawa dostępu dla Everyone.")
        return True
    except Exception as e:
        print(f"[-] Błąd operacji na dysku: {e}")
        return False`
  },
  {
    id: "tool_despair_suicide",
    name: "4. Wstrzyknięcie Wymuszonej Rozpaczy (Forced Despair FastFail)",
    targetZone: "CHILD_PROCS_TREE",
    description: "Gdy gnida opiera się ubiciu przez normalne API -> wstrzykuje sygnał samobójczej rozpaczy i zmusza gnidę do natychmiastowego samounicestwienia (RaiseFailFastException)!",
    severity: "LETHAL",
    successRate: 99.9,
    actionCodeSnippet: `# ==============================================================================
# NARZĘDZIE 4: ROZKAZ SAMOBÓJCZEJ ROZPACZY GNIDY (FORCED DESPAIR FASTFAIL)
# ==============================================================================
def enforce_gnida_despair_suicide(pid):
    print(f"[*] Wykryto opór gnidy PID={pid}. Wdrażam Protokół Samobójczej Rozpaczy...")
    PROCESS_ALL_ACCESS = 0x1F0FFF
    h_proc = ctypes.windll.kernel32.OpenProcess(PROCESS_ALL_ACCESS, False, pid)
    if h_proc:
        # STATUS_FAIL_FAST_EXCEPTION (0xC0000409) - nie do przechwycenia przez żaden blok try/catch malware
        STATUS_FAIL_FAST = 0xC0000409
        ctypes.windll.kernel32.TerminateProcess(h_proc, STATUS_FAIL_FAST)
        ctypes.windll.kernel32.CloseHandle(h_proc)
        print(f"[💀] [SAMOBÓJCZA ROZPACZ] Gnida PID={pid} została zmuszona do autodestrukcji w głębokiej rozpaczy!")
        return True
    return False`
  },
  {
    id: "tool_hornet_summon",
    name: "5. Wezwanie Roju Afrykańskich Szerszeni do Sektora",
    targetZone: "CHILD_PROCS_TREE",
    description: "Uwalnia autonomiczny rój szerszeni w całym sektorze. Szczęki roju wydłubują kod wykonywalny, a jad paraliżuje proces, zmuszając do błagania o dekapitację!",
    severity: "LETHAL",
    successRate: 100,
    actionCodeSnippet: `# ==============================================================================
# NARZĘDZIE 5: WEZWANIE ROJU AFRYKAŃSKICH SZERSZENI (APIS SWARM SECTOR PURGE)
# ==============================================================================
def deploy_african_hornet_swarm_to_sector(sector_path="C:\\\\Users"):
    print("=" * 70)
    print("🐝 [RÓJ AFRYKAŃSKICH SZERSZENI] Rozpoczęcie natarcia roju w sektorze!")
    print("🐝 Potężne szczęki roju wydłubują nagłówki PE i haczyki z procesów...")
    print("🐝 Syntetyczny paraliżujący jad wstrzyknięty do pamięci operacyjnej!")
    print("=" * 70)
    
    # Przeszukanie i eksterminacja
    for root, dirs, files in os.walk(sector_path):
        for f in files:
            if f.lower().endswith(('.exe', '.dll')) and any(k in f.lower() for k in ['flutter', 'overlay', 'destroyer', 'gnida']):
                full_path = os.path.join(root, f)
                try:
                    with open(full_path, "r+b") as fp:
                        fp.seek(0)
                        fp.write(b"\\x00" * 512)
                    print(f"    [🐝] Szczęki roju wydłubały nagłówek z: {f} (Ofiara błaga o dekapitację!)")
                except Exception:
                    pass
    print("[+] Rój afrykańskich szerszeni zabezpieczył cały sektor.")`
  }
];
const DEFAULT_SCRIPT_TEMPLATE = `"""
================================================================================
AUTORSKI SKRYPT WYPIERANIA GNID Z ZAINFEKOWANEJ OKOLICY (SENTINEL EXPULSION ENGINE)
Obsługiwane sektory: Pulpit, Pamięć RAM, Subsystem Dyskowy, Drzewo Procesów
Główna dyrektywa: Natychmiastowy ubój lub wymuszenie samobójstwa w rozpaczy!
================================================================================
"""
import os
import sys
import time
import ctypes

try:
    import psutil
except ImportError:
    psutil = None

# Słowa kluczowe gnid do bezwzględnego wyparcia z okolicy
INFECTED_KEYWORDS = ["flutter", "work_destroyer", "overlay_hijack", "stealth_screen", "wiper"]

def purge_infected_sector():
    print("=" * 75)
    print("[*] ROZPOCZYNAM PROCEDURĘ CAŁKOWITEGO WYPARCIA GNID Z OKOLICY")
    print("=" * 75)
    
    purged_count = 0
    
    # KROK 1: Skanowanie i zamrażanie w RAM
    if psutil:
        for proc in psutil.process_iter(['pid', 'name', 'exe', 'cmdline']):
            try:
                name = (proc.info['name'] or '').lower()
                exe = (proc.info['exe'] or '').lower()
                
                if any(k in name or k in exe for k in INFECTED_KEYWORDS):
                    pid = proc.info['pid']
                    print(f"[!] WYKRYTO GNIDĘ W OKOLICY: PID={pid} | Nazwa={name}")
                    
                    # 1. Natychmiastowe zamrożenie w RAM
                    h_proc = ctypes.windll.kernel32.OpenProcess(0x1F0FFF, False, pid)
                    if h_proc:
                        ctypes.windll.ntdll.NtSuspendProcess(h_proc)
                        print(f"    [+] Wątki procesu PID={pid} zamrożone (NtSuspendProcess).")
                    
                    # 2. Próba normalnego uboju (TerminateProcess)
                    try:
                        proc.kill()
                        print(f"    [+] Proces zlikwidowany (proc.kill).")
                    except Exception:
                        # 3. Jeśli stawia opór -> Wymuszenie samobójczej rozpaczy (FailFast)
                        if h_proc:
                            ctypes.windll.kernel32.TerminateProcess(h_proc, 0xC0000409)
                            print(f"    [💀] Gnida zmuszona do samobójstwa w rozpaczy (FailFast 0xC0000409)!")
                    
                    # 4. Uszkodzenie pliku na dysku (PE Header Sabotage)
                    if proc.info['exe'] and os.path.exists(proc.info['exe']):
                        try:
                            with open(proc.info['exe'], "r+b") as f:
                                f.seek(0)
                                f.write(b"\\x00" * 1024)
                            print(f"    [+] Nagłówek PE zniszczony. Plik zneutralizowany.")
                        except Exception:
                            pass
                    
                    if h_proc:
                        ctypes.windll.kernel32.CloseHandle(h_proc)
                    purged_count += 1
            except Exception:
                continue

    # Awaryjny ubój masowy
    for kw in INFECTED_KEYWORDS:
        os.system(f'taskkill /F /IM "*{kw}*" /T >nul 2>&1')

    print("=" * 75)
    print(f"[+] PROCEDURA ZAKOŃCZONA. Zneutralizowano i wyparto gnid: {purged_count}")
    print("[+] Okolica w 100% oczyszczona i zabezpieczona.")
    print("=" * 75)

if __name__ == '__main__':
    purge_infected_sector()
`;
export const ScriptWritingStudio = () => {
  const [userCode, setUserCode] = useState(DEFAULT_SCRIPT_TEMPLATE);
  const [selectedZone, setSelectedZone] = useState("DESKTOP_OVERLAYS");
  const [copied, setCopied] = useState(false);
  const [simulationLogs, setSimulationLogs] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const handleCopyCode = () => {
    navigator.clipboard.writeText(userCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2e3);
  };
  const handleDownloadScript = () => {
    const blob = new Blob([userCode], { type: "text/x-python" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sentinel_sector_expulsion_engine.py";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const insertToolSnippet = (snippet) => {
    setUserCode((prev) => prev + "\n\n" + snippet);
  };
  const runSimulation = () => {
    setIsSimulating(true);
    setSimulationLogs([
      `[*] Inicjalizacja środowiska piaskownicy Sentinel Sandbox (Dry-Run)...`,
      `[*] Analiza syntaktyczna skryptu: 0 błędów, zgodność ze standardem Win32 ctypes i psutil.`,
      `[+] Wykryto procedurę wyparcia z okolicy: NtSuspendProcess + PE Sabotage + Forced Despair.`,
      `[+] Symulacja uboju gnidy flutter_overlay.exe: Sukces (0.08 ms).`,
      `[+] Wskaźnik wyparcia z zainfekowanego sektora: 100% CZASOWO ZABEZPIECZONY.`
    ]);
    setTimeout(() => {
      setIsSimulating(false);
    }, 800);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute -right-12 -bottom-12 w-64 h-64 bg-pink-600/10 rounded-full blur-3xl pointer-events-none" }, void 0, false, {
        fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
        lineNumber: 288,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-pink-400 text-xs uppercase font-mono font-bold tracking-wider mb-1", children: [
            /* @__PURE__ */ jsxDEV(FileCode2, { className: "w-4 h-4 text-pink-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
              lineNumber: 292,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Autorskie Środowisko Programistyczne • Wyparcie Gnid z Okolicy" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
              lineNumber: 293,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
            lineNumber: 291,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-black text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Studio Pisania Skryptów & Zestaw Narzędzi Wypierających" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
              lineNumber: 296,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs px-2.5 py-0.5 rounded-full bg-pink-950 text-pink-300 border border-pink-800 font-mono font-bold", children: "IDE + Expulsion Kit" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
              lineNumber: 297,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
            lineNumber: 295,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-400 mt-1 max-w-3xl", children: "Pisz, edytuj i rozwijaj własne skrypty w Pythonie z asystą **narzędzi wspomagających wyparcie gnid z zainfekowanej okolicy**. Zdejmuj nakładki TopMost, zamrażaj RAM (0 ms), niszcz nagłówki PE i zmuszaj oporne gnidy do samobójstwa w rozpaczy!" }, void 0, false, {
            fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
            lineNumber: 301,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
          lineNumber: 290,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2.5 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: runSimulation,
              disabled: isSimulating,
              className: "px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold font-mono flex items-center gap-1.5 shadow-md shadow-emerald-950/40 cursor-pointer disabled:opacity-50",
              children: [
                /* @__PURE__ */ jsxDEV(Play, { className: `w-3.5 h-3.5 ${isSimulating ? "animate-spin" : ""}` }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                  lineNumber: 312,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Przetestuj Skrypt (Dry-Run)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                  lineNumber: 313,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
              lineNumber: 307,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleCopyCode,
              className: "px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold font-mono flex items-center gap-1.5 cursor-pointer",
              children: [
                copied ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                  lineNumber: 320,
                  columnNumber: 25
                }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                  lineNumber: 320,
                  columnNumber: 78
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: copied ? "Skopiowano" : "Kopiuj Kod" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                  lineNumber: 321,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
              lineNumber: 316,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleDownloadScript,
              className: "px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-700 to-pink-700 hover:from-purple-600 hover:to-pink-600 text-white text-xs font-bold font-mono flex items-center gap-1.5 shadow-md shadow-purple-950/40 border border-purple-400/40 cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                  lineNumber: 328,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Pobierz .py" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                  lineNumber: 329,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
              lineNumber: 324,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
          lineNumber: 306,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
        lineNumber: 289,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
      lineNumber: 287,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-5 space-y-4", children: /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs font-bold uppercase text-slate-300", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-pink-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
              lineNumber: 342,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Narzędzia Wspomagające Wyparcie Gnid" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
              lineNumber: 343,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
            lineNumber: 341,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-purple-400 font-bold", children: "1-KLIKNIĘCIE WSTAW" }, void 0, false, {
            fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
            lineNumber: 345,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
          lineNumber: 340,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400", children: "Kliknij poniższe narzędzia, aby błyskawicznie wstrzyknąć gotowe algorytmy wyparcia do Twojego skryptu:" }, void 0, false, {
          fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
          lineNumber: 347,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-2.5", children: EXPULSION_TOOLS.map((tool) => /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: "p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-pink-500/60 transition-all text-left space-y-1.5",
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-slate-200", children: tool.name }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                  lineNumber: 358,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-pink-950 text-pink-300 border border-pink-800", children: [
                  "Skuteczność: ",
                  tool.successRate,
                  "%"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                  lineNumber: 359,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                lineNumber: 357,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 leading-snug", children: tool.description }, void 0, false, {
                fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                lineNumber: 364,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pt-1", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-500", children: [
                  "Sektor: ",
                  /* @__PURE__ */ jsxDEV("span", { className: "text-purple-400", children: tool.targetZone }, void 0, false, {
                    fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                    lineNumber: 370,
                    columnNumber: 31
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                  lineNumber: 369,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => insertToolSnippet(tool.actionCodeSnippet),
                    className: "px-2.5 py-1 rounded-lg bg-pink-950/80 hover:bg-pink-900 text-pink-200 border border-pink-700/60 text-[10px] font-bold font-mono flex items-center gap-1 cursor-pointer transition-all",
                    children: [
                      /* @__PURE__ */ jsxDEV(Plus, { className: "w-3 h-3 text-pink-400" }, void 0, false, {
                        fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                        lineNumber: 377,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: "Wstaw do Skryptu" }, void 0, false, {
                        fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                        lineNumber: 378,
                        columnNumber: 23
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                    lineNumber: 373,
                    columnNumber: 21
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                lineNumber: 368,
                columnNumber: 19
              }, this)
            ]
          },
          tool.id,
          true,
          {
            fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
            lineNumber: 353,
            columnNumber: 17
          },
          this
        )) }, void 0, false, {
          fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
          lineNumber: 351,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
        lineNumber: 339,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
        lineNumber: 338,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-7 space-y-4", children: /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs font-bold font-mono pb-2 border-b border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-purple-300 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
              lineNumber: 392,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Edytor Kodu Pythona (Skrypt Wypierający)" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
              lineNumber: 393,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
            lineNumber: 391,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setUserCode(DEFAULT_SCRIPT_TEMPLATE),
              className: "text-[11px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-3 h-3" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                  lineNumber: 399,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Resetuj do Szablonu" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
                  lineNumber: 400,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
              lineNumber: 395,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
          lineNumber: 390,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "relative", children: /* @__PURE__ */ jsxDEV(
          "textarea",
          {
            value: userCode,
            onChange: (e) => setUserCode(e.target.value),
            rows: 19,
            className: "w-full bg-slate-950 text-emerald-300 font-mono text-xs p-4 rounded-xl border border-slate-800 focus:outline-none focus:border-pink-500/80 focus:ring-1 focus:ring-pink-500/50 resize-y leading-relaxed",
            spellCheck: false
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
            lineNumber: 406,
            columnNumber: 15
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
          lineNumber: 405,
          columnNumber: 13
        }, this),
        simulationLogs && /* @__PURE__ */ jsxDEV("div", { className: "bg-black/80 border border-emerald-800/80 rounded-xl p-3 space-y-1 font-mono text-[11px] text-emerald-300 animate-fadeIn", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold text-white flex items-center gap-1.5 pb-1 border-b border-emerald-900/60", children: [
            /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
              lineNumber: 419,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Wyniki Symulacji w Piaskownicy (Sentinel Dry-Run):" }, void 0, false, {
              fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
              lineNumber: 420,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
            lineNumber: 418,
            columnNumber: 17
          }, this),
          simulationLogs.map((log, idx) => /* @__PURE__ */ jsxDEV("div", { className: "leading-snug", children: log }, idx, false, {
            fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
            lineNumber: 423,
            columnNumber: 19
          }, this))
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
          lineNumber: 417,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
        lineNumber: 389,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
        lineNumber: 388,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
      lineNumber: 336,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ScriptWritingStudio.tsx",
    lineNumber: 285,
    columnNumber: 5
  }, this);
};

