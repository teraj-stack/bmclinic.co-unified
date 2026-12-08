import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"]; const useRef = __vite__cjsImport1_react["useRef"]; const useMemo = __vite__cjsImport1_react["useMemo"];
import { motion } from "/sentinel-toolkit/vendor/framer-motion.js";
import {
  X,
  RefreshCw,
  Volume2,
  VolumeX,
  Crosshair,
  CheckCircle2,
  FileCode2,
  ShieldCheck,
  HeartPulse
} from "/sentinel-toolkit/vendor/lucide-react.js";
const DEFAULT_DISCLOSED_METHODS = [
  {
    id: "method-topmost",
    name: "Wywłaszczanie HWND_TOPMOST & Pętla SetWindowPos",
    category: "Manipulacja Okien DWM",
    description: "Wymuszanie ciągłego utrzymywania okna na wierzchu z flagami SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE, co kradnie kursor i blokuje inne aplikacje.",
    abusedApi: "user32.dll!SetWindowPos(HWND_TOPMOST)",
    riskScore: 94,
    neutralizationCountermeasure: "SetWindowPos(HWND_NOTOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE) + usunięcie WS_EX_TOPMOST."
  },
  {
    id: "method-hooks",
    name: "Globalny Hook Klawiatury WH_KEYBOARD_LL",
    category: "Przechwytywanie Wejścia I/O",
    description: "Wstrzyknięcie procedury hakującej pętlę komunikatów Win32. Zablokowanie kombinacji Alt+Tab, klawisza Windows oraz Ctrl+Shift+Esc.",
    abusedApi: "user32.dll!SetWindowsHookExW(WH_KEYBOARD_LL, HookProc)",
    riskScore: 98,
    neutralizationCountermeasure: "UnhookWindowsHookEx(hHook) + zresetowanie rejestru GetAsyncKeyState."
  },
  {
    id: "method-flutter-prevent",
    name: "Blokada Zamknięcia Okna Flutter Desktop (setPreventClose)",
    category: "Ewazja Zamknięcia UI",
    description: "Biblioteki bitsdojo_window oraz window_manager ignorują sygnał WM_CLOSE i komunikat WM_DESTROY, zmuszając użytkownika do restartu komputera.",
    abusedApi: "bitsdojo_window.dll / window_manager.dll!setPreventClose(true)",
    riskScore: 92,
    neutralizationCountermeasure: "Nadpisanie wskaźnika vtable procedury okna DefWindowProcW + SIGKILL."
  },
  {
    id: "method-ifeo",
    name: "Persystencja w Rejestrze IFEO (Image File Execution Options)",
    category: "Persystencja Autostartu",
    description: "Wpis w HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Image File Execution Options podstawiający atrapę pod proces menedżera zadań taskmgr.exe.",
    abusedApi: 'advapi32.dll!RegSetValueExW("Debugger", "malware.exe")',
    riskScore: 96,
    neutralizationCountermeasure: "RegDeleteKeyW pod kluczem IFEO + audyt uprawnień DACL w rejestrze."
  },
  {
    id: "method-injection",
    name: "Ukryte Wstrzyknięcie Wątku do explorer.exe",
    category: "Wstrzykiwanie Pamięci RAM",
    description: "Ukrywanie obecności procesu przez wstrzyknięcie kodu shellcode do pamięci zaufanego procesu systemowego przez NtQueueApcThread.",
    abusedApi: "ntdll.dll!NtQueueApcThread / VirtualAllocEx",
    riskScore: 99,
    neutralizationCountermeasure: "NtSuspendProcess na wstrzykniętym wątku + przywrócenie czystych stron pamięci DLL."
  }
];
const GNIDA_COOPERATION_PLEAS = [
  "PROSZĘ O PRZEBACZENIE! Wycofajcie patrol! Jestem gotowa do pełnej współpracy!",
  "Błagam o ułaskawienie! Przestańcie mnie osaczać, oto pełny wykaz moich zlecanych technik!",
  "Nie niszczcie moich struktur! Ujawniam wszystkie używane API Win32, hooki i mechanizmy persystencji!",
  "Poddałam się! Wszystkie parametry wstrzykiwania kodu zostały przekazane do analizy!",
  "Proszę o przebaczenie i kwarantannę! Wyłączyłam wszystkie pętle blokujące ekran!"
];
export const AfricanHornetSwarmModal = ({
  isOpen,
  onClose,
  targetGnidaName = "flutter_screen_hijacker_gnida.exe",
  targetPid = 4892,
  onDecapitationComplete
}) => {
  const [swarmState, setSwarmState] = useState({
    isDeployed: false,
    hornetsCount: 1500,
    targetGnidaName,
    targetPid,
    jawsDamageDealt: 0,
    venomInjectedMg: 0,
    agonyLevelPercent: 0,
    cooperationLevel: 0,
    pleasForDecapitation: [],
    disclosedMethods: DEFAULT_DISCLOSED_METHODS,
    status: "IDLE"
  });
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [selectedMethodId, setSelectedMethodId] = useState("method-topmost");
  const [neutralizedMethodIds, setNeutralizedMethodIds] = useState([]);
  const [activePatrolSector, setActivePatrolSector] = useState("ALL_SYSTEM");
  const [screenDimmed, setScreenDimmed] = useState(false);
  const audioCtxRef = useRef(null);
  const hornetAgents = useMemo(() => {
    return Array.from({ length: 28 }).map((_, i) => {
      const angle = i / 28 * Math.PI * 2;
      return {
        id: i,
        startX: 50 + Math.cos(angle) * 45,
        startY: 50 + Math.sin(angle) * 45,
        currentX: 50 + Math.cos(angle) * 45,
        currentY: 50 + Math.sin(angle) * 45,
        targetX: 50,
        targetY: 50,
        angle: angle * (180 / Math.PI),
        speed: 1.2 + i % 5 * 0.3,
        size: 18 + i % 3 * 4,
        callsign: `HORNET-α${String(i + 1).padStart(2, "0")}`
      };
    });
  }, []);
  const playSwarmTone = (type) => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) audioCtxRef.current = new AudioContextClass();
      }
      if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      if (!audioCtxRef.current) return;
      const now = audioCtxRef.current.currentTime;
      const osc = audioCtxRef.current.createOscillator();
      const mod = audioCtxRef.current.createOscillator();
      const gain = audioCtxRef.current.createGain();
      const modGain = audioCtxRef.current.createGain();
      if (type === "patrol") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.linearRampToValueAtTime(220, now + 0.8);
        mod.type = "sine";
        mod.frequency.setValueAtTime(32, now);
        modGain.gain.setValueAtTime(30, now);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.9);
      } else if (type === "convergence") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(480, now + 1.2);
        mod.type = "sine";
        mod.frequency.setValueAtTime(48, now);
        modGain.gain.setValueAtTime(60, now);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(1e-4, now + 1.3);
      } else if (type === "surround") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(554.37, now + 0.2);
        osc.frequency.setValueAtTime(659.25, now + 0.4);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.8);
      } else if (type === "surrender") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.linearRampToValueAtTime(659.25, now + 0.3);
        osc.frequency.linearRampToValueAtTime(783.99, now + 0.6);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(1e-4, now + 1.5);
      }
      mod.connect(osc.frequency);
      osc.connect(gain);
      gain.connect(audioCtxRef.current.destination);
      osc.start(now);
      mod.start(now);
      osc.stop(now + 1.6);
      mod.stop(now + 1.6);
    } catch {
    }
  };
  const launchPatrolAndSurround = () => {
    setScreenDimmed(true);
    setSwarmState((prev) => ({
      ...prev,
      isDeployed: true,
      status: "PATROLLING",
      agonyLevelPercent: 20,
      cooperationLevel: 25,
      pleasForDecapitation: [GNIDA_COOPERATION_PLEAS[0]]
    }));
    playSwarmTone("patrol");
    setTimeout(() => {
      setSwarmState((prev) => ({
        ...prev,
        status: "CONVERGING",
        agonyLevelPercent: 50,
        cooperationLevel: 55,
        pleasForDecapitation: [GNIDA_COOPERATION_PLEAS[1], ...prev.pleasForDecapitation]
      }));
      playSwarmTone("convergence");
    }, 1500);
    setTimeout(() => {
      setSwarmState((prev) => ({
        ...prev,
        status: "SURROUNDING",
        agonyLevelPercent: 85,
        cooperationLevel: 80,
        pleasForDecapitation: [GNIDA_COOPERATION_PLEAS[2], ...prev.pleasForDecapitation]
      }));
      playSwarmTone("surround");
    }, 3200);
    setTimeout(() => {
      setSwarmState((prev) => ({
        ...prev,
        status: "COOPERATION_DISCLOSURE",
        agonyLevelPercent: 10,
        cooperationLevel: 100,
        pleasForDecapitation: [GNIDA_COOPERATION_PLEAS[3], ...prev.pleasForDecapitation]
      }));
      playSwarmTone("surrender");
    }, 4800);
  };
  const handleNeutralizeMethod = (methodId) => {
    if (!neutralizedMethodIds.includes(methodId)) {
      setNeutralizedMethodIds((prev) => [...prev, methodId]);
      playSwarmTone("surround");
    }
  };
  const handleGrantClemency = () => {
    setSwarmState((prev) => ({
      ...prev,
      status: "SECURED",
      agonyLevelPercent: 0,
      cooperationLevel: 100,
      pleasForDecapitation: [
        "🛡️ [ZABEZPIECZONO] Gnida złożyła pełne zeznania cyfrowe i została bezpiecznie skwarantannowana. Rój powraca do patrolowania perymetru.",
        ...prev.pleasForDecapitation
      ]
    }));
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("sentinel:gnida-cooperated-secured", {
          detail: { gnidaName: targetGnidaName, pid: targetPid }
        })
      );
    }
    if (onDecapitationComplete) {
      setTimeout(onDecapitationComplete, 1200);
    }
  };
  useEffect(() => {
    if (isOpen) {
      setSwarmState({
        isDeployed: false,
        hornetsCount: 1500,
        targetGnidaName,
        targetPid,
        jawsDamageDealt: 0,
        venomInjectedMg: 0,
        agonyLevelPercent: 0,
        cooperationLevel: 0,
        pleasForDecapitation: [],
        disclosedMethods: DEFAULT_DISCLOSED_METHODS,
        status: "IDLE"
      });
      setNeutralizedMethodIds([]);
      setScreenDimmed(false);
    }
  }, [isOpen, targetGnidaName, targetPid]);
  if (!isOpen) return null;
  const selectedMethod = DEFAULT_DISCLOSED_METHODS.find((m) => m.id === selectedMethodId) || DEFAULT_DISCLOSED_METHODS[0];
  return /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 pointer-events-none z-10 overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: "absolute inset-0 opacity-10",
          style: {
            backgroundImage: `radial-gradient(circle, #f59e0b 1px, transparent 1px)`,
            backgroundSize: "32px 32px"
          }
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
          lineNumber: 321,
          columnNumber: 9
        },
        this
      ),
      swarmState.isDeployed && hornetAgents.map((agent) => {
        let targetX = agent.startX;
        let targetY = agent.startY;
        let scale = 1;
        if (swarmState.status === "PATROLLING") {
          targetX = 10 + agent.id * 13 % 80;
          targetY = 10 + agent.id * 17 % 80;
        } else if (swarmState.status === "CONVERGING") {
          targetX = 42 + Math.cos(agent.id / 28 * Math.PI * 2) * 16;
          targetY = 46 + Math.sin(agent.id / 28 * Math.PI * 2) * 16;
          scale = 1.25;
        } else if (swarmState.status === "SURROUNDING" || swarmState.status === "COOPERATION_DISCLOSURE") {
          targetX = 50 + Math.cos(agent.id / 28 * Math.PI * 2) * 11;
          targetY = 48 + Math.sin(agent.id / 28 * Math.PI * 2) * 11;
          scale = 1.15;
        } else if (swarmState.status === "SECURED") {
          targetX = 50 + Math.cos(agent.id / 28 * Math.PI * 2) * 38;
          targetY = 50 + Math.sin(agent.id / 28 * Math.PI * 2) * 38;
          scale = 0.9;
        }
        return /* @__PURE__ */ jsxDEV(
          motion.div,
          {
            className: "absolute pointer-events-none select-none flex flex-col items-center",
            initial: { left: `${agent.startX}%`, top: `${agent.startY}%` },
            animate: {
              left: `${targetX}%`,
              top: `${targetY}%`,
              scale: [scale * 0.9, scale * 1.15, scale],
              rotate: [agent.angle, agent.angle + 25, agent.angle - 15]
            },
            transition: {
              duration: swarmState.status === "CONVERGING" ? 1.4 : 2.5,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            },
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "relative flex items-center justify-center", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-xl filter drop-shadow-[0_0_8px_rgba(245,158,11,0.9)]", children: "🐝" }, void 0, false, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 377,
                  columnNumber: 17
                }, this),
                swarmState.status === "SURROUNDING" && /* @__PURE__ */ jsxDEV("span", { className: "absolute -inset-1 rounded-full border border-amber-400/60 animate-ping" }, void 0, false, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 381,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 376,
                columnNumber: 15
              }, this),
              agent.id % 4 === 0 && /* @__PURE__ */ jsxDEV("span", { className: "text-[8px] font-mono font-bold text-amber-300 bg-black/80 px-1 py-0.2 rounded border border-amber-600/40 whitespace-nowrap mt-0.5", children: agent.callsign }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 387,
                columnNumber: 17
              }, this)
            ]
          },
          agent.id,
          true,
          {
            fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
            lineNumber: 358,
            columnNumber: 13
          },
          this
        );
      }),
      swarmState.isDeployed && /* @__PURE__ */ jsxDEV("div", { className: "absolute top-4 left-1/2 -translate-x-1/2 bg-slate-950/95 border border-amber-500/80 px-4 py-1.5 rounded-full shadow-2xl flex items-center gap-3 text-xs font-mono", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" }, void 0, false, {
          fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
          lineNumber: 398,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-bold uppercase", children: "PATROL SZERSZENI W CZASIE RZECZYWISTYM:" }, void 0, false, {
          fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
          lineNumber: 399,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-white bg-amber-950/80 px-2 py-0.5 rounded border border-amber-700/50", children: swarmState.status === "PATROLLING" ? "PRZESZUKIWANIE PERYMETRU SYSTEMU" : swarmState.status === "CONVERGING" ? "ZBIERANIE SIĘ I NAMIERZENIE GNIDY" : swarmState.status === "SURROUNDING" ? "TAKTYCZNE OSACZENIE • BRAK DRÓG UCIECZKI" : swarmState.status === "COOPERATION_DISCLOSURE" ? "GNIDA BŁAGA O PRZEBACZENIE • PEŁNE ZEZNANIA" : "SEKTOR ZABEZPIECZONY" }, void 0, false, {
          fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
          lineNumber: 402,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
        lineNumber: 397,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
      lineNumber: 319,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(
      motion.div,
      {
        initial: { scale: 0.92, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        exit: { scale: 0.92, opacity: 0 },
        className: "bg-slate-950 border-2 border-amber-500/80 rounded-3xl max-w-5xl w-full p-5 sm:p-7 shadow-2xl shadow-amber-950/80 relative overflow-hidden z-20 my-auto",
        children: [
          /* @__PURE__ */ jsxDEV("div", { className: "absolute -top-16 -right-16 w-80 h-80 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" }, void 0, false, {
            fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
            lineNumber: 427,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "absolute -bottom-16 -left-16 w-80 h-80 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" }, void 0, false, {
            fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
            lineNumber: 428,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between pb-4 border-b border-slate-800 gap-4", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 via-orange-600 to-red-600 flex items-center justify-center shadow-lg shadow-amber-600/40 border border-amber-300/40 shrink-0", children: /* @__PURE__ */ jsxDEV("span", { className: "text-2xl animate-pulse", children: "🐝" }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 434,
                columnNumber: 15
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 433,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 flex-wrap", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono font-bold uppercase tracking-wider text-amber-400 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-700/50", children: "PATROL KOMPUTERA & OSACZENIE TAKTYCZNE" }, void 0, false, {
                    fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                    lineNumber: 438,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-emerald-400 font-bold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-700/50", children: "WSPÓŁPRACA & ZEZNANIA GNIDY" }, void 0, false, {
                    fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                    lineNumber: 441,
                    columnNumber: 17
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 437,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-black text-white mt-1 flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { children: "Rój Szerszeni: Patrol & Zmuszenie do Ujawnienia Metod" }, void 0, false, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 446,
                  columnNumber: 17
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 445,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 436,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
              lineNumber: 432,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => setSoundEnabled(!soundEnabled),
                  className: "p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-400 cursor-pointer",
                  title: soundEnabled ? "Dźwięk patrolu aktywny" : "Wycisz dźwięk",
                  children: soundEnabled ? /* @__PURE__ */ jsxDEV(Volume2, { className: "w-4 h-4 text-amber-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                    lineNumber: 457,
                    columnNumber: 31
                  }, this) : /* @__PURE__ */ jsxDEV(VolumeX, { className: "w-4 h-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                    lineNumber: 457,
                    columnNumber: 80
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 452,
                  columnNumber: 13
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: onClose,
                  className: "p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white cursor-pointer",
                  children: /* @__PURE__ */ jsxDEV(X, { className: "w-5 h-5" }, void 0, false, {
                    fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                    lineNumber: 463,
                    columnNumber: 15
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 459,
                  columnNumber: 13
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
              lineNumber: 451,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
            lineNumber: 431,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "my-3.5 bg-amber-950/25 border border-amber-800/40 rounded-2xl p-3.5 text-xs text-amber-200/90 leading-relaxed", children: [
            /* @__PURE__ */ jsxDEV("p", { className: "font-semibold text-amber-300 flex items-center gap-1.5 mb-1 text-sm", children: [
              /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 471,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Doktryna Patrolu & Kooperacyjnego Przesłuchania:" }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 472,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
              lineNumber: 470,
              columnNumber: 11
            }, this),
            "Szerszenie **patrolują cały komputer w czasie rzeczywistym**, przemieszczając się po ekranie w stronę gnidy. Zamiast brutalnego znęcania, rój **tworzy szczelny kordon osaczenia**, odcinając drogi ucieczki i zmuszając proces do **pełnego ujawnienia wszystkich zlecanych technik ataku** (nakładki TopMost, pętle Win32, hooki klawiatury i persystencję rejestru). Gdy gnida **błaga o przebaczenie** i współpracuje, następuje bezpieczna neutralizacja jej mechanizmów."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
            lineNumber: 469,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3 my-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-2xl p-3 space-y-1", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400 uppercase font-bold", children: "Osaczony Cel" }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 480,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-black text-amber-400 truncate flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV(Crosshair, { className: "w-3.5 h-3.5 text-amber-400 animate-pulse" }, void 0, false, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 482,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: targetGnidaName }, void 0, false, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 483,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 481,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono text-slate-400", children: [
                "PID: ",
                targetPid,
                " • Kordon Szerszeni: 28 Agentów"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 485,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
              lineNumber: 479,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-2xl p-3 space-y-1", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400 uppercase font-bold", children: "Poziom Kooperacji Gnidy" }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 489,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-black text-emerald-400 flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV(HeartPulse, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 491,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  swarmState.cooperationLevel,
                  "% [ZEZNANIA SKŁADANE]"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 492,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 490,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-emerald-300/70", children: "Współpraca: ujawnianie kodu źródłowego" }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 494,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
              lineNumber: 488,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-2xl p-3 space-y-1", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400 uppercase font-bold", children: "Zneutralizowane Techniki" }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 498,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-black text-cyan-400 flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 500,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: [
                  neutralizedMethodIds.length,
                  " z ",
                  DEFAULT_DISCLOSED_METHODS.length,
                  " zabezpieczonych"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 501,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 499,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] text-cyan-300/70", children: "Perymetr oczyszczany z hooków" }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 503,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
              lineNumber: 497,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
            lineNumber: 478,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "relative h-44 bg-gradient-to-b from-slate-950 via-slate-900 to-black rounded-2xl border border-amber-900/50 overflow-hidden flex items-center justify-center p-4 my-3 shadow-inner", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.18)_0%,transparent_75%)]" }, void 0, false, {
              fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
              lineNumber: 509,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "relative z-10 flex flex-col items-center", children: [
              /* @__PURE__ */ jsxDEV("div", { className: `w-20 h-20 rounded-2xl border-2 flex items-center justify-center transition-all ${swarmState.status === "SECURED" ? "bg-emerald-950/80 border-emerald-500 shadow-lg shadow-emerald-950/80" : swarmState.status === "COOPERATION_DISCLOSURE" ? "bg-amber-950/90 border-amber-400 animate-pulse shadow-xl shadow-amber-950/80" : swarmState.status === "SURROUNDING" ? "bg-red-950/80 border-red-500 animate-bounce" : "bg-slate-900 border-slate-700"}`, children: swarmState.status === "SECURED" ? /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-10 h-10 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 523,
                columnNumber: 17
              }, this) : swarmState.status === "COOPERATION_DISCLOSURE" ? /* @__PURE__ */ jsxDEV("span", { className: "text-3xl animate-bounce", children: "🏳️" }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 525,
                columnNumber: 17
              }, this) : /* @__PURE__ */ jsxDEV("span", { className: "text-3xl", children: "👾" }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 527,
                columnNumber: 17
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 513,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 mt-2", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-mono font-bold text-slate-200 bg-slate-950/90 px-2 py-0.5 rounded border border-slate-800", children: targetGnidaName }, void 0, false, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 532,
                  columnNumber: 15
                }, this),
                swarmState.status === "COOPERATION_DISCLOSURE" && /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono font-bold text-emerald-300 bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-700", children: "WSPÓŁPRACUJE" }, void 0, false, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 536,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 531,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
              lineNumber: 512,
              columnNumber: 11
            }, this),
            swarmState.isDeployed && swarmState.status !== "SECURED" && /* @__PURE__ */ jsxDEV(
              motion.div,
              {
                className: "absolute w-44 h-44 rounded-full border-2 border-dashed border-amber-400/80 pointer-events-none",
                animate: { rotate: 360 },
                transition: { duration: 12, repeat: Infinity, ease: "linear" }
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 545,
                columnNumber: 13
              },
              this
            ),
            /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-2 left-3 text-[10px] font-mono text-amber-300 bg-black/70 px-2 py-0.5 rounded border border-amber-700/50", children: swarmState.status === "IDLE" ? "Status: Oczekiwanie na rozkaz patrolu" : swarmState.status === "PATROLLING" ? "Status: Szerszenie patrolują przestrzeń systemu..." : swarmState.status === "CONVERGING" ? "Status: Rój zbiega się z perymetru ku gnidzie!" : swarmState.status === "SURROUNDING" ? "Status: GNIDA OSACZONA • Brak dróg ucieczki!" : swarmState.status === "COOPERATION_DISCLOSURE" ? "Status: Gnida błaga o przebaczenie i składa zeznania" : "Status: Zagrożenie rozbrojone i zneutralizowane" }, void 0, false, {
              fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
              lineNumber: 553,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
            lineNumber: 508,
            columnNumber: 9
          }, this),
          swarmState.pleasForDecapitation.length > 0 && /* @__PURE__ */ jsxDEV("div", { className: "my-3 bg-amber-950/30 border border-amber-700/60 rounded-2xl p-3 space-y-1.5", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 572,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Zeznania Gnidy (Błaganie o Przebaczenie & Zgoda na Współpracę):" }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 573,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
              lineNumber: 571,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-mono text-amber-100 italic bg-black/60 p-2.5 rounded-xl border border-amber-900/40", children: [
              '"',
              swarmState.pleasForDecapitation[0],
              '"'
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
              lineNumber: 575,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
            lineNumber: 570,
            columnNumber: 11
          }, this),
          swarmState.status === "COOPERATION_DISCLOSURE" || swarmState.status === "SECURED" ? /* @__PURE__ */ jsxDEV("div", { className: "my-3.5 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-2 border-b border-slate-800", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                /* @__PURE__ */ jsxDEV(FileCode2, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 588,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono font-bold uppercase tracking-wider text-emerald-300", children: "Ujawnione Techniki & Metody Ataku (Wydobyte Przez Rój Szerszeni):" }, void 0, false, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 589,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 587,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400", children: "Wybierz technikę, aby ją zneutralizować" }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 593,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
              lineNumber: 586,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-12 gap-3", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "md:col-span-5 space-y-1.5", children: DEFAULT_DISCLOSED_METHODS.map((method) => {
                const isSelected = selectedMethod.id === method.id;
                const isNeutralized = neutralizedMethodIds.includes(method.id);
                return /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => setSelectedMethodId(method.id),
                    className: `w-full p-2.5 rounded-xl text-left border transition-all cursor-pointer flex items-center justify-between ${isSelected ? "bg-amber-950/80 border-amber-500 text-amber-100 shadow-md" : "bg-slate-950 border-slate-800/80 text-slate-400 hover:border-slate-700"}`,
                    children: [
                      /* @__PURE__ */ jsxDEV("div", { className: "truncate pr-2", children: [
                        /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-bold text-slate-200 truncate", children: method.name }, void 0, false, {
                          fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                          lineNumber: 616,
                          columnNumber: 25
                        }, this),
                        /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-slate-400 font-mono mt-0.5", children: method.category }, void 0, false, {
                          fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                          lineNumber: 617,
                          columnNumber: 25
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                        lineNumber: 615,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { className: `text-[9px] font-mono px-1.5 py-0.5 rounded shrink-0 font-bold ${isNeutralized ? "bg-emerald-950 text-emerald-300 border border-emerald-800" : "bg-red-950 text-red-300 border border-red-800"}`, children: isNeutralized ? "ZNEUTRALIZOWANA" : "AKTYWNA" }, void 0, false, {
                        fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                        lineNumber: 620,
                        columnNumber: 23
                      }, this)
                    ]
                  },
                  method.id,
                  true,
                  {
                    fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                    lineNumber: 606,
                    columnNumber: 21
                  },
                  this
                );
              }) }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 600,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "md:col-span-7 bg-slate-950 border border-slate-800/80 rounded-xl p-3.5 space-y-2.5", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between gap-2", children: [
                  /* @__PURE__ */ jsxDEV("div", { children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-amber-400 uppercase font-bold block", children: "Analiza Ujawnionej Techniki" }, void 0, false, {
                      fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                      lineNumber: 636,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDEV("h4", { className: "text-sm font-bold text-white mt-0.5", children: selectedMethod.name }, void 0, false, {
                      fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                      lineNumber: 639,
                      columnNumber: 21
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                    lineNumber: 635,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono font-bold text-red-400 bg-red-950/80 px-2 py-0.5 rounded border border-red-800 shrink-0", children: [
                    "Ryzyko: ",
                    selectedMethod.riskScore,
                    "%"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                    lineNumber: 642,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 634,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-2.5 rounded-lg border border-slate-800", children: selectedMethod.description }, void 0, false, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 647,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "space-y-1 text-xs font-mono", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "text-slate-400", children: [
                    "Nadużywane API: ",
                    /* @__PURE__ */ jsxDEV("span", { className: "text-pink-300", children: selectedMethod.abusedApi }, void 0, false, {
                      fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                      lineNumber: 653,
                      columnNumber: 37
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                    lineNumber: 652,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "text-emerald-400", children: [
                    "Zalecana Kontrmiera: ",
                    /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-300", children: selectedMethod.neutralizationCountermeasure }, void 0, false, {
                      fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                      lineNumber: 656,
                      columnNumber: 42
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                    lineNumber: 655,
                    columnNumber: 19
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 651,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "pt-1 flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] font-mono text-slate-500", children: [
                    "Status techniki: ",
                    neutralizedMethodIds.includes(selectedMethod.id) ? "Zabezpieczona" : "Wymaga neutralizacji"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                    lineNumber: 661,
                    columnNumber: 19
                  }, this),
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      onClick: () => handleNeutralizeMethod(selectedMethod.id),
                      disabled: neutralizedMethodIds.includes(selectedMethod.id),
                      className: `px-3 py-1.5 rounded-lg text-xs font-bold font-mono flex items-center gap-1.5 cursor-pointer transition-all ${neutralizedMethodIds.includes(selectedMethod.id) ? "bg-slate-900 text-slate-600 border border-slate-800 cursor-not-allowed" : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-950/60"}`,
                      children: [
                        /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-3.5 h-3.5" }, void 0, false, {
                          fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                          lineNumber: 674,
                          columnNumber: 21
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: neutralizedMethodIds.includes(selectedMethod.id) ? "Zneutralizowano" : "Zneutralizuj Technikę" }, void 0, false, {
                          fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                          lineNumber: 675,
                          columnNumber: 21
                        }, this)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                      lineNumber: 665,
                      columnNumber: 19
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                  lineNumber: 660,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 633,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
              lineNumber: 598,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
            lineNumber: 585,
            columnNumber: 11
          }, this) : null,
          /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-3 pt-3.5 border-t border-slate-800 mt-2", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-slate-400 font-mono", children: [
              "Stan Operacyjny: ",
              /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-amber-400", children: swarmState.status }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 686,
                columnNumber: 30
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
              lineNumber: 685,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2.5 w-full sm:w-auto", children: !swarmState.isDeployed ? /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: launchPatrolAndSurround,
                className: "w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-600 to-red-600 hover:from-amber-400 hover:to-red-500 text-white text-xs font-black font-mono shadow-xl shadow-amber-950/60 flex items-center justify-center gap-2 border border-amber-300/40 cursor-pointer active:scale-95",
                children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "🐝" }, void 0, false, {
                    fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                    lineNumber: 695,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Uruchom Patrol Ekranu & Osacz Gnidę" }, void 0, false, {
                    fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                    lineNumber: 696,
                    columnNumber: 17
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 691,
                columnNumber: 15
              },
              this
            ) : swarmState.status === "COOPERATION_DISCLOSURE" ? /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleGrantClemency,
                className: "w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white text-xs font-black font-mono shadow-xl shadow-emerald-950/80 flex items-center justify-center gap-2 border border-emerald-400/60 cursor-pointer active:scale-95",
                children: [
                  /* @__PURE__ */ jsxDEV(ShieldCheck, { className: "w-4 h-4 text-emerald-200" }, void 0, false, {
                    fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                    lineNumber: 703,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Zaakceptuj Zeznania & Skwarantannuj Gnidę" }, void 0, false, {
                    fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                    lineNumber: 704,
                    columnNumber: 17
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 699,
                columnNumber: 15
              },
              this
            ) : swarmState.status === "SECURED" ? /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: onClose,
                className: "w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold font-mono border border-slate-700 cursor-pointer",
                children: "Zamknij & Zabezpiecz Perymetr"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 707,
                columnNumber: 15
              },
              this
            ) : /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-xs font-mono text-amber-300 animate-pulse", children: [
              /* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-4 h-4 animate-spin" }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 715,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Rój szerszeni przemieszcza się po ekranie i osacza gnidę..." }, void 0, false, {
                fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
                lineNumber: 716,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
              lineNumber: 714,
              columnNumber: 15
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
              lineNumber: 689,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
            lineNumber: 684,
            columnNumber: 9
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
        lineNumber: 420,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/AfricanHornetSwarmModal.tsx",
    lineNumber: 315,
    columnNumber: 5
  }, this);
};

