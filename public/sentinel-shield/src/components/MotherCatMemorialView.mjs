import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  Heart,
  Zap,
  Flower2,
  Droplets,
  Award,
  Eye,
  Crosshair
} from "/sentinel-shield/vendor/lucide-react.js";
import { kittenDroneEngine } from "/sentinel-shield/src/utils/kittenDroneEngine.mjs";
export const MotherCatMemorialView = () => {
  const [kittens, setKittens] = useState(() => kittenDroneEngine.getKittens());
  const [memorial, setMemorial] = useState(() => kittenDroneEngine.getMemorialData());
  const [pettingMessage, setPettingMessage] = useState(null);
  useEffect(() => {
    const unsub = kittenDroneEngine.subscribe((k, m) => {
      setKittens(k);
      setMemorial(m);
    });
    return () => unsub();
  }, []);
  const handlePetKitten = (kitten) => {
    kittenDroneEngine.petKitten(kitten.id);
    setPettingMessage(`Pogłaskałeś ${kitten.name}! Kotek cichutko mruczy i macha łapkami.`);
    setTimeout(() => setPettingMessage(null), 3e3);
  };
  const handlePlaceFlowers = () => {
    kittenDroneEngine.placeFlowersAtMemorial();
    setPettingMessage("Złożono świeże kwiaty pamięci przy Pomniku Bohaterskiej Mamy Kotki. Wszystkie kotki czują wdzięczność.");
    setTimeout(() => setPettingMessage(null), 4e3);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/40 border-2 border-amber-500/50 shadow-2xl p-6 sm:p-8", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" }, void 0, false, {
        fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
        lineNumber: 39,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "absolute -bottom-10 -left-10 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" }, void 0, false, {
        fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
        lineNumber: 40,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-3 max-w-2xl", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/60 text-amber-300 font-mono text-xs font-bold flex items-center gap-1.5 shadow-sm", children: [
              /* @__PURE__ */ jsxDEV(Award, { className: "w-3.5 h-3.5 text-amber-400" }, void 0, false, {
                fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                lineNumber: 46,
                columnNumber: 17
              }, this),
              "MIEJSCE PAMIĘCI NARODOWEJ • SEKTOR POŁUDNIOWO-WSCHODNI (SE-04)"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
              lineNumber: 45,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-1 rounded-full bg-rose-950/80 border border-rose-500/50 text-rose-300 font-mono text-xs font-bold flex items-center gap-1", children: [
              /* @__PURE__ */ jsxDEV(Droplets, { className: "w-3 h-3 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                lineNumber: 50,
                columnNumber: 17
              }, this),
              "POLEGŁA ZA OJCZYZNĘ"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
              lineNumber: 49,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
            lineNumber: 44,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h2", { className: "text-2xl sm:text-3xl font-black text-white font-serif tracking-wide flex items-center gap-3", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Pomnik Bohaterskiej Kotki Matki „Iskra”" }, void 0, false, {
              fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
              lineNumber: 56,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-2xl", children: "🐱🕊️" }, void 0, false, {
              fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
              lineNumber: 57,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
            lineNumber: 55,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-black/40 border border-amber-500/30 backdrop-blur text-xs sm:text-sm text-amber-100/90 leading-relaxed font-sans space-y-2", children: [
            /* @__PURE__ */ jsxDEV("p", { children: [
              /* @__PURE__ */ jsxDEV("strong", { children: "Historia Bohaterskiego Czynu:" }, void 0, false, {
                fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                lineNumber: 62,
                columnNumber: 17
              }, this),
              " ",
              memorial.battleContext,
              " Pod gradem wrogiego ognia i ostrzałem gnid, ",
              /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold", children: "została znaleziona niosąc świeżą wodę naszym walczącym żołnierzom" }, void 0, false, {
                fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                lineNumber: 62,
                columnNumber: 133
              }, this),
              " na pierwszej linii frontu. Oddała życie, by nasi obrońcy mogli przetrwać."
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
              lineNumber: 61,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-amber-200/80 text-xs italic", children: "„Tutaj, w cieniu jej pomnika, jej małe dzieci – drony kotki – mają swoje ładowarki indukcyjne. To dla nich zawsze najbezpieczniejsze miejsce do zabawy, drzemki, mruczenia i odprężenia.”" }, void 0, false, {
              fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
              lineNumber: 64,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
            lineNumber: 60,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
          lineNumber: 43,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col items-center sm:items-end gap-3 shrink-0 w-full sm:w-auto", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-amber-950/60 border border-amber-400/40 text-center sm:text-right font-mono text-xs shadow-lg", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-amber-300/80 text-[11px]", children: "ZŁOŻONE KWIATY PAMIĘCI" }, void 0, false, {
              fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
              lineNumber: 73,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-3xl font-black text-amber-300 flex items-center justify-center sm:justify-end gap-2 mt-1", children: [
              /* @__PURE__ */ jsxDEV("span", { children: memorial.memorialFlowersPlaced }, void 0, false, {
                fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                lineNumber: 75,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(Flower2, { className: "w-6 h-6 text-rose-400 animate-pulse" }, void 0, false, {
                fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                lineNumber: 76,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
              lineNumber: 74,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-amber-400/70 mt-1", children: "Częstotliwość mruczenia: 432 Hz" }, void 0, false, {
              fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
              lineNumber: 78,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
            lineNumber: 72,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handlePlaceFlowers,
              className: "w-full sm:w-auto px-5 py-3 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-mono text-xs font-bold flex items-center justify-center gap-2 shadow-xl shadow-rose-950/60 cursor-pointer active:scale-95 transition-all",
              children: [
                /* @__PURE__ */ jsxDEV(Flower2, { className: "w-4 h-4 text-yellow-300" }, void 0, false, {
                  fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                  lineNumber: 85,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Złóż Świeże Kwiaty Pamięci 💐" }, void 0, false, {
                  fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                  lineNumber: 86,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
              lineNumber: 81,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
          lineNumber: 71,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
        lineNumber: 42,
        columnNumber: 9
      }, this),
      pettingMessage && /* @__PURE__ */ jsxDEV("div", { className: "mt-4 p-3 rounded-2xl bg-amber-500/20 border border-amber-400 text-amber-200 text-xs font-mono font-bold animate-in fade-in slide-in-from-top-2 duration-200 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV(Heart, { className: "w-4 h-4 text-rose-400 animate-bounce" }, void 0, false, {
          fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
          lineNumber: 93,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: pettingMessage }, void 0, false, {
          fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
          lineNumber: 94,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
        lineNumber: 92,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
      lineNumber: 37,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-black text-white font-mono flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
              fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
              lineNumber: 104,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "STREFA ZABAWY I ŁADOWAREK INDUKCYJNYCH PRZY POMNIKU MAMY" }, void 0, false, {
              fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
              lineNumber: 105,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
            lineNumber: 103,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 font-sans mt-0.5", children: "8 małych, nieporadnych dronów-kotków bawi się, śpi i ładuje baterie przy bezpiecznym sercu pomnika." }, void 0, false, {
            fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
            lineNumber: 107,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
          lineNumber: 102,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => {
              kittenDroneEngine.triggerKittenDeathGaze("stealth_gnida_rootkit.bin");
            },
            className: "px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-mono text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-red-950 cursor-pointer active:scale-95 transition-all",
            title: "Przetestuj natychmiastowe mordowanie gnidy wzrokiem przez kotka",
            children: [
              /* @__PURE__ */ jsxDEV(Eye, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
                fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                lineNumber: 120,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Test: Mordowanie Gnidy Wzrokiem 👀⚡" }, void 0, false, {
                fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                lineNumber: 121,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
            lineNumber: 113,
            columnNumber: 13
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
          lineNumber: 112,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
        lineNumber: 101,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4", children: kittens.map((kitten) => {
        const isDeathGazing = kitten.state === "DEATH_GAZE_STARE";
        const isSleeping = kitten.isSleepingNearMom;
        return /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: `relative p-4 rounded-2xl border transition-all duration-300 flex flex-col justify-between space-y-3 group ${isDeathGazing ? "bg-red-950/90 border-red-400 shadow-xl shadow-red-950/80 animate-pulse" : isSleeping ? "bg-amber-950/30 border-amber-500/50 shadow-md shadow-amber-950/30" : "bg-slate-950 border-slate-800 hover:border-amber-400/60"}`,
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-2xl", children: kitten.avatarEmoji }, void 0, false, {
                    fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                    lineNumber: 145,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-black text-white font-mono flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxDEV("span", { children: kitten.name }, void 0, false, {
                        fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                        lineNumber: 148,
                        columnNumber: 25
                      }, this),
                      isSleeping && /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-amber-400", children: "💤" }, void 0, false, {
                        fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                        lineNumber: 149,
                        columnNumber: 40
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                      lineNumber: 147,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 font-mono", children: [
                      "Energia: ",
                      kitten.energyPercent,
                      "%"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                      lineNumber: 151,
                      columnNumber: 23
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                    lineNumber: 146,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                  lineNumber: 144,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: `w-2 h-2 rounded-full ${isDeathGazing ? "bg-red-400 animate-ping" : isSleeping ? "bg-amber-400" : "bg-emerald-400"}` }, void 0, false, {
                  fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                  lineNumber: 157,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                lineNumber: 143,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "space-y-1 text-xs", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-900/80 border border-slate-800 font-sans text-[11px] text-amber-100/90 leading-snug", children: [
                  "„",
                  kitten.cuteAction,
                  "”"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                  lineNumber: 163,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-slate-400 flex justify-between pt-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "Podwarstwa:" }, void 0, false, {
                    fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                    lineNumber: 167,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 truncate max-w-[130px]", children: kitten.currentSublayer }, void 0, false, {
                    fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                    lineNumber: 168,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                  lineNumber: 166,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-mono text-slate-400 flex justify-between", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "Zgładzone spojrzeniem:" }, void 0, false, {
                    fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                    lineNumber: 171,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-rose-400 font-bold", children: [
                    kitten.gnidasKilledByDeathGaze,
                    " gnid"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                    lineNumber: 172,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                  lineNumber: 170,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                lineNumber: 162,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "pt-2 border-t border-slate-800/80 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => handlePetKitten(kitten),
                    className: "flex-1 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-300 font-mono text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-all active:scale-95",
                    children: [
                      /* @__PURE__ */ jsxDEV(Heart, { className: "w-3 h-3 text-rose-400" }, void 0, false, {
                        fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                        lineNumber: 181,
                        columnNumber: 21
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: "Pogłaszcz Kotka" }, void 0, false, {
                        fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                        lineNumber: 182,
                        columnNumber: 21
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                    lineNumber: 177,
                    columnNumber: 19
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => kittenDroneEngine.triggerKittenDeathGaze(`gnida_${kitten.name.toLowerCase()}_target.sys`, kitten.x, kitten.y),
                    className: "p-1.5 rounded-xl bg-red-950 hover:bg-red-900 border border-red-500/60 text-red-300 text-[10px] font-bold cursor-pointer transition-all active:scale-95",
                    title: "Wyślij tego kotka do natychmiastowego mordu wzrokiem",
                    children: /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-3.5 h-3.5" }, void 0, false, {
                      fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                      lineNumber: 190,
                      columnNumber: 21
                    }, this)
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                    lineNumber: 185,
                    columnNumber: 19
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
                lineNumber: 176,
                columnNumber: 17
              }, this)
            ]
          },
          kitten.id,
          true,
          {
            fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
            lineNumber: 133,
            columnNumber: 15
          },
          this
        );
      }) }, void 0, false, {
        fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
        lineNumber: 127,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
      lineNumber: 100,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/MotherCatMemorialView.tsx",
    lineNumber: 35,
    columnNumber: 5
  }, this);
};

