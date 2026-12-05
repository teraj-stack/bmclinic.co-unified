#!/usr/bin/env node
import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';

const LOG_DIR = '/tmp/bmclinic-stack';
const PID_FILE = path.join(LOG_DIR, 'supervisor.pid');
fs.mkdirSync(LOG_DIR, { recursive: true });

const NODE_BIN_DIR = '/Users/krzysztofjarzyna/.gemini/antigravity/scratch/.node/bin';
const NODE_BIN = path.join(NODE_BIN_DIR, 'node');
const NPX_BIN = path.join(NODE_BIN_DIR, 'npx');

function buildCleanEnv() {
  const env = { ...process.env };
  for (const k of [
    'HTTP_PROXY', 'HTTPS_PROXY', 'ALL_PROXY', 'NO_PROXY',
    'http_proxy', 'https_proxy', 'all_proxy', 'no_proxy',
    'NODE_EXTRA_CA_CERTS', 'SSL_CERT_FILE', 'REQUESTS_CA_BUNDLE', 'CURL_CA_BUNDLE',
  ]) {
    delete env[k];
  }
  env.PATH = `${NODE_BIN_DIR}:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin`;
  env.NEXT_TELEMETRY_DISABLED = '1';
  return env;
}

// Stop mode
if (process.argv[2] === '--stop') {
  if (fs.existsSync(PID_FILE)) {
    try {
      const oldPid = Number(fs.readFileSync(PID_FILE, 'utf8').trim());
      if (oldPid > 1) process.kill(oldPid, 'SIGTERM');
    } catch {}
    try { fs.unlinkSync(PID_FILE); } catch {}
  }
  process.exit(0);
}

// Launcher mode: spawn detached daemon (setsid, PPID=1) and exit 0 immediately
if (process.argv[2] !== '--daemon') {
  if (fs.existsSync(PID_FILE)) {
    try {
      const oldPid = Number(fs.readFileSync(PID_FILE, 'utf8').trim());
      if (oldPid > 1) process.kill(oldPid, 'SIGTERM');
    } catch {}
    try { execSync('sleep 1'); } catch {}
  }
  const out = fs.openSync(path.join(LOG_DIR, 'supervisor.log'), 'a');
  const child = spawn(NODE_BIN, [path.resolve(process.argv[1]), '--daemon'], {
    detached: true,
    stdio: ['ignore', out, out],
    env: buildCleanEnv(),
  });
  child.unref();
  console.log(`Started detached localhost supervisor (PID ${child.pid})`);
  process.exit(0);
}

fs.writeFileSync(PID_FILE, String(process.pid));

const SERVICES = [
  {
    name: 'bmclinic-3000',
    port: 3000,
    cwd: '/Users/krzysztofjarzyna/Documents/scratch/bmclinic.co-unified',
    cmd: NPX_BIN,
    args: ['next', 'dev', '--turbopack', '-p', '3000'],
  },
  {
    name: 'studio-vault-3022',
    port: 3022,
    cwd: '/Users/krzysztofjarzyna/Documents/scratch/bmclinic-studio-vault',
    cmd: NPX_BIN,
    args: ['next', 'dev', '--turbopack', '-p', '3022'],
  },
  {
    name: 'myskincode-3030',
    port: 3030,
    cwd: '/Users/krzysztofjarzyna/.gemini/antigravity/scratch/bujok-device-buddy',
    cmd: NPX_BIN,
    args: ['vite', 'dev', '--port', '3030', '--strictPort', '--host'],
  },
  {
    name: 'myskincode-https-3443',
    port: 3443,
    cwd: '/Users/krzysztofjarzyna/.gemini/antigravity/scratch/bujok-device-buddy',
    cmd: NODE_BIN,
    args: ['scripts/mobile-https-proxy.mjs'],
  },
  {
    name: 'claude-design-3033',
    port: 3033,
    cwd: '/Users/krzysztofjarzyna/.gemini/antigravity/scratch/awesome-claude-design-preview',
    cmd: NODE_BIN,
    args: ['server.mjs'],
  },
];

const children = new Map();
let shuttingDown = false;

function isPortListening(port) {
  return new Promise((resolve) => {
    const sock = net.createConnection({ host: '127.0.0.1', port });
    sock.setTimeout(800);
    sock.once('connect', () => {
      sock.destroy();
      resolve(true);
    });
    sock.once('error', () => resolve(false));
    sock.once('timeout', () => {
      sock.destroy();
      resolve(false);
    });
  });
}

async function startService(svc) {
  if (shuttingDown || children.has(svc.name)) return;
  if (await isPortListening(svc.port)) return;

  const logFd = fs.openSync(path.join(LOG_DIR, `${svc.name}.log`), 'a');
  fs.writeSync(logFd, `\n[${new Date().toISOString()}] Starting ${svc.name} on :${svc.port}\n`);
  const proc = spawn(svc.cmd, svc.args, {
    cwd: svc.cwd,
    stdio: ['ignore', logFd, logFd],
    env: {
      ...buildCleanEnv(),
      PORT: String(svc.port),
    },
  });
  children.set(svc.name, proc);
  proc.on('exit', (code, sig) => {
    try {
      fs.writeSync(logFd, `[${new Date().toISOString()}] Exited ${svc.name} (code=${code}, sig=${sig})\n`);
      fs.closeSync(logFd);
    } catch {}
    children.delete(svc.name);
    if (!shuttingDown) {
      setTimeout(() => startService(svc), 2500);
    }
  });
}

process.on('SIGTERM', () => {
  shuttingDown = true;
  for (const proc of children.values()) {
    try { proc.kill('SIGTERM'); } catch {}
  }
  process.exit(0);
});

process.on('SIGHUP', () => {});

for (const svc of SERVICES) {
  startService(svc);
}

setInterval(() => {
  for (const svc of SERVICES) {
    if (!children.has(svc.name)) startService(svc);
  }
}, 5000);
