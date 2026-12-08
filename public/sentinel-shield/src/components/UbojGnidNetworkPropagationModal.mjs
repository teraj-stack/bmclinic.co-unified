import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import {
  X,
  Network,
  Download,
  Server,
  Activity,
  Cpu,
  HardDrive,
  Wifi,
  Send
} from "/sentinel-shield/vendor/lucide-react.js";
import {
  ubojGnidNetworkPropagation
} from "/sentinel-shield/src/utils/ubojGnidNetworkPropagation.mjs";
export const UbojGnidNetworkPropagationModal = ({ isOpen, onClose }) => {
  const [propState, setPropState] = useState(() => ubojGnidNetworkPropagation.getState());
  const [selectedSubCmd, setSelectedSubCmd] = useState(null);
  const [customThreatTarget, setCustomThreatTarget] = useState("flutter_desktop_overlay.exe / stealth_miner.exe");
  const [activeTab, setActiveTab] = useState("COMMANDS_TABLE");
  useEffect(() => {
    const unsub = ubojGnidNetworkPropagation.subscribe((s) => {
      setPropState(s);
    });
    return unsub;
  }, []);
  if (!isOpen) return null;
  const handleBroadcastNow = () => {
    ubojGnidNetworkPropagation.broadcastUbojGnidCommand(customThreatTarget);
  };
  const handleDownloadPython = () => {
    const script = ubojGnidNetworkPropagation.generatePythonBroadcasterScript();
    const blob = new Blob([script], { type: "text/x-python;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `uboj_gnid_network_broadcaster_${Date.now()}.py`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const handleDownloadPowerShell = () => {
    const script = ubojGnidNetworkPropagation.generatePowerShellBroadcasterScript();
    const blob = new Blob([script], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Invoke-UbojGnidNetworkBroadcast_${Date.now()}.ps1`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200", children: /* @__PURE__ */ jsxDEV("div", { className: "relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-3xl bg-slate-950 border-2 border-cyan-500/80 shadow-[0_0_60px_rgba(6,182,212,0.35)] overflow-hidden", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "p-5 border-b border-cyan-500/30 bg-gradient-to-r from-cyan-950/80 via-slate-950 to-rose-950/80 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-2xl bg-cyan-900/60 border border-cyan-500/80 text-cyan-300 shadow-md", children: /* @__PURE__ */ jsxDEV(Network, { className: "w-6 h-6 animate-pulse" }, void 0, false, {
          fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
          lineNumber: 71,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
          lineNumber: 70,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "text-lg font-black font-mono text-white tracking-wider", children: "ROZCHODZENIE PO SIECI ROZKAZU: UBÓJ GNID" }, void 0, false, {
              fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
              lineNumber: 75,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-950 border border-cyan-500 text-cyan-300", children: "PAKIET 6 POLECEŃ (0 MS)" }, void 0, false, {
              fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
              lineNumber: 78,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 74,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 font-mono mt-0.5", children: "Wielokanałowa propagacja pakietu dekapitacji i defragmentacji: THz Optical Bus, Multicast UDP (239.255.42.99:9876), PCIe Ring & WebMesh." }, void 0, false, {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 82,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
          lineNumber: 73,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
        lineNumber: 69,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: onClose,
          className: "p-2 rounded-xl bg-slate-900 hover:bg-cyan-950 border border-slate-700 hover:border-cyan-500/50 text-slate-400 hover:text-white transition-all cursor-pointer",
          children: /* @__PURE__ */ jsxDEV(X, { className: "w-5 h-5" }, void 0, false, {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 92,
            columnNumber: 13
          }, this)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
          lineNumber: 88,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
      lineNumber: 68,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-4 bg-slate-900/90 border-b border-slate-800 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 font-mono text-xs", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-1", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400 text-[11px] shrink-0", children: "Cel Pacyfikacji:" }, void 0, false, {
          fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
          lineNumber: 99,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(
          "input",
          {
            type: "text",
            value: customThreatTarget,
            onChange: (e) => setCustomThreatTarget(e.target.value),
            placeholder: "Wpisz nazwę procesu/malware...",
            className: "px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-cyan-300 text-xs placeholder-slate-500 focus:outline-none focus:border-cyan-500 w-full"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 100,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
        lineNumber: 98,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 shrink-0", children: /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: handleBroadcastNow,
          disabled: propState.isBroadcasting,
          className: "px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 via-rose-600 to-amber-500 hover:from-cyan-400 hover:to-amber-400 text-white font-black text-xs flex items-center gap-2 shadow-lg shadow-cyan-950/60 active:scale-95 transition-all cursor-pointer",
          children: [
            /* @__PURE__ */ jsxDEV(Send, { className: `w-4 h-4 ${propState.isBroadcasting ? "animate-spin" : "animate-bounce"}` }, void 0, false, {
              fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
              lineNumber: 115,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: propState.isBroadcasting ? "ROZCHODZENIE PO SIECI..." : "⚡ ROZGŁOŚ ROZKAZ UBÓJ GNID (0 MS)" }, void 0, false, {
              fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
              lineNumber: 116,
              columnNumber: 15
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
          lineNumber: 110,
          columnNumber: 13
        },
        this
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
        lineNumber: 109,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
      lineNumber: 97,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "px-5 pt-3 bg-slate-950 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("COMMANDS_TABLE"),
            className: `px-3 py-2 border-b-2 font-bold transition-all cursor-pointer ${activeTab === "COMMANDS_TABLE" ? "border-cyan-400 text-cyan-300" : "border-transparent text-slate-400 hover:text-white"}`,
            children: "1. Pakiet 6 Poleceń Składowych"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 124,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("NETWORK_MESH"),
            className: `px-3 py-2 border-b-2 font-bold transition-all cursor-pointer ${activeTab === "NETWORK_MESH" ? "border-cyan-400 text-cyan-300" : "border-transparent text-slate-400 hover:text-white"}`,
            children: "2. Węzły Sieciowe & Topologia (4 Węzły <10m)"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 134,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("SCRIPT_EXPORTERS"),
            className: `px-3 py-2 border-b-2 font-bold transition-all cursor-pointer ${activeTab === "SCRIPT_EXPORTERS" ? "border-cyan-400 text-cyan-300" : "border-transparent text-slate-400 hover:text-white"}`,
            children: "3. Generator Skryptów Sieciowych (.py / .ps1)"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 144,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
        lineNumber: 123,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3 text-[11px] text-slate-400 pb-2 sm:pb-0", children: [
        /* @__PURE__ */ jsxDEV("span", { children: [
          "Wysłano Pakietów: ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-cyan-300", children: propState.totalPacketsBroadcasted }, void 0, false, {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 157,
            columnNumber: 37
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
          lineNumber: 157,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: [
          "Egzekucji 0ms: ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-rose-400", children: propState.totalSubCommandsExecuted }, void 0, false, {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 158,
            columnNumber: 34
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
          lineNumber: 158,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: [
          "Nośna: ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-purple-300", children: [
            propState.carrierFrequencyThz,
            " THz"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 159,
            columnNumber: 26
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
          lineNumber: 159,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
        lineNumber: 156,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
      lineNumber: 122,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex-1 overflow-y-auto p-5 space-y-4 max-h-[520px]", children: [
      activeTab === "COMMANDS_TABLE" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-3 font-mono text-xs", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 text-slate-300 leading-relaxed", children: [
          "Każde wywołanie rozkazu ",
          /* @__PURE__ */ jsxDEV("strong", { className: "text-rose-400", children: '"Ubój gnid"' }, void 0, false, {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 170,
            columnNumber: 41
          }, this),
          " generuje nierozerwalny pakiet 6 poleceń atomowych, które rozchodzą się symultanicznie po magistralach sprzętowych i sieci LAN, uniemożliwiając agresorowi mutację lub ucieczkę w pamięci."
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
          lineNumber: 169,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 gap-2.5", children: propState.subCommands.map((cmd) => /* @__PURE__ */ jsxDEV(
          "div",
          {
            onClick: () => setSelectedSubCmd(cmd),
            className: "p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/60 transition-all cursor-pointer space-y-2 group",
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-lg bg-rose-950 border border-rose-500/70 text-rose-300 font-bold text-[11px]", children: cmd.cmdId }, void 0, false, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 182,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "font-black text-white text-sm group-hover:text-cyan-300 transition-colors", children: cmd.name }, void 0, false, {
                      fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                      lineNumber: 186,
                      columnNumber: 27
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400", children: [
                      "Kod: ",
                      /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold", children: cmd.code }, void 0, false, {
                        fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                        lineNumber: 190,
                        columnNumber: 34
                      }, this),
                      " • Podsystem: ",
                      /* @__PURE__ */ jsxDEV("span", { className: "text-slate-300", children: cmd.targetSubsystem }, void 0, false, {
                        fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                        lineNumber: 190,
                        columnNumber: 107
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                      lineNumber: 189,
                      columnNumber: 27
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 185,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                  lineNumber: 181,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-950 border border-slate-700 text-slate-300", children: cmd.channel }, void 0, false, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 196,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-600", children: cmd.executionStatus }, void 0, false, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 199,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                  lineNumber: 195,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                lineNumber: 180,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-300 leading-relaxed", children: cmd.description }, void 0, false, {
                fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                lineNumber: 205,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10px] pt-1 border-t border-slate-800/80 text-slate-400", children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  "Protokół: ",
                  /* @__PURE__ */ jsxDEV("strong", { className: "text-rose-300 font-mono", children: cmd.actionProtocol }, void 0, false, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 210,
                    columnNumber: 38
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                  lineNumber: 210,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { children: [
                  "Opóźnienie: ",
                  /* @__PURE__ */ jsxDEV("strong", { className: "text-emerald-400 font-mono", children: [
                    cmd.propagationLatencyMs,
                    " ms"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 211,
                    columnNumber: 40
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                  lineNumber: 211,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { children: [
                  "Rozmiar / SHA: ",
                  /* @__PURE__ */ jsxDEV("strong", { className: "text-cyan-300 font-mono", children: [
                    cmd.payloadSizeHexBytes,
                    " (",
                    cmd.checksumSha256.slice(0, 10),
                    "...)"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 212,
                    columnNumber: 43
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                  lineNumber: 212,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                lineNumber: 209,
                columnNumber: 21
              }, this)
            ]
          },
          cmd.cmdId,
          true,
          {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 175,
            columnNumber: 19
          },
          this
        )) }, void 0, false, {
          fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
          lineNumber: 173,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
        lineNumber: 168,
        columnNumber: 13
      }, this),
      activeTab === "NETWORK_MESH" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-4 font-mono text-xs", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-slate-900 border border-cyan-500/40 flex items-center justify-between flex-wrap gap-2", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-white flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(Wifi, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
                fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                lineNumber: 226,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "ZAMKNIĘTA TOPOLOGIA ROZCHODZENIA (MODEL 4 WĘZŁÓW W ZASIĘGU < 10M)" }, void 0, false, {
                fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                lineNumber: 227,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
              lineNumber: 225,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-slate-400 mt-0.5", children: [
              "Multicast Broadcast: ",
              propState.multicastGroupIp,
              ":",
              propState.multicastPort,
              " • Nośna Optyczna: ",
              propState.carrierFrequencyThz,
              " THz"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
              lineNumber: 229,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 224,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "px-2.5 py-1 rounded-xl bg-emerald-950 border border-emerald-500 text-emerald-300 text-[10px] font-bold", children: "UTRATA PAKIETÓW: 0.00%" }, void 0, false, {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 233,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
          lineNumber: 223,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3", children: propState.meshNodes.map((node) => /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: "p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 transition-all space-y-2",
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-950 border border-cyan-500/50 text-cyan-300", children: /* @__PURE__ */ jsxDEV(Server, { className: "w-4 h-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 247,
                    columnNumber: 27
                  }, this) }, void 0, false, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 246,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "font-black text-white", children: node.callsign }, void 0, false, {
                      fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                      lineNumber: 250,
                      columnNumber: 27
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400", children: [
                      "ID: ",
                      node.nodeId,
                      " • Dystans: ",
                      /* @__PURE__ */ jsxDEV("strong", { className: "text-cyan-300", children: [
                        node.distanceMeters,
                        " m"
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                        lineNumber: 251,
                        columnNumber: 100
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                      lineNumber: 251,
                      columnNumber: 27
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 249,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                  lineNumber: 245,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-600", children: node.status }, void 0, false, {
                  fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                  lineNumber: 254,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                lineNumber: 244,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "space-y-1 text-[11px] text-slate-300 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800/80", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Adres / Magistrala:" }, void 0, false, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 261,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold", children: node.ipAddress }, void 0, false, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 262,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                  lineNumber: 260,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Magistrala Fizyczna:" }, void 0, false, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 265,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-200", children: node.hardwareBus }, void 0, false, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 266,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                  lineNumber: 264,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Czas Dotarcia Pakietu:" }, void 0, false, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 269,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: [
                    node.propagationDelayMs,
                    " ms"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 270,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                  lineNumber: 268,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Odebrane Polecenia:" }, void 0, false, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 273,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-bold", children: [
                    node.receivedSubCommandsCount,
                    " / 6 Poleceń (100%)"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 274,
                    columnNumber: 25
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                  lineNumber: 272,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                lineNumber: 259,
                columnNumber: 21
              }, this)
            ]
          },
          node.nodeId,
          true,
          {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 240,
            columnNumber: 19
          },
          this
        )) }, void 0, false, {
          fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
          lineNumber: 238,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-white text-[11px] flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(Activity, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
              fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
              lineNumber: 284,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "HISTORIA OSTATNICH ROZGŁOSZEŃ ROZKAZU W SIECI" }, void 0, false, {
              fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
              lineNumber: 285,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 283,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 max-h-36 overflow-y-auto", children: propState.propagationHistory.map((h) => /* @__PURE__ */ jsxDEV("div", { className: "p-2 rounded-xl bg-slate-950 border border-slate-800/80 text-[10px] flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-400 font-bold", children: h.timestamp }, void 0, false, {
                fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                lineNumber: 291,
                columnNumber: 25
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-200 truncate max-w-[220px]", children: h.targetThreat }, void 0, false, {
                fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                lineNumber: 292,
                columnNumber: 25
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
              lineNumber: 290,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: [
                h.subCommandsDelivered,
                " poleceń / ",
                h.networkReachNodes,
                " węzły (",
                h.avgLatencyMs,
                " ms)"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                lineNumber: 295,
                columnNumber: 25
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: h.status }, void 0, false, {
                fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                lineNumber: 296,
                columnNumber: 25
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
              lineNumber: 294,
              columnNumber: 23
            }, this)
          ] }, h.id, true, {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 289,
            columnNumber: 21
          }, this)) }, void 0, false, {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 287,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
          lineNumber: 282,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
        lineNumber: 222,
        columnNumber: 13
      }, this),
      activeTab === "SCRIPT_EXPORTERS" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-4 font-mono text-xs", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-slate-900 border border-cyan-500/40 text-slate-300", children: 'Pobierz gotowe skrypty sieciowe do wysyłania pełnego pakietu 6 poleceń rozkazu "Ubój gnid" w środowisku zewnętrznym Windows, Linux lub routerach przemysłowych.' }, void 0, false, {
          fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
          lineNumber: 308,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "font-black text-white text-sm flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV(HardDrive, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                  lineNumber: 317,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Python Raw Sockets & Multicast Broadcaster" }, void 0, false, {
                  fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                  lineNumber: 318,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                lineNumber: 316,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-600 font-bold", children: ".PY SCRIPT" }, void 0, false, {
                fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                lineNumber: 320,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
              lineNumber: 315,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 leading-relaxed", children: "Wysyła ramki 6 poleceń po gnieździe UDP Multicast 239.255.42.99:9876, wylicza sumy SHA-256 i wymusza dekapitację w pamięci operacyjnej." }, void 0, false, {
              fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
              lineNumber: 324,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleDownloadPython,
                className: "w-full py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-emerald-500/50 text-emerald-300 font-bold flex items-center justify-center gap-2 transition-all cursor-pointer",
                children: [
                  /* @__PURE__ */ jsxDEV(Download, { className: "w-4 h-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 331,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Pobierz uboj_gnid_network_broadcaster.py" }, void 0, false, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 332,
                    columnNumber: 21
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                lineNumber: 327,
                columnNumber: 19
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 314,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "font-black text-white text-sm flex items-center gap-2", children: [
                /* @__PURE__ */ jsxDEV(Cpu, { className: "w-4 h-4 text-cyan-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                  lineNumber: 340,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "PowerShell Windows Native Broadcaster" }, void 0, false, {
                  fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                  lineNumber: 341,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                lineNumber: 339,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded text-[10px] bg-cyan-950 text-cyan-300 border border-cyan-600 font-bold", children: ".PS1 SCRIPT" }, void 0, false, {
                fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                lineNumber: 343,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
              lineNumber: 338,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 leading-relaxed", children: "Natywny skrypt PowerShell wykorzystujący System.Net.Sockets.UdpClient do natychmiastowego rozgłaszania poleceń do wszystkich urządzeń w LAN." }, void 0, false, {
              fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
              lineNumber: 347,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleDownloadPowerShell,
                className: "w-full py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-cyan-500/50 text-cyan-300 font-bold flex items-center justify-center gap-2 transition-all cursor-pointer",
                children: [
                  /* @__PURE__ */ jsxDEV(Download, { className: "w-4 h-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 354,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Invoke-UbojGnidNetworkBroadcast.ps1" }, void 0, false, {
                    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                    lineNumber: 355,
                    columnNumber: 21
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
                lineNumber: 350,
                columnNumber: 19
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
            lineNumber: 337,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
          lineNumber: 312,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
        lineNumber: 307,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
      lineNumber: 164,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between font-mono text-xs", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "text-slate-500 text-[11px]", children: "Sentinel Multi-Channel Broadcast Engine • Nośna 940.8 THz • Multicast 239.255.42.99:9876" }, void 0, false, {
        fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
        lineNumber: 366,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: onClose,
          className: "px-4 py-1.5 rounded-xl bg-slate-900 hover:bg-cyan-950 border border-slate-700 hover:border-cyan-500/50 text-slate-300 hover:text-white transition-all cursor-pointer",
          children: "Zamknij"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
          lineNumber: 369,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
      lineNumber: 365,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
    lineNumber: 65,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/app/applet/src/components/UbojGnidNetworkPropagationModal.tsx",
    lineNumber: 64,
    columnNumber: 5
  }, this);
};

