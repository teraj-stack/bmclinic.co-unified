import { NextResponse } from 'next/server';
import fs from 'node:fs';
import path from 'node:path';
import { getPublicationEffectivenessSnapshot } from '@/lib/publicationAnalyticsStore';
import { getHealingCareSnapshot } from '@/lib/healingCareStore';
import { getAutomationSummary } from '@/lib/patientAutomationStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  // 1. Baza 1: SEO / AEO & 44 Frazy
  const db1Snap = getPublicationEffectivenessSnapshot();
  const db1Ok = db1Snap.summary.totalKeywords >= 40;

  // 2. Baza 2: Spokojne Gojenie (4 Działy + Opieka Milenki)
  const db2Snap = getHealingCareSnapshot();
  const db2PrismaExists = fs.existsSync(path.join(process.cwd(), 'prisma/healing-care-baza2.prisma'));
  const db2Ok = db2PrismaExists && Array.isArray(db2Snap.journeys) && db2Snap.journeys.length > 0;

  // 3. Baza 3: MySkinCode CDSS & 263 Kliniczne Grafiki
  let db3Reachable = false;
  try {
    const mscRes = await fetch('http://127.0.0.1:3030/myskincode-tool', {
      signal: AbortSignal.timeout(1800),
    });
    db3Reachable = mscRes.ok;
  } catch {}
  const mscAssetsDir = '/Users/krzysztofjarzyna/.gemini/antigravity/scratch/bujok-device-buddy/public/__l5e/assets-v1';
  let mscRestoredAssets = 0;
  try {
    if (fs.existsSync(mscAssetsDir)) {
      mscRestoredAssets = fs.readdirSync(mscAssetsDir).length;
    }
  } catch {}

  // 4. AI Models Check (Local Ollama + Cloud Gemini / Vercel AI Gateway)
  let ollamaModels: string[] = [];
  let ollamaOnline = false;
  try {
    const olRes = await fetch((process.env.OLLAMA_BASE_URL || 'http://127.0.0.1:11434') + '/api/tags', {
      signal: AbortSignal.timeout(1500),
    });
    if (olRes.ok) {
      const data = await olRes.json();
      ollamaOnline = true;
      ollamaModels = Array.isArray(data.models) ? data.models.map((m: { name: string }) => m.name) : [];
    }
  } catch {}

  const cloudGeminiConfigured = Boolean(process.env.GEMINI_API_KEY);
  const cloudAiGatewayConfigured = Boolean(process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN);
  const autoEmails = getAutomationSummary();

  return NextResponse.json({
    status: 'ok',
    unifiedOrigin: 'http://localhost:3000',
    prunedModules: ['parallax-3d', 'proktologia-3d (cml-wilanow)', 'spatial-3d duplicate MediClinic Booking Express'],
    databases: {
      baza1_seo_aeo: {
        ok: db1Ok,
        totalKeywords: db1Snap.summary.totalKeywords,
        coveredKeywords: db1Snap.summary.coveredCount,
        coveragePct: db1Snap.summary.weightedCoveragePct,
        engine: 'MDX + JSON/Postgres Analytics Store',
      },
      baza2_spokojne_gojenie: {
        ok: db2Ok,
        activeJourneys: db2Snap.journeys.length,
        recentMessages: db2Snap.summary.totalCheckIns,
        prismaSchemaReady: db2PrismaExists,
        engine: 'Isolated Healing Care Store + Prisma Postgres Schema (HEALING_CARE_DATABASE_URL)',
      },
      baza3_myskincode_cdss: {
        ok: db3Reachable || Boolean(process.env.MYSKINCODE_ORIGIN),
        localServiceOnline: db3Reachable,
        restoredClinicalGraphicsCount: mscRestoredAssets,
        engine: 'Supabase Postgres + pgvector + Local Offline Asset Mirror',
      },
    },
    aiModels: {
      localOllamaOnline: ollamaOnline,
      installedLocalModels: ollamaModels,
      cloudGeminiReadyForVercel: cloudGeminiConfigured,
      vercelAiGatewayReady: cloudAiGatewayConfigured,
      productionStrategy:
        'Na Vercel funkcje serverless automatycznie przełączają się na Gemini API / Vercel AI Gateway (OIDC), a lokalnie na Macu korzystają z Ollama (qwen2.5-coder:7b, llama3.1:8b, qwen2.5vl:7b) z deterministycznym fallbackiem klinicznym.',
    },
    emailAutomation: {
      outboxCount: autoEmails.outboxCount,
      scheduled24hReminders: autoEmails.scheduledRemindersCount,
    },
  });
}
