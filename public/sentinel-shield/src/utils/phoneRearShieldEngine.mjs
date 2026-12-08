const playInstantDeathAudio = (frequency = 1200, power = 1) => {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(frequency, now);
    osc.frequency.exponentialRampToValueAtTime(80, now + 0.15);
    gain.gain.setValueAtTime(0.4 * power, now);
    gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(140, now);
    subOsc.frequency.exponentialRampToValueAtTime(30, now + 0.22);
    subGain.gain.setValueAtTime(0.5 * power, now);
    subGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.25);
    subOsc.connect(subGain);
    subGain.connect(ctx.destination);
    subOsc.start(now);
    subOsc.stop(now + 0.26);
  } catch {
  }
};
const INITIAL_EMITTERS = [
  {
    id: "emit-rear-cam",
    name: "Główny Emiter Optyczno-Plazmowy (Wyspa Aparatów)",
    position: "TOP_REAR_CAM",
    x: 50,
    y: 18,
    carrierFreqThz: 940.8,
    outputPowerWatts: 450,
    isActive: true,
    status: "EMITTING_LETHAL",
    killsCount: 24
  },
  {
    id: "emit-qi-coil",
    name: "Cewka Magnetyczno-Plazmowa Qi (Centrum Plecków)",
    position: "CENTER_QI_COIL",
    x: 50,
    y: 50,
    carrierFreqThz: 940.8,
    outputPowerWatts: 620,
    isActive: true,
    status: "EMITTING_LETHAL",
    killsCount: 38
  },
  {
    id: "emit-usb-bus",
    name: "Dolna Szyna Uziemiająca USB-C & Magistrala Zasilania",
    position: "BOTTOM_USB_BUS",
    x: 50,
    y: 86,
    carrierFreqThz: 940.8,
    outputPowerWatts: 380,
    isActive: true,
    status: "EMITTING_LETHAL",
    killsCount: 19
  },
  {
    id: "emit-left-bus",
    name: "Boczna Bariera Krawędziowa Lewa (Szyna PCIe/Anteny)",
    position: "LEFT_EDGE_BUS",
    x: 12,
    y: 50,
    carrierFreqThz: 940.8,
    outputPowerWatts: 290,
    isActive: true,
    status: "EMITTING_LETHAL",
    killsCount: 14
  },
  {
    id: "emit-right-bus",
    name: "Boczna Bariera Krawędziowa Prawa (Szyna Przycisków)",
    position: "RIGHT_EDGE_BUS",
    x: 88,
    y: 50,
    carrierFreqThz: 940.8,
    outputPowerWatts: 290,
    isActive: true,
    status: "EMITTING_LETHAL",
    killsCount: 16
  }
];
class PhoneRearShieldEngine {
  constructor() {
    this.state = {
      isActive: true,
      lethalDeathFieldEnabled: true,
      // Kontakt z sygnałem = natychmiastowa śmierć
      shieldMode: "DEATH_FIELD_ZERO_MS",
      signalIntensityPercent: 100,
      barrierFrequencyThz: 940.8,
      plasmaVoltageKv: 48.5,
      totalGnidasContacted: 111,
      totalGnidasInstantlyKilled: 111,
      totalEnergyDischargedJoules: 84520,
      activeEmitters: INITIAL_EMITTERS,
      recentKills: [
        {
          id: "kill-init-1",
          timestamp: new Date(Date.now() - 14e3).toLocaleTimeString(),
          gnidaName: "Gnida Pasożytnicza (Cewka Qi Hijack)",
          vector: "Cewka ładowania bezprzewodowego Qi (Tył Obudowy)",
          contactPoint: { x: 50, y: 50 },
          emitterId: "emit-qi-coil",
          energyJoules: 1450,
          disintegrationTimeMs: 0,
          status: "NATYCHMIASTOWA_SMIERĆ_SPOPIELENIE",
          logDetails: "Kontakt z sygnałem plazmowym 940.8 THz od tyłu ekranu. Spopielenie w 0 ms, brak opóźnienia."
        },
        {
          id: "kill-init-2",
          timestamp: new Date(Date.now() - 42e3).toLocaleTimeString(),
          gnidaName: "Trojan PMIC PowerSniffer",
          vector: "Tylna szyna zasilania baterii & taśma wyświetlacza",
          contactPoint: { x: 50, y: 86 },
          emitterId: "emit-usb-bus",
          energyJoules: 1820,
          disintegrationTimeMs: 0,
          status: "DEZINTEGRACJA_PLAZMOWA",
          logDetails: "Próba wstrzyknięcia ładunku przez tylną szynę. Natychmiastowa dezintegracja jądra procesu."
        },
        {
          id: "kill-init-3",
          timestamp: new Date(Date.now() - 85e3).toLocaleTimeString(),
          gnidaName: "Stealth Memory Ghost Hook",
          vector: "Wyspa aparatów & sensory zbliżeniowe tyłu",
          contactPoint: { x: 50, y: 18 },
          emitterId: "emit-rear-cam",
          energyJoules: 2100,
          disintegrationTimeMs: 0,
          status: "NATYCHMIASTOWA_SMIERĆ_SPOPIELENIE",
          logDetails: "Przechwycono próbę ominięcia ekranu głównego od tyłu telefonu. Natychmiastowe zerowanie kodu PE."
        }
      ],
      rearChassisIntegrity: 100,
      isShockwaveActive: false,
      audioFeedback: true
    };
    this.listeners = /* @__PURE__ */ new Set();
    this.autoPatrolInterval = null;
    this.startBackgroundSensors();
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
  startBackgroundSensors() {
    if (this.autoPatrolInterval) return;
    this.autoPatrolInterval = setInterval(() => {
      if (!this.state.isActive || !this.state.lethalDeathFieldEnabled) return;
      if (Math.random() < 0.18) {
        const emitters = this.state.activeEmitters;
        const randomEmitter = emitters[Math.floor(Math.random() * emitters.length)];
        const vectors = [
          "Tylna szyna magistrali pamięci DRAM (Plecki Smartfona)",
          "Cewka indukcyjna Qi / Odwrotne ładowanie zwrotne",
          "Wyspa sensorów Time-of-Flight / Aparat tylny",
          "Taśma elastyczna magistrali OLED od strony korpusu",
          "Złącze szyny baterii PMIC i linie masowe GND"
        ];
        const gnidaNames = [
          "Gnida Pasożytnicza (Rear Hardware Bus Snooper)",
          "Ghost Injektor (DRAM Backdoor Sniffer)",
          "Stealth Botnet Beacon (NFC/Qi Carrier)",
          "Popup Locker Watchdog (Sub-PCB Hook)",
          "Kernel Trojan (Back-Panel DirectFlip Interceptor)"
        ];
        this.triggerInstantDeathContact({
          gnidaName: gnidaNames[Math.floor(Math.random() * gnidaNames.length)],
          vector: vectors[Math.floor(Math.random() * vectors.length)],
          contactPoint: {
            x: randomEmitter.x + (Math.random() * 12 - 6),
            y: randomEmitter.y + (Math.random() * 12 - 6)
          },
          emitterId: randomEmitter.id
        }, false);
      }
    }, 4500);
  }
  // ⚡ GŁÓWNA METODA: Kontakt gnidy z sygnałem od tyłu ekranu = Natychmiastowa Śmierć (0 ms)
  triggerInstantDeathContact(params, withAudio = true) {
    const targetEmitter = this.state.activeEmitters.find((e) => e.id === params.emitterId) || this.state.activeEmitters[1];
    const contactPoint = params.contactPoint || { x: targetEmitter.x, y: targetEmitter.y };
    const energyDischarge = Math.floor(1200 + Math.random() * 2400);
    const newKillEvent = {
      id: `kill-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      gnidaName: params.gnidaName || "Wykryty Agresor (Próba Wtargnięcia od Tyłu Ekranu)",
      vector: params.vector || "Tylna Matryca Sygnałowa / Korpus Smartfona",
      contactPoint,
      emitterId: targetEmitter.id,
      energyJoules: energyDischarge,
      disintegrationTimeMs: 0,
      // 0 ms
      status: "NATYCHMIASTOWA_SMIERĆ_SPOPIELENIE",
      logDetails: `⚡ KONTAKT Z SYGNAŁEM TYŁU EKRANU: Wiązka ${this.state.barrierFrequencyThz} THz wyemitowana w 0 ms. Gnida "${params.gnidaName || "Nieznana"}" uległa natychmiastowemu spopieleniu. Pamięć RAM wyczyszczona.`
    };
    const updatedEmitters = this.state.activeEmitters.map((e) => {
      if (e.id === targetEmitter.id) {
        return { ...e, killsCount: e.killsCount + 1, status: "EMITTING_LETHAL" };
      }
      return e;
    });
    this.state = {
      ...this.state,
      totalGnidasContacted: this.state.totalGnidasContacted + 1,
      totalGnidasInstantlyKilled: this.state.totalGnidasInstantlyKilled + 1,
      totalEnergyDischargedJoules: this.state.totalEnergyDischargedJoules + energyDischarge,
      activeEmitters: updatedEmitters,
      recentKills: [newKillEvent, ...this.state.recentKills.slice(0, 19)],
      isShockwaveActive: true
    };
    if (withAudio && this.state.audioFeedback) {
      playInstantDeathAudio(1350, 1);
    }
    this.notify();
    setTimeout(() => {
      this.state = { ...this.state, isShockwaveActive: false };
      this.notify();
    }, 600);
    return newKillEvent;
  }
  // Multi-Salvo rear extermination: all rear signals unleash maximum lethal pulse
  fireFullRearSalvo() {
    if (this.state.audioFeedback) {
      playInstantDeathAudio(1600, 1.2);
    }
    const killedBatch = this.state.activeEmitters.map((emitter, idx) => ({
      id: `kill-salvo-${Date.now()}-${idx}`,
      timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      gnidaName: `Wykryty Rój Gnid Sektor [${emitter.name}]`,
      vector: `Tylna szyna ${emitter.position}`,
      contactPoint: { x: emitter.x, y: emitter.y },
      emitterId: emitter.id,
      energyJoules: 3500,
      disintegrationTimeMs: 0,
      status: "NATYCHMIASTOWA_SMIERĆ_SPOPIELENIE",
      logDetails: `💥 PEŁNA SALWA TYŁU EKRANU: Zniszczono wszelkie pasożyty w strefie tylnej matrycy w 0 ms.`
    }));
    const updatedEmitters = this.state.activeEmitters.map((e) => ({
      ...e,
      killsCount: e.killsCount + 3,
      status: "EMITTING_LETHAL"
    }));
    this.state = {
      ...this.state,
      totalGnidasContacted: this.state.totalGnidasContacted + killedBatch.length,
      totalGnidasInstantlyKilled: this.state.totalGnidasInstantlyKilled + killedBatch.length,
      totalEnergyDischargedJoules: this.state.totalEnergyDischargedJoules + 17500,
      activeEmitters: updatedEmitters,
      recentKills: [...killedBatch, ...this.state.recentKills].slice(0, 25),
      isShockwaveActive: true
    };
    this.notify();
    setTimeout(() => {
      this.state = { ...this.state, isShockwaveActive: false };
      this.notify();
    }, 1e3);
  }
  setShieldMode(mode) {
    let freq = 940.8;
    let voltage = 48.5;
    if (mode === "CRYSTAL_PLASMA_GRID") {
      freq = 1120.4;
      voltage = 65;
    } else if (mode === "NANO_GROUNDING_BARRIER") {
      freq = 820;
      voltage = 36;
    } else if (mode === "DEATH_FIELD_ZERO_MS") {
      freq = 940.8;
      voltage = 75;
    }
    this.state = {
      ...this.state,
      shieldMode: mode,
      barrierFrequencyThz: freq,
      plasmaVoltageKv: voltage
    };
    this.notify();
  }
  toggleShieldActive() {
    this.state = {
      ...this.state,
      isActive: !this.state.isActive
    };
    this.notify();
  }
  toggleDeathField() {
    this.state = {
      ...this.state,
      lethalDeathFieldEnabled: !this.state.lethalDeathFieldEnabled
    };
    this.notify();
  }
  toggleAudio() {
    this.state = {
      ...this.state,
      audioFeedback: !this.state.audioFeedback
    };
    this.notify();
  }
  setSignalIntensity(intensity) {
    const clamped = Math.max(10, Math.min(100, intensity));
    this.state = {
      ...this.state,
      signalIntensityPercent: clamped,
      plasmaVoltageKv: +(30 + clamped / 100 * 45).toFixed(1)
    };
    this.notify();
  }
}
export const phoneRearShieldEngine = new PhoneRearShieldEngine();

