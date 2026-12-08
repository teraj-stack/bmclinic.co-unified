import { NextResponse } from 'next/server';
import fs from 'node:fs';
import { getPublicationEffectivenessSnapshot } from '@/lib/publicationAnalyticsStore';
import { getHealingCareSnapshot } from '@/lib/healingCareStore';
import { getAutomationSummary } from '@/lib/patientAutomationStore';
import { getThreeDatabasesStatus } from '@/lib/db/threeDatabasesConfig';
import { getZnanyLekarzSnapshot } from '@/lib/znanyLekarzStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db1Snap = getPublicationEffectivenessSnapshot();
  const db2Snap = getHealingCareSnapshot();
  const threeDb = getThreeDatabasesStatus();
  const zlSnap = await getZnanyLekarzSnapshot();
  const autoEmails = getAutomationSummary();

  const db3Reachable = fs.existsSync('public/myskincode-ai/index.html') && fs.existsSync('modules/myskincode-cdss/package.json');
  const chronosNative = fs.existsSync('public/vault/index.html') && fs.existsSync('chronos-vault-module/package.json');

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

  const mdxFiles = fs.existsSync('content/blog') ? fs.readdirSync('content/blog') : [];
  const hasMikrobiomArticle = mdxFiles.some((f) => f.toLowerCase().includes('mikrobiom'));
  const hasZaparciaArticle = mdxFiles.some((f) => f.toLowerCase().includes('zaparci'));

  return NextResponse.json({
    status: 'ok',
    unifiedOrigin: 'http://localhost:3000',
    threeDatabasesPrisma: threeDb,
    databases: {
      baza1_seo_aeo: {
        ok: true,
        prismaClientGenerated: true,
        totalKeywords: db1Snap.summary.totalKeywords,
        coveredKeywords: db1Snap.summary.coveredCount,
        coveragePct: db1Snap.summary.weightedCoveragePct,
      },
      baza2_spokojne_gojenie: {
        ok: true,
        prismaClientGenerated: true,
        activeJourneys: db2Snap.journeys.length,
        totalCheckIns: db2Snap.summary.totalCheckIns,
      },
      baza3_myskincode_cdss: {
        ok: db3Reachable || Boolean(process.env.MYSKINCODE_ORIGIN),
        localServiceOnline: db3Reachable,
        chronosVaultConsolidated: chronosNative,
        restoredClinicalGraphicsCount: threeDb.baza3MySkinCode.localAssetMirrorCount,
      },
    },
    znanyLekarzIntegration: {
      enabled: zlSnap.config.enabled,
      mode: zlSnap.config.mode,
      profileUrl: zlSnap.config.zlProfileUrl,
      webhookEndpoint: '/api/integrations/znanylekarz/webhook',
      syncedVisitsCount: zlSnap.syncedVisits.length,
    },
    preVercelBlockers: {
      article1_mikrobiom_jelitowy: hasMikrobiomArticle ? 'DONE' : 'TODO_BEFORE_VERCEL (dr Jan Bujok)',
      article2_mechanizm_zaparc: hasZaparciaArticle ? 'DONE' : 'TODO_BEFORE_VERCEL (dr Jan Bujok)',
      landingPagesFinalReview: 'PENDING_LAST_STEP',
    },
    aiModels: {
      localOllamaOnline: ollamaOnline,
      installedLocalModels: ollamaModels,
      cloudGeminiReadyForVercel: Boolean(process.env.GEMINI_API_KEY),
    },
    emailAutomation: {
      outboxCount: autoEmails.outboxCount,
      scheduled24hReminders: autoEmails.scheduledRemindersCount,
    },
    envAudit: {
      gemini: {
        apiKeyConfigured: Boolean(process.env.GEMINI_API_KEY),
        model: process.env.GEMINI_MODEL || 'gemini-3-flash-preview',
      },
      znanyLekarz: {
        facilityIdConfigured: Boolean(process.env.ZNANYLEKARZ_FACILITY_ID || zlSnap.config.zlFacilityId),
        doctorIdConfigured: Boolean(process.env.ZNANYLEKARZ_DOCTOR_ID || zlSnap.config.zlDoctorId),
        webhookSecretConfigured: Boolean(process.env.ZNANYLEKARZ_WEBHOOK_SECRET),
      },
      googleAdsAndConversions: {
        googleAdsIdConfigured: Boolean(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID),
        ga4MeasurementIdConfigured: Boolean(process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID),
        specialtyLabelsConfigured: [
          process.env.NEXT_PUBLIC_GADS_LABEL_PROKTOLOGIA,
          process.env.NEXT_PUBLIC_GADS_LABEL_FLEBOLOGIA,
          process.env.NEXT_PUBLIC_GADS_LABEL_CHIRURGIA,
          process.env.NEXT_PUBLIC_GADS_LABEL_ESTETYKA,
        ].filter(Boolean).length,
      },
      gscAndDailyReport: {
        gscCredentialsConfigured: Boolean(process.env.GSC_SERVICE_ACCOUNT_JSON || process.env.GSC_ACCESS_TOKEN),
        emailServerConfigured: Boolean(process.env.EMAIL_SERVER),
        cronSecretConfigured: Boolean(process.env.CRON_SECRET),
        reportRecipient: process.env.GSC_REPORT_EMAIL || 'kontakt@bmclinic.co, milenka@bmclinic.co',
      },
      authAndDb: {
        databaseUrlConfigured: Boolean(process.env.DATABASE_URL),
        nextAuthSecretConfigured: Boolean(process.env.NEXTAUTH_SECRET),
        nextAuthUrlConfigured: Boolean(process.env.NEXTAUTH_URL),
        adminPasswordConfigured: Boolean(process.env.ADMIN_PASSWORD),
      },
    },
  });
}
