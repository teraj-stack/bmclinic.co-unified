import { denyUnauthorized } from '@/lib/authGuard';
import { NextRequest, NextResponse } from 'next/server';
import { looksLikeEmail } from '@/lib/patientZoneStore';
import { recordFunnelEvent, type AccountScope } from '@/lib/patientAutomationStore';
import { buildPatientWelcomeEmail, dispatchWelcomeEmail } from '@/lib/patientEmailTemplates';
import { assertSuperagentSafePayload } from '@/lib/superagentEngine';

export async function POST(req: NextRequest) {
  const denied = await denyUnauthorized('ADMIN');
  if (denied) return denied;

  try {
    const body = await req.json();
    const to = String(body?.email ?? '').trim().toLowerCase();
    const recipientName = String(body?.name ?? 'Pacjencie').trim() || 'Pacjencie';
    const interest = String(body?.interest ?? 'proktologia').trim() || 'proktologia';
    const accountScope: AccountScope = body?.accountScope === 'shop' ? 'shop' : 'patient';

    if (!looksLikeEmail(to)) {
      return NextResponse.json({ error: 'Podaj poprawny adres e-mail odbiorcy.' }, { status: 400 });
    }

    const safety = assertSuperagentSafePayload({ to, recipientName, interest });
    if (!safety.allowed) {
      return NextResponse.json(
        { error: safety.verdict.reasoning, cwe_codes: safety.verdict.cwe_codes },
        { status: 403 },
      );
    }

    const rendered = buildPatientWelcomeEmail({
      to,
      recipientName,
      accountScope,
      interest,
    });
    const outbox = await dispatchWelcomeEmail({
      to,
      recipientName,
      accountScope,
      interest,
    });

    recordFunnelEvent({
      step: 'registered',
      mode: 'test_email',
      accountScope,
      meta: `Test email (${interest}) -> ${outbox?.status ?? 'queued_offline'}`,
    });

    return NextResponse.json({
      ok: true,
      status: outbox?.status ?? 'queued_offline',
      smtpConfigured: outbox?.status === 'sent',
      subject: rendered.subject,
      previewText: rendered.previewText,
      htmlBody: rendered.htmlBody,
    });
  } catch {
    return NextResponse.json(
      { error: 'Nie udało się wygenerować ani wysłać wiadomości testowej.' },
      { status: 500 },
    );
  }
}
