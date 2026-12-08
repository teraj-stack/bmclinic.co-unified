import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { denyUnauthorized } from '@/lib/authGuard';
import { fetchGoogleSearchConsole } from '@/lib/gscAnalytics';
import { getPublicationEffectivenessSnapshot } from '@/lib/publicationAnalyticsStore';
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
                    'Jesteś asystentem Gemini w klinice BM Clinic (Warszawa). Przygotuj poranny raport e-mail (07:00) po polsku na podstawie poniższych REALNYCH danych z Google Search Console i panelu publikacji. ' +
                    'Zasady: nigdy nie wymyślaj liczb; jeśli jest 0, napisz wprost 0 i wskaż status indeksowania; omów osobno urządzenia (Mobile/Desktop/Tablet) dla każdej z 4 podspecjalizacji (Proktologia, Flebologia, Chirurgia ogólna, Medycyna estetyczna) oraz wskaż 2–3 konkretne priorytety na dziś.\n\n' +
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
  const warsawHour = getWarsawHour();
  // Cron runs at 05:00 & 06:00 UTC to handle CET/CEST; only send when Europe/Warsaw is 07:xx unless forced
  if (!isManualPost && !force && warsawHour !== 7) {
    return NextResponse.json({ skipped: true, reason: `warsawHour=${warsawHour} (target 7)` });
  }

  const [gsc, pubSnap] = await Promise.all([
    fetchGoogleSearchConsole(),
    Promise.resolve(getPublicationEffectivenessSnapshot()),
  ]);

  const specLines = gsc.devicesBySpecialty
    .map((sp) => {
      const devs = sp.devices.map((d) => `${d.device}: ${d.clicks} kl. / ${d.impressions} wyśw.`).join(', ');
      return `- ${sp.label}: łącznie ${sp.totalClicks} kl., ${sp.totalImpressions} wyśw. (${devs})`;
    })
    .join('\n');

  const rawFacts = [
    `Data raportu: ${new Date().toLocaleString('pl-PL', { timeZone: 'Europe/Warsaw' })}`,
    `GSC Połączenie: ${gsc.connected ? `TAK (${gsc.siteUrl})` : `NIE (${gsc.reason || 'brak'})`}`,
    `Zakres GSC: ${'dateRange' in gsc && gsc.dateRange ? gsc.dateRange : 'ostatnie 28 dni'}`,
    `Realne KPI: kliknięcia=${'totalClicks' in gsc ? gsc.totalClicks ?? 0 : 0}, wyświetlenia=${'totalImpressions' in gsc ? gsc.totalImpressions ?? 0 : 0}, CTR=${'avgCtrPct' in gsc ? gsc.avgCtrPct ?? 0 : 0}%, śr. pozycja=${'avgPosition' in gsc && gsc.avgPosition != null ? gsc.avgPosition : 0}`,
    `Urządzenia wg 4 podspecjalizacji:\n${specLines}`,
    `Pokrycie fraz pacjentek: ${pubSnap.summary.weightedCoveragePct}% (${pubSnap.summary.coveredCount}/${pubSnap.summary.totalKeywords}), odsłony artykułów: ${pubSnap.summary.totalViews}`,
  ].join('\n');

  const briefing = await generateGeminiDailyBriefing(rawFacts);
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
