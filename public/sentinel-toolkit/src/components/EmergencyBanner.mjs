import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import { AlertOctagon, Copy, Check, Terminal, Download, ChevronDown, ChevronUp, Zap, Skull } from "/sentinel-toolkit/vendor/lucide-react.js";
import { downloadFullOfflineBundle, downloadFile } from "/sentinel-toolkit/src/utils/offlinePackageExporter.mjs";
import { gnidaSensor, generateAutonomousPythonDaemonScript } from "/sentinel-toolkit/src/utils/gnidaAutoFreezeSensor.mjs";
export const EmergencyBanner = () => {
  const [copiedCmd, setCopiedCmd] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [sensorStatus, setSensorStatus] = useState(() => gnidaSensor.getStatus());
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
  return /* @__PURE__ */ jsxDEV("div", { className: "bg-gradient-to-r from-red-950 via-slate-900 to-purple-950 border-y border-red-800/40 py-3 px-4 shadow-inner", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs sm:text-sm", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-2 bg-red-600/20 text-red-400 rounded-lg border border-red-500/30 flex-shrink-0 animate-bounce", children: /* @__PURE__ */ jsxDEV(AlertOctagon, { className: "w-5 h-5" }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 33,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 32,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "font-semibold text-white flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Program blokuje pulpit lub wyskakujące okna? Szybkie odblokowanie:" }, void 0, false, {
              fileName: "/app/applet/src/components/EmergencyBanner.tsx",
              lineNumber: 37,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "hidden sm:inline-block px-2 py-0.5 text-[10px] bg-red-600 text-white rounded font-mono font-bold", children: "Ctrl + Win + D" }, void 0, false, {
              fileName: "/app/applet/src/components/EmergencyBanner.tsx",
              lineNumber: 38,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 36,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-slate-300 text-xs", children: [
            "Użyj ",
            /* @__PURE__ */ jsxDEV("kbd", { className: "px-1.5 py-0.5 bg-slate-800 text-red-300 rounded font-mono border border-slate-700", children: "Ctrl + Win + D" }, void 0, false, {
              fileName: "/app/applet/src/components/EmergencyBanner.tsx",
              lineNumber: 43,
              columnNumber: 20
            }, this),
            " (Nowy Czysty Pulpit), ",
            /* @__PURE__ */ jsxDEV("kbd", { className: "px-1.5 py-0.5 bg-slate-800 text-red-300 rounded font-mono border border-slate-700", children: "Ctrl + Shift + Esc" }, void 0, false, {
              fileName: "/app/applet/src/components/EmergencyBanner.tsx",
              lineNumber: 43,
              columnNumber: 162
            }, this),
            " lub pobierz gotowy pakiet offline."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 42,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 35,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmergencyBanner.tsx",
        lineNumber: 31,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap items-center gap-2 w-full md:w-auto justify-end", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => {
              if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("sentinel:kill-work-destroyer"));
                window.dispatchEvent(new CustomEvent("sentinel:kill-all-gnidas"));
              }
            },
            className: "flex items-center space-x-1.5 px-3 py-1.5 bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white rounded-lg border border-red-400 text-xs font-black font-mono shadow-md shadow-red-950 transition-all cursor-pointer animate-pulse active:scale-95",
            title: "Rozkaz bojowy: Natychmiast ubij gnidę niszczącą naszą pracę (Kill Work-Destroyer Gnida)",
            children: [
              /* @__PURE__ */ jsxDEV(Skull, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 60,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Ubij Gnidę Niszczącą Pracę" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 61,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 50,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("div", { className: "hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-500/60 text-emerald-300 font-mono text-[11px] shadow-sm", children: [
          /* @__PURE__ */ jsxDEV(Zap, { className: "w-3 h-3 text-yellow-300 animate-pulse" }, void 0, false, {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 66,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "font-bold", children: "Czujnik Gnid:" }, void 0, false, {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 67,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-white", children: "Auto-Freeze (0 ms)" }, void 0, false, {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 68,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "px-1 py-0.2 rounded bg-emerald-900 text-[10px] text-emerald-200", children: [
            sensorStatus.totalAutoFrozen,
            " zamrożonych"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 69,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 65,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: downloadFullOfflineBundle,
            className: "flex items-center space-x-1.5 px-3 py-1.5 bg-gradient-to-r from-purple-700 to-pink-700 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg border border-purple-500/40 text-xs font-bold shadow-md shadow-purple-950 transition-all cursor-pointer",
            title: "Pobierz kompletny pakiet skryptów ratunkowych .bat i .py działający 100% bez internetu",
            children: [
              /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 80,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Pakiet Offline" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 81,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 75,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleDownloadDaemon,
            className: "flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-lg border border-emerald-600 text-xs font-bold font-mono transition-all cursor-pointer",
            title: "Pobierz autonomiczny daemon czujnika gnid w tle (gnida_auto_freeze_daemon.py)",
            children: [
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-yellow-300" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 89,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Daemon .py" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 90,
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
            onClick: () => handleCopy("taskkill /F /IM flutter_runner.exe /T", "cmd1"),
            className: "flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg border border-slate-700 text-xs font-mono transition-all cursor-pointer",
            title: "Kopiuj polecenie taskkill dla Windows",
            children: [
              /* @__PURE__ */ jsxDEV(Terminal, { className: "w-3.5 h-3.5 text-red-400" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 98,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "taskkill Flutter" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 99,
                columnNumber: 13
              }, this),
              copiedCmd === "cmd1" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3 h-3 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 101,
                columnNumber: 15
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3 h-3 text-slate-400" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 103,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 93,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setExpanded(!expanded),
            className: "flex items-center space-x-1 px-2.5 py-1.5 bg-red-950/60 hover:bg-red-900/60 text-red-300 rounded-lg border border-red-800/60 text-xs transition-colors cursor-pointer",
            children: [
              /* @__PURE__ */ jsxDEV("span", { children: expanded ? "Zwiń" : "Więcej skrótów" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 111,
                columnNumber: 13
              }, this),
              expanded ? /* @__PURE__ */ jsxDEV(ChevronUp, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 112,
                columnNumber: 25
              }, this) : /* @__PURE__ */ jsxDEV(ChevronDown, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 112,
                columnNumber: 65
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
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmergencyBanner.tsx",
        lineNumber: 48,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/EmergencyBanner.tsx",
      lineNumber: 30,
      columnNumber: 7
    }, this),
    expanded && /* @__PURE__ */ jsxDEV("div", { className: "mt-3 pt-3 border-t border-red-900/40 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 bg-slate-950/60 rounded-lg border border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-emerald-400 block mb-1", children: "0. Autonomiczny Daemon w Tle" }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 121,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-slate-400 text-[11px] mb-2", children: "Automatyczny czujnik Gnid w Pythonie. Działa jako demon bez UI i natychmiast zamraża procesy w RAM." }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 122,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between bg-slate-900 px-2 py-1 rounded", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-300 font-mono truncate text-[10px]", children: "python 0_gnida_auto_freeze_daemon.py" }, void 0, false, {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 126,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy("python 0_gnida_auto_freeze_daemon.py", "cmd0"),
              className: "ml-1 text-slate-400 hover:text-white cursor-pointer",
              children: copiedCmd === "cmd0" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3 h-3 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 133,
                columnNumber: 41
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3 h-3" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 133,
                columnNumber: 90
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/EmergencyBanner.tsx",
              lineNumber: 129,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 125,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmergencyBanner.tsx",
        lineNumber: 120,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 bg-slate-950/60 rounded-lg border border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-red-400 block mb-1", children: "1. Nowy Pulpit Wirtualny" }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 139,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-slate-400 text-[11px] mb-2", children: "Przenosi Cię na wolną przestrzeń roboczą, na której nakładka nie istnieje." }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 140,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("code", { className: "block bg-slate-900 px-2 py-1 rounded text-red-300 font-mono", children: "Ctrl + Win + D" }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 143,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmergencyBanner.tsx",
        lineNumber: 138,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 bg-slate-950/60 rounded-lg border border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-purple-400 block mb-1", children: "2. Trwałe Unieruchomienie" }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 149,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-slate-400 text-[11px] mb-2", children: "Zamraża wątki w pamięci RAM i odbiera prawa plikowi .exe na dysku." }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 150,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between bg-slate-900 px-2 py-1 rounded", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-purple-300 font-mono truncate text-[10px]", children: "icacls *flutter* /deny Everyone:(X,W)" }, void 0, false, {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 154,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy("icacls *flutter* /deny Everyone:(X,W)", "cmd2"),
              className: "ml-1 text-slate-400 hover:text-white cursor-pointer",
              children: copiedCmd === "cmd2" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3 h-3 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 161,
                columnNumber: 41
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3 h-3" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 161,
                columnNumber: 90
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/EmergencyBanner.tsx",
              lineNumber: 157,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 153,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmergencyBanner.tsx",
        lineNumber: 148,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 bg-slate-950/60 rounded-lg border border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-cyan-400 block mb-1", children: "3. PowerShell Force Kill" }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 167,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-slate-400 text-[11px] mb-2", children: "Ubija procesy z załadowanym silnikiem Flutter DLL." }, void 0, false, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 168,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between bg-slate-900 px-2 py-1 rounded", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-mono truncate text-[10px]", children: "Stop-Process -Name *flutter* -Force" }, void 0, false, {
            fileName: "/app/applet/src/components/EmergencyBanner.tsx",
            lineNumber: 172,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleCopy("Stop-Process -Name *flutter* -Force", "ps1"),
              className: "ml-1 text-slate-400 hover:text-white cursor-pointer",
              children: copiedCmd === "ps1" ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3 h-3 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 179,
                columnNumber: 40
              }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3 h-3" }, void 0, false, {
                fileName: "/app/applet/src/components/EmergencyBanner.tsx",
                lineNumber: 179,
                columnNumber: 89
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/EmergencyBanner.tsx",
              lineNumber: 175,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/EmergencyBanner.tsx",
          lineNumber: 171,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/EmergencyBanner.tsx",
        lineNumber: 166,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/EmergencyBanner.tsx",
      lineNumber: 119,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/EmergencyBanner.tsx",
    lineNumber: 29,
    columnNumber: 5
  }, this);
};

