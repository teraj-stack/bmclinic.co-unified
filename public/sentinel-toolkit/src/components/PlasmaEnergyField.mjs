import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useEffect = __vite__cjsImport1_react["useEffect"]; const useRef = __vite__cjsImport1_react["useRef"]; const useState = __vite__cjsImport1_react["useState"]; const useCallback = __vite__cjsImport1_react["useCallback"];
import { Zap } from "/sentinel-toolkit/vendor/lucide-react.js";
export const PlasmaEnergyField = () => {
  const canvasRef = useRef(null);
  const [fieldMode, setFieldMode] = useState("normal");
  const [lightningCount, setLightningCount] = useState(0);
  const [isHudVisible, setIsHudVisible] = useState(true);
  const [lastDischargeTime, setLastDischargeTime] = useState("GOTOWY");
  const triggerLightningDischarge = useCallback((targetX, targetY) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("sentinel:plasma-shockwave", {
          detail: { x: targetX, y: targetY }
        })
      );
    }
  }, []);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animationFrameId;
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    let plasmaTime = 0;
    const expandingRings = [
      { radius: 0, speed: 0.8, maxRadius: Math.max(width, height) * 0.9, phase: 0 },
      { radius: 150, speed: 0.7, maxRadius: Math.max(width, height) * 0.9, phase: 1.5 },
      { radius: 320, speed: 0.6, maxRadius: Math.max(width, height) * 0.9, phase: 3 },
      { radius: 520, speed: 0.5, maxRadius: Math.max(width, height) * 0.9, phase: 4.5 },
      { radius: 720, speed: 0.45, maxRadius: Math.max(width, height) * 0.9, phase: 6 }
    ];
    let activeLightnings = [];
    let sparks = [];
    let shockwaves = [];
    let lastLightningTime = performance.now();
    const createLightningSegments = (x1, y1, x2, y2, displacement, iterations) => {
      let points = [
        { x: x1, y: y1 },
        { x: x2, y: y2 }
      ];
      for (let i = 0; i < iterations; i++) {
        const nextPoints = [];
        for (let j = 0; j < points.length - 1; j++) {
          const p1 = points[j];
          const p2 = points[j + 1];
          const midX = (p1.x + p2.x) / 2;
          const midY = (p1.y + p2.y) / 2;
          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const len = Math.hypot(dx, dy);
          const nx = -dy / (len || 1);
          const ny = dx / (len || 1);
          const offset = (Math.random() - 0.5) * displacement;
          const jitterX = midX + nx * offset;
          const jitterY = midY + ny * offset;
          nextPoints.push(p1);
          nextPoints.push({ x: jitterX, y: jitterY });
        }
        nextPoints.push(points[points.length - 1]);
        points = nextPoints;
        displacement *= 0.55;
      }
      return points;
    };
    const spawnLightningBolt = (customTargetX, customTargetY) => {
      const startX = customTargetX !== void 0 ? customTargetX + (Math.random() - 0.5) * 120 : Math.random() * width;
      const startY = 0;
      const endX = customTargetX !== void 0 ? customTargetX : Math.random() * width;
      const endY = customTargetY !== void 0 ? customTargetY : Math.random() * (height * 0.8) + height * 0.2;
      const mainSegments = createLightningSegments(startX, startY, endX, endY, 90, 5);
      activeLightnings.push({
        startX,
        startY,
        endX,
        endY,
        segments: mainSegments,
        alpha: 1,
        width: 3.5,
        color: "#ffffff"
      });
      const branchCount = Math.floor(Math.random() * 3) + 2;
      for (let b = 0; b < branchCount; b++) {
        const randomPointIdx = Math.floor(Math.random() * (mainSegments.length - 2)) + 1;
        const bStart = mainSegments[randomPointIdx];
        const angle = Math.atan2(endY - startY, endX - startX) + (Math.random() - 0.5) * 1.5;
        const branchLen = Math.random() * 160 + 60;
        const bEndX = bStart.x + Math.cos(angle) * branchLen;
        const bEndY = bStart.y + Math.sin(angle) * branchLen;
        activeLightnings.push({
          startX: bStart.x,
          startY: bStart.y,
          endX: bEndX,
          endY: bEndY,
          segments: createLightningSegments(bStart.x, bStart.y, bEndX, bEndY, 40, 4),
          alpha: 0.9,
          width: 1.8,
          color: b % 2 === 0 ? "#38bdf8" : "#c084fc"
        });
      }
      const sparkCount = 20;
      for (let s = 0; s < sparkCount; s++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 2;
        sparks.push({
          x: endX,
          y: endY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: Math.random() * 0.03 + 0.02,
          size: Math.random() * 2.5 + 1.2,
          color: s % 3 === 0 ? "#ffffff" : s % 3 === 1 ? "#00f0ff" : "#a855f7"
        });
      }
      shockwaves.push({
        x: endX,
        y: endY,
        radius: 5,
        maxRadius: 240,
        speed: 7,
        alpha: 0.9,
        colorType: "white"
      });
      setLightningCount((prev) => prev + 1);
      setLastDischargeTime((/* @__PURE__ */ new Date()).toLocaleTimeString());
    };
    const handleCustomShockwave = (e) => {
      const customEvent = e;
      const targetX = customEvent.detail?.x ?? width / 2;
      const targetY = customEvent.detail?.y ?? height * 0.4;
      spawnLightningBolt(targetX, targetY);
      shockwaves.push({
        x: targetX,
        y: targetY,
        radius: 10,
        maxRadius: 400,
        speed: 9,
        alpha: 1,
        colorType: "blue"
      });
      shockwaves.push({
        x: targetX,
        y: targetY,
        radius: 5,
        maxRadius: 320,
        speed: 6,
        alpha: 0.9,
        colorType: "violet"
      });
    };
    window.addEventListener("sentinel:plasma-shockwave", handleCustomShockwave);
    const render = (timestamp) => {
      plasmaTime += 0.012;
      ctx.clearRect(0, 0, width, height);
      const centerX = width / 2;
      const topY = height * 0.15;
      if (fieldMode !== "minimal") {
        const plasmaPulse = Math.sin(plasmaTime * 1.5) * 0.15 + 0.85;
        const baseGradient = ctx.createRadialGradient(
          centerX,
          topY,
          20,
          centerX,
          topY,
          Math.max(width, height) * 0.85
        );
        baseGradient.addColorStop(0, "rgba(255, 255, 255, 0.08)");
        baseGradient.addColorStop(0.2, "rgba(56, 189, 248, 0.07)");
        baseGradient.addColorStop(0.45, "rgba(139, 92, 246, 0.06)");
        baseGradient.addColorStop(0.75, "rgba(76, 29, 149, 0.03)");
        baseGradient.addColorStop(1, "rgba(2, 6, 23, 0)");
        ctx.fillStyle = baseGradient;
        ctx.fillRect(0, 0, width, height);
        expandingRings.forEach((ring) => {
          ring.radius += ring.speed;
          if (ring.radius > ring.maxRadius) {
            ring.radius = 0;
          }
          const progress = ring.radius / ring.maxRadius;
          const ringAlpha = Math.sin(progress * Math.PI) * 0.45 * plasmaPulse;
          if (ringAlpha > 0.01) {
            ctx.save();
            ctx.beginPath();
            ctx.ellipse(centerX, topY + ring.radius * 0.25, ring.radius, ring.radius * 0.65, 0, 0, Math.PI * 2);
            const ringGradient = ctx.createLinearGradient(0, topY, width, topY + ring.radius);
            ringGradient.addColorStop(0, `rgba(255, 255, 255, ${ringAlpha * 0.85})`);
            ringGradient.addColorStop(0.35, `rgba(56, 189, 248, ${ringAlpha * 0.95})`);
            ringGradient.addColorStop(0.7, `rgba(168, 85, 247, ${ringAlpha * 0.9})`);
            ringGradient.addColorStop(1, `rgba(76, 29, 149, ${ringAlpha * 0.4})`);
            ctx.strokeStyle = ringGradient;
            ctx.lineWidth = 1.5 + Math.sin(plasmaTime + ring.phase) * 0.8;
            ctx.shadowBlur = 16;
            ctx.shadowColor = "#8b5cf6";
            ctx.stroke();
            ctx.restore();
          }
        });
        const leftNodeGradient = ctx.createRadialGradient(80, height * 0.4, 10, 80, height * 0.4, 300);
        leftNodeGradient.addColorStop(0, "rgba(0, 240, 255, 0.07)");
        leftNodeGradient.addColorStop(0.5, "rgba(124, 58, 237, 0.04)");
        leftNodeGradient.addColorStop(1, "transparent");
        ctx.fillStyle = leftNodeGradient;
        ctx.fillRect(0, height * 0.1, 400, height * 0.7);
        const rightNodeGradient = ctx.createRadialGradient(width - 80, height * 0.4, 10, width - 80, height * 0.4, 300);
        rightNodeGradient.addColorStop(0, "rgba(192, 132, 252, 0.08)");
        rightNodeGradient.addColorStop(0.5, "rgba(56, 189, 248, 0.04)");
        rightNodeGradient.addColorStop(1, "transparent");
        ctx.fillStyle = rightNodeGradient;
        ctx.fillRect(width - 400, height * 0.1, 400, height * 0.7);
      }
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += sw.speed;
        sw.alpha -= 0.018;
        if (sw.alpha <= 0 || sw.radius >= sw.maxRadius) {
          shockwaves.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        let strokeColor = `rgba(255, 255, 255, ${sw.alpha})`;
        let glowColor = "#ffffff";
        if (sw.colorType === "blue") {
          strokeColor = `rgba(56, 189, 248, ${sw.alpha})`;
          glowColor = "#00f0ff";
        } else if (sw.colorType === "violet") {
          strokeColor = `rgba(168, 85, 247, ${sw.alpha})`;
          glowColor = "#a855f7";
        }
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = Math.max(1, (1 - sw.radius / sw.maxRadius) * 4);
        ctx.shadowBlur = 18;
        ctx.shadowColor = glowColor;
        ctx.stroke();
        ctx.restore();
      }
      const interval = fieldMode === "surge" ? 1200 : fieldMode === "minimal" ? 8e3 : 3200;
      if (timestamp - lastLightningTime > interval) {
        lastLightningTime = timestamp;
        spawnLightningBolt();
      }
      for (let i = activeLightnings.length - 1; i >= 0; i--) {
        const bolt = activeLightnings[i];
        bolt.alpha -= 0.045;
        if (bolt.alpha <= 0) {
          activeLightnings.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.beginPath();
        if (bolt.segments.length > 0) {
          ctx.moveTo(bolt.segments[0].x, bolt.segments[0].y);
          for (let p = 1; p < bolt.segments.length; p++) {
            ctx.lineTo(bolt.segments[p].x, bolt.segments[p].y);
          }
        }
        ctx.strokeStyle = `rgba(168, 85, 247, ${bolt.alpha * 0.5})`;
        ctx.lineWidth = bolt.width * 3.5;
        ctx.shadowBlur = 24;
        ctx.shadowColor = "#c084fc";
        ctx.stroke();
        ctx.strokeStyle = `rgba(56, 189, 248, ${bolt.alpha * 0.8})`;
        ctx.lineWidth = bolt.width * 1.6;
        ctx.shadowBlur = 14;
        ctx.shadowColor = "#00f0ff";
        ctx.stroke();
        ctx.strokeStyle = `rgba(255, 255, 255, ${bolt.alpha})`;
        ctx.lineWidth = Math.max(1, bolt.width * 0.6);
        ctx.shadowBlur = 8;
        ctx.shadowColor = "#ffffff";
        ctx.stroke();
        ctx.restore();
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;
        s.alpha -= s.decay;
        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.alpha;
        ctx.shadowBlur = 10;
        ctx.shadowColor = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      animationFrameId = requestAnimationFrame(render);
    };
    animationFrameId = requestAnimationFrame(render);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("sentinel:plasma-shockwave", handleCustomShockwave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [fieldMode]);
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV(
      "canvas",
      {
        ref: canvasRef,
        className: "fixed inset-0 pointer-events-none z-0",
        style: { opacity: fieldMode === "minimal" ? 0.35 : 0.92 }
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
        lineNumber: 443,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("div", { className: "fixed bottom-4 left-4 z-40 hidden sm:block", children: /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-purple-500/40 shadow-2xl shadow-purple-950/60 font-mono text-xs text-slate-300 space-y-2 max-w-xs transition-all", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between gap-3 border-b border-purple-900/50 pb-1.5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "relative flex h-2.5 w-2.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" }, void 0, false, {
              fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
              lineNumber: 455,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500" }, void 0, false, {
              fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
              lineNumber: 456,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
            lineNumber: 454,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-white text-[11px] tracking-wide flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-cyan-400 animate-pulse" }, void 0, false, {
              fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
              lineNumber: 459,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "POLE PLAZMOWE & BŁYSKAWICE" }, void 0, false, {
              fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
              lineNumber: 460,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
            lineNumber: 458,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
          lineNumber: 453,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setIsHudVisible(!isHudVisible),
            className: "text-[10px] text-purple-300 hover:text-white px-1.5 py-0.5 rounded bg-purple-950/70 border border-purple-800/50 cursor-pointer",
            children: isHudVisible ? "Zwiń" : "Opcje"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
            lineNumber: 464,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
        lineNumber: 452,
        columnNumber: 11
      }, this),
      isHudVisible && /* @__PURE__ */ jsxDEV("div", { className: "space-y-2 pt-1 text-[11px]", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-slate-400", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "Widmo energii:" }, void 0, false, {
            fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
            lineNumber: 475,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-white font-bold text-[10px] flex items-center gap-1", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-white inline-block shadow-[0_0_8px_#fff]", title: "Biały" }, void 0, false, {
              fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
              lineNumber: 477,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-cyan-400 inline-block shadow-[0_0_8px_#38bdf8]", title: "Niebieski" }, void 0, false, {
              fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
              lineNumber: 478,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-purple-500 inline-block shadow-[0_0_8px_#a855f7]", title: "Fioletowy" }, void 0, false, {
              fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
              lineNumber: 479,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Biało-Niebiesko-Fioletowe" }, void 0, false, {
              fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
              lineNumber: 480,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
            lineNumber: 476,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
          lineNumber: 474,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-slate-400", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "Wyładowania łukowe:" }, void 0, false, {
            fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
            lineNumber: 485,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-cyan-300 font-bold", children: [
            lightningCount,
            " impulsów"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
            lineNumber: 486,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
          lineNumber: 484,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-slate-400", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "Ostatni łuk:" }, void 0, false, {
            fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
            lineNumber: 490,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "text-purple-300", children: lastDischargeTime }, void 0, false, {
            fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
            lineNumber: 491,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
          lineNumber: 489,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-3 gap-1 pt-1", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setFieldMode("minimal"),
              className: `py-1 px-1 rounded-lg text-center text-[10px] font-bold border transition-all cursor-pointer ${fieldMode === "minimal" ? "bg-purple-900/60 border-purple-500 text-white shadow-sm" : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,
              children: "Dyskretne"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
              lineNumber: 496,
              columnNumber: 17
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setFieldMode("normal"),
              className: `py-1 px-1 rounded-lg text-center text-[10px] font-bold border transition-all cursor-pointer ${fieldMode === "normal" ? "bg-cyan-900/60 border-cyan-400 text-white shadow-sm" : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,
              children: "Normalne"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
              lineNumber: 506,
              columnNumber: 17
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setFieldMode("surge"),
              className: `py-1 px-1 rounded-lg text-center text-[10px] font-bold border transition-all cursor-pointer ${fieldMode === "surge" ? "bg-red-900/60 border-red-500 text-white shadow-sm" : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,
              children: "Burza"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
              lineNumber: 516,
              columnNumber: 17
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
          lineNumber: 495,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => triggerLightningDischarge(),
            className: "w-full mt-2 py-1.5 px-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-950/50 border border-cyan-300/60 transition-all cursor-pointer active:scale-95 relative overflow-hidden group",
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-x-0 top-0 h-[48%] bg-gradient-to-b from-white/45 via-white/15 to-transparent pointer-events-none rounded-t-xl" }, void 0, false, {
                fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
                lineNumber: 534,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 w-1/3 bg-white/25 -skew-x-12 -translate-x-full group-hover:translate-x-[400%] transition-transform duration-700 pointer-events-none" }, void 0, false, {
                fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
                lineNumber: 536,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(Zap, { className: "w-3.5 h-3.5 text-yellow-200 animate-bounce" }, void 0, false, {
                fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
                lineNumber: 537,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "relative z-10", children: "Wyładuj Błyskawicę Plazmową" }, void 0, false, {
                fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
                lineNumber: 538,
                columnNumber: 17
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
            lineNumber: 529,
            columnNumber: 15
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
        lineNumber: 473,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
      lineNumber: 451,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
      lineNumber: 450,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/PlasmaEnergyField.tsx",
    lineNumber: 441,
    columnNumber: 5
  }, this);
};

