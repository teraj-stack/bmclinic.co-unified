import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  Activity,
  Zap,
  Shield,
  Cpu,
  Gauge,
  AlertTriangle,
  Play,
  Pause,
  Crosshair,
  Sliders,
  Layers,
  Waves,
  ShieldAlert,
  Sparkles,
  Eye
} from "/sentinel-shield/vendor/lucide-react.js";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine
} from "/sentinel-shield/vendor/recharts.js";
import { pciTelemetryEngine } from "/sentinel-shield/src/utils/pciTelemetryEngine.mjs";
import { EmWaveResonanceSuperpositionSystem } from "/sentinel-shield/src/components/EmWaveResonanceSuperpositionSystem.mjs";
import { DashboardDimensionAnalyzerPlugin } from "/sentinel-shield/src/components/DashboardDimensionAnalyzerPlugin.mjs";
import { CerebellumWaveWellbeingChart } from "/sentinel-shield/src/components/CerebellumWaveWellbeingChart.mjs";
import { ComprehensiveWaveEnergyReport } from "/sentinel-shield/src/components/ComprehensiveWaveEnergyReport.mjs";
export const PciHardwareTelemetryMonitor = ({
  onNotify,
  defaultSubModule = "EM_WAVES"
}) => {
  const [activeSubModule, setActiveSubModule] = useState(defaultSubModule);
  const [telemetryState, setTelemetryState] = useState(() => pciTelemetryEngine.getState());
  const [selectedConnectorId, setSelectedConnectorId] = useState("ALL");
  const [selectedMetric, setSelectedMetric] = useState("voltage");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [showCoordinates, setShowCoordinates] = useState(true);
  const [hoveredPointCoords, setHoveredPointCoords] = useState(null);
  useEffect(() => {
    const unsub = pciTelemetryEngine.subscribe((newState) => {
      setTelemetryState(newState);
    });
    return () => unsub();
  }, []);
  const handleToggleStreaming = () => {
    pciTelemetryEngine.toggleStreaming();
    if (onNotify) {
      onNotify(telemetryState.isStreaming ? "⏸️ Zatrzymano strumieniowanie oscyloskopu" : "▶️ Wznowiono próbkowanie w czasie rzeczywistym (500 Hz)");
    }
  };
  const handleApplyGrounding = (connId) => {
    pciTelemetryEngine.applyHardwareGroundingClamping(connId);
    if (onNotify) {
      onNotify("⚡ Zastosowano uziemienie ekranujące & tłumienie harmonicznych na szynie");
    }
  };
  const handleInjectTestPulse = () => {
    pciTelemetryEngine.injectTestHarmonicPulse(selectedConnectorId === "ALL" ? "conn-pcie-1" : selectedConnectorId);
    if (onNotify) {
      onNotify("⚠️ Wstrzyknięto impuls testowy rezonansu pola elektromagnetycznego");
    }
  };
  const filteredConnectors = telemetryState.connectors.filter((c) => {
    if (selectedCategory !== "ALL" && c.category !== selectedCategory) return false;
    if (selectedConnectorId !== "ALL" && c.id !== selectedConnectorId) return false;
    return true;
  });
  const selectedSingleConnector = telemetryState.connectors.find((c) => c.id === selectedConnectorId);
  const chartData = telemetryState.globalOscilloscopeHistory;
  return /* @__PURE__ */ jsxDEV("div", { className: "w-full space-y-6 text-white", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "rounded-2xl bg-zinc-950/95 border-2 border-indigo-500/30 p-2 sm:p-2.5 shadow-2xl flex items-center justify-between gap-2 overflow-x-auto", children: /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 sm:gap-2 flex-nowrap sm:flex-wrap", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveSubModule("EM_WAVES"),
          className: `px-3 sm:px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 border transition-all cursor-pointer whitespace-nowrap ${activeSubModule === "EM_WAVES" ? "bg-indigo-950 text-indigo-200 border-indigo-400 shadow-lg shadow-indigo-950" : "bg-zinc-900/90 text-zinc-400 border-zinc-800 hover:text-zinc-200"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Waves, { className: "w-4 h-4 text-indigo-400" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 102,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "🌊 Fale EM, Superpozycja & Znoszenie Rezonansu" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 103,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
          lineNumber: 94,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveSubModule("CEREBELLUM"),
          className: `px-3 sm:px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 border transition-all cursor-pointer whitespace-nowrap ${activeSubModule === "CEREBELLUM" ? "bg-emerald-950 text-emerald-200 border-emerald-400 shadow-lg shadow-emerald-950" : "bg-zinc-900/90 text-zinc-400 border-zinc-800 hover:text-zinc-200"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 114,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "🧠 Wykres Wpływu na Móżdżek & Samopoczucie" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 115,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
          lineNumber: 106,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveSubModule("DASH_PLUGIN"),
          className: `px-3 sm:px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 border transition-all cursor-pointer whitespace-nowrap ${activeSubModule === "DASH_PLUGIN" ? "bg-cyan-950 text-cyan-200 border-cyan-400 shadow-lg shadow-cyan-950" : "bg-zinc-900/90 text-zinc-400 border-zinc-800 hover:text-zinc-200"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Layers, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 126,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "🔌 Wtyczka Wymiarów do Dashboardu" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 127,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
          lineNumber: 118,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveSubModule("PCI_CONNECTORS"),
          className: `px-3 sm:px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 border transition-all cursor-pointer whitespace-nowrap ${activeSubModule === "PCI_CONNECTORS" ? "bg-blue-950 text-blue-200 border-blue-400 shadow-lg shadow-blue-950" : "bg-zinc-900/90 text-zinc-400 border-zinc-800 hover:text-zinc-200"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Activity, { className: "w-4 h-4 text-blue-400" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 138,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "⚡ Złącza & Listwy PCI (Wykres)" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 139,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
          lineNumber: 130,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveSubModule("REPORT"),
          className: `px-3 sm:px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 border transition-all cursor-pointer whitespace-nowrap ${activeSubModule === "REPORT" ? "bg-amber-950 text-amber-200 border-amber-400 shadow-lg shadow-amber-950" : "bg-zinc-900/90 text-zinc-400 border-zinc-800 hover:text-zinc-200"}`,
          children: [
            /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 150,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "📜 Obszerny Raport: Fale & Hiperbolizacja" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 151,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
          lineNumber: 142,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
      lineNumber: 93,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
      lineNumber: 92,
      columnNumber: 7
    }, this),
    activeSubModule === "EM_WAVES" && /* @__PURE__ */ jsxDEV(EmWaveResonanceSuperpositionSystem, { onNotify }, void 0, false, {
      fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
      lineNumber: 158,
      columnNumber: 9
    }, this),
    activeSubModule === "CEREBELLUM" && /* @__PURE__ */ jsxDEV(CerebellumWaveWellbeingChart, { onNotify }, void 0, false, {
      fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
      lineNumber: 162,
      columnNumber: 9
    }, this),
    activeSubModule === "DASH_PLUGIN" && /* @__PURE__ */ jsxDEV(DashboardDimensionAnalyzerPlugin, { onNotify }, void 0, false, {
      fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
      lineNumber: 166,
      columnNumber: 9
    }, this),
    activeSubModule === "REPORT" && /* @__PURE__ */ jsxDEV(ComprehensiveWaveEnergyReport, { onNotify }, void 0, false, {
      fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
      lineNumber: 170,
      columnNumber: 9
    }, this),
    activeSubModule === "PCI_CONNECTORS" && /* @__PURE__ */ jsxDEV(Fragment, { children: [
      /* @__PURE__ */ jsxDEV("div", { className: "rounded-3xl bg-zinc-950/95 border-2 border-cyan-500/40 p-4 sm:p-6 shadow-2xl space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-zinc-800", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3.5", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-950 via-indigo-950 to-zinc-950 border-2 border-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/30 shrink-0", children: /* @__PURE__ */ jsxDEV(Activity, { className: "w-6 h-6 text-cyan-300 animate-pulse" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 180,
              columnNumber: 15
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 179,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxDEV("h1", { className: "text-base sm:text-lg font-black font-mono tracking-tight text-white uppercase flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { children: "ODCZYTY Z ODBIORNIKÓW WYJŚĆ ZŁĄCZY & LISTWY PCI" }, void 0, false, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 185,
                  columnNumber: 19
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 184,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black border bg-cyan-950/80 border-cyan-500 text-cyan-300", children: "DASHBOARD MOUNT • 500 Hz" }, void 0, false, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 187,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-full text-[10px] font-mono border bg-indigo-950/60 border-indigo-500/40 text-indigo-300", children: [
                  telemetryState.totalConnectorsMonitored,
                  " Odbiorników Fizycznych"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 190,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 183,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-zinc-400 mt-0.5", children: "Graficzna telemetria oscyloskopowa energii elektrycznej, napięć, natężeń, częstotliwości nośnych i indukcji pola EM na magistralach PCIe i I/O z zaznaczonymi współrzędnymi." }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 194,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 182,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 178,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleToggleStreaming,
                className: `px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 border transition-all cursor-pointer shadow-lg ${telemetryState.isStreaming ? "bg-emerald-950 text-emerald-200 border-emerald-500 shadow-emerald-950/50" : "bg-amber-950 text-amber-200 border-amber-500 shadow-amber-950/50"}`,
                children: [
                  telemetryState.isStreaming ? /* @__PURE__ */ jsxDEV(Pause, { className: "w-3.5 h-3.5" }, void 0, false, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 210,
                    columnNumber: 45
                  }, this) : /* @__PURE__ */ jsxDEV(Play, { className: "w-3.5 h-3.5" }, void 0, false, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 210,
                    columnNumber: 81
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: telemetryState.isStreaming ? "Zatrzymaj Próbkowanie" : "Wznów Oscyloskop" }, void 0, false, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 211,
                    columnNumber: 15
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 202,
                columnNumber: 13
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => handleApplyGrounding("ALL"),
                className: "px-3.5 py-2 rounded-xl bg-cyan-900/80 hover:bg-cyan-800 text-cyan-200 border border-cyan-400 text-xs font-mono font-bold flex items-center gap-2 shadow-lg shadow-cyan-950 transition-all cursor-pointer",
                title: "Zastosuj uziemienie i stłum zakłócenia harmoniczne",
                children: [
                  /* @__PURE__ */ jsxDEV(Shield, { className: "w-3.5 h-3.5 text-cyan-300" }, void 0, false, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 219,
                    columnNumber: 15
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Uziemienie Listwy PCI" }, void 0, false, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 220,
                    columnNumber: 15
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 214,
                columnNumber: 13
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleInjectTestPulse,
                className: "px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-rose-500/40 text-rose-300 text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer",
                title: "Wstrzyknij impuls rezonansowy pola EM",
                children: [
                  /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 228,
                    columnNumber: 15
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Test Impulsu EM" }, void 0, false, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 229,
                    columnNumber: 15
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 223,
                columnNumber: 13
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 201,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
          lineNumber: 177,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-cyan-500/30", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Całkowita Moc Pobierana" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 237,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-cyan-300 flex items-center gap-2 mt-0.5", children: [
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-5 h-5 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 239,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: [
                telemetryState.totalPowerDrawnWatts,
                " W"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 240,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 238,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-zinc-400 font-mono mt-0.5", children: "6 Aktywnych Magistral I/O" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 242,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 236,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-indigo-500/30", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Średnie Pole Indukcji EM" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 246,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-indigo-300 flex items-center gap-2 mt-0.5", children: [
              /* @__PURE__ */ jsxDEV(Waves, { className: "w-5 h-5 text-indigo-400" }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 248,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: [
                telemetryState.averageEmFieldVpm,
                " V/m"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 249,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 247,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-emerald-400 font-mono mt-0.5", children: "W normie bezpieczeństwa (< 10 V/m)" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 251,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 245,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-amber-500/30", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Maksymalna Częstotliwość" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 255,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-amber-300 flex items-center gap-2 mt-0.5", children: [
              /* @__PURE__ */ jsxDEV(Gauge, { className: "w-5 h-5 text-amber-400" }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 257,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: [
                telemetryState.peakFrequencyGhz,
                " GHz"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 258,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 256,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-amber-400 font-mono mt-0.5", children: "Thunderbolt 4 / PCIe Gen5 PHY" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 260,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 254,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-rose-500/30", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Anomalie & Pętle Prądowe" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 264,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-rose-400 flex items-center gap-2 mt-0.5", children: [
              /* @__PURE__ */ jsxDEV(AlertTriangle, { className: "w-5 h-5 text-rose-500" }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 266,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: telemetryState.activeAnomaliesCount }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 267,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 265,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-emerald-400 font-mono mt-0.5", children: "0 ms Automatyczna Izolacja" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 269,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 263,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
          lineNumber: 235,
          columnNumber: 9
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
        lineNumber: 176,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "rounded-3xl bg-zinc-950/90 border border-zinc-800 p-4 space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs font-mono", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400 uppercase font-bold flex items-center gap-1", children: [
              /* @__PURE__ */ jsxDEV(Sliders, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 281,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Mierzony Parametr:" }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 282,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 280,
              columnNumber: 13
            }, this),
            [
              { id: "voltage", label: "⚡ Napięcie (V)" },
              { id: "current", label: "🔌 Natężenie (A)" },
              { id: "emField", label: "📡 Pole EM (V/m)" },
              { id: "power", label: "🔥 Moc (W)" },
              { id: "frequency", label: "📈 Częstotliwość (MHz)" }
            ].map((m) => /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => setSelectedMetric(m.id),
                className: `px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${selectedMetric === m.id ? "bg-cyan-950 text-cyan-200 border-cyan-400 shadow-md shadow-cyan-950" : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-700 hover:text-zinc-200"}`,
                children: m.label
              },
              m.id,
              false,
              {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 292,
                columnNumber: 15
              },
              this
            ))
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 279,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setShowCoordinates(!showCoordinates),
              className: `px-3 py-1.5 rounded-xl border flex items-center gap-1.5 transition-all cursor-pointer ${showCoordinates ? "bg-indigo-950 text-indigo-200 border-indigo-400 shadow-md shadow-indigo-950" : "bg-zinc-900 text-zinc-400 border-zinc-800"}`,
              children: [
                /* @__PURE__ */ jsxDEV(Eye, { className: "w-3.5 h-3.5 text-indigo-300" }, void 0, false, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 316,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  "Siatka Współrzędnych X/Y: ",
                  showCoordinates ? "WŁĄCZONA" : "WYŁĄCZONA"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 317,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 308,
              columnNumber: 13
            },
            this
          ) }, void 0, false, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 307,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
          lineNumber: 276,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap border-t border-zinc-800/80 pt-3 text-xs font-mono", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400 uppercase font-bold", children: "Wybór Odbiornika / Złącza:" }, void 0, false, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 324,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setSelectedConnectorId("ALL"),
              className: `px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${selectedConnectorId === "ALL" ? "bg-white text-zinc-950 font-bold border-white" : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200"}`,
              children: "Wszystkie Magistrale (Widok Zbiorczy)"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 325,
              columnNumber: 11
            },
            this
          ),
          telemetryState.connectors.map((c) => /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setSelectedConnectorId(c.id),
              className: `px-2.5 py-1 rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${selectedConnectorId === c.id ? "bg-cyan-950 text-cyan-200 border-cyan-400 shadow-sm" : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200"}`,
              children: [
                /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-cyan-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 346,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: c.name.split(" (")[0] }, void 0, false, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 347,
                  columnNumber: 15
                }, this),
                showCoordinates && /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-zinc-500", children: [
                  "[",
                  c.coords.x,
                  ",",
                  c.coords.y,
                  "]"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 349,
                  columnNumber: 17
                }, this)
              ]
            },
            c.id,
            true,
            {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 337,
              columnNumber: 13
            },
            this
          ))
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
          lineNumber: 323,
          columnNumber: 9
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
        lineNumber: 275,
        columnNumber: 7
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "rounded-3xl bg-zinc-950/95 border-2 border-cyan-500/30 p-4 sm:p-6 shadow-2xl space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Activity, { className: "w-5 h-5 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 360,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("h2", { className: "text-sm sm:text-base font-black font-mono text-white uppercase", children: [
              "WYKRES LINIOWY OSCYLOSKOPU • ",
              selectedMetric.toUpperCase(),
              " W CZASIE RZECZYWISTYM"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 361,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 359,
            columnNumber: 11
          }, this),
          hoveredPointCoords && /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-mono bg-zinc-900 px-3 py-1 rounded-lg border border-cyan-500/40 text-cyan-300 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 367,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Współrzędne Kursora: ",
              /* @__PURE__ */ jsxDEV("strong", { children: [
                "T=",
                hoveredPointCoords.x
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 368,
                columnNumber: 42
              }, this),
              " | ",
              /* @__PURE__ */ jsxDEV("strong", { children: [
                "Wartość=",
                hoveredPointCoords.val.toFixed(2)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 368,
                columnNumber: 86
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 368,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 366,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
          lineNumber: 358,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "w-full h-80 sm:h-96", children: /* @__PURE__ */ jsxDEV(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxDEV(
          LineChart,
          {
            data: chartData,
            onMouseMove: (e) => {
              if (e && e.activePayload && e.activePayload.length > 0) {
                setHoveredPointCoords({
                  x: e.activeLabel || "",
                  y: e.activePayload[0].name || "",
                  val: e.activePayload[0].value || 0
                });
              }
            },
            onMouseLeave: () => setHoveredPointCoords(null),
            margin: { top: 15, right: 25, left: 0, bottom: 25 },
            children: [
              /* @__PURE__ */ jsxDEV(CartesianGrid, { strokeDasharray: "3 3", stroke: "#27272a" }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 390,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV(
                XAxis,
                {
                  dataKey: "time",
                  stroke: "#71717a",
                  tick: { fill: "#a1a1aa", fontSize: 10, fontFamily: "monospace" },
                  label: { value: "Czas Pomiaru (Współrzędna T)", position: "insideBottom", offset: -15, fill: "#71717a", fontSize: 10 }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 391,
                  columnNumber: 15
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                YAxis,
                {
                  stroke: "#71717a",
                  tick: { fill: "#a1a1aa", fontSize: 10, fontFamily: "monospace" },
                  label: {
                    value: selectedMetric === "voltage" ? "Napięcie [V]" : selectedMetric === "current" ? "Natężenie [A]" : selectedMetric === "emField" ? "Pole EM [V/m]" : "Wartość",
                    angle: -90,
                    position: "insideLeft",
                    fill: "#71717a",
                    fontSize: 10
                  }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 397,
                  columnNumber: 15
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                Tooltip,
                {
                  contentStyle: {
                    backgroundColor: "#09090b",
                    borderColor: "#06b6d4",
                    borderRadius: "12px",
                    fontFamily: "monospace",
                    fontSize: "11px",
                    color: "#fff",
                    boxShadow: "0 0 20px rgba(6,182,212,0.3)"
                  },
                  formatter: (value, name) => [
                    `${Number(value).toFixed(2)} ${selectedMetric === "voltage" ? "V" : selectedMetric === "current" ? "A" : selectedMetric === "emField" ? "V/m" : "W"}`,
                    name
                  ],
                  labelFormatter: (label) => `Współrzędna Czasowa: ${label}`
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 408,
                  columnNumber: 15
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                Legend,
                {
                  verticalAlign: "top",
                  height: 36,
                  wrapperStyle: { fontSize: "11px", fontFamily: "monospace", color: "#a1a1aa" }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 424,
                  columnNumber: 15
                },
                this
              ),
              selectedMetric === "emField" && /* @__PURE__ */ jsxDEV(ReferenceLine, { y: 10, stroke: "#f43f5e", strokeDasharray: "4 4", label: { value: "PRÓG BEZPIECZEŃSTWA (10 V/m)", fill: "#f43f5e", fontSize: 10 } }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 432,
                columnNumber: 17
              }, this),
              selectedMetric === "voltage" && /* @__PURE__ */ jsxDEV(ReferenceLine, { y: 12, stroke: "#06b6d4", strokeDasharray: "3 3", label: { value: "Linia Bazowa PCIe (12.0V)", fill: "#06b6d4", fontSize: 10 } }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 435,
                columnNumber: 17
              }, this),
              (selectedConnectorId === "ALL" || selectedConnectorId === "conn-pcie-1") && /* @__PURE__ */ jsxDEV(
                Line,
                {
                  type: "monotone",
                  dataKey: selectedMetric === "voltage" ? "pcie1_voltage" : selectedMetric === "current" ? "pcie1_current" : "pcie1_emField",
                  name: "PCIe Gen5 x16 [X:120, Y:180]",
                  stroke: "#06b6d4",
                  strokeWidth: 2.5,
                  dot: { r: 3, fill: "#06b6d4" },
                  activeDot: { r: 6, stroke: "#fff", strokeWidth: 2 }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 440,
                  columnNumber: 17
                },
                this
              ),
              (selectedConnectorId === "ALL" || selectedConnectorId === "conn-vrm-rail") && /* @__PURE__ */ jsxDEV(
                Line,
                {
                  type: "monotone",
                  dataKey: selectedMetric === "voltage" ? "vrm_voltage" : selectedMetric === "current" ? "vrm_current" : "vrm_emField",
                  name: "12VHPWR VRM [X:260, Y:80]",
                  stroke: "#a855f7",
                  strokeWidth: 2.5,
                  dot: { r: 3, fill: "#a855f7" },
                  activeDot: { r: 6, stroke: "#fff", strokeWidth: 2 }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 452,
                  columnNumber: 17
                },
                this
              ),
              (selectedConnectorId === "ALL" || selectedConnectorId === "conn-usbc-pd") && /* @__PURE__ */ jsxDEV(
                Line,
                {
                  type: "monotone",
                  dataKey: selectedMetric === "voltage" ? "usbc_voltage" : selectedMetric === "current" ? "usbc_current" : "usbc_emField",
                  name: "USB-C / Thunderbolt [X:40, Y:110]",
                  stroke: "#eab308",
                  strokeWidth: 2,
                  dot: { r: 2.5, fill: "#eab308" }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 464,
                  columnNumber: 17
                },
                this
              ),
              (selectedConnectorId === "ALL" || selectedConnectorId === "conn-pcie-2") && /* @__PURE__ */ jsxDEV(
                Line,
                {
                  type: "monotone",
                  dataKey: selectedMetric === "voltage" ? "pcie2_voltage" : selectedMetric === "current" ? "pcie2_current" : "pcie2_emField",
                  name: "PCIe x4 NVMe [X:120, Y:320]",
                  stroke: "#10b981",
                  strokeWidth: 2,
                  dot: { r: 2.5, fill: "#10b981" }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 475,
                  columnNumber: 17
                },
                this
              ),
              (selectedConnectorId === "ALL" || selectedConnectorId === "conn-dp-hdmi") && /* @__PURE__ */ jsxDEV(
                Line,
                {
                  type: "monotone",
                  dataKey: selectedMetric === "voltage" ? "dp_voltage" : selectedMetric === "current" ? "dp_current" : "dp_emField",
                  name: "DP / HDMI Video [X:40, Y:220]",
                  stroke: "#f97316",
                  strokeWidth: 1.5,
                  dot: { r: 2, fill: "#f97316" }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 486,
                  columnNumber: 17
                },
                this
              ),
              (selectedConnectorId === "ALL" || selectedConnectorId === "conn-gpio-bus") && /* @__PURE__ */ jsxDEV(
                Line,
                {
                  type: "monotone",
                  dataKey: selectedMetric === "voltage" ? "gpio_voltage" : selectedMetric === "current" ? "gpio_current" : "gpio_emField",
                  name: "GPIO / JTAG [X:340, Y:360]",
                  stroke: "#64748b",
                  strokeWidth: 1.5,
                  dot: { r: 2, fill: "#64748b" }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 497,
                  columnNumber: 17
                },
                this
              )
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 376,
            columnNumber: 13
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
          lineNumber: 375,
          columnNumber: 11
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
          lineNumber: 374,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-[11px] font-mono text-zinc-400 pt-2 border-t border-zinc-800/80", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "* Próbkowanie ciągłe: 500 próbek/sekundę z interpolacją wielomianową spline." }, void 0, false, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 511,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300", children: "Współrzędne w legendzie wskazują fizyczne położenie na płycie [X, Y, Piny]" }, void 0, false, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 512,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
          lineNumber: 510,
          columnNumber: 9
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
        lineNumber: 357,
        columnNumber: 7
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-7 rounded-3xl bg-zinc-950/95 border-2 border-zinc-800 p-5 space-y-4", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-zinc-800 pb-3 text-xs font-mono", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-200 font-bold flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV(Layers, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 523,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "SCHEMAT FIZYCZNY LISTWY PCI & ZŁĄCZY ZE WSPÓŁRZĘDNYMI [X, Y]" }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 524,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 522,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-700", children: "Siatka 400x400 mm" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 526,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 521,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "relative w-full h-80 rounded-2xl bg-zinc-900/60 border-2 border-dashed border-zinc-700/80 p-4 flex items-center justify-center overflow-hidden", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] bg-[size:20px_20px] opacity-40" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 534,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "absolute left-[180px] top-[140px] w-24 h-24 rounded-2xl bg-zinc-950 border-2 border-indigo-500/50 flex flex-col items-center justify-center shadow-lg", children: [
              /* @__PURE__ */ jsxDEV(Cpu, { className: "w-7 h-7 text-indigo-400 animate-pulse" }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 538,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] font-mono text-zinc-400 mt-1", children: "SoC / CPU" }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 539,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[8px] font-mono text-indigo-300", children: "[X:200, Y:160]" }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 540,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 537,
              columnNumber: 13
            }, this),
            telemetryState.connectors.map((c) => {
              const isSelected = selectedConnectorId === c.id;
              return /* @__PURE__ */ jsxDEV(
                "div",
                {
                  onClick: () => setSelectedConnectorId(c.id),
                  style: {
                    left: `${c.coords.x / 400 * 100}%`,
                    top: `${c.coords.y / 400 * 100}%`
                  },
                  className: `absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-xl border-2 transition-all cursor-pointer flex items-center gap-1.5 select-none shadow-xl ${isSelected ? "bg-cyan-950 border-cyan-400 shadow-cyan-500/40 scale-105 z-20" : "bg-zinc-950/90 border-zinc-700 hover:border-cyan-500/60 z-10"}`,
                  title: `${c.name} - Kliknij, aby wyizolować odczyt`,
                  children: [
                    /* @__PURE__ */ jsxDEV("div", { className: `w-2.5 h-2.5 rounded-full ${c.status === "ANOMALY_DETECTED" ? "bg-rose-500 animate-ping" : "bg-cyan-400 animate-pulse"}` }, void 0, false, {
                      fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                      lineNumber: 561,
                      columnNumber: 19
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "font-mono text-[10px]", children: [
                      /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-white leading-tight", children: c.name.split(" ")[0] }, void 0, false, {
                        fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                        lineNumber: 563,
                        columnNumber: 21
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "text-[8px] text-cyan-300", children: [
                        "X:",
                        c.coords.x,
                        " Y:",
                        c.coords.y
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                        lineNumber: 564,
                        columnNumber: 21
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                      lineNumber: 562,
                      columnNumber: 19
                    }, this)
                  ]
                },
                c.id,
                true,
                {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 547,
                  columnNumber: 17
                },
                this
              );
            })
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 532,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono text-zinc-400 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Kliknij dowolne złącze na schemacie, aby podejrzeć jego szczegółowe parametry prądu." }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 572,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => setSelectedConnectorId("ALL"),
                className: "text-cyan-400 hover:underline cursor-pointer",
                children: "Resetuj do widoku ogólnego"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 573,
                columnNumber: 13
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 571,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
          lineNumber: 520,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-5 rounded-3xl bg-zinc-950/95 border-2 border-zinc-800 p-5 space-y-4 flex flex-col justify-between", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-zinc-800 pb-3 text-xs font-mono", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-200 font-bold flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 587,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "PARAMETRY ENERGII ELEKTRYCZNEJ" }, void 0, false, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 588,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 586,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/40", children: [
                "STAN: ",
                selectedSingleConnector ? selectedSingleConnector.status : "WSZYSTKIE OPTYMALNE"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 590,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 585,
              columnNumber: 13
            }, this),
            selectedSingleConnector ? /* @__PURE__ */ jsxDEV("div", { className: "space-y-3 pt-3 font-mono", children: [
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-bold text-white", children: selectedSingleConnector.name }, void 0, false, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 598,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-zinc-400", children: selectedSingleConnector.physicalLocation }, void 0, false, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 599,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 597,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-2 text-xs", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-zinc-900 border border-zinc-800", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400 block", children: "Napięcie (V):" }, void 0, false, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 604,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-base font-black text-cyan-300", children: [
                    selectedSingleConnector.voltageV,
                    " V"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 605,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 603,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-zinc-900 border border-zinc-800", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400 block", children: "Natężenie (A):" }, void 0, false, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 609,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-base font-black text-amber-300", children: [
                    selectedSingleConnector.currentAmperes,
                    " A"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 610,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 608,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-zinc-900 border border-zinc-800", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400 block", children: "Moc Chwilowa (W):" }, void 0, false, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 614,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-base font-black text-indigo-300", children: [
                    selectedSingleConnector.powerWatts,
                    " W"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 615,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 613,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-zinc-900 border border-zinc-800", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400 block", children: "Pole Indukcji EM:" }, void 0, false, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 619,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-base font-black text-rose-300", children: [
                    selectedSingleConnector.emFieldStrengthVpm,
                    " V/m"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 620,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 618,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-zinc-900 border border-zinc-800", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400 block", children: "Częstotliwość Nośna:" }, void 0, false, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 624,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-white", children: [
                    selectedSingleConnector.frequencyMhz,
                    " MHz"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 625,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 623,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-zinc-900 border border-zinc-800", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400 block", children: "Temperatura Styków:" }, void 0, false, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 629,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-emerald-400", children: [
                    selectedSingleConnector.temperatureC,
                    "°C"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                    lineNumber: 630,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 628,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 602,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 text-[11px] text-zinc-300", children: [
                /* @__PURE__ */ jsxDEV("strong", { children: "Współrzędne Płyty:" }, void 0, false, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 635,
                  columnNumber: 19
                }, this),
                " X = ",
                selectedSingleConnector.coords.x,
                " mm, Y = ",
                selectedSingleConnector.coords.y,
                " mm (",
                selectedSingleConnector.coords.pinCount,
                " styków/pinów)."
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 634,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 596,
              columnNumber: 15
            }, this) : /* @__PURE__ */ jsxDEV("div", { className: "space-y-2.5 pt-3 font-mono text-xs", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "text-zinc-300", children: "Lista wszystkich aktywnych odbiorników:" }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 640,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "space-y-2 max-h-60 overflow-y-auto pr-1", children: telemetryState.connectors.map((c) => /* @__PURE__ */ jsxDEV(
                "div",
                {
                  onClick: () => setSelectedConnectorId(c.id),
                  className: "p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-cyan-500/60 flex items-center justify-between cursor-pointer transition-all",
                  children: [
                    /* @__PURE__ */ jsxDEV("div", { children: [
                      /* @__PURE__ */ jsxDEV("div", { className: "text-white font-bold", children: c.name.split(" (")[0] }, void 0, false, {
                        fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                        lineNumber: 649,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-zinc-400", children: [
                        "Koordynaty: [",
                        c.coords.x,
                        ", ",
                        c.coords.y,
                        "]"
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                        lineNumber: 650,
                        columnNumber: 25
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                      lineNumber: 648,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "text-right", children: [
                      /* @__PURE__ */ jsxDEV("div", { className: "text-cyan-300 font-bold", children: [
                        c.voltageV,
                        "V / ",
                        c.currentAmperes,
                        "A"
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                        lineNumber: 653,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-rose-300", children: [
                        c.emFieldStrengthVpm,
                        " V/m"
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                        lineNumber: 654,
                        columnNumber: 25
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                      lineNumber: 652,
                      columnNumber: 23
                    }, this)
                  ]
                },
                c.id,
                true,
                {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 643,
                  columnNumber: 21
                },
                this
              )) }, void 0, false, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 641,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 639,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 584,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleApplyGrounding(selectedConnectorId === "ALL" ? void 0 : selectedConnectorId),
              className: "w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white text-xs font-mono font-bold uppercase flex items-center justify-center gap-2 border border-cyan-400 shadow-lg cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Shield, { className: "w-4 h-4 text-cyan-200" }, void 0, false, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 667,
                  columnNumber: 13
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Zastosuj Uziemienie Ekranujące" }, void 0, false, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 668,
                  columnNumber: 13
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 663,
              columnNumber: 11
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
          lineNumber: 583,
          columnNumber: 9
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
        lineNumber: 517,
        columnNumber: 7
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "rounded-3xl bg-zinc-950/95 border-2 border-zinc-800 p-4 sm:p-6 space-y-3 font-mono text-xs", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-zinc-800 pb-2", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-200 font-bold flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Activity, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 678,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "REJESTR ZDARZEŃ ENERGETYCZNYCH & PRÓBKOWANIA SPRZĘTOWEGO" }, void 0, false, {
              fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
              lineNumber: 679,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 677,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400", children: "Aktualizacja na żywo" }, void 0, false, {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 681,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
          lineNumber: 676,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "max-h-40 overflow-y-auto space-y-1.5 pr-1 text-[11px]", children: telemetryState.recentIncidents.map((inc) => /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: "p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:border-zinc-700",
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold", children: [
                  "[",
                  inc.connectorName,
                  "]"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 691,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-200", children: inc.actionTaken }, void 0, false, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 692,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 690,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3 shrink-0 text-[10px] text-zinc-400", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-amber-400", children: inc.recordedValues }, void 0, false, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 695,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-500", children: inc.timestamp }, void 0, false, {
                  fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                  lineNumber: 696,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
                lineNumber: 694,
                columnNumber: 15
              }, this)
            ]
          },
          inc.id,
          true,
          {
            fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
            lineNumber: 686,
            columnNumber: 13
          },
          this
        )) }, void 0, false, {
          fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
          lineNumber: 684,
          columnNumber: 9
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
        lineNumber: 675,
        columnNumber: 7
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
      lineNumber: 174,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/PciHardwareTelemetryMonitor.tsx",
    lineNumber: 89,
    columnNumber: 5
  }, this);
};

