import { NextRequest, NextResponse } from 'next/server';
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

export const dynamic = 'force-dynamic';

const PACK_ITEMS = [
  { id: 'gojenie', label: '😊 Bezpieczne gojenie', path: '/prowadzenie-gojenia', file: 'gojenie.png' },
  { id: 'proktologia', label: '🍑 Gojenie · Proktologia', path: '/prowadzenie-gojenia?dzial=proktologia', file: 'proktologia.png' },
  { id: 'flebologia', label: '🦩 Gojenie · Flebologia', path: '/prowadzenie-gojenia?dzial=flebologia', file: 'flebologia.png' },
  { id: 'chirurgia', label: '👩‍⚕️ Pani Jadzia · Chirurgia', path: '/prowadzenie-gojenia?dzial=chirurgia', file: 'chirurgia.png' },
  { id: 'estetyka', label: '💐 Gojenie · Estetyka', path: '/prowadzenie-gojenia?dzial=medycyna-estetyczna', file: 'estetyka.png' },
  { id: 'myskincode', label: '📱 MySkinCode AI', path: '/myskincode-tool', file: 'myskincode.png' },
  { id: 'vault', label: '🏛️ Chronos Vault', path: '/vault/', file: 'vault.png' },
  { id: 'admin', label: '🔐 Admin BM Clinic', path: '/admin', file: 'admin.png' },
];

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function readTunnelOrigin(): string {
  try {
    const raw = fs.readFileSync(
      '/Users/krzysztofjarzyna/Documents/scratch/bmclinic-studio-vault/taskkill-assets/tunnels.json',
      'utf8'
    );
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed['3000'] === 'string' && parsed['3000'].startsWith('https://')) {
      return parsed['3000'].replace(/\/+$/, '');
    }
  } catch {}
  return (process.env.NEXT_PUBLIC_BASE_URL || 'https://www.bmclinic.co').replace(/\/+$/, '');
}

export async function GET(req: NextRequest) {
  const idsParam = req.nextUrl.searchParams.get('ids') || 'gojenie,proktologia,flebologia,chirurgia,estetyka,myskincode';
  const wanted = new Set(idsParam.split(',').map((s) => s.trim()).filter(Boolean));
  const selected = PACK_ITEMS.filter((item) => wanted.has(item.id));
  const items = selected.length > 0 ? selected : PACK_ITEMS.slice(0, 5);
  const baseOrigin = readTunnelOrigin();

  const payloadEntries = items
    .map((item) => {
      const pngPath = path.join(process.cwd(), 'public/phone-icons', item.file);
      const b64 = fs.existsSync(pngPath) ? fs.readFileSync(pngPath).toString('base64') : '';
      const clipUuid = randomUUID().toUpperCase();
      return `    <dict>
      <key>FullScreen</key>
      <true/>
      <key>Icon</key>
      <data>${b64}</data>
      <key>IgnoreManifestScope</key>
      <true/>
      <key>IsRemovable</key>
      <true/>
      <key>Label</key>
      <string>${escapeXml(item.label)}</string>
      <key>PayloadDescription</key>
      <string>Skrót ekranu początkowego BM Clinic: ${escapeXml(item.label)}</string>
      <key>PayloadDisplayName</key>
      <string>${escapeXml(item.label)}</string>
      <key>PayloadIdentifier</key>
      <string>net.bmclinic.webclip.${item.id}</string>
      <key>PayloadType</key>
      <string>com.apple.webClip.managed</string>
      <key>PayloadUUID</key>
      <string>${clipUuid}</string>
      <key>PayloadVersion</key>
      <integer>1</integer>
      <key>Precomposed</key>
      <true/>
      <key>URL</key>
      <string>${escapeXml(baseOrigin + item.path)}</string>
    </dict>`;
    })
    .join('\n');

  const profileUuid = randomUUID().toUpperCase();
  const mobileconfig = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>PayloadContent</key>
  <array>
${payloadEntries}
  </array>
  <key>PayloadDescription</key>
  <string>Pakiet autorskich ikon BM Clinic i aplikacji Bezpieczne gojenie (instalacja przez kabel USB Apple Configurator, AirDrop lub bezpośrednio w Safari).</string>
  <key>PayloadDisplayName</key>
  <string>BM Clinic — Pakiet Ikon na Telefon</string>
  <key>PayloadIdentifier</key>
  <string>net.bmclinic.iconpack.v1</string>
  <key>PayloadOrganization</key>
  <string>BM Clinic Warszawa</string>
  <key>PayloadRemovalDisallowed</key>
  <false/>
  <key>PayloadType</key>
  <string>Configuration</string>
  <key>PayloadUUID</key>
  <string>${profileUuid}</string>
  <key>PayloadVersion</key>
  <integer>1</integer>
</dict>
</plist>`;

  return new NextResponse(mobileconfig, {
    status: 200,
    headers: {
      'Content-Type': 'application/x-apple-aspen-config; charset=utf-8',
      'Content-Disposition': 'attachment; filename="BM-Clinic-Zestaw-Ikon.mobileconfig"',
    },
  });
}
