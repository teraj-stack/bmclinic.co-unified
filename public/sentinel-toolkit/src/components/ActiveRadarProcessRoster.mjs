import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useMemo = __vite__cjsImport1_react["useMemo"];
import {
  Activity,
  RefreshCw,
  Skull,
  Search,
  Zap
} from "/sentinel-toolkit/vendor/lucide-react.js";
import { getGnidaThreatScore, getThreatColor } from "/sentinel-toolkit/src/components/MilitaryRadarScanner.mjs";
export const ActiveRadarProcessRoster = ({
  gnidas,
  selectedTargetId,
  sweepAngle,
  sweepSpeedRpm,
  illuminatedGnidaIds,
  isForceRefreshing,
  onSelectTarget,
  onTriggerOmniScan,
  onSpawnGnida,
  onTriggerCascade,
  onOpenDossier,
  systemIntegrityPercent
}) => {
  const [filterMode, setFilterMode] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const activeCount = useMemo(() => gnidas.filter((g) => g.state !== "ZNISZCZONA").length, [gnidas]);
  const purgedCount = useMemo(() => gnidas.filter((g) => g.state === "ZNISZCZONA").length, [gnidas]);
  const criticalCount = useMemo(() => gnidas.filter((g) => getGnidaThreatScore(g) >= 80).length, [gnidas]);
  const filteredGnidas = useMemo(() => {
    let list = gnidas;
    if (filterMode === "ACTIVE") {
      list = list.filter((g) => g.state !== "ZNISZCZONA");
    } else if (filterMode === "CRITICAL") {
      list = list.filter((g) => getGnidaThreatScore(g) >= 80);
    } else if (filterMode === "PURGED") {
      list = list.filter((g) => g.state === "ZNISZCZONA");
    }
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (g) => g.name.toLowerCase().includes(q) || g.activeProcessName.toLowerCase().includes(q) || g.typeLabel.toLowerCase().includes(q) || g.associatedIONodeId.toLowerCase().includes(q)
      );
    }
    return list;
  }, [gnidas, filterMode, searchTerm]);
  return /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-slate-900/95 border border-emerald-800/70 shadow-2xl space-y-3.5 relative overflow-hidden backdrop-blur-md", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "radar-scanline-effect" }, void 0, false, {
      fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
      lineNumber: 72,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-slate-800/80", children: [
      /* @__PURE__ */ jsxDEV("div", { children: /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-sm", children: /* @__PURE__ */ jsxDEV(Activity, { className: "w-4 h-4 text-emerald-400 animate-pulse" }, void 0, false, {
          fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
          lineNumber: 79,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
          lineNumber: 78,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-black text-white font-mono tracking-wide", children: "AKTYWNY RADAR: WYKRYTE PROCESY (GNIDY)" }, void 0, false, {
              fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
              lineNumber: 83,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-600 animate-pulse", children: "X-BAND 9.4 GHz" }, void 0, false, {
              fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
              lineNumber: 86,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
            lineNumber: 82,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-emerald-400/90 flex items-center gap-2 mt-0.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" }, void 0, false, {
              fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
              lineNumber: 91,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Kąt wiązki: ",
              Math.round(sweepAngle),
              "° | Echa w locie: ",
              activeCount,
              " | ",
              sweepSpeedRpm,
              " RPM"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
              lineNumber: 92,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
            lineNumber: 90,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
          lineNumber: 81,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
        lineNumber: 77,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
        lineNumber: 76,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 flex-wrap", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: onTriggerOmniScan,
            disabled: isForceRefreshing,
            className: "px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-emerald-300 border border-emerald-700/60 text-xs font-mono font-bold flex items-center gap-1 transition-all cursor-pointer shadow-sm hover:border-emerald-400 active:scale-95",
            title: "Wymuś pełny skan dookólny 360° i odświeżenie echa procesów",
            children: [
              /* @__PURE__ */ jsxDEV(RefreshCw, { className: `w-3 h-3 ${isForceRefreshing ? "animate-spin text-emerald-400" : ""}` }, void 0, false, {
                fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                lineNumber: 106,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: isForceRefreshing ? "Odświeżanie..." : "Odśwież Skan" }, void 0, false, {
                fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                lineNumber: 107,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
            lineNumber: 100,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: onSpawnGnida,
            className: "px-2.5 py-1 rounded-lg bg-purple-950/80 hover:bg-purple-900 text-purple-300 border border-purple-700/60 text-xs font-mono font-bold flex items-center gap-1 transition-all cursor-pointer shadow-sm active:scale-95",
            title: "Wypuść nową wrogą gnidę na ekran radaru",
            children: [
              /* @__PURE__ */ jsxDEV(Skull, { className: "w-3 h-3 text-purple-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                lineNumber: 115,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "+ Wypuść Gnidę" }, void 0, false, {
                fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                lineNumber: 116,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
            lineNumber: 110,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
        lineNumber: 99,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
      lineNumber: 75,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "relative", children: [
        /* @__PURE__ */ jsxDEV(Search, { className: "w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" }, void 0, false, {
          fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
          lineNumber: 124,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          "input",
          {
            type: "text",
            value: searchTerm,
            onChange: (e) => setSearchTerm(e.target.value),
            placeholder: "Szukaj procesu (np. flutter, hook, wiper, PID)...",
            className: "w-full pl-8 pr-7 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 focus:outline-none focus:border-emerald-500 placeholder:text-slate-600"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
            lineNumber: 125,
            columnNumber: 11
          },
          this
        ),
        searchTerm && /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setSearchTerm(""),
            className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs font-mono",
            children: "✕"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
            lineNumber: 133,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
        lineNumber: 123,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 overflow-x-auto pb-0.5 text-[11px] font-mono", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setFilterMode("ALL"),
            className: `px-2 py-0.5 rounded-lg border transition-colors cursor-pointer ${filterMode === "ALL" ? "bg-emerald-950 text-emerald-300 border-emerald-500 font-bold" : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"}`,
            children: [
              "Wszystkie (",
              gnidas.length,
              ")"
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
            lineNumber: 144,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setFilterMode("ACTIVE"),
            className: `px-2 py-0.5 rounded-lg border transition-colors cursor-pointer ${filterMode === "ACTIVE" ? "bg-red-950 text-red-300 border-red-500 font-bold" : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"}`,
            children: [
              "Aktywne (",
              activeCount,
              ")"
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
            lineNumber: 154,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setFilterMode("CRITICAL"),
            className: `px-2 py-0.5 rounded-lg border transition-colors cursor-pointer ${filterMode === "CRITICAL" ? "bg-rose-950 text-rose-300 border-rose-500 font-bold" : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"}`,
            children: [
              "Krytyczne (",
              criticalCount,
              ")"
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
            lineNumber: 164,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setFilterMode("PURGED"),
            className: `px-2 py-0.5 rounded-lg border transition-colors cursor-pointer ${filterMode === "PURGED" ? "bg-purple-950 text-purple-300 border-purple-500 font-bold" : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"}`,
            children: [
              "Ubite (",
              purgedCount,
              ")"
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
            lineNumber: 174,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
        lineNumber: 143,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
      lineNumber: 122,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "space-y-2 max-h-[380px] overflow-y-auto pr-1", children: filteredGnidas.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "p-6 text-center text-slate-500 text-xs font-mono bg-slate-950/60 rounded-xl border border-slate-800", children: "Brak procesów spełniających kryteria filtru." }, void 0, false, {
      fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
      lineNumber: 190,
      columnNumber: 11
    }, this) : filteredGnidas.map((gnida) => {
      const score = getGnidaThreatScore(gnida);
      const colorCfg = getThreatColor(score);
      const isSelected = gnida.id === selectedTargetId;
      const isDestroyed = gnida.state === "ZNISZCZONA";
      const lastIlluminated = illuminatedGnidaIds[gnida.id] || 0;
      const isIlluminated = Boolean(Date.now() - lastIlluminated < 1400) || isForceRefreshing;
      const processPid = 3e3 + Math.abs(gnida.id.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) % 6e3);
      return /* @__PURE__ */ jsxDEV(
        "div",
        {
          onClick: () => onSelectTarget(gnida.id),
          className: `p-3 rounded-xl border transition-all cursor-pointer relative overflow-hidden text-xs font-mono ${isIlluminated ? "radar-hit-active" : ""} ${isSelected ? "bg-slate-950 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)] ring-1 ring-emerald-500/50" : "bg-slate-950/80 hover:bg-slate-900 border-slate-800 hover:border-slate-700"}`,
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 min-w-0", children: [
                /* @__PURE__ */ jsxDEV(
                  "span",
                  {
                    className: `w-2.5 h-2.5 rounded-full flex-shrink-0 ${!isDestroyed ? "radar-ping-dot" : ""}`,
                    style: {
                      backgroundColor: isDestroyed ? "#64748b" : colorCfg.hex,
                      boxShadow: isDestroyed ? "none" : `0 0 8px ${colorCfg.glowHex}`
                    }
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                    lineNumber: 221,
                    columnNumber: 21
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-white truncate text-[13px]", children: gnida.activeProcessName }, void 0, false, {
                  fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                  lineNumber: 230,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.2 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-400", children: [
                  "PID: ",
                  processPid
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                  lineNumber: 233,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                lineNumber: 219,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 flex-shrink-0", children: [
                !isDestroyed && /* @__PURE__ */ jsxDEV("div", { className: "flex items-end gap-0.5 h-3", title: "Poziom sygnału echa radarowego 9.4 GHz", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "w-1 h-1.5 bg-emerald-400 rounded-xs" }, void 0, false, {
                    fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                    lineNumber: 242,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "w-1 h-2.5 bg-emerald-400 rounded-xs" }, void 0, false, {
                    fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                    lineNumber: 243,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "w-1 h-3 bg-emerald-400 rounded-xs" }, void 0, false, {
                    fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                    lineNumber: 244,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "w-1 h-3.5 bg-emerald-400/60 rounded-xs" }, void 0, false, {
                    fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                    lineNumber: 245,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                  lineNumber: 241,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "span",
                  {
                    className: `px-2 py-0.5 rounded text-[10px] font-black ${isDestroyed ? "bg-slate-900 text-slate-400 border border-slate-700" : "text-white"}`,
                    style: {
                      backgroundColor: isDestroyed ? void 0 : colorCfg.hex
                    },
                    children: isDestroyed ? "100% PURGED" : `${score}% THREAT`
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                    lineNumber: 249,
                    columnNumber: 21
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                lineNumber: 238,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
              lineNumber: 218,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "mt-2 grid grid-cols-3 gap-2 text-[10px] text-slate-400 pt-1.5 border-t border-slate-900", children: [
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block", children: "AZYMUT / KĄT" }, void 0, false, {
                  fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                  lineNumber: 267,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-300 font-bold", children: [
                  gnida.bearingDeg,
                  "°"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                  lineNumber: 268,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                lineNumber: 266,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block", children: "DYSTANS (KM)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                  lineNumber: 271,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold", children: [
                  Math.round(gnida.distanceRatio * 100),
                  " KM"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                  lineNumber: 272,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                lineNumber: 270,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block", children: "ZAINFEKOWANY WĘZEŁ" }, void 0, false, {
                  fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                  lineNumber: 275,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-bold truncate block", children: gnida.associatedIONodeId }, void 0, false, {
                  fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                  lineNumber: 276,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                lineNumber: 274,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
              lineNumber: 265,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "mt-2.5 pt-2 border-t border-slate-900/90 flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500 truncate flex items-center gap-1", children: isIlluminated ? /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold flex items-center gap-1", children: [
                /* @__PURE__ */ jsxDEV(Zap, { className: "w-3 h-3 text-emerald-400 animate-pulse" }, void 0, false, {
                  fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                  lineNumber: 285,
                  columnNumber: 25
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "ECHO WIĄZKI RADARU: WYKRYTY" }, void 0, false, {
                  fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                  lineNumber: 286,
                  columnNumber: 25
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                lineNumber: 284,
                columnNumber: 23
              }, this) : gnida.typeLabel }, void 0, false, {
                fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                lineNumber: 282,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: (e) => {
                      e.stopPropagation();
                      onSelectTarget(gnida.id);
                      onOpenDossier(gnida.id);
                    },
                    className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-[10px] transition-colors cursor-pointer",
                    title: "Otwórz pełne dossier kryminalistyczne procesu",
                    children: "Dossier"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                    lineNumber: 294,
                    columnNumber: 21
                  },
                  this
                ),
                !isDestroyed && /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: (e) => {
                      e.stopPropagation();
                      onTriggerCascade(gnida);
                    },
                    className: "px-2 py-0.5 rounded bg-red-700 hover:bg-red-600 text-white font-bold text-[10px] transition-all cursor-pointer shadow-sm hover:scale-105 active:scale-95",
                    title: "Natychmiastowy ubój i kordon sanitarny 0 ms",
                    children: "Ubój (0 ms)"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                    lineNumber: 307,
                    columnNumber: 23
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
                lineNumber: 293,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
              lineNumber: 281,
              columnNumber: 17
            }, this)
          ]
        },
        gnida.id,
        true,
        {
          fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
          lineNumber: 206,
          columnNumber: 15
        },
        this
      );
    }) }, void 0, false, {
      fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
      lineNumber: 188,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400", children: [
      /* @__PURE__ */ jsxDEV("span", { children: [
        "Skaner X-Band • Odświeżanie: Ciągłe (",
        sweepSpeedRpm,
        " RPM)"
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
        lineNumber: 328,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: [
        "Monolit: ",
        systemIntegrityPercent,
        "%"
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
        lineNumber: 329,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
      lineNumber: 327,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ActiveRadarProcessRoster.tsx",
    lineNumber: 70,
    columnNumber: 5
  }, this);
};

