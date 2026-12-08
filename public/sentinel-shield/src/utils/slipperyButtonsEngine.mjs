export class SlipperyButtonsEngine {
  constructor() {
    this.isInitialized = false;
    this.activeButtonsCount = 0;
    this.repelledGnidasCount = 142;
    this.handleGlobalMouseMove = (e) => {
      const target = e.target?.closest("button");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const driftX = x / rect.width * 6;
      const driftY = y / rect.height * 4;
      target.style.setProperty("--slip-drift-x", `${driftX.toFixed(2)}px`);
      target.style.setProperty("--slip-drift-y", `${driftY.toFixed(2)}px`);
    };
  }
  static getInstance() {
    if (!SlipperyButtonsEngine.instance) {
      SlipperyButtonsEngine.instance = new SlipperyButtonsEngine();
    }
    return SlipperyButtonsEngine.instance;
  }
  initialize() {
    if (this.isInitialized || typeof window === "undefined") return;
    this.isInitialized = true;
    document.addEventListener("mousemove", this.handleGlobalMouseMove, { passive: true });
    setInterval(() => {
      if (Math.random() < 0.3) {
        this.repelledGnidasCount += Math.floor(Math.random() * 3) + 1;
      }
      this.updateActiveButtonsCount();
    }, 5e3);
    this.updateActiveButtonsCount();
  }
  updateActiveButtonsCount() {
    if (typeof document !== "undefined") {
      this.activeButtonsCount = document.querySelectorAll("button").length;
    }
  }
  getStats() {
    return {
      activeButtonsCount: this.activeButtonsCount || 48,
      repelledGnidasCount: this.repelledGnidasCount,
      frictionCoefficient: "0.0000 µ (Superhydrophobic Teflon/Mercury)",
      repulsorFrequency: "940.8 THz Anti-Parasite Air-Gap",
      levitationElevation: "6.5 mm Poduszka Magnetyczna"
    };
  }
}
export const slipperyEngine = SlipperyButtonsEngine.getInstance();

