import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  ShieldCheck,
  Scissors,
  HardDrive,
  RefreshCw,
  CheckCircle2,
  Shield
} from "/sentinel-shield/vendor/lucide-react.js";
import { adwarePopupDestroyer } from "/sentinel-shield/src/utils/adwarePopupDestroyer.mjs";
import { hexLaserBarrierSystem } from "/sentinel-shield/src/utils/hexagonalLaserBarrierSystem.mjs";
import { gnidaSensorsMatrix } from "/sentinel-shield/src/utils/gnidaSensorsMatrix.mjs";
export const ScreenOneDefensePrevention = ({ onNotify }) => {
  const [adwareTargets, setAdwareTargets] = useState(() => adwarePopupDestroyer.getTargets());
  const [isDefragmenting, setIsDefragmenting] = useState(false);
  const [defragProgress, setDefragProgress] = useState(100);
  const [preventiveShieldActive, setPreventiveShieldActive] = useState(true);
  const [topMostStrippedCount, setTopMostStrippedCount] = useState(14);
  const [defragCyclesCount, setDefragCyclesCount] = useState(6);
  const [reclaimedRamMb, setReclaimedRamMb] = useState(342.8);
  const [memoryGrid, setMemoryGrid] = useState(() => {
    return Array.from({ length: 32 }, (_, i) => {
      const isInfected = [3, 7, 12, 18, 23, 29].includes(i);
      return {
        id: i,
        status: isInfected ? "infected" : "clean",
        processName: isInfected ? `malware_cluster_${i}.dll` : `sys_kernel_page_${i}.sys`,
        address: `0x7FFF_${(i * 1024).toString(16).toUpperCase().padStart(4, "0")}`,
        sizeKb: Math.floor(Math.random() * 4096) + 512
      };
    });
  });
  useEffect(() => {
    const unsub = adwarePopupDestroyer.subscribe(setAdwareTargets);
    return () => unsub();
  }, []);
  const handleDecapitateAll = () => {
    const { killedCount, purgedKeys } = adwarePopupDestroyer.killAllAdwareAndPopups();
    setTopMostStrippedCount((prev) => prev + killedCount);
    gnidaSensorsMatrix.triggerGnidaRecognition(
      "SENSOR_DWM_SCREEN",
      "hostile_popup_matrix.exe",
      9210,
      "Dekapitacja Okien Popup & TopMost Stripper",
      `Ścięto nagłówki ${killedCount} wrogich okien HWND, usunięto WS_EX_TOPMOST i zerowano Z-Order pulpitu.`
    );
    onNotify(`✂️ DEKAPITACJA ZAKOŃCZONA: Zlikwidowano ${killedCount} okien adware, zresetowano Z-Order i wyczyszczono ${purgedKeys} wpisów rejestru!`);
  };
  const handleSingleDecapitation = (id, name) => {
    adwarePopupDestroyer.decapitateTarget(id, "KILL_GNIDA_STRIKE");
    setTopMostStrippedCount((prev) => prev + 1);
    onNotify(`✂️ Zdekapitowano okno: ${name} (HWND zwolniony, zresetowano pozycję kursora)`);
  };
  const handleRunGnidaDefragmentation = () => {
    if (isDefragmenting) return;
    setIsDefragmenting(true);
    setDefragProgress(0);
    const interval = setInterval(() => {
      setDefragProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDefragmenting(false);
          setDefragCyclesCount((c) => c + 1);
          setReclaimedRamMb((r) => Number((r + 48.6).toFixed(1)));
          setMemoryGrid((grid) => grid.map((b) => ({
            ...b,
            status: b.status === "infected" ? "defragmented" : "clean"
          })));
          onNotify("🧩 DEFRAGMENTACJA GNID UKOŃCZONA: Rozbito klastry malware w RAM, zoptymalizowano tablice deskryptorów i odzyskano 48.6 MB!");
          return 100;
        }
        return prev + 15;
      });
    }, 180);
  };
  const togglePreventiveShield = () => {
    const newState = !preventiveShieldActive;
    setPreventiveShieldActive(newState);
    if (newState) {
      hexLaserBarrierSystem.activateInstantly();
      onNotify("🛡️ TARCZA PREWENCYJNA: Włączono automatyczne filtrowanie socketów i prewencję autostartu.");
    } else {
      onNotify("⚠️ TARCZA PREWENCYJNA: Przełączono w tryb pasywny.");
    }
  };
  const activePopups = adwareTargets.filter((t) => !t.isDecapitated);
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6 animate-in fade-in duration-300", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-3xl bg-zinc-950/90 border border-white/10 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3.5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 bg-zinc-900 border border-amber-500/30 rounded-2xl text-amber-400 shadow-md", children: /* @__PURE__ */ jsxDEV(Shield, { className: "w-6 h-6" }, void 0, false, {
          fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
          lineNumber: 118,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
          lineNumber: 117,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("h2", { className: "text-lg font-bold font-mono text-white uppercase tracking-wider", children: "EKRAN 1: PREWENCJA & DEKAPITACJA I DEFRAGMENTACJA GNID" }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 122,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full bg-zinc-900 border border-amber-500/40 text-amber-300 text-[10px] font-mono font-medium", children: "MODUŁ OBRONNO-ZAPOBIEGAWCZY" }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 125,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
            lineNumber: 121,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 font-sans mt-0.5", children: "Usuwanie agresywnych flag TopMost, unieważnianie deskryptorów HWND, prewencyjne rozbijanie skondensowanych struktur malware w pamięci RAM." }, void 0, false, {
            fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
            lineNumber: 129,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
          lineNumber: 120,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
        lineNumber: 116,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: togglePreventiveShield,
          className: `px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 border transition-all cursor-pointer shadow-md ${preventiveShieldActive ? "bg-zinc-900 border-emerald-500/40 text-emerald-300" : "bg-zinc-950 border-white/10 text-slate-400"}`,
          children: [
            /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 144,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: [
              "Tarcza Prewencyjna: ",
              preventiveShieldActive ? "AKTYWNA" : "CZUWANIE"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 145,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
          lineNumber: 136,
          columnNumber: 11
        },
        this
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
        lineNumber: 135,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
      lineNumber: 115,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-5", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-3xl bg-zinc-950/85 border border-white/10 shadow-2xl flex flex-col justify-between space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-white/10 pb-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-zinc-900 border border-rose-500/30 text-rose-400", children: /* @__PURE__ */ jsxDEV(Scissors, { className: "w-5 h-5" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 161,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 160,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold font-mono text-slate-100 uppercase tracking-wide", children: "Dekapitacja Okien HWND & TopMost" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                  lineNumber: 164,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400", children: "Ścinanie flag WS_EX_TOPMOST, zerowanie Z-Order i uwalnianie kursora myszy." }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                  lineNumber: 167,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 163,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 159,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-1 rounded-full bg-rose-950/70 border border-rose-500/40 text-rose-300 text-xs font-mono font-bold", children: [
              activePopups.length,
              " Aktywnych"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 173,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
            lineNumber: 158,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-3 gap-2 text-center font-mono", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-2xl bg-zinc-900/90 border border-white/5", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 uppercase", children: "Ścięte TopMost" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 181,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-base font-black text-rose-300 mt-0.5", children: topMostStrippedCount }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 182,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 180,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-2xl bg-zinc-900/90 border border-white/5", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 uppercase", children: "Unieważnione HWND" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 185,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-base font-black text-amber-300 mt-0.5", children: topMostStrippedCount * 3 }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 186,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 184,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-2xl bg-zinc-900/90 border border-white/5", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 uppercase", children: "Czas Reakcji" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 189,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-base font-black text-emerald-400 mt-0.5", children: "0.0 ms" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 190,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 188,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
            lineNumber: 179,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-2 max-h-56 overflow-y-auto pr-1", children: activePopups.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-zinc-900/40 border border-emerald-500/20 text-center text-xs text-emerald-300 font-mono flex items-center justify-center gap-2", children: [
            /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 198,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Wszystkie wrogie okna zostały ścięte i zneutralizowane. Pulpit bezpieczny." }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 199,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
            lineNumber: 197,
            columnNumber: 17
          }, this) : activePopups.map((popup) => /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: "p-3 rounded-2xl bg-zinc-900/80 border border-rose-500/20 hover:border-rose-500/40 transition-all flex items-center justify-between gap-3 text-xs font-mono",
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "space-y-0.5", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-slate-200", children: popup.title }, void 0, false, {
                      fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                      lineNumber: 209,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] px-1.5 py-0.2 rounded bg-rose-950 text-rose-300 border border-rose-800", children: [
                      "PID: ",
                      popup.pid
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                      lineNumber: 210,
                      columnNumber: 25
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                    lineNumber: 208,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 font-sans", children: [
                    "HWND: ",
                    /* @__PURE__ */ jsxDEV("code", { className: "text-amber-300 font-mono", children: popup.hwnd }, void 0, false, {
                      fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                      lineNumber: 215,
                      columnNumber: 31
                    }, this),
                    " • Typ: ",
                    /* @__PURE__ */ jsxDEV("code", { className: "text-slate-300 font-mono", children: popup.popupType }, void 0, false, {
                      fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                      lineNumber: 215,
                      columnNumber: 101
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                    lineNumber: 214,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                  lineNumber: 207,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => handleSingleDecapitation(popup.id, popup.title),
                    className: "px-2.5 py-1.5 rounded-xl bg-zinc-950 hover:bg-rose-950 border border-rose-500/40 text-rose-300 text-xs font-mono font-bold flex items-center gap-1 cursor-pointer transition-all shrink-0",
                    title: "Śnij to okno i usuń flagę TopMost",
                    children: [
                      /* @__PURE__ */ jsxDEV(Scissors, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
                        fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                        lineNumber: 224,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: "Śnij" }, void 0, false, {
                        fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                        lineNumber: 225,
                        columnNumber: 23
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                    lineNumber: 219,
                    columnNumber: 21
                  },
                  this
                )
              ]
            },
            popup.id,
            true,
            {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 203,
              columnNumber: 19
            },
            this
          )) }, void 0, false, {
            fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
            lineNumber: 195,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
          lineNumber: 157,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleDecapitateAll,
            className: "w-full py-3.5 px-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-rose-500/40 hover:border-rose-400 text-rose-200 hover:text-white font-mono font-bold text-xs flex items-center justify-center gap-2 shadow-xl active:translate-y-0.5 transition-all cursor-pointer",
            children: [
              /* @__PURE__ */ jsxDEV(Scissors, { className: "w-4 h-4 text-rose-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 238,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "WYKONAJ MASOWĄ DEKAPITACJĘ WSZYSTKICH OKIEN (TOPMOST STRIPPER)" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 239,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
            lineNumber: 234,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
        lineNumber: 156,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-5 rounded-3xl bg-zinc-950/85 border border-white/10 shadow-2xl flex flex-col justify-between space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-white/10 pb-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-zinc-900 border border-cyan-500/30 text-cyan-400", children: /* @__PURE__ */ jsxDEV(HardDrive, { className: "w-5 h-5" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 251,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 250,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold font-mono text-slate-100 uppercase tracking-wide", children: "Defragmentacja Gnid & Pamięci RAM" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                  lineNumber: 254,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400", children: "Rozbijanie sklejonych klastrów malware w RAM DDR5 i czyszczenie stron pamięci." }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                  lineNumber: 257,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 253,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 249,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold", children: [
              defragCyclesCount,
              " Cykli Wykonanych"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 263,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
            lineNumber: 248,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-3 gap-2 text-center font-mono", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-2xl bg-zinc-900/90 border border-white/5", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 uppercase", children: "Odzyskany RAM" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 271,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-base font-black text-cyan-300 mt-0.5", children: [
                reclaimedRamMb,
                " MB"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 272,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 270,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-2xl bg-zinc-900/90 border border-white/5", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 uppercase", children: "Stan Pamięci" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 275,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-base font-black text-emerald-400 mt-0.5", children: "ZOPTYMALIZOWANY" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 276,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 274,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-2xl bg-zinc-900/90 border border-white/5", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 uppercase", children: "Integralność Stron" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 279,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-base font-black text-amber-300 mt-0.5", children: "100.0%" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 280,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 278,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
            lineNumber: 269,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-[10px] font-mono text-slate-400", children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Macierz Stron Pamięci DDR5 (32 Klastry):" }, void 0, false, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 287,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded bg-emerald-500 inline-block" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                    lineNumber: 289,
                    columnNumber: 61
                  }, this),
                  " Czyste"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                  lineNumber: 289,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded bg-rose-500 inline-block" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                    lineNumber: 290,
                    columnNumber: 61
                  }, this),
                  " Skażone Gnidą"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                  lineNumber: 290,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded bg-cyan-400 inline-block" }, void 0, false, {
                    fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                    lineNumber: 291,
                    columnNumber: 61
                  }, this),
                  " Zdefragmentowane"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                  lineNumber: 291,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 288,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 286,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-8 gap-1.5 p-3 rounded-2xl bg-zinc-900/80 border border-white/5", children: memoryGrid.map((block) => /* @__PURE__ */ jsxDEV(
              "div",
              {
                className: `h-7 rounded-lg border flex items-center justify-center font-mono text-[9px] font-bold transition-all cursor-help ${block.status === "infected" ? "bg-rose-950/80 border-rose-500 text-rose-200 animate-pulse" : block.status === "defragmented" ? "bg-cyan-950/80 border-cyan-400 text-cyan-200" : "bg-zinc-950 border-white/10 text-slate-400 hover:border-emerald-500/40 hover:text-emerald-300"}`,
                title: `${block.processName} (${block.address}) - ${block.sizeKb} KB`,
                children: block.id.toString().padStart(2, "0")
              },
              block.id,
              false,
              {
                fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                lineNumber: 297,
                columnNumber: 19
              },
              this
            )) }, void 0, false, {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 295,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
            lineNumber: 285,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
          lineNumber: 247,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
          isDefragmenting && /* @__PURE__ */ jsxDEV("div", { className: "w-full bg-zinc-900 rounded-full h-2 overflow-hidden border border-white/10", children: /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: "bg-cyan-400 h-full transition-all duration-150",
              style: { width: `${defragProgress}%` }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 319,
              columnNumber: 17
            },
            this
          ) }, void 0, false, {
            fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
            lineNumber: 318,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleRunGnidaDefragmentation,
              disabled: isDefragmenting,
              className: "w-full py-3.5 px-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-cyan-500/40 hover:border-cyan-400 text-cyan-200 hover:text-white font-mono font-bold text-xs flex items-center justify-center gap-2 shadow-xl active:translate-y-0.5 transition-all cursor-pointer disabled:opacity-50",
              children: [
                /* @__PURE__ */ jsxDEV(RefreshCw, { className: `w-4 h-4 text-cyan-400 ${isDefragmenting ? "animate-spin" : ""}` }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                  lineNumber: 331,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: isDefragmenting ? `DEFRAGMENTACJA W TOKU (${defragProgress}%)...` : "ROZPOCZNIJ DEFRAGMENTACJĘ GNID W RAM (COMPACT MEMORY)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
                  lineNumber: 332,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
              lineNumber: 326,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
          lineNumber: 316,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
        lineNumber: 246,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
      lineNumber: 151,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ScreenOneDefensePrevention.tsx",
    lineNumber: 113,
    columnNumber: 5
  }, this);
};

