import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { denyUnauthorized } from '@/lib/authGuard';
import { fetchGoogleSearchConsole } from '@/lib/gscAnalytics';
import { getPublicationEffectivenessSnapshot } from '@/lib/publicationAnalyticsStore';
import { getEngagementReportSnapshot } from '@/lib/engagementTelemetryStore';
import { getZnanyLekarzAnalyticsSummary } from '@/lib/znanyLekarzStore';
import { extractGeminiPartsText, fetchGeminiGenerateContent } from '@/lib/geminiChatStream';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const REPORT_RECIPIENT = process.env.GSC_REPORT_EMAIL?.trim() || 'kontakt@bmclinic.co, milenka@bmclinic.co';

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
    const { response: res } = await fetchGeminiGenerateContent({
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text:
                    'Jesteś asystentem Gemini w klinice BM Clinic (Warszawa). Przygotuj poranny raport e-mail (07:00) po polsku na podstawie poniższych REALNYCH danych z Google Search Console, telemetrii uwagi/CTR ścieżek i panelu publikacji. ' +
                    'Zasady bezwzględne: nigdy nie wymyślaj liczb — jeśli jest 0, napisz wprost 0 i wskaż status indeksowania (faza startowa od zera). ' +
                    'Uwzględnij 6 sekcji: (1) Wzrost ruchu od zera, wejścia i CTR ścieżek, (2) Co wzbudziło zainteresowanie, czas skupienia na artykułach, elementy pomijane i momenty rezygnacji, (3) Urządzenia Mobile vs Desktop dla każdej z 4 podspecjalizacji (Proktologia, Flebologia, Chirurgia ogólna, Medycyna estetyczna), (4) Lokalny popyt: Dzielnice Warszawy vs Pod Warszawą + rekomendacja planowania godzin przyjęć, (5) Rezerwacje ZnanyLekarz.pl (liczba wizyt 7d/28d, specjalizacje i gotowość Facility ID / Doctor ID / webhooka), (6) 2–3 konkretne priorytety SEO/AEO na dziś (w tym profil bólowo-zabiegowy 50%, kierowcy w proktologii oraz długie pytania AEO 30–40 słów).\n\n' +
                    payloadText,
                },
              ],
            },
          ],
          generationConfig: { temperature: 0.2, maxOutputTokens: 900 },
        }, { apiKey, timeoutMs: 20000 });

    if (!res.ok) return payloadText;
    const json = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = extractGeminiPartsText(json.candidates?.[0]?.content?.parts).trim();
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
  } else {
    // Fail-closed: require valid Vercel Cron Bearer token OR authenticated ADMIN session
    const hasValidCronAuth = Boolean(cronSecret && authHeader === `Bearer ${cronSecret}`);
    if (!hasValidCronAuth) {
      const denied = await denyUnauthorized('ADMIN');
      if (denied) return denied;
    }
  }

  const force = req.nextUrl.searchParams.get('force') === '1';
  const previewOnly = req.nextUrl.searchParams.get('preview') === '1';
  const warsawHour = getWarsawHour();
  // Cron runs at 05:00 & 06:00 UTC to handle CET/CEST; only send when Europe/Warsaw is 07:xx unless forced
  if (!isManualPost && !force && !previewOnly && warsawHour !== 7) {
    return NextResponse.json({ skipped: true, reason: `warsawHour=${warsawHour} (target 7)` });
  }

  const [gsc, pubSnap, engSnap, zlSummary] = await Promise.all([
    fetchGoogleSearchConsole(),
    Promise.resolve(getPublicationEffectivenessSnapshot()),
    Promise.resolve(getEngagementReportSnapshot()),
    getZnanyLekarzAnalyticsSummary(28),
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

  const zlSpecLines = zlSummary.bySpecialty
    .map((sp) => `${sp.label}: ${sp.confirmed}`)
    .join(', ');

  const gsc7d = 'last7d' in gsc && gsc.last7d ? gsc.last7d : null;
  const rawFacts = [
    `Data raportu: ${new Date().toLocaleString('pl-PL', { timeZone: 'Europe/Warsaw' })}`,
    `GSC Połączenie: ${gsc.connected ? `TAK (${gsc.siteUrl})` : `NIE (${gsc.reason || 'brak'})`}`,
    `Zakres GSC (28d): ${'dateRange' in gsc && gsc.dateRange ? gsc.dateRange : 'ostatnie 28 dni'}`,
    `Realne KPI GSC (28d): kliknięcia=${'totalClicks' in gsc ? gsc.totalClicks ?? 0 : 0}, wyświetlenia=${'totalImpressions' in gsc ? gsc.totalImpressions ?? 0 : 0}, CTR=${'avgCtrPct' in gsc ? gsc.avgCtrPct ?? 0 : 0}%, śr. pozycja=${'avgPosition' in gsc && gsc.avgPosition != null ? gsc.avgPosition : 0}`,
    gsc7d
      ? `Realne KPI GSC (ostatnie 7 dni · ${gsc7d.dateRange}): kliknięcia=${gsc7d.clicks}, wyświetlenia=${gsc7d.impressions}, CTR=${gsc7d.ctrPct}%, śr. pozycja=${gsc7d.avgPosition ?? 0}`
      : 'Realne KPI GSC (ostatnie 7 dni): brak danych (0)',
    `ZnanyLekarz.pl (wizyty i gotowość): potwierdzone 28d=${zlSummary.last28dConfirmed}, 7d=${zlSummary.last7dConfirmed}, łącznie=${zlSummary.totalVisits} (przesunięte=${zlSummary.movedCount}, odwołane=${zlSummary.cancelledCount}) | wg specjalizacji: ${zlSpecLines} | FacilityID=${zlSummary.facilityIdConfigured ? 'OK' : 'BRAK'}, DoctorID=${zlSummary.doctorIdConfigured ? 'OK' : 'BRAK'}, WebhookSecret=${zlSummary.webhookSecretConfigured ? 'OK' : 'BRAK'}, Baza=${zlSummary.storageBackend}`,
    `Telemetria uwagi i CTR ścieżek (faza od 0): wejścia=${engSnap.summary.totalVisits}, kliknięcia=${engSnap.summary.totalClicks}, CTR ścieżek=${engSnap.summary.overallPathCtrPct}%, śr. czas przebywania=${engSnap.summary.avgDwellSec}s, śr. skupienie=${engSnap.summary.avgAttentionSec}s, śr. rezygnacja=${engSnap.summary.avgExitSec}s`,
    `Najważniejsze ścieżki:\n${topPathLines}`,
    `Elementy pomijane: ${ignoredLines}`,
    `Urządzenia wg 4 podspecjalizacji:\n${specLines}`,
    `Lokalny popyt (Warszawa vs Pod Warszawą): Warszawa=${gsc.clinicHoursPlan.warsawTotalClicks} kl. / ${gsc.clinicHoursPlan.warsawTotalImpressions} wyśw., Pod Warszawą=${gsc.clinicHoursPlan.suburbsTotalClicks} kl. / ${gsc.clinicHoursPlan.suburbsTotalImpressions} wyśw.`,
    `Planowanie godzin przyjęć: ${gsc.clinicHoursPlan.weeklyRecommendation} | ${gsc.clinicHoursPlan.seasonalityNote}`,
    `Pokrycie fraz pacjentek: ${pubSnap.summary.weightedCoveragePct}% (${pubSnap.summary.coveredCount}/${pubSnap.summary.totalKeywords}), odsłony artykułów: ${pubSnap.summary.totalViews}`,
    `Porównanie Google Ads / konwersje skonfigurowane: ${Boolean(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID) ? 'TAK' : 'BRAK NEXT_PUBLIC_GOOGLE_ADS_ID'}`,
  ].join('\n');

  const briefing = await generateGeminiDailyBriefing(rawFacts);
  if (previewOnly) {
    return NextResponse.json({
      ok: true,
      preview: true,
      emailServerConfigured: Boolean(process.env.EMAIL_SERVER?.trim()),
      recipient: REPORT_RECIPIENT,
      warsawHour,
      gscConnected: gsc.connected,
      gsc7d,
      znanyLekarz: zlSummary,
      engagement: engSnap.summary,
      clinicHoursPlan: gsc.clinicHoursPlan,
      deviceUxRecommendations: gsc.deviceUxRecommendations,
      briefing,
    });
  }
  const emailServer = process.env.EMAIL_SERVER?.trim();
  if (!emailServer) {
    // Automated Vercel Cron should complete cleanly without triggering daily 503 alerts when SMTP is not yet configured;
    // manual POST dispatch still returns 503 so operators immediately see SMTP is required.
    if (!isManualPost) {
      return NextResponse.json({
        ok: true,
        emailSent: false,
        emailServerConfigured: false,
        skippedReason: 'Brak EMAIL_SERVER w konfiguracji SMTP na Vercel — raport wygenerowano bez wysyłki e-mail.',
        recipient: REPORT_RECIPIENT,
        warsawHour,
        gscConnected: gsc.connected,
        gsc7d,
        preview: briefing,
      });
    }
    return NextResponse.json(
      {
        ok: false,
        emailSent: false,
        emailServerConfigured: false,
        error: 'Brak EMAIL_SERVER w konfiguracji SMTP na Vercel. Dodaj EMAIL_SERVER (np. smtp://...) w Settings -> Environment Variables.',
        recipient: REPORT_RECIPIENT,
        preview: briefing,
      },
      { status: 503 }
    );
  }

  const transporter = nodemailer.createTransport(emailServer);
  const from = process.env.EMAIL_FROM?.trim() || 'BM Clinic Gemini <kontakt@bmclinic.co>';
  const todayPl = new Date().toLocaleDateString('pl-PL', { timeZone: 'Europe/Warsaw' });

  try {
    await transporter.sendMail({
      from,
      to: REPORT_RECIPIENT,
      subject: `[BM Clinic · Gemini 07:00] Raport Google Search Control + ZnanyLekarz (${todayPl})`,
      text: `${briefing}\n\n---\nPanel SEO: https://www.bmclinic.co/admin/seo-analityka\nPanel ZnanyLekarz: https://www.bmclinic.co/admin/znanylekarz`,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: `Błąd wysyłki SMTP: ${err instanceof Error ? err.message : 'nieznany błąd'}`,
        recipient: REPORT_RECIPIENT,
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    sentTo: REPORT_RECIPIENT,
    warsawHour,
    gscConnected: gsc.connected,
    znanyLekarzConfirmed28d: zlSummary.last28dConfirmed,
  });
}

export async function GET(req: NextRequest) {
  return handleReport(req, false);
}

export async function POST(req: NextRequest) {
  return handleReport(req, true);
}
