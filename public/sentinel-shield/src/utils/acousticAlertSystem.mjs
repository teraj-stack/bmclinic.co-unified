import { safeStorage } from "/sentinel-shield/src/utils/selfRepairSystem.mjs";
class AcousticAlertEngine {
  constructor() {
    this.audioCtx = null;
    this.settings = {
      enabled: true,
      volume: 0.35,
      profile: "HAPTIC_SUB_PULSE",
      hapticVibrationFallback: true,
      lowPassCutoffHz: 180
    };
    this.recentAlerts = [];
    this.listeners = /* @__PURE__ */ new Set();
    this.isCurrentlyPlaying = false;
    this.unlockAudioHandlerBound = false;
    this.loadSettings();
    this.setupAudioAutoplayUnlock();
  }
  static getInstance() {
    if (!AcousticAlertEngine.instance) {
      AcousticAlertEngine.instance = new AcousticAlertEngine();
    }
    return AcousticAlertEngine.instance;
  }
  loadSettings() {
    try {
      const saved = safeStorage.get("sentinel_acoustic_alert_settings", {});
      this.settings = {
        ...this.settings,
        ...saved
      };
      const savedAlerts = safeStorage.get("sentinel_recent_acoustic_alerts", []);
      this.recentAlerts = savedAlerts.slice(0, 20);
    } catch {
    }
  }
  saveSettings() {
    safeStorage.set("sentinel_acoustic_alert_settings", this.settings);
    safeStorage.set("sentinel_recent_acoustic_alerts", this.recentAlerts.slice(0, 20));
  }
  /**
   * Lazily initialize or resume AudioContext following standard Web Audio API lifecycle
   */
  getAudioContext() {
    if (typeof window === "undefined") return null;
    try {
      if (!this.audioCtx) {
        const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
        if (AudioCtxClass) {
          this.audioCtx = new AudioCtxClass();
        }
      }
      if (this.audioCtx && this.audioCtx.state === "suspended") {
        this.audioCtx.resume().catch(() => {
        });
      }
      return this.audioCtx;
    } catch {
      return null;
    }
  }
  setupAudioAutoplayUnlock() {
    if (typeof window === "undefined" || this.unlockAudioHandlerBound) return;
    const unlock = () => {
      if (this.audioCtx && this.audioCtx.state === "suspended") {
        this.audioCtx.resume().then(() => {
          window.removeEventListener("click", unlock);
          window.removeEventListener("keydown", unlock);
          window.removeEventListener("touchstart", unlock);
        }).catch(() => {
        });
      }
    };
    window.addEventListener("click", unlock, { once: true, passive: true });
    window.addEventListener("keydown", unlock, { once: true, passive: true });
    window.addEventListener("touchstart", unlock, { once: true, passive: true });
    this.unlockAudioHandlerBound = true;
  }
  /**
   * Plays a non-intrusive, low-frequency haptic tone or alarm through the Web Audio API.
   * Tailored with a soft attack, smooth exponential decay, and low-pass filter to eliminate
   * high-frequency piercing tones and speaker pops, delivering a warm tactile feedback.
   */
  triggerAcousticAlert(threatName = "High-Threat Process Launch", pid, threatLevel = "HIGH") {
    if (!this.settings.enabled) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;
    if (this.settings.hapticVibrationFallback && typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate([40, 60, 40]);
      } catch {
      }
    }
    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    const lowPassFilter = ctx.createBiquadFilter();
    lowPassFilter.type = "lowpass";
    lowPassFilter.frequency.setValueAtTime(this.settings.lowPassCutoffHz, now);
    lowPassFilter.Q.setValueAtTime(1.2, now);
    const targetGain = Math.max(0.01, Math.min(0.6, this.settings.volume));
    masterGain.gain.setValueAtTime(1e-4, now);
    let fundamentalFreq = 58;
    switch (this.settings.profile) {
      case "HAPTIC_SUB_PULSE": {
        fundamentalFreq = 58;
        const oscSub = ctx.createOscillator();
        const oscHarmonic = ctx.createOscillator();
        const subGain = ctx.createGain();
        const harmonicGain = ctx.createGain();
        oscSub.type = "sine";
        oscSub.frequency.setValueAtTime(58, now);
        oscSub.frequency.exponentialRampToValueAtTime(42, now + 0.35);
        oscHarmonic.type = "triangle";
        oscHarmonic.frequency.setValueAtTime(116, now);
        oscHarmonic.frequency.exponentialRampToValueAtTime(84, now + 0.35);
        masterGain.gain.linearRampToValueAtTime(targetGain, now + 0.02);
        masterGain.gain.exponentialRampToValueAtTime(1e-4, now + 0.42);
        subGain.gain.setValueAtTime(0.85, now);
        harmonicGain.gain.setValueAtTime(0.15, now);
        oscSub.connect(subGain);
        oscHarmonic.connect(harmonicGain);
        subGain.connect(lowPassFilter);
        harmonicGain.connect(lowPassFilter);
        lowPassFilter.connect(masterGain);
        masterGain.connect(ctx.destination);
        oscSub.start(now);
        oscHarmonic.start(now);
        oscSub.stop(now + 0.45);
        oscHarmonic.stop(now + 0.45);
        break;
      }
      case "LOW_RESONANT_CHIME": {
        fundamentalFreq = 73;
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const g1 = ctx.createGain();
        const g2 = ctx.createGain();
        osc1.type = "sine";
        osc1.frequency.setValueAtTime(73.4, now);
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(146.8, now);
        masterGain.gain.linearRampToValueAtTime(targetGain * 0.9, now + 0.025);
        masterGain.gain.exponentialRampToValueAtTime(1e-4, now + 0.55);
        g1.gain.setValueAtTime(0.75, now);
        g2.gain.setValueAtTime(0.25, now);
        osc1.connect(g1);
        osc2.connect(g2);
        g1.connect(lowPassFilter);
        g2.connect(lowPassFilter);
        lowPassFilter.connect(masterGain);
        masterGain.connect(ctx.destination);
        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.6);
        osc2.stop(now + 0.6);
        break;
      }
      case "SUB_TACTILE_HEARTBEAT": {
        fundamentalFreq = 52;
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(52, now);
        masterGain.gain.linearRampToValueAtTime(targetGain * 0.8, now + 0.015);
        masterGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.14);
        masterGain.gain.linearRampToValueAtTime(targetGain, now + 0.22);
        masterGain.gain.exponentialRampToValueAtTime(1e-4, now + 0.45);
        osc.connect(lowPassFilter);
        lowPassFilter.connect(masterGain);
        masterGain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.48);
        break;
      }
    }
    this.isCurrentlyPlaying = true;
    setTimeout(() => {
      this.isCurrentlyPlaying = false;
      this.notify();
    }, 450);
    const event = {
      id: `alert-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      threatName,
      pid,
      threatLevel,
      profileUsed: this.settings.profile,
      fundamentalFreqHz: fundamentalFreq
    };
    this.recentAlerts.unshift(event);
    if (this.recentAlerts.length > 20) {
      this.recentAlerts = this.recentAlerts.slice(0, 20);
    }
    this.saveSettings();
    this.notify();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("sentinel:acoustic-alert-triggered", { detail: event }));
    }
  }
  /**
   * Preview / Test the acoustic alert instantly with one click
   */
  playTestAlert() {
    this.triggerAcousticAlert("Symulacja Czujnika Gnid (Test Haptyczny)", 1337, "HIGH");
  }
  setEnabled(enabled) {
    this.settings.enabled = enabled;
    this.saveSettings();
    this.notify();
  }
  setVolume(volume) {
    this.settings.volume = Math.max(0, Math.min(1, volume));
    this.saveSettings();
    this.notify();
  }
  setProfile(profile) {
    this.settings.profile = profile;
    this.saveSettings();
    this.notify();
    this.triggerAcousticAlert(`Wybrano profil: ${profile}`, void 0, "ELEVATED");
  }
  setLowPassCutoff(cutoffHz) {
    this.settings.lowPassCutoffHz = Math.max(80, Math.min(500, cutoffHz));
    this.saveSettings();
    this.notify();
  }
  getSettings() {
    return { ...this.settings };
  }
  getRecentAlerts() {
    return [...this.recentAlerts];
  }
  isPlaying() {
    return this.isCurrentlyPlaying;
  }
  clearHistory() {
    this.recentAlerts = [];
    this.saveSettings();
    this.notify();
  }
  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.getRecentAlerts(), this.getSettings(), this.isPlaying());
    return () => {
      this.listeners.delete(listener);
    };
  }
  notify() {
    const alerts = this.getRecentAlerts();
    const settings = this.getSettings();
    const playing = this.isPlaying();
    this.listeners.forEach((listener) => listener(alerts, settings, playing));
  }
}
export const acousticAlertEngine = AcousticAlertEngine.getInstance();

