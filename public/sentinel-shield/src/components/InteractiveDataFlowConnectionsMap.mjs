import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"]; const useRef = __vite__cjsImport1_react["useRef"]; const useMemo = __vite__cjsImport1_react["useMemo"];
import {
  Radio,
  Zap,
  ShieldCheck,
  Skull,
  Cpu,
  Globe,
  CreditCard,
  MessageSquare,
  HardDrive,
  Wifi,
  RefreshCw,
  Activity,
  Play,
  Pause,
  Filter,
  Sliders,
  Scissors
} from "/sentinel-shield/vendor/lucide-react.js";
import {
  dataFlowMatrixEngine
} from "/sentinel-shield/src/utils/dataFlowMatrixEngine.mjs";
export const InteractiveDataFlowConnectionsMap = ({
  onNotify,
  isCompact = false
}) => {
  const [nodes, setNodes] = useState(() => dataFlowMatrixEngine.getNodes());
  const [links, setLinks] = useState(() => dataFlowMatrixEngine.getLinks());
  const [selectedNodeId, setSelectedNodeId] = useState("node-sentinel-core");
  const [selectedLinkId, setSelectedLinkId] = useState(null);
  const [filterProtocol, setFilterProtocol] = useState("ALL");
  const [minAggressionFilter, setMinAggressionFilter] = useState(0);
  const [isAnimationActive, setIsAnimationActive] = useState(true);
  const [draggedNodeId, setDraggedNodeId] = useState(null);
  const svgRef = useRef(null);
  useEffect(() => {
    const unsub = dataFlowMatrixEngine.subscribe((newNodes, newLinks) => {
      setNodes(newNodes);
      setLinks(newLinks);
    });
    return () => unsub();
  }, []);
  const totalGnidasOnMatrix = useMemo(() => {
    return links.reduce((acc, l) => acc + l.gnidasDetected, 0);
  }, [links]);
  const totalPurgedOnMatrix = useMemo(() => {
    return links.reduce((acc, l) => acc + l.gnidasPurged, 0);
  }, [links]);
  const selectedNode = useMemo(() => {
    return nodes.find((n) => n.id === selectedNodeId) || null;
  }, [nodes, selectedNodeId]);
  const selectedLink = useMemo(() => {
    return links.find((l) => l.id === selectedLinkId) || null;
  }, [links, selectedLinkId]);
  const filteredLinks = useMemo(() => {
    return links.filter((l) => {
      if (filterProtocol !== "ALL" && l.protocol !== filterProtocol) return false;
      if (l.aggressionScore < minAggressionFilter) return false;
      return true;
    });
  }, [links, filterProtocol, minAggressionFilter]);
  const getAggressionColor = (aggression) => {
    if (aggression === 0) {
      return {
        stroke: "#10b981",
        // emerald
        fill: "rgba(16, 185, 129, 0.15)",
        glow: "rgba(16, 185, 129, 0.7)",
        text: "text-emerald-400",
        label: "CZYSTY / SECURE (0%)"
      };
    } else if (aggression < 50) {
      return {
        stroke: "#facc15",
        // yellow
        fill: "rgba(250, 204, 21, 0.15)",
        glow: "rgba(250, 204, 21, 0.7)",
        text: "text-yellow-400",
        label: `OSTRZEGAWCZY (${aggression}%)`
      };
    } else if (aggression < 80) {
      return {
        stroke: "#f97316",
        // orange
        fill: "rgba(249, 115, 22, 0.2)",
        glow: "rgba(249, 115, 22, 0.8)",
        text: "text-orange-400",
        label: `WYSOKA AGRESJA (${aggression}%)`
      };
    } else {
      return {
        stroke: "#ef4444",
        // red
        fill: "rgba(239, 68, 68, 0.25)",
        glow: "rgba(239, 68, 68, 0.95)",
        text: "text-rose-500",
        label: `KRYTYCZNA / EKSTREMALNA (${aggression}%)`
      };
    }
  };
  const renderNodeIcon = (iconName, className = "w-4 h-4") => {
    switch (iconName) {
      case "ShieldCheck":
        return /* @__PURE__ */ jsxDEV(ShieldCheck, { className }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 106,
          columnNumber: 34
        }, this);
      case "Cpu":
        return /* @__PURE__ */ jsxDEV(Cpu, { className }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 107,
          columnNumber: 26
        }, this);
      case "Radio":
        return /* @__PURE__ */ jsxDEV(Radio, { className }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 108,
          columnNumber: 28
        }, this);
      case "Globe":
        return /* @__PURE__ */ jsxDEV(Globe, { className }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 109,
          columnNumber: 28
        }, this);
      case "CreditCard":
        return /* @__PURE__ */ jsxDEV(CreditCard, { className }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 110,
          columnNumber: 33
        }, this);
      case "MessageSquare":
        return /* @__PURE__ */ jsxDEV(MessageSquare, { className }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 111,
          columnNumber: 36
        }, this);
      case "Skull":
        return /* @__PURE__ */ jsxDEV(Skull, { className }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 112,
          columnNumber: 28
        }, this);
      case "Wifi":
        return /* @__PURE__ */ jsxDEV(Wifi, { className }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 113,
          columnNumber: 27
        }, this);
      case "HardDrive":
        return /* @__PURE__ */ jsxDEV(HardDrive, { className }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 114,
          columnNumber: 32
        }, this);
      default:
        return /* @__PURE__ */ jsxDEV(Activity, { className }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 115,
          columnNumber: 23
        }, this);
    }
  };
  const handleMouseDownNode = (id, e) => {
    e.stopPropagation();
    setDraggedNodeId(id);
    setSelectedNodeId(id);
    setSelectedLinkId(null);
  };
  const handleMouseMoveCanvas = (e) => {
    if (!draggedNodeId || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = Math.max(40, Math.min(rect.width - 40, e.clientX - rect.left));
    const y = Math.max(40, Math.min(rect.height - 40, e.clientY - rect.top));
    setNodes((prev) => prev.map((n) => {
      if (n.id === draggedNodeId) {
        return { ...n, x, y };
      }
      return n;
    }));
  };
  const handleMouseUpCanvas = () => {
    setDraggedNodeId(null);
  };
  const handlePurgeSelectedLink = () => {
    if (!selectedLinkId) return;
    dataFlowMatrixEngine.purgeLink(selectedLinkId);
    if (onNotify) onNotify(`⚡ Wypalono złącze promieniem laserowym! Wyczyszczono gnidy.`);
  };
  const handleSeverSelectedLink = () => {
    if (!selectedLinkId) return;
    dataFlowMatrixEngine.severLink(selectedLinkId);
    if (onNotify) onNotify(`✂️ Odcięto niebezpieczne złącze komunikacyjne (Reverse Tunnel Severed)!`);
  };
  const handleDisinfectSelectedNode = () => {
    if (!selectedNodeId) return;
    dataFlowMatrixEngine.disinfectNode(selectedNodeId);
    if (onNotify) onNotify(`🛡️ Oczyszczono węzeł procesu i wszystkie przylegające magistrale!`);
  };
  const handlePurgeEntireNetwork = () => {
    dataFlowMatrixEngine.purgeEntireDataFlow();
    if (onNotify) onNotify(`👑 NATYCHMIASTOWA EKSTERMINACJA: Wszystkie 9 węzłów i złączy oczyszczone z gnid!`);
  };
  const handleReset = () => {
    dataFlowMatrixEngine.resetToInitialState();
    if (onNotify) onNotify(`🔄 Zresetowano topologię połączeń procesów do stanu bazowego.`);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "w-full rounded-3xl bg-slate-950/95 backdrop-blur-md border border-cyan-500/50 shadow-2xl p-4 sm:p-6 text-white space-y-5", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-800", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3.5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-12 h-12 rounded-2xl bg-cyan-950 border border-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/30 shrink-0", children: /* @__PURE__ */ jsxDEV(Radio, { className: "w-6 h-6 text-cyan-300 animate-pulse" }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 182,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 181,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("h2", { className: "text-base sm:text-lg font-black font-mono tracking-tight text-white uppercase flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { children: "Interaktywna Mapa Połączeń Aplikacji & Data Flow" }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 187,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 186,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: `px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black border ${totalGnidasOnMatrix === 0 ? "bg-emerald-950 border-emerald-400 text-emerald-300 shadow-[0_0_10px_#10b981]" : "bg-rose-950 border-rose-500 text-rose-300 animate-pulse"}`, children: totalGnidasOnMatrix === 0 ? "👑 100% MAGISTRAL CZYSTYCH" : `⚠️ ${totalGnidasOnMatrix} AKTYWNYCH GNID` }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 189,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 185,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 font-mono mt-0.5", children: "Wizualizacja przepływu danych w czasie rzeczywistym między procesami (Kernel, IPC, Web, Bank, Adware, C2). Kolory węzłów obrazują stopień agresji gnid." }, void 0, false, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 197,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 184,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
        lineNumber: 180,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap w-full lg:w-auto justify-end", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handlePurgeEntireNetwork,
            className: "flex-1 lg:flex-none px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-mono font-black text-xs flex items-center justify-center gap-1.5 shadow-xl border border-white cursor-pointer active:scale-95 transition-all",
            title: "Wypal wszystkie gnidy na wszystkich 9 węzłach i łączach",
            children: [
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 fill-black" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 210,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "WYPAL WSZYSTKIE GNIDY (0 MS)" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 211,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 205,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setIsAnimationActive(!isAnimationActive),
            className: "px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-mono font-bold flex items-center gap-1 cursor-pointer transition-all",
            title: "Zatrzymaj / Wznów animację pakietów",
            children: [
              isAnimationActive ? /* @__PURE__ */ jsxDEV(Pause, { className: "w-3.5 h-3.5 text-yellow-400" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 219,
                columnNumber: 34
              }, this) : /* @__PURE__ */ jsxDEV(Play, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 219,
                columnNumber: 86
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: isAnimationActive ? "Pauza Pakietów" : "Wznów Ruch" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 220,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 214,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleReset,
            className: "p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white cursor-pointer",
            title: "Resetuj topologię mapy",
            children: /* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 228,
              columnNumber: 13
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 223,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
        lineNumber: 204,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
      lineNumber: 179,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-12 gap-3 p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs font-mono", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "md:col-span-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV(Filter, { className: "w-4 h-4 text-cyan-400 shrink-0" }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 237,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[11px]", children: "Protokół Złącza:" }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 238,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          "select",
          {
            value: filterProtocol,
            onChange: (e) => setFilterProtocol(e.target.value),
            className: "flex-1 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-cyan-300 text-xs font-mono focus:outline-none focus:border-cyan-400",
            children: [
              /* @__PURE__ */ jsxDEV("option", { value: "ALL", children: [
                "Wszystkie Protokoły (",
                links.length,
                ")"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 244,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "BINDER_IPC", children: "Binder IPC (/dev/binder)" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 245,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "TCP_SOCKET", children: "Gniazda TCP / C2" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 246,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "UNIX_SOCKET", children: "Unix Domain Sockets" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 247,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "SHARED_MEM", children: "Pamięć Ashmem" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 248,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "CONTENT_PROVIDER", children: "Content Provider" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 249,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 239,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
        lineNumber: 236,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "md:col-span-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV(Sliders, { className: "w-4 h-4 text-orange-400 shrink-0" }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 255,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[11px]", children: "Min. Agresja:" }, void 0, false, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 256,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          "input",
          {
            type: "range",
            min: "0",
            max: "90",
            step: "10",
            value: minAggressionFilter,
            onChange: (e) => setMinAggressionFilter(Number(e.target.value)),
            className: "flex-1 accent-orange-500 cursor-pointer"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 257,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("span", { className: "text-orange-400 font-bold w-10 text-right", children: [
          minAggressionFilter,
          "%+"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 266,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
        lineNumber: 254,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "md:col-span-4 flex items-center justify-end gap-2 flex-wrap text-[10px]", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_6px_#10b981]" }, void 0, false, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 271,
            columnNumber: 53
          }, this),
          " 0% Czyste"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 271,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "w-2.5 h-2.5 rounded-full bg-yellow-400 shadow-[0_0_6px_#facc15]" }, void 0, false, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 272,
            columnNumber: 53
          }, this),
          " 1-50% Średnia"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 272,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "w-2.5 h-2.5 rounded-full bg-orange-500 shadow-[0_0_6px_#f97316]" }, void 0, false, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 273,
            columnNumber: 53
          }, this),
          " 51-79% Wysoka"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 273,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_6px_#ef4444]" }, void 0, false, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 274,
            columnNumber: 53
          }, this),
          " 80%+ Gnida"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 274,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
        lineNumber: 270,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
      lineNumber: 234,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-8 relative rounded-3xl bg-slate-950 border-2 border-slate-800 overflow-hidden shadow-inner flex flex-col justify-between", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none text-[10px] font-mono text-slate-400", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "bg-slate-900/90 border border-slate-800 px-2.5 py-1 rounded-xl text-cyan-300 pointer-events-auto", children: "🖱️ Przeciągaj węzły myszką • Kliknij węzeł lub złącze, aby zbadać" }, void 0, false, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 286,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "bg-slate-900/90 border border-slate-800 px-2.5 py-1 rounded-xl text-emerald-400 pointer-events-auto", children: [
            "Aktywnych Złączy: ",
            filteredLinks.length,
            " / ",
            links.length
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 289,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 285,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          "svg",
          {
            ref: svgRef,
            className: "w-full h-[520px] select-none cursor-crosshair bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900/40 via-slate-950 to-black",
            onMouseMove: handleMouseMoveCanvas,
            onMouseUp: handleMouseUpCanvas,
            onClick: () => {
              setSelectedLinkId(null);
            },
            children: [
              /* @__PURE__ */ jsxDEV("defs", { children: [
                /* @__PURE__ */ jsxDEV("pattern", { id: "grid-pattern", width: "30", height: "30", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ jsxDEV("path", { d: "M 30 0 L 0 0 0 30", fill: "none", stroke: "rgba(0, 240, 255, 0.05)", strokeWidth: "1" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                  lineNumber: 307,
                  columnNumber: 17
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                  lineNumber: 306,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("filter", { id: "glow-emerald", x: "-20%", y: "-20%", width: "140%", height: "140%", children: [
                  /* @__PURE__ */ jsxDEV("feGaussianBlur", { stdDeviation: "4", result: "blur" }, void 0, false, {
                    fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                    lineNumber: 312,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("feComposite", { in: "SourceGraphic", in2: "blur", operator: "over" }, void 0, false, {
                    fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                    lineNumber: 313,
                    columnNumber: 17
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                  lineNumber: 311,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("filter", { id: "glow-red", x: "-20%", y: "-20%", width: "140%", height: "140%", children: [
                  /* @__PURE__ */ jsxDEV("feGaussianBlur", { stdDeviation: "5", result: "blur" }, void 0, false, {
                    fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                    lineNumber: 316,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("feComposite", { in: "SourceGraphic", in2: "blur", operator: "over" }, void 0, false, {
                    fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                    lineNumber: 317,
                    columnNumber: 17
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                  lineNumber: 315,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("filter", { id: "glow-laser", x: "-30%", y: "-30%", width: "160%", height: "160%", children: [
                  /* @__PURE__ */ jsxDEV("feGaussianBlur", { stdDeviation: "6", result: "blur" }, void 0, false, {
                    fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                    lineNumber: 320,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("feComposite", { in: "SourceGraphic", in2: "blur", operator: "over" }, void 0, false, {
                    fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                    lineNumber: 321,
                    columnNumber: 17
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                  lineNumber: 319,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 305,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("rect", { width: "100%", height: "100%", fill: "url(#grid-pattern)" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 325,
                columnNumber: 13
              }, this),
              filteredLinks.map((link) => {
                const sourceNode = nodes.find((n) => n.id === link.sourceNodeId);
                const targetNode = nodes.find((n) => n.id === link.targetNodeId);
                if (!sourceNode || !targetNode) return null;
                const isSelected = selectedLinkId === link.id;
                const colorCfg = getAggressionColor(link.aggressionScore);
                const isSevered = link.status === "SEVERED_BLOCKED";
                const isPurging = link.status === "PURGING_LASER";
                const midX = (sourceNode.x + targetNode.x) / 2;
                const midY = (sourceNode.y + targetNode.y) / 2;
                const dx = targetNode.x - sourceNode.x;
                const dy = targetNode.y - sourceNode.y;
                const norm = Math.hypot(dx, dy) || 1;
                const offset = 20;
                const cx = midX - dy / norm * offset;
                const cy = midY + dx / norm * offset;
                const pathD = `M ${sourceNode.x} ${sourceNode.y} Q ${cx} ${cy} ${targetNode.x} ${targetNode.y}`;
                return /* @__PURE__ */ jsxDEV("g", { className: "cursor-pointer", onClick: (e) => {
                  e.stopPropagation();
                  setSelectedLinkId(link.id);
                  setSelectedNodeId(null);
                }, children: [
                  /* @__PURE__ */ jsxDEV(
                    "path",
                    {
                      d: pathD,
                      fill: "none",
                      stroke: "transparent",
                      strokeWidth: "16"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                      lineNumber: 357,
                      columnNumber: 19
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "path",
                    {
                      d: pathD,
                      fill: "none",
                      stroke: isSevered ? "#475569" : isPurging ? "#00ffff" : colorCfg.stroke,
                      strokeWidth: isSelected ? 3.5 : isPurging ? 3 : 2,
                      strokeDasharray: isSevered ? "4,4" : isPurging ? "8,4" : void 0,
                      strokeOpacity: isSelected ? 1 : 0.8,
                      filter: isSelected || isPurging ? "url(#glow-laser)" : void 0
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                      lineNumber: 365,
                      columnNumber: 19
                    },
                    this
                  ),
                  isAnimationActive && !isSevered && /* @__PURE__ */ jsxDEV("circle", { r: link.aggressionScore > 50 ? 3.5 : 2.5, fill: isPurging ? "#ffffff" : colorCfg.stroke, children: /* @__PURE__ */ jsxDEV(
                    "animateMotion",
                    {
                      path: pathD,
                      dur: `${Math.max(0.6, 2.5 - link.packetRate / 100)}s`,
                      repeatCount: "indefinite"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                      lineNumber: 378,
                      columnNumber: 23
                    },
                    this
                  ) }, void 0, false, {
                    fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                    lineNumber: 377,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("g", { transform: `translate(${cx}, ${cy})`, children: [
                    /* @__PURE__ */ jsxDEV(
                      "circle",
                      {
                        r: "10",
                        fill: "#020617",
                        stroke: colorCfg.stroke,
                        strokeWidth: "1.5"
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                        lineNumber: 388,
                        columnNumber: 21
                      },
                      this
                    ),
                    /* @__PURE__ */ jsxDEV(
                      "text",
                      {
                        textAnchor: "middle",
                        dy: "3.5",
                        fontSize: "9",
                        fontWeight: "bold",
                        fill: colorCfg.stroke,
                        fontFamily: "monospace",
                        children: link.gnidasDetected > 0 ? `!${link.gnidasDetected}` : "✓"
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                        lineNumber: 394,
                        columnNumber: 21
                      },
                      this
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                    lineNumber: 387,
                    columnNumber: 19
                  }, this)
                ] }, link.id, true, {
                  fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                  lineNumber: 351,
                  columnNumber: 17
                }, this);
              }),
              nodes.map((node) => {
                const isSelected = selectedNodeId === node.id;
                const colorCfg = getAggressionColor(node.aggressionLevel);
                const isBaseCore = node.nodeType === "SECURITY_GARRISON";
                return /* @__PURE__ */ jsxDEV(
                  "g",
                  {
                    transform: `translate(${node.x}, ${node.y})`,
                    className: "cursor-grab active:cursor-grabbing",
                    onMouseDown: (e) => handleMouseDownNode(node.id, e),
                    children: [
                      node.aggressionLevel > 50 && /* @__PURE__ */ jsxDEV(
                        "circle",
                        {
                          r: "28",
                          fill: "none",
                          stroke: colorCfg.stroke,
                          strokeWidth: "1.5",
                          strokeOpacity: "0.4",
                          className: "animate-ping"
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                          lineNumber: 424,
                          columnNumber: 21
                        },
                        this
                      ),
                      isSelected && /* @__PURE__ */ jsxDEV(
                        "circle",
                        {
                          r: "25",
                          fill: "none",
                          stroke: "#00ffff",
                          strokeWidth: "2",
                          strokeDasharray: "4,3",
                          className: "animate-spin"
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                          lineNumber: 436,
                          columnNumber: 21
                        },
                        this
                      ),
                      /* @__PURE__ */ jsxDEV(
                        "circle",
                        {
                          r: "20",
                          fill: isBaseCore ? "#064e3b" : "#090d16",
                          stroke: isSelected ? "#00ffff" : colorCfg.stroke,
                          strokeWidth: isSelected ? 2.5 : 2,
                          filter: isSelected ? "url(#glow-laser)" : void 0
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                          lineNumber: 447,
                          columnNumber: 19
                        },
                        this
                      ),
                      /* @__PURE__ */ jsxDEV(
                        "text",
                        {
                          textAnchor: "middle",
                          dy: "4",
                          fontSize: "10",
                          fontWeight: "bold",
                          fill: isBaseCore ? "#34d399" : colorCfg.stroke,
                          fontFamily: "monospace",
                          children: isBaseCore ? "🛡️" : node.gnidasCount > 0 ? `☣️${node.gnidasCount}` : "⚡"
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                          lineNumber: 456,
                          columnNumber: 19
                        },
                        this
                      ),
                      /* @__PURE__ */ jsxDEV("g", { transform: "translate(0, 32)", children: [
                        /* @__PURE__ */ jsxDEV(
                          "rect",
                          {
                            x: "-65",
                            y: "-8",
                            width: "130",
                            height: "16",
                            rx: "8",
                            fill: "#020617",
                            stroke: colorCfg.stroke,
                            strokeWidth: "0.8",
                            strokeOpacity: "0.7"
                          },
                          void 0,
                          false,
                          {
                            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                            lineNumber: 469,
                            columnNumber: 21
                          },
                          this
                        ),
                        /* @__PURE__ */ jsxDEV(
                          "text",
                          {
                            textAnchor: "middle",
                            dy: "3.5",
                            fontSize: "8",
                            fontWeight: "bold",
                            fill: "#f8fafc",
                            fontFamily: "monospace",
                            children: node.name.length > 20 ? node.name.slice(0, 18) + "…" : node.name
                          },
                          void 0,
                          false,
                          {
                            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                            lineNumber: 480,
                            columnNumber: 21
                          },
                          this
                        )
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                        lineNumber: 468,
                        columnNumber: 19
                      }, this),
                      /* @__PURE__ */ jsxDEV("g", { transform: "translate(0, 47)", children: /* @__PURE__ */ jsxDEV(
                        "text",
                        {
                          textAnchor: "middle",
                          fontSize: "7",
                          fill: colorCfg.stroke,
                          fontFamily: "monospace",
                          fontWeight: "bold",
                          children: [
                            "PID: ",
                            node.pid,
                            " | ",
                            node.aggressionLevel,
                            "% AGRESJA"
                          ]
                        },
                        void 0,
                        true,
                        {
                          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                          lineNumber: 494,
                          columnNumber: 21
                        },
                        this
                      ) }, void 0, false, {
                        fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                        lineNumber: 493,
                        columnNumber: 19
                      }, this)
                    ]
                  },
                  node.id,
                  true,
                  {
                    fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                    lineNumber: 416,
                    columnNumber: 17
                  },
                  this
                );
              })
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 295,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
        lineNumber: 282,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-4 space-y-4", children: [
        selectedLink && /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-3xl bg-slate-900/90 border-2 border-cyan-500/60 shadow-xl space-y-3.5", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-800 pb-2.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono font-black text-cyan-300 uppercase flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(Radio, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 518,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Inspekcja Złącza I/O" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 519,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 517,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded text-[10px] font-mono font-bold ${selectedLink.status === "CLEANSED_SECURE" ? "bg-emerald-950 text-emerald-300 border border-emerald-500" : "bg-rose-950 text-rose-300 border border-rose-500"}`, children: selectedLink.status }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 521,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 516,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h4", { className: "text-sm font-bold font-mono text-white", children: selectedLink.connectorName }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 529,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono text-slate-400 mt-0.5", children: [
              "Protokół: ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-cyan-300", children: selectedLink.protocol }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 531,
                columnNumber: 29
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 530,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 528,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-2 text-xs font-mono", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-950 border border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: "Gnid na złączu:" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 538,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-base font-black text-rose-400", children: [
                selectedLink.gnidasDetected,
                " ",
                /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 font-normal", children: [
                  "/ ",
                  selectedLink.gnidasPurged,
                  " purged"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                  lineNumber: 540,
                  columnNumber: 51
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 539,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 537,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-950 border border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: "Poziom Agresji:" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 545,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: `text-base font-black ${getAggressionColor(selectedLink.aggressionScore).text}`, children: [
                selectedLink.aggressionScore,
                "%"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 546,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 544,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-950 border border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: "Przepustowość:" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 552,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold text-slate-200 mt-0.5", children: selectedLink.bandwidth }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 553,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 551,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-950 border border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: "Pakiety / sek:" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 557,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold text-cyan-300 mt-0.5", children: [
                selectedLink.packetRate,
                " pkt/s"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 558,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 556,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 536,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono space-y-1", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400", children: "Wektor Zagrożenia:" }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 564,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-slate-200", children: selectedLink.threatDescription }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 565,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "pt-1 text-[10px] text-slate-400", children: "Ostatnia Próbka Pakietu:" }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 566,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-cyan-300 bg-slate-900 p-1.5 rounded font-mono truncate", children: selectedLink.lastPayloadSample }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 567,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 563,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 pt-1", children: [
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handlePurgeSelectedLink,
                className: "flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-mono font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow active:scale-95 transition-all",
                children: [
                  /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 fill-black" }, void 0, false, {
                    fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                    lineNumber: 578,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Wypal Złącze Laserem" }, void 0, false, {
                    fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                    lineNumber: 579,
                    columnNumber: 19
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 574,
                columnNumber: 17
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleSeverSelectedLink,
                className: "py-2 px-3 rounded-xl bg-rose-950 hover:bg-rose-900 border border-rose-500 text-rose-200 font-mono font-bold text-xs flex items-center justify-center gap-1 cursor-pointer active:scale-95 transition-all",
                title: "Odcięcie połączenia i zerwanie gniazda",
                children: [
                  /* @__PURE__ */ jsxDEV(Scissors, { className: "w-3.5 h-3.5" }, void 0, false, {
                    fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                    lineNumber: 587,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Odetnij" }, void 0, false, {
                    fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                    lineNumber: 588,
                    columnNumber: 19
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 582,
                columnNumber: 17
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 573,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 515,
          columnNumber: 13
        }, this),
        selectedNode && !selectedLink && /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-3xl bg-slate-900/90 border-2 border-slate-800 shadow-xl space-y-3.5", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-800 pb-2.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono font-black text-cyan-300 uppercase flex items-center gap-1.5", children: [
              renderNodeIcon(selectedNode.iconName),
              /* @__PURE__ */ jsxDEV("span", { children: "Inspekcja Procesu" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 600,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 598,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded text-[10px] font-mono font-bold ${selectedNode.status === "SECURED" ? "bg-emerald-950 text-emerald-300 border border-emerald-500" : "bg-rose-950 text-rose-300 border border-rose-500"}`, children: selectedNode.status }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 602,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 597,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h4", { className: "text-sm font-bold font-mono text-white", children: selectedNode.name }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 610,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono text-slate-400 mt-0.5", children: [
              "Plik Wykonywalny: ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-cyan-300", children: selectedNode.processName }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 612,
                columnNumber: 37
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 611,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-slate-500 mt-0.5", children: [
              "Kategoria: ",
              selectedNode.category
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 614,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 609,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-2 text-xs font-mono", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-950 border border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: "PID Procesu:" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 620,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-black text-cyan-400 mt-0.5", children: [
                "#",
                selectedNode.pid
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 621,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 619,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-950 border border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: "Stopień Agresji:" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 625,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: `text-sm font-black ${getAggressionColor(selectedNode.aggressionLevel).text}`, children: [
                selectedNode.aggressionLevel,
                "%"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 626,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 624,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-950 border border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: "Gnid w Procesie:" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 632,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-black text-rose-400", children: selectedNode.gnidasCount }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 633,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 631,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-950 border border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400", children: "Obciążenie CPU:" }, void 0, false, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 637,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-black text-slate-200", children: [
                selectedNode.cpuLoad,
                "%"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                lineNumber: 638,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 636,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 618,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Opis Operacyjny:" }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 643,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-slate-200 mt-0.5 leading-relaxed", children: selectedNode.description }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 644,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 642,
            columnNumber: 15
          }, this),
          selectedNode.status !== "SECURED" && /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleDisinfectSelectedNode,
              className: "w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-mono font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow active:scale-95 transition-all",
              children: [
                /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 fill-black" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                  lineNumber: 652,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Dezynfekuj Proces & Wszystkie Złącza" }, void 0, false, {
                  fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
                  lineNumber: 653,
                  columnNumber: 19
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 648,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 596,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-3xl bg-slate-900/60 border border-slate-800 text-xs font-mono space-y-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 uppercase font-bold", children: "Zbiorczy Bilans Połączeń:" }, void 0, false, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 661,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-slate-300", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Węzłów w sieci:" }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 663,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("strong", { className: "text-cyan-300", children: [
              nodes.length,
              " procesów"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 664,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 662,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-slate-300", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Złączy komunikacyjnych:" }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 667,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("strong", { className: "text-cyan-300", children: [
              links.length,
              " magistral"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 668,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 666,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-slate-300", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Wypalonych gnid łącznie:" }, void 0, false, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 671,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-400", children: [
              totalPurgedOnMatrix,
              " zneutralizowanych"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
              lineNumber: 672,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
            lineNumber: 670,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
          lineNumber: 660,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
        lineNumber: 511,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
      lineNumber: 279,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/InteractiveDataFlowConnectionsMap.tsx",
    lineNumber: 176,
    columnNumber: 5
  }, this);
};

