import { NextRequest, NextResponse } from 'next/server';
import { denyUnauthorized } from '@/lib/authGuard';
import { SOCIAL_CAMPAIGNS_12, type SocialChannel } from '@/lib/socialCampaignsConfig';

export const dynamic = 'force-dynamic';

function csvEscape(value: string | number): string {
  const s = String(value ?? '');
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export async function GET(req: NextRequest) {
  const denied = await denyUnauthorized('ADMIN');
  if (denied) return denied;

  const channelParam = (req.nextUrl.searchParams.get('channel') || 'all').toLowerCase();
  const allowed: SocialChannel[] = ['facebook', 'instagram', 'tiktok'];
  const items = allowed.includes(channelParam as SocialChannel)
    ? SOCIAL_CAMPAIGNS_12.filter((c) => c.channel === channelParam)
    : SOCIAL_CAMPAIGNS_12;

  const headers = [
    'Campaign ID',
    'Channel',
    'Specialty',
    'Campaign Name',
    'Ad Set / Ad Group Name',
    'Objective',
    'Daily Budget (PLN)',
    'Target Audience',
    'Format',
    'Hook 3s',
    'Headline',
    'Primary Text',
    'CTA Button',
    'Final URL (UTM)',
    'UTM Campaign',
    'UTM Content',
    'Compliance Note',
  ];

  const rows = [
    headers.map(csvEscape).join(','),
    ...items.map((c) =>
      [
        c.id,
        c.channelLabel,
        c.specialtyLabel,
        c.campaignName,
        c.adSetName,
        c.objective,
        c.dailyBudgetPln,
        c.targetAudience,
        c.format,
        c.hook3s,
        c.headline,
        c.primaryText,
        c.ctaButton,
        c.fullUrl,
        c.utmCampaign,
        c.utmContent,
        c.complianceNote,
      ]
        .map(csvEscape)
        .join(','),
    ),
  ];

  const csvBody = '\uFEFF' + rows.join('\r\n');
  const filename = `bmclinic-12-kampanii-${channelParam}-${new Date().toISOString().slice(0, 10)}.csv`;

  return new NextResponse(csvBody, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'no-store',
    },
  });
}
