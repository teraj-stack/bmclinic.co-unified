#!/usr/bin/env node
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const OLLAMA_DIR = path.join(os.homedir(), '.ollama', 'models');
const BLOBS_DIR = path.join(OLLAMA_DIR, 'blobs');
const MANIFESTS_DIR = path.join(OLLAMA_DIR, 'manifests', 'registry.ollama.ai', 'library');
fs.mkdirSync(BLOBS_DIR, { recursive: true });

function runCurlBuffer(args) {
  return new Promise((resolve, reject) => {
    const proc = spawn('/usr/bin/curl', ['-fsSL', '--retry', '5', '--retry-delay', '2', ...args], {
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    const chunks = [];
    const errChunks = [];
    proc.stdout.on('data', (d) => chunks.push(d));
    proc.stderr.on('data', (d) => errChunks.push(d));
    proc.on('close', (code) => {
      if (code === 0) resolve(Buffer.concat(chunks));
      else reject(new Error(`curl exited ${code}: ${Buffer.concat(errChunks).toString()}`));
    });
  });
}

function downloadRangeToFile(url, fd, start, end, onBytes) {
  return new Promise((resolve, reject) => {
    const proc = spawn(
      '/usr/bin/curl',
      ['-fsSL', '--speed-time', '20', '--speed-limit', '8192', '--retry', '12', '--retry-delay', '2', '-r', `${start}-${end}`, url],
      { stdio: ['ignore', 'pipe', 'pipe'] }
    );
    let pos = start;
    const errChunks = [];
    proc.stdout.on('data', (chunk) => {
      fs.writeSync(fd, chunk, 0, chunk.length, pos);
      pos += chunk.length;
      if (onBytes) onBytes(chunk.length);
    });
    proc.stderr.on('data', (d) => errChunks.push(d));
    proc.on('close', (code) => {
      const expected = end - start + 1;
      const got = pos - start;
      if (code === 0 && got === expected) resolve();
      else reject(new Error(`Range ${start}-${end} failed (code=${code}, got=${got}/${expected}): ${Buffer.concat(errChunks).toString()}`));
    });
  });
}

async function sha256File(filePath) {
  return new Promise((resolve, reject) => {
    const hash = crypto.createHash('sha256');
    const s = fs.createReadStream(filePath, { highWaterMark: 4 * 1024 * 1024 });
    s.on('data', (d) => hash.update(d));
    s.on('end', () => resolve(hash.digest('hex')));
    s.on('error', reject);
  });
}

function findResumeOffsetInPart(fd, partStart, partEnd) {
  // Scan backwards from partEnd in 64KB blocks to find last written non-zero byte, then step back 256KB for safety
  const step = 65536;
  const buf = Buffer.alloc(step);
  let cursor = partEnd;
  while (cursor > partStart) {
    const readStart = Math.max(partStart, cursor - step);
    const len = cursor - readStart;
    fs.readSync(fd, buf, 0, len, readStart);
    for (let i = len - 1; i >= 0; i--) {
      if (buf[i] !== 0) {
        const lastNonZero = readStart + i;
        return Math.max(partStart, lastNonZero - 262144);
      }
    }
    cursor = readStart;
  }
  return partStart;
}

async function ensureBlob(modelName, digest, totalSize) {
  const hex = digest.replace('sha256:', '');
  const finalPath = path.join(BLOBS_DIR, `sha256-${hex}`);
  if (fs.existsSync(finalPath) && fs.statSync(finalPath).size === totalSize) {
    console.log(`[OK] Blob ${hex.slice(0, 12)} already complete (${(totalSize / 1e6).toFixed(1)} MB)`);
    return;
  }

  const blobUrl = `https://registry.ollama.ai/v2/library/${modelName}/blobs/${digest}`;

  // Small blobs (< 5 MB): fetch directly in memory
  if (totalSize < 5 * 1024 * 1024) {
    const data = await runCurlBuffer([blobUrl]);
    const actual = crypto.createHash('sha256').update(data).digest('hex');
    if (actual !== hex) throw new Error(`Digest mismatch for small blob ${hex}: got ${actual}`);
    fs.writeFileSync(finalPath, data);
    console.log(`[OK] Downloaded metadata blob ${hex.slice(0, 12)} (${totalSize} B)`);
    return;
  }

  const partialPath = `${finalPath}-partial`;
  const N = 16;
  const partSize = Math.floor(totalSize / N);
  const ranges = [];

  // Check if an interrupted Ollama 16-part partial file exists
  const hasExistingPartial = fs.existsSync(partialPath) && fs.statSync(partialPath).size === totalSize;
  const fd = fs.openSync(partialPath, hasExistingPartial ? 'r+' : 'w+');
  if (!hasExistingPartial) {
    fs.ftruncateSync(fd, totalSize);
  }

  let alreadyBytes = 0;
  for (let i = 0; i < N; i++) {
    const pStart = i * partSize;
    const pEnd = i === N - 1 ? totalSize - 1 : (i + 1) * partSize - 1;
    const markerPath = `${partialPath}-${i}`;
    if (hasExistingPartial && !fs.existsSync(markerPath)) {
      // Ollama deleted marker => this part finished cleanly before crash!
      alreadyBytes += pEnd - pStart + 1;
    } else if (hasExistingPartial && fs.existsSync(markerPath)) {
      const resumeAt = findResumeOffsetInPart(fd, pStart, pEnd + 1);
      alreadyBytes += resumeAt - pStart;
      ranges.push([resumeAt, pEnd, i]);
    } else {
      fs.writeFileSync(markerPath, '');
      ranges.push([pStart, pEnd, i]);
    }
  }

  console.log(
    `[PULL] ${modelName} (${hex.slice(0, 12)}): resuming from ${((alreadyBytes / totalSize) * 100).toFixed(1)}% ` +
      `(${(alreadyBytes / 1e9).toFixed(2)} / ${(totalSize / 1e9).toFixed(2)} GB, ${ranges.length} range(s) left)`
  );

  let downloadedNow = 0;
  let lastLog = Date.now();
  const t0 = Date.now();

  const concurrency = 4;
  let idx = 0;
  async function worker() {
    while (idx < ranges.length) {
      const [rStart, rEnd, partIdx] = ranges[idx++];
      let curStart = rStart;
      for (let attempt = 1; attempt <= 8; attempt++) {
        try {
          await downloadRangeToFile(blobUrl, fd, curStart, rEnd, (n) => {
            curStart += n;
        downloadedNow += n;
        const now = Date.now();
        if (now - lastLog >= 4000) {
          lastLog = now;
          const done = alreadyBytes + downloadedNow;
          const pct = ((done / totalSize) * 100).toFixed(1);
          const mbps = (downloadedNow / 1e6 / ((now - t0) / 1000)).toFixed(2);
          console.log(`[PROGRESS] ${modelName}: ${pct}% (${(done / 1e9).toFixed(2)} / ${(totalSize / 1e9).toFixed(2)} GB) @ ${mbps} MB/s`);
        }
      });
          break;
        } catch (err) {
          console.log(`[RETRY ${attempt}/8] part ${partIdx} from ${curStart}: ${err.message.slice(0, 80)}`);
          if (attempt === 8) throw err;
        }
      }
      const markerPath = `${partialPath}-${partIdx}`;
      if (fs.existsSync(markerPath)) fs.unlinkSync(markerPath);
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, ranges.length) }, () => worker()));
  fs.closeSync(fd);

  console.log(`[VERIFY] Computing SHA-256 for ${modelName} (${(totalSize / 1e9).toFixed(2)} GB)...`);
  let actualHex = await sha256File(partialPath);
  if (actualHex !== hex) {
    console.log(`[WARN] Partial resume digest mismatch (${actualHex.slice(0, 12)} != ${hex.slice(0, 12)}); re-verifying parts cleanly...`);
    fs.unlinkSync(partialPath);
    return ensureBlob(modelName, digest, totalSize);
  }

  // Remove any leftover -partial-* markers and atomically promote blob
  for (const f of fs.readdirSync(BLOBS_DIR)) {
    if (f.startsWith(`sha256-${hex}-partial-`)) {
      try { fs.unlinkSync(path.join(BLOBS_DIR, f)); } catch {}
    }
  }
  fs.renameSync(partialPath, finalPath);
  console.log(`[DONE] Verified & installed blob sha256-${hex.slice(0, 12)}!`);
}

async function pullModel(spec) {
  const [name, tag] = spec.split(':');
  console.log(`\n=== Pulling ${name}:${tag} ===`);
  const manifestUrl = `https://registry.ollama.ai/v2/library/${name}/manifests/${tag}`;
  const manifestRaw = await runCurlBuffer([
    '-H',
    'Accept: application/vnd.docker.distribution.manifest.v2+json',
    manifestUrl,
  ]);
  const manifest = JSON.parse(manifestRaw.toString('utf8'));

  await ensureBlob(name, manifest.config.digest, manifest.config.size);
  for (const layer of manifest.layers) {
    await ensureBlob(name, layer.digest, layer.size);
  }

  const destDir = path.join(MANIFESTS_DIR, name);
  fs.mkdirSync(destDir, { recursive: true });
  fs.writeFileSync(path.join(destDir, tag), manifestRaw);
  console.log(`=== Registered manifest ${name}:${tag} ===`);
}

(async () => {
  await pullModel('qwen2.5-coder:7b');
  await pullModel('llama3.1:8b');
  console.log('\n=== ALL MODELS READY ===');
})();
