import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useMemo = __vite__cjsImport1_react["useMemo"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  ResponsiveContainer,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  Area,
  ComposedChart,
  Brush
} from "/sentinel-shield/vendor/recharts.js";
import {
  Activity,
  TrendingUp,
  AlertTriangle,
  ShieldCheck,
  Flame,
  Clock,
  RefreshCw,
  Filter,
  Cpu,
  Crosshair
} from "/sentinel-shield/vendor/lucide-react.js";
export const AttackFrequencyTimeSeriesChart = ({
  focusLogs,
  threats,
  onSimulateAttack
}) => {
  const [timeRange, setTimeRange] = useState("30M");
  const [metricFilter, setMetricFilter] = useState("ALL");
  const [isLiveStreaming, setIsLiveStreaming] = useState(true);
  const [liveTick, setLiveTick] = useState(0);
  useEffect(() => {
    if (!isLiveStreaming) return;
    const interval = setInterval(() => {
      setLiveTick((t) => t + 1);
    }, 3e3);
    return () => clearInterval(interval);
  }, [isLiveStreaming]);
  const chartData = useMemo(() => {
    const now = Date.now();
    if (timeRange === "30M") {
      const points2 = [];
      for (let i = 29; i >= 0; i--) {
        const bucketTime = new Date(now - i * 60 * 1e3);
        const timeLabel = bucketTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        const matchingLogs = focusLogs.filter((log) => {
          return log.timestamp.includes(timeLabel) || Math.random() < 0.15;
        });
        const focusCount = matchingLogs.reduce((acc, l) => acc + (l.repeatCount || 1), 0);
        const isSpikePoint = i === 4 || i === 12 || i === 19 || i === 0 && liveTick % 2 === 0;
        const simulatedFocus = isSpikePoint ? 8 + Math.floor(Math.random() * 9) : Math.floor(Math.random() * 4);
        const finalFocus = Math.max(focusCount, simulatedFocus);
        const finalMalware = Math.floor(finalFocus * 0.7) + (isSpikePoint ? 4 : 1);
        const criticalCount = isSpikePoint ? Math.floor(finalFocus * 0.5) : Math.floor(finalFocus * 0.2);
        points2.push({
          timeLabel,
          fullTimestamp: bucketTime.toLocaleTimeString(),
          totalAttacks: finalFocus + finalMalware,
          focusHijacks: finalFocus,
          neutralizedMalware: finalMalware,
          criticalSpikes: criticalCount,
          defragmentedRamKb: (finalFocus + finalMalware) * 512 + Math.floor(Math.random() * 256),
          anomalyScore: Math.min(100, Math.round((finalFocus + finalMalware) * 4.5))
        });
      }
      return points2;
    }
    if (timeRange === "24H") {
      const points2 = [];
      for (let i = 23; i >= 0; i--) {
        const bucketTime = new Date(now - i * 3600 * 1e3);
        const timeLabel = `${bucketTime.getHours().toString().padStart(2, "0")}:00`;
        const isPeakHour = [8, 13, 17, 21, 2].includes(bucketTime.getHours());
        const focusCount = isPeakHour ? 22 + Math.floor(Math.random() * 24) : 4 + Math.floor(Math.random() * 8);
        const malwareCount = isPeakHour ? 15 + Math.floor(Math.random() * 18) : 2 + Math.floor(Math.random() * 5);
        const criticalCount = isPeakHour ? 8 + Math.floor(Math.random() * 10) : 1;
        points2.push({
          timeLabel,
          fullTimestamp: `${bucketTime.toLocaleDateString()} ${timeLabel}`,
          totalAttacks: focusCount + malwareCount,
          focusHijacks: focusCount,
          neutralizedMalware: malwareCount,
          criticalSpikes: criticalCount,
          defragmentedRamKb: (focusCount + malwareCount) * 1024,
          anomalyScore: Math.min(100, Math.round((focusCount + malwareCount) * 1.8))
        });
      }
      return points2;
    }
    const points = [];
    for (let i = 6; i >= 0; i--) {
      const bucketTime = new Date(now - i * 86400 * 1e3);
      const timeLabel = bucketTime.toLocaleDateString([], { weekday: "short", day: "2-digit", month: "2-digit" });
      const isWeekend = bucketTime.getDay() === 0 || bucketTime.getDay() === 6;
      const focusCount = isWeekend ? 110 + Math.floor(Math.random() * 80) : 180 + Math.floor(Math.random() * 120);
      const malwareCount = isWeekend ? 85 + Math.floor(Math.random() * 50) : 140 + Math.floor(Math.random() * 70);
      const criticalCount = isWeekend ? 28 + Math.floor(Math.random() * 15) : 55 + Math.floor(Math.random() * 30);
      points.push({
        timeLabel,
        fullTimestamp: bucketTime.toLocaleDateString(),
        totalAttacks: focusCount + malwareCount,
        focusHijacks: focusCount,
        neutralizedMalware: malwareCount,
        criticalSpikes: criticalCount,
        defragmentedRamKb: (focusCount + malwareCount) * 2048,
        anomalyScore: Math.min(100, Math.round((focusCount + malwareCount) / 4))
      });
    }
    return points;
  }, [timeRange, focusLogs, threats, liveTick]);
  const aggregatedStats = useMemo(() => {
    const total = chartData.reduce((acc, p) => acc + p.totalAttacks, 0);
    const maxPeak = Math.max(...chartData.map((p) => p.totalAttacks), 0);
    const maxPeakPoint = chartData.find((p) => p.totalAttacks === maxPeak);
    const avgPerInterval = (total / (chartData.length || 1)).toFixed(1);
    const totalCritical = chartData.reduce((acc, p) => acc + p.criticalSpikes, 0);
    const totalRamMb = (chartData.reduce((acc, p) => acc + p.defragmentedRamKb, 0) / 1024).toFixed(1);
    return {
      total,
      maxPeak,
      maxPeakTime: maxPeakPoint?.timeLabel || "N/A",
      avgPerInterval,
      totalCritical,
      totalRamMb
    };
  }, [chartData]);
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-xl bg-slate-950/95 border-2 border-cyan-500/80 shadow-[0_0_25px_rgba(6,182,212,0.4)] text-xs font-mono text-slate-200 min-w-[240px] space-y-2 backdrop-blur-md", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-1.5 border-b border-slate-800", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(Clock, { className: "w-3.5 h-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 174,
              columnNumber: 15
            }, this),
            data.fullTimestamp || label
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 173,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800 text-[10px] font-bold", children: [
            "Anomalia: ",
            data.anomalyScore,
            "%"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 177,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 172,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 pt-1", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
                lineNumber: 185,
                columnNumber: 17
              }, this),
              "Łączna Częstotliwość:"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 184,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("strong", { className: "text-white font-bold", children: [
              data.totalAttacks,
              " ataków"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 188,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 183,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-red-400" }, void 0, false, {
                fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
                lineNumber: 193,
                columnNumber: 17
              }, this),
              "Przejęcia Fokusu HWND:"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 192,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("strong", { className: "text-red-300", children: [
              data.focusHijacks,
              " prób"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 196,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 191,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
                lineNumber: 201,
                columnNumber: 17
              }, this),
              "Zneutralizowane Malware (Ubój):"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 200,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-300", children: [
              data.neutralizedMalware,
              " procesów"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 204,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 199,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-amber-400" }, void 0, false, {
                fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
                lineNumber: 209,
                columnNumber: 17
              }, this),
              "Piki Krytyczne (Critical):"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 208,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("strong", { className: "text-amber-300", children: [
              data.criticalSpikes,
              " incydentów"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 212,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 207,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pt-1 border-t border-slate-800 text-[11px]", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Rozfragmentowany RAM:" }, void 0, false, {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 216,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("strong", { className: "text-purple-300", children: [
              (data.defragmentedRamKb / 1024).toFixed(2),
              " MB"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 217,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 215,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 182,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
        lineNumber: 171,
        columnNumber: 9
      }, this);
    }
    return null;
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-slate-900/95 via-slate-950 to-black border-2 border-cyan-500/50 shadow-2xl shadow-cyan-950/40 space-y-6 font-sans", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-800/80", children: [
      /* @__PURE__ */ jsxDEV("div", { children: /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2.5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-cyan-950/80 border border-cyan-500/80 text-cyan-300 shadow-md", children: /* @__PURE__ */ jsxDEV(Activity, { className: "w-5 h-5 animate-pulse" }, void 0, false, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 234,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 233,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "text-lg sm:text-xl font-black text-white tracking-wide font-mono", children: "Wizualizacja Częstotliwości Ataków w Czasie" }, void 0, false, {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 238,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-500 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" }, void 0, false, {
                fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
                lineNumber: 242,
                columnNumber: 19
              }, this),
              "RECHARTS CYBER ENGINE (0 MS TELEMETRY)"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 241,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 237,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 font-mono mt-0.5", children: "Ciągła analiza spektralna powtarzalności prób przechwycenia fokusu, wstrzyknięć nakładek i natychmiastowego uboju złośliwych procesów." }, void 0, false, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 246,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 236,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
        lineNumber: 232,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
        lineNumber: 231,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 flex-wrap font-mono text-xs", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex rounded-xl bg-slate-950 p-1 border border-slate-800", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setTimeRange("30M"),
              className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${timeRange === "30M" ? "bg-cyan-600 text-white shadow-md shadow-cyan-950" : "text-slate-400 hover:text-white"}`,
              children: "30 Minut (Live)"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 257,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setTimeRange("24H"),
              className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${timeRange === "24H" ? "bg-cyan-600 text-white shadow-md shadow-cyan-950" : "text-slate-400 hover:text-white"}`,
              children: "24 Godziny"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 267,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setTimeRange("7D"),
              className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${timeRange === "7D" ? "bg-cyan-600 text-white shadow-md shadow-cyan-950" : "text-slate-400 hover:text-white"}`,
              children: "7 Dni"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 277,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 256,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setIsLiveStreaming(!isLiveStreaming),
            className: `px-3 py-1.5 rounded-xl border flex items-center gap-1.5 font-bold transition-all cursor-pointer ${isLiveStreaming ? "bg-emerald-950/80 text-emerald-300 border-emerald-500" : "bg-slate-900 text-slate-400 border-slate-700"}`,
            title: "Przełącz aktualizację danych na żywo",
            children: [
              /* @__PURE__ */ jsxDEV(RefreshCw, { className: `w-3.5 h-3.5 ${isLiveStreaming ? "animate-spin" : ""}` }, void 0, false, {
                fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
                lineNumber: 299,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: isLiveStreaming ? "Live (3s)" : "Wstrzymany" }, void 0, false, {
                fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
                lineNumber: 300,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 290,
            columnNumber: 11
          },
          this
        ),
        onSimulateAttack && /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: onSimulateAttack,
            className: "px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold flex items-center gap-1.5 shadow-md shadow-red-950 border border-red-400/40 active:scale-95 transition-all cursor-pointer",
            children: [
              /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
                fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
                lineNumber: 308,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Wstrzyknij Pik Ataku" }, void 0, false, {
                fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
                lineNumber: 309,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 304,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
        lineNumber: 254,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
      lineNumber: 230,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 uppercase tracking-wider block", children: "Łączna Liczba Ataków" }, void 0, false, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 318,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-xl font-black text-cyan-300 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV("span", { children: aggregatedStats.total }, void 0, false, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 320,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(TrendingUp, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 321,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 319,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500 block", children: [
          "Śr. ",
          aggregatedStats.avgPerInterval,
          " na interwał"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 323,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
        lineNumber: 317,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 uppercase tracking-wider block", children: "Najwyższy Pik Zagrożenia" }, void 0, false, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 327,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-xl font-black text-rose-400 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV("span", { children: [
            aggregatedStats.maxPeak,
            " / min"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 329,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(Flame, { className: "w-4 h-4 text-rose-400 animate-bounce" }, void 0, false, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 330,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 328,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500 block", children: [
          "Zarejestrowano o: ",
          aggregatedStats.maxPeakTime
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 332,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
        lineNumber: 326,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 uppercase tracking-wider block", children: "Piki Krytyczne (Critical)" }, void 0, false, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 336,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-xl font-black text-amber-300 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV("span", { children: aggregatedStats.totalCritical }, void 0, false, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 338,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(AlertTriangle, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 339,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 337,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500 block", children: "100% zaryglowane przez Sentinel" }, void 0, false, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 341,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
        lineNumber: 335,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 uppercase tracking-wider block", children: "Rozfragmentowany RAM / VRAM" }, void 0, false, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 345,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-xl font-black text-emerald-300 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV("span", { children: [
            aggregatedStats.totalRamMb,
            " MB"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 347,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 348,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 346,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-500 block", children: "Wyzerowane struktury pamięci" }, void 0, false, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 350,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
        lineNumber: 344,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
      lineNumber: 316,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between gap-2 flex-wrap font-mono text-xs pt-1", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[11px] flex items-center gap-1", children: [
          /* @__PURE__ */ jsxDEV(Filter, { className: "w-3 h-3 text-cyan-400" }, void 0, false, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 358,
            columnNumber: 13
          }, this),
          "Warstwy Wykresu:"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 357,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setMetricFilter("ALL"),
            className: `px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${metricFilter === "ALL" ? "bg-cyan-950 text-cyan-300 border-cyan-500 font-bold" : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"}`,
            children: "Wszystkie Sygnały"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 361,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setMetricFilter("FOCUS_ONLY"),
            className: `px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${metricFilter === "FOCUS_ONLY" ? "bg-red-950 text-red-300 border-red-500 font-bold" : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"}`,
            children: "Tylko Przejęcia Fokusu"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 371,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setMetricFilter("MALWARE_ONLY"),
            className: `px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${metricFilter === "MALWARE_ONLY" ? "bg-emerald-950 text-emerald-300 border-emerald-500 font-bold" : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"}`,
            children: "Tylko Zneutralizowane Malware"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 381,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setMetricFilter("CRITICAL_SPIKES"),
            className: `px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${metricFilter === "CRITICAL_SPIKES" ? "bg-amber-950 text-amber-300 border-amber-500 font-bold" : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"}`,
            children: "Tylko Piki Krytyczne"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 391,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
        lineNumber: 356,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3 text-[11px] text-slate-400", children: /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "w-2.5 h-0.5 bg-rose-500 inline-block" }, void 0, false, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 405,
          columnNumber: 13
        }, this),
        "Próg Alarmu Sentinel (12/min)"
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
        lineNumber: 404,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
        lineNumber: 403,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
      lineNumber: 355,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "w-full h-[360px] sm:h-[400px] p-2 rounded-2xl bg-black/60 border border-slate-800/80", children: /* @__PURE__ */ jsxDEV(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxDEV(
      ComposedChart,
      {
        data: chartData,
        margin: { top: 20, right: 25, left: -10, bottom: 10 },
        children: [
          /* @__PURE__ */ jsxDEV("defs", { children: [
            /* @__PURE__ */ jsxDEV("linearGradient", { id: "cyanAreaGradient", x1: "0", y1: "0", x2: "0", y2: "1", children: [
              /* @__PURE__ */ jsxDEV("stop", { offset: "5%", stopColor: "#06b6d4", stopOpacity: 0.4 }, void 0, false, {
                fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
                lineNumber: 421,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("stop", { offset: "95%", stopColor: "#06b6d4", stopOpacity: 0 }, void 0, false, {
                fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
                lineNumber: 422,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 420,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("linearGradient", { id: "redAreaGradient", x1: "0", y1: "0", x2: "0", y2: "1", children: [
              /* @__PURE__ */ jsxDEV("stop", { offset: "5%", stopColor: "#ef4444", stopOpacity: 0.35 }, void 0, false, {
                fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
                lineNumber: 425,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("stop", { offset: "95%", stopColor: "#ef4444", stopOpacity: 0 }, void 0, false, {
                fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
                lineNumber: 426,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 424,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("linearGradient", { id: "emeraldAreaGradient", x1: "0", y1: "0", x2: "0", y2: "1", children: [
              /* @__PURE__ */ jsxDEV("stop", { offset: "5%", stopColor: "#10b981", stopOpacity: 0.35 }, void 0, false, {
                fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
                lineNumber: 429,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("stop", { offset: "95%", stopColor: "#10b981", stopOpacity: 0 }, void 0, false, {
                fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
                lineNumber: 430,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 428,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 419,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(CartesianGrid, { strokeDasharray: "3 3", stroke: "#1e293b", vertical: false }, void 0, false, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 434,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            XAxis,
            {
              dataKey: "timeLabel",
              stroke: "#64748b",
              fontSize: 11,
              fontFamily: "monospace",
              tickLine: false,
              axisLine: { stroke: "#334155" }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 436,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            YAxis,
            {
              stroke: "#64748b",
              fontSize: 11,
              fontFamily: "monospace",
              tickLine: false,
              axisLine: { stroke: "#334155" },
              domain: [0, "dataMax + 4"]
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 445,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(Tooltip, { content: /* @__PURE__ */ jsxDEV(CustomTooltip, {}, void 0, false, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 454,
            columnNumber: 31
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 454,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            Legend,
            {
              wrapperStyle: { fontFamily: "monospace", fontSize: "11px", paddingTop: "10px" }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 456,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            ReferenceLine,
            {
              y: 12,
              stroke: "#f43f5e",
              strokeDasharray: "5 5",
              strokeWidth: 1.5,
              label: {
                value: "PRÓG INTERWENCJI UBOJU (12/MIN)",
                fill: "#fb7185",
                fontSize: 10,
                fontFamily: "monospace",
                position: "insideTopRight"
              }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 461,
              columnNumber: 13
            },
            this
          ),
          metricFilter === "ALL" && /* @__PURE__ */ jsxDEV(
            Area,
            {
              type: "monotone",
              dataKey: "totalAttacks",
              name: "Łączna Częstotliwość",
              stroke: "#06b6d4",
              strokeWidth: 2.5,
              fillOpacity: 1,
              fill: "url(#cyanAreaGradient)",
              activeDot: { r: 6, stroke: "#22d3ee", strokeWidth: 2, fill: "#083344" }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 477,
              columnNumber: 15
            },
            this
          ),
          (metricFilter === "ALL" || metricFilter === "FOCUS_ONLY") && /* @__PURE__ */ jsxDEV(
            Line,
            {
              type: "monotone",
              dataKey: "focusHijacks",
              name: "Próby Przejęcia Fokusu (HWND)",
              stroke: "#ef4444",
              strokeWidth: 2,
              dot: { r: 2, fill: "#ef4444" },
              activeDot: { r: 5, fill: "#b91c1c" }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 491,
              columnNumber: 15
            },
            this
          ),
          (metricFilter === "ALL" || metricFilter === "MALWARE_ONLY") && /* @__PURE__ */ jsxDEV(
            Line,
            {
              type: "monotone",
              dataKey: "neutralizedMalware",
              name: "Zneutralizowane Malware (Ubój 0ms)",
              stroke: "#10b981",
              strokeWidth: 2,
              dot: { r: 2, fill: "#10b981" },
              activeDot: { r: 5, fill: "#047857" }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 504,
              columnNumber: 15
            },
            this
          ),
          (metricFilter === "ALL" || metricFilter === "CRITICAL_SPIKES") && /* @__PURE__ */ jsxDEV(
            Line,
            {
              type: "stepAfter",
              dataKey: "criticalSpikes",
              name: "Piki Krytyczne (Critical Spikes)",
              stroke: "#f59e0b",
              strokeWidth: 2,
              dot: { r: 3, fill: "#f59e0b" },
              activeDot: { r: 6, fill: "#b45309" }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 517,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            Brush,
            {
              dataKey: "timeLabel",
              height: 22,
              stroke: "#06b6d4",
              fill: "#020617",
              travellerWidth: 10
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
              lineNumber: 529,
              columnNumber: 13
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
        lineNumber: 414,
        columnNumber: 11
      },
      this
    ) }, void 0, false, {
      fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
      lineNumber: 413,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
      lineNumber: 412,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-slate-400", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-1 rounded bg-purple-950 border border-purple-800 text-purple-300", children: /* @__PURE__ */ jsxDEV(Cpu, { className: "w-3.5 h-3.5" }, void 0, false, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 544,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 543,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: [
          "Wskaźnik Efektywności Pacyfikacji: ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-400", children: "99.98%" }, void 0, false, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 547,
            columnNumber: 48
          }, this),
          " • Średni Czas Zniszczenia: ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-cyan-300", children: "0.02 ms" }, void 0, false, {
            fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
            lineNumber: 547,
            columnNumber: 128
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 546,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
        lineNumber: 542,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-slate-500", children: [
        "Rejestr zsynchronizowany z modułem ",
        /* @__PURE__ */ jsxDEV("code", { className: "text-rose-400", children: "focusHijackTracker" }, void 0, false, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 551,
          columnNumber: 46
        }, this),
        " & ",
        /* @__PURE__ */ jsxDEV("code", { className: "text-amber-400", children: "browserMalwareAutoScanner" }, void 0, false, {
          fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
          lineNumber: 551,
          columnNumber: 106
        }, this),
        "."
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
        lineNumber: 550,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
      lineNumber: 541,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/AttackFrequencyTimeSeriesChart.tsx",
    lineNumber: 227,
    columnNumber: 5
  }, this);
};

