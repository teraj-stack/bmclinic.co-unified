import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  buildVisitBookingWelcomeEmail,
  buildVisitReminderEmail,
  dispatchSingleVisitReminder,
  processDueVisitReminders,
} from '@/lib/patientEmailTemplates';
import { getAutomationSummary } from '@/lib/patientAutomationStore';
import { denyUnauthorized } from '@/lib/authGuard';

export const dynamic = 'force-dynamic';

function hasValidCronSecret(req: NextRequest): boolean {
  const configured = process.env.CRON_SECRET?.trim();
  if (!configured) return false;
  const auth = req.headers.get('authorization') || '';
  const expected = `Bearer ${configured}`;
  const a = crypto.createHash('sha256').update(auth, 'utf8').digest();
  const b = crypto.createHash('sha256').update(expected, 'utf8').digest();
  return crypto.timingSafeEqual(a, b);
}

async function ensureAuthorized(req: NextRequest): Promise<Response | null> {
  if (hasValidCronSecret(req)) return null;
  return denyUnauthorized(['ADMIN', 'DOCTOR']);
}

export async function GET(req: NextRequest) {
  const denied = await ensureAuthorized(req);
  if (denied) return denied;
  const preview = req.nextUrl.searchParams.get('preview');
  if (preview === 'welcome' || preview === 'reminder') {
    const sampleStart = new Date(Date.now() + 24 * 3600 * 1000).toISOString();
    const html =
      preview === 'welcome'
        ? buildVisitBookingWelcomeEmail({
            to: 'pacjent@przyklad.pl',
            patientName: 'Pani Katarzyna',
            serviceName: 'Konsultacja specjalistyczna BM Clinic',
            visitId: 'bm-podglad',
            start: sampleStart,
          }).htmlBody
        : buildVisitReminderEmail({
            patientName: 'Pani Katarzyna',
            serviceName: 'Konsultacja specjalistyczna BM Clinic',
            visitId: 'bm-podglad',
            visitStart: sampleStart,
          }).htmlBody;
    return new NextResponse(html, {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  }

  const processed = await processDueVisitReminders();
  const summary = getAutomationSummary();
  return NextResponse.json({
    status: 'ok',
    processedCount: processed.processedCount,
    dispatchedIds: processed.dispatchedIds,
    scheduledRemindersCount: summary.scheduledRemindersCount,
    scheduledReminders: summary.scheduledReminders,
    recentEmails: summary.recentEmails,
  });
}

export async function POST(req: NextRequest) {
  const denied = await ensureAuthorized(req);
  if (denied) return denied;

  try {
    const body = await req.json().catch(() => ({}));
    if (body?.action === 'dispatch-reminder-now' && body?.reminderId) {
      const summary = getAutomationSummary();
      const target = summary.scheduledReminders.find((r) => r.id === body.reminderId);
      if (!target) {
        return NextResponse.json({ error: 'Nie znaleziono przypomnienia' }, { status: 404 });
      }
      const mail = await dispatchSingleVisitReminder(target);
      return NextResponse.json({ status: 'ok', dispatched: mail });
    }

    const processed = await processDueVisitReminders();
    return NextResponse.json({ status: 'ok', ...processed });
  } catch {
    return NextResponse.json({ error: 'Błąd przetwarzania przypomnień' }, { status: 500 });
  }
}
