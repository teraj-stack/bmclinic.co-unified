import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"]; const useRef = __vite__cjsImport1_react["useRef"];
import {
  Volume2,
  VolumeX,
  Radio,
  Sparkles,
  Check,
  Activity,
  ShieldAlert,
  Waves,
  Play,
  Info
} from "/sentinel-shield/vendor/lucide-react.js";
import {
  acousticAlertEngine
} from "/sentinel-shield/src/utils/acousticAlertSystem.mjs";
import { gnidaSensor } from "/sentinel-shield/src/utils/gnidaAutoFreezeSensor.mjs";
export const AcousticAlertMonitor = ({
  compact = false,
  onSimulateThreatLaunch
}) => {
  const [settings, setSettings] = useState(() => acousticAlertEngine.getSettings());
  const [recentAlerts, setRecentAlerts] = useState(() => acousticAlertEngine.getRecentAlerts());
  const [isPlaying, setIsPlaying] = useState(() => acousticAlertEngine.isPlaying());
  const [sensorStatus, setSensorStatus] = useState(() => gnidaSensor.getStatus());
  const [testNotice, setTestNotice] = useState(null);
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);
  useEffect(() => {
    const unsubAcoustic = acousticAlertEngine.subscribe((alerts, updatedSettings, playing) => {
      setRecentAlerts(alerts);
      setSettings(updatedSettings);
      setIsPlaying(playing);
    });
    const unsubSensor = gnidaSensor.subscribe((status) => {
      setSensorStatus(status);
    });
    return () => {
      unsubAcoustic();
      unsubSensor();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let phase = 0;
    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);
      const isPulseActive = isPlaying;
      const amplitude = isPulseActive ? height * 0.42 : height * 0.12;
      const frequency = isPulseActive ? 0.045 : 0.02;
      if (isPulseActive) {
        const gradient = ctx.createRadialGradient(width / 2, height / 2, 5, width / 2, height / 2, width / 2);
        gradient.addColorStop(0, "rgba(244, 63, 94, 0.25)");
        gradient.addColorStop(1, "rgba(244, 63, 94, 0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
      }
      ctx.beginPath();
      ctx.lineWidth = isPulseActive ? 3 : 1.5;
      ctx.strokeStyle = isPulseActive ? "#f43f5e" : "#6366f1";
      ctx.shadowBlur = isPulseActive ? 12 : 4;
      ctx.shadowColor = isPulseActive ? "#f43f5e" : "#6366f1";
      for (let x = 0; x < width; x++) {
        const y = height / 2 + Math.sin(x * frequency + phase) * amplitude;
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
      ctx.beginPath();
      ctx.lineWidth = 1;
      ctx.strokeStyle = isPulseActive ? "#38bdf8" : "#3b82f6";
      ctx.shadowBlur = 0;
      for (let x = 0; x < width; x++) {
        const y = height / 2 + Math.sin(x * (frequency * 2) - phase * 1.5) * (amplitude * 0.45);
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
      phase += isPulseActive ? 0.22 : 0.04;
      animationFrameRef.current = requestAnimationFrame(render);
    };
    render();
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying]);
  const handleTestAlert = () => {
    acousticAlertEngine.playTestAlert();
    setTestNotice("Wyemitowano niskoczęstotliwościowy ton haptyczny (~58 Hz)");
    setTimeout(() => setTestNotice(null), 3e3);
  };
  const handleSimulateHighThreat = () => {
    const threats = [
      { name: "flutter_topmost_hijacker.exe", pid: Math.floor(4e3 + Math.random() * 3e3) },
      { name: "python_overlay_screenlock.py", pid: Math.floor(2e3 + Math.random() * 3e3) },
      { name: "memory_spray_payload.exe", pid: Math.floor(5e3 + Math.random() * 3e3) },
      { name: "injected_stratum_miner.bin", pid: Math.floor(7e3 + Math.random() * 2e3) }
    ];
    const picked = threats[Math.floor(Math.random() * threats.length)];
    gnidaSensor.onHighThreatProcessLaunch(picked.name, picked.pid, "HIGH");
    setTestNotice(`Czujnik Gnid wykrył uruchomienie: ${picked.name} (PID: ${picked.pid})`);
    setTimeout(() => setTestNotice(null), 3500);
    if (onSimulateThreatLaunch) {
      onSimulateThreatLaunch();
    }
  };
  const handleProfileSelect = (profile) => {
    acousticAlertEngine.setProfile(profile);
  };
  const handleToggleEnable = () => {
    acousticAlertEngine.setEnabled(!settings.enabled);
  };
  const handleVolumeChange = (e) => {
    acousticAlertEngine.setVolume(parseFloat(e.target.value));
  };
  if (compact) {
    return /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 p-1.5 px-3 rounded-xl bg-zinc-900/90 border border-zinc-800 text-xs font-mono", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: handleToggleEnable,
          className: `p-1.5 rounded-lg transition-all cursor-pointer ${settings.enabled ? "text-rose-400 bg-rose-950/60 hover:bg-rose-900/60" : "text-zinc-500 bg-zinc-800 hover:bg-zinc-700"}`,
          title: settings.enabled ? "Acoustic Alert: Włączony" : "Acoustic Alert: Wyciszony",
          children: settings.enabled ? /* @__PURE__ */ jsxDEV(Volume2, { className: "w-4 h-4" }, void 0, false, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 172,
            columnNumber: 31
          }, this) : /* @__PURE__ */ jsxDEV(VolumeX, { className: "w-4 h-4" }, void 0, false, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 172,
            columnNumber: 65
          }, this)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 163,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxDEV("span", { className: `w-2 h-2 rounded-full ${isPlaying ? "bg-rose-500 animate-ping" : settings.enabled ? "bg-emerald-400" : "bg-zinc-600"}` }, void 0, false, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 176,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-300 hidden sm:inline", children: "Acoustic Alert:" }, void 0, false, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 177,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400 font-bold", children: settings.enabled ? "58 Hz Haptyk" : "Muted" }, void 0, false, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 178,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
        lineNumber: 175,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: handleTestAlert,
          className: "ml-1 px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-[10px] font-bold cursor-pointer transition-all",
          children: "Test"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 181,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
      lineNumber: 162,
      columnNumber: 7
    }, this);
  }
  return /* @__PURE__ */ jsxDEV("div", { className: "rounded-3xl bg-zinc-950/95 border-2 border-rose-500/30 p-5 sm:p-6 shadow-2xl space-y-6 relative overflow-hidden backdrop-blur-xl", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" }, void 0, false, {
      fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
      lineNumber: 194,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-0 left-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" }, void 0, false, {
      fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
      lineNumber: 195,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800/80 pb-4 relative z-10", children: [
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 mb-1.5", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 text-[11px] font-mono font-bold flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(Radio, { className: "w-3.5 h-3.5 text-rose-400 animate-pulse" }, void 0, false, {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 202,
              columnNumber: 15
            }, this),
            "SYSTEM ACOUSTIC ALERT (WEB AUDIO API)"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 201,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "px-2 py-0.5 rounded-full bg-zinc-800 text-[10px] font-mono text-zinc-400", children: "LOW-FREQUENCY SUB-BASS" }, void 0, false, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 205,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 200,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("h3", { className: "text-xl font-bold text-white tracking-tight flex items-center gap-2.5", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "Niskoczęstotliwościowy Dźwiękowy Alert Haptyczny" }, void 0, false, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 210,
            columnNumber: 13
          }, this),
          isPlaying ? /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full bg-rose-950 border border-rose-500/60 text-rose-300 text-xs font-mono font-bold flex items-center gap-1 animate-pulse", children: [
            /* @__PURE__ */ jsxDEV(Waves, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 213,
              columnNumber: 17
            }, this),
            "EMISJA FALI 58 Hz"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 212,
            columnNumber: 15
          }, this) : null
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 209,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-zinc-400 mt-1 max-w-2xl leading-relaxed", children: "Emituje nieinwazyjny, ciepły ton niskiej częstotliwości (sub-bass 50–75 Hz z filtrem dolnoprzepustowym 180 Hz) w momencie wykrycia startu złośliwego procesu przez Czujnik Gnid (Gnida Sensor). Zapewnia natychmiastową informację zwrotną bez pisków i zmęczenia słuchu." }, void 0, false, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 218,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
        lineNumber: 199,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 self-stretch sm:self-auto shrink-0", children: /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: handleToggleEnable,
          className: `flex-1 sm:flex-none px-4 py-2.5 rounded-2xl font-mono text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer border shadow-lg ${settings.enabled ? "bg-gradient-to-r from-rose-950/80 to-zinc-900 border-rose-500/50 text-rose-200 hover:bg-rose-900/60" : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white"}`,
          children: settings.enabled ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
            /* @__PURE__ */ jsxDEV(Volume2, { className: "w-4 h-4 text-rose-400" }, void 0, false, {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 235,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Alert Akustyczny: WŁĄCZONY" }, void 0, false, {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 236,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 234,
            columnNumber: 15
          }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
            /* @__PURE__ */ jsxDEV(VolumeX, { className: "w-4 h-4 text-zinc-500" }, void 0, false, {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 240,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Alert Akustyczny: WYCISZONY" }, void 0, false, {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 241,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 239,
            columnNumber: 15
          }, this)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 225,
          columnNumber: 11
        },
        this
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
        lineNumber: 224,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
      lineNumber: 198,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-center", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-7 bg-black/80 rounded-2xl border border-zinc-800 p-4 space-y-3 relative overflow-hidden", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs font-mono text-zinc-400", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5 text-zinc-300 font-bold", children: [
            /* @__PURE__ */ jsxDEV(Activity, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 254,
              columnNumber: 15
            }, this),
            "Oscyloskop Fali Sub-Basowej Web Audio API"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 253,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] text-zinc-400", children: [
            "Pasmo: 42–75 Hz | Filtr: ",
            settings.lowPassCutoffHz,
            " Hz"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 257,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 252,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "h-28 w-full bg-zinc-950/80 rounded-xl overflow-hidden border border-zinc-900 relative", children: [
          /* @__PURE__ */ jsxDEV(
            "canvas",
            {
              ref: canvasRef,
              width: 600,
              height: 112,
              className: "w-full h-full block"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 263,
              columnNumber: 13
            },
            this
          ),
          isPlaying && /* @__PURE__ */ jsxDEV("div", { className: "absolute top-2 right-3 px-2 py-0.5 rounded bg-rose-500/20 border border-rose-400/40 text-rose-300 font-mono text-[10px] font-bold animate-pulse", children: "IMPULS HAPTYCZNY AKTYWNY" }, void 0, false, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 270,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 262,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] font-mono text-zinc-400", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "Harmoniczne: Parzyste (Ciepłe)" }, void 0, false, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 277,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Atak: 15 ms (Bez trzasków)" }, void 0, false, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 278,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Zanikanie: 380 ms (Exponential)" }, void 0, false, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 279,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 276,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
        lineNumber: 251,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-5 space-y-3", children: /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-mono font-bold text-zinc-200 uppercase tracking-wider flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 287,
            columnNumber: 15
          }, this),
          "Test Audytywny & Symulacja Detekcji"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 286,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleTestAlert,
              className: "w-full py-2.5 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-mono text-xs font-bold flex items-center justify-center gap-2 border border-zinc-700 transition-all cursor-pointer shadow active:scale-[0.98]",
              children: [
                /* @__PURE__ */ jsxDEV(Play, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                  lineNumber: 297,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Przetestuj Ton Haptyczny (~58 Hz)" }, void 0, false, {
                  fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                  lineNumber: 298,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 293,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleSimulateHighThreat,
              className: "w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-900/80 to-rose-950 border border-rose-500/40 hover:border-rose-400 text-rose-200 font-mono text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md active:scale-[0.98]",
              children: [
                /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                  lineNumber: 306,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Symuluj Start Agresora (Czujnik Gnid)" }, void 0, false, {
                  fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                  lineNumber: 307,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 302,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 291,
          columnNumber: 13
        }, this),
        testNotice && /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs font-mono flex items-center gap-2 animate-in fade-in duration-200", children: [
          /* @__PURE__ */ jsxDEV(Check, { className: "w-4 h-4 text-rose-400 shrink-0" }, void 0, false, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 313,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "truncate", children: testNotice }, void 0, false, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 314,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 312,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
        lineNumber: 285,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
        lineNumber: 284,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
      lineNumber: 249,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-12 gap-6 pt-1", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "md:col-span-7 space-y-3", children: [
        /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-mono text-zinc-400 font-bold block", children: "Wybór Profilu Akustycznego (Barwa & Charakterystyka):" }, void 0, false, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 325,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleProfileSelect("HAPTIC_SUB_PULSE"),
              className: `p-3 rounded-2xl border text-left font-mono transition-all cursor-pointer ${settings.profile === "HAPTIC_SUB_PULSE" ? "bg-rose-950/70 border-rose-500/60 text-white shadow-lg shadow-rose-950/40" : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200"}`,
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold text-rose-300", children: "📳 Sub-Haptic Pulse" }, void 0, false, {
                  fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                  lineNumber: 337,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-zinc-400 mt-1", children: "58 → 42 Hz (Głębokie tąpnięcie haptyczne)" }, void 0, false, {
                  fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                  lineNumber: 338,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 329,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleProfileSelect("LOW_RESONANT_CHIME"),
              className: `p-3 rounded-2xl border text-left font-mono transition-all cursor-pointer ${settings.profile === "LOW_RESONANT_CHIME" ? "bg-indigo-950/70 border-indigo-500/60 text-white shadow-lg shadow-indigo-950/40" : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200"}`,
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold text-indigo-300", children: "🔔 Resonant Chime" }, void 0, false, {
                  fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                  lineNumber: 349,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-zinc-400 mt-1", children: "73.4 Hz + 146 Hz (Aksamitny dzwonek ostrzegawczy)" }, void 0, false, {
                  fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                  lineNumber: 350,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 341,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleProfileSelect("SUB_TACTILE_HEARTBEAT"),
              className: `p-3 rounded-2xl border text-left font-mono transition-all cursor-pointer ${settings.profile === "SUB_TACTILE_HEARTBEAT" ? "bg-cyan-950/70 border-cyan-500/60 text-white shadow-lg shadow-cyan-950/40" : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200"}`,
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold text-cyan-300", children: "💓 Tactile Heartbeat" }, void 0, false, {
                  fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                  lineNumber: 361,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-zinc-400 mt-1", children: "52 Hz (Podwójne uderzenie sub-pulsu)" }, void 0, false, {
                  fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                  lineNumber: 362,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 353,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 328,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
        lineNumber: 324,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "md:col-span-5 space-y-3", children: [
        /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-mono text-zinc-400 font-bold block", children: "Poziom Głośności & Filtr Dolnoprzepustowy:" }, void 0, false, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 369,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between text-xs font-mono", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400", children: "Głośność Tonu:" }, void 0, false, {
                fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                lineNumber: 375,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-rose-300 font-bold", children: [
                Math.round(settings.volume * 100),
                "%"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                lineNumber: 376,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 374,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(
              "input",
              {
                type: "range",
                min: "0.05",
                max: "0.8",
                step: "0.05",
                value: settings.volume,
                onChange: handleVolumeChange,
                className: "w-full accent-rose-500 h-2 bg-zinc-800 rounded-lg cursor-pointer"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                lineNumber: 378,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 373,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-[11px] font-mono text-zinc-400 pt-1 border-t border-zinc-800/80", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Wibracje dotykowe:" }, void 0, false, {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 390,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold", children: "Navigator.vibrate ✓" }, void 0, false, {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 391,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 389,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 372,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
        lineNumber: 368,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
      lineNumber: 322,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "space-y-2 pt-2 border-t border-zinc-800/80", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs font-mono text-zinc-400", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-zinc-300 flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxDEV(Info, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
            fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
            lineNumber: 401,
            columnNumber: 13
          }, this),
          "Ostatnie Dźwiękowe Reakcje na Wykrycie Agresora (",
          recentAlerts.length,
          "):"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 400,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400", children: "Działa w tle z Czujnikiem Gnid (0 ms)" }, void 0, false, {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 404,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
        lineNumber: 399,
        columnNumber: 9
      }, this),
      recentAlerts.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900/40 border border-dashed border-zinc-800 text-center text-xs font-mono text-zinc-400", children: 'Brak zarejestrowanych emisji alertu akustycznego. Kliknij "Symuluj Start Agresora", aby przetestować reakcję.' }, void 0, false, {
        fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
        lineNumber: 410,
        columnNumber: 11
      }, this) : /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5 max-h-36 overflow-y-auto pr-1", children: recentAlerts.slice(0, 5).map((alert) => /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: "p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80 flex items-center justify-between text-xs font-mono",
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-rose-400 animate-pulse" }, void 0, false, {
                fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                lineNumber: 421,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-200 font-bold", children: alert.threatName }, void 0, false, {
                fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                lineNumber: 422,
                columnNumber: 19
              }, this),
              alert.pid && /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400", children: [
                "PID: ",
                alert.pid
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                lineNumber: 423,
                columnNumber: 33
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 420,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400", children: [
                alert.fundamentalFreqHz,
                " Hz"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                lineNumber: 426,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-zinc-400", children: alert.timestamp }, void 0, false, {
                fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
                lineNumber: 427,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
              lineNumber: 425,
              columnNumber: 17
            }, this)
          ]
        },
        alert.id,
        true,
        {
          fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
          lineNumber: 416,
          columnNumber: 15
        },
        this
      )) }, void 0, false, {
        fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
        lineNumber: 414,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
      lineNumber: 398,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/AcousticAlertMonitor.tsx",
    lineNumber: 193,
    columnNumber: 5
  }, this);
};

