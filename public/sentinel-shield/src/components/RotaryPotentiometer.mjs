import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"]; const useRef = __vite__cjsImport1_react["useRef"]; const useEffect = __vite__cjsImport1_react["useEffect"]; const useCallback = __vite__cjsImport1_react["useCallback"]; const useId = __vite__cjsImport1_react["useId"];
import { ChevronUp, ChevronDown, RotateCcw } from "/sentinel-shield/vendor/lucide-react.js";
export const RotaryPotentiometer = ({
  label,
  unit,
  min,
  max,
  step = 0.1,
  value,
  onChange,
  accentColor = "amber",
  description,
  decimals = 1,
  defaultValue
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const knobRef = useRef(null);
  const dragStartY = useRef(0);
  const dragStartX = useRef(0);
  const startVal = useRef(value);
  const gradientId = useId();
  const normalized = Math.min(Math.max((value - min) / (max - min), 0), 1);
  const targetAngle = -135 + normalized * 270;
  const [animatedAngle, setAnimatedAngle] = useState(targetAngle);
  const angleRef = useRef(targetAngle);
  const animFrameRef = useRef(null);
  const lastSoundTickAngle = useRef(targetAngle);
  const playTickSound = useCallback((speedFactor = 1) => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      const baseFreq = 2200 + Math.min(speedFactor * 300, 1e3);
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.012);
      const vol = Math.min(0.04 + speedFactor * 0.02, 0.08);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.015);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.016);
    } catch {
    }
  }, []);
  useEffect(() => {
    const updatePhysics = () => {
      const diff = targetAngle - angleRef.current;
      if (Math.abs(diff) > 0.05) {
        const lerpRate = isDragging ? 0.38 : 0.18;
        angleRef.current += diff * lerpRate;
        setAnimatedAngle(angleRef.current);
        if (Math.abs(angleRef.current - lastSoundTickAngle.current) > 6.5) {
          playTickSound(Math.abs(diff) / 20);
          lastSoundTickAngle.current = angleRef.current;
        }
        animFrameRef.current = requestAnimationFrame(updatePhysics);
      } else {
        angleRef.current = targetAngle;
        setAnimatedAngle(targetAngle);
      }
    };
    animFrameRef.current = requestAnimationFrame(updatePhysics);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [targetAngle, isDragging, playTickSound]);
  const colorPalettes = {
    amber: {
      ring: "stroke-amber-400",
      glowFilter: "rgba(245, 158, 11, 0.5)",
      text: "text-amber-300",
      bgGlow: "rgba(245, 158, 11, 0.22)",
      indicator: "#f59e0b",
      indicatorGlow: "0 0 8px #fbbf24, 0 0 16px rgba(245, 158, 11, 0.7)",
      trackActive: "#f59e0b",
      dialBevel: "border-amber-500/20",
      jewelGlow: "bg-amber-400 shadow-[0_0_10px_#f59e0b]"
    },
    cyan: {
      ring: "stroke-cyan-400",
      glowFilter: "rgba(6, 182, 212, 0.5)",
      text: "text-cyan-300",
      bgGlow: "rgba(6, 182, 212, 0.22)",
      indicator: "#06b6d4",
      indicatorGlow: "0 0 8px #22d3ee, 0 0 16px rgba(6, 182, 212, 0.7)",
      trackActive: "#06b6d4",
      dialBevel: "border-cyan-500/20",
      jewelGlow: "bg-cyan-400 shadow-[0_0_10px_#06b6d4]"
    },
    emerald: {
      ring: "stroke-emerald-400",
      glowFilter: "rgba(16, 185, 129, 0.5)",
      text: "text-emerald-300",
      bgGlow: "rgba(16, 185, 129, 0.22)",
      indicator: "#10b981",
      indicatorGlow: "0 0 8px #34d399, 0 0 16px rgba(16, 185, 129, 0.7)",
      trackActive: "#10b981",
      dialBevel: "border-emerald-500/20",
      jewelGlow: "bg-emerald-400 shadow-[0_0_10px_#10b981]"
    },
    rose: {
      ring: "stroke-rose-400",
      glowFilter: "rgba(244, 63, 94, 0.5)",
      text: "text-rose-300",
      bgGlow: "rgba(244, 63, 94, 0.22)",
      indicator: "#f43f5e",
      indicatorGlow: "0 0 8px #fb7185, 0 0 16px rgba(244, 63, 94, 0.7)",
      trackActive: "#f43f5e",
      dialBevel: "border-rose-500/20",
      jewelGlow: "bg-rose-400 shadow-[0_0_10px_#f43f5e]"
    },
    indigo: {
      ring: "stroke-indigo-400",
      glowFilter: "rgba(99, 102, 241, 0.5)",
      text: "text-indigo-300",
      bgGlow: "rgba(99, 102, 241, 0.22)",
      indicator: "#6366f1",
      indicatorGlow: "0 0 8px #818cf8, 0 0 16px rgba(99, 102, 241, 0.7)",
      trackActive: "#6366f1",
      dialBevel: "border-indigo-500/20",
      jewelGlow: "bg-indigo-400 shadow-[0_0_10px_#6366f1]"
    }
  }[accentColor];
  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    dragStartY.current = e.clientY;
    dragStartX.current = e.clientX;
    startVal.current = value;
  };
  const handleTouchStart = (e) => {
    setIsDragging(true);
    dragStartY.current = e.touches[0].clientY;
    dragStartX.current = e.touches[0].clientX;
    startVal.current = value;
  };
  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? step : -step;
    const fineStep = e.shiftKey ? step * 0.1 : step;
    const actualDelta = e.deltaY < 0 ? fineStep : -fineStep;
    const newVal = Math.min(Math.max(value + actualDelta, min), max);
    const stepped = Math.round(newVal / (e.shiftKey ? step * 0.1 : step)) * (e.shiftKey ? step * 0.1 : step);
    if (stepped !== value) {
      onChange(Number(stepped.toFixed(decimals + (e.shiftKey ? 1 : 0))));
      playTickSound(0.8);
    }
  };
  const nudge = (direction) => {
    const delta = direction === "up" ? step : -step;
    const newVal = Math.min(Math.max(value + delta, min), max);
    const stepped = Math.round(newVal / step) * step;
    if (stepped !== value) {
      onChange(Number(stepped.toFixed(decimals)));
      playTickSound(1.2);
    }
  };
  const resetToDefault = (e) => {
    e.stopPropagation();
    if (defaultValue !== void 0) {
      onChange(defaultValue);
      playTickSound(1.5);
    }
  };
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const deltaY = dragStartY.current - e.clientY;
      const deltaX = e.clientX - dragStartX.current;
      const combinedDelta = deltaY + deltaX * 0.4;
      const range = max - min;
      const sensitivity = e.shiftKey ? 600 : 200;
      const deltaVal = combinedDelta / sensitivity * range;
      let newVal = startVal.current + deltaVal;
      newVal = Math.min(Math.max(newVal, min), max);
      const currentStep = e.shiftKey ? step * 0.2 : step;
      const stepped = Math.round(newVal / currentStep) * currentStep;
      if (stepped !== value) {
        onChange(Number(stepped.toFixed(decimals)));
      }
    };
    const handleTouchMove = (e) => {
      if (!isDragging) return;
      const deltaY = dragStartY.current - e.touches[0].clientY;
      const deltaX = e.touches[0].clientX - dragStartX.current;
      const combinedDelta = deltaY + deltaX * 0.4;
      const range = max - min;
      const sensitivity = 220;
      const deltaVal = combinedDelta / sensitivity * range;
      let newVal = startVal.current + deltaVal;
      newVal = Math.min(Math.max(newVal, min), max);
      const stepped = Math.round(newVal / step) * step;
      if (stepped !== value) {
        onChange(Number(stepped.toFixed(decimals)));
      }
    };
    const handleMouseUp = () => {
      setIsDragging(false);
    };
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging, max, min, step, decimals, value, onChange]);
  const radius = 31;
  const totalLength = 2 * Math.PI * radius * (270 / 360);
  const animatedNormalized = Math.min(Math.max((animatedAngle + 135) / 270, 0), 1);
  const strokeDashoffset = totalLength - animatedNormalized * totalLength;
  const tickMarks = Array.from({ length: 11 }, (_, i) => {
    const tickNormalized = i / 10;
    const tickAngle = -135 + tickNormalized * 270;
    const isPassed = animatedNormalized >= tickNormalized - 0.01;
    const isMajor = i % 5 === 0;
    return {
      index: i,
      angle: tickAngle,
      isPassed,
      isMajor
    };
  });
  return /* @__PURE__ */ jsxDEV(
    "div",
    {
      onMouseEnter: () => setIsHovered(true),
      onMouseLeave: () => setIsHovered(false),
      onWheel: handleWheel,
      className: `relative flex flex-col items-center p-3.5 rounded-2xl bg-gradient-to-b from-zinc-900/90 via-zinc-950/95 to-black border transition-all duration-300 group select-none ${isDragging ? "border-white/30 shadow-[0_0_25px_rgba(0,0,0,0.8)] scale-[1.02]" : isHovered ? "border-white/20 shadow-xl shadow-black/60" : "border-white/5 shadow-lg shadow-black/40"}`,
      children: [
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: "absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-500 opacity-0 group-hover:opacity-100",
            style: {
              background: `radial-gradient(circle at 50% 45%, ${colorPalettes.bgGlow} 0%, transparent 70%)`
            }
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
            lineNumber: 303,
            columnNumber: 7
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("div", { className: "relative z-10 w-full flex items-center justify-between gap-1 mb-1.5 px-0.5", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] font-mono font-bold text-slate-200 uppercase tracking-wider truncate flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-1.5 h-1.5 rounded-full", style: { backgroundColor: colorPalettes.indicator } }, void 0, false, {
              fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
              lineNumber: 313,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "truncate", children: label }, void 0, false, {
              fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
              lineNumber: 314,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
            lineNumber: 312,
            columnNumber: 9
          }, this),
          defaultValue !== void 0 && value !== defaultValue && /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: resetToDefault,
              className: "text-[9px] font-mono text-slate-400 hover:text-amber-300 p-0.5 rounded transition-colors opacity-0 group-hover:opacity-100 cursor-pointer",
              title: `Przywróć wartość fabryczną: ${defaultValue} ${unit}`,
              children: /* @__PURE__ */ jsxDEV(RotateCcw, { className: "w-2.5 h-2.5" }, void 0, false, {
                fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                lineNumber: 323,
                columnNumber: 13
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
              lineNumber: 318,
              columnNumber: 11
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
          lineNumber: 311,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            ref: knobRef,
            onMouseDown: handleMouseDown,
            onTouchStart: handleTouchStart,
            className: `relative w-28 h-28 flex items-center justify-center cursor-ns-resize transition-transform select-none ${isDragging ? "scale-105" : "active:scale-98"}`,
            title: `Przeciągnij w pionie lub użyj rolki myszy (Hold Shift = mikro-strojenie) • ${min} - ${max} ${unit}`,
            children: [
              /* @__PURE__ */ jsxDEV("svg", { className: "w-28 h-28 -rotate-90 pointer-events-none drop-shadow-md", viewBox: "0 0 80 80", children: [
                /* @__PURE__ */ jsxDEV("defs", { children: [
                  /* @__PURE__ */ jsxDEV("linearGradient", { id: `${gradientId}-active`, x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
                    /* @__PURE__ */ jsxDEV("stop", { offset: "0%", stopColor: "#ffffff", stopOpacity: "0.9" }, void 0, false, {
                      fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                      lineNumber: 342,
                      columnNumber: 15
                    }, this),
                    /* @__PURE__ */ jsxDEV("stop", { offset: "50%", stopColor: colorPalettes.trackActive, stopOpacity: "1" }, void 0, false, {
                      fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                      lineNumber: 343,
                      columnNumber: 15
                    }, this),
                    /* @__PURE__ */ jsxDEV("stop", { offset: "100%", stopColor: colorPalettes.trackActive, stopOpacity: "0.75" }, void 0, false, {
                      fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                      lineNumber: 344,
                      columnNumber: 15
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                    lineNumber: 341,
                    columnNumber: 13
                  }, this),
                  /* @__PURE__ */ jsxDEV("filter", { id: `${gradientId}-glow`, x: "-20%", y: "-20%", width: "140%", height: "140%", children: /* @__PURE__ */ jsxDEV("feDropShadow", { dx: "0", dy: "0", stdDeviation: "1.5", floodColor: colorPalettes.glowFilter }, void 0, false, {
                    fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                    lineNumber: 347,
                    columnNumber: 15
                  }, this) }, void 0, false, {
                    fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                    lineNumber: 346,
                    columnNumber: 13
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                  lineNumber: 340,
                  columnNumber: 11
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "circle",
                  {
                    cx: "40",
                    cy: "40",
                    r: radius,
                    fill: "transparent",
                    stroke: "rgba(255, 255, 255, 0.07)",
                    strokeWidth: "4",
                    strokeDasharray: `${totalLength} 1000`,
                    strokeDashoffset: "0",
                    strokeLinecap: "round",
                    transform: "rotate(135 40 40)"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                    lineNumber: 352,
                    columnNumber: 11
                  },
                  this
                ),
                tickMarks.map((t) => {
                  const rad = (t.angle - 90) * Math.PI / 180;
                  const r1 = 36.5;
                  const r2 = t.isMajor ? 39 : 37.8;
                  const x1 = 40 + r1 * Math.cos(rad);
                  const y1 = 40 + r1 * Math.sin(rad);
                  const x2 = 40 + r2 * Math.cos(rad);
                  const y2 = 40 + r2 * Math.sin(rad);
                  return /* @__PURE__ */ jsxDEV(
                    "line",
                    {
                      x1,
                      y1,
                      x2,
                      y2,
                      stroke: t.isPassed ? colorPalettes.trackActive : "rgba(255,255,255,0.18)",
                      strokeWidth: t.isMajor ? 1.5 : 1,
                      strokeOpacity: t.isPassed ? 0.9 : 0.4,
                      className: "transition-colors duration-150"
                    },
                    t.index,
                    false,
                    {
                      fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                      lineNumber: 375,
                      columnNumber: 15
                    },
                    this
                  );
                }),
                /* @__PURE__ */ jsxDEV(
                  "circle",
                  {
                    cx: "40",
                    cy: "40",
                    r: radius,
                    fill: "transparent",
                    stroke: `url(#${gradientId}-active)`,
                    strokeWidth: "4.5",
                    strokeDasharray: `${totalLength} 1000`,
                    strokeDashoffset,
                    strokeLinecap: "round",
                    filter: `url(#${gradientId}-glow)`,
                    transform: "rotate(135 40 40)"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                    lineNumber: 390,
                    columnNumber: 11
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                lineNumber: 339,
                columnNumber: 9
              }, this),
              /* @__PURE__ */ jsxDEV(
                "div",
                {
                  className: "absolute w-20 h-20 rounded-full bg-gradient-to-b from-zinc-800 via-zinc-900 to-black border border-white/20 flex items-center justify-center transition-shadow duration-300",
                  style: {
                    boxShadow: `
              inset 0 2px 3px rgba(255, 255, 255, 0.22),
              inset 0 -3px 8px rgba(0, 0, 0, 0.95),
              0 6px 14px rgba(0, 0, 0, 0.8),
              ${isDragging ? `0 0 16px ${colorPalettes.bgGlow}` : "0 0 0 rgba(0,0,0,0)"}
            `
                  },
                  children: [
                    /* @__PURE__ */ jsxDEV(
                      "div",
                      {
                        className: "absolute inset-1 rounded-full border border-dashed border-white/10 opacity-70 pointer-events-none",
                        style: {
                          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
                          backgroundSize: "4px 4px"
                        }
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                        lineNumber: 418,
                        columnNumber: 11
                      },
                      this
                    ),
                    /* @__PURE__ */ jsxDEV(
                      "div",
                      {
                        className: "absolute inset-2 rounded-full border border-white/15 overflow-hidden flex items-center justify-center pointer-events-none",
                        style: {
                          background: "radial-gradient(circle at 40% 30%, #27272a 0%, #18181b 50%, #09090b 100%)",
                          boxShadow: "inset 0 2px 6px rgba(0,0,0,0.9), 0 1px 2px rgba(255,255,255,0.08)"
                        },
                        children: [
                          /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 rounded-full border border-white/5 opacity-40" }, void 0, false, {
                            fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                            lineNumber: 435,
                            columnNumber: 13
                          }, this),
                          /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-1.5 rounded-full border border-white/5 opacity-30" }, void 0, false, {
                            fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                            lineNumber: 436,
                            columnNumber: 13
                          }, this),
                          /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-3 rounded-full border border-white/5 opacity-20" }, void 0, false, {
                            fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                            lineNumber: 437,
                            columnNumber: 13
                          }, this)
                        ]
                      },
                      void 0,
                      true,
                      {
                        fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                        lineNumber: 427,
                        columnNumber: 11
                      },
                      this
                    ),
                    /* @__PURE__ */ jsxDEV(
                      "div",
                      {
                        className: "absolute inset-0 flex items-center justify-center pointer-events-none will-change-transform",
                        style: {
                          transform: `rotate(${animatedAngle}deg)`,
                          transformOrigin: "50% 50%"
                        },
                        children: [
                          /* @__PURE__ */ jsxDEV("div", { className: "absolute top-2 w-1 h-7 flex flex-col items-center", children: [
                            /* @__PURE__ */ jsxDEV(
                              "div",
                              {
                                className: "w-2 h-2.5 rounded-full -mt-1 relative z-20",
                                style: {
                                  backgroundColor: colorPalettes.indicator,
                                  boxShadow: colorPalettes.indicatorGlow
                                },
                                children: /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0.5 rounded-full bg-white/90" }, void 0, false, {
                                  fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                                  lineNumber: 459,
                                  columnNumber: 17
                                }, this)
                              },
                              void 0,
                              false,
                              {
                                fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                                lineNumber: 451,
                                columnNumber: 15
                              },
                              this
                            ),
                            /* @__PURE__ */ jsxDEV(
                              "div",
                              {
                                className: "w-1 h-6 bg-gradient-to-b from-white via-slate-300 to-zinc-600 rounded-b shadow-sm relative z-10",
                                style: {
                                  boxShadow: "0 0 4px rgba(255,255,255,0.4)"
                                }
                              },
                              void 0,
                              false,
                              {
                                fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                                lineNumber: 463,
                                columnNumber: 15
                              },
                              this
                            )
                          ] }, void 0, true, {
                            fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                            lineNumber: 449,
                            columnNumber: 13
                          }, this),
                          /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-3 w-1.5 h-2 bg-gradient-to-t from-zinc-700 to-zinc-900 rounded-full border border-white/10 opacity-75" }, void 0, false, {
                            fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                            lineNumber: 472,
                            columnNumber: 13
                          }, this)
                        ]
                      },
                      void 0,
                      true,
                      {
                        fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                        lineNumber: 441,
                        columnNumber: 11
                      },
                      this
                    ),
                    /* @__PURE__ */ jsxDEV(
                      "div",
                      {
                        className: "relative z-20 w-8 h-8 rounded-full bg-gradient-to-tr from-zinc-950 via-zinc-850 to-zinc-700 border border-white/20 flex items-center justify-center shadow-lg pointer-events-none",
                        style: {
                          boxShadow: "inset 0 1px 2px rgba(255,255,255,0.3), inset 0 -2px 4px rgba(0,0,0,0.85), 0 3px 6px rgba(0,0,0,0.7)"
                        },
                        children: /* @__PURE__ */ jsxDEV("div", { className: `w-2.5 h-2.5 rounded-full ${colorPalettes.jewelGlow} transition-all duration-300 flex items-center justify-center`, children: /* @__PURE__ */ jsxDEV("div", { className: "w-1 h-1 rounded-full bg-white/90 shadow-sm" }, void 0, false, {
                          fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                          lineNumber: 484,
                          columnNumber: 15
                        }, this) }, void 0, false, {
                          fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                          lineNumber: 483,
                          columnNumber: 13
                        }, this)
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                        lineNumber: 476,
                        columnNumber: 11
                      },
                      this
                    ),
                    /* @__PURE__ */ jsxDEV(
                      "div",
                      {
                        className: "absolute inset-0 rounded-full pointer-events-none overflow-hidden",
                        style: {
                          background: `
                linear-gradient(
                  135deg, 
                  rgba(255, 255, 255, 0.32) 0%, 
                  rgba(255, 255, 255, 0.10) 35%, 
                  rgba(255, 255, 255, 0.00) 55%, 
                  rgba(255, 255, 255, 0.05) 100%
                )
              `,
                          boxShadow: "inset 0 1px 2px rgba(255,255,255,0.4), inset 0 -1px 3px rgba(0,0,0,0.4)"
                        },
                        children: [
                          /* @__PURE__ */ jsxDEV(
                            "div",
                            {
                              className: "absolute -top-1 left-2 right-2 h-7 rounded-[100%] bg-gradient-to-b from-white/35 via-white/10 to-transparent pointer-events-none opacity-85"
                            },
                            void 0,
                            false,
                            {
                              fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                              lineNumber: 507,
                              columnNumber: 13
                            },
                            this
                          ),
                          /* @__PURE__ */ jsxDEV(
                            "div",
                            {
                              className: "absolute -bottom-1 left-4 right-4 h-4 rounded-[100%] bg-gradient-to-t from-white/10 to-transparent pointer-events-none opacity-40"
                            },
                            void 0,
                            false,
                            {
                              fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                              lineNumber: 511,
                              columnNumber: 13
                            },
                            this
                          )
                        ]
                      },
                      void 0,
                      true,
                      {
                        fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                        lineNumber: 491,
                        columnNumber: 11
                      },
                      this
                    )
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                  lineNumber: 406,
                  columnNumber: 9
                },
                this
              ),
              isDragging && /* @__PURE__ */ jsxDEV(
                "div",
                {
                  className: "absolute inset-0 rounded-full pointer-events-none animate-pulse",
                  style: {
                    boxShadow: `0 0 24px ${colorPalettes.bgGlow}`
                  }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                  lineNumber: 520,
                  columnNumber: 11
                },
                this
              )
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
            lineNumber: 329,
            columnNumber: 7
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("div", { className: "relative z-10 w-full mt-2 flex items-center justify-between px-1", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => nudge("down"),
              className: "p-1 rounded-lg bg-zinc-900/80 hover:bg-zinc-800 text-slate-400 hover:text-white border border-white/5 transition-all opacity-40 group-hover:opacity-100 cursor-pointer active:scale-95",
              title: `Zmniejsz o ${step} ${unit}`,
              children: /* @__PURE__ */ jsxDEV(ChevronDown, { className: "w-3 h-3" }, void 0, false, {
                fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                lineNumber: 538,
                columnNumber: 11
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
              lineNumber: 532,
              columnNumber: 9
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("div", { className: "text-center font-mono", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-baseline justify-center gap-1", children: [
              /* @__PURE__ */ jsxDEV("span", { className: `text-base font-black tracking-tight ${colorPalettes.text}`, children: value.toFixed(decimals) }, void 0, false, {
                fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                lineNumber: 544,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-bold text-slate-400 uppercase", children: unit }, void 0, false, {
                fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                lineNumber: 547,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
              lineNumber: 543,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between gap-2 text-[8.5px] font-mono text-slate-500 mt-0.5", children: [
              /* @__PURE__ */ jsxDEV("span", { children: min }, void 0, false, {
                fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                lineNumber: 554,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-600", children: "•" }, void 0, false, {
                fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                lineNumber: 555,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: max }, void 0, false, {
                fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                lineNumber: 556,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
              lineNumber: 553,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
            lineNumber: 542,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => nudge("up"),
              className: "p-1 rounded-lg bg-zinc-900/80 hover:bg-zinc-800 text-slate-400 hover:text-white border border-white/5 transition-all opacity-40 group-hover:opacity-100 cursor-pointer active:scale-95",
              title: `Zwiększ o ${step} ${unit}`,
              children: /* @__PURE__ */ jsxDEV(ChevronUp, { className: "w-3 h-3" }, void 0, false, {
                fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
                lineNumber: 567,
                columnNumber: 11
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
              lineNumber: 561,
              columnNumber: 9
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
          lineNumber: 530,
          columnNumber: 7
        }, this),
        description && /* @__PURE__ */ jsxDEV("div", { className: "relative z-10 mt-1.5 text-[9px] text-slate-400 text-center font-sans line-clamp-1 opacity-75 group-hover:opacity-100 transition-opacity", children: description }, void 0, false, {
          fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
          lineNumber: 573,
          columnNumber: 9
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/RotaryPotentiometer.tsx",
      lineNumber: 290,
      columnNumber: 5
    },
    this
  );
};

