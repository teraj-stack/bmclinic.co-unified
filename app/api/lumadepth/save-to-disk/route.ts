import { denyUnauthorized } from '@/lib/authGuard';
import { NextRequest, NextResponse } from 'next/server';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const CORS_HEADERS = {
  'Vary': 'Origin',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, X-File-Name, X-Sub-Folder',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

const ALLOWED_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.avif',
  '.glb',
  '.obj',
  '.ply',
  '.json',
]);
const MAX_DISK_SAVE_BYTES = 25 * 1024 * 1024;

export async function POST(req: NextRequest) {
  const denied = await denyUnauthorized('ADMIN');
  if (denied) return denied;
  if (process.env.VERCEL) {
    return NextResponse.json(
      { ok: false, error: 'Zapis lokalny na dysku jest dostępny wyłącznie w trybie lokalnym.' },
      { status: 400, headers: CORS_HEADERS }
    );
  }
  try {
    const contentType = (req.headers.get('content-type') || '').toLowerCase();
    let rawName = '';
    let subFolder = '';
    let fileBuffer: Buffer;

    if (contentType.includes('application/octet-stream') || req.headers.get('x-file-name')) {
      rawName = decodeURIComponent(req.headers.get('x-file-name') || `lumadepth_${Date.now()}.png`);
      subFolder = decodeURIComponent(req.headers.get('x-sub-folder') || '');
      const ab = await req.arrayBuffer();
      fileBuffer = Buffer.from(ab);
    } else {
      const body = await req.json();
      rawName = String(body.fileName || `lumadepth_${Date.now()}.png`);
      subFolder = String(body.subFolder || '');
      const base64 = String(body.base64 || '');
      if (!base64) {
        return NextResponse.json({ ok: false, error: 'Brak danych pliku' }, { status: 400, headers: CORS_HEADERS });
      }
      fileBuffer = Buffer.from(base64, 'base64');
    }

    if (!fileBuffer || fileBuffer.length === 0) {
      return NextResponse.json({ ok: false, error: 'Pusty bufor pliku' }, { status: 400, headers: CORS_HEADERS });
    }
    if (fileBuffer.length > MAX_DISK_SAVE_BYTES) {
      return NextResponse.json({ ok: false, error: 'Plik przekracza limit 25 MB' }, { status: 413, headers: CORS_HEADERS });
    }

    const safeName = path.basename(rawName).replace(/[^a-zA-Z0-9._-]/g, '_');
    const ext = path.extname(safeName).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json({ ok: false, error: 'Niedozwolone rozszerzenie pliku' }, { status: 400, headers: CORS_HEADERS });
    }
    const safeSub = subFolder.replace(/[^a-zA-Z0-9_-]/g, '');
    const exportRoot = path.join(os.homedir(), 'Documents', 'LumaDepth_Export', safeSub);
    fs.mkdirSync(exportRoot, { recursive: true });
    const targetPath = path.join(exportRoot, safeName);
    fs.writeFileSync(targetPath, fileBuffer);

    return NextResponse.json(
      {
        ok: true,
        savedPath: targetPath,
        sizeBytes: fileBuffer.length,
      },
      { headers: CORS_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Błąd zapisu na dysku twardym' },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
