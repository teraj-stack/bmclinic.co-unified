import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import { Lock, AlertTriangle } from "/sentinel-shield/vendor/lucide-react.js";
export const TitaniumToggleSwitch = ({
  label,
  sublabel,
  code = "SW-TITAN-884",
  checked,
  onChange,
  hasSafetyCover = false,
  dangerLevel = "NORMAL",
  disabled = false
}) => {
  const [isCoverLifted, setIsCoverLifted] = useState(!hasSafetyCover);
  const handleToggle = () => {
    if (disabled) return;
    if (hasSafetyCover && !isCoverLifted) {
      setIsCoverLifted(true);
      return;
    }
    onChange(!checked);
  };
  const handleCoverClick = (e) => {
    e.stopPropagation();
    setIsCoverLifted((prev) => !prev);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between p-3 rounded-2xl titanium-steel-surface border border-slate-600/60 shadow-xl relative select-none", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "absolute top-1.5 left-1.5 milspec-rivet" }, void 0, false, {
      fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
      lineNumber: 44,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "absolute top-1.5 right-1.5 milspec-rivet" }, void 0, false, {
      fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
      lineNumber: 45,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-1.5 left-1.5 milspec-rivet" }, void 0, false, {
      fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
      lineNumber: 46,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-1.5 right-1.5 milspec-rivet" }, void 0, false, {
      fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
      lineNumber: 47,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "pl-3.5 pr-2", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-[9px] text-slate-400 uppercase tracking-widest bg-slate-900/80 px-1.5 py-0.5 rounded border border-slate-700/80", children: code }, void 0, false, {
          fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
          lineNumber: 52,
          columnNumber: 11
        }, this),
        dangerLevel === "CRITICAL" && /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-[9px] text-red-400 font-bold px-1 rounded bg-red-950/80 border border-red-700/60 flex items-center gap-0.5", children: [
          /* @__PURE__ */ jsxDEV(AlertTriangle, { className: "w-2.5 h-2.5" }, void 0, false, {
            fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
            lineNumber: 57,
            columnNumber: 15
          }, this),
          " ORDNANCE"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
          lineNumber: 56,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
        lineNumber: 51,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("h4", { className: "font-mono font-bold text-xs sm:text-sm text-slate-100 tracking-wide mt-1", children: label }, void 0, false, {
        fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
        lineNumber: 61,
        columnNumber: 9
      }, this),
      sublabel && /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-400 font-sans mt-0.5", children: sublabel }, void 0, false, {
        fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
        lineNumber: 65,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
      lineNumber: 50,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3 pr-2", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col items-center gap-1", children: [
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: `w-3.5 h-3.5 rounded-full border transition-all duration-200 ${checked ? dangerLevel === "CRITICAL" ? "bg-red-500 border-red-300 shadow-[0_0_10px_#ef4444]" : "bg-emerald-400 border-emerald-200 shadow-[0_0_10px_#10b981]" : "bg-zinc-800 border-zinc-600"}`
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
            lineNumber: 75,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-[8px] text-slate-400", children: checked ? "ARMED" : "SAFE" }, void 0, false, {
          fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
          lineNumber: 84,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
        lineNumber: 74,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "relative", children: [
        hasSafetyCover && /* @__PURE__ */ jsxDEV(
          "div",
          {
            onClick: handleCoverClick,
            className: `absolute -top-3.5 -left-3 z-30 w-14 h-16 rounded-md cursor-pointer transition-transform duration-300 origin-top shadow-2xl ${isCoverLifted ? "-rotate-85 translate-y-[-6px] scale-90 opacity-90" : "rotate-0 opacity-100"}`,
            title: isCoverLifted ? "Kliknij, aby zamknąć osłonę bezpieczeństwa" : "PODNIEŚ OSŁONĘ BEZPIECZEŃSTWA (LIFT COVER)",
            children: /* @__PURE__ */ jsxDEV("div", { className: `w-full h-full rounded border-2 p-1 flex flex-col items-center justify-between shadow-inner ${dangerLevel === "CRITICAL" ? "milspec-hazard-stripes-danger border-red-500" : "milspec-hazard-stripes border-amber-500"}`, children: [
              /* @__PURE__ */ jsxDEV("div", { className: "bg-black/90 px-1 py-0.5 rounded text-[7px] font-mono font-bold text-yellow-300 tracking-tight", children: isCoverLifted ? "LIFTED" : "ARM GUARD" }, void 0, false, {
                fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
                lineNumber: 105,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(Lock, { className: "w-3.5 h-3.5 text-white drop-shadow" }, void 0, false, {
                fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
                lineNumber: 108,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "bg-black/90 px-1 py-0.5 rounded text-[6px] font-mono text-slate-300", children: "STANAG-4569" }, void 0, false, {
                fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
                lineNumber: 109,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
              lineNumber: 102,
              columnNumber: 15
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
            lineNumber: 93,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            onClick: handleToggle,
            className: "w-10 h-16 rounded-xl titanium-switch-socket flex flex-col items-center justify-between p-1.5 cursor-pointer transition-all hover:border-slate-400 relative",
            children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[8px] font-mono font-bold text-slate-400 tracking-tighter", children: "|" }, void 0, false, {
                fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
                lineNumber: 122,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV(
                "div",
                {
                  className: `w-4 h-9 rounded-full titanium-switch-lever transition-all duration-200 transform relative ${checked ? "-translate-y-1 rotate-[-12deg]" : "translate-y-1 rotate-[12deg]"}`,
                  children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "absolute top-1 inset-x-0.5 h-1 border-t border-b border-black/50" }, void 0, false, {
                      fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
                      lineNumber: 131,
                      columnNumber: 15
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "absolute top-3 inset-x-0.5 h-1 border-t border-b border-black/50" }, void 0, false, {
                      fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
                      lineNumber: 132,
                      columnNumber: 15
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-1.5 inset-x-0.5 h-1.5 rounded-full bg-slate-300 shadow-[inset_0_1px_1px_#fff]" }, void 0, false, {
                      fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
                      lineNumber: 133,
                      columnNumber: 15
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
                  lineNumber: 125,
                  columnNumber: 13
                },
                this
              ),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[8px] font-mono font-bold text-slate-500 tracking-tighter", children: "O" }, void 0, false, {
                fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
                lineNumber: 136,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
            lineNumber: 117,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
        lineNumber: 90,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
      lineNumber: 72,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/TitaniumMilitarySwitch.tsx",
    lineNumber: 42,
    columnNumber: 5
  }, this);
};

