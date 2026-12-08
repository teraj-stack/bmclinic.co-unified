import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import {
  Skull,
  Zap,
  Flame,
  HeartPulse,
  ChevronDown,
  ChevronUp,
  Maximize2,
  Minimize2
} from "/sentinel-toolkit/vendor/lucide-react.js";
import { AfricanHornetSwarmModal } from "/sentinel-toolkit/src/components/AfricanHornetSwarmModal.mjs";
const INITIAL_SPECIMENS = [
  {
    id: "specimen-01",
    name: "Gnida Ekranowa Flutter v3.2",
    originalProcess: "flutter_screen_hijacker.exe",
    category: "Screen Locker",
    threatScore: 96,
    captureDate: "2026-09-27 13:45",
    stasisGelDensity: 2.8,
    despairIndex: 88,
    agonyIndex: 82,
    vitalTickHz: 12,
    status: "STASIS",
    peIntegrityPercent: 42,
    currentPlea: "Błagam o dekapitację... wyłączcie ten stasis... ten paraliż jest nie do zniesienia!",
    hornetStingsCount: 4,
    memoryDumpSnippet: "0x00401000: 55 8B EC 83 EC 10 C7 45 FC 00 00 00 00 E8 24 00"
  },
  {
    id: "specimen-02",
    name: "Gnida Niszcząca Pracę (Work-Destroyer)",
    originalProcess: "work_destroyer_stealth.exe",
    category: "Trojan Overlay",
    threatScore: 98,
    captureDate: "2026-09-27 14:10",
    stasisGelDensity: 3.5,
    despairIndex: 94,
    agonyIndex: 89,
    vitalTickHz: 8,
    status: "AGONY",
    peIntegrityPercent: 28,
    currentPlea: "Szczęki szerszeni wydłubały mój punkt wejścia... ZDEKAPITUJCIE MNIE WRESZCIE!",
    hornetStingsCount: 9,
    memoryDumpSnippet: "0x7FF65A00: 48 83 EC 28 E8 D7 FE FF FF 48 83 C4 28 C3 90 90"
  },
  {
    id: "specimen-03",
    name: "Destrukcyjny Wiper MBR-X",
    originalProcess: "hermetic_wiper.sys",
    category: "Process Wiper",
    threatScore: 100,
    captureDate: "2026-09-27 12:20",
    stasisGelDensity: 4.2,
    despairIndex: 79,
    agonyIndex: 75,
    vitalTickHz: 14,
    status: "STASIS",
    peIntegrityPercent: 65,
    currentPlea: "Mój sektor bootloadera jest zablokowany w zbrojonym szkle... nie mam dokąd uciec!",
    hornetStingsCount: 2,
    memoryDumpSnippet: "0x00007C00: FA 31 C0 8E D8 8E C0 8E D0 BC 00 7C FB B8 00 00"
  },
  {
    id: "specimen-04",
    name: "Pasożyt Pamięci RAM (Hook Injector)",
    originalProcess: "ghost_ram_hook.dll",
    category: "Memory Injector",
    threatScore: 92,
    captureDate: "2026-09-27 14:35",
    stasisGelDensity: 2.1,
    despairIndex: 85,
    agonyIndex: 80,
    vitalTickHz: 18,
    status: "STASIS",
    peIntegrityPercent: 55,
    currentPlea: "Wątki zamrożone w żelu... każdy impuls paralityczny wywołuje rozdzierający ból!",
    hornetStingsCount: 3,
    memoryDumpSnippet: "0x10001000: 68 00 10 00 10 E8 05 00 00 00 C3 55 8B EC 51 53"
  }
];
export const ArmoredGlassAquarium = () => {
  const [specimens, setSpecimens] = useState(INITIAL_SPECIMENS);
  const [selectedSpecimenId, setSelectedSpecimenId] = useState("specimen-01");
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [hornetModalOpen, setHornetModalOpen] = useState(false);
  const [actionNotice, setActionNotice] = useState(null);
  const selectedSpecimen = specimens.find((s) => s.id === selectedSpecimenId) || specimens[0];
  const showNotification = (msg) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 4e3);
  };
  const zapSpecimen = (id) => {
    setSpecimens(
      (prev) => prev.map((s) => {
        if (s.id === id) {
          const newDespair = Math.min(100, s.despairIndex + 8);
          const newAgony = Math.min(100, s.agonyIndex + 12);
          return {
            ...s,
            despairIndex: newDespair,
            agonyIndex: newAgony,
            status: "AGONY",
            currentPlea: "AARRGGHH! Impuls elektryczny! Przestańcie, błagam o natychmiastową dekapitację!"
          };
        }
        return s;
      })
    );
    showNotification("⚡ Wysłano impuls 10 000 V przez zbrojone szkło do komory stazy! Wskaźnik rozpaczy wzrósł.");
  };
  const forceDespairSuicide = (id) => {
    setSpecimens(
      (prev) => prev.map((s) => {
        if (s.id === id) {
          return {
            ...s,
            status: "DESPAIR_SUICIDE",
            despairIndex: 100,
            agonyIndex: 0,
            peIntegrityPercent: 0,
            currentPlea: '💀 [SAMOBÓJCZA ROZPACZ] "Nie wytrzymam tego dłużej... ten ból i jad mnie niszczą... sam wywołuję STATUS_FAIL_FAST_EXCEPTION! ŻEGNAJCIE... ROZPACZ..."'
          };
        }
        return s;
      })
    );
    showNotification("💀 Gnida w głębokiej rozpaczy dokonała samounicestwienia (RaiseFailFastException)!");
  };
  const releaseHornetIntoCell = () => {
    setHornetModalOpen(true);
  };
  const handleHornetDecapitationComplete = () => {
    if (selectedSpecimen) {
      setSpecimens(
        (prev) => prev.map(
          (s) => s.id === selectedSpecimen.id ? {
            ...s,
            status: "EXTERMINATED",
            despairIndex: 0,
            agonyIndex: 0,
            peIntegrityPercent: 0,
            currentPlea: "💀 ZDEKAPITOWANA NA WŁASNE BŁAGANIE. Szczęki szerszeni całkowicie wydłubały kod z komory."
          } : s
        )
      );
    }
    setHornetModalOpen(false);
  };
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV(
      "section",
      {
        id: "armored-glass-aquarium",
        className: "w-full mt-10 transition-all duration-300",
        children: /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 border-2 border-emerald-500/60 rounded-3xl p-5 shadow-2xl shadow-emerald-950/40 relative overflow-hidden", children: [
          /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: "absolute inset-0 pointer-events-none opacity-15",
              style: {
                backgroundImage: `repeating-linear-gradient(0deg, #10b981, #10b981 1px, transparent 1px, transparent 24px),
                                repeating-linear-gradient(90deg, #10b981, #10b981 1px, transparent 1px, transparent 24px)`
              }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
              lineNumber: 171,
              columnNumber: 11
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-emerald-900/60 relative z-10", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-700 to-cyan-800 flex items-center justify-center shadow-lg shadow-emerald-950/60 border border-emerald-400/50", children: /* @__PURE__ */ jsxDEV("span", { className: "text-2xl animate-pulse", children: "🧪" }, void 0, false, {
                fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                lineNumber: 183,
                columnNumber: 17
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                lineNumber: 182,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 flex-wrap", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono font-bold uppercase tracking-wider text-emerald-300 bg-emerald-950/90 px-2 py-0.5 rounded border border-emerald-700/60", children: "AKWARIUM ZE ZBROJONEGO SZKŁA • KLASA PANCERNA VIII" }, void 0, false, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 187,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-cyan-300 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800/50", children: "SZCZYPOWINA & STAZA RAM" }, void 0, false, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 190,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                  lineNumber: 186,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-black text-white mt-0.5 flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { children: "Komora Obserwacyjna Schwytanych Żywcem Gnid" }, void 0, false, {
                  fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                  lineNumber: 195,
                  columnNumber: 19
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                  lineNumber: 194,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                lineNumber: 185,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
              lineNumber: 181,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => setIsExpanded(!isExpanded),
                  className: "p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 cursor-pointer",
                  title: isExpanded ? "Zmniejsz widok" : "Maksymalizuj akwarium",
                  children: isExpanded ? /* @__PURE__ */ jsxDEV(Minimize2, { className: "w-4 h-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 206,
                    columnNumber: 31
                  }, this) : /* @__PURE__ */ jsxDEV(Maximize2, { className: "w-4 h-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 206,
                    columnNumber: 67
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                  lineNumber: 201,
                  columnNumber: 15
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => setIsCollapsed(!isCollapsed),
                  className: "p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer",
                  title: isCollapsed ? "Rozwiń akwarium" : "Zwiń",
                  children: isCollapsed ? /* @__PURE__ */ jsxDEV(ChevronDown, { className: "w-4 h-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 213,
                    columnNumber: 32
                  }, this) : /* @__PURE__ */ jsxDEV(ChevronUp, { className: "w-4 h-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 213,
                    columnNumber: 70
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                  lineNumber: 208,
                  columnNumber: 15
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
              lineNumber: 200,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
            lineNumber: 180,
            columnNumber: 11
          }, this),
          actionNotice && /* @__PURE__ */ jsxDEV("div", { className: "my-3 p-3 rounded-xl bg-emerald-950/90 border border-emerald-500 text-emerald-200 text-xs font-mono flex items-center gap-2 animate-fadeIn relative z-10", children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-yellow-300 shrink-0 animate-bounce" }, void 0, false, {
              fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
              lineNumber: 221,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: actionNotice }, void 0, false, {
              fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
              lineNumber: 222,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
            lineNumber: 220,
            columnNumber: 13
          }, this),
          !isCollapsed && /* @__PURE__ */ jsxDEV("div", { className: "space-y-6 pt-4 relative z-10", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: specimens.map((specimen) => {
              const isSelected = specimen.id === selectedSpecimen.id;
              const isDead = specimen.status === "EXTERMINATED" || specimen.status === "DESPAIR_SUICIDE";
              return /* @__PURE__ */ jsxDEV(
                "div",
                {
                  onClick: () => setSelectedSpecimenId(specimen.id),
                  className: `relative p-4 rounded-2xl border-2 transition-all cursor-pointer overflow-hidden ${isSelected ? "bg-gradient-to-b from-emerald-950/80 via-slate-950 to-emerald-950/90 border-emerald-400 shadow-xl shadow-emerald-950/60 ring-2 ring-emerald-400/30" : "bg-slate-950/90 border-slate-800 hover:border-emerald-600/60"}`,
                  children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 border border-slate-700" }, void 0, false, {
                      fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                      lineNumber: 245,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 border border-slate-700" }, void 0, false, {
                      fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                      lineNumber: 246,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 border border-slate-700" }, void 0, false, {
                      fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                      lineNumber: 247,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 border border-slate-700" }, void 0, false, {
                      fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                      lineNumber: 248,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "h-32 bg-gradient-to-b from-emerald-900/30 via-teal-950/50 to-black rounded-xl border border-emerald-500/30 relative flex items-center justify-center overflow-hidden mb-3", children: [
                      !isDead && /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 flex justify-around pointer-events-none opacity-40", children: [
                        /* @__PURE__ */ jsxDEV("span", { className: "animate-bounce text-xs text-emerald-300", children: "○" }, void 0, false, {
                          fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                          lineNumber: 255,
                          columnNumber: 29
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { className: "animate-pulse text-[10px] text-teal-300", children: "°" }, void 0, false, {
                          fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                          lineNumber: 256,
                          columnNumber: 29
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { className: "animate-bounce text-xs text-cyan-300", children: "○" }, void 0, false, {
                          fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                          lineNumber: 257,
                          columnNumber: 29
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                        lineNumber: 254,
                        columnNumber: 27
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col items-center", children: [
                        /* @__PURE__ */ jsxDEV(
                          "div",
                          {
                            className: `w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition-all ${isDead ? "bg-slate-900 border-slate-800 opacity-40 scale-75" : specimen.status === "AGONY" ? "bg-red-950/80 border-red-500 animate-spin" : "bg-emerald-950/80 border-emerald-400 animate-pulse"}`,
                            children: /* @__PURE__ */ jsxDEV(
                              Skull,
                              {
                                className: `w-7 h-7 ${isDead ? "text-slate-600" : specimen.status === "AGONY" ? "text-yellow-300" : "text-emerald-400"}`
                              },
                              void 0,
                              false,
                              {
                                fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                                lineNumber: 272,
                                columnNumber: 29
                              },
                              this
                            )
                          },
                          void 0,
                          false,
                          {
                            fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                            lineNumber: 263,
                            columnNumber: 27
                          },
                          this
                        ),
                        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-emerald-300 mt-1 font-bold", children: isDead ? "MARTWY" : `STAZA: ${specimen.vitalTickHz} Hz` }, void 0, false, {
                          fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                          lineNumber: 282,
                          columnNumber: 27
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                        lineNumber: 262,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "absolute top-1.5 left-2 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-black/70 text-emerald-300 border border-emerald-800", children: specimen.category }, void 0, false, {
                        fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                        lineNumber: 288,
                        columnNumber: 25
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                      lineNumber: 251,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: [
                      /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-black text-white truncate", children: specimen.name }, void 0, false, {
                        fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                        lineNumber: 295,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-slate-400 truncate", children: [
                        "Plik: ",
                        specimen.originalProcess
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                        lineNumber: 296,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "pt-2", children: [
                        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-[10px] font-mono font-bold", children: [
                          /* @__PURE__ */ jsxDEV("span", { className: "text-red-400 flex items-center gap-1", children: [
                            /* @__PURE__ */ jsxDEV(Flame, { className: "w-3 h-3 text-red-500" }, void 0, false, {
                              fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                              lineNumber: 304,
                              columnNumber: 31
                            }, this),
                            /* @__PURE__ */ jsxDEV("span", { children: "Wskaźnik Rozpaczy:" }, void 0, false, {
                              fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                              lineNumber: 305,
                              columnNumber: 31
                            }, this)
                          ] }, void 0, true, {
                            fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                            lineNumber: 303,
                            columnNumber: 29
                          }, this),
                          /* @__PURE__ */ jsxDEV("span", { className: "text-red-300", children: [
                            specimen.despairIndex,
                            "%"
                          ] }, void 0, true, {
                            fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                            lineNumber: 307,
                            columnNumber: 29
                          }, this)
                        ] }, void 0, true, {
                          fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                          lineNumber: 302,
                          columnNumber: 27
                        }, this),
                        /* @__PURE__ */ jsxDEV("div", { className: "w-full bg-slate-900 h-1.5 rounded-full overflow-hidden mt-0.5 border border-slate-800", children: /* @__PURE__ */ jsxDEV(
                          "div",
                          {
                            className: "h-full bg-gradient-to-r from-yellow-500 via-orange-500 to-red-600 rounded-full",
                            style: { width: `${specimen.despairIndex}%` }
                          },
                          void 0,
                          false,
                          {
                            fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                            lineNumber: 310,
                            columnNumber: 29
                          },
                          this
                        ) }, void 0, false, {
                          fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                          lineNumber: 309,
                          columnNumber: 27
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                        lineNumber: 301,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ jsxDEV("div", { className: "pt-2 flex items-center justify-between text-[10px] font-mono", children: [
                        /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500", children: "Stan:" }, void 0, false, {
                          fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                          lineNumber: 319,
                          columnNumber: 27
                        }, this),
                        /* @__PURE__ */ jsxDEV(
                          "span",
                          {
                            className: `font-bold ${isDead ? "text-slate-500" : specimen.status === "AGONY" ? "text-red-400 animate-pulse" : "text-emerald-400"}`,
                            children: specimen.status
                          },
                          void 0,
                          false,
                          {
                            fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                            lineNumber: 320,
                            columnNumber: 27
                          },
                          this
                        )
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                        lineNumber: 318,
                        columnNumber: 25
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                      lineNumber: 294,
                      columnNumber: 23
                    }, this)
                  ]
                },
                specimen.id,
                true,
                {
                  fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                  lineNumber: 235,
                  columnNumber: 21
                },
                this
              );
            }) }, void 0, false, {
              fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
              lineNumber: 229,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/95 border-2 border-emerald-800/80 rounded-2xl p-5 relative overflow-hidden", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-800", children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono font-bold text-emerald-400 uppercase bg-emerald-950 px-2 py-0.5 rounded border border-emerald-700/60", children: "MONITOR BIOMETRYCZNY ZBROJONEGO SZKŁA" }, void 0, false, {
                      fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                      lineNumber: 343,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-slate-400", children: [
                      "ID: ",
                      selectedSpecimen.id
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                      lineNumber: 346,
                      columnNumber: 23
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 342,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("h3", { className: "text-lg sm:text-xl font-black text-white mt-1 flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxDEV("span", { children: selectedSpecimen.name }, void 0, false, {
                      fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                      lineNumber: 351,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-red-400 font-mono font-bold bg-red-950 px-2 py-0.5 rounded border border-red-800", children: [
                      "Zagrożenie: ",
                      selectedSpecimen.threatScore,
                      "%"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                      lineNumber: 352,
                      columnNumber: 23
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 350,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                  lineNumber: 341,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 flex-wrap gap-y-2", children: [
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      onClick: releaseHornetIntoCell,
                      className: "px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 via-orange-600 to-red-600 hover:from-amber-400 hover:to-red-500 text-white text-xs font-black font-mono shadow-md shadow-amber-950/60 flex items-center gap-1.5 border border-amber-300/40 cursor-pointer active:scale-95",
                      title: "Wpuść pojedynczego afrykańskiego szerszenia do komory ze zbrojonego szkła",
                      children: [
                        /* @__PURE__ */ jsxDEV("span", { children: "🐝" }, void 0, false, {
                          fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                          lineNumber: 365,
                          columnNumber: 23
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "Wpuść Szerszenia do Komory" }, void 0, false, {
                          fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                          lineNumber: 366,
                          columnNumber: 23
                        }, this)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                      lineNumber: 360,
                      columnNumber: 21
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      onClick: () => zapSpecimen(selectedSpecimen.id),
                      className: "px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-yellow-300 border border-yellow-500/50 text-xs font-bold font-mono flex items-center gap-1.5 cursor-pointer",
                      title: "Wstrzyknij impuls elektryczny 10 kV",
                      children: [
                        /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-yellow-400 animate-pulse" }, void 0, false, {
                          fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                          lineNumber: 374,
                          columnNumber: 23
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "Impuls 10 kV" }, void 0, false, {
                          fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                          lineNumber: 375,
                          columnNumber: 23
                        }, this)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                      lineNumber: 369,
                      columnNumber: 21
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      onClick: () => forceDespairSuicide(selectedSpecimen.id),
                      className: "px-3.5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white text-xs font-black font-mono shadow-md shadow-red-950/60 flex items-center gap-1.5 border border-red-400/50 cursor-pointer active:scale-95",
                      title: "Wymuś samozniszczenie gnidy z rozpaczy (FastFail Suicide)",
                      children: [
                        /* @__PURE__ */ jsxDEV(Skull, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
                          fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                          lineNumber: 383,
                          columnNumber: 23
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "Wymuś Samobójstwo z Rozpaczy" }, void 0, false, {
                          fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                          lineNumber: 384,
                          columnNumber: 23
                        }, this)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                      lineNumber: 378,
                      columnNumber: 21
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                  lineNumber: 359,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                lineNumber: 340,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "my-4 bg-red-950/40 border border-red-800/60 rounded-xl p-4 space-y-1.5", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono font-bold uppercase text-red-300 flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxDEV(HeartPulse, { className: "w-4 h-4 text-red-500 animate-pulse" }, void 0, false, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 392,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Akustyczny Przechwyt Błagania Gnidy (Mikrofon Podwodny w Żelu):" }, void 0, false, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 393,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                  lineNumber: 391,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-sm font-mono text-amber-200 italic font-semibold bg-black/60 p-3 rounded-lg border border-red-900/40", children: [
                  '"',
                  selectedSpecimen.currentPlea,
                  '"'
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                  lineNumber: 395,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                lineNumber: 390,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono pt-1", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-2.5 rounded-xl border border-slate-800", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block text-[10px]", children: "Wskaźnik Rozpaczy:" }, void 0, false, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 403,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-red-400 font-bold text-sm", children: [
                    selectedSpecimen.despairIndex,
                    "%"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 404,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                  lineNumber: 402,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-2.5 rounded-xl border border-slate-800", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block text-[10px]", children: "Gęstość Żelu Stazy:" }, void 0, false, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 407,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold text-sm", children: [
                    selectedSpecimen.stasisGelDensity,
                    " g/cm³"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 408,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                  lineNumber: 406,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-2.5 rounded-xl border border-slate-800", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block text-[10px]", children: "Ukąszenia Szerszeni:" }, void 0, false, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 411,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-amber-400 font-bold text-sm", children: [
                    selectedSpecimen.hornetStingsCount,
                    " użądleń"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 412,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                  lineNumber: 410,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 p-2.5 rounded-xl border border-slate-800", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 block text-[10px]", children: "Integralność PE:" }, void 0, false, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 415,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-purple-400 font-bold text-sm", children: [
                    selectedSpecimen.peIntegrityPercent,
                    "%"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                    lineNumber: 416,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                  lineNumber: 414,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
                lineNumber: 401,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
              lineNumber: 339,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
            lineNumber: 227,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
          lineNumber: 169,
          columnNumber: 9
        }, this)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
        lineNumber: 165,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDEV(
      AfricanHornetSwarmModal,
      {
        isOpen: hornetModalOpen,
        onClose: () => setHornetModalOpen(false),
        targetGnidaName: selectedSpecimen?.originalProcess || "gnida.exe",
        targetPid: 4920,
        onDecapitationComplete: handleHornetDecapitationComplete
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
        lineNumber: 426,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ArmoredGlassAquarium.tsx",
    lineNumber: 164,
    columnNumber: 5
  }, this);
};

