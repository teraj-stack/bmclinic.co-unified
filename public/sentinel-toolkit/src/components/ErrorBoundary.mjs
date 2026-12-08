import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const React = __vite__cjsImport1_react.__esModule ? __vite__cjsImport1_react.default : __vite__cjsImport1_react;
import { RefreshCw, Wrench, Terminal, AlertOctagon } from "/sentinel-toolkit/vendor/lucide-react.js";
import { selfHealingEngine } from "/sentinel-toolkit/src/utils/selfRepairSystem.mjs";
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.handleInstantRepair = async () => {
      this.setState({ isSelfHealing: true });
      try {
        await selfHealingEngine.performFullSelfRepair();
        setTimeout(() => {
          this.setState({
            hasError: false,
            error: null,
            errorInfo: null,
            isSelfHealing: false,
            repairedSuccessfully: true
          });
          if (this.props.onReset) {
            this.props.onReset();
          }
        }, 600);
      } catch {
        this.setState({ isSelfHealing: false });
      }
    };
    this.handleHardReset = () => {
      try {
        window.localStorage.clear();
        window.sessionStorage.clear();
        window.location.reload();
      } catch {
        window.location.reload();
      }
    };
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      isSelfHealing: false,
      repairedSuccessfully: false
    };
  }
  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error,
      errorInfo: null,
      isSelfHealing: false,
      repairedSuccessfully: false
    };
  }
  componentDidCatch(error, errorInfo) {
    console.error(`[Sentinel Protective Barrier] Intercepted crash in "${this.props.moduleName || "App Module"}":`, error, errorInfo);
    selfHealingEngine.addAuditLog(
      "PRZECHWYCENIE BŁĘDU MODUŁU (ERROR BOUNDARY)",
      this.props.moduleName || "Unassigned Module",
      "REVERTED",
      `Wyjątek: ${error.message || "Nieznany błąd wykonania"}`
    );
    this.setState({ errorInfo });
  }
  render() {
    if (this.state.hasError) {
      return /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-2xl bg-gradient-to-b from-red-950/80 via-slate-900 to-slate-950 border-2 border-red-600/50 shadow-2xl text-slate-100 max-w-4xl mx-auto my-8 font-sans", children: /* @__PURE__ */ jsxDEV("div", { className: "flex items-start space-x-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-red-600/20 rounded-xl border border-red-500/40 text-red-400", children: /* @__PURE__ */ jsxDEV(AlertOctagon, { className: "w-8 h-8 animate-pulse" }, void 0, false, {
          fileName: "/app/applet/src/components/ErrorBoundary.tsx",
          lineNumber: 90,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/ErrorBoundary.tsx",
          lineNumber: 89,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono font-bold px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-800", children: "BARIERA OCHRONNA SENTINEL: AKTYWNA" }, void 0, false, {
              fileName: "/app/applet/src/components/ErrorBoundary.tsx",
              lineNumber: 95,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-slate-400", children: [
              "Moduł: ",
              this.props.moduleName || "Komponent Aplikacji"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ErrorBoundary.tsx",
              lineNumber: 98,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ErrorBoundary.tsx",
            lineNumber: 94,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("h2", { className: "text-xl font-bold text-white mt-1", children: this.props.fallbackTitle || "Przechwycono i Zneutralizowano Potencjalny Crash Kodu" }, void 0, false, {
            fileName: "/app/applet/src/components/ErrorBoundary.tsx",
            lineNumber: 103,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-sm text-slate-300 mt-1", children: "Bariera ochronna zapobiegła rozprzestrzenieniu się błędu na całą aplikację. Stan pamięci podręcznej i wątki zostały bezpiecznie odizolowane w sandboxie." }, void 0, false, {
            fileName: "/app/applet/src/components/ErrorBoundary.tsx",
            lineNumber: 107,
            columnNumber: 15
          }, this),
          this.state.error && /* @__PURE__ */ jsxDEV("div", { className: "mt-4 p-3 bg-black/70 rounded-xl border border-red-900/60 font-mono text-xs text-red-300 overflow-x-auto", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-red-200 mb-1 flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(Terminal, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/ErrorBoundary.tsx",
                lineNumber: 114,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Szczegóły Wyjątku:" }, void 0, false, {
                fileName: "/app/applet/src/components/ErrorBoundary.tsx",
                lineNumber: 115,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ErrorBoundary.tsx",
              lineNumber: 113,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-red-400 break-words", children: this.state.error.toString() }, void 0, false, {
              fileName: "/app/applet/src/components/ErrorBoundary.tsx",
              lineNumber: 117,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ErrorBoundary.tsx",
            lineNumber: 112,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap items-center gap-3 mt-5", children: [
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: this.handleInstantRepair,
                disabled: this.state.isSelfHealing,
                className: "px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-lg shadow-emerald-950/50 transition-all cursor-pointer",
                children: [
                  /* @__PURE__ */ jsxDEV(Wrench, { className: `w-4 h-4 ${this.state.isSelfHealing ? "animate-spin" : ""}` }, void 0, false, {
                    fileName: "/app/applet/src/components/ErrorBoundary.tsx",
                    lineNumber: 128,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: this.state.isSelfHealing ? "Trwa Autonaprawa i Rekonstrukcja..." : "Uruchom Błyskawiczną Autonaprawę Modułu" }, void 0, false, {
                    fileName: "/app/applet/src/components/ErrorBoundary.tsx",
                    lineNumber: 129,
                    columnNumber: 19
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/ErrorBoundary.tsx",
                lineNumber: 123,
                columnNumber: 17
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: this.handleHardReset,
                className: "px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors cursor-pointer",
                children: [
                  /* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-3.5 h-3.5 text-slate-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/ErrorBoundary.tsx",
                    lineNumber: 138,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Pełny Reset Pamięci i Restart" }, void 0, false, {
                    fileName: "/app/applet/src/components/ErrorBoundary.tsx",
                    lineNumber: 139,
                    columnNumber: 19
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/ErrorBoundary.tsx",
                lineNumber: 134,
                columnNumber: 17
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ErrorBoundary.tsx",
            lineNumber: 122,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ErrorBoundary.tsx",
          lineNumber: 93,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ErrorBoundary.tsx",
        lineNumber: 88,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/ErrorBoundary.tsx",
        lineNumber: 87,
        columnNumber: 9
      }, this);
    }
    return this.props.children;
  }
}

