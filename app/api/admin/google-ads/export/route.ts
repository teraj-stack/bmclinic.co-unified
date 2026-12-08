import { denyUnauthorized } from '@/lib/authGuard';
import { NextRequest, NextResponse } from 'next/server';
import { GOOGLE_ADS_CAMPAIGNS, GOOGLE_ADS_TRACKING_TEMPLATE } from '@/lib/googleAdsConfig';
import { readCampaignRecords, type CampaignSpecialty } from '@/lib/campaignTracker';

function csvEscape(val: string | number): string {
  const s = String(val ?? '');
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export async function GET(req: NextRequest) {
  const denied = await denyUnauthorized('ADMIN');
  if (denied) return denied;

  const format = req.nextUrl.searchParams.get('format') || 'json';
  const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'https://www.bmclinic.co').replace(/\/+$/, '');

  if (format === 'editor-csv') {
    const header = [
      'Campaign',
      'Ad Group',
      'Keyword',
      'Criterion Type',
      'Final URL',
      'Tracking template',
      'Headline 1',
      'Headline 2',
      'Headline 3',
      'Description 1',
      'Description 2',
    ];
    const rows: string[][] = [header];
    for (const c of GOOGLE_ADS_CAMPAIGNS) {
      const finalUrl = `${baseUrl}${c.finalPath}`;
      for (const kw of c.keywordsPhrase) {
        const cleanKw = kw.replace(/^"|"$/g, '');
        rows.push([
          c.campaignName,
          c.adGroupName,
          cleanKw,
          'Phrase',
          finalUrl,
          GOOGLE_ADS_TRACKING_TEMPLATE.replace('{_campaign}', c.utmCampaign),
          c.rsaHeadlines[0] || '',
          c.rsaHeadlines[1] || '',
          c.rsaHeadlines[2] || '',
          c.rsaDescriptions[0] || '',
          c.rsaDescriptions[1] || '',
        ]);
      }
      for (const neg of c.negativeKeywords) {
        rows.push([
          c.campaignName,
          c.adGroupName,
          neg,
          'Campaign Negative Broad',
          '',
          '',
          '',
          '',
          '',
          '',
          '',
        ]);
      }
    }
    const csv = rows.map((r) => r.map(csvEscape).join(',')).join('\n');
    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="bmclinic-google-ads-editor.csv"',
      },
    });
  }

  if (format === 'offline-conversions') {
    const specialties: CampaignSpecialty[] = ['proktologia', 'flebologia', 'chirurgia', 'estetyka'];
    const rows: string[][] = [
      ['Parameters:TimeZone=Europe/Warsaw', '', '', '', ''],
      ['Google Click ID', 'Conversion Name', 'Conversion Time', 'Conversion Value', 'Conversion Currency'],
    ];
    for (const sp of specialties) {
      const records = readCampaignRecords(sp);
      for (const r of records) {
        if (!r.gclid) continue;
        if (r.step === 'lp_view' || r.step === 'trigger_click') continue;
        rows.push([
          r.gclid,
          `BM_${sp.toUpperCase()}_${r.step.toUpperCase()}`,
          r.createdAt,
          String(r.valuePln ?? 300),
          'PLN',
        ]);
      }
    }
    const csv = rows.map((r) => r.map(csvEscape).join(',')).join('\n');
    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="bmclinic-gclid-offline-conversions.csv"',
      },
    });
  }

  return NextResponse.json({
    ok: true,
    trackingTemplate: GOOGLE_ADS_TRACKING_TEMPLATE,
    campaigns: GOOGLE_ADS_CAMPAIGNS,
  });
}
