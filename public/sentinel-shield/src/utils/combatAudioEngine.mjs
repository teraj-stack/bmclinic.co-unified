class CombatAudioEngine {
  constructor() {
    this.ctx = null;
    this.isRunning = false;
    this.isMuted = false;
    this.masterGain = null;
    this.loopInterval = null;
    this.rotorOsc = null;
    this.rotorGain = null;
  }
  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.45, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }
  setMuted(muted) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(muted ? 0 : 0.45, this.ctx.currentTime);
    }
  }
  getMuted() {
    return this.isMuted;
  }
  // Starts the 20-second combat battle soundscape
  startCombatAudio() {
    this.initContext();
    if (!this.ctx || !this.masterGain || this.isRunning) return;
    this.isRunning = true;
    try {
      this.rotorOsc = this.ctx.createOscillator();
      this.rotorGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      this.rotorOsc.type = "sawtooth";
      this.rotorOsc.frequency.setValueAtTime(65, this.ctx.currentTime);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(140, this.ctx.currentTime);
      this.rotorGain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      this.rotorOsc.connect(filter);
      filter.connect(this.rotorGain);
      this.rotorGain.connect(this.masterGain);
      this.rotorOsc.start();
    } catch (e) {
      console.warn("Rotor audio error", e);
    }
    this.loopInterval = window.setInterval(() => {
      if (!this.ctx || !this.masterGain) return;
      const roll = Math.random();
      if (roll < 0.4) {
        this.playKineticBurst();
      } else if (roll < 0.75) {
        this.playLaserFire();
      } else {
        this.playDistantExplosion();
      }
    }, 450);
  }
  // Play rapid kinetic battle bursts
  playKineticBurst() {
    if (!this.ctx || !this.masterGain) return;
    const count = 3 + Math.floor(Math.random() * 4);
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        if (!this.ctx || !this.masterGain) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(180 + Math.random() * 80, now);
        osc.frequency.exponentialRampToValueAtTime(40, now + 0.05);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.06);
      }, i * 75);
    }
  }
  // Play high-energy laser zap
  playLaserFire() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.15);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.16);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.17);
  }
  // Play deep explosive thud
  playDistantExplosion() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(90, now);
    osc.frequency.exponentialRampToValueAtTime(25, now + 0.4);
    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.48);
  }
  // Stops combat battle audio
  stopCombatAudio() {
    this.isRunning = false;
    if (this.loopInterval) {
      clearInterval(this.loopInterval);
      this.loopInterval = null;
    }
    if (this.rotorOsc) {
      try {
        this.rotorOsc.stop();
        this.rotorOsc.disconnect();
      } catch (e) {
      }
      this.rotorOsc = null;
    }
  }
  // Plays the serene, heavenly victorious chime when desant finishes and screen brightens
  playVictorySunbeamChime() {
    this.stopCombatAudio();
    this.initContext();
    if (!this.ctx || !this.masterGain) return;
    const chords = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    chords.forEach((freq, idx) => {
      setTimeout(() => {
        if (!this.ctx || !this.masterGain) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.28, now + 0.15);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + 2.5);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 2.6);
      }, idx * 160);
    });
  }
}
export const combatAudio = new CombatAudioEngine();

