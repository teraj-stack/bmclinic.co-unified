#!/usr/bin/env node
/**
 * Captures sharp 2x Retina (2560px wide WebP) full-page screenshots of the real running
 * bmclinic.co pages for the Admin Visual Sitemap Figma Canvas (/admin/visual-sitemap).
 * Uses local headless Chrome DevTools Protocol (CDP) with zero external dependencies.
 */

import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';

const BASE_URL = process.env.SITEMAP_BASE_URL || 'http://127.0.0.1:3000';
const OUT_DIR = path.resolve(process.cwd(), 'public/visual-sitemap-captures');
const VIEWPORT_WIDTH = 1280;
const DEVICE_SCALE_FACTOR = 2; // 2x Retina -> 2560px native width for razor-sharp typography
const MAX_CAPTURE_HEIGHT = 4800;

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Google Chrome Dev.app/Contents/MacOS/Google Chrome Dev',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
].filter(Boolean);

export const CAPTURE_SCREENS = [
  // Główne & Specjalizacje (12)
  { id: 'live-home', url: '/', label: 'bmclinic.co (Home)' },
  { id: 'live-prokto', url: '/proktologia', label: '/proktologia' },
  { id: 'live-flebo', url: '/flebologia', label: '/flebologia' },
  { id: 'live-chirurgia', url: '/uslugi/chirurgia-ogolna', label: '/uslugi/chirurgia-ogolna' },
  { id: 'live-estetyka', url: '/medycyna-estetyczna', label: '/medycyna-estetyczna' },
  { id: 'live-strefa', url: '/strefa-pacjenta', label: '/strefa-pacjenta' },
  { id: 'live-calmheal', url: '/prowadzenie-gojenia', label: '/prowadzenie-gojenia' },
  { id: 'live-rezerwacja', url: '/rezerwacja', label: '/rezerwacja' },
  { id: 'live-cennik', url: '/cennik', label: '/cennik' },
  { id: 'live-lekarze', url: '/lekarze', label: '/lekarze' },
  { id: 'live-faq', url: '/faq', label: '/faq' },
  { id: 'live-kontakt', url: '/kontakt', label: '/kontakt' },

  // Rezerwacje, Sklepy, Blogi & Narzędzia (12)
  { id: 'rez-prokto', url: '/rezerwacja/proktologia', label: '/rezerwacja/proktologia' },
  { id: 'rez-flebo', url: '/rezerwacja/flebologia', label: '/rezerwacja/flebologia' },
  { id: 'rez-chirurgia', url: '/rezerwacja/chirurgia-ogolna', label: '/rezerwacja/chirurgia-ogolna' },
  { id: 'rez-estetyka', url: '/rezerwacja/medycyna-estetyczna', label: '/rezerwacja/medycyna-estetyczna' },
  { id: 'blog-prokto', url: '/blog/proktologia', label: '/blog/proktologia' },
  { id: 'blog-flebo', url: '/blog/flebologia', label: '/blog/flebologia' },
  { id: 'blog-chirurgia', url: '/blog/chirurgia-ogolna', label: '/blog/chirurgia-ogolna' },
  { id: 'blog-estetyka', url: '/blog/medycyna-estetyczna', label: '/blog/medycyna-estetyczna' },
  { id: 'live-dziennik', url: '/proktologia/dziennik-objawow', label: '/proktologia/dziennik-objawow' },
  { id: 'live-objawy', url: '/proktologia/objawy', label: '/proktologia/objawy' },
  { id: 'live-pilne', url: '/proktologia/pilne-objawy', label: '/proktologia/pilne-objawy' },
  { id: 'live-chirurgia-zabieg', url: '/chirurgia/wrastajacy-paznokiec', label: '/chirurgia/wrastajacy-paznokiec' },

  // Landing Pages & Klinika (8)
  { id: 'lp-prokto', url: '/lp/proktologia', label: '/lp/proktologia' },
  { id: 'lp-flebo', url: '/lp/flebologia', label: '/lp/flebologia' },
  { id: 'lp-chirurgia', url: '/lp/chirurgia-ogolna', label: '/lp/chirurgia-ogolna' },
  { id: 'lp-estetyka', url: '/lp/medycyna-estetyczna', label: '/lp/medycyna-estetyczna' },
  { id: 'live-klinika', url: '/klinika', label: '/klinika' },
  { id: 'live-ewizyty', url: '/e-wizyty', label: '/e-wizyty' },
  { id: 'live-blog', url: '/blog', label: '/blog' },
  { id: 'live-technologie', url: '/technologie', label: '/technologie' },
];

async function findChrome() {
  for (const candidate of CHROME_CANDIDATES) {
    try {
      await fs.access(candidate);
      return candidate;
    } catch {}
  }
  throw new Error('No Chrome/Chromium binary found on this machine.');
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
    this.ws.addEventListener('message', (evt) => {
      const msg = JSON.parse(String(evt.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
      } else if (msg.method && this.listeners.has(msg.method)) {
        for (const fn of this.listeners.get(msg.method)) fn(msg.params);
      }
    });
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.nextId++;
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  once(method, timeoutMs = 15000) {
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        off();
        resolve(null);
      }, timeoutMs);
      const handler = (params) => {
        clearTimeout(timer);
        off();
        resolve(params);
      };
      const off = () => {
        const set = this.listeners.get(method);
        if (set) set.delete(handler);
      };
      if (!this.listeners.has(method)) this.listeners.set(method, new Set());
      this.listeners.get(method).add(handler);
    });
  }

  close() {
    try {
      this.ws.close();
    } catch {}
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function captureAll() {
  const chromeBin = await findChrome();
  await fs.mkdir(OUT_DIR, { recursive: true });
  const userDataDir = await fs.mkdtemp(path.join(os.tmpdir(), 'bm-sitemap-chrome-'));
  const port = 19222 + Math.floor(Math.random() * 500);

  const chrome = spawn(
    chromeBin,
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--hide-scrollbars',
      `--force-device-scale-factor=${DEVICE_SCALE_FACTOR}`,
      '--font-render-hinting=none',
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${userDataDir}`,
      `--window-size=${VIEWPORT_WIDTH},900`,
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  let client;
  try {
    let targetWsUrl = null;
    for (let i = 0; i < 40; i++) {
      try {
        const res = await fetch(`http://127.0.0.1:${port}/json/list`);
        const pages = await res.json();
        const page = pages.find((p) => p.type === 'page' && p.webSocketDebuggerUrl);
        if (page) {
          targetWsUrl = page.webSocketDebuggerUrl;
          break;
        }
      } catch {}
      await sleep(150);
    }
    if (!targetWsUrl) throw new Error('Timed out waiting for headless Chrome DevTools endpoint');

    client = new CDPClient(targetWsUrl);
    await client.ready;
    await client.send('Page.enable');
    await client.send('Runtime.enable');
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: VIEWPORT_WIDTH,
      height: 900,
      deviceScaleFactor: DEVICE_SCALE_FACTOR,
      mobile: false,
    });

    const manifest = {
      capturedAt: new Date().toISOString(),
      baseUrl: BASE_URL,
      dpr: DEVICE_SCALE_FACTOR,
      format: 'webp',
      screens: {},
    };

    const validFiles = new Set(['manifest.json']);

    for (const screen of CAPTURE_SCREENS) {
      const fullUrl = `${BASE_URL}${screen.url}`;
      const loadWait = client.once('Page.loadEventFired', 15000);
      await client.send('Page.navigate', { url: fullUrl });
      await loadWait;
      // Let React hydrate, web fonts settle, and hero images/posters decode
      await sleep(1000);

      const evalRes = await client.send('Runtime.evaluate', {
        awaitPromise: true,
        returnByValue: true,
        expression: `(async () => {
          try { if (document.fonts && document.fonts.ready) await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2000))]); } catch {}
          // Force lazy images visible in capture to load eagerly
          const imgs = Array.from(document.querySelectorAll('img'));
          for (const img of imgs) {
            if (img.loading === 'lazy') img.loading = 'eager';
          }
          await Promise.race([
            Promise.all(imgs.map((img) => img.complete ? Promise.resolve() : new Promise((res) => { img.onload = res; img.onerror = res; }))),
            new Promise((r) => setTimeout(r, 1500))
          ]);

          let st = document.getElementById('bm-sitemap-cap-style');
          if (!st) {
            st = document.createElement('style');
            st.id = 'bm-sitemap-cap-style';
            st.textContent = '#bmHapticWidget, #bm-unified-dock, [data-live-editor-toolbar] { display: none !important; } * { -webkit-font-smoothing: antialiased !important; }';
            document.head.appendChild(st);
          }
          for (const el of document.querySelectorAll('div.fixed')) {
            const txt = (el.textContent || '');
            if (txt.includes('Edytuj tekst na żywo') || txt.includes('Plastik ABS')) {
              el.style.display = 'none';
            }
          }
          window.scrollTo(0, 0);
          const h = Math.max(
            document.body ? document.body.scrollHeight : 0,
            document.documentElement ? document.documentElement.scrollHeight : 0,
            900
          );
          return Math.min(h, ${MAX_CAPTURE_HEIGHT});
        })()`,
      });

      const height = Number(evalRes?.result?.value) || 2400;

      const shot = await client.send('Page.captureScreenshot', {
        format: 'webp',
        quality: 94,
        fromSurface: true,
        captureBeyondViewport: true,
        clip: {
          x: 0,
          y: 0,
          width: VIEWPORT_WIDTH,
          height,
          scale: 1,
        },
      });

      const filename = `${screen.id}.webp`;
      validFiles.add(filename);
      const buf = Buffer.from(shot.data, 'base64');
      await fs.writeFile(path.join(OUT_DIR, filename), buf);
      manifest.screens[screen.id] = {
        id: screen.id,
        url: screen.url,
        src: `/visual-sitemap-captures/${filename}`,
        width: VIEWPORT_WIDTH,
        height,
        dpr: DEVICE_SCALE_FACTOR,
      };
      console.log(`Captured ${screen.url.padEnd(32)} -> ${filename} (${VIEWPORT_WIDTH * DEVICE_SCALE_FACTOR}x${height * DEVICE_SCALE_FACTOR}, ${Math.round(buf.length / 1024)} KB)`);
    }

    // Remove obsolete/old .jpg captures so directory stays lean and fresh
    const existing = await fs.readdir(OUT_DIR);
    for (const file of existing) {
      if (!validFiles.has(file) && (file.endsWith('.jpg') || file.endsWith('.png') || file.endsWith('.webp'))) {
        await fs.unlink(path.join(OUT_DIR, file)).catch(() => {});
      }
    }

    await fs.writeFile(
      path.join(OUT_DIR, 'manifest.json'),
      JSON.stringify(manifest, null, 2),
      'utf8'
    );
    console.log(`Done! Saved ${Object.keys(manifest.screens).length} crisp 2x Retina bmclinic.co captures.`);
  } finally {
    client?.close();
    chrome.kill('SIGKILL');
    await fs.rm(userDataDir, { recursive: true, force: true }).catch(() => {});
  }
}

captureAll().catch((err) => {
  console.error('Capture failed:', err);
  process.exit(1);
});
