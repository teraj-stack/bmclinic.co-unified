import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import {
  Sparkles,
  ArrowRight,
  Activity,
  Skull,
  Smartphone,
  Shield,
  Disc,
  Scissors,
  Gauge
} from "/sentinel-shield/vendor/lucide-react.js";
import { ScreenOneDefensePrevention } from "/sentinel-shield/src/components/ScreenOneDefensePrevention.mjs";
import { ScreenTwoCombatPanic } from "/sentinel-shield/src/components/ScreenTwoCombatPanic.mjs";
import { ScreenThreeWeaponsTelemetry } from "/sentinel-shield/src/components/ScreenThreeWeaponsTelemetry.mjs";
import { PciHardwareTelemetryMonitor } from "/sentinel-shield/src/components/PciHardwareTelemetryMonitor.mjs";
export const LoadingPage = ({
  onEnterFullStudio,
  onNavigateToTab
}) => {
  const [activeScreen, setActiveScreen] = useState("screen4");
  const [notification, setNotification] = useState(null);
  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3800);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "relative min-h-[92vh] flex flex-col items-center justify-between text-slate-100 overflow-hidden select-none py-6 px-4 sm:px-8", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center opacity-40", children: [
      /* @__PURE__ */ jsxDEV(
        "svg",
        {
          className: "absolute inset-0 w-full h-full animate-laser-pulse-10ppm",
          xmlns: "http://www.w3.org/2000/svg",
          children: [
            /* @__PURE__ */ jsxDEV("defs", { children: /* @__PURE__ */ jsxDEV(
              "pattern",
              {
                id: "luxury-hex-pattern",
                width: "80",
                height: "138.56",
                patternUnits: "userSpaceOnUse",
                children: /* @__PURE__ */ jsxDEV(
                  "path",
                  {
                    d: "M 40,0 L 80,23.09 L 80,69.28 L 40,92.37 L 0,69.28 L 0,23.09 Z M 40,138.56 L 80,115.47 L 80,69.28 L 40,92.37 L 0,69.28 L 0,115.47 Z",
                    fill: "none",
                    stroke: "rgba(217, 119, 6, 0.08)",
                    strokeWidth: "1"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/LoadingPage.tsx",
                    lineNumber: 50,
                    columnNumber: 15
                  },
                  this
                )
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/LoadingPage.tsx",
                lineNumber: 44,
                columnNumber: 13
              },
              this
            ) }, void 0, false, {
              fileName: "/app/applet/src/components/LoadingPage.tsx",
              lineNumber: 43,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("rect", { width: "100%", height: "100%", fill: "url(#luxury-hex-pattern)" }, void 0, false, {
              fileName: "/app/applet/src/components/LoadingPage.tsx",
              lineNumber: 58,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/LoadingPage.tsx",
          lineNumber: 39,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-radial from-transparent via-[#07090e]/80 to-[#07090e]" }, void 0, false, {
        fileName: "/app/applet/src/components/LoadingPage.tsx",
        lineNumber: 62,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/LoadingPage.tsx",
      lineNumber: 38,
      columnNumber: 7
    }, this),
    notification && /* @__PURE__ */ jsxDEV("div", { className: "fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-2xl bg-zinc-950/95 border border-amber-500/30 text-amber-100 text-xs font-mono font-bold shadow-2xl shadow-black flex items-center gap-3 animate-in fade-in slide-in-from-top duration-200 max-w-xl text-center backdrop-blur-md", children: [
      /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-4 h-4 text-amber-400 shrink-0 animate-spin" }, void 0, false, {
        fileName: "/app/applet/src/components/LoadingPage.tsx",
        lineNumber: 68,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("span", { children: notification }, void 0, false, {
        fileName: "/app/applet/src/components/LoadingPage.tsx",
        lineNumber: 69,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/LoadingPage.tsx",
      lineNumber: 67,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "relative z-20 w-full max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-3xl bg-zinc-950/90 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/80", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3.5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-12 h-12 rounded-2xl bg-gradient-to-b from-zinc-800 to-zinc-950 border border-amber-500/30 flex items-center justify-center shadow-lg shadow-black", children: /* @__PURE__ */ jsxDEV(Shield, { className: "w-6 h-6 text-amber-400" }, void 0, false, {
          fileName: "/app/applet/src/components/LoadingPage.tsx",
          lineNumber: 77,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/LoadingPage.tsx",
          lineNumber: 76,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("h2", { className: "text-base sm:text-lg font-bold font-mono tracking-wider text-white uppercase", children: "SENTINEL SHIELD • 3-EKRANOWE CENTRUM DOWODZENIA" }, void 0, false, {
              fileName: "/app/applet/src/components/LoadingPage.tsx",
              lineNumber: 81,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full bg-zinc-900 border border-amber-500/30 text-amber-300 text-[10px] font-mono font-medium", children: "10 PULSÓW / MIN • 940,8 THz" }, void 0, false, {
              fileName: "/app/applet/src/components/LoadingPage.tsx",
              lineNumber: 84,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LoadingPage.tsx",
            lineNumber: 80,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 font-sans mt-0.5", children: "Ekran 1: Prewencja & Dekapitacja / Defragmentacja • Ekran 2: Panic Button + Ubój Gnid • Ekran 3: Panel Taktycznej Kontroli Energii (Potencjometry)" }, void 0, false, {
            fileName: "/app/applet/src/components/LoadingPage.tsx",
            lineNumber: 88,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LoadingPage.tsx",
          lineNumber: 79,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/LoadingPage.tsx",
        lineNumber: 75,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => onNavigateToTab("holotable"),
            className: "px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-cyan-500/50 text-cyan-200 text-xs font-mono font-bold flex items-center gap-2 shadow-lg transition-all cursor-pointer animate-pulse",
            title: "Stół Konferencyjny Dowództwa z Przezroczystymi Ekranami Hologramowymi",
            children: [
              /* @__PURE__ */ jsxDEV(Disc, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/LoadingPage.tsx",
                lineNumber: 100,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Stół Hologramowy" }, void 0, false, {
                fileName: "/app/applet/src/components/LoadingPage.tsx",
                lineNumber: 101,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/LoadingPage.tsx",
            lineNumber: 95,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => onNavigateToTab("mobile"),
            className: "px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 hover:from-emerald-900 hover:to-slate-800 border border-emerald-400/70 text-emerald-300 text-xs font-mono font-bold flex items-center gap-2 shadow-lg shadow-emerald-950/60 transition-all cursor-pointer",
            title: "Otwórz moduł Mobilnego Desantu G.R.O.M. (20-sekundowa akcja bojowa z pulsującym czerwonym światłem i rozjaśnieniem)",
            children: [
              /* @__PURE__ */ jsxDEV(Smartphone, { className: "w-3.5 h-3.5 text-emerald-300" }, void 0, false, {
                fileName: "/app/applet/src/components/LoadingPage.tsx",
                lineNumber: 109,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "⚡ Desant G.R.O.M. (20s)" }, void 0, false, {
                fileName: "/app/applet/src/components/LoadingPage.tsx",
                lineNumber: 110,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/LoadingPage.tsx",
            lineNumber: 104,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: onEnterFullStudio,
            className: "px-4 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-zinc-950 font-black text-xs font-mono flex items-center gap-2 shadow-xl shadow-amber-950/40 transition-all cursor-pointer",
            title: "Wejdź do pełnego panelu dowodzenia ze wszystkimi modułami",
            children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Pełne Studio" }, void 0, false, {
                fileName: "/app/applet/src/components/LoadingPage.tsx",
                lineNumber: 118,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/LoadingPage.tsx",
                lineNumber: 119,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/LoadingPage.tsx",
            lineNumber: 113,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/LoadingPage.tsx",
        lineNumber: 94,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/LoadingPage.tsx",
      lineNumber: 74,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "relative z-20 w-full max-w-6xl mt-5 mb-3", children: /* @__PURE__ */ jsxDEV("div", { className: "p-1.5 rounded-2xl bg-zinc-950/95 border border-white/10 shadow-2xl backdrop-blur-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveScreen("screen4"),
          className: `py-3 px-4 rounded-xl font-mono text-xs font-bold flex items-center justify-center gap-2.5 transition-all cursor-pointer border ${activeScreen === "screen4" ? "bg-zinc-900 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/80" : "bg-transparent border-transparent text-slate-400 hover:text-white hover:bg-zinc-900/50"}`,
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: `p-1.5 rounded-lg ${activeScreen === "screen4" ? "bg-cyan-950 text-cyan-300" : "bg-zinc-900 text-slate-500"}`, children: /* @__PURE__ */ jsxDEV(Activity, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/LoadingPage.tsx",
              lineNumber: 140,
              columnNumber: 15
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/LoadingPage.tsx",
              lineNumber: 139,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-left", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "uppercase tracking-wider", children: "ODCZYTY ZŁĄCZY & PCI" }, void 0, false, {
                fileName: "/app/applet/src/components/LoadingPage.tsx",
                lineNumber: 143,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-sans font-normal opacity-80", children: "Wykres Liniowy • Współrzędne" }, void 0, false, {
                fileName: "/app/applet/src/components/LoadingPage.tsx",
                lineNumber: 144,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LoadingPage.tsx",
              lineNumber: 142,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/LoadingPage.tsx",
          lineNumber: 131,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveScreen("screen1"),
          className: `py-3 px-4 rounded-xl font-mono text-xs font-bold flex items-center justify-center gap-2.5 transition-all cursor-pointer border ${activeScreen === "screen1" ? "bg-zinc-900 border-emerald-500/50 text-emerald-200 shadow-lg shadow-black/80" : "bg-transparent border-transparent text-slate-400 hover:text-white hover:bg-zinc-900/50"}`,
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: `p-1.5 rounded-lg ${activeScreen === "screen1" ? "bg-emerald-950 text-emerald-300" : "bg-zinc-900 text-slate-500"}`, children: /* @__PURE__ */ jsxDEV(Scissors, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/LoadingPage.tsx",
              lineNumber: 158,
              columnNumber: 15
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/LoadingPage.tsx",
              lineNumber: 157,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-left", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "uppercase tracking-wider", children: "EKRAN 1: PREWENCJA" }, void 0, false, {
                fileName: "/app/applet/src/components/LoadingPage.tsx",
                lineNumber: 161,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-sans font-normal opacity-80", children: "Dekapitacja & Defragmentacja Gnid" }, void 0, false, {
                fileName: "/app/applet/src/components/LoadingPage.tsx",
                lineNumber: 162,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LoadingPage.tsx",
              lineNumber: 160,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/LoadingPage.tsx",
          lineNumber: 149,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveScreen("screen2"),
          className: `py-3 px-4 rounded-xl font-mono text-xs font-bold flex items-center justify-center gap-2.5 transition-all cursor-pointer border ${activeScreen === "screen2" ? "bg-zinc-900 border-rose-500/50 text-rose-200 shadow-lg shadow-black/80" : "bg-transparent border-transparent text-slate-400 hover:text-white hover:bg-zinc-900/50"}`,
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: `p-1.5 rounded-lg ${activeScreen === "screen2" ? "bg-rose-950 text-rose-300" : "bg-zinc-900 text-slate-500"}`, children: /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/LoadingPage.tsx",
              lineNumber: 176,
              columnNumber: 15
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/LoadingPage.tsx",
              lineNumber: 175,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-left", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "uppercase tracking-wider", children: "EKRAN 2: CENTRUM BOJOWE" }, void 0, false, {
                fileName: "/app/applet/src/components/LoadingPage.tsx",
                lineNumber: 179,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-sans font-normal opacity-80", children: "Przycisk Paniki + Ubój Gnid 3D" }, void 0, false, {
                fileName: "/app/applet/src/components/LoadingPage.tsx",
                lineNumber: 180,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LoadingPage.tsx",
              lineNumber: 178,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/LoadingPage.tsx",
          lineNumber: 167,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveScreen("screen3"),
          className: `py-3 px-4 rounded-xl font-mono text-xs font-bold flex items-center justify-center gap-2.5 transition-all cursor-pointer border ${activeScreen === "screen3" ? "bg-zinc-900 border-amber-500/50 text-amber-200 shadow-lg shadow-black/80" : "bg-transparent border-transparent text-slate-400 hover:text-white hover:bg-zinc-900/50"}`,
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: `p-1.5 rounded-lg ${activeScreen === "screen3" ? "bg-amber-950 text-amber-300" : "bg-zinc-900 text-slate-500"}`, children: /* @__PURE__ */ jsxDEV(Gauge, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/LoadingPage.tsx",
              lineNumber: 194,
              columnNumber: 15
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/LoadingPage.tsx",
              lineNumber: 193,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-left", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "uppercase tracking-wider", children: "EKRAN 3: KONTROLA ENERGII" }, void 0, false, {
                fileName: "/app/applet/src/components/LoadingPage.tsx",
                lineNumber: 197,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-sans font-normal opacity-80", children: "Panel Taktyczny • Potencjometry Broni" }, void 0, false, {
                fileName: "/app/applet/src/components/LoadingPage.tsx",
                lineNumber: 198,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LoadingPage.tsx",
              lineNumber: 196,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/LoadingPage.tsx",
          lineNumber: 185,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/LoadingPage.tsx",
      lineNumber: 128,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/LoadingPage.tsx",
      lineNumber: 127,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "relative z-10 w-full max-w-6xl my-2", children: [
      activeScreen === "screen4" && /* @__PURE__ */ jsxDEV(PciHardwareTelemetryMonitor, { onNotify: showToast }, void 0, false, {
        fileName: "/app/applet/src/components/LoadingPage.tsx",
        lineNumber: 210,
        columnNumber: 11
      }, this),
      activeScreen === "screen1" && /* @__PURE__ */ jsxDEV(ScreenOneDefensePrevention, { onNotify: showToast }, void 0, false, {
        fileName: "/app/applet/src/components/LoadingPage.tsx",
        lineNumber: 214,
        columnNumber: 11
      }, this),
      activeScreen === "screen2" && /* @__PURE__ */ jsxDEV(
        ScreenTwoCombatPanic,
        {
          onNotify: showToast,
          onNavigateToTab
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/LoadingPage.tsx",
          lineNumber: 218,
          columnNumber: 11
        },
        this
      ),
      activeScreen === "screen3" && /* @__PURE__ */ jsxDEV(ScreenThreeWeaponsTelemetry, { onNotify: showToast }, void 0, false, {
        fileName: "/app/applet/src/components/LoadingPage.tsx",
        lineNumber: 225,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/LoadingPage.tsx",
      lineNumber: 208,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "relative z-20 pt-6 flex items-center justify-center", children: /* @__PURE__ */ jsxDEV(
      "button",
      {
        onClick: onEnterFullStudio,
        className: "px-6 py-2.5 rounded-2xl bg-zinc-900/90 hover:bg-zinc-800 border border-white/10 text-slate-300 hover:text-white font-mono text-xs font-medium flex items-center gap-2 shadow-xl hover:border-amber-500/40 transition-all cursor-pointer",
        children: [
          /* @__PURE__ */ jsxDEV("span", { children: "Przejdź do Pełnego Centrum Dowodzenia Sentinel Studio" }, void 0, false, {
            fileName: "/app/applet/src/components/LoadingPage.tsx",
            lineNumber: 235,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV(ArrowRight, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
            fileName: "/app/applet/src/components/LoadingPage.tsx",
            lineNumber: 236,
            columnNumber: 11
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/LoadingPage.tsx",
        lineNumber: 231,
        columnNumber: 9
      },
      this
    ) }, void 0, false, {
      fileName: "/app/applet/src/components/LoadingPage.tsx",
      lineNumber: 230,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/LoadingPage.tsx",
    lineNumber: 35,
    columnNumber: 5
  }, this);
};

