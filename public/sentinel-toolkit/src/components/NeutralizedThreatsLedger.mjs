import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useMemo = __vite__cjsImport1_react["useMemo"];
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
  Flame
} from "/sentinel-toolkit/vendor/lucide-react.js";
import { INITIAL_NEUTRALIZED_THREATS } from "/sentinel-toolkit/src/data/neutralizedViruses.mjs";
import { safeStorage } from "/sentinel-toolkit/src/utils/selfRepairSystem.mjs";
export const NeutralizedThreatsLedger = () => {
  const [threats, setThreats] = useState(() => {
    const custom = safeStorage.get("sentinel_custom_threats", []);
    return [...INITIAL_NEUTRALIZED_THREATS, ...custom];
  });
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
Bariery Ochronne: AKTYWNE (NtSuspendProcess + PE Header Sabotage + ACL Deny)
================================================================================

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
    a.download = `sentinel_neutralized_threats_dossier_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6 font-sans", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-purple-950/70 to-slate-900 border border-purple-800/40 shadow-xl relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute top-0 right-0 p-8 opacity-10 pointer-events-none", children: /* @__PURE__ */ jsxDEV(Skull, { className: "w-48 h-48 text-purple-400" }, void 0, false, {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 242,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 241,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "p-2 rounded-xl bg-purple-600/20 border border-purple-500/40 text-purple-300", children: /* @__PURE__ */ jsxDEV(Skull, { className: "w-5 h-5" }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 249,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 248,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-black text-white tracking-tight", children: "Kartoteka Zniszczonych Wirusów & Rejestr Uboju" }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 251,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-800/60 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 255,
                columnNumber: 17
              }, this),
              threats.length,
              " Zlikwidowanych Zagrożeń"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 254,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 247,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-300 mt-2 max-w-3xl", children: [
            "Szczegółowa baza danych zneutralizowanego malware'u, nakładek ekranowych (Flutter/Win32) i trojanów. Zawiera precyzyjną analizę ",
            /* @__PURE__ */ jsxDEV("strong", { children: "mechanizmu agresji" }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 260,
              columnNumber: 143
            }, this),
            ", ",
            /* @__PURE__ */ jsxDEV("strong", { children: "sposobu wniknięcia do systemu" }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 260,
              columnNumber: 180
            }, this),
            " oraz ",
            /* @__PURE__ */ jsxDEV("strong", { children: "procedury binarnego uboju" }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 260,
              columnNumber: 232
            }, this),
            "."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 259,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 246,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setIsAddModalOpen(true),
              className: "px-3.5 py-2 rounded-xl bg-purple-700 hover:bg-purple-600 text-white text-xs font-bold font-mono flex items-center gap-1.5 shadow-md shadow-purple-900/40 border border-purple-400/30 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(PlusCircle, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 269,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Dodaj Własny Incydent" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 270,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 265,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleExportForensicReport,
              className: "px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold font-mono flex items-center gap-1.5 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5 text-purple-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 277,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Eksportuj Raport (.txt)" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 278,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 273,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 264,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 245,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "relative", children: [
          /* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-2.5" }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 286,
            columnNumber: 13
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
              lineNumber: 287,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 285,
          columnNumber: 11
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
                lineNumber: 303,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "Screen Locker", children: "Screen Locker (Nakładki Ekranowe)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 304,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "Trojan Overlay", children: "Trojan Overlay (Szpiegowskie Nakładki)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 305,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "Ransomware", children: "Ransomware (Okup & Szyfrowanie)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 306,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "Process Wiper", children: "Process Wiper (Destrukcja Dysku)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 307,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "Stealth Miner", children: "Stealth Miner (Ukryta Koparka)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 308,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "Rootkit Hook", children: "Rootkit Hook (Bezplikowe)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 309,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 297,
            columnNumber: 13
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 296,
          columnNumber: 11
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
                lineNumber: 320,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "EXTREME", children: "EXTREME (Krytyczne Zniszczenie)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 321,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "CRITICAL", children: "CRITICAL (Blokada Systemu)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 322,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "HIGH", children: "HIGH (Wysokie Zagrożenie)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 323,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 314,
            columnNumber: 13
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 313,
          columnNumber: 11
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
                lineNumber: 334,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "windows", children: "Windows (Win32 / Ctypes / NTDLL)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 335,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "linux", children: "Linux (X11 / Wayland / SIGKILL)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 336,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "macos", children: "macOS (Quartz / CoreGraphics)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 337,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 328,
            columnNumber: 13
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 327,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 284,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
      lineNumber: 240,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-4 space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs font-mono text-slate-400 px-1", children: [
          /* @__PURE__ */ jsxDEV("span", { children: [
            "Zidentyfikowane Zagrożenia (",
            filteredThreats.length,
            ")"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 348,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Status: 100% Zlikwidowane" }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 349,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 347,
          columnNumber: 11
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
                        lineNumber: 374,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ jsxDEV("h4", { className: "font-bold text-xs sm:text-sm text-white truncate max-w-[200px]", children: threat.name }, void 0, false, {
                        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                        lineNumber: 375,
                        columnNumber: 23
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 373,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: `text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${severityColor}`, children: threat.severity }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 379,
                      columnNumber: 21
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 372,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 mt-2 text-[11px] text-slate-400", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.5 bg-slate-950 rounded text-purple-300 font-mono text-[10px]", children: threat.category }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 385,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 388,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 font-mono text-[10px]", children: [
                      "SHA: ",
                      threat.sha256Hash.substring(0, 8),
                      "..."
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 389,
                      columnNumber: 21
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 384,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed", children: threat.description }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 394,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "mt-2.5 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono text-emerald-400", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3 h-3" }, void 0, false, {
                        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                        lineNumber: 400,
                        columnNumber: 23
                      }, this),
                      threat.status
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 399,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 flex items-center gap-0.5", children: [
                      "Badaj ",
                      /* @__PURE__ */ jsxDEV(ChevronRight, { className: "w-3 h-3" }, void 0, false, {
                        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                        lineNumber: 404,
                        columnNumber: 29
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 403,
                      columnNumber: 21
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 398,
                    columnNumber: 19
                  }, this)
                ]
              },
              threat.id,
              true,
              {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 363,
                columnNumber: 17
              },
              this
            );
          }),
          filteredThreats.length === 0 && /* @__PURE__ */ jsxDEV("div", { className: "p-8 text-center bg-slate-900/60 rounded-xl border border-slate-800 text-slate-400 text-xs", children: "Nie znaleziono zagrożeń spełniających podane kryteria wyszukiwania." }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 412,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 352,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 346,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-8 space-y-6", children: activeThreat && /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-6", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-800/80 font-bold", children: activeThreat.category.toUpperCase() }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 427,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800/60", children: [
                "OS: ",
                activeThreat.targetOS.join(" / ").toUpperCase()
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 430,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800", children: [
                "ENTROPIA: ",
                activeThreat.entropy
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 433,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 426,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("h3", { className: "text-xl sm:text-2xl font-black text-white mt-2", children: activeThreat.name }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 438,
              columnNumber: 19
            }, this),
            activeThreat.alias && /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-purple-400 font-mono mt-0.5", children: [
              "Alias: ",
              activeThreat.alias
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 442,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 425,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleStartLiveSlaughter(activeThreat),
              disabled: simulatingThreatId === activeThreat.id,
              className: "px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white text-xs sm:text-sm font-bold font-mono flex items-center gap-2 shadow-lg shadow-red-950/60 border border-red-400/40 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Flame, { className: `w-4 h-4 ${simulatingThreatId === activeThreat.id ? "animate-bounce text-yellow-300" : ""}` }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 455,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: simulatingThreatId === activeThreat.id ? "Trwa Ubój na Żywo..." : "Symuluj Ubój na Żywo" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 456,
                  columnNumber: 21
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 450,
              columnNumber: 19
            },
            this
          ) }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 449,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 424,
          columnNumber: 15
        }, this),
        simulatingThreatId === activeThreat.id && /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-black border-2 border-red-500/80 shadow-2xl font-mono text-xs text-slate-200 space-y-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-red-900/60 text-red-400 font-bold", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4 animate-spin text-red-500" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 468,
                columnNumber: 23
              }, this),
              "AUTONOMICZNY PROTOKÓŁ UBOJU W TOKU (LIVE SENTINEL EXECUTION)"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 467,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] bg-red-950 px-2 py-0.5 rounded border border-red-800", children: [
              "Krok: ",
              simulationCurrentStep
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 471,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 466,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 max-h-48 overflow-y-auto pt-1 text-slate-300", children: simulationLogs.map((log, idx) => /* @__PURE__ */ jsxDEV("div", { className: log.includes("[KROK") ? "text-yellow-400 font-bold" : log.includes("[PURGE") ? "text-emerald-400 font-bold" : "text-slate-400", children: log }, idx, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 478,
            columnNumber: 23
          }, this)) }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 476,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 465,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-950 border border-slate-800/80 text-xs sm:text-sm text-slate-300 leading-relaxed", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-purple-400 font-bold block mb-1 font-mono text-xs", children: "[PROFIL WYWIADOWCZY / FORENSIC OVERVIEW]:" }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 488,
            columnNumber: 17
          }, this),
          activeThreat.description
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 487,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-red-950/20 border border-red-800/40 space-y-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-red-400 font-bold text-xs sm:text-sm", children: [
              /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 499,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "MECHANIZM AGRESJI (JAK ATAKUJE)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 500,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 498,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-semibold text-white font-mono", children: activeThreat.aggressionMechanism.title }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 503,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 leading-relaxed", children: activeThreat.aggressionMechanism.summary }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 507,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 pt-1", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-mono text-red-300 font-bold block", children: "Kluczowe Działania Niszczące:" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 512,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("ul", { className: "space-y-1 text-xs text-slate-300", children: activeThreat.aggressionMechanism.technicalDetails.map((detail, idx) => /* @__PURE__ */ jsxDEV("li", { className: "flex items-start gap-1.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-red-400 font-mono font-bold", children: "•" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 518,
                  columnNumber: 27
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: detail }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 519,
                  columnNumber: 27
                }, this)
              ] }, idx, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 517,
                columnNumber: 25
              }, this)) }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 515,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 511,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "pt-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400 block mb-1", children: "Nadużywane Funkcje API:" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 526,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap gap-1", children: activeThreat.aggressionMechanism.apisAbused.map((api, idx) => /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-900", children: api }, idx, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 531,
                columnNumber: 25
              }, this)) }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 529,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 525,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 497,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-purple-950/20 border border-purple-800/40 space-y-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-purple-400 font-bold text-xs sm:text-sm", children: [
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 542,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "SPOSÓB WNIKNIĘCIA DO KOMPUTERA" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 543,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 541,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-semibold text-white font-mono", children: [
              "Kanał: ",
              activeThreat.infectionVector.channel
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 546,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 leading-relaxed", children: [
              /* @__PURE__ */ jsxDEV("strong", { children: "Metoda:" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 551,
                columnNumber: 21
              }, this),
              " ",
              activeThreat.infectionVector.method
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 550,
              columnNumber: 19
            }, this),
            activeThreat.infectionVector.vulnerabilityCve && /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-amber-300 font-mono bg-amber-950/40 p-2 rounded-lg border border-amber-800/60", children: [
              /* @__PURE__ */ jsxDEV("strong", { children: "Podatność CVE:" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 556,
                columnNumber: 23
              }, this),
              " ",
              activeThreat.infectionVector.vulnerabilityCve
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 555,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 pt-1", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-mono text-purple-300 font-bold block", children: "Łańcuch Wniknięcia (Exploit Chain):" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 561,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "space-y-1 text-xs text-slate-300", children: activeThreat.infectionVector.exploitChain.map((step, idx) => /* @__PURE__ */ jsxDEV("div", { className: "p-1.5 bg-slate-950/60 rounded border border-purple-900/40 font-mono text-[11px]", children: step }, idx, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 566,
                columnNumber: 25
              }, this)) }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 564,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 560,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 540,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 495,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-xl bg-slate-950 border border-emerald-900/40 space-y-4", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-emerald-400 font-bold text-xs sm:text-sm", children: [
              /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 579,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "PROCEDURA UBOJU & NEUTRALIZACJI (SLAUGHTER CHAIN)" }, void 0, false, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 580,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 578,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold", children: activeThreat.status }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 582,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 577,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-slate-300", children: [
            /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-300 font-mono", children: [
              activeThreat.neutralizationDetails.methodName,
              ":"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 588,
              columnNumber: 19
            }, this),
            " ",
            activeThreat.neutralizationDetails.slaughterMechanism
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 587,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-mono text-slate-400 font-bold block", children: "Forensic Execution Steps:" }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 593,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 font-mono text-xs", children: activeThreat.neutralizationDetails.executionSteps.map((step) => /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 bg-slate-900/90 rounded-lg border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "w-5 h-5 rounded-full bg-emerald-900/80 text-emerald-300 flex items-center justify-center font-bold text-[10px]", children: step.step }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 600,
                  columnNumber: 27
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-200", children: step.action }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 603,
                  columnNumber: 27
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 599,
                columnNumber: 25
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-right sm:text-right", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-semibold", children: step.result }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 606,
                  columnNumber: 27
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500 ml-2", children: [
                  "(",
                  step.timestamp,
                  ")"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 607,
                  columnNumber: 27
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 605,
                columnNumber: 25
              }, this)
            ] }, step.step, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 598,
              columnNumber: 23
            }, this)) }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 596,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 592,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "pt-2 space-y-2", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-purple-300 font-bold flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV(FileCode, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 618,
                  columnNumber: 23
                }, this),
                "Skrypt Eksterminacji w Pythonie (Ready-To-Run):"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 617,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => handleCopyCode(activeThreat.id, activeThreat.neutralizationDetails.pythonKillSnippet),
                  className: "px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-1 transition-colors cursor-pointer",
                  children: copiedCodeId === activeThreat.id ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
                    /* @__PURE__ */ jsxDEV(Check, { className: "w-3 h-3 text-emerald-400" }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 627,
                      columnNumber: 27
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400", children: "Skopiowano" }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 628,
                      columnNumber: 27
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 626,
                    columnNumber: 25
                  }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
                    /* @__PURE__ */ jsxDEV(Copy, { className: "w-3 h-3" }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 632,
                      columnNumber: 27
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { children: "Kopiuj .py" }, void 0, false, {
                      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                      lineNumber: 633,
                      columnNumber: 27
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 631,
                    columnNumber: 25
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                  lineNumber: 621,
                  columnNumber: 21
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 616,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("pre", { className: "p-3 bg-black/90 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto", children: /* @__PURE__ */ jsxDEV("code", { children: activeThreat.neutralizationDetails.pythonKillSnippet }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 640,
              columnNumber: 21
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 639,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 615,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 576,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 422,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 420,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
      lineNumber: 344,
      columnNumber: 7
    }, this),
    isAddModalOpen && /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4", children: /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-6 space-y-5 shadow-2xl", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-3 border-b border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-white font-bold text-lg", children: [
          /* @__PURE__ */ jsxDEV(PlusCircle, { className: "w-5 h-5 text-purple-400" }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 655,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Dodaj Nowy Incydent Zagrożenia" }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 656,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 654,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setIsAddModalOpen(false),
            className: "text-slate-400 hover:text-white cursor-pointer",
            children: /* @__PURE__ */ jsxDEV(X, { className: "w-5 h-5" }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 662,
              columnNumber: 17
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 658,
            columnNumber: 15
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 653,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("form", { onSubmit: handleSaveCustomIncident, className: "space-y-4 text-xs text-slate-200", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("label", { className: "block text-slate-300 font-mono mb-1", children: "Nazwa Zagrożenia / Sygnatura:" }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 668,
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
              lineNumber: 669,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 667,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("label", { className: "block text-slate-300 font-mono mb-1", children: "Kategoria:" }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 681,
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
                    lineNumber: 687,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "Trojan Overlay", children: "Trojan Overlay" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 688,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "Ransomware", children: "Ransomware" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 689,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "Process Wiper", children: "Process Wiper" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 690,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "Stealth Miner", children: "Stealth Miner" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 691,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "Rootkit Hook", children: "Rootkit Hook" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 692,
                    columnNumber: 21
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 682,
                columnNumber: 19
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 680,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("label", { className: "block text-slate-300 font-mono mb-1", children: "Poziom Ryzyka:" }, void 0, false, {
              fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
              lineNumber: 697,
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
                    lineNumber: 703,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "CRITICAL", children: "CRITICAL" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 704,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "HIGH", children: "HIGH" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 705,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("option", { value: "MEDIUM", children: "MEDIUM" }, void 0, false, {
                    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                    lineNumber: 706,
                    columnNumber: 21
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
                lineNumber: 698,
                columnNumber: 19
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 696,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 679,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("label", { className: "block text-slate-300 font-mono mb-1", children: "Opis Działania:" }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 712,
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
              lineNumber: 713,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 711,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("label", { className: "block text-slate-300 font-mono mb-1", children: "Mechanizm Agresji (Jak atakuje):" }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 723,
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
              lineNumber: 724,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 722,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("label", { className: "block text-slate-300 font-mono mb-1", children: "Sposób Wniknięcia do Komputera:" }, void 0, false, {
            fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
            lineNumber: 734,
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
              lineNumber: 735,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 733,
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
              lineNumber: 745,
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
              lineNumber: 752,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
          lineNumber: 744,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
        lineNumber: 666,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
      lineNumber: 652,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
      lineNumber: 651,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/NeutralizedThreatsLedger.tsx",
    lineNumber: 238,
    columnNumber: 5
  }, this);
};

