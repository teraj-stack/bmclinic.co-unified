import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { denyUnauthorized } from '@/lib/authGuard';
import { fetchGoogleSearchConsole } from '@/lib/gscAnalytics';
import { getPublicationEffectivenessSnapshot } from '@/lib/publicationAnalyticsStore';
import { getEngagementReportSnapshot } from '@/lib/engagementTelemetryStore';
import { GEMINI_MODEL } from '@/lib/geminiChatStream';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const REPORT_RECIPIENT = process.env.GSC_REPORT_EMAIL?.trim() || 'kontakt@bmclinic.co';

function getWarsawHour(): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Warsaw',
    hour: '2-digit',
    hour12: false,
  }).formatToParts(new Date());
  return Number(parts.find((p) => p.type === 'hour')?.value ?? '7');
}

async function generateGeminiDailyBriefing(payloadText: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return payloadText;
  }

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text:
                    'Jesteś asystentem Gemini w klinice BM Clinic (Warszawa). Przygotuj poranny raport e-mail (07:00) po polsku na podstawie poniższych REALNYCH danych z Google Search Console, telemetrii uwagi/CTR ścieżek i panelu publikacji. ' +
                    'Zasady bezwzględne: nigdy nie wymyślaj liczb — jeśli jest 0, napisz wprost 0 i wskaż status indeksowania (faza startowa od zera). ' +
                    'Uwzględnij 5 sekcji: (1) Wzrost ruchu od zera, wejścia i CTR ścieżek, (2) Co wzbudziło zainteresowanie, czas skupienia na artykułach, elementy pomijane i momenty rezygnacji, (3) Urządzenia Mobile vs Desktop dla każdej z 4 podspecjalizacji (Proktologia, Flebologia, Chirurgia ogólna, Medycyna estetyczna), (4) Lokalny popyt: Dzielnice Warszawy vs Pod Warszawą + rekomendacja planowania godzin przyjęć, (5) 2–3 konkretne priorytety SEO/AEO na dziś (w tym profil bólowo-zabiegowy 50%, kierowcy w proktologii oraz długie pytania AEO 30–40 słów).\n\n' +
                    payloadText,
                },
              ],
            },
          ],
          generationConfig: { temperature: 0.2, maxOutputTokens: 900 },
        }),
        signal: AbortSignal.timeout(20000),
      }
    );

    if (!res.ok) return payloadText;
    const json = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = (json.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? '').join('').trim();
    return text || payloadText;
  } catch {
    return payloadText;
  }
}

async function handleReport(req: NextRequest, isManualPost: boolean) {
  const cronSecret = process.env.CRON_SECRET?.trim();
  const authHeader = req.headers.get('authorization');

  if (isManualPost) {
    const denied = await denyUnauthorized('ADMIN');
    if (denied) return denied;
  } else if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    const denied = await denyUnauthorized('ADMIN');
    if (denied) return denied;
  }

  const force = req.nextUrl.searchParams.get('force') === '1';
  const previewOnly = req.nextUrl.searchParams.get('preview') === '1';
  const warsawHour = getWarsawHour();
  // Cron runs at 05:00 & 06:00 UTC to handle CET/CEST; only send when Europe/Warsaw is 07:xx unless forced
  if (!isManualPost && !force && !previewOnly && warsawHour !== 7) {
    return NextResponse.json({ skipped: true, reason: `warsawHour=${warsawHour} (target 7)` });
  }

  const [gsc, pubSnap, engSnap] = await Promise.all([
    fetchGoogleSearchConsole(),
    Promise.resolve(getPublicationEffectivenessSnapshot()),
    Promise.resolve(getEngagementReportSnapshot()),
  ]);

  const specLines = gsc.devicesBySpecialty
    .map((sp) => {
      const devs = sp.devices.map((d) => `${d.device}: ${d.clicks} kl. / ${d.impressions} wyśw.`).join(', ');
      const rec = gsc.deviceUxRecommendations.find((r) => r.specialty === sp.key);
      return `- ${sp.label}: łącznie ${sp.totalClicks} kl., ${sp.totalImpressions} wyśw. (${devs}) | UX: ${rec?.uxAction || ''}`;
    })
    .join('\n');

  const topPathLines = engSnap.topPaths.length
    ? engSnap.topPaths
        .slice(0, 6)
        .map(
          (p) =>
            `- ${p.path}: wejścia=${p.visits}, kliknięcia=${p.clicks}, CTR ścieżki=${p.pathCtrPct}%, śr. czas skupienia=${p.avgAttentionSec}s, wyjście=${p.avgExitSec}s`
        )
        .join('\n')
    : '- Brak jeszcze zarejestrowanych ścieżek (faza startowa: 0).';

  const ignoredLines = engSnap.topIgnoredSections.length
    ? engSnap.topIgnoredSections.map((i) => `${i.section} (${i.count}×)`).join(', ')
    : 'brak (0)';

  const rawFacts = [
    `Data raportu: ${new Date().toLocaleString('pl-PL', { timeZone: 'Europe/Warsaw' })}`,
    `GSC Połączenie: ${gsc.connected ? `TAK (${gsc.siteUrl})` : `NIE (${gsc.reason || 'brak'})`}`,
    `Zakres GSC: ${'dateRange' in gsc && gsc.dateRange ? gsc.dateRange : 'ostatnie 28 dni'}`,
    `Realne KPI GSC: kliknięcia=${'totalClicks' in gsc ? gsc.totalClicks ?? 0 : 0}, wyświetlenia=${'totalImpressions' in gsc ? gsc.totalImpressions ?? 0 : 0}, CTR=${'avgCtrPct' in gsc ? gsc.avgCtrPct ?? 0 : 0}%, śr. pozycja=${'avgPosition' in gsc && gsc.avgPosition != null ? gsc.avgPosition : 0}`,
    `Telemetria uwagi i CTR ścieżek (faza od 0): wejścia=${engSnap.summary.totalVisits}, kliknięcia=${engSnap.summary.totalClicks}, CTR ścieżek=${engSnap.summary.overallPathCtrPct}%, śr. czas przebywania=${engSnap.summary.avgDwellSec}s, śr. skupienie=${engSnap.summary.avgAttentionSec}s, śr. rezygnacja=${engSnap.summary.avgExitSec}s`,
    `Najważniejsze ścieżki:\n${topPathLines}`,
    `Elementy pomijane: ${ignoredLines}`,
    `Urządzenia wg 4 podspecjalizacji:\n${specLines}`,
    `Lokalny popyt (Warszawa vs Pod Warszawą): Warszawa=${gsc.clinicHoursPlan.warsawTotalClicks} kl. / ${gsc.clinicHoursPlan.warsawTotalImpressions} wyśw., Pod Warszawą=${gsc.clinicHoursPlan.suburbsTotalClicks} kl. / ${gsc.clinicHoursPlan.suburbsTotalImpressions} wyśw.`,
    `Planowanie godzin przyjęć: ${gsc.clinicHoursPlan.weeklyRecommendation} | ${gsc.clinicHoursPlan.seasonalityNote}`,
    `Pokrycie fraz pacjentek: ${pubSnap.summary.weightedCoveragePct}% (${pubSnap.summary.coveredCount}/${pubSnap.summary.totalKeywords}), odsłony artykułów: ${pubSnap.summary.totalViews}`,
  ].join('\n');

  const briefing = await generateGeminiDailyBriefing(rawFacts);
  if (previewOnly) {
    return NextResponse.json({
      ok: true,
      preview: true,
      recipient: REPORT_RECIPIENT,
      warsawHour,
      gscConnected: gsc.connected,
      engagement: engSnap.summary,
      clinicHoursPlan: gsc.clinicHoursPlan,
      deviceUxRecommendations: gsc.deviceUxRecommendations,
      briefing,
    });
  }
  const emailServer = process.env.EMAIL_SERVER?.trim();
  if (!emailServer) {
    return NextResponse.json(
      { ok: false, error: 'Brak EMAIL_SERVER w konfiguracji SMTP.', recipient: REPORT_RECIPIENT, preview: briefing },
      { status: 503 }
    );
  }

  const transporter = nodemailer.createTransport(emailServer);
  const from = process.env.EMAIL_FROM?.trim() || 'BM Clinic Gemini <kontakt@bmclinic.co>';
  const todayPl = new Date().toLocaleDateString('pl-PL', { timeZone: 'Europe/Warsaw' });

  await transporter.sendMail({
    from,
    to: REPORT_RECIPIENT,
    subject: `[BM Clinic · Gemini 07:00] Raport Google Search Control (${todayPl})`,
    text: `${briefing}\n\n---\nPanel na żywo: https://www.bmclinic.co/admin/seo-analityka`,
  });

  return NextResponse.json({
    ok: true,
    sentTo: REPORT_RECIPIENT,
    warsawHour,
    gscConnected: gsc.connected,
  });
}

export async function GET(req: NextRequest) {
  return handleReport(req, false);
}

export async function POST(req: NextRequest) {
  return handleReport(req, true);
}
