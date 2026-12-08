const playCryoPulseAudio = () => {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.35);
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.38);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.4);
  } catch {
  }
};
const INITIAL_CORES = [
  {
    coreId: 0,
    name: "Core 0 (Prime Cortex-X4 / Ultra)",
    type: "PRIME",
    currentTempC: 38.5,
    targetTempC: 45,
    baseClockGhz: 3.4,
    currentClockGhz: 3.4,
    loadPercent: 18,
    voltageV: 1.05,
    throttlingActive: false,
    status: "OPTIMAL"
  },
  {
    coreId: 1,
    name: "Core 1 (Performance P-Core)",
    type: "PERFORMANCE",
    currentTempC: 36.2,
    targetTempC: 45,
    baseClockGhz: 3,
    currentClockGhz: 3,
    loadPercent: 14,
    voltageV: 1.02,
    throttlingActive: false,
    status: "OPTIMAL"
  },
  {
    coreId: 2,
    name: "Core 2 (Performance P-Core)",
    type: "PERFORMANCE",
    currentTempC: 35.8,
    targetTempC: 45,
    baseClockGhz: 3,
    currentClockGhz: 2.8,
    loadPercent: 12,
    voltageV: 0.98,
    throttlingActive: false,
    status: "OPTIMAL"
  },
  {
    coreId: 3,
    name: "Core 3 (Efficiency E-Core)",
    type: "EFFICIENCY",
    currentTempC: 32.1,
    targetTempC: 40,
    baseClockGhz: 2,
    currentClockGhz: 2,
    loadPercent: 8,
    voltageV: 0.85,
    throttlingActive: false,
    status: "OPTIMAL"
  },
  {
    coreId: 4,
    name: "Core 4 (Efficiency E-Core)",
    type: "EFFICIENCY",
    currentTempC: 31.4,
    targetTempC: 40,
    baseClockGhz: 2,
    currentClockGhz: 1.8,
    loadPercent: 6,
    voltageV: 0.82,
    throttlingActive: false,
    status: "OPTIMAL"
  },
  {
    coreId: 5,
    name: "Core 5 (GPU Compute Shader Core)",
    type: "GPU_COMPUTE",
    currentTempC: 37,
    targetTempC: 50,
    baseClockGhz: 1.2,
    currentClockGhz: 1.2,
    loadPercent: 22,
    voltageV: 0.95,
    throttlingActive: false,
    status: "OPTIMAL"
  },
  {
    coreId: 6,
    name: "Core 6 (Neural NPU Tensor Accelerator)",
    type: "NPU_AI",
    currentTempC: 34,
    targetTempC: 45,
    baseClockGhz: 1.8,
    currentClockGhz: 1.8,
    loadPercent: 15,
    voltageV: 0.9,
    throttlingActive: false,
    status: "OPTIMAL"
  }
];
class CpuThermalGovernorEngine {
  constructor() {
    this.state = {
      packageTempC: 36.5,
      tjMaxC: 100,
      thermalHeadroomC: 63.5,
      // 100 - 36.5
      governorMode: "DYNAMIC_GOVERNOR",
      coolingStatus: "NORMAL_FLOW",
      fanSpeedRpm: 2400,
      cryoCoolantLevelPercent: 98,
      autoThermalDefenseActive: true,
      totalThermalThrottlesPrevented: 47,
      lastCryoPulseTimestamp: null,
      cores: INITIAL_CORES,
      temperatureHistory: [
        { time: "06:00:00", packageTemp: 35, cryoActive: false },
        { time: "06:01:00", packageTemp: 36.2, cryoActive: false },
        { time: "06:02:00", packageTemp: 37.8, cryoActive: false },
        { time: "06:03:00", packageTemp: 35.4, cryoActive: false },
        { time: "06:04:00", packageTemp: 36.5, cryoActive: false }
      ],
      recentLogs: [
        {
          id: "therm-log-1",
          timestamp: new Date(Date.now() - 32e3).toLocaleTimeString(),
          eventType: "OVERHEAT_PREVENTED",
          temperatureBeforeC: 78.4,
          temperatureAfterC: 36.5,
          triggeredBy: "Wykryto próbę CPU Burner / Pętla Cryptominera",
          actionTaken: "Zarządca obniżył napięcie VCore i aktywował przepływ kriogeniczny (-41.9°C)"
        },
        {
          id: "therm-log-2",
          timestamp: new Date(Date.now() - 95e3).toLocaleTimeString(),
          eventType: "CRYO_PULSE_FIRED",
          temperatureBeforeC: 64,
          temperatureAfterC: 32,
          triggeredBy: "Ręczna aktywacja impulsu kriogenicznego",
          actionTaken: "Błyskawiczne schłodzenie rdzeni Prime i GPU w 0 ms"
        }
      ]
    };
    this.listeners = /* @__PURE__ */ new Set();
    this.thermalTicker = null;
    this.startThermalTicker();
  }
  getState() {
    return { ...this.state };
  }
  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }
  notify() {
    const currentState = this.getState();
    this.listeners.forEach((l) => l(currentState));
  }
  startThermalTicker() {
    if (this.thermalTicker) return;
    this.thermalTicker = setInterval(() => {
      let tempDelta = Math.random() * 0.8 - 0.4;
      let targetBase = 36;
      if (this.state.governorMode === "CRYO_PURGE") {
        targetBase = 28.5;
        if (this.state.packageTempC > 30) tempDelta -= 0.6;
      } else if (this.state.governorMode === "COMBAT_TURBO") {
        targetBase = 46;
        if (this.state.packageTempC < 45) tempDelta += 0.4;
      } else if (this.state.governorMode === "SILENT_COOLED") {
        targetBase = 33;
        if (this.state.packageTempC > 34) tempDelta -= 0.3;
      }
      const newPackageTemp = +Math.max(24, Math.min(94, this.state.packageTempC + tempDelta)).toFixed(1);
      const newHeadroom = +(this.state.tjMaxC - newPackageTemp).toFixed(1);
      let status = "NORMAL_FLOW";
      if (this.state.governorMode === "CRYO_PURGE") {
        status = "CRYO_ACTIVE";
      } else if (newPackageTemp > 75) {
        status = "HEAT_SPIKE_DETECTED";
      } else if (newPackageTemp > 88) {
        status = "THROTTLING_ENGAGED";
      }
      const updatedCores = this.state.cores.map((core) => {
        const coreDelta = Math.random() * 0.6 - 0.3;
        const coreTemp = +Math.max(22, Math.min(95, newPackageTemp + (core.type === "PRIME" ? 2.5 : core.type === "PERFORMANCE" ? 1 : -2.5) + coreDelta)).toFixed(1);
        let coreStatus = "OPTIMAL";
        if (coreTemp > 85) coreStatus = "CRITICAL";
        else if (coreTemp > 75) coreStatus = "THROTTLING_RISK";
        else if (coreTemp > 60) coreStatus = "HOT";
        else if (coreTemp > 45) coreStatus = "WARM";
        return {
          ...core,
          currentTempC: coreTemp,
          status: coreStatus,
          throttlingActive: coreTemp > 85
        };
      });
      const nowTime = (/* @__PURE__ */ new Date()).toLocaleTimeString();
      const updatedHistory = [
        ...this.state.temperatureHistory.slice(-14),
        { time: nowTime, packageTemp: newPackageTemp, cryoActive: this.state.governorMode === "CRYO_PURGE" }
      ];
      this.state = {
        ...this.state,
        packageTempC: newPackageTemp,
        thermalHeadroomC: newHeadroom,
        coolingStatus: status,
        cores: updatedCores,
        temperatureHistory: updatedHistory
      };
      if (this.state.autoThermalDefenseActive && newPackageTemp > 82) {
        this.triggerCryoPulseCooldown("Automatyczny Strażnik Termiczny (Wykryto Przegrzanie)");
      } else {
        this.notify();
      }
    }, 2500);
  }
  // ❄️ AKTYWACJA IMPULSU KRIOGENICZNEGO (-25°C w 0 ms)
  triggerCryoPulseCooldown(triggeredReason = "Ręczny Impuls Chłodzący") {
    playCryoPulseAudio();
    const tempBefore = this.state.packageTempC;
    const tempAfter = Math.max(26, +(tempBefore - 24.5).toFixed(1));
    const newLog = {
      id: `cryo-${Date.now()}`,
      timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      eventType: "CRYO_PULSE_FIRED",
      temperatureBeforeC: tempBefore,
      temperatureAfterC: tempAfter,
      triggeredBy: triggeredReason,
      actionTaken: `⚡ Natychmiastowy zrzut temperatury o ${(tempBefore - tempAfter).toFixed(1)}°C. Obniżono napięcie VCore i aktywowano kriogeniczny obieg freonu.`
    };
    const updatedCores = this.state.cores.map((core) => ({
      ...core,
      currentTempC: Math.max(24, +(core.currentTempC - 24).toFixed(1)),
      status: "OPTIMAL",
      throttlingActive: false
    }));
    this.state = {
      ...this.state,
      packageTempC: tempAfter,
      thermalHeadroomC: +(this.state.tjMaxC - tempAfter).toFixed(1),
      coolingStatus: "CRYO_ACTIVE",
      totalThermalThrottlesPrevented: this.state.totalThermalThrottlesPrevented + 1,
      lastCryoPulseTimestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      cores: updatedCores,
      recentLogs: [newLog, ...this.state.recentLogs.slice(0, 19)]
    };
    this.notify();
  }
  // Symulacja ataku malware na procesor i automatyczne stłumienie ciepła
  simulateMalwareThermalSpike(malwareName) {
    const spikeTemp = Math.min(92, +(this.state.packageTempC + 35).toFixed(1));
    this.state = {
      ...this.state,
      packageTempC: spikeTemp,
      thermalHeadroomC: +(this.state.tjMaxC - spikeTemp).toFixed(1),
      coolingStatus: "HEAT_SPIKE_DETECTED"
    };
    this.notify();
    setTimeout(() => {
      this.triggerCryoPulseCooldown(`Stłumienie ataku termicznego [${malwareName}]`);
    }, 800);
  }
  setGovernorMode(mode) {
    let fanSpeed = 2400;
    if (mode === "CRYO_PURGE") {
      fanSpeed = 5200;
      this.triggerCryoPulseCooldown("Przełączenie na Tryb Kriogeniczny");
    } else if (mode === "COMBAT_TURBO") {
      fanSpeed = 4600;
    } else if (mode === "SILENT_COOLED") {
      fanSpeed = 1200;
    }
    const log = {
      id: `gov-${Date.now()}`,
      timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      eventType: "GOVERNOR_CHANGED",
      temperatureBeforeC: this.state.packageTempC,
      temperatureAfterC: this.state.packageTempC,
      triggeredBy: `Zmiana profilu zarządcy na [${mode}]`,
      actionTaken: `Ustawiono docelowe taktowania i prędkość wentylatora: ${fanSpeed} RPM.`
    };
    this.state = {
      ...this.state,
      governorMode: mode,
      fanSpeedRpm: fanSpeed,
      recentLogs: [log, ...this.state.recentLogs.slice(0, 19)]
    };
    this.notify();
  }
  toggleAutoThermalDefense() {
    this.state = {
      ...this.state,
      autoThermalDefenseActive: !this.state.autoThermalDefenseActive
    };
    this.notify();
  }
}
export const cpuThermalGovernorEngine = new CpuThermalGovernorEngine();

