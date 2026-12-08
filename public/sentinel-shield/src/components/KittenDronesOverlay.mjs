import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import { Sparkles, Heart, Eye, Zap, Flower2 } from "/sentinel-shield/vendor/lucide-react.js";
import { kittenDroneEngine } from "/sentinel-shield/src/utils/kittenDroneEngine.mjs";
export const KittenDronesOverlay = ({
  isMinimalLoadingMode = false,
  onNavigateToTab
}) => {
  const [kittens, setKittens] = useState(() => kittenDroneEngine.getKittens());
  const [memorial, setMemorial] = useState(() => kittenDroneEngine.getMemorialData());
  const [selectedKitten, setSelectedKitten] = useState(null);
  const [showKittens, setShowKittens] = useState(true);
  const [showTacticalBar, setShowTacticalBar] = useState(true);
  const [showMemorialWidget, setShowMemorialWidget] = useState(true);
  const [isChargingAnimActive, setIsChargingAnimActive] = useState(false);
  const [purrPulseKey, setPurrPulseKey] = useState(0);
  const [actionNotification, setActionNotification] = useState(null);
  useEffect(() => {
    const unsub = kittenDroneEngine.subscribe((k, m) => {
      setKittens(k);
      setMemorial(m);
      setIsChargingAnimActive(kittenDroneEngine.isChargingActive());
    });
    return () => unsub();
  }, []);
  const handleTriggerMemorialCharger = () => {
    kittenDroneEngine.triggerMemorialCharging();
    setIsChargingAnimActive(true);
    setPurrPulseKey((prev) => prev + 1);
    setActionNotification("⚡ Ładowarka Pomnikowa: Przesłano strumień energii kwantowej! Wszystkie kotki mruczą w harmonii 432 Hz 💖");
    setTimeout(() => setActionNotification(null), 4e3);
  };
  const handleKillGnidaSalvo = () => {
    kittenDroneEngine.triggerFullSquadronDeathGazeSalvo("aggressive_malware_trojan.exe");
    setActionNotification("🗡️ SALWA ŚMIERTELNEGO SPOJRZENIA (KILL GNIDA): 8 kotków natychmiast zdezintegrowało agresywne malware (0 ms)!");
    setTimeout(() => setActionNotification(null), 4500);
  };
  if (isMinimalLoadingMode) {
    return null;
  }
  if (!showKittens) {
    return /* @__PURE__ */ jsxDEV("div", { className: "fixed bottom-36 left-4 z-40 flex items-center gap-2 pointer-events-auto", children: /* @__PURE__ */ jsxDEV(
      "button",
      {
        onClick: () => setShowKittens(true),
        className: "px-3 py-1.5 rounded-xl bg-slate-950/95 hover:bg-slate-900 border border-amber-500/60 text-amber-300 font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-xl shadow-amber-950/50 cursor-pointer",
        title: "Pokaż małe drony-kotki 'Usuń Gnidę'",
        children: /* @__PURE__ */ jsxDEV("span", { children: "🐱 Drony-Kotki (8)" }, void 0, false, {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 61,
          columnNumber: 11
        }, this)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
        lineNumber: 56,
        columnNumber: 9
      },
      this
    ) }, void 0, false, {
      fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
      lineNumber: 55,
      columnNumber: 7
    }, this);
  }
  const momX = 88;
  const momY = 88;
  return /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 pointer-events-none z-35 overflow-hidden", children: [
    /* @__PURE__ */ jsxDEV("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", children: [
      /* @__PURE__ */ jsxDEV("defs", { children: [
        /* @__PURE__ */ jsxDEV("linearGradient", { id: "deathGazeBeamGrad", x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
          /* @__PURE__ */ jsxDEV("stop", { offset: "0%", stopColor: "#f43f5e", stopOpacity: "1" }, void 0, false, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 78,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("stop", { offset: "50%", stopColor: "#fbbf24", stopOpacity: "0.9" }, void 0, false, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 79,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("stop", { offset: "100%", stopColor: "#ef4444", stopOpacity: "1" }, void 0, false, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 80,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 77,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("linearGradient", { id: "memorialChargerEnergyGrad", x1: "0%", y1: "100%", x2: "100%", y2: "0%", children: [
          /* @__PURE__ */ jsxDEV("stop", { offset: "0%", stopColor: "#fbbf24", stopOpacity: "0.95" }, void 0, false, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 85,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("stop", { offset: "40%", stopColor: "#38bdf8", stopOpacity: "0.9" }, void 0, false, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 86,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("stop", { offset: "75%", stopColor: "#f43f5e", stopOpacity: "0.85" }, void 0, false, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 87,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("stop", { offset: "100%", stopColor: "#a855f7", stopOpacity: "0.95" }, void 0, false, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 88,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 84,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("filter", { id: "deathGazeGlow", children: [
          /* @__PURE__ */ jsxDEV("feGaussianBlur", { stdDeviation: "3.5", result: "glow" }, void 0, false, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 92,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("feMerge", { children: [
            /* @__PURE__ */ jsxDEV("feMergeNode", { in: "glow" }, void 0, false, {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 94,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("feMergeNode", { in: "SourceGraphic" }, void 0, false, {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 95,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 93,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 91,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("filter", { id: "chargerGlow", children: [
          /* @__PURE__ */ jsxDEV("feGaussianBlur", { stdDeviation: "4.5", result: "glow" }, void 0, false, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 100,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("feMerge", { children: [
            /* @__PURE__ */ jsxDEV("feMergeNode", { in: "glow" }, void 0, false, {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 102,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("feMergeNode", { in: "SourceGraphic" }, void 0, false, {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 103,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 101,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 99,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
        lineNumber: 75,
        columnNumber: 9
      }, this),
      isChargingAnimActive && /* @__PURE__ */ jsxDEV("g", { children: [
        /* @__PURE__ */ jsxDEV(
          "circle",
          {
            cx: `${momX}%`,
            cy: `${momY}%`,
            r: "45",
            fill: "none",
            stroke: "#fbbf24",
            strokeWidth: "2.5",
            opacity: "0.8",
            className: "animate-ping"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 112,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "circle",
          {
            cx: `${momX}%`,
            cy: `${momY}%`,
            r: "85",
            fill: "none",
            stroke: "#38bdf8",
            strokeWidth: "1.5",
            opacity: "0.6",
            className: "animate-ping",
            style: { animationDuration: "2s" }
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 122,
            columnNumber: 13
          },
          this
        ),
        kittens.map((kitten, i) => /* @__PURE__ */ jsxDEV("g", { children: [
          /* @__PURE__ */ jsxDEV(
            "line",
            {
              x1: `${momX}%`,
              y1: `${momY}%`,
              x2: `${kitten.x}%`,
              y2: `${kitten.y}%`,
              stroke: "url(#memorialChargerEnergyGrad)",
              strokeWidth: "3.5",
              strokeDasharray: "8 6",
              filter: "url(#chargerGlow)",
              className: "animate-pulse"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 138,
              columnNumber: 17
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "circle",
            {
              cx: `${kitten.x}%`,
              cy: `${kitten.y}%`,
              r: "24",
              fill: "none",
              stroke: "#fbbf24",
              strokeWidth: "2",
              opacity: "0.75",
              className: "animate-ping"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 151,
              columnNumber: 17
            },
            this
          )
        ] }, `energy-stream-${kitten.id}`, true, {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 136,
          columnNumber: 15
        }, this))
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
        lineNumber: 110,
        columnNumber: 11
      }, this),
      kittens.map((kitten) => {
        if (!kitten.deathGazeTarget || kitten.state !== "DEATH_GAZE_STARE") return null;
        return /* @__PURE__ */ jsxDEV("g", { children: [
          /* @__PURE__ */ jsxDEV(
            "line",
            {
              x1: `${kitten.x - 0.4}%`,
              y1: `${kitten.y - 0.3}%`,
              x2: `${kitten.deathGazeTarget.x}%`,
              y2: `${kitten.deathGazeTarget.y}%`,
              stroke: "url(#deathGazeBeamGrad)",
              strokeWidth: "4",
              filter: "url(#deathGazeGlow)",
              className: "animate-pulse"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 173,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "line",
            {
              x1: `${kitten.x + 0.4}%`,
              y1: `${kitten.y - 0.3}%`,
              x2: `${kitten.deathGazeTarget.x}%`,
              y2: `${kitten.deathGazeTarget.y}%`,
              stroke: "url(#deathGazeBeamGrad)",
              strokeWidth: "4",
              filter: "url(#deathGazeGlow)",
              className: "animate-pulse"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 184,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "circle",
            {
              cx: `${kitten.deathGazeTarget.x}%`,
              cy: `${kitten.deathGazeTarget.y}%`,
              r: "22",
              fill: "#ef4444",
              opacity: "0.8",
              className: "animate-ping"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 195,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "circle",
            {
              cx: `${kitten.deathGazeTarget.x}%`,
              cy: `${kitten.deathGazeTarget.y}%`,
              r: "10",
              fill: "#fbbf24"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 203,
              columnNumber: 15
            },
            this
          )
        ] }, `deathgaze-${kitten.id}`, true, {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 171,
          columnNumber: 13
        }, this);
      })
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
      lineNumber: 74,
      columnNumber: 7
    }, this),
    actionNotification && /* @__PURE__ */ jsxDEV("div", { className: "fixed top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-auto px-5 py-2.5 rounded-2xl bg-slate-950/95 border-2 border-amber-400 text-amber-200 text-xs font-mono font-bold shadow-2xl shadow-amber-950 flex items-center gap-2.5 animate-in fade-in slide-in-from-top-3 duration-200", children: [
      /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-4 h-4 text-amber-400 animate-spin" }, void 0, false, {
        fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
        lineNumber: 217,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("span", { children: actionNotification }, void 0, false, {
        fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
        lineNumber: 218,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
      lineNumber: 216,
      columnNumber: 9
    }, this),
    showTacticalBar ? /* @__PURE__ */ jsxDEV("div", { className: "fixed bottom-36 left-4 z-40 flex flex-wrap items-center gap-2 pointer-events-auto p-1.5 rounded-3xl bg-slate-950/80 border border-amber-500/40 shadow-2xl backdrop-blur-md", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: handleTriggerMemorialCharger,
          className: "px-3.5 py-2 rounded-2xl bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 hover:from-amber-500 hover:to-yellow-400 text-black font-mono text-xs font-black flex items-center gap-2 shadow-xl shadow-amber-950/80 cursor-pointer active:scale-95 transition-all ring-2 ring-amber-300",
          title: "Uruchom Ładowarkę Pomnikową: Prześlij strumień energii kwantowej z Pomnika Mamy do wszystkich kotków",
          children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-black fill-current animate-bounce" }, void 0, false, {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 230,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "⚡ Ładowarka Pomnikowa (Prześlij Energię & Mruczenie)" }, void 0, false, {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 231,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 225,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: handleKillGnidaSalvo,
          className: "px-3.5 py-2 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-mono text-xs font-black flex items-center gap-2 shadow-xl shadow-red-950 cursor-pointer active:scale-95 transition-all ring-2 ring-red-400",
          title: "Zmasowany atak Śmiertelnym Wzrokiem wszystkich 8 kotków na agresywne malware",
          children: [
            /* @__PURE__ */ jsxDEV(Eye, { className: "w-4 h-4 text-yellow-300 animate-pulse" }, void 0, false, {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 239,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "🗡️ KILL GNIDA: Salwa Śmiertelnego Spojrzenia (0 ms)" }, void 0, false, {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 240,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 234,
          columnNumber: 11
        },
        this
      ),
      onNavigateToTab && /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => onNavigateToTab("healing"),
          className: "px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-400/50 text-amber-300 text-[11px] font-mono font-bold flex items-center gap-1 cursor-pointer",
          title: "Przejdź do pełnej podstrony Centrum Autonaprawy i Strażnika",
          children: /* @__PURE__ */ jsxDEV("span", { children: "Autonaprawa ↗" }, void 0, false, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 249,
            columnNumber: 15
          }, this)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 244,
          columnNumber: 13
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setShowTacticalBar(false),
          className: "p-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white text-xs font-mono font-bold cursor-pointer border border-slate-800",
          title: "Zamknij pasek akcji kotków",
          children: "✕"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 253,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
      lineNumber: 224,
      columnNumber: 9
    }, this) : /* @__PURE__ */ jsxDEV(
      "button",
      {
        onClick: () => setShowTacticalBar(true),
        className: "fixed bottom-36 left-4 z-40 px-3 py-1.5 rounded-xl bg-slate-950/90 hover:bg-slate-900 border border-amber-500/50 text-amber-300 font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-xl pointer-events-auto cursor-pointer",
        title: "Pokaż pasek akcji taktycznych kotków",
        children: /* @__PURE__ */ jsxDEV("span", { children: "⚡ Pasek Kotków" }, void 0, false, {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 267,
          columnNumber: 11
        }, this)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
        lineNumber: 262,
        columnNumber: 9
      },
      this
    ),
    showMemorialWidget ? /* @__PURE__ */ jsxDEV(
      "div",
      {
        className: "absolute bottom-6 right-6 pointer-events-auto group",
        children: /* @__PURE__ */ jsxDEV("div", { className: `relative p-3 rounded-3xl bg-slate-950/90 backdrop-blur border-2 transition-all duration-300 flex items-center gap-3 shadow-2xl ${isChargingAnimActive ? "border-amber-400 shadow-amber-500/60 scale-105 ring-4 ring-amber-500/40 bg-amber-950/40" : "border-amber-500/60 hover:border-amber-300"}`, children: [
          /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: "relative cursor-pointer",
              onClick: handleTriggerMemorialCharger,
              title: "Kliknij, aby przesłać energię z Pomnika do kotków",
              children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-3xl", children: "🐱🕊️" }, void 0, false, {
                  fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                  lineNumber: 286,
                  columnNumber: 15
                }, this),
                isChargingAnimActive && /* @__PURE__ */ jsxDEV("span", { className: "absolute -top-2 -right-2 text-base animate-ping", children: "⚡" }, void 0, false, {
                  fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                  lineNumber: 288,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 281,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("div", { className: "text-left font-mono", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-black text-amber-300 flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV("span", { onClick: handleTriggerMemorialCharger, className: "cursor-pointer hover:underline", children: "Pomnik Mamy „Iskra”" }, void 0, false, {
                fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                lineNumber: 294,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(Flower2, { className: "w-3.5 h-3.5 text-rose-400 animate-pulse" }, void 0, false, {
                fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                lineNumber: 295,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 293,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 mt-0.5", children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: handleTriggerMemorialCharger,
                  className: "text-[10px] text-amber-200/90 font-bold flex items-center gap-1 hover:text-amber-100 cursor-pointer",
                  children: [
                    /* @__PURE__ */ jsxDEV(Zap, { className: "w-3 h-3 text-amber-400" }, void 0, false, {
                      fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                      lineNumber: 303,
                      columnNumber: 19
                    }, this),
                    "Ładowarka: AKTYWNA"
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                  lineNumber: 299,
                  columnNumber: 17
                },
                this
              ),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] px-1.5 py-0.2 rounded bg-amber-500/30 text-amber-200 border border-amber-400/40", children: [
                memorial.memorialFlowersPlaced,
                " 💐"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                lineNumber: 306,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 298,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 mt-1", children: [
              onNavigateToTab && /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => onNavigateToTab("healing"),
                  className: "text-[9px] text-cyan-300 hover:text-cyan-200 underline cursor-pointer",
                  children: "Baza Pamięci ↗"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                  lineNumber: 313,
                  columnNumber: 19
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => setShowMemorialWidget(false),
                  className: "text-[9px] text-slate-500 hover:text-slate-300 ml-auto cursor-pointer",
                  title: "Zamknij podgląd pomnika",
                  children: "Zamknij ✕"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                  lineNumber: 320,
                  columnNumber: 17
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 311,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 292,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 276,
          columnNumber: 11
        }, this)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
        lineNumber: 273,
        columnNumber: 9
      },
      this
    ) : /* @__PURE__ */ jsxDEV(
      "button",
      {
        onClick: () => setShowMemorialWidget(true),
        className: "absolute bottom-6 right-6 pointer-events-auto px-3 py-1.5 rounded-2xl bg-slate-950/90 border border-amber-500/50 text-amber-300 font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-xl cursor-pointer",
        title: "Pokaż widget Pomnika Mamy",
        children: /* @__PURE__ */ jsxDEV("span", { children: "🐱🕊️ Pomnik Mamy" }, void 0, false, {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 337,
          columnNumber: 11
        }, this)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
        lineNumber: 332,
        columnNumber: 9
      },
      this
    ),
    kittens.map((kitten) => {
      const isDeathGazing = kitten.state === "DEATH_GAZE_STARE";
      const isCharging = isChargingAnimActive || kitten.state === "PURRING_RECHARGE";
      const isSleeping = kitten.isSleepingNearMom;
      return /* @__PURE__ */ jsxDEV(
        "div",
        {
          style: {
            left: `${kitten.x}%`,
            top: `${kitten.y}%`,
            transform: "translate(-50%, -50%)",
            transition: "left 0.12s ease-out, top 0.12s ease-out"
          },
          className: "absolute pointer-events-auto cursor-pointer group",
          onClick: () => {
            kittenDroneEngine.petKitten(kitten.id);
            setSelectedKitten(kitten);
          },
          title: `${kitten.name} | ${kitten.cuteAction}`,
          children: /* @__PURE__ */ jsxDEV("div", { className: "relative flex flex-col items-center", children: [
            isCharging && /* @__PURE__ */ jsxDEV("div", { className: "absolute -top-7 whitespace-nowrap px-2 py-0.5 rounded-full bg-amber-500 text-black text-[9px] font-mono font-black animate-bounce shadow-lg shadow-amber-500/60 z-50 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxDEV("span", { children: "💖 MRRRRR~ 432Hz" }, void 0, false, {
                fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                lineNumber: 368,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-2.5 h-2.5 text-rose-900" }, void 0, false, {
                fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                lineNumber: 369,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 367,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: `p-1.5 rounded-2xl border transition-all duration-200 flex items-center justify-center shadow-lg ${isDeathGazing ? "bg-red-950/90 border-red-400 text-white scale-140 shadow-red-500/80 animate-bounce ring-4 ring-red-500/50" : isCharging ? "bg-gradient-to-br from-amber-500/90 to-rose-500/90 border-amber-200 text-white scale-125 shadow-amber-500/70 ring-4 ring-amber-400/50 animate-pulse" : isSleeping ? "bg-amber-950/70 border-amber-400/60 text-amber-200 shadow-amber-500/30" : "bg-slate-950/80 border-amber-500/40 text-white hover:scale-110 shadow-amber-500/20"}`, children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-base sm:text-lg leading-none select-none", children: isDeathGazing ? "😾" : isCharging ? "😻" : kitten.avatarEmoji }, void 0, false, {
                fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                lineNumber: 384,
                columnNumber: 17
              }, this),
              isDeathGazing && /* @__PURE__ */ jsxDEV("div", { className: "absolute -top-1 flex gap-1", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-red-400 animate-ping" }, void 0, false, {
                  fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                  lineNumber: 391,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-red-400 animate-ping" }, void 0, false, {
                  fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                  lineNumber: 392,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                lineNumber: 390,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 374,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-6 whitespace-nowrap px-2 py-0.5 rounded-lg bg-black/95 border border-amber-500/50 text-[9px] font-mono text-amber-200 pointer-events-none shadow-xl z-50", children: [
              "🐾 ",
              kitten.name,
              ": ",
              kitten.cuteAction
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 398,
              columnNumber: 15
            }, this),
            isSleeping && !isCharging && /* @__PURE__ */ jsxDEV("span", { className: "absolute -top-3 text-[10px] animate-pulse", children: "💤" }, void 0, false, {
              fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
              lineNumber: 404,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 363,
            columnNumber: 13
          }, this)
        },
        kitten.id,
        false,
        {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 348,
          columnNumber: 11
        },
        this
      );
    }),
    selectedKitten && /* @__PURE__ */ jsxDEV("div", { className: "fixed bottom-24 right-4 z-50 pointer-events-auto p-4 rounded-2xl bg-slate-950/95 border-2 border-amber-500 text-white font-mono text-xs shadow-2xl max-w-sm w-full animate-in slide-in-from-bottom duration-200", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-800 pb-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xl", children: "🐱" }, void 0, false, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 416,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "font-black text-amber-300", children: [
            selectedKitten.name,
            " – Dron „Usuń Gnidę”"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 417,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 415,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setSelectedKitten(null),
            className: "text-slate-400 hover:text-white text-sm cursor-pointer",
            children: "✕"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 419,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
        lineNumber: 414,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-3 space-y-1.5 text-[11px]", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-100 text-[11px] leading-snug", children: [
          "„",
          selectedKitten.cuteAction,
          "”"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 428,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Podwarstwa Oprogramowania:" }, void 0, false, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 432,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold truncate max-w-[170px]", children: selectedKitten.currentSublayer }, void 0, false, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 433,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 431,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Zgładzone Śmiertelnym Wzrokiem:" }, void 0, false, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 436,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-rose-400 font-bold", children: [
            selectedKitten.gnidasKilledByDeathGaze,
            " gnid (0 ms)"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 437,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 435,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Puszystość / Morale:" }, void 0, false, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 440,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: "100% Puszystości ✨" }, void 0, false, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 441,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 439,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Poziom Energii:" }, void 0, false, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 444,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-bold", children: [
            selectedKitten.energyPercent,
            "%"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 445,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
          lineNumber: 443,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
        lineNumber: 427,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-3 pt-2 border-t border-slate-800 flex gap-2", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => {
              kittenDroneEngine.petKitten(selectedKitten.id);
            },
            className: "flex-1 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-300 font-bold text-[10px] flex items-center justify-center gap-1 cursor-pointer",
            children: [
              /* @__PURE__ */ jsxDEV(Heart, { className: "w-3 h-3 text-rose-400" }, void 0, false, {
                fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                lineNumber: 456,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Pogłaszcz" }, void 0, false, {
                fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                lineNumber: 457,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 450,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => {
              kittenDroneEngine.triggerKittenDeathGaze(`gnida_${selectedKitten.name.toLowerCase()}.bin`, selectedKitten.x, selectedKitten.y);
              setSelectedKitten(null);
            },
            className: "flex-1 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-[10px] flex items-center justify-center gap-1 cursor-pointer",
            children: [
              /* @__PURE__ */ jsxDEV(Eye, { className: "w-3 h-3 text-yellow-300" }, void 0, false, {
                fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                lineNumber: 466,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Morduj Wzrokiem (0 ms)!" }, void 0, false, {
                fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
                lineNumber: 467,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
            lineNumber: 459,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
        lineNumber: 449,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
      lineNumber: 413,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/KittenDronesOverlay.tsx",
    lineNumber: 72,
    columnNumber: 5
  }, this);
};

