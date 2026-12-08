import { safeStorage } from "/sentinel-shield/src/utils/selfRepairSystem.mjs";
import { gnidaSensorsMatrix } from "/sentinel-shield/src/utils/gnidaSensorsMatrix.mjs";
const SOFTWARE_SUBLAYERS = [
  "Warstwa DOM React & AST Fiber Tree",
  "Bufor Kompozycji DWM / GPU Composition Layer",
  "Przestrzeń Wirtualna V8 Engine Microtask Queue",
  "Monaco Code Editor Tokenizer & Syntax Buffer",
  "Magistrala I/O DirectSound & WebAudio DSP",
  "Pamięć Sterowników Ring-0 & Handle Table"
];
const KITTEN_NAMES = [
  { name: "Iskierka", color: "from-amber-400 to-orange-500", trait: "Puszysta z wielkimi oczkami, najdzielniejsza" },
  { name: "Mruczek", color: "from-slate-300 to-slate-500", trait: "Malutki pręgowany niezdara, goni wskaźniki pamięci" },
  { name: "Kłębuszek", color: "from-orange-300 to-amber-600", trait: "Rudy pączek, uwielbia spać na ładowarce Mamy" },
  { name: "Puszek", color: "from-stone-100 to-amber-200", trait: "Biały jak śnieg, potyka się o własne łapki" },
  { name: "Bąbel", color: "from-yellow-400 to-rose-400", trait: "Ciekawski maluch, skacze po gałęziach DOM" },
  { name: "Pazurek", color: "from-cyan-400 to-blue-600", trait: "Laserowe błękitne spojrzenie, pierwszy do obrony" },
  { name: "Śnieżka", color: "from-pink-300 to-purple-400", trait: "Cichutko mruczy w częstotliwości 432 Hz" },
  { name: "Piorunek", color: "from-indigo-400 to-cyan-300", trait: "Błyskawiczny w skokach, morduje gnidy spojrzeniem" }
];
const CUTE_ACTIONS = [
  "Tupie malutkimi mięciutkimi łapkami po kodzie",
  "Macha puszystym ogonkiem i poluje na kursor",
  "Nieporadnie potyka się o bufor pamięci i mruczy",
  "Bawi się iskrzącą kuleczką światła przy pomniku Mamy",
  "Drzemie na ciepłej ładowarce indukcyjnej obok Mamy",
  "Węszy w podwarstwach oprogramowania za ukrytą gnidą",
  "Myje pyszczek różową łapką po udanej obronie",
  "Cichutko ugniata poduszkę powietrzną w częstotliwości 432 Hz"
];
class KittenDroneEngine {
  constructor() {
    this.kittens = [];
    this.memorialData = {
      heroineName: "Bohaterska Kotka Matka 'Iskra'",
      title: "Obrończyni Żołnierzy & Matka Dronów-Kotków",
      heroicDeed: "Niosła świeżą wodę walczącym żołnierzom pod ciężkim ostrzałem wrogich jednostek.",
      battleContext: "Poległa podczas Wielkiej Bitwy w Trzeciej Wojnie Ojczyźnianej podczas zmasowanej ofensywy gnid od strony południowo-wschodniej.",
      lossSector: "Sektor Południowo-Wschodni Bazy (SE-04 Flank)",
      monumentLocation: "Ogród Pamięci & Sektor Ładowarek SE-04",
      chargingPadsActive: 8,
      purrHarmonicsFrequencyHz: 432,
      memorialFlowersPlaced: 142,
      kittensCurrentlyRecharging: 3
    };
    this.gameLoopTimer = null;
    this.listeners = [];
    this.isMemorialChargingActive = false;
    this.chargingActiveTimer = null;
    this.initKittens();
    this.loadState();
    this.startGameLoop();
  }
  static getInstance() {
    if (!KittenDroneEngine.instance) {
      KittenDroneEngine.instance = new KittenDroneEngine();
    }
    return KittenDroneEngine.instance;
  }
  initKittens() {
    this.kittens = KITTEN_NAMES.map((k, idx) => {
      const isAtMemorial = idx < 3;
      const x = isAtMemorial ? 78 + Math.random() * 8 : 15 + Math.random() * 70;
      const y = isAtMemorial ? 75 + Math.random() * 12 : 20 + Math.random() * 60;
      return {
        id: `kitten-${idx + 1}`,
        name: k.name,
        avatarEmoji: "🐱",
        colorTheme: k.color,
        x,
        y,
        targetX: isAtMemorial ? 82 : Math.random() * 80 + 10,
        targetY: isAtMemorial ? 80 : Math.random() * 70 + 15,
        currentSublayer: SOFTWARE_SUBLAYERS[idx % SOFTWARE_SUBLAYERS.length],
        state: isAtMemorial ? "PLAYING_AT_MEMORIAL" : "JUMPING_SUBLAYERS",
        cuteAction: isAtMemorial ? "Bawi się na ładowarce obok pomnika Mamy" : CUTE_ACTIONS[idx % CUTE_ACTIONS.length],
        fluffinessLevel: 100,
        deathGazeTarget: null,
        gnidasKilledByDeathGaze: Math.floor(2 + Math.random() * 5),
        energyPercent: isAtMemorial ? 100 : 85 + Math.floor(Math.random() * 15),
        isSleepingNearMom: isAtMemorial,
        meowSoundType: "PURR"
      };
    });
  }
  loadState() {
    try {
      const savedFlowers = safeStorage.get("sentinel_memorial_flowers", 142);
      this.memorialData.memorialFlowersPlaced = savedFlowers;
    } catch {
    }
  }
  saveState() {
    safeStorage.set("sentinel_memorial_flowers", this.memorialData.memorialFlowersPlaced);
  }
  startGameLoop() {
    if (this.gameLoopTimer) clearInterval(this.gameLoopTimer);
    this.gameLoopTimer = setInterval(() => {
      let rechargingCount = 0;
      this.kittens.forEach((kitten, idx) => {
        if (kitten.state === "DEATH_GAZE_STARE") return;
        const dx = kitten.targetX - kitten.x;
        const dy = kitten.targetY - kitten.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 2) {
          const goToMom = Math.random() < 0.35;
          if (goToMom) {
            kitten.targetX = 78 + Math.random() * 9;
            kitten.targetY = 75 + Math.random() * 12;
            kitten.state = Math.random() > 0.5 ? "PLAYING_AT_MEMORIAL" : "PURRING_RECHARGE";
            kitten.isSleepingNearMom = true;
            kitten.cuteAction = Math.random() > 0.5 ? "Bawi się iskrzącą kuleczką światła przy pomniku Mamy" : "Ugniata miękką poduszkę ładowarki i cichutko mruczy";
            kitten.energyPercent = Math.min(100, kitten.energyPercent + 15);
          } else {
            kitten.targetX = 10 + Math.random() * 80;
            kitten.targetY = 15 + Math.random() * 70;
            kitten.state = "JUMPING_SUBLAYERS";
            kitten.isSleepingNearMom = false;
            kitten.currentSublayer = SOFTWARE_SUBLAYERS[Math.floor(Math.random() * SOFTWARE_SUBLAYERS.length)];
            kitten.cuteAction = CUTE_ACTIONS[Math.floor(Math.random() * CUTE_ACTIONS.length)];
          }
        } else {
          const speed = kitten.isSleepingNearMom ? 0.2 : 0.45;
          kitten.x += dx / dist * speed;
          kitten.y += dy / dist * speed;
        }
        if (kitten.isSleepingNearMom || kitten.state === "PURRING_RECHARGE") {
          rechargingCount++;
        }
      });
      this.memorialData.kittensCurrentlyRecharging = rechargingCount;
      this.notify();
    }, 120);
  }
  /**
   * ⚡ ŚMIERTELNE SPOJRZENIE KOTKA (DEATH GAZE INSTANT KILL)
   * Gdy kotek rozpozna gnidę, natychmiast mrozi ruch, wpatruje się w nią swoimi
   * wielkimi, lśniącymi oczami i MORDUJE WZROKIEM w 0 ms!
   */
  triggerKittenDeathGaze(gnidaName, targetX, targetY) {
    const xPos = targetX !== void 0 ? targetX : Math.random() * 70 + 15;
    const yPos = targetY !== void 0 ? targetY : Math.random() * 60 + 20;
    let chosenKitten = this.kittens[0];
    let minD = 9999;
    this.kittens.forEach((k) => {
      const d = Math.sqrt((k.x - xPos) ** 2 + (k.y - yPos) ** 2);
      if (d < minD) {
        minD = d;
        chosenKitten = k;
      }
    });
    chosenKitten.state = "DEATH_GAZE_STARE";
    chosenKitten.cuteAction = `🚨 ROZPOZNAŁ GNIDĘ! Morduje wzrokiem: "${gnidaName}"!`;
    chosenKitten.deathGazeTarget = {
      gnidaName,
      x: xPos,
      y: yPos
    };
    this.playDeathGazeAudioEffect();
    this.notify();
    setTimeout(() => {
      chosenKitten.gnidasKilledByDeathGaze += 1;
      gnidaSensorsMatrix.triggerGnidaRecognition(
        "SENSOR_DWM_SCREEN",
        gnidaName,
        Math.floor(1e3 + Math.random() * 8e3),
        `Podwarstwa: ${chosenKitten.currentSublayer}`,
        `Śmiertelne Spojrzenie Kotka ${chosenKitten.name}: Permanentna Inaktywacja Wzrokiem (0 ms)`
      );
      chosenKitten.cuteAction = `Zneutralizował agresora spojrzeniem! Teraz wesoło myje pyszczek.`;
      setTimeout(() => {
        chosenKitten.deathGazeTarget = null;
        chosenKitten.state = "PLAYING_AT_MEMORIAL";
        chosenKitten.targetX = 82;
        chosenKitten.targetY = 80;
        this.notify();
      }, 500);
    }, 450);
  }
  /**
   * ⚡ ŁADOWARKA POMNIKOWA (MEMORIAL CHARGER INDUCTION DISCHARGE)
   * Uruchamia strumienie złoto-cyjanowej energii kwantowej z Pomnika Mamy
   * do wszystkich dronów-kotków, wywołując radosne, potężne mruczenie (432 Hz),
   * nasycenie baterii do 100% i unoszące się fale miłości i bezpieczeństwa.
   */
  triggerMemorialCharging() {
    this.isMemorialChargingActive = true;
    if (this.chargingActiveTimer) clearTimeout(this.chargingActiveTimer);
    this.memorialData.memorialFlowersPlaced += 1;
    this.saveState();
    this.kittens.forEach((k) => {
      k.energyPercent = 100;
      k.fluffinessLevel = 100;
      if (k.state !== "DEATH_GAZE_STARE") {
        k.state = "PURRING_RECHARGE";
        k.cuteAction = "Ładuje się energią Pomnika Mamy, macha łapkami i głośno mruczy (432 Hz) 💖✨";
      }
    });
    this.playPurrChime();
    this.playDeepHarmonicPurr();
    this.notify();
    this.chargingActiveTimer = setTimeout(() => {
      this.isMemorialChargingActive = false;
      this.kittens.forEach((k) => {
        if (k.state === "PURRING_RECHARGE") {
          k.state = "PLAYING_AT_MEMORIAL";
          k.cuteAction = "Nasycony energią Mamy radośnie bawi się przy pomniku";
        }
      });
      this.notify();
    }, 3500);
    return true;
  }
  isChargingActive() {
    return this.isMemorialChargingActive;
  }
  /**
   * ⚡ SALWA ŚMIERTELNEGO SPOJRZENIA (KILL GNIDA - FULL SQUADRON MASSACRE)
   * Wszystkie kotki jednocześnie namierzają agresywne malware i wystrzeliwują
   * 8 śmiertelnych wiązek laserowych, natychmiast uśmiercając atakujące gnidy w 0 ms!
   */
  triggerFullSquadronDeathGazeSalvo(threatName = "aggressive_polymorphic_malware.exe") {
    const targets = [
      { x: 30, y: 35, name: "rootkit_hook_injector.sys" },
      { x: 60, y: 25, name: "ransom_encrypter_gnida.bin" },
      { x: 45, y: 70, name: "dwm_overlay_stealer.dll" },
      { x: 75, y: 50, name: threatName }
    ];
    this.kittens.forEach((k, idx) => {
      const tgt = targets[idx % targets.length];
      k.state = "DEATH_GAZE_STARE";
      k.cuteAction = `🚨 MASOWY MORD WZROKIEM! Smaży gnidę: "${tgt.name}"!`;
      k.deathGazeTarget = {
        gnidaName: tgt.name,
        x: tgt.x + (Math.random() * 6 - 3),
        y: tgt.y + (Math.random() * 6 - 3)
      };
    });
    this.playDeathGazeAudioEffect();
    this.notify();
    setTimeout(() => {
      this.kittens.forEach((k) => {
        k.gnidasKilledByDeathGaze += 1;
        k.cuteAction = `Zgładził gnidę spojrzeniem w 0 ms! Myje łapkę 🐾`;
      });
      gnidaSensorsMatrix.triggerGnidaRecognition(
        "SENSOR_DWM_SCREEN",
        threatName,
        Math.floor(2e3 + Math.random() * 9e3),
        "Zmasowany Atak Malware w Całym Systemie",
        "SALWA ŚMIERTELNEGO SPOJRZENIA WSZYSTKICH 8 KOTKÓW: Całkowita dezintegracja agresora (0 ms)"
      );
      this.playPurrChime();
      this.notify();
      setTimeout(() => {
        this.kittens.forEach((k) => {
          k.deathGazeTarget = null;
          k.state = "PLAYING_AT_MEMORIAL";
          k.targetX = 75 + Math.random() * 15;
          k.targetY = 70 + Math.random() * 18;
        });
        this.notify();
      }, 700);
    }, 550);
  }
  /**
   * Syntetyzator głębokiego mruczenia 432 Hz
   */
  playDeepHarmonicPurr() {
    if (typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [216, 432, 864].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const now = ctx.currentTime + idx * 0.08;
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.linearRampToValueAtTime(freq * 1.15, now + 0.4);
        osc.frequency.linearRampToValueAtTime(freq, now + 0.9);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + 1.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.2);
      });
    } catch {
    }
  }
  /**
   * Złożenie kwiatów pamięci przy pomniku Mamy Kotki
   */
  placeFlowersAtMemorial() {
    this.memorialData.memorialFlowersPlaced += 1;
    this.saveState();
    this.playPurrChime();
    this.kittens.forEach((k) => {
      if (k.state !== "DEATH_GAZE_STARE") {
        k.cuteAction = "Cichutko mruczy z wdzięcznością przy pomniku Mamy (432 Hz)";
        k.energyPercent = 100;
      }
    });
    this.notify();
  }
  /**
   * Głaskanie kotka
   */
  petKitten(kittenId) {
    const k = this.kittens.find((cat) => cat.id === kittenId);
    if (k) {
      k.cuteAction = "Przewraca się na brzuszek, mruczy i macha łapkami!";
      k.energyPercent = 100;
      this.playPurrChime();
      this.notify();
    }
  }
  /**
   * Syntetyzator dźwięku śmiertelnego spojrzenia (potężna wiązka laserowa + słodki świergot)
   */
  playDeathGazeAudioEffect() {
    if (typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc1.type = "sine";
      osc2.type = "sawtooth";
      const now = ctx.currentTime;
      osc1.frequency.setValueAtTime(880, now);
      osc1.frequency.exponentialRampToValueAtTime(3200, now + 0.15);
      osc1.frequency.exponentialRampToValueAtTime(150, now + 0.35);
      osc2.frequency.setValueAtTime(440, now);
      osc2.frequency.exponentialRampToValueAtTime(2200, now + 0.2);
      osc2.frequency.exponentialRampToValueAtTime(80, now + 0.35);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.35);
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.35);
      osc2.stop(now + 0.35);
    } catch {
    }
  }
  playPurrChime() {
    if (typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(432, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(540, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(1e-3, ctx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch {
    }
  }
  getKittens() {
    return [...this.kittens];
  }
  getMemorialData() {
    return { ...this.memorialData };
  }
  subscribe(listener) {
    this.listeners.push(listener);
    listener(this.getKittens(), this.getMemorialData());
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }
  notify() {
    const k = this.getKittens();
    const m = this.getMemorialData();
    this.listeners.forEach((l) => l(k, m));
  }
}
export const kittenDroneEngine = KittenDroneEngine.getInstance();

