import nodemailer from 'nodemailer';
import { NextRequest, NextResponse } from 'next/server';
import { buildPreOpProcedureEmail } from '@/lib/preOpProcedureEmails';
import { logOutboxEmail } from '@/lib/patientAutomationStore';
import { denyUnauthorized } from '@/lib/authGuard';
import { assertSuperagentSafePayload } from '@/lib/superagentEngine';

export const dynamic = 'force-dynamic';

const SIMPLE_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: NextRequest) {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;

  try {
    const body = await req.json();
    const to = String(body.to || '').trim();
    const patientName = String(body.patientName || 'Pacjencie').trim();
    const consentCode = String(body.consentCode || 'P03').trim();
    const procedureDateLabel = String(body.procedureDateLabel || '').trim();
    const customDoctorNote = String(body.customDoctorNote || '').trim();

    if (!to || !SIMPLE_EMAIL_RE.test(to) || /[\r\n]/.test(to)) {
      return NextResponse.json(
        { ok: false, error: 'Podaj prawidłowy adres e-mail pacjenta.' },
        { status: 400 }
      );
    }

    const safety = assertSuperagentSafePayload({
      to,
      patientName,
      consentCode,
      procedureDateLabel,
      customDoctorNote,
    });
    if (!safety.allowed) {
      return NextResponse.json(
        { ok: false, error: safety.verdict.reasoning, cwe_codes: safety.verdict.cwe_codes },
        { status: 403 }
      );
    }

    const origin = req.nextUrl.origin || process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const rendered = buildPreOpProcedureEmail({
      patientName,
      consentCode,
      procedureDateLabel,
      customDoctorNote,
      baseUrl: origin,
    });

    let status: 'sent' | 'queued_offline' = 'queued_offline';
    const emailServer = process.env.EMAIL_SERVER?.trim();
    if (emailServer && !emailServer.includes('smtp.dostawca.pl')) {
      try {
        const transporter = nodemailer.createTransport(emailServer);
        await transporter.sendMail({
          from: process.env.EMAIL_FROM || 'BM Clinic <kontakt@bmclinic.co>',
          to,
          subject: rendered.subject,
          text: rendered.previewText,
          html: rendered.htmlBody,
        });
        status = 'sent';
      } catch {
        status = 'queued_offline';
      }
    }

    const outboxItem = logOutboxEmail({
      to,
      recipientName: patientName,
      accountScope: 'booking',
      subject: rendered.subject,
      previewText: rendered.previewText,
      htmlBody: rendered.htmlBody,
      status,
    });

    return NextResponse.json({
      ok: true,
      status,
      outboxId: outboxItem.id,
      subject: rendered.subject,
      consentCode: rendered.doc.code,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Błąd podczas przygotowania wiadomości przedzabiegowej.' },
      { status: 500 }
    );
  }
}
