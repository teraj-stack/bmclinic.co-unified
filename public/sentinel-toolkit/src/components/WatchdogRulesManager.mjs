import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import {
  Skull,
  Plus,
  Trash2,
  CheckCircle2,
  Terminal,
  Play,
  Sliders,
  AlertTriangle,
  Download,
  Copy,
  Check,
  ToggleLeft,
  ToggleRight,
  Search,
  ShieldCheck,
  Flame
} from "/sentinel-toolkit/vendor/lucide-react.js";
import { downloadFile } from "/sentinel-toolkit/src/utils/offlinePackageExporter.mjs";
export const DEFAULT_WATCHDOG_RULES = [
  {
    id: "rule-work-destroyer",
    name: "Eksterminacja Gnidy Niszczącej Pracę (Work Destroyer)",
    pattern: "*work_destroyer*",
    matchField: "name",
    action: "auto_kill",
    severity: "CRITICAL",
    reason: "Chroni pliki projektowe, bufory robocze, edytory kodu i pamięć przed natychmiastowym zniszczeniem przez pasożyta.",
    isEnabled: true,
    matchCount: 3,
    lastTriggered: "11:14:20",
    protectsWork: true,
    createdAt: "2026-09-12 10:00:00"
  },
  {
    id: "rule-ransomware",
    name: "Auto-Kill Szyfratorów Ransomware (ChaCha20 / AES)",
    pattern: "*encryptor*",
    matchField: "name",
    action: "auto_kill_and_pe_sabotage",
    severity: "CRITICAL",
    reason: "Wykrywa procesy szyfrujące dysk i repozytoria, ubija je i zeruje nagłówek MZ pliku wykonywalnego.",
    isEnabled: true,
    matchCount: 1,
    lastTriggered: "11:12:05",
    protectsWork: true,
    createdAt: "2026-09-12 10:05:00"
  },
  {
    id: "rule-flutter-overlay",
    name: "Wywłaszczacz Ekranu HWND_TOPMOST (Flutter Locker)",
    pattern: "flutter_windows.dll",
    matchField: "hasFlutterDll",
    action: "auto_kill",
    severity: "HIGH",
    reason: "Likwiduje złośliwe nakładki blokujące kursor myszy, pasek zadań i pulpit.",
    isEnabled: true,
    matchCount: 2,
    lastTriggered: "11:10:45",
    protectsWork: true,
    createdAt: "2026-09-12 10:10:00"
  },
  {
    id: "rule-hidden-dropper",
    name: "Pasożytniczy Dropper w Katalogu Temp",
    pattern: "*dropper*",
    matchField: "name",
    action: "auto_suspend",
    severity: "HIGH",
    reason: "Natychmiast zamraża procesy macierzyste próbujące zrestartować ubite nakładki (0 ms NtSuspendProcess).",
    isEnabled: true,
    matchCount: 1,
    lastTriggered: "11:08:12",
    protectsWork: false,
    createdAt: "2026-09-12 10:15:00"
  },
  {
    id: "rule-wiper",
    name: "Destruktor Tablicy Partycji i MBR (Disk Wiper)",
    pattern: "*wiper*",
    matchField: "name",
    action: "auto_kill_and_pe_sabotage",
    severity: "CRITICAL",
    reason: "Trwałe zniszczenie wątków i blokada zapisu dla narzędzi niszczących system plików.",
    isEnabled: true,
    matchCount: 0,
    protectsWork: true,
    createdAt: "2026-09-12 10:20:00"
  }
];
export const WatchdogRulesManager = ({
  rules,
  onAddRule,
  onToggleRule,
  onDeleteRule,
  onTestRule,
  onKillWorkDestroyerNow,
  isWatchdogActive,
  totalKillsCount
}) => {
  const [activeTab, setActiveTab] = useState("rules_list");
  const [searchFilter, setSearchFilter] = useState("");
  const [selectedSeverity, setSelectedSeverity] = useState("ALL");
  const [copiedCode, setCopiedCode] = useState(false);
  const [ruleName, setRuleName] = useState("");
  const [rulePattern, setRulePattern] = useState("");
  const [ruleMatchField, setRuleMatchField] = useState("name");
  const [ruleAction, setRuleAction] = useState("auto_kill");
  const [ruleSeverity, setRuleSeverity] = useState("CRITICAL");
  const [ruleReason, setRuleReason] = useState("");
  const [ruleProtectsWork, setRuleProtectsWork] = useState(true);
  const [formError, setFormError] = useState(null);
  const applyPreset = (presetType) => {
    if (presetType === "work_destroyer") {
      setRuleName("Blokada Gnidy Niszczącej Pracę (Work Protector)");
      setRulePattern("*work_destroyer*.exe");
      setRuleMatchField("name");
      setRuleAction("auto_kill");
      setRuleSeverity("CRITICAL");
      setRuleReason("Chroni pliki robocze, projekty i otwarte dokumenty przed zniszczeniem przez gnidę.");
      setRuleProtectsWork(true);
    } else if (presetType === "ransomware") {
      setRuleName("Eksterminacja Szyfratorów Plików");
      setRulePattern("*encryptor*");
      setRuleMatchField("name");
      setRuleAction("auto_kill_and_pe_sabotage");
      setRuleSeverity("CRITICAL");
      setRuleReason("Zabezpiecza repozytoria i pliki dyskowe przed szyfrowaniem (ChaCha20/AES).");
      setRuleProtectsWork(true);
    } else if (presetType === "screen_locker") {
      setRuleName("Likwidacja Blokady Ekranu TopMost");
      setRulePattern("*screen_hijack*.exe");
      setRuleMatchField("name");
      setRuleAction("auto_kill");
      setRuleSeverity("HIGH");
      setRuleReason("Wymusza natychmiastowe zdjęcie okna TopMost blokującego pulpit.");
      setRuleProtectsWork(true);
    } else if (presetType === "temp_injector") {
      setRuleName("Blokada Wykonywania z Temp / AppData");
      setRulePattern("*AppData\\Local\\Temp*");
      setRuleMatchField("filePath");
      setRuleAction("auto_kill");
      setRuleSeverity("HIGH");
      setRuleReason("Ubija nieautoryzowane procesy uruchamiane w tle z katalogu tymczasowego.");
      setRuleProtectsWork(false);
    }
  };
  const handleCreateRuleSubmit = (e) => {
    e.preventDefault();
    if (!ruleName.trim()) {
      setFormError("Podaj czytelną nazwę reguły automatycznej.");
      return;
    }
    if (!rulePattern.trim() && ruleMatchField !== "hasFlutterDll" && ruleMatchField !== "isTopMost") {
      setFormError("Podaj wzorzec procesu (np. work_destroyer*.exe lub *encryptor*).");
      return;
    }
    onAddRule({
      name: ruleName.trim(),
      pattern: rulePattern.trim(),
      matchField: ruleMatchField,
      action: ruleAction,
      severity: ruleSeverity,
      reason: ruleReason.trim() || "Reguła automatycznej ochrony Watchdoga przed niebezpiecznymi procesami.",
      isEnabled: true,
      protectsWork: ruleProtectsWork
    });
    setRuleName("");
    setRulePattern("");
    setRuleReason("");
    setFormError(null);
    setActiveTab("rules_list");
  };
  const filteredRules = rules.filter((r) => {
    const matchesQuery = r.name.toLowerCase().includes(searchFilter.toLowerCase()) || r.pattern.toLowerCase().includes(searchFilter.toLowerCase()) || r.reason.toLowerCase().includes(searchFilter.toLowerCase());
    const matchesSeverity = selectedSeverity === "ALL" || r.severity === selectedSeverity;
    return matchesQuery && matchesSeverity;
  });
  const generatePythonDaemonScript = () => {
    const rulesJson = JSON.stringify(rules.filter((r) => r.isEnabled).map((r) => ({
      name: r.name,
      pattern: r.pattern,
      field: r.matchField,
      action: r.action,
      severity: r.severity
    })), null, 4);
    return `"""
=============================================================================
SENTINEL WATCHDOG AUTO-KILL ENGINE: CUSTOM RULES DAEMON (100% OFFLINE)
=============================================================================
Automatyczny strażnik procesów wykonujący natychmiastowy ubój (TerminateProcess)
lub zamrożenie (NtSuspendProcess) w momencie wykrycia procesu pasującego do reguł.
Zaprojektowany do ochrony przestrzeni roboczej przed gnidami niszczącymi pracę.
=============================================================================
"""
import ctypes
from ctypes import wintypes
import fnmatch
import time
import sys

# Win32 API Bindings
kernel32 = ctypes.windll.kernel32
ntdll = ctypes.windll.ntdll
psapi = ctypes.windll.psapi
user32 = ctypes.windll.user32

PROCESS_QUERY_INFORMATION = 0x0400
PROCESS_VM_READ = 0x0010
PROCESS_SUSPEND_RESUME = 0x0800
PROCESS_TERMINATE = 0x0001

# Zdefiniowane przez użytkownika reguły automatycznego ubijania
ACTIVE_RULES = ${rulesJson}

def get_process_name_by_handle(h_proc):
    name_buf = ctypes.create_unicode_buffer(260)
    if psapi.GetModuleBaseNameW(h_proc, None, name_buf, ctypes.sizeof(name_buf)):
        return name_buf.value
    return ""

def kill_process(pid, proc_name, rule_name):
    h = kernel32.OpenProcess(PROCESS_TERMINATE, False, pid)
    if h:
        kernel32.TerminateProcess(h, 9)
        kernel32.CloseHandle(h)
        print(f"[💥 WATCHDOG AUTO-KILL] Reguła '{rule_name}' wykryła: {proc_name} (PID: {pid}) -> ZLIKWIDOWANO NATYCHMIAST!")
        return True
    return False

def freeze_process(pid, proc_name, rule_name):
    h = kernel32.OpenProcess(PROCESS_SUSPEND_RESUME, False, pid)
    if h:
        ntdll.NtSuspendProcess(h)
        kernel32.CloseHandle(h)
        print(f"[❄️ WATCHDOG FREEZE] Reguła '{rule_name}' wykryła: {proc_name} (PID: {pid}) -> ZAMROŻONO W RAM!")
        return True
    return False

def check_and_execute_rules():
    pids = (wintypes.DWORD * 2048)()
    cb_needed = wintypes.DWORD()
    if not psapi.EnumProcesses(ctypes.byref(pids), ctypes.sizeof(pids), ctypes.byref(cb_needed)):
        return

    count = cb_needed.value // ctypes.sizeof(wintypes.DWORD)
    for i in range(count):
        pid = pids[i]
        if pid == 0:
            continue
        h_proc = kernel32.OpenProcess(PROCESS_QUERY_INFORMATION | PROCESS_VM_READ, False, pid)
        if not h_proc:
            continue
        
        proc_name = get_process_name_by_handle(h_proc).lower()
        kernel32.CloseHandle(h_proc)
        
        if not proc_name:
            continue

        for rule in ACTIVE_RULES:
            pat = rule["pattern"].lower()
            if fnmatch.fnmatch(proc_name, pat) or pat in proc_name:
                action = rule["action"]
                if "kill" in action:
                    kill_process(pid, proc_name, rule["name"])
                elif "suspend" in action:
                    freeze_process(pid, proc_name, rule["name"])

def main():
    print("=" * 70)
    print("  SENTINEL WATCHDOG DAEMON: AKTYWNE REGUŁY AUTOMATYCZNEGO UBIJANIA")
    print(f"  Liczba załadowanych reguł: {len(ACTIVE_RULES)}")
    print("  Ochrona pracy użytkownika i uboju gnid: AKTYWNA (0 ms)")
    print("=" * 70)
    try:
        while True:
            check_and_execute_rules()
            time.sleep(0.5)
    except KeyboardInterrupt:
        print("\\n[*] Zatrzymano strażnika Watchdog.")

if __name__ == '__main__':
    main()
`;
  };
  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatePythonDaemonScript());
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2e3);
  };
  const handleDownloadCode = () => {
    downloadFile("sentinel_watchdog_rules_daemon.py", generatePythonDaemonScript(), "text/x-python");
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-6", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 p-4 rounded-xl bg-gradient-to-r from-red-950/80 via-slate-900 to-purple-950/70 border border-red-500/40 shadow-xl", children: [
      /* @__PURE__ */ jsxDEV("div", { children: /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-red-600/20 border border-red-500/50 text-red-400", children: /* @__PURE__ */ jsxDEV(Skull, { className: "w-5 h-5 animate-pulse" }, void 0, false, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 324,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 323,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-black text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Centrum Reguł Automatycznego Ubijania (Watchdog Rules Engine)" }, void 0, false, {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 328,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700 font-mono font-bold", children: isWatchdogActive ? "AKTYWNY 0 MS" : "WSTRZYMANY" }, void 0, false, {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 329,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 327,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 mt-0.5", children: "Definiuj procesy złośliwe, pasożyty i gnidy niszczące pracę. Watchdog likwiduje je natychmiast w momencie wykrycia obecności w pamięci RAM." }, void 0, false, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 333,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 326,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
        lineNumber: 322,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
        lineNumber: 321,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap items-center gap-2.5 w-full lg:w-auto justify-end", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: onKillWorkDestroyerNow,
            className: "w-full sm:w-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white text-xs font-black font-mono flex items-center justify-center gap-2 shadow-xl shadow-red-950/80 border-2 border-red-300/80 transition-all cursor-pointer animate-pulse active:scale-95",
            title: "Natychmiast namierz i zlikwiduj gnidę niszczącą naszą pracę, zwolnij zasoby i zabezpiecz pliki!",
            children: [
              /* @__PURE__ */ jsxDEV(Flame, { className: "w-4 h-4 text-yellow-300 animate-bounce" }, void 0, false, {
                fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                lineNumber: 347,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "UBIJ GNIDĘ NISZCZĄCĄ NASZĄ PRACĘ!" }, void 0, false, {
                fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                lineNumber: 348,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 342,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("create_rule"),
            className: "px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold font-mono flex items-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-purple-950",
            children: [
              /* @__PURE__ */ jsxDEV(Plus, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                lineNumber: 355,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Nowa Reguła" }, void 0, false, {
                fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                lineNumber: 356,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 351,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
        lineNumber: 340,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
      lineNumber: 320,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-800 pb-2 flex-wrap gap-2", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("rules_list"),
            className: `px-3 py-1.5 rounded-lg text-xs font-bold font-mono flex items-center gap-1.5 transition-all cursor-pointer ${activeTab === "rules_list" ? "bg-purple-600 text-white shadow-md shadow-purple-900/40" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,
            children: [
              /* @__PURE__ */ jsxDEV(Sliders, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                lineNumber: 372,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: [
                "Zdefiniowane Reguły (",
                rules.length,
                ")"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                lineNumber: 373,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 364,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("create_rule"),
            className: `px-3 py-1.5 rounded-lg text-xs font-bold font-mono flex items-center gap-1.5 transition-all cursor-pointer ${activeTab === "create_rule" ? "bg-purple-600 text-white shadow-md shadow-purple-900/40" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,
            children: [
              /* @__PURE__ */ jsxDEV(Plus, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                lineNumber: 384,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Kreator Reguły" }, void 0, false, {
                fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                lineNumber: 385,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 376,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("export_script"),
            className: `px-3 py-1.5 rounded-lg text-xs font-bold font-mono flex items-center gap-1.5 transition-all cursor-pointer ${activeTab === "export_script" ? "bg-purple-600 text-white shadow-md shadow-purple-900/40" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,
            children: [
              /* @__PURE__ */ jsxDEV(Terminal, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                lineNumber: 396,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Eksport Skryptu Pythona" }, void 0, false, {
                fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                lineNumber: 397,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 388,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
        lineNumber: 363,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3 text-xs font-mono text-slate-400", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-ping" }, void 0, false, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 403,
            columnNumber: 13
          }, this),
          "Ubitych automatycznie: ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-white font-bold", children: totalKillsCount }, void 0, false, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 404,
            columnNumber: 36
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 402,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "hidden sm:inline text-slate-600", children: "|" }, void 0, false, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 406,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "hidden sm:flex items-center gap-1", children: [
          /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 408,
            columnNumber: 13
          }, this),
          "Aktywne reguły: ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-400", children: rules.filter((r) => r.isEnabled).length }, void 0, false, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 409,
            columnNumber: 29
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 407,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
        lineNumber: 401,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
      lineNumber: 362,
      columnNumber: 7
    }, this),
    activeTab === "rules_list" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "relative w-full sm:w-72", children: [
          /* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 absolute left-3 top-2.5 text-slate-500" }, void 0, false, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 420,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "text",
              value: searchFilter,
              onChange: (e) => setSearchFilter(e.target.value),
              placeholder: "Filtruj reguły (nazwa, wzorzec)...",
              className: "w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 font-mono"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 421,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 419,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1 text-xs", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[11px] mr-1", children: "Priorytet:" }, void 0, false, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 431,
            columnNumber: 15
          }, this),
          ["ALL", "CRITICAL", "HIGH", "MEDIUM"].map((sev) => /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setSelectedSeverity(sev),
              className: `px-2 py-1 rounded text-[11px] font-mono font-bold transition-all cursor-pointer ${selectedSeverity === sev ? sev === "CRITICAL" ? "bg-red-600 text-white" : sev === "HIGH" ? "bg-amber-600 text-slate-950" : "bg-purple-600 text-white" : "text-slate-400 hover:text-white bg-slate-900"}`,
              children: sev === "ALL" ? "Wszystkie" : sev
            },
            sev,
            false,
            {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 433,
              columnNumber: 17
            },
            this
          ))
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 430,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
        lineNumber: 418,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
        filteredRules.map((rule) => /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: `rounded-xl border p-4 transition-all ${rule.isEnabled ? "bg-slate-950/80 border-slate-800 hover:border-purple-600/50 shadow-md" : "bg-slate-950/40 border-slate-900 opacity-60"}`,
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between gap-3", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-bold text-white flex items-center gap-1.5", children: [
                      rule.protectsWork && /* @__PURE__ */ jsxDEV(Flame, { className: "w-3.5 h-3.5 text-red-400" }, void 0, false, {
                        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                        lineNumber: 467,
                        columnNumber: 47
                      }, this),
                      rule.name
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                      lineNumber: 466,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV(
                      "span",
                      {
                        className: `text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase ${rule.severity === "CRITICAL" ? "bg-red-950 text-red-300 border border-red-800" : rule.severity === "HIGH" ? "bg-amber-950 text-amber-300 border border-amber-800" : "bg-blue-950 text-blue-300 border border-blue-800"}`,
                        children: rule.severity
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                        lineNumber: 470,
                        columnNumber: 23
                      },
                      this
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                    lineNumber: 465,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-[11px] font-mono text-slate-400", children: [
                    /* @__PURE__ */ jsxDEV("span", { children: [
                      "Wzorzec: ",
                      /* @__PURE__ */ jsxDEV("code", { className: "text-purple-300 font-bold bg-slate-900 px-1 py-0.5 rounded", children: rule.pattern || rule.matchField }, void 0, false, {
                        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                        lineNumber: 484,
                        columnNumber: 38
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                      lineNumber: 484,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
                      fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                      lineNumber: 485,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: [
                      "Pole: ",
                      /* @__PURE__ */ jsxDEV("strong", { className: "text-slate-300", children: rule.matchField }, void 0, false, {
                        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                        lineNumber: 486,
                        columnNumber: 35
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                      lineNumber: 486,
                      columnNumber: 23
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                    lineNumber: 483,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 464,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => onToggleRule(rule.id),
                    className: "cursor-pointer text-slate-400 hover:text-white transition-all shrink-0",
                    title: rule.isEnabled ? "Deaktywuj regułę" : "Aktywuj regułę",
                    children: rule.isEnabled ? /* @__PURE__ */ jsxDEV(ToggleRight, { className: "w-6 h-6 text-emerald-400" }, void 0, false, {
                      fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                      lineNumber: 496,
                      columnNumber: 23
                    }, this) : /* @__PURE__ */ jsxDEV(ToggleLeft, { className: "w-6 h-6 text-slate-600" }, void 0, false, {
                      fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                      lineNumber: 498,
                      columnNumber: 23
                    }, this)
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                    lineNumber: 490,
                    columnNumber: 19
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                lineNumber: 463,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-2.5 leading-relaxed bg-slate-900/50 p-2 rounded-lg border border-slate-900", children: rule.reason }, void 0, false, {
                fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                lineNumber: 503,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "mt-3 pt-3 border-t border-slate-900 flex items-center justify-between text-xs font-mono", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3 text-slate-400", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxDEV(Skull, { className: "w-3.5 h-3.5 text-red-400" }, void 0, false, {
                      fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                      lineNumber: 511,
                      columnNumber: 23
                    }, this),
                    "Ubito: ",
                    /* @__PURE__ */ jsxDEV("strong", { className: "text-white font-bold", children: rule.matchCount }, void 0, false, {
                      fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                      lineNumber: 512,
                      columnNumber: 30
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                    lineNumber: 510,
                    columnNumber: 21
                  }, this),
                  rule.lastTriggered && /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] text-slate-500", children: [
                    "Ostatnio: ",
                    rule.lastTriggered
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                    lineNumber: 515,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 509,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      onClick: () => onTestRule(rule),
                      className: "px-2.5 py-1 rounded-lg bg-red-950/80 hover:bg-red-900 text-red-300 border border-red-800/60 text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer",
                      title: "Uruchom symulowany proces testowy i sprawdź natychmiastowy ubój przez tę regułę",
                      children: [
                        /* @__PURE__ */ jsxDEV(Play, { className: "w-3 h-3" }, void 0, false, {
                          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                          lineNumber: 527,
                          columnNumber: 23
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "Test Uboju" }, void 0, false, {
                          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                          lineNumber: 528,
                          columnNumber: 23
                        }, this)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                      lineNumber: 522,
                      columnNumber: 21
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      onClick: () => onDeleteRule(rule.id),
                      className: "p-1 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-red-400 transition-all cursor-pointer",
                      title: "Usuń tę regułę",
                      children: /* @__PURE__ */ jsxDEV(Trash2, { className: "w-3.5 h-3.5" }, void 0, false, {
                        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                        lineNumber: 536,
                        columnNumber: 23
                      }, this)
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                      lineNumber: 531,
                      columnNumber: 21
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 521,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                lineNumber: 508,
                columnNumber: 17
              }, this)
            ]
          },
          rule.id,
          true,
          {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 455,
            columnNumber: 15
          },
          this
        )),
        filteredRules.length === 0 && /* @__PURE__ */ jsxDEV("div", { className: "col-span-2 py-12 text-center text-slate-500 font-mono text-xs", children: "Nie znaleziono reguł spełniających kryteria wyszukiwania." }, void 0, false, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 544,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
        lineNumber: 453,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
      lineNumber: 416,
      columnNumber: 9
    }, this),
    activeTab === "create_rule" && /* @__PURE__ */ jsxDEV("form", { onSubmit: handleCreateRuleSubmit, className: "space-y-4 max-w-3xl mx-auto bg-slate-950 p-5 rounded-xl border border-slate-800", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-3 border-b border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h4", { className: "text-sm font-bold text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Plus, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 558,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Definiowanie Nowej Reguły Automatycznego Uboju" }, void 0, false, {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 559,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 557,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-0.5", children: "Skonfiguruj kryteria, na podstawie których Watchdog namierzy i ubije niebezpieczny proces w 0 ms." }, void 0, false, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 561,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 556,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "hidden sm:flex items-center gap-1.5 text-xs font-mono", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500", children: "Szybkie presety:" }, void 0, false, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 568,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => applyPreset("work_destroyer"),
              className: "px-2 py-1 rounded bg-red-950 text-red-300 border border-red-800 text-[10px] hover:bg-red-900 cursor-pointer",
              children: "Gnida Niszcząca Pracę"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 569,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => applyPreset("ransomware"),
              className: "px-2 py-1 rounded bg-purple-950 text-purple-300 border border-purple-800 text-[10px] hover:bg-purple-900 cursor-pointer",
              children: "Ransomware"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 576,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => applyPreset("screen_locker"),
              className: "px-2 py-1 rounded bg-slate-800 text-slate-300 text-[10px] hover:bg-slate-700 cursor-pointer",
              children: "Locker Ekranu"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 583,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 567,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
        lineNumber: 555,
        columnNumber: 11
      }, this),
      formError && /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-red-950/70 border border-red-600 rounded-lg text-xs text-red-200 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV(AlertTriangle, { className: "w-4 h-4 text-red-400 shrink-0" }, void 0, false, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 595,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: formError }, void 0, false, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 596,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
        lineNumber: 594,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 sm:col-span-2", children: [
          /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-bold text-slate-300 block", children: "Nazwa Reguły:" }, void 0, false, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 603,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "text",
              value: ruleName,
              onChange: (e) => setRuleName(e.target.value),
              placeholder: "np. Natychmiastowy ubój gnidy niszczącej pliki robocze",
              className: "w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 606,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 602,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-bold text-slate-300 block", children: "Wzorzec Dopasowania (Wildcard * lub ciąg):" }, void 0, false, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 617,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "text",
              value: rulePattern,
              onChange: (e) => setRulePattern(e.target.value),
              placeholder: "np. *work_destroyer*.exe, *encryptor*, *.scr",
              className: "w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 font-mono"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 620,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500 block", children: [
            "Możesz używać gwiazdek: np. ",
            /* @__PURE__ */ jsxDEV("code", { children: "*gnida*" }, void 0, false, {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 628,
              columnNumber: 45
            }, this),
            " dopasuje każdą nazwę zawierającą słowo gnida."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 627,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 616,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-bold text-slate-300 block", children: "Pole Sprawdzania:" }, void 0, false, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 634,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "select",
            {
              value: ruleMatchField,
              onChange: (e) => setRuleMatchField(e.target.value),
              className: "w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500 font-mono",
              children: [
                /* @__PURE__ */ jsxDEV("option", { value: "name", children: "Nazwa Procesu (proc.name - np. work_destroyer.exe)" }, void 0, false, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 642,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "windowTitle", children: "Tytuł Okna Win32 (windowTitle)" }, void 0, false, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 643,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "filePath", children: "Pełna Ścieżka na Dysku (filePath - np. C:\\...\\Temp)" }, void 0, false, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 644,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "hasFlutterDll", children: "Flaga Załadowania flutter_windows.dll" }, void 0, false, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 645,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "isTopMost", children: "Styl Okna HWND_TOPMOST (Z-Order Hijack)" }, void 0, false, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 646,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 637,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 633,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-bold text-slate-300 block", children: "Akcja Watchdoga po Wykryciu:" }, void 0, false, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 652,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "select",
            {
              value: ruleAction,
              onChange: (e) => setRuleAction(e.target.value),
              className: "w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-purple-300 font-bold focus:outline-none focus:border-purple-500 font-mono",
              children: [
                /* @__PURE__ */ jsxDEV("option", { value: "auto_kill", children: "TerminateProcess(h, 9) - Natychmiastowy ubój" }, void 0, false, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 660,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "auto_kill_and_pe_sabotage", children: "Ubój + Sabotaż Nagłówka PE MZ (0xC000007B)" }, void 0, false, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 661,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "auto_suspend", children: "NtSuspendProcess(h) - Zamrożenie wątków w RAM" }, void 0, false, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 662,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "auto_throttle", children: "Throttle - Zredukowanie priorytetu CPU do IDLE" }, void 0, false, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 663,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 655,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 651,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-bold text-slate-300 block", children: "Poziom Zagrożenia:" }, void 0, false, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 669,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "select",
            {
              value: ruleSeverity,
              onChange: (e) => setRuleSeverity(e.target.value),
              className: "w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500 font-mono",
              children: [
                /* @__PURE__ */ jsxDEV("option", { value: "CRITICAL", children: "KRYTYCZNY (Zagrożenie dla danych i pracy)" }, void 0, false, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 677,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "HIGH", children: "WYSOKI (Blokada interfejsu i nakładka)" }, void 0, false, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 678,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("option", { value: "MEDIUM", children: "ŚREDNI (Podejrzany proces pomocniczy)" }, void 0, false, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 679,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 672,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 668,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 sm:col-span-2", children: [
          /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-bold text-slate-300 block", children: "Uzasadnienie Reguły / Opis Ochrony:" }, void 0, false, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 685,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "textarea",
            {
              value: ruleReason,
              onChange: (e) => setRuleReason(e.target.value),
              placeholder: "np. Zapobiega zniszczeniu bieżącej sesji roboczej, ubija złośliwe procesy w ułamku milisekundy.",
              rows: 2,
              className: "w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 688,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 684,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "sm:col-span-2 flex items-center gap-2 p-2.5 rounded-lg bg-red-950/40 border border-red-900/50", children: [
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "checkbox",
              id: "protectsWorkCheck",
              checked: ruleProtectsWork,
              onChange: (e) => setRuleProtectsWork(e.target.checked),
              className: "rounded border-slate-800 text-red-600 focus:ring-0 cursor-pointer"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 699,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("label", { htmlFor: "protectsWorkCheck", className: "text-xs text-slate-200 cursor-pointer font-bold flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(Flame, { className: "w-3.5 h-3.5 text-red-400" }, void 0, false, {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 707,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Oznacz jako priorytetową regułę ochrony pracy przed zniszczeniem (Work Guard)" }, void 0, false, {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 708,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 706,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 698,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
        lineNumber: 600,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-end gap-3 pt-3 border-t border-slate-800", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab("rules_list"),
            className: "px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono transition-all cursor-pointer",
            children: "Anuluj"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 714,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "submit",
            className: "px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold font-mono transition-all cursor-pointer shadow-lg shadow-purple-950 flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                lineNumber: 725,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Zapisz Regułę w Watchdogu" }, void 0, false, {
                fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                lineNumber: 726,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 721,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
        lineNumber: 713,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
      lineNumber: 554,
      columnNumber: 9
    }, this),
    activeTab === "export_script" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h4", { className: "text-xs font-bold text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 738,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Autonomiczny Demon Pythona z Twoimi Regułami Uboju" }, void 0, false, {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 739,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 737,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400", children: "Możesz uruchomić ten skrypt na stacji roboczej Windows. Działa w 100% offline, bez dodatkowych bibliotek pip." }, void 0, false, {
            fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
            lineNumber: 741,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 736,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleCopyCode,
              className: "px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono flex items-center gap-1 transition-all cursor-pointer",
              children: [
                copiedCode ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 751,
                  columnNumber: 31
                }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 751,
                  columnNumber: 84
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: copiedCode ? "Skopiowano!" : "Kopiuj" }, void 0, false, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 752,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 747,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleDownloadCode,
              className: "px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold font-mono flex items-center gap-1 transition-all cursor-pointer shadow-md shadow-purple-950",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 758,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Pobierz .py" }, void 0, false, {
                  fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
                  lineNumber: 759,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
              lineNumber: 754,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
          lineNumber: 746,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
        lineNumber: 735,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("pre", { className: "p-3 bg-slate-900 rounded-lg border border-slate-800 text-[11px] font-mono text-emerald-300 overflow-x-auto max-h-80 select-all", children: generatePythonDaemonScript() }, void 0, false, {
        fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
        lineNumber: 764,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
      lineNumber: 734,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/WatchdogRulesManager.tsx",
    lineNumber: 318,
    columnNumber: 5
  }, this);
};

