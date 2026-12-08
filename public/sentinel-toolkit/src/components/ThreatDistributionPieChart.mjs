import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useEffect = __vite__cjsImport1_react["useEffect"]; const useRef = __vite__cjsImport1_react["useRef"]; const useState = __vite__cjsImport1_react["useState"]; const useMemo = __vite__cjsImport1_react["useMemo"];
import * as d3 from "/sentinel-toolkit/vendor/d3.js";
import {
  PieChart as PieIcon,
  RefreshCw
} from "/sentinel-toolkit/vendor/lucide-react.js";
const DEFAULT_THREAT_CATEGORIES = [
  {
    id: "flutter_overlay",
    label: "Flutter Overlay & Screen Hijackers",
    shortLabel: "Flutter Overlay",
    count: 142,
    color: "#8b5cf6",
    // purple-500
    glowColor: "rgba(139, 92, 246, 0.4)",
    primaryVector: "bitsdojo_window / window_manager z wymuszeniem HWND_TOPMOST i blokadą Alt+Tab",
    neutralizationMethod: "NtSuspendProcess -> Zdjęcie HWND_TOPMOST -> Nadpisanie nagłówka PE zerami",
    typicalApis: ["SetWindowPos(HWND_TOPMOST)", "window_manager.setPreventClose", "SetForegroundWindow"],
    severity: "CRITICAL"
  },
  {
    id: "keyboard_hook",
    label: "Hook Klawiatury & Focus Stealers",
    shortLabel: "Hook Klawiatury",
    count: 118,
    color: "#06b6d4",
    // cyan-500
    glowColor: "rgba(6, 182, 212, 0.4)",
    primaryVector: "Globalny WH_KEYBOARD_LL blokujący ESC, WIN, TAB i rejestrujący znaki",
    neutralizationMethod: "UnhookWindowsHookEx -> Zwolnienie procedury hooka z pamięci -> Ubój wątku",
    typicalApis: ["SetWindowsHookExW(WH_KEYBOARD_LL)", "CallNextHookEx", "GetAsyncKeyState"],
    severity: "HIGH"
  },
  {
    id: "mbr_wiper",
    label: "Destrukcyjne procesy MBR & Disk Wiper",
    shortLabel: "Procesy MBR / Wiper",
    count: 86,
    color: "#ef4444",
    // red-500
    glowColor: "rgba(239, 68, 68, 0.4)",
    primaryVector: "Bezpośredni zapis do \\\\.\\PhysicalDrive0 i zerowanie tablicy partycji GPT/MBR",
    neutralizationMethod: "Odebranie SeLoadDriverPrivilege -> Zwolnienie FSCTL_LOCK_VOLUME -> Twardy SIGKILL",
    typicalApis: ["CreateFileW(PhysicalDrive0)", "DeviceIoControl(FSCTL_LOCK)", "NtRaiseHardError"],
    severity: "EXTREME"
  },
  {
    id: "layered_stealer",
    label: "Infostealer & Przezroczyste Okna WS_EX_LAYERED",
    shortLabel: "WS_EX_LAYERED Spy",
    count: 94,
    color: "#f59e0b",
    // amber-500
    glowColor: "rgba(245, 158, 11, 0.4)",
    primaryVector: "Przezroczysta nakładka z WS_EX_TRANSPARENT kradnąca kliknięcia i dane formularzy",
    neutralizationMethod: "Zresetowanie socketów C2 (MIB_TCP_STATE_DELETE) -> Blokada rejestru IFEO",
    typicalApis: ["SetWindowLongPtr(WS_EX_LAYERED)", "VirtualAllocEx", "SetClipboardData"],
    severity: "HIGH"
  },
  {
    id: "ransom_locker",
    label: "Ransomware & Niszczyciele Kopii Cieniowych VSS",
    shortLabel: "Ransomware / VSS",
    count: 73,
    color: "#ec4899",
    // pink-500
    glowColor: "rgba(236, 72, 153, 0.4)",
    primaryVector: "Asynchroniczne szyfrowanie ChaCha20 + vssadmin delete shadows /all /quiet",
    neutralizationMethod: "Wielowątkowe zamrożenie NtSuspendProcess -> Ochrona wolumenów VSS -> Odblokowanie taskmgr",
    typicalApis: ["OpenSCManagerW", "vssadmin.exe delete shadows", "CryptGenRandom"],
    severity: "CRITICAL"
  },
  {
    id: "memory_injection",
    label: "Iniekcje Pamięci & APC / Ghost Threads",
    shortLabel: "Ghost Memory APC",
    count: 65,
    color: "#10b981",
    // emerald-500
    glowColor: "rgba(16, 185, 129, 0.4)",
    primaryVector: "Wstrzykiwanie shellcode do explorer.exe za pomocą QueueUserAPC i Process Hollowing",
    neutralizationMethod: "NtUnmapViewOfSection -> Zwolnienie VirtualFreeEx -> Zrzucenie wątku potomnego",
    typicalApis: ["QueueUserAPC", "NtCreateSection", "WriteProcessMemory"],
    severity: "HIGH"
  }
];
export const ThreatDistributionPieChart = ({
  onSelectCategory,
  additionalTargetThreat
}) => {
  const svgRef = useRef(null);
  const containerRef = useRef(null);
  const [categories, setCategories] = useState(DEFAULT_THREAT_CATEGORIES);
  const [selectedCategoryId, setSelectedCategoryId] = useState("flutter_overlay");
  const [hoveredCategoryId, setHoveredCategoryId] = useState(null);
  const [chartMode, setChartMode] = useState("donut");
  const [filterSeverity, setFilterSeverity] = useState("ALL");
  const filteredData = useMemo(() => {
    let list = categories;
    if (filterSeverity !== "ALL") {
      list = list.filter((item) => item.severity === filterSeverity);
    }
    const total = list.reduce((sum, item) => sum + item.count, 0);
    return list.map((item) => ({
      ...item,
      percentage: total > 0 ? item.count / total * 100 : 0
    }));
  }, [categories, filterSeverity]);
  const totalThreatsCount = useMemo(() => {
    return filteredData.reduce((acc, curr) => acc + curr.count, 0);
  }, [filteredData]);
  const activeCategory = useMemo(() => {
    const targetId = hoveredCategoryId || selectedCategoryId;
    return filteredData.find((c) => c.id === targetId) || filteredData[0] || null;
  }, [hoveredCategoryId, selectedCategoryId, filteredData]);
  const handleSimulateNeutralization = () => {
    const availableIds = ["flutter_overlay", "keyboard_hook", "mbr_wiper", "layered_stealer", "ransom_locker", "memory_injection"];
    const randomId = availableIds[Math.floor(Math.random() * availableIds.length)];
    const increment = Math.floor(Math.random() * 8) + 3;
    setCategories((prev) => prev.map((item) => {
      if (item.id === randomId) {
        return { ...item, count: item.count + increment };
      }
      return item;
    }));
    setSelectedCategoryId(randomId);
  };
  const handleResetData = () => {
    setCategories(DEFAULT_THREAT_CATEGORIES);
  };
  useEffect(() => {
    if (!svgRef.current || filteredData.length === 0) return;
    const width = 360;
    const height = 360;
    const radius = Math.min(width, height) / 2;
    const innerRadius = chartMode === "donut" ? radius * 0.58 : 0;
    const hoverOuterRadius = radius - 6;
    const baseOuterRadius = radius - 16;
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();
    const g = svg.attr("viewBox", `0 0 ${width} ${height}`).attr("width", "100%").attr("height", "100%").append("g").attr("transform", `translate(${width / 2}, ${height / 2})`);
    const pie = d3.pie().value((d) => d.count).sort(null).padAngle(0.025);
    const arcGenerator = d3.arc().innerRadius(innerRadius).outerRadius((d) => {
      const isHovered = d.data.id === (hoveredCategoryId || selectedCategoryId);
      return isHovered ? hoverOuterRadius : baseOuterRadius;
    }).cornerRadius(4);
    const outlineArc = d3.arc().innerRadius(innerRadius > 0 ? innerRadius - 3 : 0).outerRadius(baseOuterRadius + 3).cornerRadius(4);
    const pieData = pie(filteredData);
    const defs = svg.append("defs");
    filteredData.forEach((d) => {
      const filter = defs.append("filter").attr("id", `glow-${d.id}`).attr("x", "-50%").attr("y", "-50%").attr("width", "200%").attr("height", "200%");
      filter.append("feGaussianBlur").attr("stdDeviation", "4").attr("result", "coloredBlur");
      const feMerge = filter.append("feMerge");
      feMerge.append("feMergeNode").attr("in", "coloredBlur");
      feMerge.append("feMergeNode").attr("in", "SourceGraphic");
    });
    g.append("circle").attr("r", baseOuterRadius + 10).attr("fill", "none").attr("stroke", "#334155").attr("stroke-width", 1).attr("stroke-dasharray", "4 4").attr("opacity", 0.5);
    const sliceGroups = g.selectAll(".arc").data(pieData).enter().append("g").attr("class", "arc").style("cursor", "pointer");
    sliceGroups.append("path").attr("d", arcGenerator).attr("fill", (d) => d.data.color).attr("stroke", "#0f172a").attr("stroke-width", 2.5).attr("opacity", (d) => {
      const isTarget = d.data.id === (hoveredCategoryId || selectedCategoryId);
      if (hoveredCategoryId || selectedCategoryId) {
        return isTarget ? 1 : 0.65;
      }
      return 0.9;
    }).style("filter", (d) => {
      const isTarget = d.data.id === (hoveredCategoryId || selectedCategoryId);
      return isTarget ? `url(#glow-${d.data.id})` : "none";
    }).on("mouseenter", function(event, d) {
      setHoveredCategoryId(d.data.id);
      d3.select(this).transition().duration(180).attr("opacity", 1).attr(
        "d",
        d3.arc().innerRadius(innerRadius).outerRadius(hoverOuterRadius).cornerRadius(4)
      );
    }).on("mouseleave", function() {
      setHoveredCategoryId(null);
    }).on("click", function(event, d) {
      setSelectedCategoryId(d.data.id);
      if (onSelectCategory) {
        onSelectCategory(d.data);
      }
    });
    sliceGroups.append("text").attr("transform", (d) => {
      const [x, y] = arcGenerator.centroid(d);
      return `translate(${x}, ${y})`;
    }).attr("text-anchor", "middle").attr("dy", ".35em").attr("font-size", "10px").attr("font-family", "ui-monospace, monospace").attr("font-weight", "bold").attr("fill", "#ffffff").attr("pointer-events", "none").text((d) => {
      const pct = d.data.percentage || 0;
      return pct >= 8 ? `${pct.toFixed(0)}%` : "";
    });
    if (chartMode === "donut" && activeCategory) {
      const centerG = g.append("g").attr("class", "center-info").attr("pointer-events", "none");
      centerG.append("text").attr("text-anchor", "middle").attr("dy", "-18px").attr("font-size", "10px").attr("font-family", "ui-monospace, monospace").attr("fill", "#94a3b8").text("UDZIAŁ KATEGORII");
      centerG.append("text").attr("text-anchor", "middle").attr("dy", "6px").attr("font-size", "20px").attr("font-family", "ui-monospace, monospace").attr("font-weight", "900").attr("fill", activeCategory.color).text(`${(activeCategory.percentage || 0).toFixed(1)}%`);
      centerG.append("text").attr("text-anchor", "middle").attr("dy", "24px").attr("font-size", "11px").attr("font-family", "ui-sans-serif, system-ui").attr("font-weight", "bold").attr("fill", "#f8fafc").text(`${activeCategory.count} zneutralizowanych`);
    }
  }, [filteredData, chartMode, hoveredCategoryId, selectedCategoryId, activeCategory, onSelectCategory]);
  return /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-2xl bg-slate-900/90 border border-purple-900/60 shadow-2xl relative overflow-hidden backdrop-blur-sm", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-800", children: [
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "p-1.5 rounded-lg bg-purple-600/20 border border-purple-500/40 text-purple-300", children: /* @__PURE__ */ jsxDEV(PieIcon, { className: "w-4 h-4 text-purple-400" }, void 0, false, {
            fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
            lineNumber: 339,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
            lineNumber: 338,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-bold text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Rozkład Zneutralizowanych Zagrożeń" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
              lineNumber: 342,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-700/60", children: "d3.js Engine" }, void 0, false, {
              fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
              lineNumber: 343,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
            lineNumber: 341,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
          lineNumber: 337,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-1", children: [
          "Dynamiczna analiza kryminalistyczna proporcji ataków i wektorów w pamięci RAM. Łącznie zutylizowano: ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-purple-300 font-mono", children: [
            totalThreatsCount,
            " procesów"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
            lineNumber: 349,
            columnNumber: 114
          }, this),
          "."
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
          lineNumber: 348,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
        lineNumber: 336,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs font-mono", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setChartMode("donut"),
              className: `px-2 py-0.5 rounded transition-colors cursor-pointer ${chartMode === "donut" ? "bg-purple-600 text-white font-bold" : "text-slate-400 hover:text-white"}`,
              children: "Donut"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
              lineNumber: 357,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setChartMode("solid"),
              className: `px-2 py-0.5 rounded transition-colors cursor-pointer ${chartMode === "solid" ? "bg-purple-600 text-white font-bold" : "text-slate-400 hover:text-white"}`,
              children: "Pełne Koło"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
              lineNumber: 365,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
          lineNumber: 356,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          "select",
          {
            value: filterSeverity,
            onChange: (e) => setFilterSeverity(e.target.value),
            className: "px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 focus:outline-none focus:border-purple-500",
            children: [
              /* @__PURE__ */ jsxDEV("option", { value: "ALL", children: "Wszystkie Poziomy" }, void 0, false, {
                fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                lineNumber: 381,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "CRITICAL", children: "Tylko CRITICAL" }, void 0, false, {
                fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                lineNumber: 382,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("option", { value: "EXTREME", children: "Tylko EXTREME" }, void 0, false, {
                fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                lineNumber: 383,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
            lineNumber: 376,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleSimulateNeutralization,
            className: "px-2.5 py-1 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow transition-all cursor-pointer",
            title: "Zarejestruj nowo zneutralizowane zagrożenie w bazie",
            children: [
              /* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-3 h-3 animate-spin", style: { animationDuration: "6s" } }, void 0, false, {
                fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                lineNumber: 392,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "+ Rejestruj Ubój" }, void 0, false, {
                fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                lineNumber: 393,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
            lineNumber: 387,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
        lineNumber: 354,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
      lineNumber: 335,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5 mt-4 items-center", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-5 flex flex-col items-center justify-center p-2 relative", children: [
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            ref: containerRef,
            className: "w-full max-w-[340px] aspect-square relative flex items-center justify-center",
            children: /* @__PURE__ */ jsxDEV(
              "svg",
              {
                ref: svgRef,
                className: "w-full h-full drop-shadow-[0_10px_25px_rgba(0,0,0,0.6)]"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                lineNumber: 406,
                columnNumber: 13
              },
              this
            )
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
            lineNumber: 402,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono text-slate-400 mt-2 flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-pulse" }, void 0, false, {
            fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
            lineNumber: 412,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Interaktywny wykres: kliknij lub najedź na wycinek" }, void 0, false, {
            fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
            lineNumber: 413,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
          lineNumber: 411,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
        lineNumber: 401,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-7 space-y-4", children: [
        activeCategory && /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: "p-3.5 rounded-xl border transition-all",
            style: {
              backgroundColor: "rgba(15, 23, 42, 0.85)",
              borderColor: activeCategory.color,
              boxShadow: `0 0 20px ${activeCategory.glowColor}`
            },
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between gap-2 pb-2 border-b border-slate-800", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxDEV(
                    "span",
                    {
                      className: "w-3 h-3 rounded-full flex-shrink-0",
                      style: { backgroundColor: activeCategory.color }
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                      lineNumber: 431,
                      columnNumber: 19
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-black text-white", children: activeCategory.label }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                    lineNumber: 435,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                  lineNumber: 430,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-900 border border-slate-700 text-slate-300", children: [
                    activeCategory.count,
                    " incydentów"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                    lineNumber: 440,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV(
                    "span",
                    {
                      className: "px-2 py-0.5 rounded text-[10px] font-mono font-black text-white",
                      style: { backgroundColor: activeCategory.color },
                      children: [
                        (activeCategory.percentage || 0).toFixed(1),
                        "%"
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                      lineNumber: 443,
                      columnNumber: 19
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                  lineNumber: 439,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                lineNumber: 429,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "mt-2.5 space-y-1.5 text-xs", children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 font-mono text-[11px]", children: "Wektor Agresji: " }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                    lineNumber: 454,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-200", children: activeCategory.primaryVector }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                    lineNumber: 455,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                  lineNumber: 453,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-mono text-[11px]", children: "Metoda Uboju: " }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                    lineNumber: 458,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-200", children: activeCategory.neutralizationMethod }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                    lineNumber: 459,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                  lineNumber: 457,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 flex-wrap pt-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 font-mono text-[11px]", children: "Nadużywane API:" }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                    lineNumber: 462,
                    columnNumber: 19
                  }, this),
                  activeCategory.typicalApis.map((api, idx) => /* @__PURE__ */ jsxDEV(
                    "span",
                    {
                      className: "px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 font-mono text-[10px] text-cyan-300",
                      children: api
                    },
                    idx,
                    false,
                    {
                      fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                      lineNumber: 464,
                      columnNumber: 21
                    },
                    this
                  ))
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                  lineNumber: 461,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                lineNumber: 452,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
            lineNumber: 421,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 max-h-56 overflow-y-auto pr-1", children: filteredData.map((item) => {
          const isSelected = item.id === (hoveredCategoryId || selectedCategoryId);
          return /* @__PURE__ */ jsxDEV(
            "div",
            {
              onClick: () => {
                setSelectedCategoryId(item.id);
                if (onSelectCategory) onSelectCategory(item);
              },
              onMouseEnter: () => setHoveredCategoryId(item.id),
              onMouseLeave: () => setHoveredCategoryId(null),
              className: `p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 text-xs ${isSelected ? "bg-slate-800/90 border-slate-600 shadow-md scale-[1.01]" : "bg-slate-950/60 hover:bg-slate-800/50 border-slate-800/80 text-slate-400"}`,
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                  /* @__PURE__ */ jsxDEV(
                    "span",
                    {
                      className: "w-2.5 h-2.5 rounded-full flex-shrink-0",
                      style: { backgroundColor: item.color }
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                      lineNumber: 496,
                      columnNumber: 21
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-slate-200 truncate", children: item.shortLabel }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                    lineNumber: 500,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                  lineNumber: 495,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "w-16 h-1.5 bg-slate-900 rounded-full overflow-hidden hidden sm:block", children: /* @__PURE__ */ jsxDEV(
                    "div",
                    {
                      className: "h-full rounded-full transition-all duration-500",
                      style: {
                        width: `${item.percentage || 0}%`,
                        backgroundColor: item.color
                      }
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                      lineNumber: 508,
                      columnNumber: 23
                    },
                    this
                  ) }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                    lineNumber: 507,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-slate-400 text-[11px]", children: item.count }, void 0, false, {
                    fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                    lineNumber: 517,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV(
                    "span",
                    {
                      className: "font-mono font-bold text-[11px] w-12 text-right",
                      style: { color: item.color },
                      children: [
                        (item.percentage || 0).toFixed(1),
                        "%"
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                      lineNumber: 520,
                      columnNumber: 21
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
                  lineNumber: 505,
                  columnNumber: 19
                }, this)
              ]
            },
            item.id,
            true,
            {
              fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
              lineNumber: 481,
              columnNumber: 17
            },
            this
          );
        }) }, void 0, false, {
          fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
          lineNumber: 477,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "pt-2 flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-slate-800/80", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "Algorytm: d3.pie() + d3.arc() + SVG Filters" }, void 0, false, {
            fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
            lineNumber: 534,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleResetData,
              className: "text-slate-400 hover:text-white transition-colors cursor-pointer",
              children: "Resetuj Statystyki"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
              lineNumber: 535,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
          lineNumber: 533,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
        lineNumber: 418,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
      lineNumber: 399,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ThreatDistributionPieChart.tsx",
    lineNumber: 333,
    columnNumber: 5
  }, this);
};

