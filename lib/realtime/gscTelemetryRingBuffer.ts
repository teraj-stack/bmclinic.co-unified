/**
 * Zero-GC Float32Array TelemetryRingBuffer for 60-120 FPS WebGL2 / Three.js charts.
 * Lives outside React VDOM so animation frames never trigger reconciliation or garbage collection.
 */
export class GscTelemetryRingBuffer {
  readonly capacity: number;
  readonly seriesCount: number;
  readonly currentValues: Float32Array;
  readonly targetValues: Float32Array;

  constructor(seriesCount = 3, capacity = 28) {
    this.seriesCount = seriesCount;
    this.capacity = capacity;
    this.currentValues = new Float32Array(seriesCount * capacity);
    this.targetValues = new Float32Array(seriesCount * capacity);
  }

  setSeriesTargets(seriesIndex: number, values: number[]): void {
    if (seriesIndex < 0 || seriesIndex >= this.seriesCount) return;
    const base = seriesIndex * this.capacity;
    const n = Math.min(this.capacity, values.length);
    for (let i = 0; i < this.capacity; i++) {
      this.targetValues[base + i] = i < n ? values[i] : 0;
    }
  }

  stepExponentialDamping(lambda: number, deltaSeconds: number): boolean {
    const dt = Math.min(0.05, Math.max(0.001, deltaSeconds));
    const decay = 1 - Math.exp(-lambda * dt);
    let moving = false;
    for (let i = 0; i < this.currentValues.length; i++) {
      const diff = this.targetValues[i] - this.currentValues[i];
      if (Math.abs(diff) > 0.0005) {
        this.currentValues[i] += diff * decay;
        moving = true;
      } else {
        this.currentValues[i] = this.targetValues[i];
      }
    }
    return moving;
  }

  getValue(seriesIndex: number, sampleIndex: number): number {
    return this.currentValues[seriesIndex * this.capacity + sampleIndex] ?? 0;
  }
}
