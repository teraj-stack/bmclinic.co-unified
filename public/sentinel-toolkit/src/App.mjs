import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import { Navbar } from "/sentinel-toolkit/src/components/Navbar.mjs";
import { EmergencyBanner } from "/sentinel-toolkit/src/components/EmergencyBanner.mjs";
import { ActualizationGuardianBar } from "/sentinel-toolkit/src/components/ActualizationGuardianBar.mjs";
import { ScriptsLibrary } from "/sentinel-toolkit/src/components/ScriptsLibrary.mjs";
import { ScriptGenerator } from "/sentinel-toolkit/src/components/ScriptGenerator.mjs";
import { InteractiveSimulator } from "/sentinel-toolkit/src/components/InteractiveSimulator.mjs";
import { ProcessWatchdog } from "/sentinel-toolkit/src/components/ProcessWatchdog.mjs";
import { ForensicsGuide } from "/sentinel-toolkit/src/components/ForensicsGuide.mjs";
import { AIAssistant } from "/sentinel-toolkit/src/components/AIAssistant.mjs";
import { PanicButton } from "/sentinel-toolkit/src/components/PanicButton.mjs";
import { GeminiHunter } from "/sentinel-toolkit/src/components/GeminiHunter.mjs";
import { NeutralizedThreatsLedger } from "/sentinel-toolkit/src/components/NeutralizedThreatsLedger.mjs";
import { SelfHealingCenter } from "/sentinel-toolkit/src/components/SelfHealingCenter.mjs";
import { MilitaryRadarScanner } from "/sentinel-toolkit/src/components/MilitaryRadarScanner.mjs";
import { AIOptimizer } from "/sentinel-toolkit/src/components/AIOptimizer.mjs";
import { ArmoredGlassAquarium } from "/sentinel-toolkit/src/components/ArmoredGlassAquarium.mjs";
import { AfricanHornetSwarmModal } from "/sentinel-toolkit/src/components/AfricanHornetSwarmModal.mjs";
import { PlasmaEnergyField } from "/sentinel-toolkit/src/components/PlasmaEnergyField.mjs";
import { ThreeDDefenseCore } from "/sentinel-toolkit/src/components/ThreeDDefenseCore.mjs";
import { HolographicPenthouseDeck } from "/sentinel-toolkit/src/components/HolographicPenthouseDeck.mjs";
import { ErrorBoundary } from "/sentinel-toolkit/src/components/ErrorBoundary.mjs";
import { Shield, CheckCircle2, Skull, Crosshair, Radio, Zap, Box, Building2 } from "/sentinel-toolkit/vendor/lucide-react.js";
export default function App() {
  const [activeTab, setActiveTab] = useState("hologram");
  const [selectedOS, setSelectedOS] = useState("windows");
  const [theme, setTheme] = useState("cyber");
  const [hornetModalOpen, setHornetModalOpen] = useState(false);
  useEffect(() => {
    const handleGlobalButtonClick = (e) => {
      const target = e.target?.closest("button");
      if (target) {
        target.classList.add("button-click-illuminated");
        const rect = target.getBoundingClientRect();
        window.dispatchEvent(
          new CustomEvent("sentinel:plasma-shockwave", {
            detail: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
          })
        );
        setTimeout(() => {
          target.classList.remove("button-click-illuminated");
        }, 450);
      }
    };
    window.addEventListener("click", handleGlobalButtonClick, true);
    return () => window.removeEventListener("click", handleGlobalButtonClick, true);
  }, []);
  const triggerGlobalPlasmaSurge = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("sentinel:plasma-shockwave", {
          detail: { x: window.innerWidth / 2, y: window.innerHeight * 0.3 }
        })
      );
    }
  };
  const themeClasses = {
    cyber: "bg-slate-950 text-slate-100 selection:bg-purple-600 selection:text-white",
    stealth: "bg-neutral-950 text-neutral-100 selection:bg-cyan-600 selection:text-white",
    tactical: "bg-zinc-950 text-zinc-100 selection:bg-red-600 selection:text-white"
  }[theme];
  return /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Root Application Container", children: /* @__PURE__ */ jsxDEV("div", { className: `min-h-screen ${themeClasses} flex flex-col font-sans transition-colors duration-300 relative overflow-x-hidden`, children: [
    /* @__PURE__ */ jsxDEV(PlasmaEnergyField, {}, void 0, false, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 77,
      columnNumber: 9
    }, this),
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
        lineNumber: 80,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV(EmergencyBanner, {}, void 0, false, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 90,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(ActualizationGuardianBar, {}, void 0, false, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 93,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-2 w-full relative z-10", children: /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-800/80", children: [
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV("h1", { className: "text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-white flex items-center gap-2.5", children: /* @__PURE__ */ jsxDEV("span", { children: "Sentinel Anti-Malware & Overlay Decapitation Studio" }, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 101,
            columnNumber: 19
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 100,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-500/60 shadow-md", children: "WebGL 3D Active" }, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 103,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 99,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-400 mt-1 max-w-4xl", children: [
          "Pancerne środowisko do detekcji, trójwymiarowej grafiki WebGL, polowania z Gemini AI, trwałego unieruchamiania w RAM (",
          /* @__PURE__ */ jsxDEV("code", { className: "text-purple-400 font-mono", children: "NtSuspendProcess" }, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 108,
            columnNumber: 135
          }, this),
          "), kwarantanny binarnej (",
          /* @__PURE__ */ jsxDEV("code", { className: "text-red-400 font-mono", children: "icacls /deny" }, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 108,
            columnNumber: 227
          }, this),
          ") oraz rozchodzącego się pola plazmy."
        ] }, void 0, true, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 107,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "mt-2.5 flex items-center gap-2 flex-wrap text-[11px] font-mono", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-lg bg-slate-900/90 border border-purple-500/50 text-purple-200 flex items-center gap-1.5 shadow-sm", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-cyan-400 animate-ping inline-block" }, void 0, false, {
              fileName: "/app/applet/src/App.tsx",
              lineNumber: 114,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Pole Plazmy: Biało-Niebiesko-Fioletowe" }, void 0, false, {
              fileName: "/app/applet/src/App.tsx",
              lineNumber: 115,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 113,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-lg bg-slate-900/90 border border-cyan-500/50 text-cyan-200 flex items-center gap-1.5 shadow-sm", children: [
            /* @__PURE__ */ jsxDEV(Box, { className: "w-3 h-3 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/App.tsx",
              lineNumber: 119,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Sterowniki 3D: Three.js Gotowe" }, void 0, false, {
              fileName: "/app/applet/src/App.tsx",
              lineNumber: 120,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 118,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: triggerGlobalPlasmaSurge,
              className: "btn-glossy btn-glossy-primary px-2.5 py-0.5 text-[10px] font-mono flex items-center gap-1 text-white",
              title: "Wyślij falę uderzeniową plazmy przez ekran",
              children: [
                /* @__PURE__ */ jsxDEV(Zap, { className: "w-3 h-3 text-yellow-300" }, void 0, false, {
                  fileName: "/app/applet/src/App.tsx",
                  lineNumber: 128,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Wyładuj Błyskawicę" }, void 0, false, {
                  fileName: "/app/applet/src/App.tsx",
                  lineNumber: 129,
                  columnNumber: 19
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/App.tsx",
              lineNumber: 123,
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
        lineNumber: 98,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap justify-end", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setHornetModalOpen(true),
            className: "btn-glossy btn-glossy-amber px-3.5 py-2 text-xs font-black font-mono flex items-center gap-1.5 animate-pulse",
            title: "Wypuść Rój Dzikich Afrykańskich Szerszeni do uboju gnidy!",
            children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-sm", children: "🐝" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 141,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Rój Szerszeni" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 142,
                columnNumber: 17
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 136,
            columnNumber: 15
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => {
              if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("sentinel:kill-work-destroyer"));
                window.dispatchEvent(new CustomEvent("sentinel:kill-all-gnidas"));
              }
              setActiveTab("watchdog");
            },
            className: "btn-glossy btn-glossy-red px-3.5 py-2 text-xs font-black font-mono flex items-center gap-1.5",
            title: "Rozkaz bojowy: Natychmiastowy ubój gnidy niszczącej naszą pracę!",
            children: [
              /* @__PURE__ */ jsxDEV(Skull, { className: "w-3.5 h-3.5 text-yellow-200" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 156,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Ubij Gnidę Niszczącą Pracę" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 157,
                columnNumber: 17
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 145,
            columnNumber: 15
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("hologram"),
            className: `btn-glossy px-3.5 py-2 text-xs font-black font-mono flex items-center gap-1.5 ${activeTab === "hologram" ? "btn-glossy-primary is-active shadow-lg shadow-cyan-900/50" : "btn-glossy-cyan"}`,
            title: "Przejdź do sali konferencyjnej na 50. piętrze z hologramami Bujok Medical",
            children: [
              /* @__PURE__ */ jsxDEV(Building2, { className: "w-3.5 h-3.5 text-amber-300 animate-pulse" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 167,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Biuro 50P Hologram" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 168,
                columnNumber: 17
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 160,
            columnNumber: 15
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("threed"),
            className: `btn-glossy px-3.5 py-2 text-xs font-bold font-mono flex items-center gap-1.5 ${activeTab === "threed" ? "btn-glossy-cyan is-active" : "btn-glossy-cyan"}`,
            title: "Przejdź do trójwymiarowego reaktora obronnego Three.js",
            children: [
              /* @__PURE__ */ jsxDEV(Box, { className: "w-3.5 h-3.5 text-white animate-spin" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 178,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Reaktor 3D" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 179,
                columnNumber: 17
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 171,
            columnNumber: 15
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("optimizer"),
            className: "btn-glossy btn-glossy-purple px-3 py-2 text-xs font-bold font-mono flex items-center gap-1.5",
            title: "Przejdź do permanentnego optymalizatora AI wykrywania i inaktywacji gnid",
            children: [
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-yellow-200 animate-pulse" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 187,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "AI Optymalizator" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 188,
                columnNumber: 17
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 182,
            columnNumber: 15
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("radar"),
            className: "btn-glossy btn-glossy-emerald px-3 py-2 text-xs font-bold font-mono flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ jsxDEV(Radio, { className: "w-3.5 h-3.5 animate-pulse text-emerald-200" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 195,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Radar Wojskowy" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 196,
                columnNumber: 17
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 191,
            columnNumber: 15
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("hunter"),
            className: "btn-glossy btn-glossy-primary px-3 py-2 text-xs font-bold font-mono flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-3.5 h-3.5 animate-pulse text-cyan-200" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 203,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Łowca Gemini AI" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 204,
                columnNumber: 17
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 199,
            columnNumber: 15
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => {
              const aquariumElement = document.getElementById("armored-glass-aquarium");
              if (aquariumElement) {
                aquariumElement.scrollIntoView({ behavior: "smooth" });
              }
            },
            className: "btn-glossy btn-glossy-dark px-3 py-2 text-xs font-bold font-mono flex items-center gap-1.5 text-emerald-300 border-emerald-700/60",
            title: "Przejdź do akwarium ze zbrojonego szkła",
            children: [
              /* @__PURE__ */ jsxDEV("span", { children: "🧪" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 217,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Akwarium Gnid" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 218,
                columnNumber: 17
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 207,
            columnNumber: 15
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 135,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 97,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 96,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("main", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full relative z-10", children: [
      activeTab === "hologram" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Bujok Medical - Hologramowy Deck Dowodzenia 50. Piętro", children: /* @__PURE__ */ jsxDEV(HolographicPenthouseDeck, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 228,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 227,
        columnNumber: 13
      }, this),
      activeTab === "threed" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Reaktor Trójwymiarowy Three.js & WebGL", children: /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-3xl bg-gradient-to-r from-cyan-950 via-slate-900 to-purple-950 border border-cyan-500/50 shadow-2xl relative overflow-hidden", children: /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2.5", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "p-2 rounded-xl bg-cyan-600/30 border border-cyan-500/50 text-cyan-300", children: /* @__PURE__ */ jsxDEV(Box, { className: "w-5 h-5 animate-pulse text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 240,
                columnNumber: 27
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 239,
                columnNumber: 25
              }, this),
              /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-black text-white tracking-tight", children: "Trójwymiarowy Rdzeń Obronny Sentinel (Three.js & WebGL)" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 242,
                columnNumber: 25
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-purple-950 text-purple-300 border border-purple-700/60", children: "3D Graphics Active" }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 245,
                columnNumber: 25
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/App.tsx",
              lineNumber: 238,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs sm:text-sm text-slate-300 mt-2 max-w-3xl", children: "Sterowniki trójwymiarowej grafiki Three.js załadowane pomyślnie. Reaktor generuje wieloosiowy żyroskop pola plazmowego w spektrum biało-niebiesko-fioletowym, zabezpieczając system przed iniekcjami pamięci RAM i nakładkami ekranowymi." }, void 0, false, {
              fileName: "/app/applet/src/App.tsx",
              lineNumber: 249,
              columnNumber: 23
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 237,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: triggerGlobalPlasmaSurge,
              className: "btn-glossy btn-glossy-cyan px-4 py-2.5 text-xs font-mono font-bold flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-cyan-200" }, void 0, false, {
                  fileName: "/app/applet/src/App.tsx",
                  lineNumber: 258,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Wyzwól Impuls 3D" }, void 0, false, {
                  fileName: "/app/applet/src/App.tsx",
                  lineNumber: 259,
                  columnNumber: 23
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/App.tsx",
              lineNumber: 254,
              columnNumber: 21
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 236,
          columnNumber: 19
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 235,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV(ThreeDDefenseCore, {}, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 265,
          columnNumber: 17
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 234,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 233,
        columnNumber: 13
      }, this),
      activeTab === "radar" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Radar Wojskowy & Skaner Monolitycznej Powierzchni Systemu", children: /* @__PURE__ */ jsxDEV(MilitaryRadarScanner, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 272,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 271,
        columnNumber: 13
      }, this),
      activeTab === "optimizer" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Permanentny Optymalizator AI Metod Wykrywania i Inaktywacji", children: /* @__PURE__ */ jsxDEV(AIOptimizer, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 278,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 277,
        columnNumber: 13
      }, this),
      activeTab === "scripts" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Skrypty Python & Win32 Ctypes", children: /* @__PURE__ */ jsxDEV(ScriptsLibrary, { selectedOS }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 284,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 283,
        columnNumber: 13
      }, this),
      activeTab === "hunter" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Łowca Gemini AI & Slaughter Engine", children: /* @__PURE__ */ jsxDEV(GeminiHunter, { selectedOS }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 290,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 289,
        columnNumber: 13
      }, this),
      activeTab === "threats" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Kartoteka Zniszczonych Wirusów & Mechanizmów Agresji", children: /* @__PURE__ */ jsxDEV(NeutralizedThreatsLedger, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 296,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 295,
        columnNumber: 13
      }, this),
      activeTab === "healing" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Centrum Autonaprawy & Pancerne Bariery Ochronne", children: /* @__PURE__ */ jsxDEV(SelfHealingCenter, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 302,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 301,
        columnNumber: 13
      }, this),
      activeTab === "generator" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Generator Skryptów Eksterminacji .py & Studio Wypierania", children: /* @__PURE__ */ jsxDEV(ScriptGenerator, { initialOS: selectedOS }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 308,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 307,
        columnNumber: 13
      }, this),
      activeTab === "simulator" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Interaktywny Symulator Procesów i Nakładek", children: /* @__PURE__ */ jsxDEV(InteractiveSimulator, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 314,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 313,
        columnNumber: 13
      }, this),
      activeTab === "watchdog" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Telemetria & Watchdog Zasobów CPU/RAM", children: /* @__PURE__ */ jsxDEV(ProcessWatchdog, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 320,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 319,
        columnNumber: 13
      }, this),
      activeTab === "forensics" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Baza Wiedzy Kryminalistycznej Win32/X11/Quartz", children: /* @__PURE__ */ jsxDEV(ForensicsGuide, {}, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 326,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 325,
        columnNumber: 13
      }, this),
      activeTab === "ai" && /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Asystent AI Gemini", children: /* @__PURE__ */ jsxDEV(AIAssistant, { selectedOS }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 332,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 331,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 225,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10", children: /* @__PURE__ */ jsxDEV(ErrorBoundary, { moduleName: "Akwarium ze Zbrojonego Szkła do Obserwacji Gnid", children: /* @__PURE__ */ jsxDEV(ArmoredGlassAquarium, {}, void 0, false, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 340,
      columnNumber: 13
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 339,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 338,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(
      AfricanHornetSwarmModal,
      {
        isOpen: hornetModalOpen,
        onClose: () => setHornetModalOpen(false),
        targetGnidaName: "gnida_niszczaca_prace.exe",
        targetPid: 5124
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 345,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV(PanicButton, {}, void 0, false, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 353,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("footer", { className: "bg-slate-950/90 backdrop-blur-md border-t border-slate-900 py-6 px-4 text-xs text-slate-500 mt-12 relative z-10", children: /* @__PURE__ */ jsxDEV("div", { className: "max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
        /* @__PURE__ */ jsxDEV(Shield, { className: "w-4 h-4 text-purple-500" }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 359,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-slate-400", children: "Sentinel Anti-Malware & Overlay Decapitation Studio" }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 360,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 361,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "Three.js 3D WebGL Engine Active" }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 362,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 358,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3 text-[11px] text-slate-500 flex-wrap justify-center sm:justify-end gap-y-1", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 flex items-center gap-1", children: [
          /* @__PURE__ */ jsxDEV(Box, { className: "w-3 h-3 text-cyan-300" }, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 367,
            columnNumber: 17
          }, this),
          "Grafika 3D: Three.js OK"
        ] }, void 0, true, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 366,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 370,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-purple-400 flex items-center gap-1", children: [
          /* @__PURE__ */ jsxDEV(Zap, { className: "w-3 h-3 text-purple-300 animate-pulse" }, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 372,
            columnNumber: 17
          }, this),
          "Pole Plazmy: Biało-Niebiesko-Fioletowe"
        ] }, void 0, true, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 371,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 375,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 flex items-center gap-1", children: [
          /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3 h-3" }, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 377,
            columnNumber: 17
          }, this),
          "Podświetlanie Przycisków Aktywne"
        ] }, void 0, true, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 376,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 365,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 357,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 356,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/App.tsx",
    lineNumber: 75,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/app/applet/src/App.tsx",
    lineNumber: 74,
    columnNumber: 5
  }, this);
}

