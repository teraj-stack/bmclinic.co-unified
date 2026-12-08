import { NextRequest, NextResponse } from 'next/server';
import { denyUnauthorized } from '@/lib/authGuard';
import {
  getZnanyLekarzAnalyticsSummary,
  getZnanyLekarzSnapshot,
  ingestZnanyLekarzBookingEvent,
  updateZnanyLekarzConfig,
} from '@/lib/znanyLekarzStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;

  const [snap, summary] = await Promise.all([
    getZnanyLekarzSnapshot(),
    getZnanyLekarzAnalyticsSummary(28),
  ]);
  return NextResponse.json({
    status: 'ok',
    ...snap,
    summary,
    webhookEndpoint: '/api/integrations/znanylekarz/webhook',
    secretConfigured: Boolean(process.env.ZNANYLEKARZ_WEBHOOK_SECRET),
    apiTokenConfigured: Boolean(process.env.ZNANYLEKARZ_API_TOKEN),
  });
}

export async function POST(req: NextRequest) {
  const denied = await denyUnauthorized('ADMIN');
  if (denied) return denied;

  try {
    const body = await req.json();
    if (body?.action === 'simulate-booking') {
      const tomorrow = new Date(Date.now() + 30 * 3600 * 1000).toISOString();
      const synced = await ingestZnanyLekarzBookingEvent({
        patientName: body.patientName || 'Pani Anna Kowalska (Test ZnanyLekarz)',
        patientEmail: body.patientEmail || 'anna.zl.test@bmclinic.co',
        patientPhone: body.patientPhone || '+48 600 555 777',
        serviceName: body.serviceName || 'Konsultacja proktologiczna z anoskopią',
        startAt: tomorrow,
      });
      return NextResponse.json({
        status: 'ok',
        simulated: synced,
        snapshot: await getZnanyLekarzSnapshot(),
      });
    }

    const updated = await updateZnanyLekarzConfig({
      enabled: typeof body.enabled === 'boolean' ? body.enabled : undefined,
      mode: body.mode,
      doctorName: body.doctorName,
      doctorSlug: body.doctorSlug,
      zlProfileUrl: body.zlProfileUrl,
      zlFacilityId: body.zlFacilityId,
      zlDoctorId: body.zlDoctorId,
      googleCalendarTwoWaySync:
        typeof body.googleCalendarTwoWaySync === 'boolean'
          ? body.googleCalendarTwoWaySync
          : undefined,
      autoSendBmWelcomeEmail:
        typeof body.autoSendBmWelcomeEmail === 'boolean'
          ? body.autoSendBmWelcomeEmail
          : undefined,
      autoSchedule24hReminder:
        typeof body.autoSchedule24hReminder === 'boolean'
          ? body.autoSchedule24hReminder
          : undefined,
      autoInviteHealingApp:
        typeof body.autoInviteHealingApp === 'boolean' ? body.autoInviteHealingApp : undefined,
    });

    return NextResponse.json({
      status: 'ok',
      config: updated,
      snapshot: await getZnanyLekarzSnapshot(),
    });
  } catch {
    return NextResponse.json({ error: 'Nie udało się zapisać konfiguracji ZnanyLekarz' }, { status: 400 });
  }
}
