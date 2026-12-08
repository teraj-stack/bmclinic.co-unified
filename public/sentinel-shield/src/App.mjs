import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const React = __vite__cjsImport1_react.__esModule ? __vite__cjsImport1_react.default : __vite__cjsImport1_react; const useState = __vite__cjsImport1_react["useState"];
import { Navbar } from "/sentinel-shield/src/components/Navbar.mjs";
import { EmergencyBanner } from "/sentinel-shield/src/components/EmergencyBanner.mjs";
import { ScriptsLibrary } from "/sentinel-shield/src/components/ScriptsLibrary.mjs";
import { ScriptGenerator } from "/sentinel-shield/src/components/ScriptGenerator.mjs";
import { InteractiveSimulator } from "/sentinel-shield/src/components/InteractiveSimulator.mjs";
import { ProcessWatchdog } from "/sentinel-shield/src/components/ProcessWatchdog.mjs";
import { ForensicsGuide } from "/sentinel-shield/src/components/ForensicsGuide.mjs";
import { AIAssistant } from "/sentinel-shield/src/components/AIAssistant.mjs";
import { PanicButton } from "/sentinel-shield/src/components/PanicButton.mjs";
import { GeminiHunter } from "/sentinel-shield/src/components/GeminiHunter.mjs";
import { NeutralizedThreatsLedger } from "/sentinel-shield/src/components/NeutralizedThreatsLedger.mjs";
import { SelfHealingCenter } from "/sentinel-shield/src/components/SelfHealingCenter.mjs";
import { MilitaryRadarScanner } from "/sentinel-shield/src/components/MilitaryRadarScanner.mjs";
import { HexagonalLaserBarrierMatrix } from "/sentinel-shield/src/components/HexagonalLaserBarrierMatrix.mjs";
import { BrowserViewportLaserShield } from "/sentinel-shield/src/components/BrowserViewportLaserShield.mjs";
import { OfflineDeploymentCenter } from "/sentinel-shield/src/components/OfflineDeploymentCenter.mjs";
import { BaseRedAlertOverlay } from "/sentinel-shield/src/components/BaseRedAlertOverlay.mjs";
import { DroneInterAppPatrolOverlay } from "/sentinel-shield/src/components/DroneInterAppPatrolOverlay.mjs";
import { KittenDronesOverlay } from "/sentinel-shield/src/components/KittenDronesOverlay.mjs";
import { LoadingPage } from "/sentinel-shield/src/components/LoadingPage.mjs";
import { MobileTacticalDesantArea } from "/sentinel-shield/src/components/MobileTacticalDesantArea.mjs";
import { PanicCenterView } from "/sentinel-shield/src/components/PanicCenterView.mjs";
import { FreezeAllPluginModule } from "/sentinel-shield/src/components/FreezeAllPluginModule.mjs";
import { PciHardwareTelemetryMonitor } from "/sentinel-shield/src/components/PciHardwareTelemetryMonitor.mjs";
import { StressTestHarness } from "/sentinel-shield/src/components/StressTestHarness.mjs";
import { SystemImmunizationPanel } from "/sentinel-shield/src/components/SystemImmunizationPanel.mjs";
import { TacticalWarRoomHoloTable } from "/sentinel-shield/src/components/TacticalWarRoomHoloTable.mjs";
import { ErrorBoundary } from "/sentinel-shield/src/components/ErrorBoundary.mjs";
import { LocalNetworkRadarScanner } from "/sentinel-shield/src/components/LocalNetworkRadarScanner.mjs";
import { WifiBluetoothRfHealthAnalyzer } from "/sentinel-shield/src/components/WifiBluetoothRfHealthAnalyzer.mjs";
import { UnifiedCreativeHubModule } from "/sentinel-shield/src/components/UnifiedCreativeHubModule.mjs";

import { INITIAL_NEUTRALIZED_THREATS } from "/sentinel-shield/src/data/neutralizedViruses.mjs";
import { safeStorage } from "/sentinel-shield/src/utils/selfRepairSystem.mjs";
import { Shield, AlertOctagon, CheckCircle2, Activity, Radio, Zap, ShieldCheck, HardDrive, Navigation, Smartphone, Disc } from "/sentinel-shield/vendor/lucide-react.js";
import { slipperyEngine } from "/sentinel-shield/src/utils/slipperyButtonsEngine.mjs";
export default function App() {
  const [activeTab, setActiveTab] = useState("loading");
  const [selectedOS, setSelectedOS] = useState("windows");
  const [theme, setTheme] = useState("cyber");
  const [threats] = useState(() => {
    const custom = safeStorage.get("sentinel_custom_threats", []);
    return [...INITIAL_NEUTRALIZED_THREATS, ...custom];
  });
  React.useEffect(() => {
    slipperyEngine.initialize();
  }, []);
  const isMinimal = activeTab === "loading";
  const themeClasses = {
    cyber: "bg-[#060907] text-slate-100 selection:bg-amber-500/30 selection:text-amber-200",
    stealth: "bg-[#05070a] text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-200",
    tactical: "bg-[#0a0d14] text-slate-100 selection:bg-rose-500/30 selection:text-rose-200"
  }[theme];
  return /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Root Application Container", children: /* @__PURE__ */ jsxDEV("div", { className: `min-h-screen ${themeClasses} flex flex-col font-sans transition-colors duration-300 relative`, children: [
    /* @__PURE__ */ jsxDEV(BaseRedAlertOverlay, { onNavigateToTab: (t) => setActiveTab(t) }, void 0, false, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 66,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(
      DroneInterAppPatrolOverlay,
      {
        isMinimalLoadingMode: isMinimal,
        onNavigateToTab: (t) => setActiveTab(t)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 69,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV(
      KittenDronesOverlay,
      {
        isMinimalLoadingMode: isMinimal,
        onNavigateToTab: (t) => setActiveTab(t)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 75,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV(
      BrowserViewportLaserShield,
      {
        isMinimalLoadingMode: isMinimal,
        onNavigateToTab: (t) => setActiveTab(t)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 81,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV(
      Navbar,
      {
        activeTab,
        setActiveTab,
        selectedOS,
        setSelectedOS,
        theme,
        setTheme
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 87,
        columnNumber: 9
      },
      this
    ),
    !isMinimal && /* @__PURE__ */ jsxDEV(EmergencyBanner, {}, void 0, false, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 97,
      columnNumber: 24
    }, this),
    !isMinimal && /* @__PURE__ */ jsxDEV("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-2 w-full", children: /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-800/80", children: [
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("h1", { className: "text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-white flex items-center gap-2.5", children: /* @__PURE__ */ jsxDEV("span", { children: "Sentinel Anti-Malware & Overlay Decapitation Studio" }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 105,
          columnNumber: 19
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 104,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-400 mt-1 max-w-4xl", children: [
          "Pancerne środowisko do detekcji, polowania z wykorzystaniem Gemini AI, natychmiastowej aktywacji ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-cyan-400", children: "laserowej bariery heksagonalnej chroniącej unit aplikacji" }, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 108,
            columnNumber: 116
          }, this),
          ", trwałego unieruchamiania w RAM (",
          /* @__PURE__ */ jsxDEV("code", { className: "text-purple-400 font-mono", children: "NtSuspendProcess" }, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 108,
            columnNumber: 250
          }, this),
          ") oraz samonaprawy."
        ] }, void 0, true, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 107,
          columnNumber: 17
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 103,
        columnNumber: 15
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("immunization"),
            className: "px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-emerald-500/50 text-emerald-300 text-xs font-mono font-medium flex items-center gap-2 shadow-lg transition-all cursor-pointer",
            title: "Otwórz moduł Immunizacji Systemu (Windows GPO / Firewall / IFEO Registry Traps)",
            children: [
              /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 118,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Immunizacja GPO/IFEO" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 119,
                columnNumber: 19
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 113,
            columnNumber: 17
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("pci"),
            className: "px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-indigo-500/40 text-indigo-300 text-xs font-mono font-medium flex items-center gap-2 shadow-lg transition-all cursor-pointer",
            title: "Otwórz systemy parametrów fal EM, znoszenia rezonansu, wykres wpływu na móżdżek i wtyczkę wymiarów Dashboard",
            children: [
              /* @__PURE__ */ jsxDEV(Activity, { className: "w-3.5 h-3.5 text-indigo-400" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 127,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Fale EM, Móżdżek & Wtyczka Dashboard" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 128,
                columnNumber: 19
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 122,
            columnNumber: 17
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("holotable"),
            className: "px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-cyan-500/50 text-cyan-300 text-xs font-mono font-medium flex items-center gap-2 shadow-lg transition-all cursor-pointer animate-pulse",
            title: "Stół Konferencyjny Dowództwa z Przezroczystymi Ekranami Hologramowymi",
            children: [
              /* @__PURE__ */ jsxDEV(Disc, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 136,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Stół Hologramowy (War Room)" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 137,
                columnNumber: 19
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 131,
            columnNumber: 17
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("mobile"),
            className: "px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 hover:from-emerald-900 hover:to-slate-800 border border-emerald-400/70 text-emerald-300 text-xs font-mono font-medium flex items-center gap-2 shadow-lg shadow-emerald-950/60 transition-all cursor-pointer",
            title: "Otwórz moduł Desantu G.R.O.M. (20-sekundowa akcja z pulsującym czerwonym światłem i pogodnym rozjaśnieniem)",
            children: [
              /* @__PURE__ */ jsxDEV(Smartphone, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 145,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "⚡ Desant G.R.O.M. (20s)" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 146,
                columnNumber: 19
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 140,
            columnNumber: 17
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("loading"),
            className: "px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-amber-500/40 text-amber-300 text-xs font-mono font-medium flex items-center gap-2 shadow-lg transition-all cursor-pointer",
            title: "Przejdź do dedykowanego widoku Tarczy Laserowej & Gotowości Bojowej",
            children: [
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-amber-400" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 154,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Widok Tarczy Laserowej" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 155,
                columnNumber: 19
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 149,
            columnNumber: 17
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("panic"),
            className: "px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-rose-500/40 text-rose-300 text-xs font-mono font-medium flex items-center gap-2 shadow-lg transition-all cursor-pointer",
            title: "Otwórz pełną podstronę Panic Button (Multi-OS Emergency Freeze)",
            children: [
              /* @__PURE__ */ jsxDEV(AlertOctagon, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 163,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Panic Button" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 164,
                columnNumber: 19
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 158,
            columnNumber: 17
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("healing"),
            className: "px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-indigo-500/40 text-indigo-300 text-xs font-mono font-medium flex items-center gap-2 shadow-lg transition-all cursor-pointer",
            title: "Eskadra 20 Dronów Patrolujących & Robot Strażnik",
            children: [
              /* @__PURE__ */ jsxDEV(Navigation, { className: "w-3.5 h-3.5 text-indigo-400" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 172,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Drony & Strażnik" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 173,
                columnNumber: 19
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 167,
            columnNumber: 17
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("offline"),
            className: "px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-medium flex items-center gap-2 shadow-lg transition-all cursor-pointer",
            title: "Stanowisko Zrzutu Offline (Zero-Install / Zero-Google)",
            children: [
              /* @__PURE__ */ jsxDEV(HardDrive, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 181,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Zrzut Offline" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 182,
                columnNumber: 19
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 176,
            columnNumber: 17
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("radar"),
            className: "px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-slate-300 hover:text-white text-xs font-mono font-medium flex items-center gap-2 transition-all cursor-pointer",
            children: [
              /* @__PURE__ */ jsxDEV(Radio, { className: "w-3.5 h-3.5 text-slate-400" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 189,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Radar & I/O" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 190,
                columnNumber: 19
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 185,
            columnNumber: 17
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 112,
        columnNumber: 15
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 102,
      columnNumber: 13
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 101,
      columnNumber: 11
    }, this),
    /* @__PURE__ */ jsxDEV("main", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full", children: [
      activeTab === "loading" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Dedykowany Ekran Gotowości Bojowej & Wizualizacja Tarczy Laserowej", children: /* @__PURE__ */ jsxDEV(
        LoadingPage,
        {
          onEnterFullStudio: () => setActiveTab("barrier"),
          onNavigateToTab: (tab) => setActiveTab(tab)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 201,
          columnNumber: 15
        },
        this
      ) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 200,
        columnNumber: 13
      }, this),
      activeTab === "holotable" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Stół Konferencyjny Dowództwa z Przezroczystymi Ekranami Hologramowymi", children: /* @__PURE__ */ jsxDEV(TacticalWarRoomHoloTable, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 210,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 209,
        columnNumber: 13
      }, this),
      activeTab === "immunization" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Mechanizm Immunizacji Systemu (Windows GPO/Firewall/Registry)", children: /* @__PURE__ */ jsxDEV(SystemImmunizationPanel, { threats }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 216,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 215,
        columnNumber: 13
      }, this),
      activeTab === "stresstest" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Poligon Obciążeniowy (Stress Test) & Weryfikacja Panic Button", children: /* @__PURE__ */ jsxDEV(
        StressTestHarness,
        {
          onNavigateToTab: (tab) => setActiveTab(tab)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 222,
          columnNumber: 15
        },
        this
      ) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 221,
        columnNumber: 13
      }, this),
      activeTab === "pci" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Odczyty Odbiorników Wyjść Złączy & Listwy PCI (Wykres Liniowy ze Współrzędnymi)", children: /* @__PURE__ */ jsxDEV(PciHardwareTelemetryMonitor, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 230,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 229,
        columnNumber: 13
      }, this),
      activeTab === "freezeall" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Moduł Wtyczki Freeze-All (Overlay, Window Manager, BitsDojo)", children: /* @__PURE__ */ jsxDEV(FreezeAllPluginModule, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 236,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 235,
        columnNumber: 13
      }, this),
      activeTab === "mobile" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Mobilne Automatyczne Zajmowanie Obszaru & Desant na Ekrany", children: /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: /* @__PURE__ */ jsxDEV(MobileTacticalDesantArea, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 243,
        columnNumber: 17
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 242,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 241,
        columnNumber: 13
      }, this),
      activeTab === "panic" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Pełna Podstrona Dowodzenia Panic Button (Multi-OS Freeze)", children: /* @__PURE__ */ jsxDEV(
        PanicCenterView,
        {
          onNavigateToTab: (tab) => setActiveTab(tab)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 250,
          columnNumber: 15
        },
        this
      ) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 249,
        columnNumber: 13
      }, this),
      activeTab === "barrier" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Laserowa Bariera Heksagonalna & Ochrona Unitu Aplikacji", children: /* @__PURE__ */ jsxDEV(HexagonalLaserBarrierMatrix, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 258,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 257,
        columnNumber: 13
      }, this),
      activeTab === "offline" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Stanowisko Zrzutu Offline & Środowisko Autonomiczne", children: /* @__PURE__ */ jsxDEV(OfflineDeploymentCenter, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 264,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 263,
        columnNumber: 13
      }, this),
      activeTab === "radar" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Radar Wojskowy & Skaner Monolitycznej Powierzchni Systemu", children: /* @__PURE__ */ jsxDEV(MilitaryRadarScanner, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 270,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 269,
        columnNumber: 13
      }, this),
      activeTab === "scripts" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Skrypty Python & Win32 Ctypes", children: /* @__PURE__ */ jsxDEV(ScriptsLibrary, { selectedOS }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 276,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 275,
        columnNumber: 13
      }, this),
      activeTab === "hunter" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Łowca Gemini AI & Slaughter Engine", children: /* @__PURE__ */ jsxDEV(GeminiHunter, { selectedOS }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 282,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 281,
        columnNumber: 13
      }, this),
      activeTab === "threats" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Kartoteka Zniszczonych Wirusów & Mechanizmów Agresji", children: /* @__PURE__ */ jsxDEV(NeutralizedThreatsLedger, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 288,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 287,
        columnNumber: 13
      }, this),
      activeTab === "healing" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Centrum Autonaprawy & Pancerne Bariery Ochronne", children: /* @__PURE__ */ jsxDEV(SelfHealingCenter, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 294,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 293,
        columnNumber: 13
      }, this),
      activeTab === "generator" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Generator Skryptów Eksterminacji .py", children: /* @__PURE__ */ jsxDEV(ScriptGenerator, { initialOS: selectedOS }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 300,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 299,
        columnNumber: 13
      }, this),
      activeTab === "simulator" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Interaktywny Symulator Procesów i Nakładek", children: /* @__PURE__ */ jsxDEV(InteractiveSimulator, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 306,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 305,
        columnNumber: 13
      }, this),
      activeTab === "watchdog" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Telemetria & Watchdog Zasobów CPU/RAM", children: /* @__PURE__ */ jsxDEV(ProcessWatchdog, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 312,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 311,
        columnNumber: 13
      }, this),
      activeTab === "forensics" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Baza Wiedzy Kryminalistycznej Win32/X11/Quartz", children: /* @__PURE__ */ jsxDEV(ForensicsGuide, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 318,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 317,
        columnNumber: 13
      }, this),
            activeTab === "wifi_rf" && jsxDEV(ErrorBoundary, { moduleName: "Analizator Fal Wi-Fi / Bluetooth & Wpływ na Zdrowie", children: jsxDEV(WifiBluetoothRfHealthAnalyzer, {}, void 0, false, {}, this) }, void 0, false, {}, this),
      activeTab === "localnet" && jsxDEV(ErrorBoundary, { moduleName: "Radar Sieci Lokalnej LAN / Wi-Fi", children: jsxDEV(LocalNetworkRadarScanner, {}, void 0, false, {}, this) }, void 0, false, {}, this),
      activeTab === "toolkit" && jsxDEV(ErrorBoundary, { moduleName: "Fabryka Skryptów Offline & Process Killer Toolkit (Remix 52)", children: jsxDEV(UnifiedCreativeHubModule, { mode: "toolkit" }, void 0, false, {}, this) }, void 0, false, {}, this),
      activeTab === "rezonans" && jsxDEV(ErrorBoundary, { moduleName: "Rezonans Studio — Synteza Muzyki i Fale Dźwiękowe", children: jsxDEV(UnifiedCreativeHubModule, { mode: "rezonans" }, void 0, false, {}, this) }, void 0, false, {}, this),
      activeTab === "holoarch" && jsxDEV(ErrorBoundary, { moduleName: "HoloArch AR 3D + Parallax 3D + Zunifikowane Prompty", children: jsxDEV(UnifiedCreativeHubModule, { mode: "holoarch" }, void 0, false, {}, this) }, void 0, false, {}, this),
      activeTab === "ai" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Asystent AI Gemini", children: /* @__PURE__ */ jsxDEV(AIAssistant, { selectedOS }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 324,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 323,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 198,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(
      PanicButton,
      {
        isMinimalLoadingMode: isMinimal,
        onNavigateToTab: (t) => setActiveTab(t)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 330,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("footer", { className: "bg-slate-950 border-t border-slate-900 py-6 px-4 text-xs text-slate-500 mt-12", children: /* @__PURE__ */ jsxDEV("div", { className: "max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
        /* @__PURE__ */ jsxDEV(Shield, { className: "w-4 h-4 text-purple-500" }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 339,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-slate-400", children: "Sentinel Anti-Malware & Overlay Decapitation Studio" }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 340,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 341,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "Python 3.x Win32 / Linux X11 / macOS Quartz" }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 342,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 338,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3 text-[11px] text-slate-500 flex-wrap justify-center sm:justify-end gap-y-1", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 flex items-center gap-1", children: [
          /* @__PURE__ */ jsxDEV(Zap, { className: "w-3 h-3 text-yellow-400 animate-pulse" }, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 347,
            columnNumber: 17
          }, this),
          "Czujnik Gnid: Auto-Freeze (0 ms) Aktywny"
        ] }, void 0, true, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 346,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 350,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 flex items-center gap-1", children: [
          /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3 h-3" }, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 352,
            columnNumber: 17
          }, this),
          "Bariery Ochronne Aktywne"
        ] }, void 0, true, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 351,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 355,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "Autonaprawa Włączona" }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 356,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 357,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "Gemini Threat Hunter Ready" }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 358,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 345,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 337,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 336,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/App.tsx",
    lineNumber: 64,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/app/applet/src/App.tsx",
    lineNumber: 63,
    columnNumber: 5
  }, this);
}

