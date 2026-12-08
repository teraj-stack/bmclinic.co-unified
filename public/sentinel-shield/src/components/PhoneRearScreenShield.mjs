import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  Smartphone,
  Zap,
  Skull,
  ShieldCheck,
  Flame,
  Radio,
  Activity,
  Volume2,
  VolumeX,
  Sparkles,
  Crosshair
} from "/sentinel-shield/vendor/lucide-react.js";
import { phoneRearShieldEngine } from "/sentinel-shield/src/utils/phoneRearShieldEngine.mjs";
export const PhoneRearScreenShield = ({
  onNotify,
  isCompact = false
}) => {
  const [shieldState, setShieldState] = useState(() => phoneRearShieldEngine.getState());
  const [selectedEmitterId, setSelectedEmitterId] = useState("emit-qi-coil");
  const [spawnVector, setSpawnVector] = useState("Cewka Qi (Centrum Plecków)");
  const [lastKilledAnimation, setLastKilledAnimation] = useState(null);
  useEffect(() => {
    const unsub = phoneRearShieldEngine.subscribe((newState) => {
      setShieldState(newState);
    });
    return () => unsub();
  }, []);
  const handleTriggerContactKill = (gnidaName, vector, emitterId) => {
    const killEvent = phoneRearShieldEngine.triggerInstantDeathContact({
      gnidaName,
      vector,
      emitterId: emitterId || selectedEmitterId
    });
    setLastKilledAnimation(killEvent);
    if (onNotify) {
      onNotify(`⚡💀 NATYCHMIASTOWA ŚMIERĆ: Gnida "${gnidaName}" dotknęła sygnału od tyłu ekranu i uległa spopieleniu w 0 ms!`);
    }
    setTimeout(() => {
      setLastKilledAnimation(null);
    }, 1200);
  };
  const handleFullSalvo = () => {
    phoneRearShieldEngine.fireFullRearSalvo();
    if (onNotify) {
      onNotify("💥 SALWA TYŁU EKRANU: Wszystkie emitery plazmowe 940.8 THz spopieliły agresorów w ułamku milisekundy!");
    }
  };
  const selectedEmitter = shieldState.activeEmitters.find((e) => e.id === selectedEmitterId) || shieldState.activeEmitters[0];
  return /* @__PURE__ */ jsxDEV("div", { className: "w-full rounded-3xl bg-zinc-950/95 border-2 border-cyan-500/50 shadow-2xl p-4 sm:p-6 text-white space-y-6 relative overflow-hidden", children: [
    /* @__PURE__ */ jsxDEV("div", { className: `absolute inset-0 pointer-events-none transition-opacity duration-300 ${shieldState.isShockwaveActive ? "opacity-30 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-500 via-rose-500 to-transparent animate-ping" : "opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-600 via-transparent to-transparent"}` }, void 0, false, {
      fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
      lineNumber: 61,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-zinc-800 relative z-10", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3.5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-900 via-indigo-950 to-zinc-950 border-2 border-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/30 shrink-0", children: /* @__PURE__ */ jsxDEV(Smartphone, { className: "w-6 h-6 text-cyan-300 rotate-180 animate-pulse" }, void 0, false, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 71,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 70,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("h2", { className: "text-base sm:text-lg font-black font-mono tracking-tight text-white uppercase flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { children: "Tarcza Sygnałowa Tyłu Ekranu (0 ms Death Field)" }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 76,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 75,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black border bg-rose-950/80 border-rose-500 text-rose-300 animate-pulse shadow-[0_0_12px_#f43f5e]", children: "KONTAKT = ŚMIERĆ" }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 78,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-full text-[10px] font-mono border bg-cyan-950/60 border-cyan-500/40 text-cyan-300", children: [
              shieldState.barrierFrequencyThz,
              " THz Sub-Teraherc"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 81,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 74,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-zinc-400 mt-0.5", children: "Ochrona smartfona od tyłu ekranu, plecków i magistrali zasilania. Kontakt jakiejkolwiek gnidy z polem sygnałowym wywołuje natychmiastową śmierć w 0 ms." }, void 0, false, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 85,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 73,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
        lineNumber: 69,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => phoneRearShieldEngine.toggleDeathField(),
            className: `px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 border transition-all cursor-pointer shadow-lg ${shieldState.lethalDeathFieldEnabled ? "bg-rose-950 text-rose-200 border-rose-500/80 shadow-rose-900/40" : "bg-zinc-900 text-zinc-400 border-zinc-700"}`,
            children: [
              /* @__PURE__ */ jsxDEV(Skull, { className: `w-4 h-4 ${shieldState.lethalDeathFieldEnabled ? "text-rose-400 animate-bounce" : "text-zinc-500"}` }, void 0, false, {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 101,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: [
                "Pole Śmierci 0 ms: ",
                shieldState.lethalDeathFieldEnabled ? "AKTYWNE" : "WYŁĄCZONE"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 102,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 93,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleFullSalvo,
            className: "px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 via-red-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white text-xs font-mono font-black uppercase flex items-center gap-2 border border-rose-400/80 shadow-[0_0_15px_#f43f5e] active:scale-95 transition-all cursor-pointer",
            children: [
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-yellow-300" }, void 0, false, {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 109,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Salwa Tyłu Ekranu" }, void 0, false, {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 110,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 105,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => phoneRearShieldEngine.toggleAudio(),
            className: "p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 transition-all cursor-pointer",
            title: shieldState.audioFeedback ? "Wycisz dźwięki lasera" : "Włącz dźwięki lasera",
            children: shieldState.audioFeedback ? /* @__PURE__ */ jsxDEV(Volume2, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 118,
              columnNumber: 42
            }, this) : /* @__PURE__ */ jsxDEV(VolumeX, { className: "w-4 h-4 text-zinc-500" }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 118,
              columnNumber: 90
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 113,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
        lineNumber: 92,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
      lineNumber: 68,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-zinc-900/80 border border-cyan-500/30", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Spopielone Gnidy (0 ms)" }, void 0, false, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 126,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-xl font-black font-mono text-rose-400 flex items-center gap-1.5 mt-0.5", children: [
          /* @__PURE__ */ jsxDEV(Skull, { className: "w-4 h-4 text-rose-500" }, void 0, false, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 128,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: shieldState.totalGnidasInstantlyKilled }, void 0, false, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 129,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 127,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-emerald-400 font-mono mt-0.5", children: "100% Skuteczność Anihilacji" }, void 0, false, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 131,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
        lineNumber: 125,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-zinc-900/80 border border-cyan-500/30", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Napięcie Plazmy Tyłu" }, void 0, false, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 135,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-xl font-black font-mono text-cyan-300 flex items-center gap-1.5 mt-0.5", children: [
          /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 137,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: [
            shieldState.plasmaVoltageKv,
            " kV"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 138,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 136,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-cyan-400 font-mono mt-0.5", children: "Wiązka 940.8 THz Sub-THz" }, void 0, false, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 140,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
        lineNumber: 134,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-zinc-900/80 border border-cyan-500/30", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Energia Wyładowania" }, void 0, false, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 144,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-xl font-black font-mono text-amber-300 flex items-center gap-1.5 mt-0.5", children: [
          /* @__PURE__ */ jsxDEV(Flame, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 146,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: [
            (shieldState.totalEnergyDischargedJoules / 1e3).toFixed(1),
            " kJ"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 147,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 145,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-amber-400 font-mono mt-0.5", children: "Kondensatory Plazmowe" }, void 0, false, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 149,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
        lineNumber: 143,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-zinc-900/80 border border-cyan-500/30", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Stan Korpusu / Plecków" }, void 0, false, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 153,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-xl font-black font-mono text-emerald-400 flex items-center gap-1.5 mt-0.5", children: [
          /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-emerald-500" }, void 0, false, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 155,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: [
            shieldState.rearChassisIntegrity,
            "%"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 156,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 154,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-emerald-400 font-mono mt-0.5", children: "Monolit Tytan/Ceramika" }, void 0, false, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 158,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
        lineNumber: 152,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
      lineNumber: 124,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-7 flex flex-col items-center justify-center p-6 rounded-3xl bg-zinc-900/60 border border-cyan-500/30 relative", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-full flex items-center justify-between pb-3 border-b border-zinc-800 mb-4 text-xs font-mono text-zinc-400", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5 text-cyan-300 font-bold", children: [
            /* @__PURE__ */ jsxDEV(Smartphone, { className: "w-4 h-4 text-cyan-400 rotate-180" }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 170,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "WIDOK TYŁU EKRANU & EMITERY PLAZMOWE" }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 171,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 169,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-rose-400 bg-rose-950/60 px-2 py-0.5 rounded border border-rose-500/40", children: "STREFA ŚMIERCI: 0 ms" }, void 0, false, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 173,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 168,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "relative w-64 sm:w-72 h-[420px] rounded-[36px] bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 border-4 border-cyan-500/60 shadow-[0_0_30px_rgba(6,182,212,0.25)] p-4 flex flex-col items-center justify-between select-none overflow-hidden", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-[linear-gradient(to_right,#083344_1px,transparent_1px),linear-gradient(to_bottom,#083344_1px,transparent_1px)] bg-[size:16px_16px] opacity-40" }, void 0, false, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 182,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 pointer-events-none flex items-center justify-center", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "w-48 h-48 rounded-full border border-cyan-500/30 animate-ping opacity-25" }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 186,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "w-32 h-32 rounded-full border border-rose-500/40 animate-pulse opacity-40" }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 187,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 185,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "div",
            {
              onClick: () => setSelectedEmitterId("emit-rear-cam"),
              className: `relative z-20 w-44 h-20 rounded-2xl p-2 flex items-center justify-around border-2 transition-all cursor-pointer ${selectedEmitterId === "emit-rear-cam" ? "bg-zinc-800/90 border-rose-400 shadow-[0_0_15px_#f43f5e]" : "bg-zinc-950/80 border-cyan-500/50 hover:border-cyan-400"}`,
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "w-12 h-12 rounded-full bg-zinc-900 border-2 border-cyan-400 flex items-center justify-center shadow-inner relative", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "w-5 h-5 rounded-full bg-cyan-500 animate-ping opacity-75" }, void 0, false, {
                    fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                    lineNumber: 201,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "w-3 h-3 rounded-full bg-white absolute" }, void 0, false, {
                    fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                    lineNumber: 202,
                    columnNumber: 17
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                  lineNumber: 200,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "w-10 h-10 rounded-full bg-zinc-900 border-2 border-cyan-400 flex items-center justify-center relative", children: /* @__PURE__ */ jsxDEV("div", { className: "w-2.5 h-2.5 rounded-full bg-cyan-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                  lineNumber: 205,
                  columnNumber: 17
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                  lineNumber: 204,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] font-mono text-cyan-300 font-bold flex flex-col items-center", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "KAMERA TYŁ" }, void 0, false, {
                    fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                    lineNumber: 208,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-rose-400", children: [
                    shieldState.activeEmitters[0].killsCount,
                    " Kills"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                    lineNumber: 209,
                    columnNumber: 17
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                  lineNumber: 207,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 191,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "div",
            {
              onClick: () => setSelectedEmitterId("emit-qi-coil"),
              className: `relative z-20 w-36 h-36 rounded-full border-4 flex flex-col items-center justify-center transition-all cursor-pointer ${selectedEmitterId === "emit-qi-coil" ? "bg-zinc-800/90 border-rose-500 shadow-[0_0_25px_#f43f5e]" : "bg-zinc-950/80 border-cyan-400/80 hover:border-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]"}`,
              children: [
                /* @__PURE__ */ jsxDEV(Radio, { className: "w-8 h-8 text-cyan-300 animate-spin", style: { animationDuration: "8s" } }, void 0, false, {
                  fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                  lineNumber: 222,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono font-black text-cyan-200 mt-1", children: "CEWKA QI" }, void 0, false, {
                  fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                  lineNumber: 223,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[8px] font-mono text-rose-400 font-bold", children: [
                  shieldState.activeEmitters[1].killsCount,
                  " KILLS (0 ms)"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                  lineNumber: 224,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 214,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "div",
            {
              onClick: () => setSelectedEmitterId("emit-usb-bus"),
              className: `relative z-20 w-36 h-9 rounded-xl border-2 flex items-center justify-center gap-2 transition-all cursor-pointer ${selectedEmitterId === "emit-usb-bus" ? "bg-zinc-800/90 border-rose-400 shadow-[0_0_15px_#f43f5e]" : "bg-zinc-950/80 border-cyan-500/50 hover:border-cyan-400"}`,
              children: [
                /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-amber-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                  lineNumber: 236,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] font-mono font-bold text-zinc-200", children: "SZYNA PMIC / USB" }, void 0, false, {
                  fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                  lineNumber: 237,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[8px] font-mono text-rose-400", children: [
                  shieldState.activeEmitters[2].killsCount,
                  " K"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                  lineNumber: 238,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 228,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "div",
            {
              onClick: () => setSelectedEmitterId("emit-left-bus"),
              className: "absolute left-1.5 top-1/2 -translate-y-1/2 w-2.5 h-28 rounded-full bg-cyan-500/60 hover:bg-rose-500 cursor-pointer border border-cyan-300",
              title: "Lewa Szyna Krawędziowa"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 242,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "div",
            {
              onClick: () => setSelectedEmitterId("emit-right-bus"),
              className: "absolute right-1.5 top-1/2 -translate-y-1/2 w-2.5 h-28 rounded-full bg-cyan-500/60 hover:bg-rose-500 cursor-pointer border border-cyan-300",
              title: "Prawa Szyna Krawędziowa"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 249,
              columnNumber: 13
            },
            this
          ),
          lastKilledAnimation && /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-rose-600/30 backdrop-blur-sm z-30 flex flex-col items-center justify-center text-center p-4 animate-in fade-in zoom-in duration-150", children: [
            /* @__PURE__ */ jsxDEV(Skull, { className: "w-14 h-14 text-rose-400 animate-bounce drop-shadow-[0_0_15px_#f43f5e]" }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 258,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-mono font-black text-white mt-2 uppercase tracking-wide", children: "⚡ NATYCHMIASTOWA ŚMIERĆ!" }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 259,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-mono text-rose-200 mt-1", children: lastKilledAnimation.gnidaName }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 262,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-amber-300 mt-0.5", children: "0 ms • Spopielenie Sygnałem 940.8 THz" }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 265,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 257,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 179,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "mt-3 text-[11px] font-mono text-zinc-400 text-center", children: "Dotknij wybranego emitera na obudowie lub przetestuj symulację kontaktu poniżej." }, void 0, false, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 272,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
        lineNumber: 166,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-5 flex flex-col justify-between space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-zinc-900/80 border border-cyan-500/40 space-y-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-zinc-800 pb-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono font-bold text-cyan-300 flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(Radio, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 284,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Aktywny Emiter:" }, void 0, false, {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 285,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 283,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30", children: selectedEmitter.status }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 287,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 282,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-mono font-bold text-white", children: selectedEmitter.name }, void 0, false, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 292,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-2 text-xs font-mono", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-zinc-950/80 border border-zinc-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400 block", children: "Częstotliwość Nośna:" }, void 0, false, {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 298,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold", children: [
                selectedEmitter.carrierFreqThz,
                " THz"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 299,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 297,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-zinc-950/80 border border-zinc-800", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400 block", children: "Moc Wiązki Śmierci:" }, void 0, false, {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 302,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-bold", children: [
                selectedEmitter.outputPowerWatts,
                " W"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 303,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 301,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 296,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 pt-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-zinc-400 uppercase", children: "Tryb Promieniowania Tyłu Ekranu:" }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 309,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-1.5", children: ["DEATH_FIELD_ZERO_MS", "PULSE_SUB_TERAHERTZ_940", "CRYSTAL_PLASMA_GRID", "NANO_GROUNDING_BARRIER"].map((mode) => /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => phoneRearShieldEngine.setShieldMode(mode),
                className: `px-2 py-1.5 rounded-lg text-[10px] font-mono font-bold transition-all cursor-pointer border ${shieldState.shieldMode === mode ? "bg-rose-950 text-rose-200 border-rose-500 shadow-md" : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:border-zinc-700"}`,
                children: mode === "DEATH_FIELD_ZERO_MS" ? "💀 POLE ŚMIERCI 0MS" : mode === "PULSE_SUB_TERAHERTZ_940" ? "⚡ SUB-THZ 940" : mode === "CRYSTAL_PLASMA_GRID" ? "🔮 SIATKA PLAZMY" : "🛡️ UZIEMIENIE NANO"
              },
              mode,
              false,
              {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 312,
                columnNumber: 19
              },
              this
            )) }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 310,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 308,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 281,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-zinc-900/80 border border-rose-500/40 space-y-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-zinc-800 pb-2", children: /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono font-bold text-rose-300 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 334,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Symulacja Kontaktu Gnidy z Tyłem Telefonu:" }, void 0, false, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 335,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 333,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 332,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => handleTriggerContactKill("Trojan Cewki Qi (Reverse Energy Sniffer)", "Cewka ładowania Qi na pleckach", "emit-qi-coil"),
                className: "w-full py-2 px-3 rounded-xl bg-zinc-950 hover:bg-zinc-800 border border-rose-500/40 hover:border-rose-400 text-left flex items-center justify-between text-xs font-mono transition-all cursor-pointer group",
                children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxDEV(Skull, { className: "w-3.5 h-3.5 text-rose-400 group-hover:animate-spin" }, void 0, false, {
                      fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                      lineNumber: 345,
                      columnNumber: 19
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-200", children: "Atak na Cewkę Qi (Pasożyt)" }, void 0, false, {
                      fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                      lineNumber: 346,
                      columnNumber: 19
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                    lineNumber: 344,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-rose-400 font-bold", children: "Dotknij ➔ 0 ms Kill" }, void 0, false, {
                    fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                    lineNumber: 348,
                    columnNumber: 17
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 340,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => handleTriggerContactKill("Stealth Dropper (Tylna Szyna Baterii PMIC)", "Dolna magistrala zasilania USB-C", "emit-usb-bus"),
                className: "w-full py-2 px-3 rounded-xl bg-zinc-950 hover:bg-zinc-800 border border-amber-500/40 hover:border-amber-400 text-left flex items-center justify-between text-xs font-mono transition-all cursor-pointer group",
                children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-amber-400" }, void 0, false, {
                      fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                      lineNumber: 356,
                      columnNumber: 19
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-200", children: "Atak na Szynę PMIC / USB" }, void 0, false, {
                      fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                      lineNumber: 357,
                      columnNumber: 19
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                    lineNumber: 355,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-amber-400 font-bold", children: "Dotknij ➔ 0 ms Kill" }, void 0, false, {
                    fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                    lineNumber: 359,
                    columnNumber: 17
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 351,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => handleTriggerContactKill("Memory Injector (Wyspa Aparatów & ToF)", "Sensory zbliżeniowe tyłu obudowy", "emit-rear-cam"),
                className: "w-full py-2 px-3 rounded-xl bg-zinc-950 hover:bg-zinc-800 border border-cyan-500/40 hover:border-cyan-400 text-left flex items-center justify-between text-xs font-mono transition-all cursor-pointer group",
                children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                      fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                      lineNumber: 367,
                      columnNumber: 19
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-200", children: "Atak od strony Aparatu" }, void 0, false, {
                      fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                      lineNumber: 368,
                      columnNumber: 19
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                    lineNumber: 366,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-cyan-400 font-bold", children: "Dotknij ➔ 0 ms Kill" }, void 0, false, {
                    fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                    lineNumber: 370,
                    columnNumber: 17
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 362,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 339,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 331,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
        lineNumber: 278,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
      lineNumber: 163,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2.5 relative z-10", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs font-mono", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-300 font-bold flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxDEV(Activity, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 382,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "DZIENNIK NATYCHMIASTOWYCH SPOPIELEŃ (0 MS SLAUGHTER LOG)" }, void 0, false, {
            fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
            lineNumber: 383,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 381,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400", children: "Ostatnie 20 incydentów" }, void 0, false, {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 385,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
        lineNumber: 380,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "max-h-44 overflow-y-auto space-y-1.5 pr-1 font-mono text-[11px]", children: shieldState.recentKills.map((kill) => /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: "p-2 rounded-xl bg-zinc-950/80 border border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:border-rose-500/40 transition-colors",
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-rose-500 font-bold", children: "⚡ [0 ms]" }, void 0, false, {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 395,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-100 font-bold", children: kill.gnidaName }, void 0, false, {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 396,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400 text-[10px]", children: [
                "(",
                kill.vector,
                ")"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 397,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 394,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3 shrink-0 text-[10px]", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-amber-400 font-bold", children: [
                kill.energyJoules,
                " J"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 400,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-500/30", children: kill.status }, void 0, false, {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 401,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-500", children: kill.timestamp }, void 0, false, {
                fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
                lineNumber: 404,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
              lineNumber: 399,
              columnNumber: 15
            }, this)
          ]
        },
        kill.id,
        true,
        {
          fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
          lineNumber: 390,
          columnNumber: 13
        },
        this
      )) }, void 0, false, {
        fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
        lineNumber: 388,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
      lineNumber: 379,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/PhoneRearScreenShield.tsx",
    lineNumber: 58,
    columnNumber: 5
  }, this);
};

