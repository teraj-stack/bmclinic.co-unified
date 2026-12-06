import { NextRequest, NextResponse } from 'next/server';
import {
  buildVisitBookingWelcomeEmail,
  buildVisitReminderEmail,
  dispatchSingleVisitReminder,
  processDueVisitReminders,
} from '@/lib/patientEmailTemplates';
import { getAutomationSummary } from '@/lib/patientAutomationStore';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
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
