import { NextResponse } from 'next/server';
import { recordPublicationEvent } from '@/lib/publicationAnalyticsStore';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      slug?: string;
      event?: 'view' | 'cta_click' | 'booking_transition';
    };
    const slug = (body.slug || '').trim();
    const event = body.event || 'view';
    if (!slug || !['view', 'cta_click', 'booking_transition'].includes(event)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    const metrics = recordPublicationEvent(slug, event);
    return NextResponse.json({ ok: true, metrics });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
