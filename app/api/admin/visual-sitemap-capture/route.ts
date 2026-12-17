import { NextResponse } from 'next/server';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import fs from 'node:fs/promises';
import { denyUnauthorized } from '@/lib/authGuard';

const execFileAsync = promisify(execFile);

export async function GET() {
  const denied = await denyUnauthorized('ADMIN');
  if (denied) return denied;

  try {
    const manifestPath = path.resolve(process.cwd(), 'public/visual-sitemap-captures/manifest.json');
    const raw = await fs.readFile(manifestPath, 'utf8');
    return NextResponse.json(JSON.parse(raw));
  } catch {
    return NextResponse.json({ capturedAt: null, screens: {} });
  }
}

export async function POST() {
  const denied = await denyUnauthorized('ADMIN');
  if (denied) return denied;

  if (process.env.VERCEL) {
    return NextResponse.json(
      { error: 'Odświeżanie zrzutów headless Chrome jest dostępne w trybie lokalnym.' },
      { status: 400 }
    );
  }

  try {
    const scriptPath = path.resolve(process.cwd(), 'scripts/capture-visual-sitemap.mjs');
    await execFileAsync(process.execPath, [scriptPath], {
      cwd: process.cwd(),
      timeout: 120000,
      env: { ...process.env, SITEMAP_BASE_URL: 'http://127.0.0.1:3000' },
    });
    const manifestPath = path.resolve(process.cwd(), 'public/visual-sitemap-captures/manifest.json');
    const raw = await fs.readFile(manifestPath, 'utf8');
    return NextResponse.json({ ok: true, manifest: JSON.parse(raw) });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Błąd przechwytywania zrzutów.' },
      { status: 500 }
    );
  }
}
