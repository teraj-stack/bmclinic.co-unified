const INITIAL_CONNECTORS = [
  {
    id: "conn-pcie-1",
    name: "PCIe Gen5 x16 Slot #1 (Primary Accelerator / GPU)",
    category: "PCI_EXPRESS",
    slotIndex: 1,
    physicalLocation: "Główna Magistrala Płyty Głównej (Szyna Górna)",
    status: "OPTIMAL",
    voltageV: 12.08,
    currentAmperes: 14.85,
    powerWatts: 179.39,
    frequencyMhz: 32e3,
    // 32 GT/s
    impedanceOhms: 85.2,
    noiseSnrDb: 42.6,
    emFieldStrengthVpm: 3.4,
    phaseAngleDeg: 1.2,
    temperatureC: 44.5,
    coords: { x: 120, y: 180, pinCount: 164 },
    waveformType: "PULSE_SQUARE",
    sampleHistory: []
  },
  {
    id: "conn-pcie-2",
    name: "PCIe Gen4 x4 Slot #2 (NVMe RAID Direct Bus)",
    category: "PCI_EXPRESS",
    slotIndex: 2,
    physicalLocation: "Magistrala PCI-E Dolna (Mostek PCH)",
    status: "OPTIMAL",
    voltageV: 3.32,
    currentAmperes: 3.12,
    powerWatts: 10.36,
    frequencyMhz: 16e3,
    impedanceOhms: 84.8,
    noiseSnrDb: 46.1,
    emFieldStrengthVpm: 1.1,
    phaseAngleDeg: 0.5,
    temperatureC: 38.2,
    coords: { x: 120, y: 320, pinCount: 64 },
    waveformType: "SINE",
    sampleHistory: []
  },
  {
    id: "conn-usbc-pd",
    name: "USB-C PD 3.1 & Thunderbolt 4 High-Speed Bus",
    category: "USB_C_THUNDERBOLT",
    slotIndex: 3,
    physicalLocation: "Tylny Panel Złączy I/O - Port 1",
    status: "OPTIMAL",
    voltageV: 20.05,
    currentAmperes: 4.82,
    powerWatts: 96.64,
    frequencyMhz: 4e4,
    impedanceOhms: 90.1,
    noiseSnrDb: 39.8,
    emFieldStrengthVpm: 2.8,
    phaseAngleDeg: 2.1,
    temperatureC: 36.9,
    coords: { x: 40, y: 110, pinCount: 24 },
    waveformType: "BURST_DISCHARGE",
    sampleHistory: []
  },
  {
    id: "conn-dp-hdmi",
    name: "DisplayPort 2.1 / HDMI 2.1 Video PHY Stream",
    category: "DISPLAYPORT_HDMI",
    slotIndex: 4,
    physicalLocation: "Tylny Panel Wyjść Wideo DisplayPort",
    status: "OPTIMAL",
    voltageV: 3.28,
    currentAmperes: 1.45,
    powerWatts: 4.76,
    frequencyMhz: 1e4,
    impedanceOhms: 100.2,
    noiseSnrDb: 48.3,
    emFieldStrengthVpm: 0.9,
    phaseAngleDeg: 0.3,
    temperatureC: 33.1,
    coords: { x: 40, y: 220, pinCount: 20 },
    waveformType: "SINE",
    sampleHistory: []
  },
  {
    id: "conn-vrm-rail",
    name: "12VHPWR High-Current VRM Rail & Power Delivery",
    category: "POWER_RAIL_VRM",
    slotIndex: 5,
    physicalLocation: "Sekcja Zasilania Płyty (Mosfety DrMOS & Dławiki)",
    status: "OPTIMAL",
    voltageV: 12.14,
    currentAmperes: 26.4,
    powerWatts: 320.5,
    frequencyMhz: 800,
    // PWM switching freq kHz/MHz
    impedanceOhms: 0.08,
    noiseSnrDb: 54,
    emFieldStrengthVpm: 4.9,
    phaseAngleDeg: 3.8,
    temperatureC: 51.2,
    coords: { x: 260, y: 80, pinCount: 16 },
    waveformType: "HARMONIC_SAWTOOTH",
    sampleHistory: []
  },
  {
    id: "conn-gpio-bus",
    name: "Low-Latency GPIO / SPI / I2C Bus & Sensor Line",
    category: "GPIO_HEADER",
    slotIndex: 6,
    physicalLocation: "Listwa Szpilkowa Płyty (Header JTAG/GPIO)",
    status: "OPTIMAL",
    voltageV: 3.3,
    currentAmperes: 0.35,
    powerWatts: 1.15,
    frequencyMhz: 50,
    impedanceOhms: 50,
    noiseSnrDb: 58.2,
    emFieldStrengthVpm: 0.3,
    phaseAngleDeg: 0.1,
    temperatureC: 29.4,
    coords: { x: 340, y: 360, pinCount: 40 },
    waveformType: "PULSE_SQUARE",
    sampleHistory: []
  }
];
class PciTelemetryEngine {
  constructor() {
    this.listeners = /* @__PURE__ */ new Set();
    this.telemetryInterval = null;
    this.stressSimulation = {
      active: false,
      cpuPercent: 0,
      ramPercent: 0
    };
    const now = Date.now();
    const initializedConnectors = INITIAL_CONNECTORS.map((c) => {
      const history = [];
      for (let i = 20; i >= 0; i--) {
        const timeOffset = now - i * 1e3;
        const timeStr = new Date(timeOffset).toLocaleTimeString();
        history.push({
          timestamp: timeStr,
          epochMs: timeOffset,
          voltage: +(c.voltageV + (Math.random() * 0.1 - 0.05)).toFixed(2),
          current: +(c.currentAmperes + (Math.random() * 0.2 - 0.1)).toFixed(2),
          power: +(c.powerWatts + (Math.random() * 2 - 1)).toFixed(2),
          frequency: +(c.frequencyMhz + (Math.random() * 5 - 2.5)).toFixed(1),
          emField: +(c.emFieldStrengthVpm + (Math.random() * 0.2 - 0.1)).toFixed(2),
          phase: +(c.phaseAngleDeg + (Math.random() * 0.2 - 0.1)).toFixed(2)
        });
      }
      return {
        ...c,
        sampleHistory: history
      };
    });
    const globalHistory = [];
    for (let i = 20; i >= 0; i--) {
      const timeOffset = now - i * 1e3;
      const timeStr = new Date(timeOffset).toLocaleTimeString();
      globalHistory.push({
        time: timeStr,
        epochMs: timeOffset,
        pcie1_voltage: 12.08 + (Math.random() * 0.1 - 0.05),
        pcie1_current: 14.85 + (Math.random() * 0.4 - 0.2),
        pcie1_emField: 3.4 + (Math.random() * 0.2 - 0.1),
        pcie2_voltage: 3.32 + (Math.random() * 0.04 - 0.02),
        pcie2_current: 3.12 + (Math.random() * 0.1 - 0.05),
        pcie2_emField: 1.1 + (Math.random() * 0.1 - 0.05),
        usbc_voltage: 20.05 + (Math.random() * 0.1 - 0.05),
        usbc_current: 4.82 + (Math.random() * 0.2 - 0.1),
        usbc_emField: 2.8 + (Math.random() * 0.2 - 0.1),
        vrm_voltage: 12.14 + (Math.random() * 0.1 - 0.05),
        vrm_current: 26.4 + (Math.random() * 0.6 - 0.3),
        vrm_emField: 4.9 + (Math.random() * 0.3 - 0.15),
        dp_voltage: 3.28 + (Math.random() * 0.02 - 0.01),
        dp_current: 1.45 + (Math.random() * 0.05 - 0.02),
        dp_emField: 0.9 + (Math.random() * 0.05 - 0.02),
        gpio_voltage: 3.3 + (Math.random() * 0.02 - 0.01),
        gpio_current: 0.35 + (Math.random() * 0.02 - 0.01),
        gpio_emField: 0.3 + (Math.random() * 0.02 - 0.01),
        aggregatePowerW: +(179.39 + 10.36 + 96.64 + 4.76 + 320.5 + 1.15).toFixed(2),
        harmonicDistortionThd: +(0.85 + Math.random() * 0.15).toFixed(2)
      });
    }
    this.state = {
      isStreaming: true,
      samplingRateHz: 500,
      totalConnectorsMonitored: initializedConnectors.length,
      activeAnomaliesCount: 0,
      totalPowerDrawnWatts: 612.8,
      averageEmFieldVpm: 2.23,
      peakFrequencyGhz: 40,
      connectors: initializedConnectors,
      globalOscilloscopeHistory: globalHistory,
      recentIncidents: [
        {
          id: "inc-pci-init-1",
          timestamp: new Date(Date.now() - 45e3).toLocaleTimeString(),
          connectorId: "conn-pcie-1",
          connectorName: "PCIe Gen5 x16 Slot #1",
          anomalyType: "HARMONIC_PULSE_STABILIZED",
          severity: "LOW",
          recordedValues: "V=12.18V, I=15.4A, EM=3.6 V/m",
          actionTaken: "Filtracja zakłóceń EMI na szynie PCIe x16 zakończona sukcesem."
        }
      ]
    };
    this.startStreaming();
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
  startStreaming() {
    if (this.telemetryInterval) return;
    this.telemetryInterval = setInterval(() => {
      const now = Date.now();
      const timeStr = new Date(now).toLocaleTimeString();
      let totalWatts = 0;
      let totalEm = 0;
      let anomalyCount = 0;
      const isStress = this.stressSimulation.active;
      const cpuFactor = isStress ? this.stressSimulation.cpuPercent / 100 : 0;
      const ramFactor = isStress ? this.stressSimulation.ramPercent / 100 : 0;
      const updatedConnectors = this.state.connectors.map((c) => {
        const vNoise = Math.random() * 0.08 - 0.04;
        const iNoise = Math.random() * 0.15 - 0.075;
        const emNoise = Math.random() * 0.1 - 0.05;
        let baseV = c.voltageV;
        let baseI = c.currentAmperes;
        let baseEm = c.emFieldStrengthVpm;
        if (isStress) {
          if (c.id === "conn-vrm-rail") {
            baseI = 26.4 + cpuFactor * 68;
            baseV = Math.max(11.4, 12.14 - cpuFactor * 0.45);
            baseEm = 4.9 + cpuFactor * 9.5;
          } else if (c.id === "conn-pcie-1") {
            baseI = 14.85 + (cpuFactor * 0.7 + ramFactor * 0.3) * 18;
            baseEm = 3.4 + cpuFactor * 6.2;
          } else if (c.id === "conn-pcie-2") {
            baseI = 3.12 + ramFactor * 8.4;
            baseEm = 1.1 + ramFactor * 4.8;
          } else {
            baseI = c.currentAmperes * (1 + cpuFactor * 0.35);
            baseEm = c.emFieldStrengthVpm * (1 + cpuFactor * 0.5);
          }
        }
        const newV = +Math.max(0, baseV + vNoise).toFixed(2);
        const newI = +Math.max(0, baseI + iNoise).toFixed(2);
        const newP = +(newV * newI).toFixed(2);
        const newEm = +Math.max(0.1, baseEm + emNoise).toFixed(2);
        totalWatts += newP;
        totalEm += newEm;
        let status = c.status;
        if (newEm > 8 || newV > c.voltageV * 1.25) {
          status = "ANOMALY_DETECTED";
          anomalyCount++;
        } else if (newEm > 5) {
          status = "HARMONIC_SPIKE";
        } else if (status !== "ISOLATED") {
          status = "OPTIMAL";
        }
        const newHistory = [
          ...c.sampleHistory.slice(-24),
          {
            timestamp: timeStr,
            epochMs: now,
            voltage: newV,
            current: newI,
            power: newP,
            frequency: c.frequencyMhz,
            emField: newEm,
            phase: c.phaseAngleDeg
          }
        ];
        return {
          ...c,
          voltageV: newV,
          currentAmperes: newI,
          powerWatts: newP,
          emFieldStrengthVpm: newEm,
          status,
          sampleHistory: newHistory
        };
      });
      const pcie1 = updatedConnectors.find((c) => c.id === "conn-pcie-1") || updatedConnectors[0];
      const pcie2 = updatedConnectors.find((c) => c.id === "conn-pcie-2") || updatedConnectors[1];
      const usbc = updatedConnectors.find((c) => c.id === "conn-usbc-pd") || updatedConnectors[2];
      const vrm = updatedConnectors.find((c) => c.id === "conn-vrm-rail") || updatedConnectors[4];
      const dp = updatedConnectors.find((c) => c.id === "conn-dp-hdmi") || updatedConnectors[3];
      const gpio = updatedConnectors.find((c) => c.id === "conn-gpio-bus") || updatedConnectors[5];
      const newGlobalPoint = {
        time: timeStr,
        epochMs: now,
        pcie1_voltage: pcie1.voltageV,
        pcie1_current: pcie1.currentAmperes,
        pcie1_emField: pcie1.emFieldStrengthVpm,
        pcie2_voltage: pcie2.voltageV,
        pcie2_current: pcie2.currentAmperes,
        pcie2_emField: pcie2.emFieldStrengthVpm,
        usbc_voltage: usbc.voltageV,
        usbc_current: usbc.currentAmperes,
        usbc_emField: usbc.emFieldStrengthVpm,
        vrm_voltage: vrm.voltageV,
        vrm_current: vrm.currentAmperes,
        vrm_emField: vrm.emFieldStrengthVpm,
        dp_voltage: dp.voltageV,
        dp_current: dp.currentAmperes,
        dp_emField: dp.emFieldStrengthVpm,
        gpio_voltage: gpio.voltageV,
        gpio_current: gpio.currentAmperes,
        gpio_emField: gpio.emFieldStrengthVpm,
        aggregatePowerW: +totalWatts.toFixed(2),
        harmonicDistortionThd: +(0.8 + Math.random() * 0.25 + (isStress ? cpuFactor * 4.8 : 0)).toFixed(2)
      };
      this.state = {
        ...this.state,
        totalPowerDrawnWatts: +totalWatts.toFixed(2),
        averageEmFieldVpm: +(totalEm / updatedConnectors.length).toFixed(2),
        activeAnomaliesCount: anomalyCount,
        connectors: updatedConnectors,
        globalOscilloscopeHistory: [...this.state.globalOscilloscopeHistory.slice(-24), newGlobalPoint]
      };
      this.notify();
    }, 1500);
  }
  stopStreaming() {
    if (this.telemetryInterval) {
      clearInterval(this.telemetryInterval);
      this.telemetryInterval = null;
    }
    this.state = { ...this.state, isStreaming: false };
    this.notify();
  }
  toggleStreaming() {
    if (this.state.isStreaming) {
      this.stopStreaming();
    } else {
      this.state = { ...this.state, isStreaming: true };
      this.startStreaming();
    }
  }
  // Wymuszenie stabilizacji i tłumienia zakłóceń na wybranym złączu lub na wszystkich
  applyHardwareGroundingClamping(connectorId) {
    const nowTime = (/* @__PURE__ */ new Date()).toLocaleTimeString();
    if (connectorId && connectorId !== "ALL") {
      this.state.connectors = this.state.connectors.map((c) => {
        if (c.id === connectorId) {
          return {
            ...c,
            status: "OPTIMAL",
            emFieldStrengthVpm: +Math.min(c.emFieldStrengthVpm, 1.5).toFixed(2),
            noiseSnrDb: Math.max(c.noiseSnrDb, 50)
          };
        }
        return c;
      });
      this.state.recentIncidents = [
        {
          id: `clamp-${Date.now()}`,
          timestamp: nowTime,
          connectorId,
          connectorName: this.state.connectors.find((c) => c.id === connectorId)?.name || "Wybrane Złącze",
          anomalyType: "EM_CLAMPING_APPLIED",
          severity: "LOW",
          recordedValues: "Tłumienie indukcji i uziemienie warkocza ekranującego",
          actionTaken: "Skutecznie zredukowano pole EM i wyeliminowano przepięcia w pętli."
        },
        ...this.state.recentIncidents.slice(0, 19)
      ];
    } else {
      this.state.connectors = this.state.connectors.map((c) => ({
        ...c,
        status: "OPTIMAL",
        emFieldStrengthVpm: +Math.min(c.emFieldStrengthVpm, 1.8).toFixed(2),
        noiseSnrDb: Math.max(c.noiseSnrDb, 48)
      }));
      this.state.recentIncidents = [
        {
          id: `clamp-all-${Date.now()}`,
          timestamp: nowTime,
          connectorId: "ALL",
          connectorName: "Wszystkie Szyny PCI & Porty I/O",
          anomalyType: "GLOBAL_EM_HARMONIC_PURGE",
          severity: "MEDIUM",
          recordedValues: "Zastosowano globalne uziemienie plazmowe 0.05 Ohm",
          actionTaken: "Zredukowano pole EM na całej listwie PCI do wartości nominalnych < 2.0 V/m."
        },
        ...this.state.recentIncidents.slice(0, 19)
      ];
    }
    this.notify();
  }
  // Symulacja ataku indukcyjnego / rezonansu na szynie PCI dla celów diagnostycznych
  injectTestHarmonicPulse(connectorId = "conn-pcie-1") {
    const nowTime = (/* @__PURE__ */ new Date()).toLocaleTimeString();
    this.state.connectors = this.state.connectors.map((c) => {
      if (c.id === connectorId) {
        return {
          ...c,
          status: "ANOMALY_DETECTED",
          emFieldStrengthVpm: +(c.emFieldStrengthVpm + 8.5).toFixed(2),
          voltageV: +(c.voltageV * 1.15).toFixed(2),
          currentAmperes: +(c.currentAmperes * 1.35).toFixed(2),
          powerWatts: +(c.powerWatts * 1.55).toFixed(2)
        };
      }
      return c;
    });
    this.state.recentIncidents = [
      {
        id: `inject-${Date.now()}`,
        timestamp: nowTime,
        connectorId,
        connectorName: this.state.connectors.find((c) => c.id === connectorId)?.name || "Szyna PCI",
        anomalyType: "SIMULATED_RESONANCE_INDUCTION",
        severity: "HIGH",
        recordedValues: "Skok pola EM +8.5 V/m, wzrost prądu o 35%",
        actionTaken: "Wstrzyknięto impuls testowy rezonansu elektromagnetycznego."
      },
      ...this.state.recentIncidents.slice(0, 19)
    ];
    this.notify();
  }
  setStressSimulation(active, cpuPercent = 0, ramPercent = 0) {
    this.stressSimulation = {
      active,
      cpuPercent: Math.max(0, Math.min(100, cpuPercent)),
      ramPercent: Math.max(0, Math.min(100, ramPercent))
    };
    this.notify();
  }
  getStressSimulation() {
    return { ...this.stressSimulation };
  }
}
export const pciTelemetryEngine = new PciTelemetryEngine();

