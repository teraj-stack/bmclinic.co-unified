import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  Bot,
  Crosshair,
  Radio,
  Eye
} from "/sentinel-shield/vendor/lucide-react.js";
import { droneSquadronEngine } from "/sentinel-shield/src/utils/droneSquadronEngine.mjs";
export const DroneInterAppPatrolOverlay = ({
  isMinimalLoadingMode = false,
  onNavigateToTab
}) => {
  const [squadron, setSquadron] = useState(() => droneSquadronEngine.getState());
  const [selectedDrone, setSelectedDrone] = useState(null);
  const [showDrones, setShowDrones] = useState(true);
  useEffect(() => {
    const unsub = droneSquadronEngine.subscribe(setSquadron);
    return () => unsub();
  }, []);
  if (isMinimalLoadingMode) {
    return null;
  }
  if (!showDrones || !squadron.isActive) {
    return /* @__PURE__ */ jsxDEV(
      "button",
      {
        onClick: () => setShowDrones(true),
        className: "fixed bottom-20 left-4 z-40 px-3 py-1.5 rounded-xl bg-slate-950/90 hover:bg-slate-900 border border-cyan-500/50 text-cyan-300 font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-xl shadow-cyan-950/50 cursor-pointer pointer-events-auto",
        title: "Pokaż 20 patrolujących dronów w tle aplikacji",
        children: [
          /* @__PURE__ */ jsxDEV(Eye, { className: "w-3.5 h-3.5" }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 38,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Eskadra Dronów (20)" }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 39,
            columnNumber: 9
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
        lineNumber: 33,
        columnNumber: 7
      },
      this
    );
  }
  return /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 pointer-events-none z-30 overflow-hidden", children: [
    /* @__PURE__ */ jsxDEV("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", children: [
      /* @__PURE__ */ jsxDEV("defs", { children: [
        /* @__PURE__ */ jsxDEV("linearGradient", { id: "droneLaserGrad", x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
          /* @__PURE__ */ jsxDEV("stop", { offset: "0%", stopColor: "#22d3ee", stopOpacity: "0.9" }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 50,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("stop", { offset: "100%", stopColor: "#ef4444", stopOpacity: "1" }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 51,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
          lineNumber: 49,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("filter", { id: "laserGlow", children: [
          /* @__PURE__ */ jsxDEV("feGaussianBlur", { stdDeviation: "2.5", result: "coloredBlur" }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 54,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("feMerge", { children: [
            /* @__PURE__ */ jsxDEV("feMergeNode", { in: "coloredBlur" }, void 0, false, {
              fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
              lineNumber: 56,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("feMergeNode", { in: "SourceGraphic" }, void 0, false, {
              fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
              lineNumber: 57,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 55,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
          lineNumber: 53,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
        lineNumber: 48,
        columnNumber: 9
      }, this),
      squadron.drones.map((drone) => {
        if (!drone.activeLaserBeamTarget) return null;
        return /* @__PURE__ */ jsxDEV("g", { children: [
          /* @__PURE__ */ jsxDEV(
            "line",
            {
              x1: `${drone.x}%`,
              y1: `${drone.y}%`,
              x2: `${drone.activeLaserBeamTarget.x}%`,
              y2: `${drone.activeLaserBeamTarget.y}%`,
              stroke: "url(#droneLaserGrad)",
              strokeWidth: "3.5",
              filter: "url(#laserGlow)",
              strokeDasharray: "6,4",
              className: "animate-pulse"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
              lineNumber: 67,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "circle",
            {
              cx: `${drone.activeLaserBeamTarget.x}%`,
              cy: `${drone.activeLaserBeamTarget.y}%`,
              r: "12",
              fill: "#ef4444",
              opacity: "0.6",
              className: "animate-ping"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
              lineNumber: 78,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "circle",
            {
              cx: `${drone.activeLaserBeamTarget.x}%`,
              cy: `${drone.activeLaserBeamTarget.y}%`,
              r: "6",
              fill: "#fbbf24"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
              lineNumber: 86,
              columnNumber: 15
            },
            this
          )
        ] }, `laser-${drone.id}`, true, {
          fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
          lineNumber: 66,
          columnNumber: 13
        }, this);
      })
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
      lineNumber: 47,
      columnNumber: 7
    }, this),
    squadron.drones.map((drone, idx) => {
      const isAttacking = drone.mode === "ENGAGING_TARGET" || drone.mode === "PERMANENT_INACTIVATION";
      const isScanning = drone.mode === "SCANNING_TERRAIN";
      const isOutside = drone.translocationState === "OUTSIDE_PERIMETER_SWEEP";
      return /* @__PURE__ */ jsxDEV(
        "div",
        {
          style: {
            left: `${drone.x}%`,
            top: `${drone.y}%`,
            transform: "translate(-50%, -50%)",
            transition: "left 0.1s linear, top 0.1s linear"
          },
          className: "absolute pointer-events-auto cursor-pointer group",
          onClick: () => setSelectedDrone(drone),
          title: `${drone.callsign} | ${drone.sector} | Status: ${drone.mode} ${isOutside ? "(POZA BARIERĄ - BEZZWROTNY SWEEP)" : ""}`,
          children: /* @__PURE__ */ jsxDEV("div", { className: "relative flex flex-col items-center", children: [
            /* @__PURE__ */ jsxDEV("div", { className: `p-1.5 rounded-xl border flex items-center justify-center transition-all duration-300 shadow-lg ${isAttacking ? "bg-red-950/90 border-red-400 text-red-200 shadow-red-500/60 scale-125 animate-bounce" : isOutside ? "bg-purple-950/90 border-purple-400 text-purple-200 shadow-purple-500/50 ring-2 ring-purple-500/40" : isScanning ? "bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-cyan-500/30" : "bg-slate-950/80 border-indigo-500/50 text-indigo-300 shadow-indigo-500/20"}`, children: [
              /* @__PURE__ */ jsxDEV(Bot, { className: `w-3.5 h-3.5 sm:w-4 sm:h-4 ${isAttacking ? "text-yellow-300" : isOutside ? "text-purple-300" : "text-cyan-300"}` }, void 0, false, {
                fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
                lineNumber: 129,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: `absolute -inset-1 rounded-xl border border-dashed opacity-40 animate-spin ${isAttacking ? "border-red-400" : isOutside ? "border-purple-400" : "border-cyan-400"}`, style: { animationDuration: "3s" } }, void 0, false, {
                fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
                lineNumber: 132,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
              lineNumber: 120,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-5 whitespace-nowrap px-1.5 py-0.5 rounded bg-black/90 border border-slate-700 text-[9px] font-mono text-slate-300 pointer-events-none shadow-md z-40", children: [
              drone.callsign,
              " ",
              isOutside && "🌌 [POZA BARIERĄ]"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
              lineNumber: 138,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: `w-1.5 h-1.5 rounded-full mt-0.5 ${isAttacking ? "bg-red-400 animate-ping" : isOutside ? "bg-purple-400 animate-pulse" : isScanning ? "bg-cyan-400" : "bg-emerald-400"}` }, void 0, false, {
              fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
              lineNumber: 143,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 117,
            columnNumber: 13
          }, this)
        },
        drone.id,
        false,
        {
          fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
          lineNumber: 104,
          columnNumber: 11
        },
        this
      );
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "fixed bottom-4 left-4 z-40 pointer-events-auto flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("div", { className: "px-3.5 py-2 rounded-2xl bg-slate-950/90 backdrop-blur border border-indigo-500/50 text-white font-mono text-xs shadow-2xl flex items-center gap-3", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "relative flex items-center justify-center", children: [
          /* @__PURE__ */ jsxDEV(Bot, { className: "w-4 h-4 text-cyan-400 animate-pulse" }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 156,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400" }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 157,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
          lineNumber: 155,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-bold text-indigo-300 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "ESKADRA DRONÓW: 20/20" }, void 0, false, {
              fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
              lineNumber: 161,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" }, void 0, false, {
              fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
              lineNumber: 162,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 160,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-slate-400", children: [
            "Patrol między aplikacjami • ",
            squadron.squadronMode
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 164,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
          lineNumber: 159,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
        lineNumber: 154,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1 pl-2 border-l border-slate-800", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => droneSquadronEngine.setSquadronMode("AUTONOMOUS_INTER_APP_PATROL"),
            className: `px-2 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${squadron.squadronMode === "AUTONOMOUS_INTER_APP_PATROL" ? "bg-indigo-600 text-white" : "bg-slate-900 text-slate-400 hover:text-white"}`,
            title: "Swobodny patrol terenu między aplikacjami",
            children: "Patrol"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 171,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => droneSquadronEngine.setSquadronMode("DEFENSIVE_SWARM"),
            className: `px-2 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${squadron.squadronMode === "DEFENSIVE_SWARM" ? "bg-cyan-600 text-white" : "bg-slate-900 text-slate-400 hover:text-white"}`,
            title: "Formacja defensywnego roju wokół bazy",
            children: "Rój"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 182,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => droneSquadronEngine.translocateAllDronesOutsideBase(),
            className: "px-2 py-1 rounded-lg bg-purple-900/80 hover:bg-purple-800 border border-purple-500/60 text-purple-200 text-[10px] font-bold shadow cursor-pointer flex items-center gap-1",
            title: "Translokacja kwantowa dronów na zewnątrz bazy (przenikanie bez naruszenia tarczy, powrót niemożliwy)",
            children: [
              /* @__PURE__ */ jsxDEV(Radio, { className: "w-3 h-3 text-purple-300 animate-spin" }, void 0, false, {
                fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
                lineNumber: 198,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Translokacja" }, void 0, false, {
                fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
                lineNumber: 199,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 193,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => droneSquadronEngine.engageAndPermanentlyInactivateGnida("stealth_rootkit_gnida.sys"),
            className: "px-2 py-1 rounded-lg bg-red-600/90 hover:bg-red-500 text-white text-[10px] font-bold shadow cursor-pointer flex items-center gap-1",
            title: "Rozpoznaj gnidę i wykonaj automatyczny atak dronem z permanentną inaktywacją",
            children: [
              /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-3 h-3" }, void 0, false, {
                fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
                lineNumber: 206,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Atak Drona" }, void 0, false, {
                fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
                lineNumber: 207,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 201,
            columnNumber: 13
          },
          this
        ),
        onNavigateToTab && /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => onNavigateToTab("healing"),
            className: "px-2 py-1 rounded-lg bg-indigo-950 hover:bg-indigo-900 border border-indigo-500/60 text-cyan-300 text-[10px] font-bold shadow cursor-pointer",
            title: "Przejdź do pełnej podstrony Centrum Autonaprawy i Strażnika",
            children: "Panel ↗"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 210,
            columnNumber: 15
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setShowDrones(false),
            className: "p-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer border border-slate-800",
            title: "Zamknij / Zwiń panel i drony",
            children: "✕"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 218,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
        lineNumber: 170,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
      lineNumber: 153,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
      lineNumber: 152,
      columnNumber: 7
    }, this),
    selectedDrone && /* @__PURE__ */ jsxDEV("div", { className: "fixed bottom-20 left-4 z-50 pointer-events-auto p-4 rounded-2xl bg-slate-950/95 border-2 border-cyan-500 text-white font-mono text-xs shadow-2xl max-w-sm w-full animate-in slide-in-from-bottom duration-200", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-800 pb-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(Bot, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 234,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-white", children: selectedDrone.callsign }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 235,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
          lineNumber: 233,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setSelectedDrone(null),
            className: "text-slate-400 hover:text-white text-sm cursor-pointer",
            children: "✕"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 237,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
        lineNumber: 232,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-3 space-y-1.5 text-[11px]", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Aktualny Sektor/App:" }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 247,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold truncate max-w-[170px]", children: selectedDrone.sector }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 248,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
          lineNumber: 246,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Stan Translokacji:" }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 251,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: `font-bold ${selectedDrone.translocationState === "OUTSIDE_PERIMETER_SWEEP" ? "text-purple-300" : "text-emerald-300"}`, children: selectedDrone.translocationState === "OUTSIDE_PERIMETER_SWEEP" ? "Poza barierą (Bez powrotu)" : "Wewnątrz bazy" }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 252,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
          lineNumber: 250,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Wektor Działania:" }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 257,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-indigo-300", children: selectedDrone.assignedVector }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 258,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
          lineNumber: 256,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Tryb Operacyjny:" }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 261,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: selectedDrone.mode }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 262,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
          lineNumber: 260,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Częstotliwość Lasera:" }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 265,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-purple-300", children: [
            selectedDrone.laserFrequencyThz,
            " THz"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 266,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
          lineNumber: 264,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Unieszkodliwionych Gnid:" }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 269,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-yellow-400 font-bold", children: selectedDrone.targetsNeutralizedCount }, void 0, false, {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 270,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
          lineNumber: 268,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
        lineNumber: 245,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-3 pt-2 border-t border-slate-800 flex gap-2", children: [
        selectedDrone.translocationState === "INSIDE_BASE" && /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => {
              droneSquadronEngine.translocateDroneOutsideBase(selectedDrone.id);
              setSelectedDrone(null);
            },
            className: "flex-1 py-1.5 rounded-xl bg-purple-800 hover:bg-purple-700 text-purple-200 font-bold text-[10px] flex items-center justify-center gap-1 cursor-pointer",
            title: "Translokacja kwantowa na zewnątrz bazy (bez naruszenia tarczy, powrót niemożliwy)",
            children: [
              /* @__PURE__ */ jsxDEV(Radio, { className: "w-3 h-3 text-purple-300 animate-spin" }, void 0, false, {
                fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
                lineNumber: 284,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Translokuj na Zewnątrz" }, void 0, false, {
                fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
                lineNumber: 285,
                columnNumber: 17
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 276,
            columnNumber: 15
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => {
              droneSquadronEngine.engageAndPermanentlyInactivateGnida(
                "targeted_gnida_in_sector.bin",
                selectedDrone.sector,
                selectedDrone.x,
                selectedDrone.y
              );
              setSelectedDrone(null);
            },
            className: "flex-1 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-[10px] flex items-center justify-center gap-1 cursor-pointer",
            children: [
              /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-3 h-3" }, void 0, false, {
                fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
                lineNumber: 301,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Atak & Inaktywacja" }, void 0, false, {
                fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
                lineNumber: 302,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
            lineNumber: 289,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
        lineNumber: 274,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
      lineNumber: 231,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/DroneInterAppPatrolOverlay.tsx",
    lineNumber: 45,
    columnNumber: 5
  }, this);
};

