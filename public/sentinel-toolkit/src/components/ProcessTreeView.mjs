import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import {
  GitFork,
  FolderTree,
  ShieldAlert,
  Skull,
  ChevronRight,
  ChevronDown,
  AlertTriangle,
  CornerDownRight,
  Lock,
  Ban,
  Activity,
  Compass,
  Flame,
  ShieldCheck
} from "/sentinel-toolkit/vendor/lucide-react.js";
export const ProcessTreeView = ({
  processes,
  onKillProcess,
  onKillProcessTree,
  onSuspendTree,
  onSabotageTree
}) => {
  const [selectedPid, setSelectedPid] = useState(8932);
  const [expandedPids, setExpandedPids] = useState({
    1044: true,
    3840: true,
    4820: true,
    8932: true
  });
  const toggleExpand = (pid) => {
    setExpandedPids((prev) => ({
      ...prev,
      [pid]: !prev[pid]
    }));
  };
  const processMap = /* @__PURE__ */ new Map();
  processes.forEach((p) => processMap.set(p.pid, p));
  const childrenMap = /* @__PURE__ */ new Map();
  const rootProcesses = [];
  processes.forEach((p) => {
    if (p.ppid && processMap.has(p.ppid) && p.ppid !== p.pid) {
      const list = childrenMap.get(p.ppid) || [];
      list.push(p);
      childrenMap.set(p.ppid, list);
    } else {
      rootProcesses.push(p);
    }
  });
  const getLineageChain = (pid) => {
    if (!pid) return [];
    const chain = [];
    let current = processMap.get(pid);
    while (current) {
      chain.unshift(current);
      if (current.ppid && current.ppid !== current.pid && processMap.has(current.ppid)) {
        current = processMap.get(current.ppid);
      } else {
        break;
      }
    }
    return chain;
  };
  const selectedProcess = selectedPid ? processMap.get(selectedPid) : null;
  const lineageChain = getLineageChain(selectedPid);
  const isSelectedRogue = selectedProcess?.isRogue || selectedProcess?.isTopMost || selectedProcess?.hasFlutterDll;
  const parentOfSelected = selectedProcess?.ppid ? processMap.get(selectedProcess.ppid) : null;
  const renderTreeNode = (proc, depth = 0) => {
    const children = childrenMap.get(proc.pid) || [];
    const hasChildren = children.length > 0;
    const isExpanded = expandedPids[proc.pid] ?? true;
    const isSelected = selectedPid === proc.pid;
    const windows = proc.windows || [];
    const isRunning = proc.status === "running";
    const isTerminated = proc.status === "terminated";
    const isQuarantined = proc.status === "quarantined";
    const isPeCorrupted = proc.status === "pe_corrupted";
    const isSuspended = proc.status === "suspended";
    return /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxDEV(
        "div",
        {
          onClick: () => setSelectedPid(proc.pid),
          className: `group flex flex-col sm:flex-row sm:items-center justify-between p-2.5 rounded-xl border transition-all cursor-pointer select-none ${isSelected ? "bg-purple-950/60 border-purple-500 shadow-md shadow-purple-950/50 ring-1 ring-purple-500/50" : proc.isRogue || proc.isTopMost ? "bg-red-950/30 border-red-800/80 hover:border-red-600" : proc.isParentDropper ? "bg-amber-950/30 border-amber-800/80 hover:border-amber-600" : "bg-slate-900/80 border-slate-800 hover:border-slate-700"}`,
          style: { marginLeft: `${Math.min(depth * 20, 100)}px` },
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 min-w-0", children: [
              hasChildren || windows.length > 0 ? /* @__PURE__ */ jsxDEV(
                "button",
                {
                  type: "button",
                  onClick: (e) => {
                    e.stopPropagation();
                    toggleExpand(proc.pid);
                  },
                  className: "w-5 h-5 flex items-center justify-center rounded bg-slate-800 text-slate-400 hover:text-white",
                  children: isExpanded ? /* @__PURE__ */ jsxDEV(ChevronDown, { className: "w-3.5 h-3.5" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                    lineNumber: 118,
                    columnNumber: 31
                  }, this) : /* @__PURE__ */ jsxDEV(ChevronRight, { className: "w-3.5 h-3.5" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                    lineNumber: 118,
                    columnNumber: 73
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 110,
                  columnNumber: 15
                },
                this
              ) : /* @__PURE__ */ jsxDEV("div", { className: "w-5 h-5 flex items-center justify-center text-slate-600", children: /* @__PURE__ */ jsxDEV(CornerDownRight, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 122,
                columnNumber: 17
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 121,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: isPeCorrupted ? /* @__PURE__ */ jsxDEV("div", { className: "w-6 h-6 rounded-lg bg-rose-950 border border-rose-600 flex items-center justify-center text-rose-400", children: /* @__PURE__ */ jsxDEV(Skull, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 130,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 129,
                columnNumber: 17
              }, this) : isQuarantined ? /* @__PURE__ */ jsxDEV("div", { className: "w-6 h-6 rounded-lg bg-purple-950 border border-purple-600 flex items-center justify-center text-purple-400", children: /* @__PURE__ */ jsxDEV(Lock, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 134,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 133,
                columnNumber: 17
              }, this) : isTerminated ? /* @__PURE__ */ jsxDEV("div", { className: "w-6 h-6 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-500", children: /* @__PURE__ */ jsxDEV(Ban, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 138,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 137,
                columnNumber: 17
              }, this) : proc.isRogue || proc.isTopMost ? /* @__PURE__ */ jsxDEV("div", { className: "w-6 h-6 rounded-lg bg-red-600/30 border border-red-500 flex items-center justify-center text-red-400 animate-pulse", children: /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 142,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 141,
                columnNumber: 17
              }, this) : proc.isParentDropper ? /* @__PURE__ */ jsxDEV("div", { className: "w-6 h-6 rounded-lg bg-amber-600/30 border border-amber-500 flex items-center justify-center text-amber-400", children: /* @__PURE__ */ jsxDEV(AlertTriangle, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 146,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 145,
                columnNumber: 17
              }, this) : /* @__PURE__ */ jsxDEV("div", { className: "w-6 h-6 rounded-lg bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400", children: /* @__PURE__ */ jsxDEV(Activity, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 150,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 149,
                columnNumber: 17
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 127,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "truncate", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: `text-xs font-mono font-bold ${isTerminated ? "line-through text-slate-500" : "text-white"}`, children: proc.name }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                    lineNumber: 158,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800", children: [
                    "PID: ",
                    /* @__PURE__ */ jsxDEV("strong", { className: "text-slate-200", children: proc.pid }, void 0, false, {
                      fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                      lineNumber: 162,
                      columnNumber: 24
                    }, this),
                    " ",
                    proc.ppid ? `(PPID: ${proc.ppid})` : ""
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                    lineNumber: 161,
                    columnNumber: 17
                  }, this),
                  proc.isParentDropper && /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] px-1.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold font-mono", children: "⚠️ PARENT DROPPER" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                    lineNumber: 167,
                    columnNumber: 19
                  }, this),
                  proc.isRogue && /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] px-1.5 py-0.5 rounded bg-red-950 text-red-300 border border-red-800 font-bold font-mono", children: "⚡ ROGUE FLUTTER" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                    lineNumber: 172,
                    columnNumber: 19
                  }, this),
                  proc.isTopMost && /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800 font-mono", children: "WS_EX_TOPMOST" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                    lineNumber: 177,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 157,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 truncate mt-0.5", children: proc.windowTitle || proc.filePath }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 182,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 156,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 107,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 mt-2 sm:mt-0 pl-7 sm:pl-0", children: [
              /* @__PURE__ */ jsxDEV(
                "span",
                {
                  className: `text-[10px] font-mono px-2 py-0.5 rounded font-semibold ${isPeCorrupted ? "bg-rose-950 text-rose-300 border border-rose-700" : isQuarantined ? "bg-purple-950 text-purple-300 border border-purple-700" : isTerminated ? "bg-slate-800 text-slate-500" : isSuspended ? "bg-cyan-950 text-cyan-300 border border-cyan-800" : proc.isTopMost ? "bg-red-950 text-red-300 border border-red-800" : "bg-emerald-950 text-emerald-400 border border-emerald-800"}`,
                  children: isPeCorrupted ? "PE 0xC000007B" : isQuarantined ? "KWARANTANNA" : isTerminated ? "ZABITY" : isSuspended ? "ZAMROŻONY" : proc.isTopMost ? "AKTYWNY OVERLAY" : "NORMALNY"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 190,
                  columnNumber: 13
                },
                this
              ),
              isRunning && /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-1", children: [
                (hasChildren || proc.isParentDropper) && /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    type: "button",
                    onClick: (e) => {
                      e.stopPropagation();
                      onKillProcessTree(proc.pid);
                    },
                    title: "Ubij ten proces wraz ze wszystkimi procesami i oknami potomnymi (/T)",
                    className: "px-2 py-1 bg-red-950 hover:bg-red-800 text-red-200 rounded text-[10px] font-mono border border-red-700 flex items-center gap-1 transition-all",
                    children: [
                      /* @__PURE__ */ jsxDEV(GitFork, { className: "w-3 h-3 text-red-400" }, void 0, false, {
                        fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                        lineNumber: 230,
                        columnNumber: 21
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: "Tree-Kill /T" }, void 0, false, {
                        fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                        lineNumber: 231,
                        columnNumber: 21
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                    lineNumber: 221,
                    columnNumber: 19
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    type: "button",
                    onClick: (e) => {
                      e.stopPropagation();
                      onKillProcess(proc.pid);
                    },
                    title: "Zabij tylko ten konkretny proces",
                    className: "px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-[10px] font-mono border border-slate-700 transition-all",
                    children: "Kill"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                    lineNumber: 235,
                    columnNumber: 17
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 219,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 189,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/ProcessTreeView.tsx",
          lineNumber: 94,
          columnNumber: 9
        },
        this
      ),
      isExpanded && windows.length > 0 && /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", style: { marginLeft: `${Math.min((depth + 1) * 20, 120)}px` }, children: windows.map((win) => /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: `p-2 rounded-lg border text-[11px] font-mono flex items-center justify-between ${win.isTopMost ? "bg-red-950/40 border-red-800/70 text-red-200" : "bg-slate-950 border-slate-800/80 text-slate-400"}`,
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 truncate", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "w-4 h-4 rounded bg-slate-800 flex items-center justify-center text-[9px] text-slate-400 font-mono", children: "🪟" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 264,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-300 font-bold truncate", children: [
                "HWND: ",
                /* @__PURE__ */ jsxDEV("strong", { className: "text-purple-300", children: win.hwnd }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 268,
                  columnNumber: 27
                }, this),
                ' - "',
                win.title,
                '"'
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 267,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 263,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-1.5 flex-shrink-0", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] bg-slate-900 px-1.5 py-0.5 rounded text-slate-400 border border-slate-800", children: [
                "Klasa: ",
                win.className
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 273,
                columnNumber: 19
              }, this),
              win.isTopMost && /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] bg-rose-950 text-rose-300 px-1.5 py-0.5 rounded border border-rose-800 font-bold", children: "WS_EX_TOPMOST" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 277,
                columnNumber: 21
              }, this),
              win.isFullscreen && /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] bg-amber-950 text-amber-300 px-1.5 py-0.5 rounded border border-amber-800", children: [
                "Fullscreen (",
                win.bounds.width,
                "x",
                win.bounds.height,
                ")"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 282,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 272,
              columnNumber: 17
            }, this)
          ]
        },
        win.hwnd,
        true,
        {
          fileName: "/app/applet/src/components/ProcessTreeView.tsx",
          lineNumber: 255,
          columnNumber: 15
        },
        this
      )) }, void 0, false, {
        fileName: "/app/applet/src/components/ProcessTreeView.tsx",
        lineNumber: 253,
        columnNumber: 11
      }, this),
      isExpanded && hasChildren && /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: children.map((child) => renderTreeNode(child, depth + 1)) }, void 0, false, {
        fileName: "/app/applet/src/components/ProcessTreeView.tsx",
        lineNumber: 294,
        columnNumber: 11
      }, this)
    ] }, proc.pid, true, {
      fileName: "/app/applet/src/components/ProcessTreeView.tsx",
      lineNumber: 92,
      columnNumber: 7
    }, this);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "bg-gradient-to-r from-purple-950/70 via-slate-900 to-indigo-950/70 border border-purple-900/50 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 shadow-lg", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-start space-x-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-purple-600/20 border border-purple-500/30 text-purple-300", children: /* @__PURE__ */ jsxDEV(GitFork, { className: "w-5 h-5" }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessTreeView.tsx",
          lineNumber: 308,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessTreeView.tsx",
          lineNumber: 307,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Drzewo Relacji Procesów & Detektor Pochodzenia Okna (PPID Lineage Tracker)" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 312,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] px-2 py-0.5 rounded bg-purple-900 text-purple-200 border border-purple-600 font-mono", children: "ORIGIN FORENSICS" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 313,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessTreeView.tsx",
            lineNumber: 311,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 mt-0.5 max-w-3xl", children: [
            "Złośliwe okna Fluttera są często generowane przez ukryte procesy-matki (tzw. ",
            /* @__PURE__ */ jsxDEV("em", { children: "Watchdog / Dropper" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 318,
              columnNumber: 92
            }, this),
            "). Zidentyfikuj prawdziwe źródło pochodzenia (Parent PID), aby zlikwidować cały łańcuch odradzania się blokady."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessTreeView.tsx",
            lineNumber: 317,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessTreeView.tsx",
          lineNumber: 310,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessTreeView.tsx",
        lineNumber: 306,
        columnNumber: 9
      }, this),
      selectedProcess && /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => onKillProcessTree(selectedProcess.ppid || selectedProcess.pid),
            className: "flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-red-700 to-pink-700 hover:from-red-600 hover:to-pink-600 text-white rounded-lg text-xs font-bold font-mono shadow transition-all border border-red-500/30",
            title: "Zlikwiduj proces nadrzędny i wszystkie jego dzieci",
            children: [
              /* @__PURE__ */ jsxDEV(Skull, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 330,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Zlikwiduj Drzewo (/T)" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 331,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ProcessTreeView.tsx",
            lineNumber: 325,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => onSabotageTree(selectedProcess.ppid || selectedProcess.pid),
            className: "flex items-center gap-1.5 px-3 py-2 bg-purple-800 hover:bg-purple-700 text-white rounded-lg text-xs font-bold font-mono shadow transition-all border border-purple-500/30",
            title: "Zniszcz nagłówki PE pliku rodzica i dziecka na dysku",
            children: [
              /* @__PURE__ */ jsxDEV(Flame, { className: "w-3.5 h-3.5 text-pink-300" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 339,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Sabotaż PE Drzewa" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 340,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ProcessTreeView.tsx",
            lineNumber: 334,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessTreeView.tsx",
        lineNumber: 324,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ProcessTreeView.tsx",
      lineNumber: 305,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-7 bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-slate-800 text-xs", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-slate-300 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(FolderTree, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 352,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Hierarchia Procesów (Process Lineage Forest)" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 353,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessTreeView.tsx",
            lineNumber: 351,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 font-mono", children: [
            "Węzłów: ",
            processes.length,
            " | Wybierz węzeł, aby zbadać pochodzenie"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessTreeView.tsx",
            lineNumber: 355,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessTreeView.tsx",
          lineNumber: 350,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 max-h-[420px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800", children: rootProcesses.map((root) => renderTreeNode(root, 0)) }, void 0, false, {
          fileName: "/app/applet/src/components/ProcessTreeView.tsx",
          lineNumber: 361,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pt-2 border-t border-slate-900 text-[11px] text-slate-400 font-mono", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-amber-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 367,
              columnNumber: 15
            }, this),
            " Rodzic (Dropper/Watchdog)"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessTreeView.tsx",
            lineNumber: 366,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-red-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 370,
              columnNumber: 15
            }, this),
            " Złośliwy Flutter Child"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessTreeView.tsx",
            lineNumber: 369,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 373,
              columnNumber: 15
            }, this),
            " HWND Win32 Overlay"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessTreeView.tsx",
            lineNumber: 372,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessTreeView.tsx",
          lineNumber: 365,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessTreeView.tsx",
        lineNumber: 349,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-4 flex flex-col justify-between", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-slate-800 text-xs", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-white flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(Compass, { className: "w-4 h-4 text-pink-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 383,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Analiza Ścieżki Pochodzenia Okna" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 384,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 382,
              columnNumber: 15
            }, this),
            selectedProcess && /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800", children: [
              "PID: ",
              selectedProcess.pid
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 387,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessTreeView.tsx",
            lineNumber: 381,
            columnNumber: 13
          }, this),
          selectedProcess ? /* @__PURE__ */ jsxDEV("div", { className: "space-y-3 text-xs", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-bold uppercase text-slate-400 block tracking-wider", children: "Łańcuch Tworzenia Procesu (PPID Lineage):" }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 397,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5", children: lineageChain.map((p, idx) => /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-[11px] font-mono", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "w-4 h-4 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center text-[9px] font-bold", children: idx + 1 }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 404,
                  columnNumber: 25
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: `p-1.5 rounded flex-1 flex items-center justify-between border ${p.pid === selectedProcess.pid ? "bg-purple-950/80 border-purple-500 text-purple-200" : p.isParentDropper ? "bg-amber-950/50 border-amber-800 text-amber-200" : "bg-slate-900 border-slate-800 text-slate-300"}`, children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "font-bold truncate", children: p.name }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                    lineNumber: 414,
                    columnNumber: 27
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 font-normal", children: [
                    "PID ",
                    p.pid
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                    lineNumber: 415,
                    columnNumber: 27
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 407,
                  columnNumber: 25
                }, this)
              ] }, p.pid, true, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 403,
                columnNumber: 23
              }, this)) }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 401,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 396,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: `p-3 rounded-xl border space-y-1.5 ${isSelectedRogue ? "bg-red-950/30 border-red-800/80 text-red-200" : "bg-slate-950 border-slate-800 text-slate-300"}`, children: [
              /* @__PURE__ */ jsxDEV("div", { className: "font-bold flex items-center justify-between", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5", children: [
                  isSelectedRogue ? /* @__PURE__ */ jsxDEV(AlertTriangle, { className: "w-4 h-4 text-red-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                    lineNumber: 430,
                    columnNumber: 42
                  }, this) : /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                    lineNumber: 430,
                    columnNumber: 95
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: isSelectedRogue ? "Wykryto Podejrzane Pochodzenie" : "Standardowy Proces Systemowy" }, void 0, false, {
                    fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                    lineNumber: 431,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 429,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono", children: selectedProcess.status.toUpperCase() }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 433,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 428,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-300 leading-relaxed", children: isSelectedRogue && parentOfSelected ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
                "Proces ",
                /* @__PURE__ */ jsxDEV("strong", { className: "text-white font-mono", children: selectedProcess.name }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 439,
                  columnNumber: 32
                }, this),
                " został wywołany przez rodzica ",
                /* @__PURE__ */ jsxDEV("strong", { className: "text-amber-300 font-mono", children: parentOfSelected.name }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 439,
                  columnNumber: 135
                }, this),
                " (PID: ",
                parentOfSelected.pid,
                "). Zabicie samego okna pozwoli rodzicowi na natychmiastowy restart!"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 438,
                columnNumber: 23
              }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
                "Ścieżka pliku: ",
                /* @__PURE__ */ jsxDEV("code", { className: "text-slate-200 font-mono text-[10px] break-all", children: selectedProcess.filePath }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 443,
                  columnNumber: 40
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 442,
                columnNumber: 23
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 436,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 423,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-1 text-[11px] font-mono text-slate-300 bg-slate-950 p-2.5 rounded-lg border border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between py-0.5 border-b border-slate-900", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Tytuł Okna:" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 452,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-200 font-bold truncate max-w-[200px]", children: selectedProcess.windowTitle || "Brak okna" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 453,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 451,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between py-0.5 border-b border-slate-900", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Parent PID (PPID):" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 456,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-bold", children: selectedProcess.ppid || "None (System Root)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 457,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 455,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between py-0.5 border-b border-slate-900", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Moduł Flutter:" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 460,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: selectedProcess.hasFlutterDll ? "text-red-400 font-bold" : "text-slate-400", children: selectedProcess.hasFlutterDll ? "flutter_windows.dll (Wykryto)" : "Brak" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 461,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 459,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between py-0.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Z-Order TopMost:" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 466,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: selectedProcess.isTopMost ? "text-rose-400 font-bold" : "text-emerald-400", children: selectedProcess.isTopMost ? "WS_EX_TOPMOST (-1)" : "Standard" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 467,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                lineNumber: 465,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 450,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessTreeView.tsx",
            lineNumber: 394,
            columnNumber: 15
          }, this) : /* @__PURE__ */ jsxDEV("div", { className: "py-12 text-center text-slate-500 space-y-2", children: [
            /* @__PURE__ */ jsxDEV(Compass, { className: "w-8 h-8 mx-auto opacity-50" }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 475,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs", children: "Wybierz dowolny proces z drzewa po lewej stronie, aby wyświetlić pełną analizę pochodzenia." }, void 0, false, {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 476,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ProcessTreeView.tsx",
            lineNumber: 474,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessTreeView.tsx",
          lineNumber: 380,
          columnNumber: 11
        }, this),
        selectedProcess && /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-slate-800 flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => onSuspendTree(selectedProcess.ppid || selectedProcess.pid),
              className: "flex-1 py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-mono font-semibold transition-all border border-slate-700 flex items-center justify-center gap-1",
              title: "Zamraża wszystkie wątki procesu i dzieci w pamięci RAM",
              children: [
                /* @__PURE__ */ jsxDEV(Lock, { className: "w-3 h-3 text-cyan-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 489,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Zamroź Drzewo" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 490,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 484,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => onKillProcessTree(selectedProcess.ppid || selectedProcess.pid),
              className: "flex-1 py-1.5 px-2 bg-red-700 hover:bg-red-600 text-white rounded-lg text-xs font-mono font-bold transition-all shadow flex items-center justify-center gap-1",
              title: "Zabija proces rodzica i wszystkie podokna",
              children: [
                /* @__PURE__ */ jsxDEV(Ban, { className: "w-3 h-3" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 498,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Tree Kill (/T)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ProcessTreeView.tsx",
                  lineNumber: 499,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ProcessTreeView.tsx",
              lineNumber: 493,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ProcessTreeView.tsx",
          lineNumber: 483,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ProcessTreeView.tsx",
        lineNumber: 379,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ProcessTreeView.tsx",
      lineNumber: 347,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ProcessTreeView.tsx",
    lineNumber: 303,
    columnNumber: 5
  }, this);
};

