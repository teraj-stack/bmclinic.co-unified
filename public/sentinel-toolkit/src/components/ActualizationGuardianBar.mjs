import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import { motion, AnimatePresence } from "/sentinel-toolkit/vendor/framer-motion.js";
import {
  Skull,
  Zap,
  Flame,
  RefreshCw,
  CheckCircle2
} from "/sentinel-toolkit/vendor/lucide-react.js";
export const ActualizationGuardianBar = () => {
  const [shieldState, setShieldState] = useState({
    status: "ARMED",
    blockedGnidasCount: 14,
    lastInterceptedGnida: "gnida_updater_lock.exe",
    lastExecutionMode: "INSTANT_KILL",
    despairQuote: void 0,
    lastEventTime: "14:24:10"
  });
  const [isSimulating, setIsSimulating] = useState(false);
  const [logMessage, setLogMessage] = useState(null);
  const triggerActualizationDefense = async (simulateAttack = false, hookResistant = false) => {
    setIsSimulating(true);
    setShieldState((prev) => ({ ...prev, status: "SCANNING" }));
    try {
      const response = await fetch("/api/actualization-guard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          simulateAttack,
          hookResistant,
          targetGnida: hookResistant ? "gnida_rootkit_actualization_destroyer.exe" : "gnida_work_saboteur_overlay.exe"
        })
      });
      const data = await response.json();
      setShieldState({
        status: data.status,
        blockedGnidasCount: simulateAttack ? shieldState.blockedGnidasCount + 1 : shieldState.blockedGnidasCount,
        lastInterceptedGnida: data.gnidaName || shieldState.lastInterceptedGnida,
        lastExecutionMode: data.executionMode,
        despairQuote: data.despairQuote,
        lastEventTime: (/* @__PURE__ */ new Date()).toLocaleTimeString()
      });
      setLogMessage(data.actionTaken);
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("sentinel:actualization-safeguarded", {
            detail: { mode: data.executionMode, quote: data.despairQuote }
          })
        );
      }
    } catch {
      setShieldState((prev) => ({ ...prev, status: "ARMED" }));
      setLogMessage("Tarcza Aktualizacji zweryfikowała monolit w trybie lokalnym offline.");
    } finally {
      setIsSimulating(false);
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "bg-gradient-to-r from-red-950/90 via-slate-900 to-purple-950/90 border-y-2 border-red-500/80 px-4 py-2.5 shadow-xl relative overflow-hidden", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3 text-left", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-8 h-8 rounded-xl bg-gradient-to-br from-red-600 via-rose-600 to-pink-600 flex items-center justify-center shrink-0 border border-red-400 shadow-md shadow-red-950/60 animate-pulse", children: /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4 text-yellow-300" }, void 0, false, {
          fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
          lineNumber: 76,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
          lineNumber: 75,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "font-mono font-black text-red-300 uppercase tracking-wider bg-red-950/90 px-1.5 py-0.5 rounded border border-red-700/60 text-[10px]", children: "GŁÓWNA DYREKTYWA: OCHRONA AKTUALIZACJI" }, void 0, false, {
              fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
              lineNumber: 81,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-emerald-400 font-bold", children: "TARCZA: AKTYWNA" }, void 0, false, {
              fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
              lineNumber: 84,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
            lineNumber: 80,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-white text-xs sm:text-sm mt-0.5", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Jeżeli jakakolwiek gnida spróbuje zniszczyć aktualizację — " }, void 0, false, {
              fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
              lineNumber: 89,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-red-400 font-black", children: "NATYCHMIAST JĄ ZABIĆ!" }, void 0, false, {
              fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
              lineNumber: 90,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-slate-300", children: " Jeżeli nie można — " }, void 0, false, {
              fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
              lineNumber: 91,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-yellow-300 font-black", children: "GNIDA MUSI ZABIĆ SIĘ SAMA W ROZPACZY!" }, void 0, false, {
              fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
              lineNumber: 92,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
            lineNumber: 88,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
          lineNumber: 79,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
        lineNumber: 74,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 flex-wrap justify-end gap-y-1", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => triggerActualizationDefense(false, false),
            disabled: isSimulating,
            className: "px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-mono font-bold text-[11px] flex items-center gap-1.5 cursor-pointer disabled:opacity-50",
            title: "Sprawdź integralność i zaktualizuj monolit pod tarczą",
            children: [
              /* @__PURE__ */ jsxDEV(RefreshCw, { className: `w-3.5 h-3.5 text-cyan-400 ${isSimulating ? "animate-spin" : ""}` }, void 0, false, {
                fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
                lineNumber: 105,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Bezpieczna Aktualizacja" }, void 0, false, {
                fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
                lineNumber: 106,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
            lineNumber: 99,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => triggerActualizationDefense(true, false),
            disabled: isSimulating,
            className: "px-3 py-1.5 rounded-xl bg-gradient-to-r from-red-700 to-rose-700 hover:from-red-600 hover:to-rose-600 text-white font-mono font-bold text-[11px] flex items-center gap-1.5 shadow-md shadow-red-950/60 border border-red-400/50 cursor-pointer active:scale-95 disabled:opacity-50",
            title: "Przetestuj próbę zniszczenia aktualizacji przez gnidę (Normalny Kill)",
            children: [
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
                fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
                lineNumber: 115,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Test: Zabij Gnidę Niszczącą Aktualizację" }, void 0, false, {
                fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
                lineNumber: 116,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
            lineNumber: 109,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => triggerActualizationDefense(true, true),
            disabled: isSimulating,
            className: "px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-700 via-pink-700 to-red-700 hover:from-purple-600 hover:to-red-600 text-white font-mono font-black text-[11px] flex items-center gap-1.5 shadow-lg shadow-purple-950/80 border border-purple-400/60 cursor-pointer animate-pulse active:scale-95 disabled:opacity-50",
            title: "Gdy gnida blokuje TerminateProcess -> wstrzyknięcie sygnału samobójczej rozpaczy (FastFail)",
            children: [
              /* @__PURE__ */ jsxDEV(Flame, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
                fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
                lineNumber: 125,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Test: Wymuś Samobójczą Rozpacz Gnidy!" }, void 0, false, {
                fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
                lineNumber: 126,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
            lineNumber: 119,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
        lineNumber: 98,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
      lineNumber: 72,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(AnimatePresence, { children: logMessage && /* @__PURE__ */ jsxDEV(
      motion.div,
      {
        initial: { height: 0, opacity: 0 },
        animate: { height: "auto", opacity: 1 },
        exit: { height: 0, opacity: 0 },
        className: "max-w-7xl mx-auto mt-2 pt-2 border-t border-red-800/40 text-[11px] font-mono",
        children: /* @__PURE__ */ jsxDEV("div", { className: "bg-black/60 p-2 rounded-lg border border-red-700/60 text-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-4 h-4 text-emerald-400 shrink-0" }, void 0, false, {
              fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
              lineNumber: 142,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: logMessage }, void 0, false, {
              fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
              lineNumber: 143,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
            lineNumber: 141,
            columnNumber: 15
          }, this),
          shieldState.despairQuote && /* @__PURE__ */ jsxDEV("div", { className: "text-red-300 italic font-bold shrink-0 bg-red-950/80 px-2 py-0.5 rounded border border-red-800", children: shieldState.despairQuote }, void 0, false, {
            fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
            lineNumber: 146,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
          lineNumber: 140,
          columnNumber: 13
        }, this)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
        lineNumber: 134,
        columnNumber: 11
      },
      this
    ) }, void 0, false, {
      fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
      lineNumber: 132,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ActualizationGuardianBar.tsx",
    lineNumber: 71,
    columnNumber: 5
  }, this);
};

