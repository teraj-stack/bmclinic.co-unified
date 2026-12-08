import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  Sliders,
  Layers,
  Zap,
  CheckCircle2,
  Download,
  Radio,
  Box,
  Share2,
  Gauge,
  Lock,
  Unlock
} from "/sentinel-shield/vendor/lucide-react.js";
import { emWaveResonanceEngine } from "/sentinel-shield/src/utils/emWaveResonanceEngine.mjs";
export const DashboardDimensionAnalyzerPlugin = ({
  onNotify
}) => {
  const [engineState, setEngineState] = useState(() => emWaveResonanceEngine.getState());
  const plugin = engineState.plugin;
  const [lengthX, setLengthX] = useState(plugin.spatialDimensionsMm.lengthX);
  const [widthY, setWidthY] = useState(plugin.spatialDimensionsMm.widthY);
  const [heightZ, setHeightZ] = useState(plugin.spatialDimensionsMm.heightZ);
  const [selectedCarrierFreq, setSelectedCarrierFreq] = useState(245e7);
  const [copiedConfig, setCopiedConfig] = useState(false);
  useEffect(() => {
    const unsub = emWaveResonanceEngine.subscribe((s) => {
      setEngineState(s);
    });
    return () => unsub();
  }, []);
  const handleToggleConnection = () => {
    emWaveResonanceEngine.toggleDashboardPluginConnection();
    const isNowConnected = !plugin.isPluginConnected;
    if (onNotify) {
      onNotify(isNowConnected ? `🔌 Wtyczka podłączona pomyślnie do Dashboardu (${plugin.attachedSlot}) – mostek wymiarów 3D/4D aktywny!` : "🛑 Wtyczka Dashboardu odłączona – szyna pomiarowa zwolniona.");
    }
  };
  const handleDimensionsChange = (newX, newY, newZ) => {
    setLengthX(newX);
    setWidthY(newY);
    setHeightZ(newZ);
    emWaveResonanceEngine.updatePluginDimensions(newX, newY, newZ);
  };
  const handlePresetSelect = (preset) => {
    if (preset === "ATX") handleDimensionsChange(305, 244, 65);
    if (preset === "ITX") handleDimensionsChange(170, 170, 45);
    if (preset === "EATX") handleDimensionsChange(305, 330, 80);
    if (preset === "SMARTPHONE") handleDimensionsChange(160, 75, 9);
  };
  const handleExportJson = () => {
    const jsonStr = JSON.stringify({
      pluginMetadata: {
        name: "Sentinel Dashboard Dimension Analyzer Plugin",
        version: plugin.pluginVersion,
        slot: plugin.attachedSlot,
        connected: plugin.isPluginConnected,
        latencyMs: plugin.connectionLatencyMs,
        lastSync: plugin.lastSyncTimestamp
      },
      spatialDimensions: plugin.spatialDimensionsMm,
      waveElectrodynamicDimensions: {
        referenceCarrierHz: selectedCarrierFreq,
        wavelengthLambdaMeters: plugin.wavelengthLambdaMeters,
        nearFieldFresnelMm: plugin.nearFieldFresnelBoundaryMm,
        farFieldFraunhoferMm: plugin.farFieldFraunhoferBoundaryMm,
        phaseSpace4D: plugin.phaseSpaceDimensions4D,
        maxwellStressTensorMpa: plugin.maxwellStressTensorMpa
      },
      activeProbeChannels: plugin.activeProbeChannels
    }, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `SENTINEL_DASHBOARD_DIMENSION_PLUGIN_CONFIG.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (onNotify) onNotify("📥 Wyeksportowano konfigurację wtyczki do pliku JSON");
  };
  const handleCopyConfig = () => {
    const payload = JSON.stringify({
      slot: plugin.attachedSlot,
      dimensions: plugin.spatialDimensionsMm,
      fresnelMm: plugin.nearFieldFresnelBoundaryMm,
      fraunhoferMm: plugin.farFieldFraunhoferBoundaryMm,
      tensorMpa: plugin.maxwellStressTensorMpa
    }, null, 2);
    navigator.clipboard.writeText(payload);
    setCopiedConfig(true);
    setTimeout(() => setCopiedConfig(false), 2500);
    if (onNotify) onNotify("📋 Skopiowano parametry wtyczki do schowka");
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "w-full space-y-6 text-white", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "rounded-3xl bg-zinc-950/95 border-2 border-cyan-500/40 p-5 sm:p-6 shadow-2xl space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-zinc-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3.5", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-950 via-blue-950 to-zinc-950 border-2 border-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/20 shrink-0", children: /* @__PURE__ */ jsxDEV(Box, { className: "w-6 h-6 text-cyan-300 animate-pulse" }, void 0, false, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 114,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 113,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxDEV("h2", { className: "text-base sm:text-lg font-black font-mono tracking-tight text-white uppercase flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { children: "WTYCZKA PODŁĄCZANA DO DASHBOARDU • ANALIZATOR WYMIARÓW" }, void 0, false, {
                fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                lineNumber: 119,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                lineNumber: 118,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black border bg-cyan-950/80 border-cyan-400 text-cyan-300", children: [
                "HOT-PLUG • ",
                plugin.pluginVersion
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                lineNumber: 121,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded-full text-[10px] font-mono border flex items-center gap-1.5 ${plugin.isPluginConnected ? "bg-emerald-950/80 border-emerald-400 text-emerald-300" : "bg-zinc-900 border-zinc-700 text-zinc-400"}`, children: [
                /* @__PURE__ */ jsxDEV("span", { className: `w-2 h-2 rounded-full ${plugin.isPluginConnected ? "bg-emerald-400 animate-ping" : "bg-zinc-600"}` }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 129,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: plugin.isPluginConnected ? "PODŁĄCZONA DO DASHBOARDU" : "ODŁĄCZONA (STANDBY)" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 130,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                lineNumber: 124,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 117,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-zinc-400 mt-0.5", children: "Architektura wtyczkowa (Plugin Bridge) mapująca rzeczywiste wymiary obudowy i płyty na granice stref Fresnela, długości fal $\\lambda$ i tensory naprężeń Maxwella." }, void 0, false, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 133,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 116,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
          lineNumber: 112,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleToggleConnection,
              className: `px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 border transition-all cursor-pointer shadow-lg ${plugin.isPluginConnected ? "bg-emerald-950 text-emerald-200 border-emerald-400 hover:bg-emerald-900" : "bg-cyan-950 text-cyan-200 border-cyan-400 hover:bg-cyan-900 animate-pulse"}`,
              children: [
                plugin.isPluginConnected ? /* @__PURE__ */ jsxDEV(Lock, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 149,
                  columnNumber: 43
                }, this) : /* @__PURE__ */ jsxDEV(Unlock, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 149,
                  columnNumber: 78
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: plugin.isPluginConnected ? "Wtyczka Podłączona" : "Podłącz Wtyczkę do Dashboardu" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 150,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 141,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleCopyConfig,
              className: "px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-mono font-bold flex items-center gap-2 cursor-pointer transition-all",
              children: [
                /* @__PURE__ */ jsxDEV(Share2, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 157,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: copiedConfig ? "Skopiowano!" : "Kopiuj Konfig" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 158,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 153,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleExportJson,
              className: "px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold flex items-center gap-2 cursor-pointer transition-all",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 165,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Pobierz JSON" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 166,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 161,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
          lineNumber: 140,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
        lineNumber: 111,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-cyan-500/30", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Magistrala Połączenia Dashboardu" }, void 0, false, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 174,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-black font-mono text-cyan-300 truncate mt-1", children: plugin.attachedSlot }, void 0, false, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 175,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-emerald-400 font-mono mt-0.5", children: [
            "Opóźnienie: ",
            plugin.connectionLatencyMs,
            " ms"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 178,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
          lineNumber: 173,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-indigo-500/30", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Objętość Geometryczna 3D" }, void 0, false, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 182,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-indigo-300 flex items-center gap-1.5 mt-0.5", children: [
            /* @__PURE__ */ jsxDEV(Layers, { className: "w-5 h-5 text-indigo-400" }, void 0, false, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 184,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              plugin.spatialDimensionsMm.volumeCm3,
              " cm³"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 185,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 183,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-zinc-400 font-mono mt-0.5", children: [
            lengthX,
            " × ",
            widthY,
            " × ",
            heightZ,
            " mm"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 187,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
          lineNumber: 181,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-amber-500/30", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Granica Pola Bliskiego (Fresnel)" }, void 0, false, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 191,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-amber-300 flex items-center gap-1.5 mt-0.5", children: [
            /* @__PURE__ */ jsxDEV(Gauge, { className: "w-5 h-5 text-amber-400" }, void 0, false, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 193,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              plugin.nearFieldFresnelBoundaryMm,
              " mm"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 194,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 192,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-amber-400 font-mono mt-0.5", children: "r < λ / 2π (Sprzężenie reaktywne)" }, void 0, false, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 196,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
          lineNumber: 190,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-purple-500/30", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Tensor Naprężeń Maxwella" }, void 0, false, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 200,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-purple-300 flex items-center gap-1.5 mt-0.5", children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-5 h-5 text-purple-400" }, void 0, false, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 202,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              plugin.maxwellStressTensorMpa,
              " MPa"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 203,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 201,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-emerald-400 font-mono mt-0.5", children: "W normie dielektrycznej FR4" }, void 0, false, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 205,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
          lineNumber: 199,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
        lineNumber: 172,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
      lineNumber: 110,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-6 rounded-3xl bg-zinc-950/95 border-2 border-zinc-800 p-5 space-y-5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-zinc-800 pb-3 text-xs font-mono", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-200 font-bold flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Sliders, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 217,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "KALIBRATOR WYMIARÓW PRZESTRZENNYCH 3D (X / Y / Z)" }, void 0, false, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 218,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 216,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400", children: "Jednostki: Milimetry [mm]" }, void 0, false, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 220,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
          lineNumber: 215,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-zinc-400 font-bold", children: "Standardy:" }, void 0, false, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 225,
            columnNumber: 13
          }, this),
          [
            { id: "ATX", label: "Standard ATX (305x244 mm)" },
            { id: "ITX", label: "Mini-ITX (170x170 mm)" },
            { id: "EATX", label: "E-ATX Workstation (305x330 mm)" },
            { id: "SMARTPHONE", label: "Smartfon (160x75 mm)" }
          ].map((p) => /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handlePresetSelect(p.id),
              className: "px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-cyan-500/60 hover:text-cyan-300 text-xs font-mono transition-all cursor-pointer",
              children: p.label
            },
            p.id,
            false,
            {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 232,
              columnNumber: 15
            },
            this
          ))
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
          lineNumber: 224,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 font-mono text-xs", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-300 font-bold", children: "Długość X (Wymiar wzdłuż listwy PCIe):" }, void 0, false, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 245,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold bg-zinc-900 px-2.5 py-0.5 rounded border border-zinc-800", children: [
              lengthX,
              " mm"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 246,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 244,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "range",
              min: 50,
              max: 500,
              step: 1,
              value: lengthX,
              onChange: (e) => handleDimensionsChange(Number(e.target.value), widthY, heightZ),
              className: "w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 248,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
          lineNumber: 243,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 font-mono text-xs", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-300 font-bold", children: "Szerokość Y (Wymiar prostopadły do slotów):" }, void 0, false, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 262,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-indigo-300 font-bold bg-zinc-900 px-2.5 py-0.5 rounded border border-zinc-800", children: [
              widthY,
              " mm"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 263,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 261,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "range",
              min: 50,
              max: 500,
              step: 1,
              value: widthY,
              onChange: (e) => handleDimensionsChange(lengthX, Number(e.target.value), heightZ),
              className: "w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-400"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 265,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
          lineNumber: 260,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 font-mono text-xs", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-300 font-bold", children: "Wysokość Z (Grubość laminatu i wysokość radiatorów):" }, void 0, false, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 279,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-bold bg-zinc-900 px-2.5 py-0.5 rounded border border-zinc-800", children: [
              heightZ,
              " mm"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 280,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 278,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "range",
              min: 5,
              max: 200,
              step: 1,
              value: heightZ,
              onChange: (e) => handleDimensionsChange(lengthX, widthY, Number(e.target.value)),
              className: "w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 282,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
          lineNumber: 277,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "relative w-full h-44 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-center overflow-hidden", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] bg-[size:15px_15px] opacity-30" }, void 0, false, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 295,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "div",
            {
              style: {
                width: `${Math.min(260, Math.max(80, lengthX / 500 * 260))}px`,
                height: `${Math.min(130, Math.max(40, widthY / 500 * 130))}px`
              },
              className: "relative border-2 border-cyan-400 bg-cyan-950/40 rounded-xl shadow-lg shadow-cyan-500/20 flex flex-col items-center justify-center p-2 text-center transition-all duration-200",
              children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono font-bold text-white", children: "Strefa Propagacji EM" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 304,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] font-mono text-cyan-300", children: [
                  lengthX,
                  " × ",
                  widthY,
                  " × ",
                  heightZ,
                  " mm"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 305,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "absolute top-1 right-1 text-[8px] font-mono text-zinc-400", children: [
                  "4D Phase: ",
                  plugin.phaseSpaceDimensions4D.dimPhasePhi,
                  "°"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 306,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 297,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
          lineNumber: 294,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
        lineNumber: 214,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-6 rounded-3xl bg-zinc-950/95 border-2 border-zinc-800 p-5 space-y-5 flex flex-col justify-between", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-zinc-800 pb-3 text-xs font-mono", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-200 font-bold flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV(Radio, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                lineNumber: 316,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "ELEKTRODYNAMICZNE WYMIARY FALOWE (λ, FRESNEL, FRAUNHOFER)" }, void 0, false, {
                fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                lineNumber: 317,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 315,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-emerald-300", children: "Weryfikacja Maxwella" }, void 0, false, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 319,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 314,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-3 pt-3 font-mono text-xs", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400 block font-bold text-[11px]", children: "Częstotliwość Nośna Odniesienia:" }, void 0, false, {
                fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                lineNumber: 325,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-2 text-[11px]", children: [
                { freq: 7.83, label: "7.83 Hz (ELF Schumann)" },
                { freq: 50, label: "50 Hz (Sieć AC)" },
                { freq: 8e5, label: "800 kHz (VRM PWM)" },
                { freq: 245e7, label: "2.45 GHz (Wnęka RF)" }
              ].map((f) => /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => setSelectedCarrierFreq(f.freq),
                  className: `p-2 rounded-xl border text-left transition-all cursor-pointer ${selectedCarrierFreq === f.freq ? "bg-cyan-950 text-cyan-200 border-cyan-400 font-bold" : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200"}`,
                  children: f.label
                },
                f.freq,
                false,
                {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 333,
                  columnNumber: 21
                },
                this
              )) }, void 0, false, {
                fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                lineNumber: 326,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 324,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-2 pt-2", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-zinc-900/80 border border-zinc-800", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400 block", children: "Długość Fali (λ = c / f):" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 351,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-black text-cyan-300 mt-0.5 block", children: selectedCarrierFreq < 100 ? `${(299792458 / selectedCarrierFreq / 1e3).toFixed(1)} km` : `${(299792458 / selectedCarrierFreq).toFixed(4)} m` }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 352,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-zinc-500", children: "Prędkość światła c = 299 792 km/s" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 357,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                lineNumber: 350,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-zinc-900/80 border border-zinc-800", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400 block", children: "Strefa Bliska Fresnela (r < λ/2π):" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 361,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-black text-amber-300 mt-0.5 block", children: [
                  plugin.nearFieldFresnelBoundaryMm,
                  " mm"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 362,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-zinc-500", children: "Reaktywne pole indukcyjne" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 365,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                lineNumber: 360,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-zinc-900/80 border border-zinc-800", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400 block", children: "Strefa Daleka Fraunhofera (2D²/λ):" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 369,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-black text-indigo-300 mt-0.5 block", children: [
                  plugin.farFieldFraunhoferBoundaryMm,
                  " mm"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 370,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-zinc-500", children: "Promieniowanie fal poprzecznych TEM" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 373,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                lineNumber: 368,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-zinc-900/80 border border-zinc-800", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400 block", children: "Wymiar Przestrzeni Fazowej (4D):" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 377,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-black text-purple-300 mt-0.5 block", children: [
                  "[X, Y, Z, ",
                  plugin.phaseSpaceDimensions4D.dimPhasePhi,
                  "°]"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 378,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-zinc-500", children: "Kąt przesunięcia fazowego Hilberta" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 381,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                lineNumber: 376,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 349,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-zinc-900/50 border border-zinc-800 space-y-1.5", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400 uppercase font-bold block", children: "Aktywne Kanały Sond Pomiarowych Wtyczki:" }, void 0, false, {
                fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                lineNumber: 387,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: plugin.activeProbeChannels.map((ch, i) => /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-[11px] text-zinc-300", children: [
                /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3 h-3 text-emerald-400 shrink-0" }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 391,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: ch }, void 0, false, {
                  fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                  lineNumber: 392,
                  columnNumber: 23
                }, this)
              ] }, i, true, {
                fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                lineNumber: 390,
                columnNumber: 21
              }, this)) }, void 0, false, {
                fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
                lineNumber: 388,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 386,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 322,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
          lineNumber: 313,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "pt-3 border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-400", children: [
          /* @__PURE__ */ jsxDEV("span", { children: [
            "Status synchronizacji wtyczki: ",
            /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-400", children: plugin.exportStatus }, void 0, false, {
              fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
              lineNumber: 401,
              columnNumber: 50
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 401,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: [
            "Ostatni odczyt: ",
            plugin.lastSyncTimestamp
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
            lineNumber: 402,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
          lineNumber: 400,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
        lineNumber: 312,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
      lineNumber: 211,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/DashboardDimensionAnalyzerPlugin.tsx",
    lineNumber: 108,
    columnNumber: 5
  }, this);
};

