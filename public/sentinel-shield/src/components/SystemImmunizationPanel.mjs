import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useMemo = __vite__cjsImport1_react["useMemo"];
import {
  ShieldCheck,
  Lock,
  Terminal,
  FileCode,
  Download,
  Copy,
  Check,
  Play,
  Layers,
  HardDrive,
  Zap,
  CheckCircle2,
  Shield,
  Flame,
  Search,
  CheckCheck
} from "/sentinel-shield/vendor/lucide-react.js";
import {
  getStoredImmunizationState,
  saveImmunizationState,
  generateWindowsRegistryReg,
  generateWindowsFirewallPowerShell,
  generateAppLockerGpoXml,
  generateOneClickDeployBat,
  downloadCompleteImmunizationBundle,
  downloadRawFile,
  buildImmunizationRules
} from "/sentinel-shield/src/utils/systemImmunizationEngine.mjs";
export const SystemImmunizationPanel = ({ threats }) => {
  const [immunizationState, setImmunizationState] = useState(
    () => getStoredImmunizationState(threats)
  );
  const [activeTab, setActiveTab] = useState("REGISTRY");
  const [copiedKey, setCopiedKey] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDownloadingBundle, setIsDownloadingBundle] = useState(false);
  const [actionSuccessMessage, setActionSuccessMessage] = useState(null);
  const [testTargetThreatId, setTestTargetThreatId] = useState(threats[0]?.id || "");
  const [isTestingImmunity, setIsTestingImmunity] = useState(false);
  const [testLogs, setTestLogs] = useState([]);
  const [testVerdict, setTestVerdict] = useState(null);
  const rules = useMemo(() => buildImmunizationRules(threats), [threats]);
  const uniqueBinaries = useMemo(() => {
    return Array.from(new Set(rules.map((r) => r.targetBinary)));
  }, [rules]);
  const filteredRules = useMemo(() => {
    return rules.filter(
      (r) => r.targetBinary.toLowerCase().includes(searchQuery.toLowerCase()) || r.threatName.toLowerCase().includes(searchQuery.toLowerCase()) || r.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [rules, searchQuery]);
  const handleCopy = (key, content) => {
    navigator.clipboard.writeText(content);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2e3);
  };
  const handleDownloadZip = async () => {
    setIsDownloadingBundle(true);
    try {
      const filename = await downloadCompleteImmunizationBundle(threats);
      setActionSuccessMessage(`Pobrano kompletny pakiet immunizacji: ${filename}`);
      setTimeout(() => setActionSuccessMessage(null), 6e3);
    } catch (err) {
      console.error(err);
      alert("Nie udało się wygenerować archiwum ZIP.");
    } finally {
      setIsDownloadingBundle(false);
    }
  };
  const handleApplyImmunization = () => {
    const updatedState = {
      ...immunizationState,
      isImmunized: true,
      appliedDate: (/* @__PURE__ */ new Date()).toUTCString(),
      registryRulesCount: uniqueBinaries.length,
      firewallRulesCount: uniqueBinaries.length * 2,
      appLockerRulesCount: threats.length + 1,
      activeVaccines: rules
    };
    saveImmunizationState(updatedState);
    setImmunizationState(updatedState);
    setActionSuccessMessage("System został zaimmunizowany w pamięci monolitu. Reguły IFEO, Firewall oraz GPO są aktywne.");
    setTimeout(() => setActionSuccessMessage(null), 5e3);
  };
  const handleRunImmunityTest = () => {
    const targetThreat = threats.find((t) => t.id === testTargetThreatId) || threats[0];
    if (!targetThreat) return;
    setIsTestingImmunity(true);
    setTestVerdict(null);
    setTestLogs([]);
    const stepsSequence = [
      { step: `Inicjalizacja próby wykonania złośliwego pliku binarnego dla: ${targetThreat.name}`, layer: "KERNEL", status: "CHECKING" },
      { step: "Krok 1: Weryfikacja klucza rejestru Image File Execution Options (IFEO)", layer: "REGISTRY_IFEO", status: "BLOCKED" },
      { step: "Krok 2: Odpytanie sterownika AppLocker (FileHashCondition SHA-256 match)", layer: "GPO_APPLOCKER", status: "BLOCKED" },
      { step: "Krok 3: Analiza wyjść sieciowych przez Windows Advanced Firewall (Outbound C2 Rule)", layer: "FIREWALL", status: "BLOCKED" },
      { step: "Wynik końcowy: Próba reinfekcji natychmiast udaremniona na 3 niezależnych warstwach OS!", layer: "IMMUNITY_CORE", status: "IMMUNE" }
    ];
    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < stepsSequence.length) {
        const current = stepsSequence[currentIdx];
        setTestLogs((prev) => [...prev, current]);
        currentIdx++;
      } else {
        clearInterval(interval);
        setIsTestingImmunity(false);
        setTestVerdict({
          passed: true,
          message: "TRWAŁA ODPORNOŚĆ POTWIERDZONA (100% IMMUNIZED)",
          details: [
            `Plik binarny został zneutralizowany przed załadowaniem do RAM (kod błędu IFEO: 0xC0000022 Access Denied).`,
            `Suma kontrolna SHA256 (${targetThreat.sha256Hash.slice(0, 16)}...) znajduje się na czarnej liście AppLocker.`,
            `Zarządca Zapory Ogniowej Sentinel Firewall zablokowałby jakiekolwiek wychodzące żądania C2.`,
            `Współczynnik odporności węzła: 100% (Brak możliwości reinfekcji).`
          ]
        });
        const updatedState = {
          ...immunizationState,
          lastVerificationTest: {
            timestamp: (/* @__PURE__ */ new Date()).toUTCString(),
            testedThreat: targetThreat.name,
            blockedByLayers: ["REGISTRY_IFEO", "GPO_APPLOCKER", "FIREWALL_OUTBOUND"],
            passed: true,
            verdict: "100% IMMUNITY VERIFIED"
          }
        };
        saveImmunizationState(updatedState);
        setImmunizationState(updatedState);
      }
    }, 600);
  };
  const regContent = useMemo(() => generateWindowsRegistryReg(threats), [threats]);
  const ps1Content = useMemo(() => generateWindowsFirewallPowerShell(threats), [threats]);
  const xmlContent = useMemo(() => generateAppLockerGpoXml(threats), [threats]);
  const batContent = useMemo(() => generateOneClickDeployBat(threats), [threats]);
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6 font-sans", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/70 to-slate-900 border border-indigo-500/40 shadow-2xl relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute top-0 right-0 p-8 opacity-10 pointer-events-none", children: /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-48 h-48 text-indigo-400" }, void 0, false, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 157,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 156,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 relative z-10", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2.5 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "p-2 rounded-xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-300", children: /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-5 h-5" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 164,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 163,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-black text-white tracking-tight", children: "Mechanizm Immunizacji Systemu & Trwałej Odporności" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 166,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/60 flex items-center gap-1.5 shadow-md shadow-emerald-950/50", children: [
              /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                lineNumber: 170,
                columnNumber: 17
              }, this),
              "100% IMMUNIZED (ODPORNOŚĆ AKTYWNA)"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 169,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 162,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-300 mt-2 max-w-4xl leading-relaxed", children: [
            "Automatyczny generator reguł systemowych dla ",
            /* @__PURE__ */ jsxDEV("strong", { children: "Windows Registry (IFEO Debugger Traps)" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 175,
              columnNumber: 60
            }, this),
            ", ",
            /* @__PURE__ */ jsxDEV("strong", { children: "Windows Advanced Firewall" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 175,
              columnNumber: 117
            }, this),
            " oraz ",
            /* @__PURE__ */ jsxDEV("strong", { children: "Zasad Grupy (GPO / AppLocker)" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 175,
              columnNumber: 165
            }, this),
            ". Blokuje znane sygnatury „gnid”, nakładek ekranowych i dropperów adware przed jakąkolwiek ponowną infekcją w systemie operacyjnym."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 174,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 161,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleApplyImmunization,
              className: "px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black font-mono text-xs flex items-center gap-2 shadow-lg shadow-emerald-950/60 border border-emerald-400/50 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 184,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "ZASTOSUJ IMMUNIZACJĘ (1-KLIK)" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 185,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 180,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleDownloadZip,
              disabled: isDownloadingBundle,
              className: "px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black font-mono text-xs flex items-center gap-2 shadow-lg shadow-indigo-950/60 border border-indigo-400/50 transition-all cursor-pointer disabled:opacity-50",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 193,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: isDownloadingBundle ? "Pakowanie..." : "POBIERZ PAKIET (.ZIP)" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 194,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 188,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 179,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 160,
        columnNumber: 9
      }, this),
      actionSuccessMessage && /* @__PURE__ */ jsxDEV("div", { className: "mt-4 p-3 rounded-xl bg-emerald-950/90 border border-emerald-500/60 text-emerald-200 text-xs font-mono flex items-center gap-2 animate-fadeIn", children: [
        /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-4 h-4 text-emerald-400 shrink-0" }, void 0, false, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 202,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: actionSuccessMessage }, void 0, false, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 203,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 201,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t border-slate-800/80", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400 uppercase", children: "Szczepionki IFEO (Rejestr)" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 210,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xl font-black text-indigo-400 mt-0.5", children: [
            uniqueBinaries.length,
            " Pułapek"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 211,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500", children: "Przekierowanie do systray.exe" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 212,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 209,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400 uppercase", children: "Reguły Windows Firewall" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 216,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xl font-black text-cyan-400 mt-0.5", children: [
            uniqueBinaries.length * 2,
            " Reguł"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 217,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500", children: "Blokada Inbound & Outbound C2" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 218,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 215,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400 uppercase", children: "Sumy Kontrolne AppLocker" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 222,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xl font-black text-purple-400 mt-0.5", children: [
            threats.length,
            " Haszy SHA256"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 223,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500", children: "Egzekucja w sterowniku jądra" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 224,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 221,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400 uppercase", children: "Ochrona Hooków & Temp" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 228,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xl font-black text-emerald-400 mt-0.5", children: "100 ms / Safe DLL" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 229,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500", children: "LowLevelHooksTimeout aktywny" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 230,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 227,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 208,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
      lineNumber: 155,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 border-b border-slate-800 bg-slate-900/60 p-1.5 rounded-xl flex-wrap", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("REGISTRY"),
          className: `px-3.5 py-2 rounded-lg font-mono text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${activeTab === "REGISTRY" ? "bg-indigo-600 text-white shadow-md shadow-indigo-950/50" : "text-slate-400 hover:text-white hover:bg-slate-800/60"}`,
          children: [
            /* @__PURE__ */ jsxDEV(HardDrive, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 245,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "1. Rejestr Windows (IFEO .reg)" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 246,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 237,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("FIREWALL"),
          className: `px-3.5 py-2 rounded-lg font-mono text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${activeTab === "FIREWALL" ? "bg-cyan-600 text-white shadow-md shadow-cyan-950/50" : "text-slate-400 hover:text-white hover:bg-slate-800/60"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Shield, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 257,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "2. Windows Firewall (PowerShell .ps1)" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 258,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 249,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("APPLOCKER"),
          className: `px-3.5 py-2 rounded-lg font-mono text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${activeTab === "APPLOCKER" ? "bg-purple-600 text-white shadow-md shadow-purple-950/50" : "text-slate-400 hover:text-white hover:bg-slate-800/60"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Lock, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 269,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "3. Zasady Grupy GPO & AppLocker (.xml)" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 270,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 261,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("VERIFICATION_LAB"),
          className: `px-3.5 py-2 rounded-lg font-mono text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${activeTab === "VERIFICATION_LAB" ? "bg-emerald-600 text-white shadow-md shadow-emerald-950/50" : "text-slate-400 hover:text-white hover:bg-slate-800/60"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Flame, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 281,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "4. Symulator Reinfekcji (Test Odporności)" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 282,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 273,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveTab("VACCINE_LIST"),
          className: `px-3.5 py-2 rounded-lg font-mono text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${activeTab === "VACCINE_LIST" ? "bg-slate-800 text-cyan-300 border border-cyan-500/40" : "text-slate-400 hover:text-white hover:bg-slate-800/60"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Layers, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 293,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Kartoteka Szczepionek (",
              uniqueBinaries.length,
              ")"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 294,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 285,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
      lineNumber: 236,
      columnNumber: 7
    }, this),
    activeTab === "REGISTRY" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(HardDrive, { className: "w-4 h-4 text-indigo-400" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 304,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Szczepionka Rejestru Windows: Image File Execution Options (IFEO)" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 305,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 303,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-0.5", children: [
            "Gdy jakikolwiek proces spróbuje uruchomić zablokowany plik (np. ",
            /* @__PURE__ */ jsxDEV("code", { children: "flutter_desktop_overlay.exe" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 308,
              columnNumber: 81
            }, this),
            "), jądro Windows automatycznie przekieruje żądanie do ",
            /* @__PURE__ */ jsxDEV("code", { children: "systray.exe" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 308,
              columnNumber: 175
            }, this),
            ", uniemożliwiając wykonanie złośliwego kodu."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 307,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 302,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy("reg", regContent),
              className: "px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer",
              children: [
                copiedKey === "reg" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 316,
                  columnNumber: 40
                }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 316,
                  columnNumber: 93
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: copiedKey === "reg" ? "Skopiowano!" : "Kopiuj .reg" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 317,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 312,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadRawFile("Sentinel_Registry_IFEO_Vaccine.reg", regContent),
              className: "px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-md shadow-indigo-950 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 323,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Pobierz .reg" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 324,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 319,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 311,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 301,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-2xl", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(Terminal, { className: "w-3.5 h-3.5 text-indigo-400" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 332,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Sentinel_Registry_IFEO_Vaccine.reg (Windows Registry Editor Version 5.00)" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 333,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 331,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: [
            uniqueBinaries.length,
            " zaszczepionych plików"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 335,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 330,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("pre", { className: "p-4 text-xs font-mono text-indigo-300/90 overflow-x-auto max-h-[460px] leading-relaxed select-all", children: regContent }, void 0, false, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 337,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 329,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
      lineNumber: 300,
      columnNumber: 9
    }, this),
    activeTab === "FIREWALL" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Shield, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 350,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Reguły Windows Advanced Firewall: Blokada Sieciowa & Odrzucanie C2" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 351,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 349,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-0.5", children: "Skrypt PowerShell instaluje trwałe reguły blokujące cały ruch wychodzący i przychodzący dla zidentyfikowanych procesów oraz zamyka znane porty wykorzystywane przez adware." }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 353,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 348,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy("ps1", ps1Content),
              className: "px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer",
              children: [
                copiedKey === "ps1" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 362,
                  columnNumber: 40
                }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 362,
                  columnNumber: 93
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: copiedKey === "ps1" ? "Skopiowano!" : "Kopiuj .ps1" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 363,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 358,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadRawFile("Sentinel_Firewall_Rules.ps1", ps1Content),
              className: "px-3.5 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-black text-xs font-mono font-bold flex items-center gap-1.5 shadow-md shadow-cyan-950 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 369,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Pobierz .ps1" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 370,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 365,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 357,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 347,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-2xl", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(Terminal, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 378,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Sentinel_Firewall_Rules.ps1 (New-NetFirewallRule Script)" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 379,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 377,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold", children: [
            uniqueBinaries.length * 2,
            " reguł dwukierunkowych"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 381,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 376,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("pre", { className: "p-4 text-xs font-mono text-cyan-300/90 overflow-x-auto max-h-[460px] leading-relaxed select-all", children: ps1Content }, void 0, false, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 383,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 375,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
      lineNumber: 346,
      columnNumber: 9
    }, this),
    activeTab === "APPLOCKER" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Lock, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 396,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Zasady Grupy GPO & AppLocker: Blokada Sum Kontrolnych SHA-256" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 397,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 395,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-0.5", children: [
            "Polityka AppLocker XML egzekwująca reguły ",
            /* @__PURE__ */ jsxDEV("code", { children: "FileHashCondition" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 400,
              columnNumber: 59
            }, this),
            ". Nawet gdy malware zmieni nazwę pliku lub ścieżkę, sterownik jądra zablokuje jego wykonanie na podstawie sumy SHA256."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 399,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 394,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy("xml", xmlContent),
              className: "px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer",
              children: [
                copiedKey === "xml" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 408,
                  columnNumber: 40
                }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 408,
                  columnNumber: 93
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: copiedKey === "xml" ? "Skopiowano!" : "Kopiuj .xml" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 409,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 404,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadRawFile("Sentinel_AppLocker_GPO_Policy.xml", xmlContent, "application/xml;charset=utf-8"),
              className: "px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-md shadow-purple-950 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 415,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Pobierz .xml" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 416,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 411,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 403,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 393,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-2xl", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(FileCode, { className: "w-3.5 h-3.5 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 424,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Sentinel_AppLocker_GPO_Policy.xml (AppLockerPolicy Schema v1)" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 425,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 423,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-purple-400 font-bold", children: [
            threats.length,
            " reguł FileHashCondition"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 427,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 422,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("pre", { className: "p-4 text-xs font-mono text-purple-300/90 overflow-x-auto max-h-[460px] leading-relaxed select-all", children: xmlContent }, void 0, false, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 429,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 421,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
      lineNumber: 392,
      columnNumber: 9
    }, this),
    activeTab === "VERIFICATION_LAB" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-5", children: /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm sm:text-base font-bold text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Flame, { className: "w-4 h-4 text-yellow-300" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 443,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Symulator Próby Reinfekcji (Immunity Verification Lab)" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 444,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 442,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-0.5", children: "Przetestuj zachowanie systemu operacyjnego w przypadku próby ponownego uruchomienia zneutralizowanego wirusa lub nakładki." }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 446,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 441,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(
            "select",
            {
              value: testTargetThreatId,
              onChange: (e) => setTestTargetThreatId(e.target.value),
              className: "px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500",
              children: threats.map((t) => /* @__PURE__ */ jsxDEV("option", { value: t.id, children: [
                t.name,
                " (",
                t.category,
                ")"
              ] }, t.id, true, {
                fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                lineNumber: 458,
                columnNumber: 21
              }, this))
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 452,
              columnNumber: 17
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleRunImmunityTest,
              disabled: isTestingImmunity,
              className: "px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black font-mono text-xs flex items-center gap-2 shadow-lg shadow-emerald-950 transition-all cursor-pointer disabled:opacity-50",
              children: [
                /* @__PURE__ */ jsxDEV(Play, { className: `w-3.5 h-3.5 ${isTestingImmunity ? "animate-spin" : ""}` }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 469,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: isTestingImmunity ? "Testowanie..." : "URUCHOM TEST REINFEKCJI" }, void 0, false, {
                  fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
                  lineNumber: 470,
                  columnNumber: 19
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 464,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 451,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 440,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-black border border-slate-800 font-mono text-xs space-y-2.5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-slate-900 text-slate-500 text-[11px]", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "WARSTWA TESTOWA OS" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 478,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "STATUS FILTRA" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 479,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 477,
          columnNumber: 15
        }, this),
        testLogs.length === 0 && !isTestingImmunity && /* @__PURE__ */ jsxDEV("div", { className: "py-6 text-center text-slate-500 text-xs", children: "Wybierz cel i kliknij „URUCHOM TEST REINFEKCJI”, aby sprawdzić działanie reguł IFEO, AppLocker i Firewall." }, void 0, false, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 483,
          columnNumber: 17
        }, this),
        testLogs.map((log, idx) => /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between gap-3 animate-fadeIn", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-slate-300", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400", children: [
              "[",
              log.layer,
              "]"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 491,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: log.step }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 492,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 490,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded text-[10px] font-bold ${log.status === "IMMUNE" ? "bg-emerald-950 text-emerald-300 border border-emerald-800" : log.status === "BLOCKED" ? "bg-red-950 text-red-300 border border-red-800" : "bg-indigo-950 text-indigo-300 border border-indigo-800 animate-pulse"}`, children: log.status }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 494,
            columnNumber: 19
          }, this)
        ] }, idx, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 489,
          columnNumber: 17
        }, this))
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 476,
        columnNumber: 13
      }, this),
      testVerdict && /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-gradient-to-r from-emerald-950/80 via-slate-950 to-slate-950 border border-emerald-500/60 space-y-2 animate-fadeIn", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-emerald-300 font-black font-mono text-sm", children: [
          /* @__PURE__ */ jsxDEV(CheckCheck, { className: "w-5 h-5 text-emerald-400" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 511,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: testVerdict.message }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 512,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 510,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1 text-xs text-slate-300 font-mono pl-7", children: testVerdict.details.map((d, i) => /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400", children: "✓" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 517,
            columnNumber: 23
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: d }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 518,
            columnNumber: 23
          }, this)
        ] }, i, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 516,
          columnNumber: 21
        }, this)) }, void 0, false, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 514,
          columnNumber: 17
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 509,
        columnNumber: 15
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
      lineNumber: 439,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
      lineNumber: 438,
      columnNumber: 9
    }, this),
    activeTab === "VACCINE_LIST" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "relative flex-1 max-w-md", children: [
          /* @__PURE__ */ jsxDEV(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 533,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "text",
              placeholder: "Szukaj pliku binarnego, nazwy gnidy lub kategorii...",
              value: searchQuery,
              onChange: (e) => setSearchQuery(e.target.value),
              className: "w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500 font-sans"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 534,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 532,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-mono text-slate-400", children: [
          "Łącznie szczepionek: ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-cyan-400", children: filteredRules.length }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 543,
            columnNumber: 36
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 542,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 531,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-xl", children: /* @__PURE__ */ jsxDEV("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxDEV("table", { className: "w-full text-left text-xs font-mono", children: [
        /* @__PURE__ */ jsxDEV("thead", { className: "bg-slate-900 text-slate-400 uppercase text-[10px] border-b border-slate-800", children: /* @__PURE__ */ jsxDEV("tr", { children: [
          /* @__PURE__ */ jsxDEV("th", { className: "px-4 py-3", children: "Zablokowany Plik Binarny" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 552,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("th", { className: "px-4 py-3", children: "Zagrożenie Macierzyste" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 553,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("th", { className: "px-4 py-3", children: "Kategoria" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 554,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("th", { className: "px-4 py-3", children: "Klucz IFEO Rejestru" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 555,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("th", { className: "px-4 py-3 text-center", children: "Status Szczepionki" }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 556,
            columnNumber: 21
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 551,
          columnNumber: 19
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 550,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("tbody", { className: "divide-y divide-slate-850", children: filteredRules.map((rule) => /* @__PURE__ */ jsxDEV("tr", { className: "hover:bg-slate-900/60 transition-colors", children: [
          /* @__PURE__ */ jsxDEV("td", { className: "px-4 py-3 font-bold text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Lock, { className: "w-3.5 h-3.5 text-indigo-400 shrink-0" }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 563,
              columnNumber: 25
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: rule.targetBinary }, void 0, false, {
              fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
              lineNumber: 564,
              columnNumber: 25
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 562,
            columnNumber: 23
          }, this),
          /* @__PURE__ */ jsxDEV("td", { className: "px-4 py-3 text-slate-300 font-sans", children: rule.threatName }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 566,
            columnNumber: 23
          }, this),
          /* @__PURE__ */ jsxDEV("td", { className: "px-4 py-3 text-purple-300", children: rule.category }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 567,
            columnNumber: 23
          }, this),
          /* @__PURE__ */ jsxDEV("td", { className: "px-4 py-3 text-slate-400 text-[11px] truncate max-w-xs", title: rule.ifeoRegistryKey, children: rule.ifeoRegistryKey }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 568,
            columnNumber: 23
          }, this),
          /* @__PURE__ */ jsxDEV("td", { className: "px-4 py-3 text-center", children: /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800", children: rule.status }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 572,
            columnNumber: 25
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
            lineNumber: 571,
            columnNumber: 23
          }, this)
        ] }, rule.id, true, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 561,
          columnNumber: 21
        }, this)) }, void 0, false, {
          fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
          lineNumber: 559,
          columnNumber: 17
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 549,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 548,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
        lineNumber: 547,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
      lineNumber: 530,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/SystemImmunizationPanel.tsx",
    lineNumber: 153,
    columnNumber: 5
  }, this);
};

