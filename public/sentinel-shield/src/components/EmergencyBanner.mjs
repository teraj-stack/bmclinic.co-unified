import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import { AlertOctagon, Copy, Check, Terminal, ChevronDown, ChevronUp, Zap, ShieldCheck, HardDrive } from "/sentinel-shield/vendor/lucide-react.js";
import { downloadCompleteOfflineStandaloneBundle } from "/sentinel-shield/src/utils/offlineStandaloneEnvironment.mjs";
import { downloadFile } from "/sentinel-shield/src/utils/offlinePackageExporter.mjs";
import { gnidaSensor, generateAutonomousPythonDaemonScript } from "/sentinel-shield/src/utils/gnidaAutoFreezeSensor.mjs";
import { hexLaserBarrierSystem } from "/sentinel-shield/src/utils/hexagonalLaserBarrierSystem.mjs";
import { AcousticAlertMonitor } from "/sentinel-shield/src/components/AcousticAlertMonitor.mjs";
export const EmergencyBanner = () => {
  const [copiedCmd, setCopiedCmd] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [sensorStatus, setSensorStatus] = useState(() => gnidaSensor.getStatus());
  const [hexActivated, setHexActivated] = useState(false);
  const [empActive, setEmpActive] = useState(false);
  useEffect(() => {
    const unsub = gnidaSensor.subscribe((status) => {
      setSensorStatus(status);
    });
    return unsub;
  }, []);
  const handleCopy = (cmd, id) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2e3);
  };
  const handleDownloadDaemon = () => {
    downloadFile("0_gnida_auto_freeze_daemon.py", generateAutonomousPythonDaemonScript(), "text/x-python");
  };
  const handleTriggerHexBarrier = () => {
    hexLaserBarrierSystem.activateInstantly();
    setHexActivated(true);
    setTimeout(() => setHexActivated(false), 2500);
  };
  const handleTriggerEmpWave = () => {
    hexLaserBarrierSystem.triggerElectromagneticWavePenetration("Cała Sieć i Urządzenie");
    setEmpActive(true);
    setTimeout(() => setEmpActive(false), 2500);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "bg-zinc-950/95 border-y border-white/10 py-2.5 px-4 shadow-xl backdrop-blur-xl", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs sm:text-sm", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-2 bg-zinc-900 text-amber-400 rounded-xl border border-amber-500/20 flex-shrink-0", children: /* @__PURE__ */ jsxDEV(AlertOctagon, { className: "w-4 h-4" }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 50,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 49,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "font-semibold text-slate-100 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Program blokuje pulpit lub wyskakujące okna? Szybkie odblokowanie:" }, void 0, false, {
              fileName: "/app/applet/src/components/EmergencyBanner.tsx",
              lineNumber: 54,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "hidden sm:inline-block px-2 py-0.5 text-[10px] bg-zinc-900 border border-amber-500/30 text-amber-300 rounded font-mono font-medium", children: "Ctrl + Win + D" }, void 0, false, {
              fileName: "/app/applet/src/components/EmergencyBanner.tsx",
              lineNumber: 55,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 53,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-slate-400 text-xs", children: [
            "Użyj ",
            /* @__PURE__ */ jsxDEV("kbd", { className: "px-1.5 py-0.5 bg-zinc-900 text-amber-300 rounded font-mono border border-white/10", children: "Ctrl + Win + D" }, void 0, false, {
              fileName: "/app/applet/src/components/EmergencyBanner.tsx",
              lineNumber: 60,
              columnNumber: 20
            }, this),
            " (Nowy Czysty Pulpit), aktywuj barierę lub zrzuć autonomiczny pakiet offline."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 59,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 52,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmergencyBanner.tsx",
        lineNumber: 48,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap items-center gap-2 w-full md:w-auto justify-end", children: [
        /* @__PURE__ */ jsxDEV(AcousticAlertMonitor, { compact: true }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 67,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleTriggerEmpWave,
            className: `flex items-center space-x-1.5 px-3 py-1.5 rounded-xl font-mono font-medium text-xs shadow-md transition-all cursor-pointer ${empActive ? "bg-cyan-950 text-cyan-200 border border-cyan-400" : "bg-zinc-900 hover:bg-zinc-800 text-cyan-300 border border-cyan-500/30"}`,
            title: "Uruchamia falę elektromagnetyczną penetrującą magistrale",
            children: [
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 79,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: empActive ? "⚡ FALA EM NADAWANA" : "⚡ Fala EM" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 80,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 70,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleTriggerHexBarrier,
            className: `flex items-center space-x-1.5 px-3 py-1.5 rounded-xl font-mono font-medium text-xs shadow-md transition-all cursor-pointer ${hexActivated ? "bg-amber-950 text-amber-200 border border-amber-400" : "bg-zinc-900 hover:bg-zinc-800 text-amber-300 border border-amber-500/30"}`,
            title: "Natychmiastowo aktywuje laserową barierę heksagonalną (0 ms)",
            children: [
              /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5 text-amber-400" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 93,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: hexActivated ? "🛡️ BARIERA AKTYWNA" : "🛡️ Bariera" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 94,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 84,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: downloadCompleteOfflineStandaloneBundle,
            className: "flex items-center space-x-1.5 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-slate-300 hover:text-white rounded-xl border border-white/10 text-xs font-mono font-medium shadow-md transition-all cursor-pointer",
            title: "Pobierz kompletny pakiet samootwierający się .bat, .py i .html (100% offline, zero-install)",
            children: [
              /* @__PURE__ */ jsxDEV(HardDrive, { className: "w-3.5 h-3.5 text-amber-400" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 103,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Zrzut Offline" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 104,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 98,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleDownloadDaemon,
            className: "flex items-center space-x-1.5 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-emerald-300 rounded-xl border border-emerald-500/30 text-xs font-medium font-mono transition-all cursor-pointer",
            title: "Pobierz autonomiczny daemon czujnika gnid w tle (gnida_auto_freeze_daemon.py)",
            children: [
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 112,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Daemon .py" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 113,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 107,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => handleCopy("taskkill /F /IM flutter_runner.exe /T", "cmd1"),
            className: "flex items-center space-x-1.5 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-slate-300 hover:text-white rounded-xl border border-white/10 text-xs font-mono transition-all cursor-pointer",
            title: "Kopiuj polecenie taskkill dla Windows",
            children: [
              /* @__PURE__ */ jsxDEV(Terminal, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 121,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "taskkill" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 122,
                columnNumber: 13
              }, this),
              copiedCmd === "cmd1" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3 h-3 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 124,
                columnNumber: 15
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3 h-3 text-slate-400" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 126,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 116,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setExpanded(!expanded),
            className: "flex items-center space-x-1 px-2.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-slate-300 rounded-xl border border-white/10 text-xs transition-colors cursor-pointer",
            children: [
              /* @__PURE__ */ jsxDEV("span", { children: expanded ? "Zwiń" : "Skróty" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 134,
                columnNumber: 13
              }, this),
              expanded ? /* @__PURE__ */ jsxDEV(ChevronUp, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 135,
                columnNumber: 25
              }, this) : /* @__PURE__ */ jsxDEV(ChevronDown, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 135,
                columnNumber: 65
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 130,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmergencyBanner.tsx",
        lineNumber: 65,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/EmergencyBanner.tsx",
      lineNumber: 47,
      columnNumber: 7
    }, this),
    expanded && /* @__PURE__ */ jsxDEV("div", { className: "mt-3 pt-3 border-t border-red-900/40 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 bg-slate-950/60 rounded-lg border border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-emerald-400 block mb-1", children: "0. Autonomiczny Daemon w Tle" }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 145,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-slate-400 text-[11px] mb-2", children: "Automatyczny czujnik Gnid w Pythonie. Działa jako demon bez UI i natychmiast zamraża procesy w RAM." }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 146,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between bg-slate-900 px-2 py-1 rounded", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-300 font-mono truncate text-[10px]", children: "python 0_gnida_auto_freeze_daemon.py" }, void 0, false, {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 150,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy("python 0_gnida_auto_freeze_daemon.py", "cmd0"),
              className: "ml-1 text-slate-400 hover:text-white cursor-pointer",
              children: copiedCmd === "cmd0" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3 h-3 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 157,
                columnNumber: 41
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3 h-3" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 157,
                columnNumber: 90
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/EmergencyBanner.tsx",
              lineNumber: 153,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 149,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmergencyBanner.tsx",
        lineNumber: 144,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 bg-slate-950/60 rounded-lg border border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-red-400 block mb-1", children: "1. Nowy Pulpit Wirtualny" }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 163,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-slate-400 text-[11px] mb-2", children: "Przenosi Cię na wolną przestrzeń roboczą, na której nakładka nie istnieje." }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 164,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("code", { className: "block bg-slate-900 px-2 py-1 rounded text-red-300 font-mono", children: "Ctrl + Win + D" }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 167,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmergencyBanner.tsx",
        lineNumber: 162,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 bg-slate-950/60 rounded-lg border border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-purple-400 block mb-1", children: "2. Trwałe Unieruchomienie" }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 173,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-slate-400 text-[11px] mb-2", children: "Zamraża wątki w pamięci RAM i odbiera prawa plikowi .exe na dysku." }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 174,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between bg-slate-900 px-2 py-1 rounded", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-purple-300 font-mono truncate text-[10px]", children: "icacls *flutter* /deny Everyone:(X,W)" }, void 0, false, {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 178,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy("icacls *flutter* /deny Everyone:(X,W)", "cmd2"),
              className: "ml-1 text-slate-400 hover:text-white cursor-pointer",
              children: copiedCmd === "cmd2" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3 h-3 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 185,
                columnNumber: 41
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3 h-3" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 185,
                columnNumber: 90
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/EmergencyBanner.tsx",
              lineNumber: 181,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 177,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmergencyBanner.tsx",
        lineNumber: 172,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 bg-slate-950/60 rounded-lg border border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-cyan-400 block mb-1", children: "3. PowerShell Force Kill" }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 191,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-slate-400 text-[11px] mb-2", children: "Ubija procesy z załadowanym silnikiem Flutter DLL." }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 192,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between bg-slate-900 px-2 py-1 rounded", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-mono truncate text-[10px]", children: "Stop-Process -Name *flutter* -Force" }, void 0, false, {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 196,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy("Stop-Process -Name *flutter* -Force", "ps1"),
              className: "ml-1 text-slate-400 hover:text-white cursor-pointer",
              children: copiedCmd === "ps1" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3 h-3 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 203,
                columnNumber: 40
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3 h-3" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 203,
                columnNumber: 89
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/EmergencyBanner.tsx",
              lineNumber: 199,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 195,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmergencyBanner.tsx",
        lineNumber: 190,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/EmergencyBanner.tsx",
      lineNumber: 143,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/EmergencyBanner.tsx",
    lineNumber: 46,
    columnNumber: 5
  }, this);
};

