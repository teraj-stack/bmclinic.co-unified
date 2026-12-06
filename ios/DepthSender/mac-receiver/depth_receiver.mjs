import net from 'node:net';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const PORT = Number(process.env.DEPTH_PORT || 9876);
const OUT_DIR = path.resolve(process.cwd(), 'data/depth-scans');
fs.mkdirSync(OUT_DIR, { recursive: true });

function getLocalIPs() {
  const nets = os.networkInterfaces();
  const ips = [];
  for (const list of Object.values(nets)) {
    for (const iface of list || []) {
      if (iface.family === 'IPv4' && !iface.internal) ips.push(iface.address);
    }
  }
  return ips;
}

const server = net.createServer((socket) => {
  console.log(`[DepthReceiver] Połączono z iPhone: ${socket.remoteAddress}`);
  let buffer = Buffer.alloc(0);
  let frameCount = 0;
  const sessionDir = path.join(OUT_DIR, `stream_${new Date().toISOString().replace(/[:.]/g, '-')}`);
  fs.mkdirSync(path.join(sessionDir, 'rgb'), { recursive: true });
  fs.mkdirSync(path.join(sessionDir, 'depth'), { recursive: true });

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
      const rgbW = buffer.readUInt16LE(12);
      const rgbH = buffer.readUInt16LE(14);
      const rgbSize = buffer.readUInt32LE(16);
      const depthW = buffer.readUInt16LE(20);
      const depthH = buffer.readUInt16LE(22);
      const depthSize = buffer.readUInt32LE(24);
      const totalPacket = 28 + rgbSize + depthSize;

      if (buffer.length < totalPacket) break;

      const rgbBuf = buffer.subarray(28, 28 + rgbSize);
      const depthBuf = buffer.subarray(28 + rgbSize, totalPacket);
      buffer = buffer.subarray(totalPacket);

      const id = String(frameCount++).padStart(6, '0');
      fs.writeFileSync(path.join(sessionDir, 'rgb', `${id}.raw`), rgbBuf);
      fs.writeFileSync(path.join(sessionDir, 'depth', `${id}.raw`), depthBuf);

      if (frameCount % 15 === 1) {
        console.log(
          `[DepthReceiver] Klatka #${frameCount} | t=${timestamp.toFixed(3)}s | RGB ${rgbW}x${rgbH} | Depth ${depthW}x${depthH}`
        );
      }
    }
  });

  socket.on('close', () => {
    console.log(`[DepthReceiver] Rozłączono. Zapisano ${frameCount} klatek w ${sessionDir}`);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[DepthReceiver] Nasłuchiwanie strumienia TrueDepth TCP na porcie ${PORT}`);
  console.log(`[DepthReceiver] Adresy IP tego Maca dla pola IP w aplikacji DepthSender:`, getLocalIPs());
});
