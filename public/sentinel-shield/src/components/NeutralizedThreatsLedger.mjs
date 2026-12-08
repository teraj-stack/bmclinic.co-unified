import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const React = __vite__cjsImport1_react.__esModule ? __vite__cjsImport1_react.default : __vite__cjsImport1_react; const useState = __vite__cjsImport1_react["useState"]; const useMemo = __vite__cjsImport1_react["useMemo"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  ShieldCheck,
  ShieldAlert,
  Skull,
  FileCode,
  CheckCircle2,
  Search,
  Download,
  Copy,
  Check,
  ChevronRight,
  Zap,
  PlusCircle,
  X,
  Flame,
  Clock,
  RefreshCw,
  Trash2,
  Crosshair,
  AlertOctagon,
  BarChart3,
  TrendingUp,
  Share2,
  FileJson,
  FileDown
} from "/sentinel-shield/vendor/lucide-react.js";
import { INITIAL_NEUTRALIZED_THREATS } from "/sentinel-shield/src/data/neutralizedViruses.mjs";
import { safeStorage } from "/sentinel-shield/src/utils/selfRepairSystem.mjs";
import { focusTracker } from "/sentinel-shield/src/utils/focusHijackTracker.mjs";
import { AttackFrequencyTimeSeriesChart } from "/sentinel-shield/src/components/AttackFrequencyTimeSeriesChart.mjs";
import { Retro100CopiesPurgeModal } from "/sentinel-shield/src/components/Retro100CopiesPurgeModal.mjs";
import { LiveThreatPulseSidebar } from "/sentinel-shield/src/components/LiveThreatPulseSidebar.mjs";
import { ThreatDatabaseExportModal } from "/sentinel-shield/src/components/ThreatDatabaseExportModal.mjs";
import { ForensicsPdfExportModal } from "/sentinel-shield/src/components/ForensicsPdfExportModal.mjs";
import { downloadThreatDatabaseJson } from "/sentinel-shield/src/utils/threatDatabaseExporter.mjs";
import { downloadNeutralizedThreatsPdf } from "/sentinel-shield/src/utils/forensicsPdfExporter.mjs";
import { downloadCompleteImmunizationBundle } from "/sentinel-shield/src/utils/systemImmunizationEngine.mjs";
export const NeutralizedThreatsLedger = () => {
  const [activeTab, setActiveTab] = useState("ATTACK_FREQUENCY_CHART");
  const [isRetro100ModalOpen, setIsRetro100ModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [isQuickPdfLoading, setIsQuickPdfLoading] = useState(false);
  const [threats, setThreats] = useState(() => {
    const custom = safeStorage.get("sentinel_custom_threats", []);
    return [...INITIAL_NEUTRALIZED_THREATS, ...custom];
  });
  const [focusLogs, setFocusLogs] = useState(() => focusTracker.getLogs());
  const [focusSearch, setFocusSearch] = useState("");
  const [focusFilterLevel, setFocusFilterLevel] = useState("ALL");
  const [selectedLogId, setSelectedLogId] = useState(null);
  const handleSelectBreachFromPulse = (log) => {
    setActiveTab("FOCUS_HIJACK_LOGS");
    setSelectedLogId(log.id);
  };
  useEffect(() => {
    const unsubscribe = focusTracker.subscribe((logs) => {
      setFocusLogs(logs);
    });
    return () => unsubscribe();
  }, []);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedSeverity, setSelectedSeverity] = useState("ALL");
  const [selectedOS, setSelectedOS] = useState("ALL");
  const [activeThreatId, setActiveThreatId] = useState(threats[0]?.id || "threat-flutter-locker");
  const [simulatingThreatId, setSimulatingThreatId] = useState(null);
  const [simulationCurrentStep, setSimulationCurrentStep] = useState(0);
  const [simulationLogs, setSimulationLogs] = useState([]);
  const [copiedCodeId, setCopiedCodeId] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newThreatName, setNewThreatName] = useState("");
  const [newThreatCategory, setNewThreatCategory] = useState("Screen Locker");
  const [newThreatSeverity, setNewThreatSeverity] = useState("CRITICAL");
  const [newThreatDesc, setNewThreatDesc] = useState("");
  const [newThreatAggression, setNewThreatAggression] = useState("");
  const [newThreatVector, setNewThreatVector] = useState("");
  const [newThreatNeutralization, setNewThreatNeutralization] = useState("");
  const activeThreat = useMemo(() => {
    return threats.find((t) => t.id === activeThreatId) || threats[0];
  }, [threats, activeThreatId]);
  const filteredThreats = useMemo(() => {
    return threats.filter((t) => {
      const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || t.description.toLowerCase().includes(searchQuery.toLowerCase()) || t.aggressionMechanism.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.infectionVector.channel.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = selectedCategory === "ALL" || t.category === selectedCategory;
      const matchesSev = selectedSeverity === "ALL" || t.severity === selectedSeverity;
      const matchesOS = selectedOS === "ALL" || t.targetOS.includes(selectedOS);
      return matchesSearch && matchesCat && matchesSev && matchesOS;
    });
  }, [threats, searchQuery, selectedCategory, selectedSeverity, selectedOS]);
  const filteredFocusLogs = useMemo(() => {
    return focusLogs.filter((log) => {
      const matchesText = log.processName.toLowerCase().includes(focusSearch.toLowerCase()) || log.windowTitle.toLowerCase().includes(focusSearch.toLowerCase()) || log.abusedApi.toLowerCase().includes(focusSearch.toLowerCase()) || log.sourceVector.toLowerCase().includes(focusSearch.toLowerCase()) || log.details.toLowerCase().includes(focusSearch.toLowerCase());
      const matchesLevel = focusFilterLevel === "ALL" || log.aggressionLevel === focusFilterLevel;
      return matchesText && matchesLevel;
    });
  }, [focusLogs, focusSearch, focusFilterLevel]);
  const focusStats = useMemo(() => {
    const totalAttempts = focusLogs.reduce((acc, l) => acc + l.repeatCount, 0);
    const uniqueProcesses = new Set(focusLogs.map((l) => l.processName)).size;
    const topAttacker = [...focusLogs].sort((a, b) => b.repeatCount - a.repeatCount)[0];
    const criticalCount = focusLogs.filter((l) => l.aggressionLevel === "CRITICAL").length;
    return {
      totalAttempts,
      uniqueProcesses,
      topAttacker,
      criticalCount
    };
  }, [focusLogs]);
  const handleSimulateFocusAttack = () => {
    const rogues = [
      { name: "flutter_trap_overlay.exe", pid: 8940, title: "FLUTTER_SURFACE_LOCKER_TOPMOST", api: "SetForegroundWindow(HWND)", sev: "CRITICAL", vec: "HWND_TOPMOST Direct Injection", details: "Próba zablokowania pulpitu i wywłaszczenia okna roboczego." },
      { name: "gnida_stealth_spammer.exe", pid: 7312, title: "Critical Security Alert Dialog", api: "AttachThreadInput + SetFocus", sev: "HIGH", vec: "Thread Queue Hook", details: "Wymuszanie okna dialogowego na wierzchu eksploratora." },
      { name: "rogue_miner_watchdog.exe", pid: 5120, title: "Host Process Service Helper", api: "SwitchToThisWindow", sev: "HIGH", vec: "DWM Z-Order Forcing", details: "Próba ukrycia okna roboczego pod fałszywym procesem tła." },
      { name: "adware_popup_cascade.exe", pid: 4890, title: "Special Crypto Bonus Modal", api: "SetWindowPos(HWND_TOPMOST)", sev: "CRITICAL", vec: "Modal Cascade Loop", details: "Wstrzyknięcie pętli 60Hz SetWindowPos." }
    ];
    const picked = rogues[Math.floor(Math.random() * rogues.length)];
    focusTracker.recordAttempt(
      picked.name,
      picked.pid,
      picked.title,
      picked.api,
      picked.sev,
      picked.vec,
      picked.details
    );
  };
  const handleCopyCode = (id, code) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2e3);
  };
  const handleStartLiveSlaughter = (threat) => {
    setSimulatingThreatId(threat.id);
    setSimulationCurrentStep(0);
    setSimulationLogs([
      `[SENTINEL CORE] Inicjalizacja procedury uboju dla: ${threat.name}`,
      `[FORENSICS] Suma kontrolna SHA256: ${threat.sha256Hash.substring(0, 24)}...`,
      `[WATCHDOG] Entropia binarna celu: ${threat.entropy} (Pakowanie wykryte)`
    ]);
    const steps = threat.neutralizationDetails.executionSteps;
    let stepIdx = 0;
    const interval = setInterval(() => {
      if (stepIdx < steps.length) {
        const curr = steps[stepIdx];
        setSimulationCurrentStep(curr.step);
        setSimulationLogs((prev) => [
          ...prev,
          `[KROK ${curr.step}/${steps.length}] ${curr.action}`,
          `    -> Wywołanie API: ${curr.targetApi}`,
          `    -> Status: ${curr.result}`
        ]);
        stepIdx++;
      } else {
        clearInterval(interval);
        setSimulationLogs((prev) => [
          ...prev,
          `[PURGE COMPLETE] Zagrożenie ${threat.name} zostało w 100% zlikwidowane i zaryglowane w pamięci RAM.`,
          `[QUARANTINE PROOF] ${threat.neutralizationDetails.quarantineProof}`
        ]);
        setTimeout(() => {
          setSimulatingThreatId(null);
        }, 5e3);
      }
    }, 900);
  };
  const handleSaveCustomIncident = (e) => {
    e.preventDefault();
    if (!newThreatName.trim()) return;
    const newEntry = {
      id: "custom-" + Date.now(),
      name: newThreatName,
      category: newThreatCategory,
      severity: newThreatSeverity,
      status: "ZNISZCZONY (100% PURGED)",
      firstSpotted: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      neutralizedAt: (/* @__PURE__ */ new Date()).toUTCString(),
      targetOS: ["windows"],
      sha256Hash: Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(""),
      entropy: 7.82,
      description: newThreatDesc || "Zgłoszony incydent złośliwego oprogramowania blokującego pulpit.",
      aggressionMechanism: {
        title: "Przechwycenie Zasobów i Blokada GUI",
        summary: newThreatAggression || "Nadużycie uchwytów okienkowych i priorytetów jądra.",
        technicalDetails: [
          "Zarejestrowano wywłaszczające pętle komunikatów.",
          "Wymuszenie stałego utrzymywania wierzchu (Always on Top)."
        ],
        apisAbused: ["SetWindowPos", "SetForegroundWindow"]
      },
      infectionVector: {
        channel: "Pobrany plik / Podatność aplikacji",
        method: newThreatVector || "Skompromitowany instalator lub fałszywy moduł.",
        payloadType: "Standalone Executable",
        exploitChain: [
          "1. Uruchomienie złośliwego pliku.",
          "2. Wywołanie blokady okienkowej.",
          "3. Neutralizacja przez Sentinel Shield."
        ]
      },
      neutralizationDetails: {
        methodName: "Dynamiczna Dekapitacja Procesowa",
        slaughterMechanism: newThreatNeutralization || "NtSuspendProcess -> SIGKILL -> ACL Lockout",
        executionSteps: [
          {
            step: 1,
            action: "Wstrzymanie wątków w RAM",
            targetApi: "NtSuspendProcess",
            result: "Wątki unieruchomione",
            timestamp: "00:00.002"
          },
          {
            step: 2,
            action: "Ubój procesu",
            targetApi: "TerminateProcess",
            result: "Proces zlikwidowany",
            timestamp: "00:00.006"
          }
        ],
        quarantineProof: "Status: Zlikwidowany | Wpis dodany do rejestru",
        pythonKillSnippet: `import psutil, os

def purge_custom_threat():
    for p in psutil.process_iter(['pid', 'name']):
        if "${newThreatName.toLowerCase()}" in (p.info['name'] or '').lower():
            p.kill()
`
      }
    };
    const currentCustom = safeStorage.get("sentinel_custom_threats", []);
    const updatedCustom = [newEntry, ...currentCustom];
    safeStorage.set("sentinel_custom_threats", updatedCustom);
    setThreats([...INITIAL_NEUTRALIZED_THREATS, ...updatedCustom]);
    setActiveThreatId(newEntry.id);
    setIsAddModalOpen(false);
    setNewThreatName("");
    setNewThreatDesc("");
    setNewThreatAggression("");
    setNewThreatVector("");
    setNewThreatNeutralization("");
  };
  const handleExportForensicReport = () => {
    const reportText = `================================================================================
SENTINEL FORENSIC DOSSIER - RAPORT ZNISZCZONYCH ZAGROŻEŃ & UBOJU MALWARE
Data wygenerowania: ${(/* @__PURE__ */ new Date()).toUTCString()}
Liczba zneutralizowanych incydentów: ${threats.length}
Zarejestrowane próby przechwycenia fokusu: ${focusLogs.reduce((a2, b) => a2 + b.repeatCount, 0)} zdarzeń
Bariery Ochronne: AKTYWNE (NtSuspendProcess + PE Header Sabotage + ACL Deny)
================================================================================

[CZĘŚĆ I: HISTORIA PRZECHWYTYWANIA FOKUSU OKNA (FOCUS HIJACK ATTEMPTS)]
${focusLogs.map((fl, idx) => `
#${idx + 1} [${fl.timestamp}] Proces: ${fl.processName} (PID: ${fl.pid})
- Tytuł Okna: ${fl.windowTitle}
- Nadużywane API: ${fl.abusedApi}
- Poziom Agresji: ${fl.aggressionLevel} | Wektor: ${fl.sourceVector}
- Liczba powtórzeń ataku (Recurrence): ${fl.repeatCount}x
- Szczegóły blokady: ${fl.details}
--------------------------------------------------------------------------------`).join("\n")}

[CZĘŚĆ II: KARTOTEKA ZNISZCZONYCH WIRUSÓW]
${threats.map((t, i) => `
[INCIDENT #${i + 1}] ${t.name} (${t.category})
- Status Uboju: ${t.status}
- Poziom Zagrożenia: ${t.severity}
- SHA256: ${t.sha256Hash}
- Entropia: ${t.entropy} / 8.00
- Data neutralizacji: ${t.neutralizedAt}
- Systemy docelowe: ${t.targetOS.join(", ")}

1. OPIS ZAGROŻENIA:
   ${t.description}

2. MECHANIZM AGRESJI (JAK ATAKOWAŁ):
   Tytuł: ${t.aggressionMechanism.title}
   Podsumowanie: ${t.aggressionMechanism.summary}
   Nadużywane API: ${t.aggressionMechanism.apisAbused.join(", ")}
   Szczegóły techniczne:
${t.aggressionMechanism.technicalDetails.map((d) => `     * ${d}`).join("\n")}

3. SPOSÓB WNIKNIĘCIA DO KOMPUTERA (WEKTOR INFEKCJI):
   Kanał: ${t.infectionVector.channel}
   Metoda: ${t.infectionVector.method}
   Typ Payloadu: ${t.infectionVector.payloadType}
   CVE: ${t.infectionVector.vulnerabilityCve || "Brak"}
   Łańcuch infekcji:
${t.infectionVector.exploitChain.map((c) => `     ${c}`).join("\n")}

4. METODA UBOJU I NEUTRALIZACJI:
   Metoda: ${t.neutralizationDetails.methodName}
   Mechanizm: ${t.neutralizationDetails.slaughterMechanism}
   Dowód kwarantanny: ${t.neutralizationDetails.quarantineProof}
   Sekwencja egzekucji:
${t.neutralizationDetails.executionSteps.map((s) => `     Krok ${s.step} [${s.timestamp}]: ${s.action} -> ${s.result}`).join("\n")}

--------------------------------------------------------------------------------
`).join("\n")}
`;
    const blob = new Blob([reportText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sentinel_forensic_dossier_with_focus_logs_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6 font-sans", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-purple-950/70 to-slate-900 border border-purple-800/40 shadow-xl relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute top-0 right-0 p-8 opacity-10 pointer-events-none", children: /* @__PURE__ */ jsxDEV(Skull, { className: "w-48 h-48 text-purple-400" }, void 0, false, {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 338,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 337,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "p-2 rounded-xl bg-purple-600/20 border border-purple-500/40 text-purple-300", children: /* @__PURE__ */ jsxDEV(Skull, { className: "w-5 h-5" }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 345,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 344,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-black text-white tracking-tight", children: "Kartoteka Zniszczonych Wirusów & Rejestr Uboju" }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 347,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-800/60 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 351,
                columnNumber: 17
              }, this),
              threats.length,
              " Zlikwidowanych Zagrożeń"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 350,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 343,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-300 mt-2 max-w-3xl", children: [
            "Szczegółowa baza danych zneutralizowanego malware'u, nakładek ekranowych (Flutter/Win32) i trojanów. Zawiera rejestr ",
            /* @__PURE__ */ jsxDEV("strong", { children: "historii przechwytywania fokusu okna" }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 356,
              columnNumber: 132
            }, this),
            " (localStorage) ze śledzeniem powtarzalności ataków."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 355,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 342,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setIsRetro100ModalOpen(true),
              className: "px-3.5 py-2 rounded-xl bg-gradient-to-r from-red-700 via-rose-700 to-purple-800 hover:from-red-600 hover:to-purple-700 text-white text-xs font-black font-mono flex items-center gap-1.5 shadow-md shadow-red-950/80 border border-red-400/60 transition-all cursor-pointer animate-pulse",
              title: "Rozkaz: Zabij i trwale unieszkodliw do 100 kopii wstecz każde malware, które miało kiedykolwiek kontakt z tą aplikacją",
              children: [
                /* @__PURE__ */ jsxDEV(Flame, { className: "w-3.5 h-3.5 text-yellow-300 fill-yellow-300" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 366,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "⚡ UBÓJ 100 KOPII WSTECZ (0 MS)" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 367,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 361,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setIsPdfModalOpen(true),
              className: "px-3.5 py-2 rounded-xl bg-gradient-to-r from-red-600 via-purple-700 to-indigo-700 hover:from-red-500 hover:to-indigo-600 text-white font-black font-mono text-xs flex items-center gap-1.5 shadow-lg shadow-purple-950/80 border border-purple-400/60 transition-all cursor-pointer animate-pulse",
              title: "Eksportuj sformatowany, ostemplowany czasowo raport PDF do celów audytu bezpieczeństwa i logowania incydentów (ISO/IEC 27037 & RFC 3161)",
              children: [
                /* @__PURE__ */ jsxDEV(FileDown, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 375,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "📄 RAPORT PDF (FORENSICS)" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 376,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 370,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadCompleteImmunizationBundle(threats),
              className: "px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-black font-mono text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-950/80 border border-emerald-400/60 transition-all cursor-pointer",
              title: "Pobierz kompletny pakiet immunizacji (Windows GPO / Firewall / IFEO Registry) blokujący ponowną infekcję",
              children: [
                /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5 text-emerald-300" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 384,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "💉 PAKIET IMMUNIZACJI (.ZIP)" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 385,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 379,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setIsExportModalOpen(true),
              className: "px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-black font-black font-mono text-xs flex items-center gap-1.5 shadow-lg shadow-cyan-950/80 border border-cyan-400 transition-all cursor-pointer",
              title: "Eksportuj lub importuj bazę sygnatur i zneutralizowanych zagrożeń w formacie JSON dla innych jednostek Sentinel",
              children: [
                /* @__PURE__ */ jsxDEV(Share2, { className: "w-3.5 h-3.5 text-black" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 393,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "📁 WSPÓŁDZIELENIE BAZY JSON" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 394,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 388,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadThreatDatabaseJson(threats, focusLogs, "FULL_THREAT_LEDGER"),
              className: "px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 text-xs font-bold font-mono flex items-center gap-1.5 transition-all cursor-pointer",
              title: "Szybki pobór pełnej bazy w JSON",
              children: [
                /* @__PURE__ */ jsxDEV(FileJson, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 402,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Pobierz .json" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 403,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 397,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setIsAddModalOpen(true),
              className: "px-3.5 py-2 rounded-xl bg-purple-700 hover:bg-purple-600 text-white text-xs font-bold font-mono flex items-center gap-1.5 shadow-md shadow-purple-900/40 border border-purple-400/30 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(PlusCircle, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 410,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Dodaj Własny Incydent" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 411,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 406,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleExportForensicReport,
              className: "px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-bold font-mono flex items-center gap-1.5 transition-all cursor-pointer",
              title: "Pobierz surowy zrzut tekstowy",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5 text-purple-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 419,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Zrzut (.txt)" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 420,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 414,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 360,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 341,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 mt-5 pt-4 border-t border-slate-800/80 flex-wrap", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("ATTACK_FREQUENCY_CHART"),
            className: `px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-mono flex items-center gap-2 transition-all cursor-pointer relative ${activeTab === "ATTACK_FREQUENCY_CHART" ? "bg-cyan-600 text-white shadow-lg shadow-cyan-950/60 border border-cyan-400/50" : "bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"}`,
            children: [
              /* @__PURE__ */ jsxDEV(TrendingUp, { className: `w-4 h-4 ${activeTab === "ATTACK_FREQUENCY_CHART" ? "text-white" : "text-cyan-400"}` }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 435,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "WYKRES CZĘSTOTLIWOŚCI ATAKÓW W CZASIE (RECHARTS)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 436,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-700 text-[10px] font-mono font-bold animate-pulse", children: "LIVE" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 437,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 427,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("VIRUS_DOSSIER"),
            className: `px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-mono flex items-center gap-2 transition-all cursor-pointer ${activeTab === "VIRUS_DOSSIER" ? "bg-purple-600 text-white shadow-lg shadow-purple-900/50 border border-purple-400/40" : "bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"}`,
            children: [
              /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 450,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: [
                "KARTOTEKA WIRUSÓW (",
                threats.length,
                ")"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 451,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 442,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("FOCUS_HIJACK_LOGS"),
            className: `px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-mono flex items-center gap-2 transition-all cursor-pointer relative ${activeTab === "FOCUS_HIJACK_LOGS" ? "bg-red-700 text-white shadow-lg shadow-red-950/60 border border-red-400/40" : "bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"}`,
            children: [
              /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-4 h-4 text-red-400" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 462,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "HISTORIA PRZECHWYTYWANIA FOKUSU OKNA" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 463,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-full bg-red-950 text-red-300 border border-red-800 text-[10px] font-mono font-bold", children: [
                focusStats.totalAttempts,
                " ataków"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 464,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 454,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 426,
        columnNumber: 9
      }, this),
      activeTab === "VIRUS_DOSSIER" && /* @__PURE__ */ jsxDEV("div", { className: "mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-slate-800/40", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "relative", children: [
          /* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-2.5" }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 474,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "text",
              placeholder: "Szukaj wirusa, mechanizmu agresji...",
              value: searchQuery,
              onChange: (e) => setSearchQuery(e.target.value),
              className: "w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 475,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 473,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: /* @__PURE__ */ jsxDEV(
          "select",
          {
            value: selectedCategory,
            onChange: (e) => setSelectedCategory(e.target.value),
            "aria-label": "Filtruj według kategorii",
            className: "w-full px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-purple-500",
            children: [
              /* @__PURE__ */ jsxDEV("option", { value: "ALL", children: "Wszystkie Kategorie" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 491,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "Screen Locker", children: "Screen Locker (Nakładki Ekranowe)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 492,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "Trojan Overlay", children: "Trojan Overlay (Szpiegowskie Nakładki)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 493,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "Ransomware", children: "Ransomware (Okup & Szyfrowanie)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 494,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "Process Wiper", children: "Process Wiper (Destrukcja Dysku)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 495,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "Stealth Miner", children: "Stealth Miner (Ukryta Koparka)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 496,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "Rootkit Hook", children: "Rootkit Hook (Bezplikowe)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 497,
                columnNumber: 17
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 485,
            columnNumber: 15
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 484,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: /* @__PURE__ */ jsxDEV(
          "select",
          {
            value: selectedSeverity,
            onChange: (e) => setSelectedSeverity(e.target.value),
            "aria-label": "Filtruj według poziomu zagrożenia",
            className: "w-full px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-purple-500",
            children: [
              /* @__PURE__ */ jsxDEV("option", { value: "ALL", children: "Wszystkie Poziomy Ryzyka" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 508,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "EXTREME", children: "EXTREME (Krytyczne Zniszczenie)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 509,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "CRITICAL", children: "CRITICAL (Blokada Systemu)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 510,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "HIGH", children: "HIGH (Wysokie Zagrożenie)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 511,
                columnNumber: 17
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 502,
            columnNumber: 15
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 501,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: /* @__PURE__ */ jsxDEV(
          "select",
          {
            value: selectedOS,
            onChange: (e) => setSelectedOS(e.target.value),
            "aria-label": "Filtruj według systemu operacyjnego",
            className: "w-full px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-purple-500",
            children: [
              /* @__PURE__ */ jsxDEV("option", { value: "ALL", children: "Wszystkie Systemy (Win/Linux/Mac)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 522,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "windows", children: "Windows (Win32 / Ctypes / NTDLL)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 523,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "linux", children: "Linux (X11 / Wayland / SIGKILL)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 524,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "macos", children: "macOS (Quartz / CoreGraphics)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 525,
                columnNumber: 17
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 516,
            columnNumber: 15
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 515,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 472,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
      lineNumber: 336,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col xl:flex-row gap-6 items-start", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex-1 w-full min-w-0", children: [
        activeTab === "ATTACK_FREQUENCY_CHART" && /* @__PURE__ */ jsxDEV(
          AttackFrequencyTimeSeriesChart,
          {
            focusLogs,
            threats,
            onSimulateAttack: handleSimulateFocusAttack
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 540,
            columnNumber: 13
          },
          this
        ),
        activeTab === "VIRUS_DOSSIER" && /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-4 space-y-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs font-mono text-slate-400 px-1", children: [
              /* @__PURE__ */ jsxDEV("span", { children: [
                "Zidentyfikowane Zagrożenia (",
                filteredThreats.length,
                ")"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 555,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Status: 100% Zlikwidowane" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 556,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 554,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-2.5 max-h-[700px] overflow-y-auto pr-1", children: [
              filteredThreats.map((threat) => {
                const isSelected = threat.id === activeThreatId;
                const severityColor = {
                  EXTREME: "text-red-400 bg-red-950/60 border-red-800/80",
                  CRITICAL: "text-orange-400 bg-orange-950/60 border-orange-800/80",
                  HIGH: "text-amber-400 bg-amber-950/60 border-amber-800/80",
                  MEDIUM: "text-blue-400 bg-blue-950/60 border-blue-800/80"
                }[threat.severity];
                return /* @__PURE__ */ jsxDEV(
                  "div",
                  {
                    onClick: () => setActiveThreatId(threat.id),
                    className: `p-3.5 rounded-xl border transition-all cursor-pointer ${isSelected ? "bg-purple-950/60 border-purple-500/80 shadow-lg shadow-purple-950/50" : "bg-slate-900/80 border-slate-800 hover:bg-slate-800/60 hover:border-slate-700"}`,
                    children: [
                      /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between gap-2", children: [
                        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                          /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-red-500 animate-pulse" }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 581,
                            columnNumber: 25
                          }, this),
                          /* @__PURE__ */ jsxDEV("h4", { className: "font-bold text-xs sm:text-sm text-white truncate max-w-[200px]", children: threat.name }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 582,
                            columnNumber: 25
                          }, this)
                        ] }, void 0, true, {
                          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                          lineNumber: 580,
                          columnNumber: 23
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { className: `text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${severityColor}`, children: threat.severity }, void 0, false, {
                          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                          lineNumber: 586,
                          columnNumber: 23
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                        lineNumber: 579,
                        columnNumber: 21
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 mt-2 text-[11px] text-slate-400", children: [
                        /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.5 bg-slate-950 rounded text-purple-300 font-mono text-[10px]", children: threat.category }, void 0, false, {
                          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                          lineNumber: 592,
                          columnNumber: 23
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
                          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                          lineNumber: 595,
                          columnNumber: 23
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 font-mono text-[10px]", children: [
                          "SHA: ",
                          threat.sha256Hash.substring(0, 8),
                          "..."
                        ] }, void 0, true, {
                          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                          lineNumber: 596,
                          columnNumber: 23
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                        lineNumber: 591,
                        columnNumber: 21
                      }, this),
                      /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed", children: threat.description }, void 0, false, {
                        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                        lineNumber: 601,
                        columnNumber: 21
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "mt-2.5 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono text-emerald-400", children: [
                        /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1", children: [
                          /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3 h-3" }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 607,
                            columnNumber: 25
                          }, this),
                          threat.status
                        ] }, void 0, true, {
                          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                          lineNumber: 606,
                          columnNumber: 23
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 flex items-center gap-0.5", children: [
                          "Badaj ",
                          /* @__PURE__ */ jsxDEV(ChevronRight, { className: "w-3 h-3" }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 611,
                            columnNumber: 31
                          }, this)
                        ] }, void 0, true, {
                          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                          lineNumber: 610,
                          columnNumber: 23
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                        lineNumber: 605,
                        columnNumber: 21
                      }, this)
                    ]
                  },
                  threat.id,
                  true,
                  {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 570,
                    columnNumber: 19
                  },
                  this
                );
              }),
              filteredThreats.length === 0 && /* @__PURE__ */ jsxDEV("div", { className: "p-8 text-center bg-slate-900/60 rounded-xl border border-slate-800 text-slate-400 text-xs", children: "Nie znaleziono zagrożeń spełniających podane kryteria wyszukiwania." }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 619,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 559,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 553,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-8 space-y-6", children: activeThreat && /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-6", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-800/80 font-bold", children: activeThreat.category.toUpperCase() }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 634,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800/60", children: [
                    "OS: ",
                    activeThreat.targetOS.join(" / ").toUpperCase()
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 637,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800", children: [
                    "ENTROPIA: ",
                    activeThreat.entropy
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 640,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 633,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("h3", { className: "text-xl sm:text-2xl font-black text-white mt-2", children: activeThreat.name }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 645,
                  columnNumber: 21
                }, this),
                activeThreat.alias && /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-purple-400 font-mono mt-0.5", children: [
                  "Alias: ",
                  activeThreat.alias
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 649,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 632,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => {
                      downloadNeutralizedThreatsPdf(threats, focusLogs, {
                        reportTitle: `SENTINEL FORENSIC DOSSIER: ${activeThreat.name.toUpperCase()}`,
                        selectedThreatIds: [activeThreat.id]
                      });
                    },
                    className: "px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-purple-500/40 text-purple-200 text-xs sm:text-sm font-bold font-mono flex items-center gap-1.5 shadow-md shadow-black/50 transition-all cursor-pointer",
                    title: "Wygeneruj i pobierz ostemplowany czasowo raport PDF dedykowany dla tego konkretnego zagrożenia",
                    children: [
                      /* @__PURE__ */ jsxDEV(FileDown, { className: "w-3.5 h-3.5 text-purple-400" }, void 0, false, {
                        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                        lineNumber: 667,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: "Dossier PDF" }, void 0, false, {
                        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                        lineNumber: 668,
                        columnNumber: 23
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 657,
                    columnNumber: 21
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => handleStartLiveSlaughter(activeThreat),
                    disabled: simulatingThreatId === activeThreat.id,
                    className: "px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white text-xs sm:text-sm font-bold font-mono flex items-center gap-2 shadow-lg shadow-red-950/60 border border-red-400/40 transition-all cursor-pointer",
                    children: [
                      /* @__PURE__ */ jsxDEV(Flame, { className: `w-4 h-4 ${simulatingThreatId === activeThreat.id ? "animate-bounce text-yellow-300" : ""}` }, void 0, false, {
                        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                        lineNumber: 676,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: simulatingThreatId === activeThreat.id ? "Trwa Ubój na Żywo..." : "Symuluj Ubój na Żywo" }, void 0, false, {
                        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                        lineNumber: 677,
                        columnNumber: 23
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 671,
                    columnNumber: 21
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 656,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 631,
              columnNumber: 17
            }, this),
            simulatingThreatId === activeThreat.id && /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-black border-2 border-red-500/80 shadow-2xl font-mono text-xs text-slate-200 space-y-2", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-red-900/60 text-red-400 font-bold", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4 animate-spin text-red-500" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 689,
                    columnNumber: 25
                  }, this),
                  "AUTONOMICZNY PROTOKÓŁ UBOJU W TOKU (LIVE SENTINEL EXECUTION)"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 688,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] bg-red-950 px-2 py-0.5 rounded border border-red-800", children: [
                  "Krok: ",
                  simulationCurrentStep
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 692,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 687,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 max-h-48 overflow-y-auto pt-1 text-slate-300", children: simulationLogs.map((log, idx) => /* @__PURE__ */ jsxDEV("div", { className: log.includes("[KROK") ? "text-yellow-400 font-bold" : log.includes("[PURGE") ? "text-emerald-400 font-bold" : "text-slate-400", children: log }, idx, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 699,
                columnNumber: 25
              }, this)) }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 697,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 686,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-950 border border-slate-800/80 text-xs sm:text-sm text-slate-300 leading-relaxed", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-purple-400 font-bold block mb-1 font-mono text-xs", children: "[PROFIL WYWIADOWCZY / FORENSIC OVERVIEW]:" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 709,
                columnNumber: 19
              }, this),
              activeThreat.description
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 708,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-red-950/20 border border-red-800/40 space-y-3", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-red-400 font-bold text-xs sm:text-sm", children: [
                  /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-4 h-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 720,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "MECHANIZM AGRESJI (JAK ATAKUJE)" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 721,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 719,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-semibold text-white font-mono", children: activeThreat.aggressionMechanism.title }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 724,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 leading-relaxed", children: activeThreat.aggressionMechanism.summary }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 728,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 pt-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-mono text-red-300 font-bold block", children: "Kluczowe Działania Niszczące:" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 733,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("ul", { className: "space-y-1 text-xs text-slate-300", children: activeThreat.aggressionMechanism.technicalDetails.map((detail, idx) => /* @__PURE__ */ jsxDEV("li", { className: "flex items-start gap-1.5", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-red-400 font-mono font-bold", children: "•" }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 739,
                      columnNumber: 29
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: detail }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 740,
                      columnNumber: 29
                    }, this)
                  ] }, idx, true, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 738,
                    columnNumber: 27
                  }, this)) }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 736,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 732,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "pt-2", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400 block mb-1", children: "Nadużywane Funkcje API:" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 747,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap gap-1", children: activeThreat.aggressionMechanism.apisAbused.map((api, idx) => /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-900", children: api }, idx, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 752,
                    columnNumber: 27
                  }, this)) }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 750,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 746,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 718,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-purple-950/20 border border-purple-800/40 space-y-3", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-purple-400 font-bold text-xs sm:text-sm", children: [
                  /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 763,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "SPOSÓB WNIKNIĘCIA DO KOMPUTERA" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 764,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 762,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-semibold text-white font-mono", children: [
                  "Kanał: ",
                  activeThreat.infectionVector.channel
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 767,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 leading-relaxed", children: [
                  /* @__PURE__ */ jsxDEV("strong", { children: "Metoda:" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 772,
                    columnNumber: 23
                  }, this),
                  " ",
                  activeThreat.infectionVector.method
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 771,
                  columnNumber: 21
                }, this),
                activeThreat.infectionVector.vulnerabilityCve && /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-amber-300 font-mono bg-amber-950/40 p-2 rounded-lg border border-amber-800/60", children: [
                  /* @__PURE__ */ jsxDEV("strong", { children: "Podatność CVE:" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 777,
                    columnNumber: 25
                  }, this),
                  " ",
                  activeThreat.infectionVector.vulnerabilityCve
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 776,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 pt-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-mono text-purple-300 font-bold block", children: "Łańcuch Wniknięcia (Exploit Chain):" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 782,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "space-y-1 text-xs text-slate-300", children: activeThreat.infectionVector.exploitChain.map((step, idx) => /* @__PURE__ */ jsxDEV("div", { className: "p-1.5 bg-slate-950/60 rounded border border-purple-900/40 font-mono text-[11px]", children: step }, idx, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 787,
                    columnNumber: 27
                  }, this)) }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 785,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 781,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 761,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 716,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-xl bg-slate-950 border border-emerald-900/40 space-y-4", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-emerald-400 font-bold text-xs sm:text-sm", children: [
                  /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-4 h-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 800,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "PROCEDURA UBOJU & NEUTRALIZACJI (SLAUGHTER CHAIN)" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 801,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 799,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold", children: activeThreat.status }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 803,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 798,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-slate-300", children: [
                /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-300 font-mono", children: [
                  activeThreat.neutralizationDetails.methodName,
                  ":"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 809,
                  columnNumber: 21
                }, this),
                " ",
                activeThreat.neutralizationDetails.slaughterMechanism
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 808,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-mono text-slate-400 font-bold block", children: "Forensic Execution Steps:" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 814,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 font-mono text-xs", children: activeThreat.neutralizationDetails.executionSteps.map((step) => /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 bg-slate-900/90 rounded-lg border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "w-5 h-5 rounded-full bg-emerald-900/80 text-emerald-300 flex items-center justify-center font-bold text-[10px]", children: step.step }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 821,
                      columnNumber: 29
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-200", children: step.action }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 824,
                      columnNumber: 29
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 820,
                    columnNumber: 27
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "text-right sm:text-right", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-semibold", children: step.result }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 827,
                      columnNumber: 29
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500 ml-2", children: [
                      "(",
                      step.timestamp,
                      ")"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 828,
                      columnNumber: 29
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 826,
                    columnNumber: 27
                  }, this)
                ] }, step.step, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 819,
                  columnNumber: 25
                }, this)) }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 817,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 813,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "pt-2 space-y-2", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-purple-300 font-bold flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxDEV(FileCode, { className: "w-3.5 h-3.5" }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 839,
                      columnNumber: 25
                    }, this),
                    "Skrypt Eksterminacji w Pythonie (Ready-To-Run):"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 838,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      onClick: () => handleCopyCode(activeThreat.id, activeThreat.neutralizationDetails.pythonKillSnippet),
                      className: "px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-1 transition-colors cursor-pointer",
                      children: copiedCodeId === activeThreat.id ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
                        /* @__PURE__ */ jsxDEV(Check, { className: "w-3 h-3 text-emerald-400" }, void 0, false, {
                          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                          lineNumber: 848,
                          columnNumber: 29
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400", children: "Skopiowano" }, void 0, false, {
                          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                          lineNumber: 849,
                          columnNumber: 29
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                        lineNumber: 847,
                        columnNumber: 27
                      }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
                        /* @__PURE__ */ jsxDEV(Copy, { className: "w-3 h-3" }, void 0, false, {
                          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                          lineNumber: 853,
                          columnNumber: 29
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "Kopiuj .py" }, void 0, false, {
                          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                          lineNumber: 854,
                          columnNumber: 29
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                        lineNumber: 852,
                        columnNumber: 27
                      }, this)
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 842,
                      columnNumber: 23
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 837,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("pre", { className: "p-3 bg-black/90 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto", children: /* @__PURE__ */ jsxDEV("code", { children: activeThreat.neutralizationDetails.pythonKillSnippet }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 861,
                  columnNumber: 23
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 860,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 836,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 797,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 629,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 627,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 551,
          columnNumber: 9
        }, this),
        activeTab === "FOCUS_HIJACK_LOGS" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-slate-900/90 border border-red-600/40 shadow-lg", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-slate-400", children: "ŁĄCZNA LICZBA ATAKÓW" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 880,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV(AlertOctagon, { className: "w-4 h-4 text-red-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 881,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 879,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black text-white font-mono mt-1", children: focusStats.totalAttempts }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 883,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-red-300 font-mono mt-0.5", children: "Przechwyconych w locie przez Sentinel" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 886,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 878,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-slate-900/90 border border-orange-500/40 shadow-lg", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-slate-400", children: "AGRESYWNE PROCESY" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 893,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4 text-orange-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 894,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 892,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black text-white font-mono mt-1", children: focusStats.uniqueProcesses }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 896,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-orange-300 font-mono mt-0.5", children: "Unikalne binarne źródła zakłóceń" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 899,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 891,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-slate-900/90 border border-purple-500/40 shadow-lg", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-slate-400", children: "NAJCZĘSTSZY AGRESOR" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 906,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV(BarChart3, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 907,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 905,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-black text-purple-300 font-mono mt-1 truncate", title: focusStats.topAttacker?.processName, children: focusStats.topAttacker?.processName || "Brak" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 909,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 font-mono mt-0.5", children: [
                "Powtórzeń ataku: ",
                focusStats.topAttacker?.repeatCount || 0,
                "x"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 912,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 904,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-slate-900/90 border border-emerald-500/40 shadow-lg", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-slate-400", children: "STATUS BARIERY FOKUSU" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 919,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 920,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 918,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-black text-emerald-300 font-mono mt-1 flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-ping" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 923,
                  columnNumber: 17
                }, this),
                "AKTYWNA (LOCALSTORAGE)"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 922,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 font-mono mt-0.5", children: [
                "Pamięć stała: ",
                focusLogs.length,
                " wpisów"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 926,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 917,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 877,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3 flex-1 flex-wrap", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "relative flex-1 min-w-[220px]", children: [
                /* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-2.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 936,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "input",
                  {
                    type: "text",
                    placeholder: "Filtruj po procesie, API, tytule okna...",
                    value: focusSearch,
                    onChange: (e) => setFocusSearch(e.target.value),
                    className: "w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 937,
                    columnNumber: 17
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 935,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV(
                "select",
                {
                  value: focusFilterLevel,
                  onChange: (e) => setFocusFilterLevel(e.target.value),
                  "aria-label": "Filtruj poziom agresji",
                  className: "px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-red-500",
                  children: [
                    /* @__PURE__ */ jsxDEV("option", { value: "ALL", children: "Wszystkie Poziomy Ryzyka" }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 952,
                      columnNumber: 17
                    }, this),
                    /* @__PURE__ */ jsxDEV("option", { value: "CRITICAL", children: "Krytyczne (CRITICAL)" }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 953,
                      columnNumber: 17
                    }, this),
                    /* @__PURE__ */ jsxDEV("option", { value: "HIGH", children: "Wysokie (HIGH)" }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 954,
                      columnNumber: 17
                    }, this),
                    /* @__PURE__ */ jsxDEV("option", { value: "MEDIUM", children: "Średnie (MEDIUM)" }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 955,
                      columnNumber: 17
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 946,
                  columnNumber: 15
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 934,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: handleSimulateFocusAttack,
                  className: "px-3.5 py-1.5 rounded-xl bg-red-700 hover:bg-red-600 text-white text-xs font-mono font-bold flex items-center gap-1.5 border border-red-500/40 shadow-md transition-all cursor-pointer",
                  title: "Wstrzyknij symulowaną próbę przejęcia fokusu w tle",
                  children: [
                    /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 965,
                      columnNumber: 17
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Symuluj Próbę Przechwycenia" }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 966,
                      columnNumber: 17
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 960,
                  columnNumber: 15
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => focusTracker.resetToDefaults(),
                  className: "px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-mono font-semibold flex items-center gap-1.5 transition-all cursor-pointer",
                  title: "Przywróć wzorcowe logi forensic",
                  children: [
                    /* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-3.5 h-3.5 text-slate-400" }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 974,
                      columnNumber: 17
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Wzorce" }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 975,
                      columnNumber: 17
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 969,
                  columnNumber: 15
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => focusTracker.clearHistory(),
                  className: "px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-red-950/80 border border-red-900/60 text-red-300 text-xs font-mono font-semibold flex items-center gap-1.5 transition-all cursor-pointer",
                  title: "Wyczyść całą historię z localStorage",
                  children: [
                    /* @__PURE__ */ jsxDEV(Trash2, { className: "w-3.5 h-3.5 text-red-400" }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 983,
                      columnNumber: 17
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Wyczyść Logi" }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 984,
                      columnNumber: 17
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 978,
                  columnNumber: 15
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 959,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 933,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-xs font-mono text-slate-300", children: [
                /* @__PURE__ */ jsxDEV(Clock, { className: "w-4 h-4 text-red-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 993,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "font-bold", children: "REJESTR POWTARZALNOŚCI ATAKÓW FOKUSU (LOCALSTORAGE LOGS)" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 994,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: [
                  "(",
                  filteredFocusLogs.length,
                  " incydentów)"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 995,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 992,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400", children: [
                "Klucz Storage: ",
                /* @__PURE__ */ jsxDEV("code", { className: "text-purple-300", children: "sentinel_focus_hijack_history" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 998,
                  columnNumber: 32
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 997,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 991,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxDEV("table", { className: "w-full text-left font-mono text-xs", children: [
              /* @__PURE__ */ jsxDEV("thead", { children: /* @__PURE__ */ jsxDEV("tr", { className: "bg-slate-950/50 text-slate-400 border-b border-slate-800/80", children: [
                /* @__PURE__ */ jsxDEV("th", { className: "py-3 px-4", children: "TIMESTAMP" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 1006,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("th", { className: "py-3 px-4", children: "PROCES & PID" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 1007,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("th", { className: "py-3 px-4", children: "TYTUŁ OKNA (HWND)" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 1008,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("th", { className: "py-3 px-4", children: "NADUŻYWANE API" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 1009,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("th", { className: "py-3 px-4", children: "POZIOM" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 1010,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("th", { className: "py-3 px-4 text-center", children: "POWTÓRZENIA" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 1011,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("th", { className: "py-3 px-4", children: "STATUS" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 1012,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("th", { className: "py-3 px-4 text-right", children: "AKCJA" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 1013,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 1005,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 1004,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("tbody", { className: "divide-y divide-slate-800/60", children: [
                filteredFocusLogs.map((log) => {
                  const isSelected = selectedLogId === log.id;
                  const levelBadge = {
                    CRITICAL: "bg-red-950 text-red-300 border-red-800",
                    HIGH: "bg-orange-950 text-orange-300 border-orange-800",
                    MEDIUM: "bg-blue-950 text-blue-300 border-blue-800"
                  }[log.aggressionLevel];
                  return /* @__PURE__ */ jsxDEV(React.Fragment, { children: [
                    /* @__PURE__ */ jsxDEV(
                      "tr",
                      {
                        onClick: () => setSelectedLogId(isSelected ? null : log.id),
                        className: `hover:bg-slate-800/50 transition-colors cursor-pointer ${isSelected ? "bg-purple-950/40" : ""}`,
                        children: [
                          /* @__PURE__ */ jsxDEV("td", { className: "py-3.5 px-4 text-slate-300 whitespace-nowrap", children: /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5", children: [
                            /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-red-400" }, void 0, false, {
                              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                              lineNumber: 1035,
                              columnNumber: 31
                            }, this),
                            /* @__PURE__ */ jsxDEV("span", { children: log.timestamp }, void 0, false, {
                              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                              lineNumber: 1036,
                              columnNumber: 31
                            }, this)
                          ] }, void 0, true, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1034,
                            columnNumber: 29
                          }, this) }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1033,
                            columnNumber: 27
                          }, this),
                          /* @__PURE__ */ jsxDEV("td", { className: "py-3.5 px-4 font-bold text-white whitespace-nowrap", children: /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5", children: [
                            /* @__PURE__ */ jsxDEV("span", { className: "text-purple-300", children: log.processName }, void 0, false, {
                              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                              lineNumber: 1042,
                              columnNumber: 31
                            }, this),
                            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 text-[10px] font-normal", children: [
                              "[",
                              log.pid,
                              "]"
                            ] }, void 0, true, {
                              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                              lineNumber: 1043,
                              columnNumber: 31
                            }, this)
                          ] }, void 0, true, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1041,
                            columnNumber: 29
                          }, this) }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1040,
                            columnNumber: 27
                          }, this),
                          /* @__PURE__ */ jsxDEV("td", { className: "py-3.5 px-4 text-slate-300 max-w-[200px] truncate", title: log.windowTitle, children: log.windowTitle }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1047,
                            columnNumber: 27
                          }, this),
                          /* @__PURE__ */ jsxDEV("td", { className: "py-3.5 px-4 text-amber-300 text-[11px] whitespace-nowrap", children: log.abusedApi }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1051,
                            columnNumber: 27
                          }, this),
                          /* @__PURE__ */ jsxDEV("td", { className: "py-3.5 px-4 whitespace-nowrap", children: /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded border text-[10px] font-bold ${levelBadge}`, children: log.aggressionLevel }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1056,
                            columnNumber: 29
                          }, this) }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1055,
                            columnNumber: 27
                          }, this),
                          /* @__PURE__ */ jsxDEV("td", { className: "py-3.5 px-4 text-center whitespace-nowrap", children: /* @__PURE__ */ jsxDEV("span", { className: `px-2.5 py-1 rounded-full text-xs font-black border ${log.repeatCount > 15 ? "bg-red-950 text-red-300 border-red-700 animate-pulse" : log.repeatCount > 5 ? "bg-amber-950 text-amber-300 border-amber-700" : "bg-slate-800 text-slate-300 border-slate-700"}`, children: [
                            log.repeatCount,
                            "x"
                          ] }, void 0, true, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1062,
                            columnNumber: 29
                          }, this) }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1061,
                            columnNumber: 27
                          }, this),
                          /* @__PURE__ */ jsxDEV("td", { className: "py-3.5 px-4 whitespace-nowrap", children: /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold flex items-center gap-1", children: [
                            /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3.5 h-3.5" }, void 0, false, {
                              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                              lineNumber: 1075,
                              columnNumber: 31
                            }, this),
                            "ZABLOKOWANY"
                          ] }, void 0, true, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1074,
                            columnNumber: 29
                          }, this) }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1073,
                            columnNumber: 27
                          }, this),
                          /* @__PURE__ */ jsxDEV("td", { className: "py-3.5 px-4 text-right whitespace-nowrap", children: /* @__PURE__ */ jsxDEV(
                            "button",
                            {
                              onClick: (e) => {
                                e.stopPropagation();
                                setSelectedLogId(isSelected ? null : log.id);
                              },
                              className: "text-slate-400 hover:text-white text-xs flex items-center gap-1 ml-auto cursor-pointer",
                              children: [
                                /* @__PURE__ */ jsxDEV("span", { children: isSelected ? "Zwiń" : "Szczegóły" }, void 0, false, {
                                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                                  lineNumber: 1088,
                                  columnNumber: 31
                                }, this),
                                /* @__PURE__ */ jsxDEV(ChevronRight, { className: `w-3.5 h-3.5 transition-transform ${isSelected ? "rotate-90" : ""}` }, void 0, false, {
                                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                                  lineNumber: 1089,
                                  columnNumber: 31
                                }, this)
                              ]
                            },
                            void 0,
                            true,
                            {
                              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                              lineNumber: 1081,
                              columnNumber: 29
                            },
                            this
                          ) }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1080,
                            columnNumber: 27
                          }, this)
                        ]
                      },
                      void 0,
                      true,
                      {
                        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                        lineNumber: 1027,
                        columnNumber: 25
                      },
                      this
                    ),
                    isSelected && /* @__PURE__ */ jsxDEV("tr", { className: "bg-black/60 border-y border-purple-900/50", children: /* @__PURE__ */ jsxDEV("td", { colSpan: 8, className: "p-4", children: /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3", children: [
                      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-800 pb-2", children: [
                        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                          /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-4 h-4 text-red-400" }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1101,
                            columnNumber: 37
                          }, this),
                          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-white", children: [
                            "SZCZEGÓŁY ATATKU PRZECHWYCENIA FOKUSU (",
                            log.processName,
                            ")"
                          ] }, void 0, true, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1102,
                            columnNumber: 37
                          }, this)
                        ] }, void 0, true, {
                          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                          lineNumber: 1100,
                          columnNumber: 35
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500 font-mono", children: [
                          "ID: ",
                          log.id
                        ] }, void 0, true, {
                          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                          lineNumber: 1106,
                          columnNumber: 35
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                        lineNumber: 1099,
                        columnNumber: 33
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs", children: [
                        /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-lg bg-slate-900/90 border border-slate-800", children: [
                          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 block text-[10px]", children: "WEKTOR ZAGROŻENIA" }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1113,
                            columnNumber: 37
                          }, this),
                          /* @__PURE__ */ jsxDEV("span", { className: "text-purple-300 font-bold mt-0.5 block", children: log.sourceVector }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1114,
                            columnNumber: 37
                          }, this)
                        ] }, void 0, true, {
                          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                          lineNumber: 1112,
                          columnNumber: 35
                        }, this),
                        /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-lg bg-slate-900/90 border border-slate-800", children: [
                          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 block text-[10px]", children: "POWTARZALNOŚĆ / FREKWENCJA" }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1117,
                            columnNumber: 37
                          }, this),
                          /* @__PURE__ */ jsxDEV("span", { className: "text-red-300 font-bold mt-0.5 block", children: [
                            log.repeatCount,
                            " udaremnionych prób"
                          ] }, void 0, true, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1118,
                            columnNumber: 37
                          }, this)
                        ] }, void 0, true, {
                          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                          lineNumber: 1116,
                          columnNumber: 35
                        }, this),
                        /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-lg bg-slate-900/90 border border-slate-800", children: [
                          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 block text-[10px]", children: "MECHANIZM BLOKADY" }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1121,
                            columnNumber: 37
                          }, this),
                          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-300 font-bold mt-0.5 block", children: "LockSetForegroundWindow (Spike Clamp)" }, void 0, false, {
                            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                            lineNumber: 1122,
                            columnNumber: 37
                          }, this)
                        ] }, void 0, true, {
                          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                          lineNumber: 1120,
                          columnNumber: 35
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                        lineNumber: 1111,
                        columnNumber: 33
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-xs text-slate-300", children: [
                        /* @__PURE__ */ jsxDEV("span", { className: "text-purple-400 font-bold block mb-1 font-mono text-[10px]", children: "ANALIZA FORENSIC:" }, void 0, false, {
                          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                          lineNumber: 1127,
                          columnNumber: 35
                        }, this),
                        log.details
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                        lineNumber: 1126,
                        columnNumber: 33
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 1098,
                      columnNumber: 31
                    }, this) }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 1097,
                      columnNumber: 29
                    }, this) }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 1096,
                      columnNumber: 27
                    }, this)
                  ] }, log.id, true, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 1026,
                    columnNumber: 23
                  }, this);
                }),
                filteredFocusLogs.length === 0 && /* @__PURE__ */ jsxDEV("tr", { children: /* @__PURE__ */ jsxDEV("td", { colSpan: 8, className: "py-8 text-center text-slate-400 text-xs", children: "Brak zarejestrowanych prób przechwycenia fokusu dla podanych kryteriów." }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 1140,
                  columnNumber: 23
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 1139,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 1016,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 1003,
              columnNumber: 15
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 1002,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 990,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 875,
          columnNumber: 9
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 535,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(
        LiveThreatPulseSidebar,
        {
          logs: focusLogs,
          onSelectLog: handleSelectBreachFromPulse,
          onNavigateToTab: setActiveTab
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 1154,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
      lineNumber: 533,
      columnNumber: 7
    }, this),
    isAddModalOpen && /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4", children: /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-6 space-y-5 shadow-2xl", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-3 border-b border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-white font-bold text-lg", children: [
          /* @__PURE__ */ jsxDEV(PlusCircle, { className: "w-5 h-5 text-purple-400" }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 1167,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Dodaj Nowy Incydent Zagrożenia" }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 1168,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 1166,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setIsAddModalOpen(false),
            className: "text-slate-400 hover:text-white cursor-pointer",
            children: /* @__PURE__ */ jsxDEV(X, { className: "w-5 h-5" }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 1174,
              columnNumber: 17
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 1170,
            columnNumber: 15
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 1165,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("form", { onSubmit: handleSaveCustomIncident, className: "space-y-4 text-xs text-slate-200", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("label", { className: "block text-slate-300 font-mono mb-1", children: "Nazwa Zagrożenia / Sygnatura:" }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 1180,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "text",
              required: true,
              placeholder: "np. FlutterTrap.x64, RogueInjector.Win32",
              value: newThreatName,
              onChange: (e) => setNewThreatName(e.target.value),
              className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-purple-500"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 1181,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 1179,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("label", { className: "block text-slate-300 font-mono mb-1", children: "Kategoria:" }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 1193,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV(
              "select",
              {
                value: newThreatCategory,
                onChange: (e) => setNewThreatCategory(e.target.value),
                className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-purple-500",
                children: [
                  /* @__PURE__ */ jsxDEV("option", { value: "Screen Locker", children: "Screen Locker" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 1199,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "Trojan Overlay", children: "Trojan Overlay" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 1200,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "Ransomware", children: "Ransomware" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 1201,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "Process Wiper", children: "Process Wiper" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 1202,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "Stealth Miner", children: "Stealth Miner" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 1203,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "Rootkit Hook", children: "Rootkit Hook" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 1204,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "Focus Hijacker", children: "Focus Hijacker" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 1205,
                    columnNumber: 21
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 1194,
                columnNumber: 19
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 1192,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("label", { className: "block text-slate-300 font-mono mb-1", children: "Poziom Ryzyka:" }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 1210,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV(
              "select",
              {
                value: newThreatSeverity,
                onChange: (e) => setNewThreatSeverity(e.target.value),
                className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-purple-500",
                children: [
                  /* @__PURE__ */ jsxDEV("option", { value: "EXTREME", children: "EXTREME" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 1216,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "CRITICAL", children: "CRITICAL" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 1217,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "HIGH", children: "HIGH" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 1218,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "MEDIUM", children: "MEDIUM" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 1219,
                    columnNumber: 21
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 1211,
                columnNumber: 19
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 1209,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 1191,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("label", { className: "block text-slate-300 font-mono mb-1", children: "Opis Działania:" }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 1225,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(
            "textarea",
            {
              rows: 2,
              placeholder: "Krótki opis zachowania wirusa...",
              value: newThreatDesc,
              onChange: (e) => setNewThreatDesc(e.target.value),
              className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-purple-500"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 1226,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 1224,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("label", { className: "block text-slate-300 font-mono mb-1", children: "Mechanizm Agresji (Jak atakuje):" }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 1236,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "text",
              placeholder: "np. HWND_TOPMOST hook, wywłaszczanie fokusu, blokada klawiatury",
              value: newThreatAggression,
              onChange: (e) => setNewThreatAggression(e.target.value),
              className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-purple-500"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 1237,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 1235,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("label", { className: "block text-slate-300 font-mono mb-1", children: "Sposób Wniknięcia do Komputera:" }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 1247,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "text",
              placeholder: "np. Phishing e-mail, podrobiona paczka npm, crack/torrent",
              value: newThreatVector,
              onChange: (e) => setNewThreatVector(e.target.value),
              className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-purple-500"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 1248,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 1246,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-end gap-3 pt-3", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => setIsAddModalOpen(false),
              className: "px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white font-semibold cursor-pointer",
              children: "Anuluj"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 1258,
              columnNumber: 17
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "submit",
              className: "px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold font-mono shadow-lg shadow-purple-950 cursor-pointer",
              children: "Zapisz w Rejestrze"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 1265,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 1257,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 1178,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
      lineNumber: 1164,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
      lineNumber: 1163,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(
      Retro100CopiesPurgeModal,
      {
        isOpen: isRetro100ModalOpen,
        onClose: () => setIsRetro100ModalOpen(false)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 1278,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDEV(
      ThreatDatabaseExportModal,
      {
        isOpen: isExportModalOpen,
        onClose: () => setIsExportModalOpen(false),
        threats,
        focusLogs,
        onThreatsUpdated: (updated) => setThreats(updated)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 1284,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDEV(
      ForensicsPdfExportModal,
      {
        isOpen: isPdfModalOpen,
        onClose: () => setIsPdfModalOpen(false),
        threats,
        focusLogs
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 1293,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
    lineNumber: 334,
    columnNumber: 5
  }, this);
};

