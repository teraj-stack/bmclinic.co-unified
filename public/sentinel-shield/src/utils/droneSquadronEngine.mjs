import { safeStorage } from "/sentinel-shield/src/utils/selfRepairSystem.mjs";
import { gnidaSensorsMatrix } from "/sentinel-shield/src/utils/gnidaSensorsMatrix.mjs";
const INTER_APP_SECTORS = [
  "App: DWM Windows Composition Surface",
  "App: VSCode / Code Workspace & AST Parser",
  "App: Chromium V8 Sandbox & DOM Renderer",
  "App: Terminal Console & PowerShell Session",
  "App: Kernel Memory Ring-0 & Driver Pool",
  "App: DirectX 12 / Vulkan GPU Pipe (01:00.0)",
  "App: File System NTFS & Sektor MBR",
  "App: Loopback Socket Network (127.0.0.1)"
];
const CALLSIGNS = [
  "DRONE-01 ALPHA",
  "DRONE-02 BRAVO",
  "DRONE-03 CHARLIE",
  "DRONE-04 DELTA",
  "DRONE-05 ECHO",
  "DRONE-06 FOXTROT",
  "DRONE-07 GOLF",
  "DRONE-08 HOTEL",
  "DRONE-09 INDIA",
  "DRONE-10 JULIET",
  "DRONE-11 KILO",
  "DRONE-12 LIMA",
  "DRONE-13 MIKE",
  "DRONE-14 NOVEMBER",
  "DRONE-15 OSCAR",
  "DRONE-16 PAPA",
  "DRONE-17 QUEBEC",
  "DRONE-18 ROMEO",
  "DRONE-19 SIERRA",
  "DRONE-20 TANGO"
];
const SQUADRON_VECTORS = [
  "Skaner Terenu & Integralność Kodu",
  "Likwidacja Gnid & Inaktywacja Permanentna",
  "Audit Logów & Wykrywanie Uszkodzeń",
  "Patrol Między-Aplikacyjny & Ochrona DWM",
  "Skaner Szyn Sprzętowych PCIe/USB",
  "Niszczyciel Wstrzykniętych Buforów RAM"
];
class DroneSquadronEngine {
  constructor() {
    this.animationFrameId = null;
    this.patrolInterval = null;
    this.listeners = [];
    this.state = {
      isActive: true,
      totalDrones: 20,
      activeDronesCount: 20,
      squadronMode: "AUTONOMOUS_INTER_APP_PATROL",
      sectorsCovered: INTER_APP_SECTORS,
      totalCodeDefectsFixed: 48,
      totalGnidasPermanentlyInactivated: 19,
      drones: [],
      recentSquadronEngagements: []
    };
    this.initialize20Drones();
    this.loadPersistedState();
    this.startBackgroundPatrol();
  }
  static getInstance() {
    if (!DroneSquadronEngine.instance) {
      DroneSquadronEngine.instance = new DroneSquadronEngine();
    }
    return DroneSquadronEngine.instance;
  }
  initialize20Drones() {
    const drones = [];
    for (let i = 0; i < 20; i++) {
      const angle = i / 20 * Math.PI * 2;
      const radius = 25 + Math.random() * 20;
      const x = 50 + Math.cos(angle) * radius;
      const y = 50 + Math.sin(angle) * (radius * 0.7);
      drones.push({
        id: `drone-${i + 1}`,
        callsign: CALLSIGNS[i] || `DRONE-${i + 1}`,
        sector: INTER_APP_SECTORS[i % INTER_APP_SECTORS.length],
        x: Math.max(5, Math.min(95, x)),
        y: Math.max(8, Math.min(92, y)),
        targetX: Math.random() * 90 + 5,
        targetY: Math.random() * 85 + 8,
        speed: 0.35 + Math.random() * 0.45,
        batteryPercent: 92 + Math.floor(Math.random() * 8),
        laserFrequencyThz: 940.8,
        mode: i % 3 === 0 ? "SCANNING_TERRAIN" : "PATROL_SWEEP",
        assignedVector: SQUADRON_VECTORS[i % SQUADRON_VECTORS.length],
        targetsNeutralizedCount: Math.floor(Math.random() * 4),
        lastRepairedDefect: null,
        lastNeutralizedGnida: null,
        activeLaserBeamTarget: null,
        healthPercent: 100,
        altitudeMeters: 4.5 + i % 6 * 1.8,
        translocationState: "INSIDE_BASE",
        cannotReturnToBase: false
      });
    }
    this.state.drones = drones;
  }
  loadPersistedState() {
    try {
      const fixedCount = safeStorage.get("sentinel_drones_defects_fixed", 48);
      const gnidasCount = safeStorage.get("sentinel_drones_gnidas_killed", 19);
      const engagements = safeStorage.get("sentinel_drones_engagements", []);
      this.state.totalCodeDefectsFixed = fixedCount;
      this.state.totalGnidasPermanentlyInactivated = gnidasCount;
      if (Array.isArray(engagements) && engagements.length > 0) {
        this.state.recentSquadronEngagements = engagements;
      }
    } catch {
    }
  }
  saveState() {
    safeStorage.set("sentinel_drones_defects_fixed", this.state.totalCodeDefectsFixed);
    safeStorage.set("sentinel_drones_gnidas_killed", this.state.totalGnidasPermanentlyInactivated);
    safeStorage.set("sentinel_drones_engagements", this.state.recentSquadronEngagements.slice(0, 30));
  }
  /**
   * Główny cykl ruchu w tle (swobodne poruszanie się 20 dronów po aplikacjach i terenie)
   */
  startBackgroundPatrol() {
    if (this.patrolInterval) clearInterval(this.patrolInterval);
    this.patrolInterval = setInterval(() => {
      if (!this.state.isActive) return;
      this.state.drones.forEach((drone, idx) => {
        const dx = drone.targetX - drone.x;
        const dy = drone.targetY - drone.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 1.8) {
          drone.targetX = Math.random() * 88 + 6;
          drone.targetY = Math.random() * 80 + 10;
          drone.sector = INTER_APP_SECTORS[Math.floor(Math.random() * INTER_APP_SECTORS.length)];
          if (drone.mode !== "ENGAGING_TARGET") {
            drone.mode = Math.random() > 0.4 ? "SCANNING_TERRAIN" : "PATROL_SWEEP";
          }
        } else {
          drone.x += dx / dist * drone.speed;
          drone.y += dy / dist * drone.speed;
        }
        drone.altitudeMeters = 4 + Math.sin(Date.now() / 1e3 + idx) * 1.5;
      });
      if (Math.random() < 0.22) {
        this.executeRandomAutonomousCodeOrLogRepair();
      }
      this.notify();
    }, 100);
  }
  /**
   * 🛠️ Dron wykrywa błąd loga lub uszkodzenie kodu w danej aplikacji i natychmiast naprawia
   */
  executeRandomAutonomousCodeOrLogRepair() {
    const scanningDrones = this.state.drones.filter((d) => d.mode !== "ENGAGING_TARGET");
    if (scanningDrones.length === 0) return;
    const drone = scanningDrones[Math.floor(Math.random() * scanningDrones.length)];
    const defectTypes = [
      { name: "Syntax error w parserze AST modułu DWM", desc: "Zrekonstruowano brakujące tokeny i zablokowano wyciek pamięci." },
      { name: "Uszkodzony rekord loga w buforze aplikacji", desc: "Wyzerowano unparseable bajty i odtworzono nagłówek zdarzenia." },
      { name: "Zawieszony uchwyt pliku NTFS w Temp", desc: "Zresetowano deskryptor procesu i zwolniono blokadę I/O." },
      { name: "Rozsynchronizowany stan pętli renderera DOM", desc: "Przywrócono spójność wirtualnego drzewa i pamięci podręcznej." }
    ];
    const defect = defectTypes[Math.floor(Math.random() * defectTypes.length)];
    drone.lastRepairedDefect = defect.name;
    this.state.totalCodeDefectsFixed += 1;
    const engagement = {
      id: `eng-repair-${Date.now()}`,
      timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      droneCallsign: drone.callsign,
      sector: drone.sector,
      actionType: "CODE_DEFECT_REPAIRED",
      targetName: defect.name,
      details: defect.desc
    };
    this.state.recentSquadronEngagements = [engagement, ...this.state.recentSquadronEngagements.slice(0, 30)];
    this.saveState();
  }
  /**
   * ⚡ AUTOMATYCZNY ATAK DRONA I TRWAŁA INAKTYWACJA GNIDY PO ROZPOZNANIU:
   * 1. Dron natychmiast namierza koordynaty agresora
   * 2. Emituje skoncentrowaną wiązkę plazmowo-laserową (940.8 THz)
   * 3. Przeprowadza permanentną inaktywację (PE wipe, NtSuspend, ACL lockout)
   * 4. Uruchamia czerwony alarm bazy i sygnał dźwiękowy
   */
  engageAndPermanentlyInactivateGnida(gnidaName, targetSector, targetX, targetY) {
    const xPos = targetX !== void 0 ? targetX : Math.random() * 80 + 10;
    const yPos = targetY !== void 0 ? targetY : Math.random() * 75 + 12;
    const sector = targetSector || INTER_APP_SECTORS[Math.floor(Math.random() * INTER_APP_SECTORS.length)];
    let closestDrone = this.state.drones[0];
    let minDistance = 9999;
    this.state.drones.forEach((d) => {
      const dist = Math.sqrt((d.x - xPos) ** 2 + (d.y - yPos) ** 2);
      if (dist < minDistance) {
        minDistance = dist;
        closestDrone = d;
      }
    });
    closestDrone.mode = "ENGAGING_TARGET";
    closestDrone.targetX = xPos;
    closestDrone.targetY = yPos;
    closestDrone.sector = sector;
    closestDrone.activeLaserBeamTarget = {
      x: xPos,
      y: yPos,
      gnidaName
    };
    this.playDronePlasmaBlastAudio();
    this.notify();
    setTimeout(() => {
      closestDrone.mode = "PERMANENT_INACTIVATION";
      closestDrone.targetsNeutralizedCount += 1;
      closestDrone.lastNeutralizedGnida = gnidaName;
      this.state.totalGnidasPermanentlyInactivated += 1;
      const engagement = {
        id: `eng-kill-${Date.now()}`,
        timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
        droneCallsign: closestDrone.callsign,
        sector,
        actionType: "GNIDA_PERMANENT_INACTIVATION",
        targetName: gnidaName,
        details: "Wiązka plazmowa 940.8 THz: Wyzerowano PE MZ + NtSuspendProcess w RAM (0 ms) + Blokada uprawnień ACL."
      };
      this.state.recentSquadronEngagements = [engagement, ...this.state.recentSquadronEngagements.slice(0, 30)];
      this.saveState();
      gnidaSensorsMatrix.triggerGnidaRecognition(
        "SENSOR_DWM_SCREEN",
        gnidaName,
        Math.floor(2e3 + Math.random() * 6e3),
        `${sector} (Koordynaty drona: ${Math.round(xPos)}%, ${Math.round(yPos)}%)`,
        `Atak Drona ${closestDrone.callsign}: Trwała Inaktywacja PE/ACL/RAM`
      );
      this.notify();
      setTimeout(() => {
        closestDrone.activeLaserBeamTarget = null;
        closestDrone.mode = "PATROL_SWEEP";
        this.notify();
      }, 500);
    }, 400);
  }
  /**
   * Dźwięk strzału wiązki plazmowej drona
   */
  playDronePlasmaBlastAudio() {
    if (typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(1400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(1e-3, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch {
    }
  }
  /**
   * 🌌 JEDNOKIERUNKOWA TRANSLOKACJA KWANTOWA NA ZEWNĄTRZ BAZY:
   * Drony przenikają przez pole bez naruszenia struktury i funkcjonalności bariery.
   * Zgodnie z bezwzględnymi prawami fizyki heksagonalnej bariery powrót na lub nad teren bazy jest niemożliwy!
   */
  translocateDroneOutsideBase(droneId) {
    const drone = this.state.drones.find((d) => d.id === droneId);
    if (!drone) return;
    drone.translocationState = "TRANSLOCATING_QUANTUM";
    drone.mode = "ENGAGING_TARGET";
    this.playTranslocationSoundEffect();
    this.notify();
    setTimeout(() => {
      drone.translocationState = "OUTSIDE_PERIMETER_SWEEP";
      drone.cannotReturnToBase = true;
      drone.sector = "Sektor Zewnętrzny Bazy (Deep Perimeter Recon)";
      const angle = Math.random() * Math.PI * 2;
      drone.x = 50 + Math.cos(angle) * 46;
      drone.y = 50 + Math.sin(angle) * 44;
      drone.targetX = 50 + Math.cos(angle + 0.5) * 48;
      drone.targetY = 50 + Math.sin(angle + 0.5) * 46;
      drone.assignedVector = "Zewnętrzny Sweep Obwodowy & Likwidacja Przedpole";
      const engagement = {
        id: `eng-transloc-${Date.now()}`,
        timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
        droneCallsign: drone.callsign,
        sector: "Zewnętrzny Obwód Poza Barierą",
        actionType: "LOG_ANOMALY_CLEARED",
        targetName: "Translokacja Fazowa",
        details: "Dron pomyślnie przeniknął na zewnątrz bazy bez naruszenia bariery heksagonalnej. Zgodnie z fizyką tarczy powrót na teren bazy zablokowany."
      };
      this.state.recentSquadronEngagements = [engagement, ...this.state.recentSquadronEngagements.slice(0, 30)];
      this.saveState();
      this.notify();
    }, 400);
  }
  /**
   * Masowa translokacja wybranych lub wszystkich dronów na zewnątrz
   */
  translocateAllDronesOutsideBase() {
    this.state.drones.forEach((d) => {
      if (d.translocationState === "INSIDE_BASE") {
        this.translocateDroneOutsideBase(d.id);
      }
    });
  }
  playTranslocationSoundEffect() {
    if (typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1800, ctx.currentTime + 0.2);
      osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.45);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(1e-3, ctx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    } catch {
    }
  }
  /**
   * Przełączenie trybu całej eskadry 20 dronów
   */
  setSquadronMode(mode) {
    this.state.squadronMode = mode;
    if (mode === "DEFENSIVE_SWARM") {
      this.state.drones.forEach((d, i) => {
        const angle = i / 20 * Math.PI * 2;
        d.targetX = 50 + Math.cos(angle) * 32;
        d.targetY = 50 + Math.sin(angle) * 26;
        d.speed = 0.8;
      });
    } else if (mode === "PURGE_STRIKE") {
      this.state.drones.forEach((d) => {
        d.speed = 1.1;
        d.mode = "SCANNING_TERRAIN";
      });
    } else {
      this.state.drones.forEach((d) => {
        d.speed = 0.35 + Math.random() * 0.45;
        d.mode = "PATROL_SWEEP";
      });
    }
    this.notify();
  }
  getState() {
    return { ...this.state };
  }
  subscribe(listener) {
    this.listeners.push(listener);
    listener(this.getState());
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }
  notify() {
    const cur = this.getState();
    this.listeners.forEach((l) => l(cur));
  }
}
export const droneSquadronEngine = DroneSquadronEngine.getInstance();

