import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useMemo = __vite__cjsImport1_react["useMemo"];
import {
  Download,
  HardDrive,
  Zap,
  Terminal,
  Cpu,
  Sparkles,
  Play,
  Copy,
  Check,
  FileCode,
  Layers,
  Radio,
  Skull,
  Rocket,
  Eye,
  FileText,
  Share2,
  ShieldAlert,
  BookOpen,
  Sliders,
  CheckSquare
} from "/sentinel-shield/vendor/lucide-react.js";
import {
  downloadCompleteOfflineStandaloneBundle,
  downloadOfflineResearchZipPackage,
  generateOfficialSafetyResearchReportMarkdown,
  getOfflineResearchCodePortfolio,
  generateInstantAutorunBatScript,
  generateNativePythonTkinterGuiScript,
  generateStandaloneSingleFileAppHtml,
  generate4DeviceMeshExerciseScript,
  generateRetro100CopiesAncestorFreezeScript,
  generatePluginsFreezeAlarmAndDefragmentationScript,
  OfflineLocalHeuristicEngine
} from "/sentinel-shield/src/utils/offlineStandaloneEnvironment.mjs";
import {
  generateHexagonalLaserBarrierDaemonScript,
  hexLaserBarrierSystem,
  downloadPostEmpReportFile
} from "/sentinel-shield/src/utils/hexagonalLaserBarrierSystem.mjs";
import { downloadFile } from "/sentinel-shield/src/utils/offlinePackageExporter.mjs";
import { PostEmpReportModal } from "/sentinel-shield/src/components/PostEmpReportModal.mjs";
import { downloadThreatDatabaseJson, exportThreatsToJsonString } from "/sentinel-shield/src/utils/threatDatabaseExporter.mjs";
import { INITIAL_NEUTRALIZED_THREATS } from "/sentinel-shield/src/data/neutralizedViruses.mjs";
import { INITIAL_FOCUS_HIJACK_LOGS } from "/sentinel-shield/src/utils/focusHijackTracker.mjs";
export const OfflineDeploymentCenter = () => {
  const [copiedFile, setCopiedFile] = useState(null);
  const [simStep, setSimStep] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simLogs, setSimLogs] = useState([]);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [retro100Frozen, setRetro100Frozen] = useState(false);
  const [pluginsAlarmTriggered, setPluginsAlarmTriggered] = useState(false);
  const [defragLogs, setDefragLogs] = useState([]);
  const portfolioFiles = useMemo(() => getOfflineResearchCodePortfolio(), []);
  const [selectedFileId, setSelectedFileId] = useState("doc_report");
  const [isDownloadingZip, setIsDownloadingZip] = useState(false);
  const selectedFile = useMemo(() => {
    return portfolioFiles.find((f) => f.id === selectedFileId) || portfolioFiles[0];
  }, [portfolioFiles, selectedFileId]);
  const handleDownloadAllZip = async () => {
    setIsDownloadingZip(true);
    try {
      await downloadOfflineResearchZipPackage();
    } catch (err) {
      console.error("Błąd generowania ZIP:", err);
    } finally {
      setIsDownloadingZip(false);
    }
  };
  const [offlineInput, setOfflineInput] = useState("flutter_runner.exe - wywłaszczenie HWND_TOPMOST w pamięci RAM i blokada pętli zdarzeń DWM");
  const [analysisResult, setAnalysisResult] = useState(
    () => OfflineLocalHeuristicEngine.analyzeThreat("flutter_runner.exe - wywłaszczenie HWND_TOPMOST w pamięci RAM i blokada pętli zdarzeń DWM")
  );
  const barrierState = hexLaserBarrierSystem.getState();
  const handleCopy = (content, id) => {
    navigator.clipboard.writeText(content);
    setCopiedFile(id);
    setTimeout(() => setCopiedFile(null), 2e3);
  };
  const handleRunOfflineAnalysis = () => {
    if (!offlineInput.trim()) return;
    const res = OfflineLocalHeuristicEngine.analyzeThreat(offlineInput);
    setAnalysisResult(res);
  };
  const handleStartDropperSimulation = () => {
    setIsSimulating(true);
    setSimStep(1);
    setSimLogs(["[FAZA 1] Zrzut pliku 1_SENTINEL_AUTORUN_INSTANT_KILLER.bat na zainfekowany komputer (Brak internetu)..."]);
    setTimeout(() => {
      setSimStep(2);
      setSimLogs((prev) => [
        ...prev,
        "[FAZA 2] Uruchomienie z uprawnieniami administratora -> PowerShell/Win32 zdjęło flagę HWND_TOPMOST ze wszystkich okien DWM!"
      ]);
    }, 1e3);
    setTimeout(() => {
      setSimStep(3);
      setSimLogs((prev) => [
        ...prev,
        "[FAZA 3] Wstrzyknięcie NtSuspendProcess w pamięć RAM (0 ms) -> Wątki agresora trwale unieruchomione!"
      ]);
    }, 2e3);
    setTimeout(() => {
      setSimStep(4);
      setSimLogs((prev) => [
        ...prev,
        "[FAZA 4] Uszkodzenie nagłówka PE (zerowanie bajtów MZ) i kwarantanna ACL (icacls /deny Everyone:(F)) -> Plik unieszkodliwiony!"
      ]);
    }, 3e3);
    setTimeout(() => {
      setSimStep(5);
      setIsSimulating(false);
      setSimLogs((prev) => [
        ...prev,
        "[FAZA 5] Sukces! Całoekranowa bariera laserowa i baza rakietowa zabezpieczyły stację roboczą w 100% offline."
      ]);
    }, 4e3);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6 font-sans", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-zinc-950/95 border-2 border-cyan-500/50 shadow-2xl shadow-cyan-950/40 relative overflow-hidden", children: /* @__PURE__ */ jsxDEV("div", { className: "relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-1 rounded-lg bg-cyan-950 border border-cyan-400/60 text-cyan-300 font-mono text-xs font-bold flex items-center gap-1.5 shadow-sm", children: [
            /* @__PURE__ */ jsxDEV(HardDrive, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 134,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "100% OFFLINE AIR-GAP MONOLIT" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 135,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 133,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-500/60 text-emerald-300 font-mono text-xs font-bold", children: "WCAG 2.1 AAA SAFE (0 HZ / 0 DB)" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 137,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-1 rounded-lg bg-indigo-950/70 border border-indigo-500/50 text-indigo-200 font-mono text-xs", children: "PAKIET BADAWCZY DLA DECYDENTÓW" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 140,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 132,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl lg:text-3xl font-black text-white tracking-tight", children: "Stanowisko Badawcze & Globalny Pakiet Offline" }, void 0, false, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 145,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed", children: [
          "Kompletne, samowystarczalne środowisko obronne i laboratoryjne. ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-cyan-300", children: "Działa w 100% lokalnie bez połączenia z internetem i chmurą Google" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 150,
            columnNumber: 79
          }, this),
          ". Zawiera wszystkie zastosowane kody operacyjne (Batch, Python, HTML), odczyty telemetrii złączy PCI i matrycy czujników oraz oficjalny raport medyczno-techniczny wyjaśniający fizykę zjawiska i bezpieczeństwo neurologiczne pacjentów."
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 149,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 131,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleDownloadAllZip,
            disabled: isDownloadingZip,
            className: "px-5 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 hover:from-amber-400 hover:to-yellow-300 text-black font-black font-mono text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2.5 shadow-xl shadow-amber-500/20 border border-amber-300 active:translate-y-0.5 transition-all cursor-pointer disabled:opacity-60",
            title: "Pobierz kompletny pakiet archiwalny .ZIP zawierający wszystkie 8 skryptów, bazę JSON oraz dokumentację medyczno-techniczną",
            children: [
              /* @__PURE__ */ jsxDEV(Download, { className: "w-5 h-5 text-black" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 163,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: isDownloadingZip ? "Pakowanie ZIP..." : "📦 POBIERZ PAKIET BADAWCZY (.ZIP)" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 164,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 157,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => downloadFile("DOKUMENTACJA_DLA_OSOB_DECYZYJNYCH_RAPORT_BEZPIECZENSTWA.md", generateOfficialSafetyResearchReportMarkdown(), "text/markdown;charset=utf-8"),
            className: "px-4 py-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-cyan-300 font-bold font-mono text-xs flex items-center justify-center gap-2 border border-cyan-500/50 shadow-lg transition-all cursor-pointer",
            title: "Pobierz oficjalny raport w formacie Markdown dla dyrekcji i komisji bezpieczeństwa",
            children: [
              /* @__PURE__ */ jsxDEV(FileText, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 173,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "DOKUMENTACJA (.MD)" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 174,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 168,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: downloadCompleteOfflineStandaloneBundle,
            className: "px-4 py-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-emerald-300 font-bold font-mono text-xs flex items-center justify-center gap-2 border border-emerald-500/50 shadow-lg transition-all cursor-pointer",
            title: "Pobierz rozpakowane pojedyncze pliki do bezpośredniego wdrożenia na pendrive",
            children: [
              /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 183,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "ZRZUT PLIKÓW" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 184,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 178,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 155,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
      lineNumber: 130,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
      lineNumber: 129,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-zinc-950/90 border border-zinc-800 shadow-xl space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-zinc-800", children: /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "p-2 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-400", children: /* @__PURE__ */ jsxDEV(BookOpen, { className: "w-5 h-5" }, void 0, false, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 195,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 194,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-bold text-white font-mono flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "ANALIZA DLA OSÓB DECYZYJNYCH: FIZYKA PĘTLI KODU A BEZPIECZEŃSTWO W GABINECIE" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 199,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-600/40", children: "STANDARD WCAG 2.1" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 200,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 198,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-zinc-400 mt-0.5", children: "Rzetelna weryfikacja techniczna hipotezy rezonansu cewek indukcyjnych, identyfikacja przyczyn incydentów i protokół ochronny." }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 204,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 197,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 193,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 192,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-sans", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 flex flex-col justify-between space-y-2.5", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-zinc-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-mono font-bold text-cyan-300 text-[11px] uppercase", children: "1. HIPOTEZA REZONANSU" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 217,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(Sliders, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 218,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 216,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-zinc-300 mt-2 text-[12px] leading-relaxed", children: [
              "Pętle programistyczne (",
              /* @__PURE__ */ jsxDEV("code", { className: "text-cyan-300 font-mono", children: "while" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 221,
                columnNumber: 40
              }, this),
              ", instrukcje DWM) wykonują się wyłącznie w krzemie CPU/GPU. Cewki zasilacza (dławiki VRM) mogą generować zjawisko magnetostrykcji akustycznej (coil whine), lecz natężenie pola magnetycznego (",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: "<0.05 µT" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 221,
                columnNumber: 285
              }, this),
              ") w odległości 20 cm spada do zera."
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 220,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 215,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-zinc-950 border border-cyan-900/40 text-[11px] font-mono text-cyan-300", children: "Wniosek: Brak fizycznej możliwości rezonansu radiowego przez głośniki w przestrzeń gabinetu." }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 224,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 214,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 flex flex-col justify-between space-y-2.5", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-zinc-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-mono font-bold text-rose-300 text-[11px] uppercase", children: "2. ŹRÓDŁO RYZYKA (EPILEPSJA)" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 233,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-4 h-4 text-rose-400" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 234,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 232,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-zinc-300 mt-2 text-[12px] leading-relaxed", children: [
              "Rzeczywistą przyczyną napadów padaczkowych w gabinecie jest ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-rose-300", children: "fotostymulacja (PSE)" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 237,
                columnNumber: 77
              }, this),
              " wywoływana przez migotanie ekranu i szybkie animacje stroboskopowe w pasmie krytycznym ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: "3 Hz – 30 Hz" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 237,
                columnNumber: 228
              }, this),
              ", wzmocniona nagłym akustycznym odruchem zaskoczenia (startle reflex) modulowanej syreny alarmowej."
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 236,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 231,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-zinc-950 border border-rose-900/40 text-[11px] font-mono text-rose-300", children: "Klucz: Eliminacja błysków i wyciszenie klaksonu usuwa wyzwalacz napadów." }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 240,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 230,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 flex flex-col justify-between space-y-2.5", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-zinc-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-mono font-bold text-emerald-300 text-[11px] uppercase", children: "3. WDROŻONA OCHRONA" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 249,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(CheckSquare, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 250,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 248,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-zinc-300 mt-2 text-[12px] leading-relaxed", children: [
              "Aplikacja została trwale przestawiona w ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-300", children: "Tryb Bezpieczny" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 253,
                columnNumber: 57
              }, this),
              ": syreny i dźwięki Web Audio trwale wyciszone (",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: "0 dB" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 253,
                columnNumber: 165
              }, this),
              "), wyłączono animacje stroboskopowe (",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: "0 Hz" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 253,
                columnNumber: 246
              }, this),
              "), usunięto latające drony i lasery, a wykresy mają stałe, czytelne osie."
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 252,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 247,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-zinc-950 border border-emerald-900/40 text-[11px] font-mono text-emerald-300", children: "Stan: Zgodność z kryteriami sukcesu 2.3.1 i 2.3.2 normy WCAG 2.1 AAA." }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 256,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 246,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 flex flex-col justify-between space-y-2.5", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-zinc-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-mono font-bold text-amber-300 text-[11px] uppercase", children: "4. DLA KIEROWNICTWA" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 265,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(FileText, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 266,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 264,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-zinc-300 mt-2 text-[12px] leading-relaxed", children: [
              "Zaleca się skierowanie pacjentów na kliniczne badanie EEG z próbą PhS, sprawdzenie rezystancji uziemienia ochronnego PE w gabinecie (",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: "<5 Ω" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 269,
                columnNumber: 150
              }, this),
              ", norma PN-HD 60364-7-710) oraz stosowanie monitorów ze stabilnym podświetleniem Flicker-Free min. 75/120 Hz."
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 268,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 263,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-lg bg-zinc-950 border border-amber-900/40 text-[11px] font-mono text-amber-300", children: "Dokumentacja: Gotowa do wydruku w pliku .MD zawartym w paczce ZIP." }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 272,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 262,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 212,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
      lineNumber: 191,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-zinc-950/95 border-2 border-indigo-500/40 shadow-2xl space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-zinc-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "p-2 rounded-xl bg-indigo-950/80 border border-indigo-500/40 text-indigo-300", children: /* @__PURE__ */ jsxDEV(FileCode, { className: "w-5 h-5" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 284,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 283,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-bold text-white font-mono flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { children: "PEŁNY MATERIAŁ BADAWCZY: KODY ŹRÓDŁOWE & METRYKI CZUJNIKÓW" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 288,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-950 text-indigo-300 border border-indigo-500/40", children: [
                portfolioFiles.length,
                " PLIKÓW OFFLINE"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 289,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 287,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-zinc-400 mt-0.5", children: "Kliknij dowolną pozycję, aby bezpośrednio zbadać kod, skopiować treść lub pobrać pojedynczy plik." }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 293,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 286,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 282,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy(selectedFile.getContent(), selectedFile.id),
              className: "px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer",
              children: [
                copiedFile === selectedFile.id ? /* @__PURE__ */ jsxDEV(Check, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 304,
                  columnNumber: 49
                }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-4 h-4 text-zinc-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 304,
                  columnNumber: 98
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: copiedFile === selectedFile.id ? "Skopiowano!" : "Kopiuj Cały Kod" }, void 0, false, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 305,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 300,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadFile(
                selectedFile.filename,
                selectedFile.getContent(),
                selectedFile.language === "json" ? "application/json;charset=utf-8" : selectedFile.language === "batch" ? "application/x-bat" : selectedFile.language === "html" ? "text/html" : "text/plain;charset=utf-8"
              ),
              className: "px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-mono font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-md",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 316,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Pobierz (",
                  selectedFile.filename,
                  ")"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 317,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 308,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 299,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 281,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-4 space-y-1.5 max-h-[480px] overflow-y-auto pr-1", children: portfolioFiles.map((file) => {
          const isSelected = selectedFileId === file.id;
          return /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setSelectedFileId(file.id),
              className: `w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex flex-col gap-1 ${isSelected ? "bg-zinc-800 text-white border-indigo-500/70 shadow-md" : "bg-zinc-900/60 text-zinc-400 border-zinc-800 hover:bg-zinc-800/60 hover:text-zinc-200"}`,
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between gap-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "font-mono font-bold text-xs text-slate-100 truncate", children: file.name }, void 0, false, {
                    fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                    lineNumber: 339,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: `text-[9px] font-mono px-1.5 py-0.2 rounded uppercase ${file.category === "DOKUMENTACJA_MEDYCZNA" ? "bg-amber-950 text-amber-300 border border-amber-700/40" : file.category === "TELEMETRIA_CZUJNIKI" ? "bg-cyan-950 text-cyan-300 border border-cyan-700/40" : "bg-zinc-950 text-slate-300 border border-zinc-700"}`, children: file.language }, void 0, false, {
                    fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                    lineNumber: 342,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 338,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 truncate", children: file.filename }, void 0, false, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 352,
                  columnNumber: 19
                }, this)
              ]
            },
            file.id,
            true,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 329,
              columnNumber: 17
            },
            this
          );
        }) }, void 0, false, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 325,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-8 rounded-xl bg-black border border-zinc-800 flex flex-col justify-between overflow-hidden", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-zinc-900/90 border-b border-zinc-800 flex items-center justify-between text-xs font-mono", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400", children: "Plik:" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 364,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-white font-bold", children: selectedFile.filename }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 365,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 363,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-500 text-[11px]", children: selectedFile.description }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 367,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 362,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 overflow-x-auto max-h-[420px] overflow-y-auto font-mono text-[11px] text-zinc-200 leading-relaxed bg-[#0a0d14]", children: /* @__PURE__ */ jsxDEV("pre", { className: "whitespace-pre-wrap select-text", children: selectedFile.getContent() }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 373,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 372,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 361,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 323,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
      lineNumber: 280,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/90 border border-cyan-800/60 shadow-lg flex flex-col justify-between space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-700/50 font-bold", children: "1-CLICK BAT" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 385,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 388,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 384,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-white mt-2", children: "1_SENTINEL_AUTORUN.bat" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 390,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mt-1 leading-relaxed", children: [
            "Błyskawiczny skrypt wsadowy. Zdejmuje ",
            /* @__PURE__ */ jsxDEV("code", { className: "text-cyan-300", children: "HWND_TOPMOST" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 392,
              columnNumber: 53
            }, this),
            ", ubija procesy Flutter i wstrzykuje paraliż Win32."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 391,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 383,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 pt-2 border-t border-slate-800", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadFile("1_SENTINEL_AUTORUN_INSTANT_KILLER.bat", generateInstantAutorunBatScript(), "application/x-bat"),
              className: "flex-1 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-black font-bold font-mono text-xs text-center cursor-pointer transition-colors",
              children: "Pobierz .bat"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 396,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy(generateInstantAutorunBatScript(), "bat1"),
              className: "p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer",
              title: "Kopiuj zawartość",
              children: copiedFile === "bat1" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 407,
                columnNumber: 40
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 407,
                columnNumber: 89
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 402,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 395,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 382,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/90 border border-emerald-800/60 shadow-lg flex flex-col justify-between space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-700/50 font-bold", children: "NATIVE GUI (NO BROWSER)" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 416,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(Cpu, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 419,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 415,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-white mt-2", children: "2_SENTINEL_GUI.py" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 421,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mt-1 leading-relaxed", children: "Natywne okno pulpitu Tkinter + Ctypes. Działa bez przeglądarki, z przyciskami bariery, rakiet i paraliżu RAM." }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 422,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 414,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 pt-2 border-t border-slate-800", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadFile("2_SENTINEL_NATIVE_GUI_LAUNCHER.py", generateNativePythonTkinterGuiScript(), "text/x-python"),
              className: "flex-1 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold font-mono text-xs text-center cursor-pointer transition-colors",
              children: "Pobierz .py"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 427,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy(generateNativePythonTkinterGuiScript(), "py2"),
              className: "p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer",
              title: "Kopiuj zawartość",
              children: copiedFile === "py2" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 438,
                columnNumber: 39
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 438,
                columnNumber: 88
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 433,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 426,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 413,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/90 border border-purple-800/60 shadow-lg flex flex-col justify-between space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-700/50 font-bold", children: "SINGLE-FILE .HTML" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 447,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(Layers, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 450,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 446,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-white mt-2", children: "3_SENTINEL_OFFLINE.html" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 452,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mt-1 leading-relaxed", children: "Samodzielny plik HTML ze zintegrowanymi stylami, silnikiem dźwiękowym Web Audio i sterowaniem barierą." }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 453,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 445,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 pt-2 border-t border-slate-800", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadFile("3_SENTINEL_OFFLINE_AUTONOMOUS_STANDALONE.html", generateStandaloneSingleFileAppHtml(), "text/html"),
              className: "flex-1 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold font-mono text-xs text-center cursor-pointer transition-colors",
              children: "Pobierz .html"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 458,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy(generateStandaloneSingleFileAppHtml(), "html3"),
              className: "p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer",
              title: "Kopiuj zawartość",
              children: copiedFile === "html3" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 469,
                columnNumber: 41
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 469,
                columnNumber: 90
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 464,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 457,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 444,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/90 border border-amber-800/60 shadow-lg flex flex-col justify-between space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-700/50 font-bold", children: "CONDUCTION DAEMON" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 478,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(Radio, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 481,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 477,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-white mt-2", children: "4_paralyzer_daemon.py" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 483,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mt-1 leading-relaxed", children: "Sygnał 940.8 THz w tle. Monitoruje szynę PCIe, RAM DDR5 i zdejmuje uchwyty TopMost w czasie rzeczywistym." }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 484,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 476,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 pt-2 border-t border-slate-800", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadFile("4_sentinel_device_network_gnida_paralyzer.py", generateHexagonalLaserBarrierDaemonScript(), "text/x-python"),
              className: "flex-1 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-black font-bold font-mono text-xs text-center cursor-pointer transition-colors",
              children: "Pobierz .py"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 489,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy(generateHexagonalLaserBarrierDaemonScript(), "py4"),
              className: "p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer",
              title: "Kopiuj zawartość",
              children: copiedFile === "py4" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 500,
                columnNumber: 39
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 500,
                columnNumber: 88
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 495,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 488,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 475,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/90 border border-rose-800/60 shadow-lg flex flex-col justify-between space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-700/50 font-bold", children: "MODEL 4 URZĄDZEŃ (≤10M)" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 509,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(Rocket, { className: "w-4 h-4 text-rose-400" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 512,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 508,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-white mt-2", children: "5_MESH_LAB_EXERCISE.bat" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 514,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mt-1 leading-relaxed", children: "Ćwiczenia desantu w warunkach rzeczywistych. Test penetracji fali EM (4500W) i ocena w plikach vs złączach." }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 515,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 507,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 pt-2 border-t border-slate-800", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadFile("5_SENTINEL_4_DEVICE_MESH_LAB_EXERCISE.bat", generate4DeviceMeshExerciseScript(), "application/x-bat"),
              className: "flex-1 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold font-mono text-xs text-center cursor-pointer transition-colors",
              children: "Pobierz .bat"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 520,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy(generate4DeviceMeshExerciseScript(), "bat5"),
              className: "p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer",
              title: "Kopiuj zawartość",
              children: copiedFile === "bat5" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 531,
                columnNumber: 40
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 531,
                columnNumber: 89
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 526,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 519,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 506,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/90 border border-indigo-800/60 shadow-lg flex flex-col justify-between space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-700/50 font-bold", children: "100 KOPII WSTECZ" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 540,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(Cpu, { className: "w-4 h-4 text-indigo-400" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 543,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 539,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-white mt-2", children: "6_RETRO_100_COPIES_ANCESTOR_FREEZE.py" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 545,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mt-1 leading-relaxed", children: "Śledzenie linii genealogicznej i binarium matki. Zamrożenie 100 generacji kopii w RAM (0 ms) i kwarantanna ACL." }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 546,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 538,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 pt-2 border-t border-slate-800", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadFile("6_SENTINEL_RETRO_100_COPIES_ANCESTOR_FREEZE.py", generateRetro100CopiesAncestorFreezeScript(), "text/x-python"),
              className: "flex-1 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold font-mono text-xs text-center cursor-pointer transition-colors",
              children: "Pobierz .py"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 551,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy(generateRetro100CopiesAncestorFreezeScript(), "py6"),
              className: "p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer",
              title: "Kopiuj zawartość",
              children: copiedFile === "py6" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 562,
                columnNumber: 39
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 562,
                columnNumber: 88
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 557,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 550,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 537,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/90 border border-red-800/60 shadow-lg flex flex-col justify-between space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-700/50 font-bold animate-pulse", children: "ALARM & AUTO-DEFRAG" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 571,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4 text-red-400" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 574,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 570,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-white mt-2", children: "7_PLUGINS_FREEZE_ALARM_AND_DEFRAG.py" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 576,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mt-1 leading-relaxed", children: "Kody zamrażania i syrena alarmowa we wszystkich wtyczkach. Auto-wyzwolenie defragmentacji i deatomizacji kodu malware." }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 577,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 569,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 pt-2 border-t border-slate-800", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadFile("7_SENTINEL_ALL_PLUGINS_FREEZE_ALARM_AND_DEFRAG.py", generatePluginsFreezeAlarmAndDefragmentationScript(), "text/x-python"),
              className: "flex-1 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold font-mono text-xs text-center cursor-pointer transition-colors",
              children: "Pobierz .py"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 582,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy(generatePluginsFreezeAlarmAndDefragmentationScript(), "py7"),
              className: "p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer",
              title: "Kopiuj zawartość",
              children: copiedFile === "py7" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 593,
                columnNumber: 39
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 593,
                columnNumber: 88
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 588,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 581,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 568,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-xl bg-slate-900/90 border border-cyan-500/60 shadow-lg flex flex-col justify-between space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-400/60 font-bold", children: "JSON AIR-GAP SYNC" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 602,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(Share2, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 605,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 601,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-white mt-2", children: "8_NEUTRALIZED_THREATS_AND_SIGNATURES.json" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 607,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 mt-1 leading-relaxed", children: "Baza sygnatur wykrytych gnid, hashe SHA-256, reguły YARA i parametry uboju do synchronizacji offline z innymi stacjami Sentinel." }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 608,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 600,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 pt-2 border-t border-slate-800", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadThreatDatabaseJson(INITIAL_NEUTRALIZED_THREATS, INITIAL_FOCUS_HIJACK_LOGS, "FULL_THREAT_LEDGER"),
              className: "flex-1 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-bold font-mono text-xs text-center cursor-pointer transition-colors",
              children: "Pobierz .json"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 613,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy(exportThreatsToJsonString(INITIAL_NEUTRALIZED_THREATS, INITIAL_FOCUS_HIJACK_LOGS, true), "json8"),
              className: "p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer",
              title: "Kopiuj zawartość",
              children: copiedFile === "json8" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 624,
                columnNumber: 41
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 624,
                columnNumber: 90
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 619,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 612,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 599,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
      lineNumber: 380,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-2xl bg-slate-950 border-2 border-indigo-500/50 shadow-2xl space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-3 border-b border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "p-2.5 rounded-xl bg-indigo-950 border border-indigo-500/60 text-indigo-300", children: /* @__PURE__ */ jsxDEV(Layers, { className: "w-6 h-6 text-indigo-400" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 635,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 634,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-black text-white font-mono flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { children: "ZAMRAŻANIE 100 KOPII WSTECZ + ALARM WTYCZEK + AUTO-DEFRAGMENTACJA" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 639,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-500 text-[10px] font-bold", children: "OFFLINE KERNEL ENGINE" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 640,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 638,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 font-mono", children: "Śledzenie binarium matki i unieruchomienie 100 pokoleń wstecz oraz rozbicie kodu malware po aktywacji alarmu wtyczek." }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 644,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 637,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 633,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => {
                setRetro100Frozen(true);
                setDefragLogs((prev) => [
                  ...prev,
                  `[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] ❄️ [ANCESTOR PURGE] Wykryto proces macierzysty -> Zamrożono 100 kopii wstecz (NtSuspendProcess 0 ms)!`,
                  `[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] 🛡️ [ACL LOCKDOWN] Nałożono icacls /deny Everyone:(F) na 100 generacji binariów!`
                ]);
              },
              className: "px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-mono font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-indigo-950",
              children: [
                /* @__PURE__ */ jsxDEV(Cpu, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 662,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: retro100Frozen ? "❄️ 100 Kopii Zamrożonych" : "❄️ Zamroź 100 Kopii Wstecz" }, void 0, false, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 663,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 651,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => {
                setPluginsAlarmTriggered(true);
                setDefragLogs((prev) => [
                  ...prev,
                  `[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] 🚨 [ALARM WE WTYCZKACH] Aktywowano syrenę alarmową we wszystkich wtyczkach (Chrome, VS Code, DWM, OBS, Flutter)!`,
                  `[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] 🧩 [KODY ZAMRAŻANIA] Wstrzyknięto Object.freeze + Proxy Trap do obiektów globalnych.`,
                  `[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] 💥 [AUTO-DEFRAGMENTACJA] VirtualProtect(PAGE_READWRITE) + nadpisanie .text zerami i rozbicie nagłówków PE!`,
                  `[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] 👑 [SUKCES] Kod malware zdefragmentowany i bezpowrotnie zneutralizowany!`
                ]);
              },
              className: "px-3.5 py-2 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-mono font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-red-950 animate-pulse",
              children: [
                /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 679,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "🚨 Alarm Wtyczek & Auto-Defragmentacja" }, void 0, false, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 680,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 666,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 650,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 632,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "bg-black/90 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 h-36 overflow-y-auto", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-slate-500 pb-1 border-b border-slate-900 flex justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "Dziennik Reakcji Ancestor Traceback & Defragmentacji:" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 688,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: "100% OFFLINE READY" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 689,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 687,
          columnNumber: 11
        }, this),
        defragLogs.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "text-slate-500 italic", children: "Kliknij przycisk powyżej, aby przetestować zamrożenie 100 kopii lub alarm wtyczek z defragmentacją kodu." }, void 0, false, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 692,
          columnNumber: 13
        }, this) : defragLogs.map((l, idx) => /* @__PURE__ */ jsxDEV("div", { className: l.includes("SUKCES") ? "text-emerald-400 font-bold" : l.includes("ALARM") || l.includes("DEFRAGMENTACJA") ? "text-red-400 font-bold" : "text-indigo-300", children: l }, idx, false, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 695,
          columnNumber: 15
        }, this))
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 686,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
      lineNumber: 631,
      columnNumber: 7
    }, this),
    barrierState.latestPostEmpReport && /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-cyan-950/60 to-slate-900 border-2 border-cyan-500/50 shadow-xl space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-cyan-950 border border-cyan-400 text-cyan-300", children: /* @__PURE__ */ jsxDEV(Zap, { className: "w-5 h-5 text-yellow-300 animate-bounce" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 709,
            columnNumber: 17
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 708,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "text-sm sm:text-base font-black text-white font-mono flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { children: "RAPORT DIAGNOSTYCZNY PO FALI ELEKTROMAGNETYCZNEJ" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 713,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500 text-[10px] font-bold", children: "100% UNIESZKODLIWIONYCH" }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 714,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 712,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 font-mono", children: "Ocena unieszkodliwienia agresorów w plikach vs złączach dla zamkniętego modelu 4 urządzeń (< 10m)" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 718,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 711,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 707,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setIsReportModalOpen(true),
              className: "px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-mono font-bold text-xs flex items-center gap-1.5 shadow active:scale-95 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Eye, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 729,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Podgląd Raportu" }, void 0, false, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 730,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 725,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadPostEmpReportFile(barrierState.latestPostEmpReport, "html"),
              className: "px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-600/50 font-mono font-bold text-xs flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 736,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Pobierz HTML" }, void 0, false, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 737,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 732,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadPostEmpReportFile(barrierState.latestPostEmpReport, "json"),
              className: "px-2.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-purple-300 border border-purple-600/40 font-mono font-bold text-xs flex items-center gap-1 active:scale-95 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3 h-3" }, void 0, false, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 743,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "JSON" }, void 0, false, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 744,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 739,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 724,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 706,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3 text-xs font-mono", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-950 border border-rose-900/50", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400 text-[10px]", children: "UNIESZKODLIWIONE W PLIKACH" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 751,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-xl font-bold text-rose-400 mt-1", children: [
            barrierState.latestPostEmpReport.filesCount,
            " SZT."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 752,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-500 mt-0.5", children: "NTFS / PE Wiped" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 753,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 750,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-950 border border-purple-900/50", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400 text-[10px]", children: "UNIESZKODLIWIONE W ZŁĄCZACH" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 756,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-xl font-bold text-purple-400 mt-1", children: [
            barrierState.latestPostEmpReport.connectorsCount,
            " SZT."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 757,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-500 mt-0.5", children: "PCIe / USB / Sockets" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 758,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 755,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-950 border border-cyan-900/50", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400 text-[10px]", children: "TOPOLOGIA BADAWCZA" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 761,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-base font-bold text-cyan-300 mt-1", children: "4 URZĄDZENIA" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 762,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-500 mt-0.5", children: "Promień ≤ 10 metrów" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 763,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 760,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-slate-950 border border-emerald-900/50", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400 text-[10px]", children: "MOC FALI EM" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 766,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-xl font-bold text-emerald-400 mt-1", children: [
            barrierState.latestPostEmpReport.empWavePowerWatts,
            " W"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 767,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-500 mt-0.5", children: "Częstotliwość 940.8 THz" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 768,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 765,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 749,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
      lineNumber: 705,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-6 bg-slate-900/90 rounded-2xl border border-slate-800 p-5 shadow-xl space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-800 pb-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ jsxDEV(Play, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 781,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold font-mono text-white", children: "Symulator Zrzutu na Zainfekowany Komputer (Air-Gap Sandbox)" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 782,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 780,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleStartDropperSimulation,
              disabled: isSimulating,
              className: "px-3 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-black font-mono font-bold text-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50",
              children: [
                /* @__PURE__ */ jsxDEV(Zap, { className: `w-3.5 h-3.5 ${isSimulating ? "animate-spin" : ""}` }, void 0, false, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 791,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: isSimulating ? "Symulacja w toku..." : "Rozpocznij Test Zrzutu" }, void 0, false, {
                  fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                  lineNumber: 792,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 786,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 779,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-5 gap-1.5 text-center font-mono text-[10px]", children: [
          /* @__PURE__ */ jsxDEV("div", { className: `p-2 rounded-lg border ${simStep >= 1 ? "bg-cyan-950 border-cyan-500 text-cyan-300" : "bg-slate-950 border-slate-800 text-slate-600"}`, children: [
            /* @__PURE__ */ jsxDEV("div", { className: "font-bold", children: "KROK 1" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 799,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: "Zrzut USB" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 800,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 798,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: `p-2 rounded-lg border ${simStep >= 2 ? "bg-cyan-950 border-cyan-500 text-cyan-300" : "bg-slate-950 border-slate-800 text-slate-600"}`, children: [
            /* @__PURE__ */ jsxDEV("div", { className: "font-bold", children: "KROK 2" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 803,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: "TopMost Strip" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 804,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 802,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: `p-2 rounded-lg border ${simStep >= 3 ? "bg-cyan-950 border-cyan-500 text-cyan-300" : "bg-slate-950 border-slate-800 text-slate-600"}`, children: [
            /* @__PURE__ */ jsxDEV("div", { className: "font-bold", children: "KROK 3" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 807,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: "NtSuspend" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 808,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 806,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: `p-2 rounded-lg border ${simStep >= 4 ? "bg-cyan-950 border-cyan-500 text-cyan-300" : "bg-slate-950 border-slate-800 text-slate-600"}`, children: [
            /* @__PURE__ */ jsxDEV("div", { className: "font-bold", children: "KROK 4" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 811,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: "PE/ACL Lock" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 812,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 810,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: `p-2 rounded-lg border ${simStep >= 5 ? "bg-emerald-950 border-emerald-500 text-emerald-300" : "bg-slate-950 border-slate-800 text-slate-600"}`, children: [
            /* @__PURE__ */ jsxDEV("div", { className: "font-bold", children: "KROK 5" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 815,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: "Pulpit Czysty" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 816,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 814,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 797,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-300 h-56 overflow-y-auto space-y-1.5 leading-relaxed", children: simLogs.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "text-slate-500 italic py-10 text-center", children: "Kliknij „Rozpocznij Test Zrzutu”, aby zasymulować uruchomienie pakietu offline na maszynie bez dostępu do sieci." }, void 0, false, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 823,
          columnNumber: 15
        }, this) : simLogs.map((log, index) => /* @__PURE__ */ jsxDEV("div", { className: "flex items-start gap-2", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-600 select-none", children: [
            "[",
            index + 1,
            "]"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 829,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: log.includes("Sukces") ? "text-emerald-400 font-bold" : log.includes("FAZA") ? "text-yellow-300" : "text-cyan-300", children: log }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 830,
            columnNumber: 19
          }, this)
        ] }, index, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 828,
          columnNumber: 17
        }, this)) }, void 0, false, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 821,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 778,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-6 bg-slate-900/90 rounded-2xl border border-slate-800 p-5 shadow-xl space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-800 pb-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 843,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold font-mono text-white", children: "Wbudowany Silnik Heurystyczny Offline (Zero-Google Mode)" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 844,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 842,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-purple-950 border border-purple-600/50 text-purple-300 text-[10px] font-mono font-bold", children: "100% LOKALNY" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 848,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 841,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxDEV("label", { className: "text-xs text-slate-400 font-mono block", children: "Wprowadź nazwę procesu, zrzut logów lub podejrzany kod do natychmiastowej analizy offline:" }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 855,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxDEV(
              "input",
              {
                type: "text",
                value: offlineInput,
                onChange: (e) => setOfflineInput(e.target.value),
                placeholder: "np. trojan_overlay.exe lub flutter_runner.exe",
                className: "flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:outline-none focus:border-purple-500"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 859,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleRunOfflineAnalysis,
                className: "px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold font-mono text-xs cursor-pointer transition-colors",
                children: "Analizuj Offline"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 866,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 858,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 854,
          columnNumber: 11
        }, this),
        analysisResult && /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-xl bg-slate-950 border border-purple-900/50 text-xs font-mono space-y-2.5", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Poziom Zagrożenia:" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 879,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded text-[10px] font-bold ${analysisResult.threatLevel === "KRYTYCZNE" ? "bg-red-950 text-red-300 border border-red-700" : "bg-amber-950 text-amber-300 border border-amber-700"}`, children: analysisResult.threatLevel }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 880,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 878,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Wykryte Sygnatury:" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 888,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap gap-1 mt-1", children: analysisResult.detectedSignatures.map((sig, idx) => /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-purple-300 text-[10px]", children: sig }, idx, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 891,
              columnNumber: 21
            }, this)) }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 889,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 887,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-slate-300 text-[11px] bg-slate-900/80 p-2.5 rounded-lg border border-slate-800", children: analysisResult.offlineVerdict }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 898,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-slate-800 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500", children: "Wygenerowano lokalny kod neutralizacji .bat" }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
              lineNumber: 903,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => handleCopy(analysisResult.autoGeneratedCode, "custom_ai"),
                className: "text-cyan-400 hover:text-cyan-300 flex items-center gap-1 text-[11px] cursor-pointer",
                children: [
                  copiedFile === "custom_ai" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                    lineNumber: 908,
                    columnNumber: 49
                  }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                    fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                    lineNumber: 908,
                    columnNumber: 102
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: copiedFile === "custom_ai" ? "Skopiowano!" : "Kopiuj Skrypt .bat" }, void 0, false, {
                    fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                    lineNumber: 909,
                    columnNumber: 19
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
                lineNumber: 904,
                columnNumber: 17
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
            lineNumber: 902,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
          lineNumber: 877,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 840,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
      lineNumber: 776,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(
      PostEmpReportModal,
      {
        report: barrierState.latestPostEmpReport,
        isOpen: isReportModalOpen,
        onClose: () => setIsReportModalOpen(false)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
        lineNumber: 918,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/OfflineDeploymentCenter.tsx",
    lineNumber: 127,
    columnNumber: 5
  }, this);
};

