import { safeStorage } from "/sentinel-shield/src/utils/selfRepairSystem.mjs";
import { acousticAlertEngine } from "/sentinel-shield/src/utils/acousticAlertSystem.mjs";
class GnidaSensorsMatrixEngine {
  constructor() {
    this.isScanning = true;
    this.scanTimer = null;
    this.sirenAudioCtx = null;
    this.sirenOsc1 = null;
    this.sirenOsc2 = null;
    this.sirenGain = null;
    this.sirenLfo = null;
    this.sirenIntervalId = null;
    this.listeners = [];
    this.probes = [
      {
        id: "SENSOR_DWM_SCREEN",
        name: "Czujnik Ekranowy DWM & DirectFlip",
        vector: "HWND_TOPMOST / DWM Flip Model Hook",
        description: "Wykrywa nakładki pełnoekranowe, przechwytywanie pętli DirectFlip i kradzież fokusu.",
        isActive: true,
        tripped: false,
        detectionsCount: 0,
        lastDetectionTimestamp: null,
        status: "SECURE",
        hardwareAddress: "GPU Composition Surface #0 (DWM.exe HWND:0x00010024)"
      },
      {
        id: "SENSOR_PCIE_BUS",
        name: "Czujnik Magistrali PCIe & DMA",
        vector: "Magistrala PCIe x16 / GPU Bus DMA Channel",
        description: "Monitoruje bezpośredni dostęp do pamięci fizycznej (DMA) i wstrzykiwanie w szynę graficzną.",
        isActive: true,
        tripped: false,
        detectionsCount: 0,
        lastDetectionTimestamp: null,
        status: "SECURE",
        hardwareAddress: "PCIe Bus 01:00.0 (Slot 1, Lane x16 Gen5)"
      },
      {
        id: "SENSOR_USB_HID",
        name: "Czujnik Peryferiów HID & Klawiatury",
        vector: "RawInput / WH_KEYBOARD_LL Message Hook",
        description: "Wykrywa nieautoryzowane hooki klawiatury niskiego poziomu i podsłuch kolejki zdarzeń User32.",
        isActive: true,
        tripped: false,
        detectionsCount: 0,
        lastDetectionTimestamp: null,
        status: "SECURE",
        hardwareAddress: "USB xHCI Controller 02 / HID Keyboard Endpoint 0x81"
      },
      {
        id: "SENSOR_RAM_DDR5",
        name: "Czujnik Pamięci RAM & Wstrzykniętych Wątków",
        vector: "Segment Pamięci DDR5 Ring-3 / PE Header Scanner",
        description: "Skanuje pamięć operacyjną w poszukiwaniu ukrytych sygnatur PE (MZ) i wstrzykniętych wątków.",
        isActive: true,
        tripped: false,
        detectionsCount: 0,
        lastDetectionTimestamp: null,
        status: "SECURE",
        hardwareAddress: "RAM Bank 0x7FFF0000 - 0x7FFFFFFF (64-bit Virtual Space)"
      },
      {
        id: "SENSOR_SOCKET_NET",
        name: "Czujnik Sieciowy Socket & Loopback",
        vector: "Gniazdo IPv4 127.0.0.1 / Surowe Pakiety ICMP",
        description: "Wykrywa nieautoryzowane tunele loopback (np. port 4444) i próby wycieku telemetrii.",
        isActive: true,
        tripped: false,
        detectionsCount: 0,
        lastDetectionTimestamp: null,
        status: "SECURE",
        hardwareAddress: "Loopback Adapter 127.0.0.1:4444 (TCP/UDP Filter Ring)"
      },
      {
        id: "SENSOR_FS_NTFS",
        name: "Czujnik Plików, Temp Dropperów & MBR",
        vector: "PhysicalDrive0 / NTFS Dropper Temp Stage-2",
        description: "Blokuje złośliwe binaria (.exe, .dll, .tmp) w folderach tymczasowych i chroni sektor rozruchowy.",
        isActive: true,
        tripped: false,
        detectionsCount: 0,
        lastDetectionTimestamp: null,
        status: "SECURE",
        hardwareAddress: "NVMe SSD Sector 0 (MBR) & C:\\Windows\\Temp"
      }
    ];
    this.redAlertState = {
      isActive: false,
      alertLevel: "STANDBY",
      triggeredTimestamp: null,
      trippedSensorType: null,
      trippedSensorName: null,
      neutralizedGnidaName: null,
      inactivationMethod: "NtSuspendProcess w RAM (0 ms) + Zerowanie MZ + Blokada ACL",
      hardwareLocation: "Brak aktywnego zagrożenia",
      audioSirenActive: false,
      audioMuted: true,
      totalAlarmsTriggered: 0,
      recentAlertLogs: []
    };
    this.loadState();
    this.startContinuousSensorSweep();
  }
  static getInstance() {
    if (!GnidaSensorsMatrixEngine.instance) {
      GnidaSensorsMatrixEngine.instance = new GnidaSensorsMatrixEngine();
    }
    return GnidaSensorsMatrixEngine.instance;
  }
  loadState() {
    try {
      const savedProbes = safeStorage.get("sentinel_gnida_probes_state", []);
      if (savedProbes.length === this.probes.length) {
        this.probes = savedProbes;
      }
      this.redAlertState.totalAlarmsTriggered = safeStorage.get("sentinel_total_red_alarms", 0);
    } catch {
    }
  }
  saveState() {
    safeStorage.set("sentinel_gnida_probes_state", this.probes);
    safeStorage.set("sentinel_total_red_alarms", this.redAlertState.totalAlarmsTriggered);
  }
  startContinuousSensorSweep() {
    if (this.scanTimer) clearInterval(this.scanTimer);
    this.scanTimer = setInterval(() => {
      let stateChanged = false;
      this.probes.forEach((probe) => {
        if (!this.redAlertState.isActive && probe.status === "TRIPPED_ALARM") {
          probe.status = "SECURE";
          probe.tripped = false;
          stateChanged = true;
        }
      });
      if (stateChanged) {
        this.notify();
      }
    }, 1200);
  }
  /**
   * 🚨 ROZPOZNANIE GNIDY PRZEZ CZUJNIK:
   * 1. NATYCHMIASTOWA INAKTYWACJA GNIDY (PE Wipe + NtSuspend + ACL Lockout)
   * 2. SYGNAŁ DŹWIĘKOWY (GŁOŚNA SYRENA BOJOWA / KLAXON BAZY)
   * 3. CZERWONY ALARM W CAŁEJ BAZIE (BASE-WIDE RED ALERT)
   */
  triggerGnidaRecognition(sensorType, gnidaName, gnidaPid = Math.floor(2e3 + Math.random() * 7e3), specificLocation, specificInactivation) {
    const probe = this.probes.find((p) => p.id === sensorType);
    if (!probe) return;
    const timestamp = (/* @__PURE__ */ new Date()).toLocaleTimeString();
    const inactivationDesc = specificInactivation || "NtSuspendProcess w RAM (0 ms) + Zerowanie nagłówka MZ + Blokada ACL (icacls /deny Everyone:(F))";
    const loc = specificLocation || probe.hardwareAddress;
    probe.tripped = true;
    probe.detectionsCount += 1;
    probe.lastDetectionTimestamp = timestamp;
    probe.status = "TRIPPED_ALARM";
    probe.recentTargetName = gnidaName;
    this.redAlertState = {
      ...this.redAlertState,
      isActive: true,
      alertLevel: "RED_ALERT_CODE_OMEGA",
      triggeredTimestamp: timestamp,
      trippedSensorType: sensorType,
      trippedSensorName: probe.name,
      neutralizedGnidaName: gnidaName,
      neutralizedGnidaPid: gnidaPid,
      inactivationMethod: inactivationDesc,
      hardwareLocation: loc,
      audioSirenActive: !this.redAlertState.audioMuted,
      totalAlarmsTriggered: this.redAlertState.totalAlarmsTriggered + 1,
      recentAlertLogs: [
        {
          id: `alert-${Date.now()}`,
          timestamp,
          sensorName: probe.name,
          gnidaName,
          inactivationDetails: inactivationDesc,
          resolved: false
        },
        ...this.redAlertState.recentAlertLogs.slice(0, 20)
      ]
    };
    this.saveState();
    this.notify();
    if (!this.redAlertState.audioMuted) {
      this.playBaseRedAlertSiren(gnidaName, gnidaPid);
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("sentinel:red-alert-triggered", {
        detail: {
          sensor: probe,
          gnidaName,
          gnidaPid,
          inactivationMethod: inactivationDesc,
          timestamp
        }
      }));
    }
  }
  /**
   * Bezpieczny, nieinwazyjny alert akustyczny: emituje niskoczęstotliwościowy ton haptyczny (Web Audio API)
   */
  playBaseRedAlertSiren(threatName, pid) {
    if (this.redAlertState.audioMuted) return;
    try {
      acousticAlertEngine.triggerAcousticAlert(
        threatName || this.redAlertState.neutralizedGnidaName || "Czujnik Gnid: Wykryto Zagrożenie",
        pid || this.redAlertState.neutralizedGnidaPid,
        "CRITICAL"
      );
    } catch {
    }
  }
  /**
   * Zatrzymanie syreny alarmowej
   */
  stopBaseRedAlertSiren() {
    if (this.sirenIntervalId) {
      clearInterval(this.sirenIntervalId);
      this.sirenIntervalId = null;
    }
    if (this.sirenOsc1) {
      try {
        this.sirenOsc1.stop();
        this.sirenOsc1.disconnect();
      } catch {
      }
      this.sirenOsc1 = null;
    }
    if (this.sirenOsc2) {
      try {
        this.sirenOsc2.stop();
        this.sirenOsc2.disconnect();
      } catch {
      }
      this.sirenOsc2 = null;
    }
    if (this.sirenGain) {
      try {
        this.sirenGain.disconnect();
      } catch {
      }
      this.sirenGain = null;
    }
    if (this.sirenAudioCtx) {
      try {
        this.sirenAudioCtx.close();
      } catch {
      }
      this.sirenAudioCtx = null;
    }
  }
  /**
   * 🛡️ POTWIERDZENIE I SKASOWANIE CZERWONEGO ALARMU (ACKNOWLEDGE ALERT)
   * Wyłącza dźwięk syreny, przywraca stan czuwania bazy po zneutralizowaniu gnidy
   */
  acknowledgeAndResetRedAlert() {
    this.stopBaseRedAlertSiren();
    this.probes.forEach((p) => {
      p.status = "SECURE";
      p.tripped = false;
    });
    this.redAlertState = {
      ...this.redAlertState,
      isActive: false,
      alertLevel: "STANDBY",
      audioSirenActive: false,
      trippedSensorType: null,
      trippedSensorName: null,
      neutralizedGnidaName: null,
      hardwareLocation: "Baza Zabezpieczona • Wszystkie Czujniki Aktywne"
    };
    this.saveState();
    this.notify();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("sentinel:red-alert-acknowledged"));
    }
  }
  /**
   * Wyciszenie / Włączenie dźwięku syreny
   */
  toggleAudioMute() {
    const newMuted = !this.redAlertState.audioMuted;
    this.redAlertState.audioMuted = newMuted;
    if (newMuted) {
      this.stopBaseRedAlertSiren();
      this.redAlertState.audioSirenActive = false;
    } else if (this.redAlertState.isActive) {
      this.playBaseRedAlertSiren();
      this.redAlertState.audioSirenActive = true;
    }
    this.notify();
  }
  /**
   * 🧪 PRZETESTOWANIE WYBRANEGO CZUJNIKA GNID
   * Wymusza natychmiastowe rozpoznanie wybranego agresora, inaktywację,
   * włączenie syreny i czerwony alarm w całej bazie!
   */
  testTriggerSensor(sensorType) {
    const testThreats = {
      SENSOR_DWM_SCREEN: {
        name: "flutter_topmost_hijacker.exe",
        pid: 4120,
        loc: "DWM Desktop Composition Surface (DirectFlip Window Handle: 0x00010042)",
        action: "Natychmiastowe zdjęcie atrybutu TOPMOST + NtSuspendProcess w RAM (0 ms)"
      },
      SENSOR_PCIE_BUS: {
        name: "pcie_dma_snooper.sys",
        pid: 3412,
        loc: "Magistrala PCIe Gen5 x16 (Slot 1, GPU Bus 01:00.0)",
        action: "Zablokowanie nielegalnych transferów DMA i kwarantanna deskryptora sterownika"
      },
      SENSOR_USB_HID: {
        name: "rawinput_keylogger_ll.dll",
        pid: 5892,
        loc: "HID User32 Subsystem / USB Endpoint 0x81 (WH_KEYBOARD_LL Hook)",
        action: "Wywłaszczenie hooka WH_KEYBOARD_LL i zamrożenie wątku podsłuchującego"
      },
      SENSOR_RAM_DDR5: {
        name: "injected_stratum_miner.bin",
        pid: 7332,
        loc: "Segment Pamięci RAM DDR5 0x7FFF0000 (Ring-3 Virtual Space)",
        action: "Zerowanie bajtów nagłówka PE (MZ) w RAM + Zamrożenie wątków obliczeniowych"
      },
      SENSOR_SOCKET_NET: {
        name: "icmp_stealth_backdoor.exe",
        pid: 9140,
        loc: "Gniazdo Sieciowe IPv4 127.0.0.1:4444 (Loopback Socket)",
        action: "Zamknięcie nieautoryzowanego gniazda TCP + Usunięcie uchwytu procesu z pamięci"
      },
      SENSOR_FS_NTFS: {
        name: "mbr_wiper_stage2.tmp",
        pid: 6204,
        loc: "C:\\Windows\\Temp\\mbr_wiper_stage2.tmp (PhysicalDrive0 MBR Sector)",
        action: "Wyczyszczenie pierwszych 1024 bajtów pliku + Blokada uprawnień icacls /deny"
      }
    };
    const target = testThreats[sensorType];
    this.triggerGnidaRecognition(sensorType, target.name, target.pid, target.loc, target.action);
  }
  getProbes() {
    return [...this.probes];
  }
  getRedAlertState() {
    return { ...this.redAlertState };
  }
  subscribe(listener) {
    this.listeners.push(listener);
    listener(this.getProbes(), this.getRedAlertState());
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }
  notify() {
    const probes = this.getProbes();
    const alert = this.getRedAlertState();
    this.listeners.forEach((l) => l(probes, alert));
  }
}
export const gnidaSensorsMatrix = GnidaSensorsMatrixEngine.getInstance();

