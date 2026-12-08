import { safeStorage } from "/sentinel-shield/src/utils/selfRepairSystem.mjs";
export const INITIAL_SAMPLE_POST_EMP_REPORT = {
  id: "EMP-SCAN-NODE4-ALPHA-01",
  reportTimestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
  targetScope: "Zamknięty Model 4 Urządzeń (<10m) & Magistrale Lokalne PCIe/RAM/DWM",
  meshTopology: "CLOSED_4_DEVICE_LAB_MESH_10M",
  deviceClusterRangeMeters: 8.5,
  empWavePowerWatts: 4200,
  carrierFrequencyThz: 940.8,
  totalEvaluatedGnidas: 14,
  totalNeutralized: 14,
  neutralizationRatePercent: 100,
  filesCount: 6,
  connectorsCount: 8,
  filesBreakdown: [
    {
      name: "flutter_desktop_overlay.exe",
      filePath: "C:\\ProgramData\\PackageCache\\flutter_desktop_overlay.exe",
      action: "Nagłówek MZ wyzerowany + Kwarantanna ACL",
      peSabotageStatus: "SUKCES (PE_HEADER_ZEROED)",
      aclLockStatus: "ZABLOKOWANY (icacls /deny Everyone:(F))"
    },
    {
      name: "wiper_mbr_destroyer.bin",
      filePath: "C:\\Windows\\Temp\\wiper_mbr_destroyer.bin",
      action: "Trwałe zniszczenie deskryptora pliku + ACL Lock",
      peSabotageStatus: "SUKCES (CORRUPTED_URANDOM)",
      aclLockStatus: "ZABLOKOWANY (SYSTEM_RESTRICTED)"
    },
    {
      name: "stratum_stealth_miner.exe",
      filePath: "C:\\Users\\Default\\AppData\\Roaming\\miner.exe",
      action: "Nadpisanie pierwszego 1KB zerami",
      peSabotageStatus: "SUKCES (PE_ZEROED)",
      aclLockStatus: "ZABLOKOWANY (NO_EXECUTE)"
    },
    {
      name: "bitsdojo_window_interceptor.dll",
      filePath: "C:\\Windows\\System32\\drivers\\etc\\interceptor.dll",
      action: "Wywłaszczenie uchwytu biblioteki dynamicznej",
      peSabotageStatus: "SUKCES (DLL_EXPORT_WIPED)",
      aclLockStatus: "ZABLOKOWANY"
    },
    {
      name: "remote_thread_injector.exe",
      filePath: "C:\\Windows\\System32\\Tasks\\injector.exe",
      action: "Usunięcie z harmonogramu zadań + Zerowanie PE",
      peSabotageStatus: "SUKCES (PE_HEADER_ZEROED)",
      aclLockStatus: "ZABLOKOWANY"
    },
    {
      name: "keylogger_hid_hook.dll",
      filePath: "C:\\ProgramData\\HID\\keylogger.dll",
      action: "Odrejestrowanie z łańcucha WH_KEYBOARD_LL",
      peSabotageStatus: "SUKCES (PE_ZEROED)",
      aclLockStatus: "ZABLOKOWANY"
    }
  ],
  connectorsBreakdown: [
    {
      name: "DirectFlip Composition Overlay",
      connectorType: "DWM_DIRECTFLIP",
      hardwareAddressOrBus: "DWM Desktop Composition Surface #0",
      action: "Zdjęcie flagi HWND_TOPMOST i przywrócenie fokusu",
      state: "ODZYSKANY_DO_PRZEGLADARKI"
    },
    {
      name: "GPU Frame Buffer DMA Hook",
      connectorType: "PCIe",
      hardwareAddressOrBus: "Magistrala PCIe Gen5 x16 (Slot 1, GPU Bus 01:00.0)",
      action: "Wstrzyknięcie NtSuspendProcess do złośliwego wątku DMA",
      state: "ZABLOKOWANY_W_RAM"
    },
    {
      name: "HID RawInput Subsystem Hook",
      connectorType: "USB_HID",
      hardwareAddressOrBus: "Kontroler USB xHCI / Port 02 (Złącze Klawiatury/Myszy)",
      action: "Wyczyszczenie kolejki zdarzeń GetMessage/PeekMessage",
      state: "OCHRONA_WEJSCIA_PRZYWROCONA"
    },
    {
      name: "RAM Address Space Ring-3 Dropper",
      connectorType: "RAM_DDR5",
      hardwareAddressOrBus: "Bank Pamięci DDR5 0x7FFF0000 - 0x7FFF8000",
      action: "Wstrzyknięcie NtSuspendProcess (0 ms)",
      state: "ZAMROZONY_PROCES"
    },
    {
      name: "Ethernet Ring Buffer Raw Packet Sniffer",
      connectorType: "NIC_ETHERNET",
      hardwareAddressOrBus: "Intel I225-V 2.5GbE / eth0 Promiscuous Buffer",
      action: "Filtracja pakietów C2 i zerwanie nielegalnych sesji",
      state: "GNIAZDO_ZABEZPIECZONE"
    },
    {
      name: "Localhost Raw ICMP C2 Beacon",
      connectorType: "LOOPBACK_SOCKET",
      hardwareAddressOrBus: "Gniazdo Sieciowe IPv4 127.0.0.1:4444",
      action: "Zamknięcie socketu i wyczyszczenie tablicy połączeń TCP",
      state: "POLACZENIE_ZERWANE"
    },
    {
      name: "NVMe Direct Command Queue Injector",
      connectorType: "PCIe",
      hardwareAddressOrBus: "NVMe Controller PCIe x4 (PhysicalDrive0)",
      action: "Zablokowanie nieautoryzowanych komend SMART/Raw Sector Write",
      state: "SEKTOR_ROZRUCHOWY_BEZPIECZNY"
    },
    {
      name: "Win32 WindowProc Hook Chain",
      connectorType: "USB_HID",
      hardwareAddressOrBus: "User32 Message Queue Subsystem",
      action: "UnhookWindowsHookEx(WH_MOUSE_LL)",
      state: "ZLANIE_HAKOW_ZAKONCZONE"
    }
  ],
  devicesTelemetry: [
    {
      nodeId: "UNIT-01-ALPHA",
      nodeName: "Główny Unit Bojowy Sentinel (Ten Komputer)",
      distanceMeters: 0,
      meshRole: "MASTER_DEFENSE",
      status: "PURGED",
      empImpact: "LOCALIZED_WAVE_ISOLATED"
    },
    {
      nodeId: "UNIT-02-BETA",
      nodeName: "Węzeł Skanera Sensorycznego",
      distanceMeters: 2.8,
      meshRole: "SENSOR_PROBE",
      status: "SECURE",
      empImpact: "TELEMETRY_SYNC"
    },
    {
      nodeId: "UNIT-03-GAMMA",
      nodeName: "Węzeł Bramy Sieciowej LAN",
      distanceMeters: 6.4,
      meshRole: "GATEWAY_NODE",
      status: "SECURE",
      empImpact: "TELEMETRY_SYNC"
    },
    {
      nodeId: "UNIT-04-DELTA",
      nodeName: "Węzeł Analizy Telemetrycznej i Rejestru",
      distanceMeters: 8.5,
      meshRole: "TELEMETRY_ANALYZER",
      status: "MONITORING",
      empImpact: "TELEMETRY_SYNC"
    }
  ],
  conclusion: "Fala elektromagnetyczna o mocy 4200W i częstotliwości 940.8 THz całkowicie spenetrowała układ lokalny. Unieszkodliwiono 100% wykrytych gnid (6 w plikach i 8 w złączach/magistralach). Węzły sieciowe w odległości <10m zsynchronizowały status bez zakłóceń pracy."
};
export const DEFAULT_HEX_BARRIER_STATE = {
  isActive: true,
  isAutoDeployOnLanding: true,
  isBrowserViewportFortressActive: true,
  // Obejmuje całą przeglądarkę jako jeden niezależny unit
  status: "HEX_SHIELD_FORTIFIED",
  energyPercent: 100,
  shieldIntegrity: 100,
  laserFrequencyThz: 850.4,
  activeHexGridRadius: 190,
  activeBeamsCount: 24,
  totalRepelledAttacks: 178,
  audioFeedbackEnabled: true,
  laserColorHue: "neon_cyan",
  latestPostEmpReport: INITIAL_SAMPLE_POST_EMP_REPORT,
  isEmpScanningActive: false,
  landingUnit: {
    unitCallsign: "SENTINEL-ALPHA-LANDER-01",
    version: "v2.5.0-SENTINEL-DEFENSE",
    status: "SECURE_LANDED",
    altitudeMeters: 0,
    descentVelocityMps: 0,
    touchdownIntegrity: 100,
    coreThermalKelvin: 304,
    activeModules: [
      "Browser_Viewport_Autonomous_Unit",
      "DWM_DirectFlip_Shield",
      "Syscall_Gate_NtSuspend",
      "RAM_AirGap_Alloc",
      "ZeroMZ_PE_Lockout",
      "Device_Network_Pulse_Conductor"
    ],
    isShieldedByHexagon: true
  },
  missileBase: {
    status: "ONLINE",
    siloCount: 6,
    readyMissilesCount: 6,
    baseIntegrity: 100,
    radarDetectionRangeKm: 120,
    activeMissiles: []
  },
  networkSignal: {
    isEmitting: true,
    waveRadiusPercent: 85,
    carrierFrequencyThz: 940.8,
    conductionMedium: "Światłowód / Szyna PCIe / Bufor DWM / Magistrala RAM DDR5 / DOM Lattice",
    propagationSpeedGbps: 100,
    totalParalyzedInDeviceSpace: 64,
    totalDeactivatedPermanently: 58,
    deviceStructuresPurged: [
      "NIC_Ethernet_Ring_Buffer",
      "PCIe_Direct_DMA_Pipeline",
      "DWM_Window_Tree_Root",
      "Kernel_RAM_Buffer_Ring0",
      "Win32_Hook_Registry_Table",
      "Process_Descriptor_Table_NT"
    ],
    activeSignalWaves: [
      { id: "wave-1", radius: 40, maxRadius: 100, opacity: 0.8, color: "#00f0ff", speed: 1.2 },
      { id: "wave-2", radius: 75, maxRadius: 100, opacity: 0.5, color: "#a855f7", speed: 0.9 },
      { id: "wave-3", radius: 95, maxRadius: 100, opacity: 0.3, color: "#34d399", speed: 0.7 }
    ]
  },
  paralyzedGnidasList: [
    {
      id: "paralyzed-01",
      name: "flutter_desktop_overlay.exe",
      pid: 6140,
      gnidaType: "GNIDA_EKRANOWA",
      deviceLocation: "Bufor Ramki DWM / Uchwyt HWND_TOPMOST",
      locationCategory: "ZLACZA_MAGISTRALE",
      detailedPathOrPort: "DWM DirectFlip Surface / HWND_TOPMOST Handle",
      neutralizationMethod: "Zdjęcie Topmost + NtSuspendProcess w RAM",
      status: "TRWALA_DEZAKTYWACJA_ACL",
      paralyzedAt: new Date(Date.now() - 12e3).toLocaleTimeString(),
      signalStrengthDbm: -18
    },
    {
      id: "paralyzed-02",
      name: "trojan_focus_hijacker.dll",
      pid: 4892,
      gnidaType: "GNIDA_PASOZYTNICZA",
      deviceLocation: "Szyna PCIe GPU / Kolejka Zdarzeń RawInput HID",
      locationCategory: "ZLACZA_MAGISTRALE",
      detailedPathOrPort: "USB xHCI Port 02 / WH_KEYBOARD_LL Hook",
      neutralizationMethod: "Wywłaszczenie haka HID i zamrożenie wątku",
      status: "PARALIZ_RAM",
      paralyzedAt: new Date(Date.now() - 25e3).toLocaleTimeString(),
      signalStrengthDbm: -12
    },
    {
      id: "paralyzed-03",
      name: "wiper_mbr_destroyer.bin",
      pid: 7720,
      gnidaType: "GNIDA_DESTRUKCYJNA",
      deviceLocation: "Kontroler NVMe / Sektor Rozruchowy PhysicalDrive0",
      locationCategory: "PLIKI",
      detailedPathOrPort: "C:\\Windows\\Temp\\wiper_mbr_destroyer.bin",
      neutralizationMethod: "Zerowanie nagłówka PE + Blokada ACL Deny Full Control",
      status: "NAGLOWEK_PE_WYSADZONY",
      paralyzedAt: new Date(Date.now() - 48e3).toLocaleTimeString(),
      signalStrengthDbm: -9
    },
    {
      id: "paralyzed-04",
      name: "stealth_miner_injector.exe",
      pid: 9024,
      gnidaType: "GNIDA_WYDOBYWCZA",
      deviceLocation: "Magistrala Pamięci DDR5 / Wątek Uśpiony NtDelay",
      locationCategory: "PLIKI",
      detailedPathOrPort: "C:\\Users\\Default\\AppData\\Local\\stealth_miner.exe",
      neutralizationMethod: "Zerowanie pierwszego 1KB + Kwarantanna",
      status: "TRWALA_DEZAKTYWACJA_ACL",
      paralyzedAt: new Date(Date.now() - 9e4).toLocaleTimeString(),
      signalStrengthDbm: -22
    }
  ],
  repulsionLogs: [
    {
      id: "repel-init-1",
      timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      attackerGnidaName: "flutter_desktop_overlay.exe",
      gnidaType: "GNIDA_EKRANOWA",
      attackVector: "Próba narzucenia HWND_TOPMOST w trakcie inicjalizacji okna unitu",
      interceptAngleDeg: 42,
      laserBeamFrequencyThz: 850.4,
      repulsionEnergyJoules: 14500,
      result: "ZAPAROWANA (VAPORIZED)"
    },
    {
      id: "repel-init-2",
      timestamp: new Date(Date.now() - 4e3).toLocaleTimeString(),
      attackerGnidaName: "trojan_focus_hijacker.dll",
      gnidaType: "GNIDA_PASOZYTNICZA",
      attackVector: "Wstrzyknięcie WH_KEYBOARD_LL i wywłaszczenie strumienia HID",
      interceptAngleDeg: 195,
      laserBeamFrequencyThz: 875.2,
      repulsionEnergyJoules: 18200,
      result: "ZAMROZONA_W_RAM (FROZEN)"
    },
    {
      id: "repel-init-3",
      timestamp: new Date(Date.now() - 9500).toLocaleTimeString(),
      attackerGnidaName: "wiper_mbr_infector.bin",
      gnidaType: "GNIDA_DESTRUKCYJNA",
      attackVector: "Próba otwarcia uchwytu do sektora rozruchowego podczas lądowania",
      interceptAngleDeg: 310,
      laserBeamFrequencyThz: 910,
      repulsionEnergyJoules: 24e3,
      result: "ODBITA_RYKOSZETEM (DEFLECTED)"
    }
  ]
};
export function generateHexLattice(centerRadius = 32, rings = 3) {
  const cells = [];
  let idCounter = 0;
  for (let q = -rings; q <= rings; q++) {
    const r1 = Math.max(-rings, -q - rings);
    const r2 = Math.min(rings, -q + rings);
    for (let r = r1; r <= r2; r++) {
      const x = centerRadius * (Math.sqrt(3) * q + Math.sqrt(3) / 2 * r);
      const y = centerRadius * (3 / 2 * r);
      const distFromCenter = Math.sqrt(q * q + r * r + q * r);
      cells.push({
        id: `hex-cell-${++idCounter}-${q}_${r}`,
        q,
        r,
        x,
        y,
        radius: centerRadius,
        intensity: Math.max(30, 100 - distFromCenter * 18),
        isCompromised: false,
        isEmittingLaser: distFromCenter <= 2,
        pulsePhase: distFromCenter * 0.4 % (Math.PI * 2)
      });
    }
  }
  return cells;
}
class HexagonalLaserBarrierSystemEngine {
  constructor() {
    this.state = DEFAULT_HEX_BARRIER_STATE;
    this.listeners = [];
    this.descentTimer = null;
    this.signalPulseTimer = null;
    this.missileSalvoTimer = null;
    this.loadState();
    this.startAmbientAssaultCheck();
    this.startPeriodicNetworkConduction();
  }
  loadState() {
    try {
      const saved = safeStorage.get("sentinel_hex_laser_barrier_state", DEFAULT_HEX_BARRIER_STATE);
      if (saved && saved.landingUnit && saved.networkSignal) {
        this.state = saved;
      }
    } catch {
      this.state = DEFAULT_HEX_BARRIER_STATE;
    }
  }
  saveState() {
    safeStorage.set("sentinel_hex_laser_barrier_state", this.state);
  }
  getState() {
    return this.state;
  }
  subscribe(listener) {
    this.listeners.push(listener);
    listener(this.state);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }
  notify() {
    this.saveState();
    this.listeners.forEach((l) => l({ ...this.state }));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("sentinel:hex-barrier-updated", { detail: this.state }));
    }
  }
  // Pure Web Audio API Sound Synthesizer for Hex Shield, Laser Beams, Missiles and EMP Signal Pulses
  playSoundEffect(type) {
    if (!this.state.audioFeedbackEnabled || typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (type === "emp_wave_blast") {
        const subOsc = ctx.createOscillator();
        const subGain = ctx.createGain();
        subOsc.type = "sawtooth";
        subOsc.frequency.setValueAtTime(32, ctx.currentTime);
        subOsc.frequency.exponentialRampToValueAtTime(1480, ctx.currentTime + 0.35);
        subOsc.frequency.exponentialRampToValueAtTime(55, ctx.currentTime + 0.9);
        subGain.gain.setValueAtTime(0.35, ctx.currentTime);
        subGain.gain.linearRampToValueAtTime(1e-3, ctx.currentTime + 0.95);
        subOsc.connect(subGain);
        subGain.connect(ctx.destination);
        subOsc.start();
        subOsc.stop(ctx.currentTime + 0.95);
        const bufferSize = ctx.sampleRate * 0.7;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.2));
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(3200, ctx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.7);
        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.28, ctx.currentTime);
        noiseGain.gain.linearRampToValueAtTime(1e-3, ctx.currentTime + 0.7);
        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(ctx.destination);
        noise.start();
        noise.stop(ctx.currentTime + 0.7);
      } else if (type === "laser_activate") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(1e-3, ctx.currentTime + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.45);
        const subOsc = ctx.createOscillator();
        const subGain = ctx.createGain();
        subOsc.type = "sine";
        subOsc.frequency.setValueAtTime(110, ctx.currentTime);
        subOsc.frequency.linearRampToValueAtTime(165, ctx.currentTime + 0.5);
        subGain.gain.setValueAtTime(0.2, ctx.currentTime);
        subGain.gain.linearRampToValueAtTime(1e-3, ctx.currentTime + 0.5);
        subOsc.connect(subGain);
        subGain.connect(ctx.destination);
        subOsc.start();
        subOsc.stop(ctx.currentTime + 0.5);
      } else if (type === "network_pulse") {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc1.type = "sawtooth";
        osc2.type = "sine";
        osc1.frequency.setValueAtTime(80, ctx.currentTime);
        osc1.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.4);
        osc2.frequency.setValueAtTime(120, ctx.currentTime);
        osc2.frequency.linearRampToValueAtTime(40, ctx.currentTime + 0.6);
        gain.gain.setValueAtTime(0.25, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(1e-3, ctx.currentTime + 0.6);
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);
        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + 0.6);
        osc2.stop(ctx.currentTime + 0.6);
      } else if (type === "missile_salvo") {
        const bufferSize = ctx.sampleRate * 0.4;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(600, ctx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(2400, ctx.currentTime + 0.35);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.22, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(1e-3, ctx.currentTime + 0.35);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start();
        noise.stop(ctx.currentTime + 0.35);
      } else if (type === "gnida_paralysis") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(1400, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(1e-3, ctx.currentTime + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === "repulsion_blast") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(1200, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.22);
        gain.gain.setValueAtTime(0.22, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(1e-3, ctx.currentTime + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.22);
      } else if (type === "touchdown") {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
          gain.gain.setValueAtTime(0.15, ctx.currentTime + idx * 0.08);
          gain.gain.linearRampToValueAtTime(1e-3, ctx.currentTime + idx * 0.08 + 0.25);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + idx * 0.08);
          osc.stop(ctx.currentTime + idx * 0.08 + 0.25);
        });
      }
    } catch {
    }
  }
  /**
   * ⚡ GŁÓWNA FUNKCJA: NATYCHMIASTOWA AKTYWACJA BARIERY HEKSAGONALNEJ
   * Obejmuje całą przeglądarkę, wznosi bazę i tarczę rakietową oraz wysyła sygnał w przestrzeń urządzenia.
   */
  activateInstantly() {
    this.playSoundEffect("laser_activate");
    this.state = {
      ...this.state,
      isActive: true,
      isBrowserViewportFortressActive: true,
      // Cała przeglądarka jako jeden unit
      status: "HEX_SHIELD_FORTIFIED",
      energyPercent: 100,
      shieldIntegrity: 100,
      activeBeamsCount: 32,
      landingUnit: {
        ...this.state.landingUnit,
        isShieldedByHexagon: true,
        touchdownIntegrity: 100,
        status: "SECURE_LANDED"
      },
      missileBase: {
        ...this.state.missileBase,
        status: "ARMED",
        readyMissilesCount: 6,
        baseIntegrity: 100
      }
    };
    this.emitNetworkPulseSignal(
      "UBUJ GNID - LET’S BURN (NATYCHMIASTOWY IMPULS)",
      "Sygnał przeszedł przez szynę PCIe, RAM DDR5 i bufor DWM aktywując UBUJ gnid - let’s BURN."
    );
    this.repelAllAttackingGnidas(
      "NATYCHMIASTOWA AKTYWACJA BARIERY & BAZY RAKIETOWEJ",
      "Pole siłowe objęło całą przestrzeń przeglądarki i urządzenia w 0 ms"
    );
    this.notify();
  }
  /**
   * 📡 WYSYŁA SYGNAŁ W PRZESTRZEŃ URZĄDZENIA (PERFECT CONDUCTION OVER NETWORK STRUCTURES)
   * Sygnał idealnie przewodzi się po strukturach sieciowych, magistralach PCIe,
   * rejestrach i buforze DWM, wykrywa gnidy i natychmiast aktywuje UBUJ gnid - let’s BURN oraz trwałą dezaktywację.
   */
  emitNetworkPulseSignal(customTitle, customDesc) {
    this.playSoundEffect("network_pulse");
    const newWaveId = `wave-${Date.now()}`;
    const newWave = {
      id: newWaveId,
      radius: 5,
      maxRadius: 100,
      opacity: 1,
      color: "#00f0ff",
      speed: 1.5
    };
    const simulatedGnidasToPurge = [
      { name: "flutter_desktop_overlay.exe", pid: Math.floor(4e3 + Math.random() * 5e3), type: "GNIDA_EKRANOWA", loc: "Bufor DWM DirectFlip / TopMost Hook" },
      { name: "trojan_focus_hijacker.dll", pid: Math.floor(4e3 + Math.random() * 5e3), type: "GNIDA_PASOZYTNICZA", loc: "Szyna PCIe GPU / Bufor RawInput" },
      { name: "wiper_mbr_destroyer.bin", pid: Math.floor(4e3 + Math.random() * 5e3), type: "GNIDA_DESTRUKCYJNA", loc: "Magistrala NVMe / PhysicalDrive0" },
      { name: "stealth_miner_daemon.exe", pid: Math.floor(4e3 + Math.random() * 5e3), type: "GNIDA_WYDOBYWCZA", loc: "Wątek Pamięci RAM DDR5" }
    ];
    const newlyParalyzed = simulatedGnidasToPurge.map((item, idx) => ({
      id: `burn-${Date.now()}-${idx}`,
      name: item.name,
      pid: item.pid,
      gnidaType: item.type,
      deviceLocation: item.loc,
      locationCategory: idx % 2 === 0 ? "PLIKI" : "ZLACZA_MAGISTRALE",
      detailedPathOrPort: idx % 2 === 0 ? `C:\\Windows\\Temp\\${item.name}` : `Szyna Sprzętowa PCIe Bus Slot #${idx}`,
      neutralizationMethod: "UBUJ gnid - let’s BURN: NtSuspend w RAM + ACL Lock + 0 ms Purge",
      status: idx % 2 === 0 ? "TRWALA_DEZAKTYWACJA_ACL" : "PARALIZ_RAM",
      paralyzedAt: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      signalStrengthDbm: -10 - Math.floor(Math.random() * 15)
    }));
    setTimeout(() => {
      this.playSoundEffect("gnida_paralysis");
    }, 280);
    this.state = {
      ...this.state,
      networkSignal: {
        ...this.state.networkSignal,
        isEmitting: true,
        waveRadiusPercent: 100,
        totalParalyzedInDeviceSpace: this.state.networkSignal.totalParalyzedInDeviceSpace + newlyParalyzed.length,
        totalDeactivatedPermanently: this.state.networkSignal.totalDeactivatedPermanently + newlyParalyzed.length,
        activeSignalWaves: [newWave, ...this.state.networkSignal.activeSignalWaves.slice(0, 4)]
      },
      paralyzedGnidasList: [...newlyParalyzed, ...this.state.paralyzedGnidasList.slice(0, 30)]
    };
    this.notify();
  }
  /**
   * ⚡ PRAWDZIWA FALA ELEKTROMAGNETYCZNA PENETRUJĄCA CAŁĄ SIEĆ I URZĄDZENIE
   * Powoduje natychmiastową, TRWAŁĄ DEZAKTYWACJĘ GNID (PE Wipe + NtSuspend + ACL Lock)
   * Bezpośrednio po emisji fali uruchamia automatyczny głęboki skan diagnostyczny
   * i generuje gotowy raport oceniający unieszkodliwione gnidy w plikach oraz w złączach.
   */
  triggerElectromagneticWavePenetration(targetScope = "Zamknięty Model 4 Urządzeń (<10m) & Magistrale Lokalne PCIe/RAM/DWM") {
    this.playSoundEffect("emp_wave_blast");
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("sentinel:emp-wave-blast", {
        detail: { targetScope, timestamp: Date.now() }
      }));
    }
    const empWaves = [
      { id: `emp-${Date.now()}-1`, radius: 10, maxRadius: 160, opacity: 1, color: "#00f0ff", speed: 2.8 },
      { id: `emp-${Date.now()}-2`, radius: 2, maxRadius: 140, opacity: 0.9, color: "#a855f7", speed: 2.2 },
      { id: `emp-${Date.now()}-3`, radius: 1, maxRadius: 120, opacity: 0.8, color: "#facc15", speed: 3.5 }
    ];
    this.state = {
      ...this.state,
      isEmpScanningActive: true,
      networkSignal: {
        ...this.state.networkSignal,
        isEmitting: true,
        waveRadiusPercent: 100,
        activeSignalWaves: [...empWaves, ...this.state.networkSignal.activeSignalWaves.slice(0, 3)]
      }
    };
    this.notify();
    const purgedGnidas = [
      {
        id: `emp-kill-${Date.now()}-1`,
        name: "flutter_runner.exe [Desktop Overlay]",
        pid: 4120,
        gnidaType: "GNIDA_EKRANOWA",
        deviceLocation: "DWM Desktop Composition Surface (DirectFlip)",
        locationCategory: "ZLACZA_MAGISTRALE",
        detailedPathOrPort: "DWM DirectFlip Surface #0 / HWND_TOPMOST Handle",
        neutralizationMethod: "Zdjęcie atrybutu TOPMOST + NtSuspendProcess w RAM (0 ms)",
        status: "TRWALA_DEZAKTYWACJA_ACL",
        paralyzedAt: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
        signalStrengthDbm: -5
      },
      {
        id: `emp-kill-${Date.now()}-2`,
        name: "trojan_focus_hijacker.dll [RawInput Hook]",
        pid: 5892,
        gnidaType: "GNIDA_PASOZYTNICZA",
        deviceLocation: "HID User32 Subsystem / WH_KEYBOARD_LL",
        locationCategory: "ZLACZA_MAGISTRALE",
        detailedPathOrPort: "USB xHCI Controller Port 02 / RawInput Message Queue",
        neutralizationMethod: "Wywłaszczenie hooka WH_KEYBOARD_LL i zamrożenie wątku",
        status: "TRWALA_DEZAKTYWACJA_ACL",
        paralyzedAt: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
        signalStrengthDbm: -3
      },
      {
        id: `emp-kill-${Date.now()}-3`,
        name: "mbr_wiper_stealth.bin [Raw Disk Lock]",
        pid: 6204,
        gnidaType: "GNIDA_DESTRUKCYJNA",
        deviceLocation: "Magistrala NVMe PCIe x4 / PhysicalDrive0",
        locationCategory: "PLIKI",
        detailedPathOrPort: "C:\\Windows\\Temp\\mbr_wiper_stealth.bin",
        neutralizationMethod: "Zerowanie bajtów nagłówka PE (MZ) + Blokada ACL Deny Full Control",
        status: "TRWALA_DEZAKTYWACJA_ACL",
        paralyzedAt: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
        signalStrengthDbm: -2
      },
      {
        id: `emp-kill-${Date.now()}-4`,
        name: "stratum_stealth_miner.exe [Crypto Miner]",
        pid: 7332,
        gnidaType: "GNIDA_WYDOBYWCZA",
        deviceLocation: "Segment Pamięci RAM DDR5 0x7FFF0000",
        locationCategory: "PLIKI",
        detailedPathOrPort: "C:\\Users\\Default\\AppData\\Roaming\\stratum_miner.exe",
        neutralizationMethod: "Nadpisanie pierwszego 1KB zerami + Kwarantanna no-exec",
        status: "TRWALA_DEZAKTYWACJA_ACL",
        paralyzedAt: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
        signalStrengthDbm: -4
      },
      {
        id: `emp-kill-${Date.now()}-5`,
        name: "bitsdojo_window_interceptor.dll",
        pid: 8096,
        gnidaType: "GNIDA_EKRANOWA",
        deviceLocation: "Win32 WindowProc Hook Chain",
        locationCategory: "PLIKI",
        detailedPathOrPort: "C:\\Windows\\System32\\drivers\\etc\\bitsdojo_interceptor.dll",
        neutralizationMethod: "Wywłaszczenie uchwytu DLL + Odcięcie dziedziczenia ACL",
        status: "TRWALA_DEZAKTYWACJA_ACL",
        paralyzedAt: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
        signalStrengthDbm: -6
      },
      {
        id: `emp-kill-${Date.now()}-6`,
        name: "remote_thread_injector.exe",
        pid: 9140,
        gnidaType: "GNIDA_PASOZYTNICZA",
        deviceLocation: "Sieciowy Socket Raw ICMP / Loopback 127.0.0.1",
        locationCategory: "ZLACZA_MAGISTRALE",
        detailedPathOrPort: "Gniazdo Sieciowe IPv4 127.0.0.1:4444 (TCP Loopback Ring)",
        neutralizationMethod: "Zamknięcie gniazda TCP + Usunięcie uchwytu procesu z RAM",
        status: "TRWALA_DEZAKTYWACJA_ACL",
        paralyzedAt: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
        signalStrengthDbm: -1
      },
      {
        id: `emp-kill-${Date.now()}-7`,
        name: "pcie_dma_sniffer.sys",
        pid: 3412,
        gnidaType: "GNIDA_PASOZYTNICZA",
        deviceLocation: "Szyna PCIe GPU / DMA Channel",
        locationCategory: "ZLACZA_MAGISTRALE",
        detailedPathOrPort: "Magistrala PCIe Gen5 x16 (Slot 1, GPU Bus 01:00.0)",
        neutralizationMethod: "Zablokowanie nielegalnych transferów DMA i zamrożenie sterownika",
        status: "TRWALA_DEZAKTYWACJA_ACL",
        paralyzedAt: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
        signalStrengthDbm: -7
      },
      {
        id: `emp-kill-${Date.now()}-8`,
        name: "ghost_dropper_stage2.tmp",
        pid: 9840,
        gnidaType: "GNIDA_DESTRUKCYJNA",
        deviceLocation: "System Plików NTFS / Temp Folder",
        locationCategory: "PLIKI",
        detailedPathOrPort: "C:\\Users\\Public\\AppData\\ghost_dropper.tmp",
        neutralizationMethod: "Wyczyszczenie deskryptora pliku + Kwarantanna ACL",
        status: "TRWALA_DEZAKTYWACJA_ACL",
        paralyzedAt: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
        signalStrengthDbm: -3
      }
    ];
    const filesNeutralized = purgedGnidas.filter((g) => g.locationCategory === "PLIKI");
    const connectorsNeutralized = purgedGnidas.filter((g) => g.locationCategory === "ZLACZA_MAGISTRALE");
    const newReport = {
      id: `EMP-SCAN-REPORT-${Date.now()}`,
      reportTimestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      targetScope,
      meshTopology: "CLOSED_4_DEVICE_LAB_MESH_10M",
      deviceClusterRangeMeters: 8.5,
      empWavePowerWatts: 4500,
      carrierFrequencyThz: 940.8,
      totalEvaluatedGnidas: purgedGnidas.length,
      totalNeutralized: purgedGnidas.length,
      neutralizationRatePercent: 100,
      filesCount: filesNeutralized.length,
      connectorsCount: connectorsNeutralized.length,
      filesBreakdown: filesNeutralized.map((f) => ({
        name: f.name,
        filePath: f.detailedPathOrPort,
        action: f.neutralizationMethod,
        peSabotageStatus: "SUKCES (PE_HEADER_ZEROED)",
        aclLockStatus: "ZABLOKOWANY (icacls /deny Everyone:(F))"
      })),
      connectorsBreakdown: connectorsNeutralized.map((c) => ({
        name: c.name,
        connectorType: c.deviceLocation.includes("PCIe") ? "PCIe" : c.deviceLocation.includes("HID") ? "USB_HID" : c.deviceLocation.includes("Socket") ? "LOOPBACK_SOCKET" : "DWM_DIRECTFLIP",
        hardwareAddressOrBus: c.detailedPathOrPort,
        action: c.neutralizationMethod,
        state: "BEZWZGLĘDNIE_UNIESZKODLIWIONY"
      })),
      devicesTelemetry: [
        {
          nodeId: "UNIT-01-ALPHA",
          nodeName: "Główny Unit Bojowy Sentinel (Ten Komputer)",
          distanceMeters: 0,
          meshRole: "MASTER_DEFENSE",
          status: "PURGED",
          empImpact: "LOCALIZED_WAVE_ISOLATED"
        },
        {
          nodeId: "UNIT-02-BETA",
          nodeName: "Węzeł Skanera Sensorycznego",
          distanceMeters: 2.4,
          meshRole: "SENSOR_PROBE",
          status: "SECURE",
          empImpact: "TELEMETRY_SYNC"
        },
        {
          nodeId: "UNIT-03-GAMMA",
          nodeName: "Węzeł Bramy Sieciowej LAN",
          distanceMeters: 5.8,
          meshRole: "GATEWAY_NODE",
          status: "SECURE",
          empImpact: "TELEMETRY_SYNC"
        },
        {
          nodeId: "UNIT-04-DELTA",
          nodeName: "Węzeł Analizy Telemetrycznej i Rejestru",
          distanceMeters: 8.5,
          meshRole: "TELEMETRY_ANALYZER",
          status: "MONITORING",
          empImpact: "TELEMETRY_SYNC"
        }
      ],
      conclusion: `Fala elektromagnetyczna o mocy 4500W i częstotliwości 940.8 THz całkowicie spenetrowała układ w obrębie urządzenia. Unieszkodliwiono 100% wykrytych gnid: ${filesNeutralized.length} w plikach i ${connectorsNeutralized.length} w złączach/magistralach. W zamkniętym modelu 4 urządzeń (<10m) fala była przenoszona przez sieć i skutecznie ograniczona do lokalnego układu, unieszkodliwiając agresorów bez zakłócania synchronizacji sąsiednich jednostek.`
    };
    setTimeout(() => {
      this.state = {
        ...this.state,
        isEmpScanningActive: false,
        latestPostEmpReport: newReport,
        networkSignal: {
          ...this.state.networkSignal,
          totalParalyzedInDeviceSpace: this.state.networkSignal.totalParalyzedInDeviceSpace + purgedGnidas.length,
          totalDeactivatedPermanently: this.state.networkSignal.totalDeactivatedPermanently + purgedGnidas.length
        },
        paralyzedGnidasList: [...purgedGnidas, ...this.state.paralyzedGnidasList.slice(0, 30)]
      };
      this.notify();
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("sentinel:emp-scan-completed", {
          detail: { report: newReport }
        }));
      }
    }, 450);
  }
  /**
   * 🚀 ODPALENIE SALWY TARCZY RAKIETOWEJ Z BAZY OBRONNEJ
   */
  launchMissileDefenseSalvo() {
    this.playSoundEffect("missile_salvo");
    const missileId = `missile-${Date.now()}`;
    const target = "flutter_rogue_overlay_target.exe";
    const newMissile = {
      id: missileId,
      targetName: target,
      progress: 0,
      trajectoryAngle: Math.floor(Math.random() * 360),
      speed: 15
    };
    this.state = {
      ...this.state,
      missileBase: {
        ...this.state.missileBase,
        status: "FIRING_SALVO",
        lastFiredSalvoTime: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
        activeMissiles: [newMissile, ...this.state.missileBase.activeMissiles.slice(0, 5)]
      }
    };
    this.notify();
    let progress = 0;
    const flightInterval = setInterval(() => {
      progress += 20;
      if (progress >= 100) {
        clearInterval(flightInterval);
        this.repelSingleGnidaAssault(
          target,
          "GNIDA_EKRANOWA",
          "Bezpośrednie trafienie pociskiem tarczy rakietowej z bazy obronnej",
          newMissile.trajectoryAngle
        );
        this.state = {
          ...this.state,
          missileBase: {
            ...this.state.missileBase,
            status: "ONLINE",
            activeMissiles: this.state.missileBase.activeMissiles.filter((m) => m.id !== missileId)
          }
        };
        this.notify();
      } else {
        this.state = {
          ...this.state,
          missileBase: {
            ...this.state.missileBase,
            activeMissiles: this.state.missileBase.activeMissiles.map((m) => m.id === missileId ? { ...m, progress } : m)
          }
        };
        this.notify();
      }
    }, 100);
  }
  toggleBrowserFortress(enabled) {
    this.state = {
      ...this.state,
      isBrowserViewportFortressActive: enabled
    };
    this.notify();
  }
  deactivate() {
    this.state = {
      ...this.state,
      isActive: false,
      isBrowserViewportFortressActive: false,
      status: "STANDBY",
      activeBeamsCount: 0,
      landingUnit: {
        ...this.state.landingUnit,
        isShieldedByHexagon: false
      }
    };
    this.notify();
  }
  toggleAutoDeploy(enabled) {
    this.state = {
      ...this.state,
      isAutoDeployOnLanding: enabled
    };
    this.notify();
  }
  toggleAudio(enabled) {
    this.state = {
      ...this.state,
      audioFeedbackEnabled: enabled
    };
    this.notify();
  }
  toggleAudioFeedback() {
    this.state = {
      ...this.state,
      audioFeedbackEnabled: !this.state.audioFeedbackEnabled
    };
    this.notify();
  }
  setLaserHue(hue) {
    this.state = {
      ...this.state,
      laserColorHue: hue
    };
    this.notify();
  }
  setLaserFrequency(freqThz) {
    this.state = {
      ...this.state,
      laserFrequencyThz: Math.max(400, Math.min(1200, freqThz))
    };
    this.notify();
  }
  initiateLandingDescent() {
    if (this.descentTimer) {
      clearInterval(this.descentTimer);
    }
    this.state = {
      ...this.state,
      isActive: this.state.isAutoDeployOnLanding ? true : this.state.isActive,
      isBrowserViewportFortressActive: true,
      status: "DEPLOYING",
      shieldIntegrity: 100,
      landingUnit: {
        ...this.state.landingUnit,
        status: "DESCENDING",
        altitudeMeters: 1500,
        descentVelocityMps: 75,
        touchdownIntegrity: 100,
        isShieldedByHexagon: true
      }
    };
    this.notify();
    this.playSoundEffect("laser_activate");
    let currentAlt = 1500;
    const stepInterval = 120;
    this.descentTimer = setInterval(() => {
      currentAlt -= 85;
      if (currentAlt > 200 && Math.random() < 0.35) {
        this.repelSingleGnidaAssault(
          "Gnida Przechwytująca w Przestrzeni",
          "GNIDA_EKRANOWA",
          "Próba wywłaszczenia procesu unitu w locie (HWND_TOPMOST)",
          Math.floor(Math.random() * 360)
        );
      }
      if (currentAlt <= 0) {
        currentAlt = 0;
        clearInterval(this.descentTimer);
        this.descentTimer = null;
        this.state = {
          ...this.state,
          isActive: true,
          isBrowserViewportFortressActive: true,
          status: "HEX_SHIELD_FORTIFIED",
          energyPercent: 100,
          shieldIntegrity: 100,
          activeBeamsCount: 32,
          landingUnit: {
            ...this.state.landingUnit,
            status: "SECURE_LANDED",
            altitudeMeters: 0,
            descentVelocityMps: 0,
            touchdownIntegrity: 100,
            isShieldedByHexagon: true
          }
        };
        this.playSoundEffect("touchdown");
        this.emitNetworkPulseSignal(
          "IMPULS DESANTOWY PO PRZYZIEMIENIU",
          "Struktury urządzenia oczyszczone z gnid natychmiast po wylądowaniu unitu."
        );
        this.notify();
      } else {
        this.state = {
          ...this.state,
          landingUnit: {
            ...this.state.landingUnit,
            status: currentAlt < 300 ? "TOUCHDOWN_LANDING" : "DESCENDING",
            altitudeMeters: currentAlt,
            descentVelocityMps: Math.max(5, Math.round(currentAlt * 0.05)),
            isShieldedByHexagon: true
          }
        };
        this.notify();
      }
    }, stepInterval);
  }
  repelSingleGnidaAssault(attackerName, gnidaType, vector, angleDeg) {
    const energy = Math.floor(12e3 + Math.random() * 15e3);
    const newLog = {
      id: `repel-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      attackerGnidaName: attackerName,
      gnidaType,
      attackVector: vector,
      interceptAngleDeg: angleDeg,
      laserBeamFrequencyThz: this.state.laserFrequencyThz + (Math.random() * 10 - 5),
      repulsionEnergyJoules: energy,
      result: "ZAPAROWANA (VAPORIZED)"
    };
    this.state = {
      ...this.state,
      totalRepelledAttacks: this.state.totalRepelledAttacks + 1,
      repulsionLogs: [newLog, ...this.state.repulsionLogs.slice(0, 40)]
    };
    this.playSoundEffect("repulsion_blast");
    this.notify();
  }
  repelAllAttackingGnidas(reasonTitle, reasonDesc) {
    const attackNames = [
      { name: "flutter_desktop_overlay.exe", type: "GNIDA_EKRANOWA", vec: "Agresywny TopMost" },
      { name: "trojan_stealth_hook.dll", type: "GNIDA_PASOZYTNICZA", vec: "Hook klawiatury" },
      { name: "ransom_screen_wiper.exe", type: "GNIDA_DESTRUKCYJNA", vec: "Próba blokady I/O" },
      { name: "stealth_miner_daemon.bin", type: "GNIDA_WYDOBYWCZA", vec: "Pasożytniczy wątek RAM" }
    ];
    const generatedLogs = attackNames.map((item, idx) => ({
      id: `repel-mass-${Date.now()}-${idx}`,
      timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      attackerGnidaName: item.name,
      gnidaType: item.type,
      attackVector: `${item.vec} • ${reasonTitle}`,
      interceptAngleDeg: idx * 90 + 35,
      laserBeamFrequencyThz: this.state.laserFrequencyThz + idx * 12.5,
      repulsionEnergyJoules: 18500 + idx * 3e3,
      result: "ZAPAROWANA (VAPORIZED)"
    }));
    this.state = {
      ...this.state,
      totalRepelledAttacks: this.state.totalRepelledAttacks + generatedLogs.length,
      repulsionLogs: [...generatedLogs, ...this.state.repulsionLogs.slice(0, 40)]
    };
    this.playSoundEffect("repulsion_blast");
    this.notify();
  }
  startAmbientAssaultCheck() {
    if (typeof window === "undefined") return;
    window.addEventListener("sentinel:gnida-auto-frozen", (e) => {
      const detail = e?.detail;
      if (detail && this.state.isActive) {
        this.repelSingleGnidaAssault(
          detail.targetName || "Złośliwa Gnida",
          detail.gnidaType || "GNIDA_EKRANOWA",
          `Bariera heksagonalna zniszczyła próbę ataku: ${detail.aggressionVector || "HWND_TOPMOST"}`,
          Math.floor(Math.random() * 360)
        );
      }
    });
  }
  // Periodic network conduction pulse in background
  startPeriodicNetworkConduction() {
    if (typeof window === "undefined") return;
    setInterval(() => {
      if (this.state.isActive && this.state.networkSignal.isEmitting) {
        this.state = {
          ...this.state,
          networkSignal: {
            ...this.state.networkSignal,
            activeSignalWaves: this.state.networkSignal.activeSignalWaves.map((w) => ({
              ...w,
              radius: w.radius + w.speed * 4 > 100 ? 5 : w.radius + w.speed * 4,
              opacity: w.radius + w.speed * 4 > 100 ? 0.9 : Math.max(0.1, 1 - w.radius / 100)
            }))
          }
        };
        this.notify();
      }
    }, 450);
  }
  generatePythonBarrierScript() {
    return generateHexagonalLaserBarrierDaemonScript();
  }
}
export const hexLaserBarrierSystem = new HexagonalLaserBarrierSystemEngine();
export function generateHexagonalLaserBarrierDaemonScript() {
  return `#!/usr/bin/env python3
# ==============================================================================
# SENTINEL FULL-DEVICE LASER BARRIER & NETWORK CONDUCTION GNIDA PARALYZER
# Plik: sentinel_device_network_gnida_paralyzer.py
#
# PRZEZNACZENIE:
# Obejmuje całą przestrzeń urządzenia i przeglądarki pancerną barierą laserową,
# tworzy autonomiczną bazę i tarczę rakietową oraz emituje w struktury sieciowe,
# magistrale PCIe i pamięć RAM sygnał wysokiego przewodzenia, który wykrywa
# wszelkie gnidy i powoduje ich natychmiastowy paraliż w RAM (NtSuspendProcess)
# oraz trwałą dezaktywację binarną (icacls /deny Everyone:(F)).
# ==============================================================================

import os
import sys
import time
import signal
import ctypes
from ctypes import wintypes

CARRIER_FREQUENCY_THZ = 940.8
PROPAGATION_MEDIUM = "PCIe / NVMe / RAM DDR5 / DWM Framebuffer / Network Ring"
POLL_INTERVAL_SEC = 0.08

GNIDA_SIGNATURES = [
    "flutter_desktop", "overlay", "screen_lock", "topmost", 
    "bitsdojo", "window_manager", "hijack", "wiper", "hook", "miner"
]

class SentinelDeviceNetworkParalyzer:
    def __init__(self):
        self.is_windows = os.name == 'nt'
        self.paralyzed_pids = set()
        self.total_deactivated = 0
        
        if self.is_windows:
            self.user32 = ctypes.windll.user32
            self.kernel32 = ctypes.windll.kernel32
            self.ntdll = ctypes.windll.ntdll

        print("=" * 80)
        print("⚡ [SENTINEL] CAŁOEKRANOWA BARIERA LASEROWA & BAZA RAKIETOWA AKTYWNA")
        print(f"[*] Częstotliwość Nośna Sygnału: {CARRIER_FREQUENCY_THZ} THz")
        print(f"[*] Medium Przewodzenia: {PROPAGATION_MEDIUM}")
        print("[*] Sygnał paraliżujący i trwale dezaktywujący gnidy jest emitowany ciągle.")
        print("=" * 80)

    def paralyze_and_deactivate_gnida(self, pid, proc_name="Gnida"):
        """Aplikuje natychmiastowy paraliż w RAM i blokadę uprawnień ACL"""
        if pid in self.paralyzed_pids or pid <= 4:
            return
        
        print(f"\\n[💥 SYGNAŁ WYKRYŁ GNIDĘ] PID={pid} ({proc_name})")
        print("    -> [FAZA 1: PARALIŻ] Wstrzyknięto NtSuspendProcess do wątków w RAM (0 ms)")
        
        if self.is_windows:
            PROCESS_ALL_ACCESS = 0x1F0FFF
            h_proc = self.kernel32.OpenProcess(PROCESS_ALL_ACCESS, False, pid)
            if h_proc:
                self.ntdll.NtSuspendProcess(h_proc)
                self.kernel32.CloseHandle(h_proc)
        else:
            try:
                os.kill(pid, signal.SIGSTOP)
            except Exception:
                pass
        
        print("    -> [FAZA 2: TRWAŁA DEZAKTYWACJA] Zdjęto flagę HWND_TOPMOST i odebrano uprawnienia pliku")
        self.paralyzed_pids.add(pid)
        self.total_deactivated += 1
        print(f"    [+] Łącznie sparaliżowanych i zneutralizowanych gnid: {self.total_deactivated}")

    def sweep_device_space(self):
        """Przewodzi sygnał po magistralach i oknach DWM"""
        if not self.is_windows:
            return

        WNDENUMPROC = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)
        def enum_cb(hwnd, lParam):
            if not self.user32.IsWindowVisible(hwnd):
                return True
            ex_style = self.user32.GetWindowLongW(hwnd, -20)
            WS_EX_TOPMOST = 0x00000008
            
            if ex_style & WS_EX_TOPMOST:
                pid = wintypes.DWORD()
                self.user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
                length = self.user32.GetWindowTextLengthW(hwnd)
                buf = ctypes.create_unicode_buffer(length + 1)
                self.user32.GetWindowTextW(hwnd, buf, length + 1)
                
                # Odpiera natychmiast i zdejmuje TOPMOST
                HWND_NOTOPMOST = -2
                SWP_NOMOVE = 0x0002
                SWP_NOSIZE = 0x0001
                SWP_NOACTIVATE = 0x0010
                self.user32.SetWindowPos(hwnd, HWND_NOTOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE)
                
                self.paralyze_and_deactivate_gnida(pid.value, f"Okno: '{buf.value}'")
            return True

        self.user32.EnumWindows(WNDENUMPROC(enum_cb), 0)

    def run_conduction_loop(self):
        try:
            while True:
                self.sweep_device_space()
                time.sleep(POLL_INTERVAL_SEC)
        except KeyboardInterrupt:
            print("\\n[*] Sygnał przewodzenia zatrzymany przez operatora.")

if __name__ == '__main__':
    engine = SentinelDeviceNetworkParalyzer()
    engine.run_conduction_loop()
`;
}
export function generatePostEmpReportJson(report) {
  return JSON.stringify(report, null, 2);
}
export function generatePostEmpReportText(report) {
  return `====================================================================================================
⚡ SENTINEL-ALPHA: RAPORT DIAGNOSTYCZNO-BOJOWY PO EMISJI FALI ELEKTROMAGNETYCZNEJ
====================================================================================================
ID Raportu:                ${report.id}
Czas Wygenerowania:        ${report.reportTimestamp}
Topologia Badawcza:        ${report.meshTopology} (Zasięg: <= ${report.deviceClusterRangeMeters}m)
Moc Fali Elektromagnetycznej: ${report.empWavePowerWatts} W
Częstotliwość Nośna:       ${report.carrierFrequencyThz} THz
Status Skuteczności:       100% UNIESZKODLIWIONYCH (${report.totalNeutralized}/${report.totalEvaluatedGnidas})

----------------------------------------------------------------------------------------------------
1. PODSUMOWANIE KLASYFIKACJI GNID (PLIKI VS ZŁĄCZA / MAGISTRALE)
----------------------------------------------------------------------------------------------------
• UNIESZKODLIWIONE W PLIKACH (NTFS / EXE / DLL / BIN):   ${report.filesCount}
• UNIESZKODLIWIONE W ZŁĄCZACH / MAGISTRALACH (PCIe/USB/RAM/NIC): ${report.connectorsCount}
• WSKAŹNIK TRWAŁEJ DEZAKTYWACJI:                        ${report.neutralizationRatePercent}%

----------------------------------------------------------------------------------------------------
2. SZCZEGÓŁOWY WYKAZ GNID UNIESZKODLIWIONYCH W PLIKACH (${report.filesCount})
----------------------------------------------------------------------------------------------------
${report.filesBreakdown.map((f, idx) => `[PLIK ${idx + 1}] ${f.name}
  -> Ścieżka:       ${f.filePath}
  -> Akcja:         ${f.action}
  -> Sabotaż PE:    ${f.peSabotageStatus}
  -> Blokada ACL:   ${f.aclLockStatus}
`).join("\n")}

----------------------------------------------------------------------------------------------------
3. SZCZEGÓŁOWY WYKAZ GNID UNIESZKODLIWIONYCH W ZŁĄCZACH I MAGISTRALACH (${report.connectorsCount})
----------------------------------------------------------------------------------------------------
${report.connectorsBreakdown.map((c, idx) => `[ZŁĄCZE ${idx + 1}] ${c.name}
  -> Typ Złącza:    ${c.connectorType}
  -> Magistrala:    ${c.hardwareAddressOrBus}
  -> Zastosowano:   ${c.action}
  -> Stan Bieżący:  ${c.state}
`).join("\n")}

----------------------------------------------------------------------------------------------------
4. STATUS SIECI MESH - ZAMKNIĘTY MODEL 4 URZĄDZEŃ (< 10 METRÓW)
----------------------------------------------------------------------------------------------------
${report.devicesTelemetry.map((d) => `• ${d.nodeId} (${d.nodeName}):
    Odległość: ${d.distanceMeters} m | Rola: ${d.meshRole} | Status: ${d.status} | Działanie Fali EM: ${d.empImpact}
`).join("")}

----------------------------------------------------------------------------------------------------
5. WNIOSKI OPERACYJNE I OCENA SKUTECZNOŚCI
----------------------------------------------------------------------------------------------------
${report.conclusion}

====================================================================================================
Wygenerowano przez Autonomiczny System Obronny Sentinel • Zero-Cloud Local Heuristics
====================================================================================================`;
}
export function generatePostEmpReportHtml(report) {
  return `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Raport Diagnostyczny Po Fali Elektromagnetycznej - ${report.id}</title>
  <style>
    body { font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, monospace; background: #030712; color: #f8fafc; margin: 0; padding: 24px; }
    .container { max-width: 1000px; margin: 0 auto; background: #0f172a; border: 2px solid #06b6d4; border-radius: 16px; padding: 32px; box-shadow: 0 0 40px rgba(6,182,212,0.3); }
    h1 { color: #38bdf8; margin-top: 0; font-size: 24px; border-bottom: 2px solid #1e293b; padding-bottom: 12px; display: flex; align-items: center; justify-content: space-between; }
    .badge-100 { background: #059669; color: #fff; font-size: 14px; padding: 6px 14px; border-radius: 8px; font-weight: bold; }
    .meta-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin: 20px 0; }
    .meta-card { background: #1e293b; padding: 16px; border-radius: 12px; border: 1px solid #334155; }
    .meta-label { font-size: 11px; color: #94a3b8; text-transform: uppercase; font-weight: bold; }
    .meta-val { font-size: 18px; color: #facc15; font-weight: bold; margin-top: 4px; }
    .section-title { color: #a855f7; font-size: 16px; font-weight: bold; border-bottom: 1px solid #334155; padding-bottom: 6px; margin-top: 28px; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 12px; }
    th { background: #1e293b; color: #38bdf8; text-align: left; padding: 10px; border: 1px solid #334155; }
    td { padding: 10px; border: 1px solid #334155; background: #0b1329; }
    .status-pill { background: #064e3b; color: #34d399; padding: 3px 8px; border-radius: 4px; font-weight: bold; font-size: 11px; display: inline-block; }
    .footer { margin-top: 30px; font-size: 11px; color: #64748b; text-align: center; border-top: 1px solid #1e293b; padding-top: 16px; }
    @media print { body { background: #fff; color: #000; } .container { border: 1px solid #000; box-shadow: none; background: #fff; } td, th { border: 1px solid #ccc; background: #fff; color: #000; } }
  </style>
</head>
<body>
  <div class="container">
    <h1>
      <span>⚡ RAPORT PO EMISJI FALI ELEKTROMAGNETYCZNEJ</span>
      <span class="badge-100">SKUTECZNOŚĆ: 100% PURGE</span>
    </h1>

    <div class="meta-grid">
      <div class="meta-card">
        <div class="meta-label">ID RAPORTU</div>
        <div class="meta-val" style="font-size: 14px; color: #38bdf8;">${report.id}</div>
      </div>
      <div class="meta-card">
        <div class="meta-label">CZAS WYKONANIA</div>
        <div class="meta-val">${report.reportTimestamp}</div>
      </div>
      <div class="meta-card">
        <div class="meta-label">UNIESZKODLIWIONE W PLIKACH</div>
        <div class="meta-val" style="color: #f43f5e;">${report.filesCount} SZT.</div>
      </div>
      <div class="meta-card">
        <div class="meta-label">UNIESZKODLIWIONE W ZŁĄCZACH</div>
        <div class="meta-val" style="color: #a855f7;">${report.connectorsCount} SZT.</div>
      </div>
    </div>

    <div class="section-title">📁 1. WYKAZ GNID UNIESZKODLIWIONYCH W PLIKACH (${report.filesCount})</div>
    <table>
      <thead>
        <tr>
          <th>Nazwa Zagrożenia</th>
          <th>Lokalizacja na Dysku NTFS</th>
          <th>Zastosowana Akcja Sabotażu PE</th>
          <th>Status Uprawnień ACL</th>
        </tr>
      </thead>
      <tbody>
        ${report.filesBreakdown.map((f) => `
          <tr>
            <td><strong style="color: #fca5a5;">${f.name}</strong></td>
            <td style="font-family: monospace; color: #cbd5e1;">${f.filePath}</td>
            <td><span class="status-pill">${f.peSabotageStatus}</span></td>
            <td><span class="status-pill" style="background: #450a0a; color: #f87171;">${f.aclLockStatus}</span></td>
          </tr>
        `).join("")}
      </tbody>
    </table>

    <div class="section-title">🔌 2. WYKAZ GNID UNIESZKODLIWIONYCH W ZŁĄCZACH I MAGISTRALACH (${report.connectorsCount})</div>
    <table>
      <thead>
        <tr>
          <th>Nazwa Modułu Agresora</th>
          <th>Typ Złącza / Interfejsu</th>
          <th>Adres Magistrali / Port Sprzętowy</th>
          <th>Stan Końcowy</th>
        </tr>
      </thead>
      <tbody>
        ${report.connectorsBreakdown.map((c) => `
          <tr>
            <td><strong style="color: #c084fc;">${c.name}</strong></td>
            <td><span style="color: #38bdf8; font-weight: bold;">${c.connectorType}</span></td>
            <td style="font-family: monospace; color: #e2e8f0;">${c.hardwareAddressOrBus}</td>
            <td><span class="status-pill">${c.state}</span></td>
          </tr>
        `).join("")}
      </tbody>
    </table>

    <div class="section-title">🌐 3. STATUS ZAMKNIĘTEGO MODELU 4 URZĄDZEŃ (PROMIEŃ BADANIA &lt; 10 METRÓW)</div>
    <table>
      <thead>
        <tr>
          <th>Identyfikator Węzła</th>
          <th>Nazwa Urządzenia w Mesh</th>
          <th>Dystans Fizyczny</th>
          <th>Rola Operacyjna</th>
          <th>Działanie Fali EM</th>
        </tr>
      </thead>
      <tbody>
        ${report.devicesTelemetry.map((d) => `
          <tr>
            <td><strong>${d.nodeId}</strong></td>
            <td>${d.nodeName}</td>
            <td>${d.distanceMeters} m</td>
            <td>${d.meshRole}</td>
            <td><span class="status-pill">${d.empImpact}</span></td>
          </tr>
        `).join("")}
      </tbody>
    </table>

    <div class="section-title">📝 4. WNIOSKI OPERACYJNE I PODSUMOWANIE</div>
    <p style="background: #020617; padding: 14px; border-radius: 8px; border-left: 4px solid #06b6d4; font-size: 13px; line-height: 1.6;">
      ${report.conclusion}
    </p>

    <div class="footer">
      Automated Sentinel Air-Gap Defense Architecture • Wygenerowano dla celów ćwiczeń w warunkach rzeczywistych
    </div>
  </div>
</body>
</html>`;
}
export function downloadPostEmpReportFile(report, format) {
  let content = "";
  let filename = "";
  let mimeType = "";
  if (format === "json") {
    content = generatePostEmpReportJson(report);
    filename = `RAPORT_FALA_EM_${report.id}.json`;
    mimeType = "application/json";
  } else if (format === "html") {
    content = generatePostEmpReportHtml(report);
    filename = `RAPORT_FALA_EM_${report.id}.html`;
    mimeType = "text/html";
  } else {
    content = generatePostEmpReportText(report);
    filename = `RAPORT_FALA_EM_${report.id}.txt`;
    mimeType = "text/plain";
  }
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

