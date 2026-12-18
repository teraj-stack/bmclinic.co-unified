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
  const img = sharp(rgba, { raw: { width, height, channels: 4 } });
  return (width > height ? img.rotate(90) : img).png().toBuffer();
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
    if (Number.isFinite(v) && v > 0.08 && v < 4.5) {
      if (v < minVal) minVal = v;
      if (v > maxVal) maxVal = v;
    }
  }
  if (!Number.isFinite(minVal) || maxVal <= minVal) {
    minVal = 0.25;
    maxVal = 2.5;
  }
  const range = maxVal - minVal;
  const rgba = Buffer.allocUnsafe(width * height * 4);

  for (let i = 0; i < count; i++) {
    const v = depthBuf.readFloatLE(i * 4);
    const off = i * 4;
    if (Number.isFinite(v) && v > 0.05 && v < 4.5) {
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
  const img = sharp(rgba, { raw: { width, height, channels: 4 } });
  return (width > height ? img.rotate(90) : img).png().toBuffer();
}

export function extractPointCloudFromBuffers(
  depthBuf: Buffer,
  depthW: number,
  depthH: number,
  rgbBuf: Buffer | null,
  rgbW: number,
  rgbH: number,
  step = 1
) {
  const points: Array<{ x: number; y: number; z: number; r: number; g: number; b: number }> = [];
  let minM = Number.POSITIVE_INFINITY;
  let maxM = 0;
  let validCount = 0;
  let totalSampled = 0;

  // TrueDepth / LiDAR pinhole approximation (fx ~ 0.88 * width)
  const fx = depthW * 0.88;
  const fy = depthW * 0.88;
  const cx = depthW / 2;
  const cy = depthH / 2;
  const rotatePortrait = depthW > depthH;

  for (let y = 0; y < depthH; y += step) {
    for (let x = 0; x < depthW; x += step) {
      totalSampled++;
      const idx = (y * depthW + x) * 4;
      if (idx + 4 > depthBuf.length) continue;
      const z = depthBuf.readFloatLE(idx);
      if (!Number.isFinite(z) || z < 0.08 || z > 4.5) continue;
      validCount++;
      if (z < minM) minM = z;
      if (z > maxM) maxM = z;

      const xs = ((x - cx) * z) / fx;
      const ys = ((y - cy) * z) / fy;
      const X = rotatePortrait ? -ys : xs;
      const Y = rotatePortrait ? -xs : -ys;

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

/**
 * Ultra-fast binary packed point cloud (16 bytes/point: Float32 x,y,z in mm + Uint8 r,g,b,0)
 * Supports edge-preserving 2x bilinear supersampling (up to ~307,000 points from 320x240 LiDAR).
 */
export function extractPackedPointCloudBinary(
  depthBuf: Buffer,
  depthW: number,
  depthH: number,
  rgbBuf: Buffer | null,
  rgbW: number,
  rgbH: number,
  supersample = 2
): Buffer {
  const ss = Math.max(1, Math.min(2, Math.round(supersample)));
  const outW = depthW * ss;
  const outH = depthH * ss;
  const maxPoints = outW * outH;
  const headerBytes = 32;
  const out = Buffer.allocUnsafe(headerBytes + maxPoints * 16);

  const fx = depthW * 0.88;
  const fy = depthW * 0.88;
  const cx = depthW * 0.5;
  const cy = depthH * 0.5;
  const rotatePortrait = depthW > depthH;
  const hasRgb = Boolean(rgbBuf && rgbW > 0 && rgbH > 0);
  const depthCount = Math.floor(depthBuf.length / 4);

  let minM = Number.POSITIVE_INFINITY;
  let maxM = 0;
  let count = 0;
  let writeOff = headerBytes;

  const readD = (ix: number, iy: number): number => {
    const idx = iy * depthW + ix;
    if (idx < 0 || idx >= depthCount) return 0;
    return depthBuf.readFloatLE(idx * 4);
  };

  for (let oy = 0; oy < outH; oy++) {
    const fyCoord = (oy + 0.5) / ss - 0.5;
    const y0 = Math.max(0, Math.min(depthH - 1, Math.floor(fyCoord)));
    const y1 = Math.min(depthH - 1, y0 + 1);
    const wy = Math.max(0, Math.min(1, fyCoord - y0));

    for (let ox = 0; ox < outW; ox++) {
      const fxCoord = (ox + 0.5) / ss - 0.5;
      const x0 = Math.max(0, Math.min(depthW - 1, Math.floor(fxCoord)));
      const x1 = Math.min(depthW - 1, x0 + 1);
      const wx = Math.max(0, Math.min(1, fxCoord - x0));

      let z: number;
      if (ss === 1) {
        z = readD(x0, y0);
      } else {
        const d00 = readD(x0, y0);
        const d10 = readD(x1, y0);
        const d01 = readD(x0, y1);
        const d11 = readD(x1, y1);
        if (
          !Number.isFinite(d00) || d00 < 0.08 || d00 > 4.5 ||
          !Number.isFinite(d10) || d10 < 0.08 || d10 > 4.5 ||
          !Number.isFinite(d01) || d01 < 0.08 || d01 > 4.5 ||
          !Number.isFinite(d11) || d11 < 0.08 || d11 > 4.5
        ) {
          continue;
        }
        const dMin = Math.min(d00, d10, d01, d11);
        const dMax = Math.max(d00, d10, d01, d11);
        // Reject flying edge-bridge artifacts on steep depth discontinuities
        if (dMax - dMin > 0.085) {
          z = d00;
        } else {
          const top = d00 + (d10 - d00) * wx;
          const bot = d01 + (d11 - d01) * wx;
          z = top + (bot - top) * wy;
        }
      }

      if (!Number.isFinite(z) || z < 0.08 || z > 4.5) continue;
      if (z < minM) minM = z;
      if (z > maxM) maxM = z;

      const xs = ((fxCoord - cx) * z) / fx;
      const ys = ((fyCoord - cy) * z) / fy;
      const X = (rotatePortrait ? -ys : xs) * 1000;
      const Y = (rotatePortrait ? -xs : -ys) * 1000;
      const Z = z * 1000;

      let r = 220, g = 195, b = 175;
      if (hasRgb && rgbBuf) {
        const rx = Math.min(rgbW - 1, Math.max(0, Math.floor(((ox + 0.5) / outW) * rgbW)));
        const ry = Math.min(rgbH - 1, Math.max(0, Math.floor(((oy + 0.5) / outH) * rgbH)));
        const roff = (ry * rgbW + rx) * 4;
        if (roff + 4 <= rgbBuf.length) {
          b = rgbBuf[roff];
          g = rgbBuf[roff + 1];
          r = rgbBuf[roff + 2];
        }
      }

      out.writeFloatLE(X, writeOff);
      out.writeFloatLE(Y, writeOff + 4);
      out.writeFloatLE(Z, writeOff + 8);
      out[writeOff + 12] = r;
      out[writeOff + 13] = g;
      out[writeOff + 14] = b;
      out[writeOff + 15] = 255;
      writeOff += 16;
      count++;
    }
  }

  // 32-byte header: [count, width, height, coveragePct, minMm, maxMm, reliefMm, supersample]
  const coveragePct = maxPoints > 0 ? Math.round((count / maxPoints) * 100) : 0;
  const minMm = Number.isFinite(minM) ? minM * 1000 : 0;
  const maxMm = maxM > 0 ? maxM * 1000 : 0;
  const reliefMm = Number.isFinite(minM) && maxM > minM ? (maxM - minM) * 1000 : 0;

  out.writeUInt32LE(count, 0);
  out.writeUInt32LE(outW, 4);
  out.writeUInt32LE(outH, 8);
  out.writeUInt32LE(coveragePct, 12);
  out.writeFloatLE(minMm, 16);
  out.writeFloatLE(maxMm, 20);
  out.writeFloatLE(reliefMm, 24);
  out.writeUInt32LE(ss, 28);

  return out.subarray(0, writeOff);
}

/**
 * Ultra-compact raw depth+RGB grid for 30 FPS WebGL2 triangular mesh rendering on Mac.
 * Format:
 *  - 28-byte header: [depthW(u32), depthH(u32), rotatePortrait(u32), coveragePct(u32), minMm(f32), maxMm(f32), validCount(u32)]
 *  - depthW * depthH * Uint16LE (depth in 0.1 mm units, 0 = invalid; range up to 6.55 m with 0.1 mm precision)
 *  - depthW * depthH * 3 Uint8 (R, G, B)
 * Total size for 320x240 = ~384 KB (13x smaller than expanded point cloud -> 25-30 FPS zero-lag!).
 */
export function extractDepthGridBinary(
  depthBuf: Buffer,
  depthW: number,
  depthH: number,
  rgbBuf: Buffer | null,
  rgbW: number,
  rgbH: number
): Buffer {
  const total = depthW * depthH;
  const headerBytes = 28;
  const depthSectionBytes = total * 2;
  const rgbSectionBytes = total * 3;
  const out = Buffer.allocUnsafe(headerBytes + depthSectionBytes + rgbSectionBytes);

  const depthCount = Math.floor(depthBuf.length / 4);
  const hasRgb = Boolean(rgbBuf && rgbW > 0 && rgbH > 0);
  const rotatePortrait = depthW > depthH ? 1 : 0;

  let minM = Number.POSITIVE_INFINITY;
  let maxM = 0;
  let validCount = 0;

  const rgbBaseOff = headerBytes + depthSectionBytes;

  for (let y = 0; y < depthH; y++) {
    const ry = hasRgb ? Math.min(rgbH - 1, Math.floor((y / depthH) * rgbH)) : 0;
    const rgbRow = ry * rgbW;
    const row = y * depthW;

    for (let x = 0; x < depthW; x++) {
      const idx = row + x;
      let dTenthsMm = 0;
      if (idx < depthCount) {
        const z = depthBuf.readFloatLE(idx * 4);
        if (Number.isFinite(z) && z >= 0.08 && z <= 4.5) {
          validCount++;
          if (z < minM) minM = z;
          if (z > maxM) maxM = z;
          dTenthsMm = Math.min(65535, Math.max(1, Math.round(z * 10000)));
        }
      }
      out.writeUInt16LE(dTenthsMm, headerBytes + idx * 2);

      let r = 190, g = 210, b = 225;
      if (hasRgb && rgbBuf) {
        const rx = Math.min(rgbW - 1, Math.floor((x / depthW) * rgbW));
        const roff = (rgbRow + rx) * 4;
        if (roff + 4 <= rgbBuf.length) {
          b = rgbBuf[roff];
          g = rgbBuf[roff + 1];
          r = rgbBuf[roff + 2];
        }
      }
      const cOff = rgbBaseOff + idx * 3;
      out[cOff] = r;
      out[cOff + 1] = g;
      out[cOff + 2] = b;
    }
  }

  const coveragePct = total > 0 ? Math.round((validCount / total) * 100) : 0;
  const minMm = Number.isFinite(minM) ? minM * 1000 : 0;
  const maxMm = maxM > 0 ? maxM * 1000 : 0;

  out.writeUInt32LE(depthW, 0);
  out.writeUInt32LE(depthH, 4);
  out.writeUInt32LE(rotatePortrait, 8);
  out.writeUInt32LE(coveragePct, 12);
  out.writeFloatLE(minMm, 16);
  out.writeFloatLE(maxMm, 20);
  out.writeUInt32LE(validCount, 24);

  return out;
}

export interface LiveMeshSnapshot {
  sessionId: string;
  vertexCount: number;
  indexCount: number;
  triangleCount: number;
  payload: Buffer; // [vertexCount(u32), indexCount(u32), vertices(16B each: f32 x,y,z + u8 r,g,b,a), indices(u32 each)]
  receivedAt: number;
}

class DepthSenderHub {
  private server: net.Server | null = null;
  private isListening = false;
  private port = DEFAULT_PORT;
  private connectedRemote: string | null = null;
  private latestFrame: LiveFrameSnapshot | null = null;
  private latestMesh: LiveMeshSnapshot | null = null;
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
        while (buffer.length >= 12) {
          const isFrameMagic =
            buffer[0] === 0xde &&
            buffer[1] === 0xad &&
            buffer[2] === 0xfa &&
            buffer[3] === 0xce;
          const isMeshMagic =
            buffer[0] === 0x4d && // 'M'
            buffer[1] === 0x45 && // 'E'
            buffer[2] === 0x53 && // 'S'
            buffer[3] === 0x48;   // 'H'

          if (!isFrameMagic && !isMeshMagic) {
            const nextFrame = buffer.indexOf(Buffer.from([0xde, 0xad, 0xfa, 0xce]), 1);
            const nextMesh = buffer.indexOf(Buffer.from([0x4d, 0x45, 0x53, 0x48]), 1);
            const candidates = [nextFrame, nextMesh].filter((i) => i !== -1);
            const nextIdx = candidates.length > 0 ? Math.min(...candidates) : -1;
            buffer = nextIdx !== -1 ? buffer.subarray(nextIdx) : Buffer.alloc(0);
            continue;
          }

          if (isMeshMagic) {
            if (buffer.length < 12) break;
            const vertexCount = buffer.readUInt32LE(4);
            const indexCount = buffer.readUInt32LE(8);
            // Sanity bounds (< 600k vertices, < 3M indices)
            if (vertexCount > 600000 || indexCount > 3000000) {
              buffer = buffer.subarray(4);
              continue;
            }
            const bodySize = vertexCount * 16 + indexCount * 4;
            const totalPacket = 12 + bodySize;
            if (buffer.length < totalPacket) break;

            const payload = Buffer.from(buffer.subarray(4, totalPacket));
            buffer = buffer.subarray(totalPacket);

            const now = Date.now();
            this.recentTimestamps.push(now);
            this.recentTimestamps = this.recentTimestamps.filter((t) => now - t <= 1000);

            this.latestMesh = {
              sessionId,
              vertexCount,
              indexCount,
              triangleCount: Math.floor(indexCount / 3),
              payload,
              receivedAt: now,
            };
            continue;
          }

          if (buffer.length < 28) break;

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
          // Keep live RAM buffer zero-lag; persist snapshot to disk only every 20th frame to avoid blocking event loop
          if (idx === 0 || idx % 20 === 0) {
            fs.writeFile(path.join(sessionDir, 'rgb', `${id}.raw`), rgbBuf, () => {});
            fs.writeFile(path.join(sessionDir, 'depth', `${id}.raw`), depthBuf, () => {});
            tsRows.push(`${idx},${timestamp}`);
          }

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

  getLatestMesh(): LiveMeshSnapshot | null {
    return this.latestMesh;
  }

  clearLatestMesh() {
    this.latestMesh = null;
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
      hasLiveFrame: Boolean(this.latestFrame || this.latestMesh),
      hasLiveMesh: Boolean(this.latestMesh && this.latestMesh.vertexCount > 0),
      latestMeshMeta: this.latestMesh
        ? {
            sessionId: this.latestMesh.sessionId,
            vertexCount: this.latestMesh.vertexCount,
            triangleCount: this.latestMesh.triangleCount,
            receivedAt: this.latestMesh.receivedAt,
          }
        : null,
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
