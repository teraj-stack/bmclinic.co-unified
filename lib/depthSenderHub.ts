import net from 'node:net';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import sharp from 'sharp';

export interface DepthSessionMeta {
  id: string;
  created: string;
  source: 'iphone_tcp' | 'simulated_test' | 'imported';
  patientTag?: string;
  total_frames: number;
  rgb_width: number;
  rgb_height: number;
  depth_width: number;
  depth_height: number;
  depth_format: string;
  depth_unit: string;
  rgb_format: string;
  dirPath: string;
}

export interface LiveFrameSnapshot {
  sessionId: string;
  frameIndex: number;
  timestamp: number;
  rgbW: number;
  rgbH: number;
  depthW: number;
  depthH: number;
  rgbBuf: Buffer;
  depthBuf: Buffer;
  receivedAt: number;
}

const SCANS_ROOT = path.join(process.cwd(), 'data', 'depth-scans');
const DEFAULT_PORT = Number(process.env.DEPTH_PORT || 9876);

function ensureScansRoot() {
  fs.mkdirSync(SCANS_ROOT, { recursive: true });
}

export function getLocalMacIPs(): string[] {
  const nets = os.networkInterfaces();
  const ips: string[] = [];
  for (const list of Object.values(nets)) {
    for (const iface of list || []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        ips.push(iface.address);
      }
    }
  }
  return ips.length > 0 ? ips : ['127.0.0.1'];
}

export function turboColor(t: number): [number, number, number] {
  const c = Math.max(0, Math.min(1, t));
  let r = 0, g = 0, b = 0;
  if (c < 0.25) {
    const s = c / 0.25;
    r = 0; g = s; b = 1;
  } else if (c < 0.5) {
    const s = (c - 0.25) / 0.25;
    r = 0; g = 1; b = 1 - s;
  } else if (c < 0.75) {
    const s = (c - 0.5) / 0.25;
    r = s; g = 1; b = 0;
  } else {
    const s = (c - 0.75) / 0.25;
    r = 1; g = 1 - s; b = 0;
  }
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}

export async function renderBgraToPng(bgra: Buffer, width: number, height: number): Promise<Buffer> {
  const rgba = Buffer.allocUnsafe(width * height * 4);
  const total = Math.min(width * height, Math.floor(bgra.length / 4));
  for (let i = 0; i < total; i++) {
    const off = i * 4;
    rgba[off] = bgra[off + 2];     // R
    rgba[off + 1] = bgra[off + 1]; // G
    rgba[off + 2] = bgra[off];     // B
    rgba[off + 3] = 255;
  }
  return sharp(rgba, { raw: { width, height, channels: 4 } }).png().toBuffer();
}

export async function renderDepthFloat32ToPng(
  depthBuf: Buffer,
  width: number,
  height: number
): Promise<Buffer> {
  const count = Math.min(width * height, Math.floor(depthBuf.length / 4));
  let minVal = Number.POSITIVE_INFINITY;
  let maxVal = 0;

  for (let i = 0; i < count; i++) {
    const v = depthBuf.readFloatLE(i * 4);
    if (Number.isFinite(v) && v > 0.1 && v < 1.2) {
      if (v < minVal) minVal = v;
      if (v > maxVal) maxVal = v;
    }
  }
  if (!Number.isFinite(minVal) || maxVal <= minVal) {
    minVal = 0.25;
    maxVal = 0.65;
  }
  const range = maxVal - minVal;
  const rgba = Buffer.allocUnsafe(width * height * 4);

  for (let i = 0; i < count; i++) {
    const v = depthBuf.readFloatLE(i * 4);
    const off = i * 4;
    if (Number.isFinite(v) && v > 0.05 && v < 1.5) {
      // Closer surfaces (nose tip) warmer red/yellow, farther cheeks/background cooler blue
      const norm = 1 - Math.max(0, Math.min(1, (v - minVal) / range));
      const [r, g, b] = turboColor(norm);
      rgba[off] = r;
      rgba[off + 1] = g;
      rgba[off + 2] = b;
      rgba[off + 3] = 255;
    } else {
      rgba[off] = 8;
      rgba[off + 1] = 10;
      rgba[off + 2] = 16;
      rgba[off + 3] = 255;
    }
  }
  return sharp(rgba, { raw: { width, height, channels: 4 } }).png().toBuffer();
}

export function extractPointCloudFromBuffers(
  depthBuf: Buffer,
  depthW: number,
  depthH: number,
  rgbBuf: Buffer | null,
  rgbW: number,
  rgbH: number,
  step = 5
) {
  const points: Array<{ x: number; y: number; z: number; r: number; g: number; b: number }> = [];
  let minM = Number.POSITIVE_INFINITY;
  let maxM = 0;
  let validCount = 0;
  let totalSampled = 0;

  // TrueDepth pinhole approximation (fx ~ 0.92 * width)
  const fx = depthW * 0.92;
  const fy = depthW * 0.92;
  const cx = depthW / 2;
  const cy = depthH / 2;

  for (let y = 0; y < depthH; y += step) {
    for (let x = 0; x < depthW; x += step) {
      totalSampled++;
      const idx = (y * depthW + x) * 4;
      if (idx + 4 > depthBuf.length) continue;
      const z = depthBuf.readFloatLE(idx);
      if (!Number.isFinite(z) || z < 0.12 || z > 0.95) continue;
      validCount++;
      if (z < minM) minM = z;
      if (z > maxM) maxM = z;

      const X = ((x - cx) * z) / fx;
      const Y = -((y - cy) * z) / fy;

      let r = 220, g = 195, b = 175;
      if (rgbBuf && rgbW > 0 && rgbH > 0) {
        const rx = Math.min(rgbW - 1, Math.floor((x / depthW) * rgbW));
        const ry = Math.min(rgbH - 1, Math.floor((y / depthH) * rgbH));
        const roff = (ry * rgbW + rx) * 4;
        if (roff + 4 <= rgbBuf.length) {
          b = rgbBuf[roff];
          g = rgbBuf[roff + 1];
          r = rgbBuf[roff + 2];
        }
      }
      points.push({
        x: Number((X * 1000).toFixed(2)), // mm
        y: Number((Y * 1000).toFixed(2)), // mm
        z: Number((z * 1000).toFixed(2)), // mm
        r,
        g,
        b,
      });
    }
  }

  return {
    points,
    stats: {
      minMm: Number.isFinite(minM) ? Number((minM * 1000).toFixed(1)) : 0,
      maxMm: maxM > 0 ? Number((maxM * 1000).toFixed(1)) : 0,
      reliefMm: Number.isFinite(minM) && maxM > minM ? Number(((maxM - minM) * 1000).toFixed(1)) : 0,
      width: depthW,
      height: depthH,
      pointCount: points.length,
      coveragePct: totalSampled > 0 ? Math.round((validCount / totalSampled) * 100) : 0,
    },
  };
}

class DepthSenderHub {
  private server: net.Server | null = null;
  private isListening = false;
  private port = DEFAULT_PORT;
  private connectedRemote: string | null = null;
  private latestFrame: LiveFrameSnapshot | null = null;
  private activeSessionId: string | null = null;
  private recentTimestamps: number[] = [];
  private lastError: string | null = null;

  async startServer(port = DEFAULT_PORT): Promise<{ ok: boolean; listening: boolean; port: number; error?: string }> {
    ensureScansRoot();
    if (this.isListening && this.server) {
      return { ok: true, listening: true, port: this.port };
    }

    this.port = port;
    this.lastError = null;

    const srv = net.createServer((socket) => {
      const remote = socket.remoteAddress || 'iPhone';
      this.connectedRemote = remote;
      const sessionId = `iphone_${new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)}`;
      this.activeSessionId = sessionId;

      const sessionDir = path.join(SCANS_ROOT, sessionId);
      fs.mkdirSync(path.join(sessionDir, 'rgb'), { recursive: true });
      fs.mkdirSync(path.join(sessionDir, 'depth'), { recursive: true });

      let buffer = Buffer.alloc(0);
      let frameIndex = 0;
      let rgbW = 0, rgbH = 0, depthW = 0, depthH = 0;
      const tsRows: string[] = ['frame,timestamp_s'];

      socket.on('data', (chunk) => {
        buffer = Buffer.concat([buffer, chunk]);
        while (buffer.length >= 28) {
          if (
            buffer[0] !== 0xde ||
            buffer[1] !== 0xad ||
            buffer[2] !== 0xfa ||
            buffer[3] !== 0xce
          ) {
            const nextMagic = buffer.indexOf(Buffer.from([0xde, 0xad, 0xfa, 0xce]), 1);
            buffer = nextMagic !== -1 ? buffer.subarray(nextMagic) : Buffer.alloc(0);
            continue;
          }

          const timestamp = buffer.readDoubleLE(4);
          rgbW = buffer.readUInt16LE(12);
          rgbH = buffer.readUInt16LE(14);
          const rgbSize = buffer.readUInt32LE(16);
          depthW = buffer.readUInt16LE(20);
          depthH = buffer.readUInt16LE(22);
          const depthSize = buffer.readUInt32LE(24);
          const totalPacket = 28 + rgbSize + depthSize;

          if (buffer.length < totalPacket) break;

          const rgbBuf = Buffer.from(buffer.subarray(28, 28 + rgbSize));
          const depthBuf = Buffer.from(buffer.subarray(28 + rgbSize, totalPacket));
          buffer = buffer.subarray(totalPacket);

          const idx = frameIndex++;
          const id = String(idx).padStart(6, '0');
          fs.writeFileSync(path.join(sessionDir, 'rgb', `${id}.raw`), rgbBuf);
          fs.writeFileSync(path.join(sessionDir, 'depth', `${id}.raw`), depthBuf);
          tsRows.push(`${idx},${timestamp}`);

          const now = Date.now();
          this.recentTimestamps.push(now);
          this.recentTimestamps = this.recentTimestamps.filter((t) => now - t <= 1000);

          this.latestFrame = {
            sessionId,
            frameIndex: idx,
            timestamp,
            rgbW,
            rgbH,
            depthW,
            depthH,
            rgbBuf,
            depthBuf,
            receivedAt: now,
          };

          if (idx === 0 || idx % 10 === 0) {
            this.writeSessionMeta(sessionDir, {
              id: sessionId,
              created: new Date().toISOString(),
              source: 'iphone_tcp',
              total_frames: frameIndex,
              rgb_width: rgbW,
              rgb_height: rgbH,
              depth_width: depthW,
              depth_height: depthH,
              depth_format: 'Float32',
              depth_unit: 'meters',
              rgb_format: 'BGRA_uint8',
              dirPath: sessionDir,
            });
          }
        }
      });

      const finish = () => {
        if (this.connectedRemote === remote) {
          this.connectedRemote = null;
        }
        if (frameIndex > 0) {
          fs.writeFileSync(path.join(sessionDir, 'timestamps.csv'), tsRows.join('\n'), 'utf8');
          this.writeSessionMeta(sessionDir, {
            id: sessionId,
            created: new Date().toISOString(),
            source: 'iphone_tcp',
            total_frames: frameIndex,
            rgb_width: rgbW,
            rgb_height: rgbH,
            depth_width: depthW,
            depth_height: depthH,
            depth_format: 'Float32',
            depth_unit: 'meters',
            rgb_format: 'BGRA_uint8',
            dirPath: sessionDir,
          });
        }
      };

      socket.on('close', finish);
      socket.on('error', finish);
    });

    return new Promise((resolve) => {
      let settled = false;
      srv.on('error', (err: NodeJS.ErrnoException) => {
        if (err.code === 'EADDRINUSE') {
          this.lastError = `Port ${port} jest już zajęty (prawdopodobnie działa samodzielny skrypt depth_receiver.mjs).`;
        } else {
          this.lastError = err.message;
        }
        this.isListening = false;
        if (!settled) {
          settled = true;
          resolve({ ok: false, listening: false, port, error: this.lastError });
        }
      });

      srv.listen(port, '0.0.0.0', () => {
        this.isListening = true;
        this.lastError = null;
        this.server = srv;
        if (!settled) {
          settled = true;
          resolve({ ok: true, listening: true, port });
        }
      });
    });
  }

  stopServer() {
    if (this.server) {
      try {
        this.server.close();
      } catch {}
      this.server = null;
    }
    this.isListening = false;
    this.connectedRemote = null;
    return { ok: true, listening: false };
  }

  private writeSessionMeta(sessionDir: string, meta: DepthSessionMeta) {
    const clean = { ...meta };
    fs.writeFileSync(path.join(sessionDir, 'session.json'), JSON.stringify(clean, null, 2), 'utf8');
  }

  /**
   * Generuje realistyczną próbę skanu TrueDepth 3D twarzy (Float32 w metrach + BGRA) na Macu,
   * żeby można było od razu przetestować zapis, analizę milimetrową i chmurę punktów 3D bez podłączonego iPhone'a!
   */
  generateSimulatedFaceSession(patientTag = 'Próba diagnostyczna 3D'): DepthSessionMeta {
    ensureScansRoot();
    const sessionId = `proba_3d_${new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)}`;
    const sessionDir = path.join(SCANS_ROOT, sessionId);
    fs.mkdirSync(path.join(sessionDir, 'rgb'), { recursive: true });
    fs.mkdirSync(path.join(sessionDir, 'depth'), { recursive: true });

    const W = 240;
    const H = 320;
    const depthBuf = Buffer.alloc(W * H * 4);
    const rgbBuf = Buffer.alloc(W * H * 4);

    for (let y = 0; y < H; y++) {
      const ny = (y / (H - 1)) * 2 - 1; // -1 (top) .. +1 (bottom)
      for (let x = 0; x < W; x++) {
        const nx = (x / (W - 1)) * 2 - 1; // -1 (left) .. +1 (right)
        const off = (y * W + x) * 4;

        // Oval head mask
        const headR2 = (nx * nx) / (0.62 * 0.62) + ((ny - 0.02) * (ny - 0.02)) / (0.80 * 0.80);
        if (headR2 > 1.0) {
          depthBuf.writeFloatLE(0, off);
          rgbBuf[off] = 18;
          rgbBuf[off + 1] = 15;
          rgbBuf[off + 2] = 14;
          rgbBuf[off + 3] = 255;
          continue;
        }

        // Base craniofacial ellipsoid dome (~0.42m at periphery -> ~0.35m front plane)
        const dome = Math.sqrt(Math.max(0, 1 - headR2)) * 0.072;

        // Anatomical facial landmarks in meters (TrueDepth scale):
        // 1. Nose bridge & tip protrusion (+24mm)
        const nose =
          0.024 * Math.exp(-((nx * nx) / 0.011 + ((ny - 0.05) * (ny - 0.05)) / 0.042)) +
          0.008 * Math.exp(-((nx * nx) / 0.018 + ((ny - 0.14) * (ny - 0.14)) / 0.008));

        // 2. Eye sockets (orbital concavity -11mm)
        const leftEye = -0.011 * Math.exp(-(((nx + 0.22) ** 2) / 0.016 + ((ny + 0.14) ** 2) / 0.007));
        const rightEye = -0.011 * Math.exp(-(((nx - 0.22) ** 2) / 0.016 + ((ny + 0.14) ** 2) / 0.007));

        // 3. Tear-trough micro-groove (dolina łez, -3.5mm)
        const tearL = -0.0035 * Math.exp(-(((nx + 0.18) ** 2) / 0.014 + ((ny + 0.04) ** 2) / 0.0025));
        const tearR = -0.0035 * Math.exp(-(((nx - 0.18) ** 2) / 0.014 + ((ny + 0.04) ** 2) / 0.0025));

        // 4. Zygomatic / cheekbone fullness (+11mm)
        const cheekL = 0.011 * Math.exp(-(((nx + 0.30) ** 2) / 0.026 + ((ny - 0.08) ** 2) / 0.025));
        const cheekR = 0.011 * Math.exp(-(((nx - 0.30) ** 2) / 0.026 + ((ny - 0.08) ** 2) / 0.025));

        // 5. Lips & chin (+9mm / +10mm)
        const lips =
          0.009 * Math.exp(-((nx * nx) / 0.028 + ((ny - 0.34) * (ny - 0.34)) / 0.0045)) -
          0.003 * Math.exp(-((nx * nx) / 0.022 + ((ny - 0.35) * (ny - 0.35)) / 0.0007));
        const chin = 0.010 * Math.exp(-((nx * nx) / 0.032 + ((ny - 0.56) * (ny - 0.56)) / 0.022));

        const zMeters = 0.43 - (dome + nose + leftEye + rightEye + tearL + tearR + cheekL + cheekR + lips + chin);
        depthBuf.writeFloatLE(zMeters, off);

        // Synthetic natural skin shading (BGRA) modulated by surface depth + soft lighting
        const light = Math.max(0.42, Math.min(1.12, 0.72 + (0.40 - zMeters) * 4.5 - nx * 0.12 - ny * 0.08));
        const isLip = Math.exp(-((nx * nx) / 0.024 + ((ny - 0.34) * (ny - 0.34)) / 0.0038)) > 0.52;
        const isBrow =
          Math.exp(-(((Math.abs(nx) - 0.22) ** 2) / 0.018 + ((ny + 0.26) ** 2) / 0.0014)) > 0.55;
        let r = 224 * light, g = 186 * light, b = 164 * light;
        if (isLip) {
          r = 198 * light; g = 122 * light; b = 126 * light;
        } else if (isBrow) {
          r = 92 * light; g = 74 * light; b = 66 * light;
        }
        rgbBuf[off] = Math.min(255, Math.max(0, Math.round(b)));
        rgbBuf[off + 1] = Math.min(255, Math.max(0, Math.round(g)));
        rgbBuf[off + 2] = Math.min(255, Math.max(0, Math.round(r)));
        rgbBuf[off + 3] = 255;
      }
    }

    fs.writeFileSync(path.join(sessionDir, 'rgb', '000000.raw'), rgbBuf);
    fs.writeFileSync(path.join(sessionDir, 'depth', '000000.raw'), depthBuf);
    fs.writeFileSync(path.join(sessionDir, 'timestamps.csv'), 'frame,timestamp_s\n0,0.000\n', 'utf8');
    fs.writeFileSync(
      path.join(sessionDir, 'calibration.json'),
      JSON.stringify(
        {
          intrinsic_matrix: [
            [220.8, 0, 120.0],
            [0, 220.8, 160.0],
            [0, 0, 1],
          ],
          reference_dimensions: [W, H],
          pixel_size: 0.00112,
          lens_distortion_center: [120.0, 160.0],
        },
        null,
        2
      ),
      'utf8'
    );

    const meta: DepthSessionMeta = {
      id: sessionId,
      created: new Date().toISOString(),
      source: 'simulated_test',
      patientTag,
      total_frames: 1,
      rgb_width: W,
      rgb_height: H,
      depth_width: W,
      depth_height: H,
      depth_format: 'Float32',
      depth_unit: 'meters',
      rgb_format: 'BGRA_uint8',
      dirPath: sessionDir,
    };
    this.writeSessionMeta(sessionDir, meta);
    this.latestFrame = {
      sessionId,
      frameIndex: 0,
      timestamp: 0,
      rgbW: W,
      rgbH: H,
      depthW: W,
      depthH: H,
      rgbBuf,
      depthBuf,
      receivedAt: Date.now(),
    };
    return meta;
  }

  listSessions(): DepthSessionMeta[] {
    ensureScansRoot();
    const entries = fs.readdirSync(SCANS_ROOT, { withFileTypes: true });
    const list: DepthSessionMeta[] = [];
    for (const ent of entries) {
      if (!ent.isDirectory()) continue;
      const dirPath = path.join(SCANS_ROOT, ent.name);
      const metaFile = path.join(dirPath, 'session.json');
      if (fs.existsSync(metaFile)) {
        try {
          const parsed = JSON.parse(fs.readFileSync(metaFile, 'utf8'));
          list.push({
            id: ent.name,
            created: parsed.created || new Date().toISOString(),
            source: parsed.source || 'iphone_tcp',
            patientTag: parsed.patientTag,
            total_frames: Number(parsed.total_frames || 0),
            rgb_width: Number(parsed.rgb_width || 0),
            rgb_height: Number(parsed.rgb_height || 0),
            depth_width: Number(parsed.depth_width || 0),
            depth_height: Number(parsed.depth_height || 0),
            depth_format: parsed.depth_format || 'Float32',
            depth_unit: parsed.depth_unit || 'meters',
            rgb_format: parsed.rgb_format || 'BGRA_uint8',
            dirPath,
          });
        } catch {}
      }
    }
    return list.sort((a, b) => b.created.localeCompare(a.created));
  }

  loadSessionFrame(sessionId: string, frameIndex = 0): LiveFrameSnapshot | null {
    if (sessionId === 'live' && this.latestFrame) {
      return this.latestFrame;
    }
    const safeId = sessionId.replace(/[^a-zA-Z0-9._-]/g, '');
    const sessionDir = path.join(SCANS_ROOT, safeId);
    const metaFile = path.join(sessionDir, 'session.json');
    if (!fs.existsSync(metaFile)) return null;

    const meta = JSON.parse(fs.readFileSync(metaFile, 'utf8')) as DepthSessionMeta;
    const idStr = String(Math.max(0, frameIndex)).padStart(6, '0');
    const rgbFile = path.join(sessionDir, 'rgb', `${idStr}.raw`);
    const depthFile = path.join(sessionDir, 'depth', `${idStr}.raw`);
    if (!fs.existsSync(depthFile)) return null;

    const depthBuf = fs.readFileSync(depthFile);
    const rgbBuf = fs.existsSync(rgbFile) ? fs.readFileSync(rgbFile) : Buffer.alloc(0);

    return {
      sessionId: safeId,
      frameIndex,
      timestamp: frameIndex / 30,
      rgbW: Number(meta.rgb_width || 240),
      rgbH: Number(meta.rgb_height || 320),
      depthW: Number(meta.depth_width || 240),
      depthH: Number(meta.depth_height || 320),
      rgbBuf,
      depthBuf,
      receivedAt: Date.now(),
    };
  }

  deleteSession(sessionId: string): boolean {
    const safeId = sessionId.replace(/[^a-zA-Z0-9._-]/g, '');
    const target = path.join(SCANS_ROOT, safeId);
    if (fs.existsSync(target)) {
      fs.rmSync(target, { recursive: true, force: true });
      return true;
    }
    return false;
  }

  getStatus() {
    const now = Date.now();
    this.recentTimestamps = this.recentTimestamps.filter((t) => now - t <= 1000);
    return {
      listening: this.isListening,
      port: this.port,
      macIPs: getLocalMacIPs(),
      connectedRemote: this.connectedRemote,
      activeSessionId: this.activeSessionId,
      liveFps: this.recentTimestamps.length,
      hasLiveFrame: Boolean(this.latestFrame),
      latestFrameMeta: this.latestFrame
        ? {
            sessionId: this.latestFrame.sessionId,
            frameIndex: this.latestFrame.frameIndex,
            rgbW: this.latestFrame.rgbW,
            rgbH: this.latestFrame.rgbH,
            depthW: this.latestFrame.depthW,
            depthH: this.latestFrame.depthH,
            receivedAt: this.latestFrame.receivedAt,
          }
        : null,
      lastError: this.lastError,
      savedSessions: this.listSessions(),
      scansDir: SCANS_ROOT,
    };
  }
}

const g = globalThis as unknown as { __bmDepthSenderHub?: DepthSenderHub };
export function getDepthSenderHub(): DepthSenderHub {
  if (!g.__bmDepthSenderHub) {
    g.__bmDepthSenderHub = new DepthSenderHub();
  }
  return g.__bmDepthSenderHub;
}
