import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  Brain,
  HeartPulse,
  Shield,
  ShieldAlert,
  Sparkles,
  Waves,
  Sliders,
  Info
} from "/sentinel-shield/vendor/lucide-react.js";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Cell
} from "/sentinel-shield/vendor/recharts.js";
import { emWaveResonanceEngine } from "/sentinel-shield/src/utils/emWaveResonanceEngine.mjs";
export const CerebellumWaveWellbeingChart = ({
  onNotify
}) => {
  const [engineState, setEngineState] = useState(() => emWaveResonanceEngine.getState());
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("ALL");
  const [selectedBand, setSelectedBand] = useState(() => {
    const s = emWaveResonanceEngine.getState();
    return s.cerebellumBands.find((b) => b.bandId === "band-schumann") || s.cerebellumBands[0];
  });
  useEffect(() => {
    const unsub = emWaveResonanceEngine.subscribe((s) => {
      setEngineState(s);
    });
    return () => unsub();
  }, []);
  const handleToggleAntiPhase = () => {
    emWaveResonanceEngine.toggleGlobalAntiPhaseSuppression();
    const isNowActive = !engineState.antiPhaseHarmonicSuppressionActive;
    if (onNotify) {
      onNotify(isNowActive ? "🛡️ Załączono aktywne znoszenie w przeciwfazie (180° Anti-Phase) – szkodliwe piki zneutralizowane!" : "⚠️ Wyłączono znoszenie przeciwfazą – fale sieci i PWM ulegają niekontrolowanemu nakładaniu.");
    }
  };
  const chartData = engineState.cerebellumBands.map((band) => {
    let effectiveScore = band.cerebellarImpactScore;
    if (engineState.antiPhaseHarmonicSuppressionActive && band.cerebellarImpactScore < 0) {
      effectiveScore = +(effectiveScore * 0.18).toFixed(1);
    }
    return {
      bandId: band.bandId,
      name: band.name.split(" (")[0],
      fullName: band.name,
      range: band.frequencyRange,
      freqHz: band.centerFrequencyHz,
      rawScore: band.cerebellarImpactScore,
      score: effectiveScore,
      isPositive: effectiveScore >= 0,
      category: band.category,
      info: band
    };
  }).filter((item) => {
    if (selectedCategoryFilter === "POSITIVE_ONLY") return item.score >= 0;
    if (selectedCategoryFilter === "HARMFUL_ONLY") return item.rawScore < 0;
    return true;
  });
  const liveCoherence = engineState.oscilloscopeHistory.length > 0 ? engineState.oscilloscopeHistory[engineState.oscilloscopeHistory.length - 1].cerebellarCoherenceScore : 88.5;
  return /* @__PURE__ */ jsxDEV("div", { className: "w-full space-y-6 text-white", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "rounded-3xl bg-zinc-950/95 border-2 border-emerald-500/40 p-5 sm:p-6 shadow-2xl space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-zinc-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3.5", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-950 via-teal-950 to-zinc-950 border-2 border-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/20 shrink-0", children: /* @__PURE__ */ jsxDEV(Brain, { className: "w-6 h-6 text-emerald-300 animate-pulse" }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 92,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 91,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxDEV("h2", { className: "text-base sm:text-lg font-black font-mono tracking-tight text-white uppercase flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { children: "SPEKTROGRAM WPŁYWU FAL NA MÓŻDŻEK & SAMOPOCZUCIE" }, void 0, false, {
                fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
                lineNumber: 97,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
                lineNumber: 96,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black border bg-emerald-950/80 border-emerald-500 text-emerald-300", children: "NEURO-COHERENCE INDEX" }, void 0, false, {
                fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
                lineNumber: 99,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: `px-2 py-0.5 rounded-full text-[10px] font-mono border ${engineState.antiPhaseHarmonicSuppressionActive ? "bg-cyan-950/80 border-cyan-400 text-cyan-300" : "bg-rose-950/80 border-rose-500 text-rose-300"}`, children: engineState.antiPhaseHarmonicSuppressionActive ? "TARCZA PRZECIWFAZOWA (180°) AKTYWNA" : "TARCZA PRZECIWFAZOWA WYŁĄCZONA" }, void 0, false, {
                fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
                lineNumber: 102,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 95,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-zinc-400 mt-0.5", children: "Precyzyjna identyfikacja pasm częstotliwości wspierających komórki Purkinjego i koordynację przedsionkową vs fale wywołujące stres i dysfunkcje odruchu VOR." }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 110,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 94,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 90,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleToggleAntiPhase,
            className: `px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 border transition-all cursor-pointer shadow-lg ${engineState.antiPhaseHarmonicSuppressionActive ? "bg-emerald-900/80 hover:bg-emerald-800 text-emerald-100 border-emerald-400 shadow-emerald-950/60" : "bg-rose-950/90 hover:bg-rose-900 text-rose-200 border-rose-500 shadow-rose-950/60 animate-pulse"}`,
            children: [
              /* @__PURE__ */ jsxDEV(Shield, { className: "w-4 h-4 text-emerald-300" }, void 0, false, {
                fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
                lineNumber: 126,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: engineState.antiPhaseHarmonicSuppressionActive ? "Znoszenie Przeciwfazą 180°: WŁĄCZONE" : "AKTYWUJ ZNOSZENIE PRZECIWFAZĄ (180°)" }, void 0, false, {
                fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
                lineNumber: 127,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 118,
            columnNumber: 13
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 117,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
        lineNumber: 89,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-emerald-500/30", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Wskaźnik Koherencji Móżdżku" }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 139,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-emerald-300 flex items-center gap-1.5 mt-0.5", children: [
            /* @__PURE__ */ jsxDEV(HeartPulse, { className: "w-5 h-5 text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 141,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              liveCoherence,
              "%"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 142,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 140,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-emerald-400 font-mono mt-0.5", children: liveCoherence >= 85 ? "Stan optymalny (Flow / Spokojna Czujność)" : "Obciążenie szumem harmonicznym" }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 144,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 138,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-cyan-500/30", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Rezonans Referencyjny (Ziemia)" }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 150,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-cyan-300 flex items-center gap-1.5 mt-0.5", children: [
            /* @__PURE__ */ jsxDEV(Waves, { className: "w-5 h-5 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 152,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "7.83 Hz" }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 153,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 151,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-cyan-300 font-mono mt-0.5", children: "Maksimum Bio-Kompatybilności (+96 pkt)" }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 155,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 149,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-indigo-500/30", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Rytm Sensomotoryczny (SMR)" }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 159,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-indigo-300 flex items-center gap-1.5 mt-0.5", children: [
            /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-5 h-5 text-indigo-400" }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 161,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "12 - 15 Hz" }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 162,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 160,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-indigo-300 font-mono mt-0.5", children: "Wyciszenie ruchowe & balans błędnika" }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 164,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 158,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-rose-500/30", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Tłumienie Migotania PWM (100 Hz)" }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 168,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-2xl font-black font-mono text-rose-300 flex items-center gap-1.5 mt-0.5", children: [
            /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-5 h-5 text-rose-400" }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 170,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: engineState.antiPhaseHarmonicSuppressionActive ? "-41.5 dB" : "0.0 dB (Zagrożenie)" }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 171,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 169,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-zinc-400 font-mono mt-0.5", children: "Ochrona odruchu przedsionkowo-ocznego" }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 173,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 167,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
        lineNumber: 137,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
      lineNumber: 88,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "rounded-2xl bg-zinc-950/90 border border-zinc-800 p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400 uppercase font-bold flex items-center gap-1", children: [
          /* @__PURE__ */ jsxDEV(Sliders, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 182,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Filtruj Pasma na Wykresie:" }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 183,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 181,
          columnNumber: 11
        }, this),
        [
          { id: "ALL", label: "Wszystkie Pasma (Pełne Spektrum)" },
          { id: "POSITIVE_ONLY", label: "🌿 Tylko Pozytywne / Regeneracyjne" },
          { id: "HARMFUL_ONLY", label: "⚠️ Tylko Fale Szkodliwe / Stresogenne" }
        ].map((f) => /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setSelectedCategoryFilter(f.id),
            className: `px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${selectedCategoryFilter === f.id ? "bg-emerald-950 text-emerald-200 border-emerald-400 shadow-md shadow-emerald-950" : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200"}`,
            children: f.label
          },
          f.id,
          false,
          {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 191,
            columnNumber: 13
          },
          this
        ))
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
        lineNumber: 180,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-zinc-400 flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxDEV(Info, { className: "w-3.5 h-3.5 text-cyan-400 shrink-0" }, void 0, false, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 206,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "Kliknij dowolny słupek na wykresie, aby zobaczyć pełną analizę neurologiczną." }, void 0, false, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 207,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
        lineNumber: 205,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
      lineNumber: 179,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "rounded-3xl bg-zinc-950/95 border-2 border-emerald-500/30 p-4 sm:p-6 shadow-2xl space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(Brain, { className: "w-5 h-5 text-emerald-400" }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 215,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm sm:text-base font-black font-mono text-white uppercase", children: "WPŁYW POSZCZEGÓLNYCH CZĘSTOTLIWOŚCI NA MÓŻDŻEK (OD -100 DO +100 PUNKTÓW)" }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 216,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 214,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3 text-xs font-mono", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1 text-emerald-400", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-2.5 h-2.5 rounded-full bg-emerald-500" }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 222,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Strefa Dobrostanu (> 0)" }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 223,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 221,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1 text-rose-400", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-2.5 h-2.5 rounded-full bg-rose-500" }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 226,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Strefa Stresu / Dysfunkcji (< 0)" }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 227,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 225,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 220,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
        lineNumber: 213,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "w-full h-80 sm:h-96", children: /* @__PURE__ */ jsxDEV(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxDEV(
        ComposedChart,
        {
          data: chartData,
          onClick: (e) => {
            if (e && e.activePayload && e.activePayload.length > 0) {
              const clickedInfo = e.activePayload[0].payload.info;
              if (clickedInfo) setSelectedBand(clickedInfo);
            }
          },
          margin: { top: 20, right: 25, left: 0, bottom: 40 },
          children: [
            /* @__PURE__ */ jsxDEV(CartesianGrid, { strokeDasharray: "3 3", stroke: "#27272a" }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 245,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(
              XAxis,
              {
                dataKey: "name",
                stroke: "#71717a",
                tick: { fill: "#a1a1aa", fontSize: 10, fontFamily: "monospace" },
                interval: 0,
                angle: -25,
                textAnchor: "end",
                height: 55
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
                lineNumber: 246,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              YAxis,
              {
                domain: [-100, 100],
                stroke: "#71717a",
                tick: { fill: "#a1a1aa", fontSize: 10, fontFamily: "monospace" },
                label: {
                  value: "Wskaźnik Wpływu na Móżdżek [-100 do +100]",
                  angle: -90,
                  position: "insideLeft",
                  fill: "#71717a",
                  fontSize: 10
                }
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
                lineNumber: 255,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(ReferenceLine, { y: 0, stroke: "#52525b", strokeWidth: 1.5 }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 267,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(ReferenceLine, { y: 85, stroke: "#10b981", strokeDasharray: "3 3", label: { value: "PROG WYSOKIEJ KOHERENCJI (+85)", fill: "#10b981", fontSize: 9 } }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 268,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(ReferenceLine, { y: -70, stroke: "#f43f5e", strokeDasharray: "3 3", label: { value: "PROG PRZEWLEKŁEGO STRESU (-70)", fill: "#f43f5e", fontSize: 9 } }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 269,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(
              Tooltip,
              {
                contentStyle: {
                  backgroundColor: "#09090b",
                  borderColor: "#10b981",
                  borderRadius: "14px",
                  fontFamily: "monospace",
                  fontSize: "11px",
                  color: "#fff",
                  boxShadow: "0 0 25px rgba(16,185,129,0.3)"
                },
                formatter: (val, name, item) => {
                  const p = item.payload;
                  return [
                    `${val > 0 ? "+" : ""}${val} pkt (Wpływ: ${val > 0 ? "Pozytywny" : "Negatywny/Stresujący"})`,
                    `Pasmo: ${p.range}`
                  ];
                },
                labelFormatter: (label) => `Częstotliwość: ${label}`
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
                lineNumber: 271,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(Bar, { dataKey: "score", name: "Wskaźnik Móżdżkowy", radius: [6, 6, 0, 0], children: chartData.map((entry, index) => {
              let fillColor = "#10b981";
              if (entry.score < 0) {
                fillColor = "#f43f5e";
              } else if (entry.score >= 85) {
                fillColor = "#06b6d4";
              }
              if (selectedBand && selectedBand.bandId === entry.bandId) {
                fillColor = "#f59e0b";
              }
              return /* @__PURE__ */ jsxDEV(Cell, { fill: fillColor }, `cell-${index}`, false, {
                fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
                lineNumber: 302,
                columnNumber: 26
              }, this);
            }) }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 291,
              columnNumber: 15
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 235,
          columnNumber: 13
        },
        this
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
        lineNumber: 234,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
        lineNumber: 233,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between text-[11px] font-mono text-zinc-400 pt-2 border-t border-zinc-800/80 gap-2", children: [
        /* @__PURE__ */ jsxDEV("span", { children: "* Wskaźnik punktowy oparty na neurofizjologicznych badaniach koherencji komórek Purkinjego i odruchu VOR." }, void 0, false, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 310,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-300", children: engineState.antiPhaseHarmonicSuppressionActive ? "Włączone znoszenie przeciwfazą niweluje negatywne słupki do bezpiecznego poziomu bliskiego zeru." : "Wyłączone znoszenie ukazuje surową destrukcyjność harmonicznych sieci i PWM." }, void 0, false, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 311,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
        lineNumber: 309,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
      lineNumber: 212,
      columnNumber: 7
    }, this),
    selectedBand && /* @__PURE__ */ jsxDEV("div", { className: "rounded-3xl bg-zinc-950/95 border-2 border-zinc-800 p-5 sm:p-6 space-y-4 shadow-2xl", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: `w-10 h-10 rounded-xl flex items-center justify-center border font-bold text-sm ${selectedBand.cerebellarImpactScore >= 0 ? "bg-emerald-950/80 border-emerald-400 text-emerald-300" : "bg-rose-950/80 border-rose-500 text-rose-300"}`, children: [
            selectedBand.cerebellarImpactScore >= 0 ? "+" : "",
            selectedBand.cerebellarImpactScore
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 324,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h4", { className: "text-base font-bold text-white font-mono", children: selectedBand.name }, void 0, false, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 332,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-zinc-400 font-mono", children: [
              "Zakres częstotliwości: ",
              /* @__PURE__ */ jsxDEV("strong", { className: "text-cyan-300", children: selectedBand.frequencyRange }, void 0, false, {
                fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
                lineNumber: 333,
                columnNumber: 89
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
              lineNumber: 333,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 331,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 323,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { className: `px-3 py-1 rounded-full text-xs font-mono font-bold border ${selectedBand.cerebellarImpactScore >= 0 ? "bg-emerald-950 text-emerald-300 border-emerald-500/50" : "bg-rose-950 text-rose-300 border-rose-500/50"}`, children: selectedBand.cerebellarImpactScore >= 0 ? "🌿 WPŁYW POZYTYWNY" : "⚠️ ZAGROŻENIE DLA MÓŻDŻKU" }, void 0, false, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 338,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 337,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
        lineNumber: 322,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-2", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400 block uppercase font-bold text-[10px]", children: "Mechanizm Neuro-Fizjologiczny:" }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 350,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-zinc-200 leading-relaxed", children: selectedBand.physiologicalEffect }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 351,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 349,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-2", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400 block uppercase font-bold text-[10px]", children: "Docelowe Komórki i Struktury Móżdżku:" }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 355,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-cyan-300 font-semibold leading-relaxed", children: selectedBand.cerebellumCellTarget }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 356,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 354,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-2", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400 block uppercase font-bold text-[10px]", children: "Objawy Kliniczne lub Korzyści:" }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 360,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-zinc-200 leading-relaxed", children: selectedBand.symptomsOrBenefits }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 361,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 359,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-2", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400 block uppercase font-bold text-[10px]", children: "Zalecenie Ochronne / Inżynieryjne:" }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 365,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-amber-300 leading-relaxed font-semibold", children: selectedBand.recommendedAction }, void 0, false, {
            fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
            lineNumber: 366,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
          lineNumber: 364,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
        lineNumber: 348,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
      lineNumber: 321,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/CerebellumWaveWellbeingChart.tsx",
    lineNumber: 86,
    columnNumber: 5
  }, this);
};

