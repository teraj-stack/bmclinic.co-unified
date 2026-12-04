import nodemailer from 'nodemailer';
import { logOutboxEmail, type AccountScope, type PatientEmailOutboxItem } from '@/lib/patientAutomationStore';

interface WelcomeInput {
  to: string;
  recipientName: string;
  accountScope: AccountScope;
  interest?: string;
}

const INTEREST_LABELS: Record<string, string> = {
  ogolne: 'kompleksowa opieka medyczna BM Clinic',
  proktologia: 'Proktologia bez bólu i skrępowania (LHP / FiLaC / diagnostyka)',
  flebologia: 'Flebologia i leczenie naczynek (USG Doppler / EVLT / CLaCS)',
  chirurgia: 'Chirurgia jednego dnia i opracowanie ran',
  estetyka: 'Medycyna Estetyczna i Certyfikowane Lasery',
};

export function buildPatientWelcomeEmail(input: WelcomeInput) {
  const safeName = input.recipientName || 'Pacjencie';
  const focus = INTEREST_LABELS[input.interest || 'ogolne'] ?? INTEREST_LABELS.ogolne;
  const isShop = input.accountScope === 'shop';
  const subject = isShop
    ? `BM Clinic — Twoje Konto Sklepu i E-Voucherów jest aktywne`
    : `BM Clinic — Witamy w Strefie Pacjenta, ${safeName}`;

  const previewText = isShop
    ? 'Szybki dostęp do zamówień, zestawów CML i płatności Przelewy24 w BM Clinic.'
    : `Twoje materiały przygotowawcze, checklisty i dziennik gojenia (${focus}) są gotowe.`;

  const htmlBody = `<!DOCTYPE html>
<html lang="pl">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:24px;background:#0e1116;font-family:Inter,Arial,sans-serif;color:#f3f4f6;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#14171f;border:1px solid rgba(212,175,55,0.38);border-radius:18px;overflow:hidden;">
    <tr>
      <td style="padding:28px 32px;background:linear-gradient(135deg,#0b0c10 0%,#1a1d26 100%);border-bottom:1px solid rgba(212,175,55,0.3);">
        <div style="font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#d4af37;font-weight:700;">BUJOK MEDICAL · BM CLINIC WARSZAWA</div>
        <h1 style="margin:10px 0 0;font-size:22px;line-height:1.35;color:#f6ecd7;font-family:Georgia,serif;">
          ${isShop ? 'Aktywowano Konto Sklepu & E-Voucherów' : `Dzień dobry, ${safeName}`}
        </h1>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 32px;font-size:14px;line-height:1.65;color:#d4d8e2;">
        <p style="margin:0 0 14px;">Dziękujemy za skorzystanie ze Strefy Pacjenta BM Clinic.</p>
        <p style="margin:0 0 14px;">
          ${
            isShop
              ? 'Twoje odrębne <strong>Konto Sklepu</strong> pozwala wygodnie zarządzać zakupami zestawów pozabiegowych CML oraz e-voucherami zabiegowymi — niezależnie od dokumentacji medycznej.'
              : `Odblokowaliśmy dla Ciebie spersonalizowane poradniki, checklisty przygotowania do zabiegu oraz dziennik gojenia w zakresie: <strong>${focus}</strong>.`
          }
        </p>
        <p style="margin:0 0 22px;">
          Przed wizytą możesz pobrać także komplet aktualnych zgód świadomych w formacie DOCX oraz zapisać pytania do lekarza.
        </p>
        <a href="${isShop ? 'https://bmclinic.net/cennik' : 'https://bmclinic.net/strefa-pacjenta'}" style="display:inline-block;padding:12px 22px;background:linear-gradient(180deg,#e7c667 0%,#c89f37 100%);color:#14120d;text-decoration:none;font-weight:700;border-radius:10px;font-size:13px;">
          ${isShop ? 'Przejdź do Sklepu i Cennika →' : 'Otwórz swoją Strefę Pacjenta →'}
        </a>
      </td>
    </tr>
    <tr>
      <td style="padding:18px 32px;background:#0d0f14;border-top:1px solid rgba(255,255,255,0.08);font-size:12px;color:#9aa3b2;">
        ul. Branickiego 10/U6, Warszawa Wilanów · Rejestracja: +48 510 432 361<br />
        Z wyrazami troski, Zespół BM Clinic (dr Jan Bujok)
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, previewText, htmlBody };
}

export async function dispatchWelcomeEmail(input: WelcomeInput): Promise<PatientEmailOutboxItem | null> {
  if (!input.to || !input.to.includes('@')) return null;

  const rendered = buildPatientWelcomeEmail(input);
  let status: 'sent' | 'queued_offline' = 'queued_offline';

  const emailServer = process.env.EMAIL_SERVER?.trim();
  if (emailServer && !emailServer.includes('smtp.dostawca.pl')) {
    try {
      const transporter = nodemailer.createTransport(emailServer);
      await transporter.sendMail({
        from: process.env.EMAIL_FROM || 'BM Clinic <rejestracja@bmclinic.net>',
        to: input.to,
        subject: rendered.subject,
        text: rendered.previewText,
        html: rendered.htmlBody,
      });
      status = 'sent';
    } catch {
      status = 'queued_offline';
    }
  }

  return logOutboxEmail({
    to: input.to,
    recipientName: input.recipientName,
    accountScope: input.accountScope,
    subject: rendered.subject,
    previewText: rendered.previewText,
    htmlBody: rendered.htmlBody,
    status,
  });
}
