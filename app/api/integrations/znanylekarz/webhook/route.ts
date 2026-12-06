import { NextRequest, NextResponse } from 'next/server';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { ingestZnanyLekarzBookingEvent } from '@/lib/znanyLekarzStore';

export const dynamic = 'force-dynamic';

function verifyWebhookAuth(req: NextRequest, rawBody: string): boolean {
  const secret = process.env.ZNANYLEKARZ_WEBHOOK_SECRET?.trim();
  if (!secret) return true; // Dev/sandbox mode until production secret is set on Vercel

  const bearer = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '').trim();
  if (bearer && bearer === secret) return true;

  const sig =
    req.headers.get('x-znanylekarz-signature') ||
    req.headers.get('x-docplanner-signature') ||
    '';
  if (!sig) return false;

  const expected = createHmac('sha256', secret).update(rawBody).digest('hex');
  try {
    return timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    if (!verifyWebhookAuth(req, rawBody)) {
      return NextResponse.json({ error: 'Nieprawidłowy podpis webhooka ZnanyLekarz' }, { status: 401 });
    }

    const payload = JSON.parse(rawBody || '{}');
    const eventRaw = String(payload.event || payload.type || 'appointment_created').toLowerCase();
    const eventType = eventRaw.includes('cancel')
      ? 'appointment_canceled'
      : eventRaw.includes('move') || eventRaw.includes('reschedul')
        ? 'appointment_moved'
        : 'appointment_created';

    const booking = payload.booking || payload.appointment || payload.data || payload;
    const patient = booking.patient || payload.patient || {};

    const synced = await ingestZnanyLekarzBookingEvent({
      externalBookingId: String(booking.id || booking.booking_id || ''),
      eventType,
      patientName:
        [patient.first_name || patient.name, patient.last_name || patient.surname]
          .filter(Boolean)
          .join(' ')
          .trim() ||
        String(booking.patientName || 'Pacjent ZnanyLekarz'),
      patientEmail: String(patient.email || booking.patientEmail || ''),
      patientPhone: String(patient.phone || booking.patientPhone || ''),
      serviceName: String(booking.service?.name || booking.serviceName || 'Wizyta ZnanyLekarz.pl'),
      doctorName: String(booking.doctor?.name || booking.doctorName || 'dr Jan Bujok'),
      startAt: String(booking.start_at || booking.startAt || new Date().toISOString()),
      endAt: booking.end_at || booking.endAt ? String(booking.end_at || booking.endAt) : undefined,
    });

    return NextResponse.json({
      status: 'ok',
      syncedId: synced.id,
      externalBookingId: synced.externalBookingId,
      welcomeEmailSent: synced.welcomeEmailSent,
      reminderScheduled: synced.reminderScheduled,
    });
  } catch {
    return NextResponse.json({ error: 'Błąd przetwarzania webhooka ZnanyLekarz' }, { status: 400 });
  }
}
