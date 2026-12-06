import nodemailer from 'nodemailer';
import {
  logOutboxEmail,
  listDueScheduledReminders,
  markReminderDispatched,
  recordFunnelEvent,
  type AccountScope,
  type PatientEmailOutboxItem,
  type ScheduledVisitReminder,
} from '@/lib/patientAutomationStore';

interface WelcomeInput {
  to: string;
  recipientName: string;
  accountScope: AccountScope;
  interest?: string;
}

export interface VisitBookingEmailInput {
  to: string;
  patientName: string;
  serviceName: string;
  visitId: string;
  start: string;
  end?: string;
}

const INTEREST_LABELS: Record<string, string> = {
  ogolne: 'kompleksowa opieka medyczna BM Clinic',
  proktologia: 'Proktologia bez bólu i skrępowania (LHP / FiLaC / diagnostyka)',
  flebologia: 'Flebologia i leczenie naczynek (USG Doppler / EVLT / CLaCS)',
  chirurgia: 'Chirurgia jednego dnia i opracowanie ran',
  estetyka: 'Medycyna Estetyczna i Certyfikowane Lasery',
};

function formatVisitDatePl(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString('pl-PL', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

async function trySendSmtp(params: {
  to: string;
  subject: string;
  text: string;
  html: string;
}): Promise<'sent' | 'queued_offline'> {
  const emailServer = process.env.EMAIL_SERVER?.trim();
  if (!emailServer || emailServer.includes('smtp.dostawca.pl')) {
    return 'queued_offline';
  }
  try {
    const transporter = nodemailer.createTransport(emailServer);
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'BM Clinic <rejestracja@bmclinic.net>',
      to: params.to,
      subject: params.subject,
      text: params.text,
      html: params.html,
    });
    return 'sent';
  } catch {
    return 'queued_offline';
  }
}

export function buildPatientWelcomeEmail(input: WelcomeInput) {
  const safeName = input.recipientName || 'Pacjencie';
  const focus = INTEREST_LABELS[input.interest || 'ogolne'] ?? INTEREST_LABELS.ogolne;
  const isShop = input.accountScope === 'shop';
  const subject = isShop
    ? 'BM Clinic — Twoje Konto Sklepu i E-Voucherów jest aktywne'
    : `BM Clinic — Witamy w Strefie Pacjenta, ${safeName}`;

  const previewText = isShop
    ? 'Szybki dostęp do zamówień, zestawów CML i płatności Przelewy24 w BM Clinic.'
    : `Twoje materiały przygotowawcze, checklisty i aplikacja Spokojne Gojenie (${focus}) są gotowe.`;

  const htmlBody = `<!DOCTYPE html>
<html lang="pl">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:24px;background:#0e1116;font-family:Inter,Arial,sans-serif;color:#f3f4f6;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#14171f;border:1px solid rgba(212,175,55,0.38);border-radius:18px;overflow:hidden;">
    <tr>
      <td style="padding:28px 32px;background:linear-gradient(135deg,#0b0c10 0%,#1a1d26 100%);border-bottom:1px solid rgba(212,175,55,0.3);">
        <div style="font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#d4af37;font-weight:700;">BM CLINIC · UL. TARGOWA 44, WARSZAWA</div>
        <h1 style="margin:10px 0 0;font-size:22px;line-height:1.35;color:#f6ecd7;font-family:Georgia,serif;">
          ${isShop ? 'Aktywowano Konto Sklepu & E-Voucherów' : `Dzień dobry, ${safeName}`}
        </h1>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 32px;font-size:14px;line-height:1.65;color:#d4d8e2;">
        <p style="margin:0 0 14px;">Dziękujemy za skorzystanie ze Strefy Pacjenta <strong>BM Clinic</strong>.</p>
        <p style="margin:0 0 14px;">
          ${
            isShop
              ? 'Twoje odrębne <strong>Konto Sklepu</strong> pozwala wygodnie zarządzać zakupami zestawów pozabiegowych CML oraz e-voucherami zabiegowymi — niezależnie od dokumentacji medycznej.'
              : `Odblokowaliśmy dla Ciebie spersonalizowane poradniki, checklisty przygotowania do zabiegu oraz aplikację opieki pozabiegowej <strong>Spokojne Gojenie</strong> w zakresie: <strong>${focus}</strong>.`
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
        BM Clinic · ul. Targowa 44, Warszawa · Rejestracja: +48 510 432 361<br />
        Z wyrazami troski, Zespół BM Clinic
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, previewText, htmlBody };
}

export function buildVisitBookingWelcomeEmail(input: VisitBookingEmailInput) {
  const origin = (process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
  const safeName = input.patientName?.trim() || 'Pacjencie';
  const dateFormatted = formatVisitDatePl(input.start);
  const subject = `BM Clinic — Witamy i potwierdzamy zapis na wizytę (${dateFormatted})`;
  const previewText = `Potwierdzenie terminu wizyty (${input.serviceName}), przewodnik przygotowania oraz opieka Milenki w BM Clinic.`;

  const htmlBody = `<!DOCTYPE html>
<html lang="pl">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:24px;background:#0e1116;font-family:Inter,Arial,sans-serif;color:#f3f4f6;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#14171f;border:1px solid rgba(212,175,55,0.38);border-radius:18px;overflow:hidden;">
    <tr>
      <td style="padding:28px 32px;background:linear-gradient(135deg,#0b0c10 0%,#18242c 100%);border-bottom:1px solid rgba(212,175,55,0.3);">
        <div style="font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#d4af37;font-weight:700;">BM CLINIC · POWITANIE I POTWIERDZENIE WIZYTY</div>
        <h1 style="margin:10px 0 0;font-size:22px;line-height:1.35;color:#f6ecd7;font-family:Georgia,serif;">
          Dzień dobry, ${safeName} — cieszymy się na spotkanie
        </h1>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 32px;font-size:14px;line-height:1.68;color:#d4d8e2;">
        <p style="margin:0 0 16px;">
          Dziękujemy za zapisanie się na wizytę w <strong>BM Clinic</strong>. Twój termin został zarezerwowany w naszym systemie, a na <strong>24 godziny przed wizytą</strong> prześlemy Ci automatyczne, spokojne przypomnienie.
        </p>
        <div style="margin:0 0 20px;padding:16px 20px;background:#1b2230;border:1px solid rgba(154,230,180,0.35);border-radius:14px;">
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.14em;color:#9ae6b4;font-weight:700;margin-bottom:8px;">Szczegóły Twojej wizyty</div>
          <div style="margin-bottom:6px;"><strong>Usługa / Konsultacja:</strong> ${input.serviceName}</div>
          <div style="margin-bottom:6px;"><strong>Termin:</strong> ${dateFormatted}</div>
          <div style="margin-bottom:6px;"><strong>Adres kliniki:</strong> ul. Targowa 44, Warszawa</div>
          <div style="font-size:12px;color:#9aa3b2;">Numer rezerwacji: ${input.visitId}</div>
        </div>
        <p style="margin:0 0 18px;">
          Aby wizyta przebiegła w pełnym spokoju i bez pośpiechu, przygotowaliśmy dla Ciebie <strong>Strefę Pacjenta</strong> (przewodniki przygotowania i wzory zgód) oraz aplikację opieki pozabiegowej <strong>Spokojne Gojenie</strong> prowadzoną przez naszą opiekunkę pacjentów — Panią Milenkę.
        </p>
        <div style="margin:0 0 10px;">
          <a href="https://bmclinic.net/strefa-pacjenta" style="display:inline-block;margin:0 10px 10px 0;padding:12px 20px;background:linear-gradient(180deg,#e7c667 0%,#c89f37 100%);color:#14120d;text-decoration:none;font-weight:700;border-radius:10px;font-size:13px;">
            Przewodnik przed wizytą (Strefa Pacjenta) →
          </a>
          <a href="${origin}/prowadzenie-gojenia" style="display:inline-block;margin:0 0 10px 0;padding:12px 18px;background:#1c3d30;border:1px solid rgba(154,230,180,0.45);color:#d9f9e6;text-decoration:none;font-weight:700;border-radius:10px;font-size:13px;">
            Poznaj aplikację Spokojne Gojenie →
          </a>
        </div>
        <div style="margin:14px 0 4px;border-radius:14px;overflow:hidden;border:1px solid rgba(212,175,55,0.45);background:#080706;">
          <a href="${origin}/kontakt#mapa-dojazdu" target="_blank" rel="noopener" style="display:block;text-decoration:none;">
            <img src="${origin}/brand/maps/targowa-44-obsidian-gold.png" alt="Mapa dojazdu — BM Clinic, ul. Targowa 44, Warszawa" width="536" style="display:block;width:100%;height:auto;border:0;" />
            <div style="padding:11px 16px;background:#141009;color:#f5d88e;font-size:12px;font-weight:700;text-align:center;">
              Mapa dojazdu i bezpłatny parking · ul. Targowa 44, Warszawa →
            </div>
          </a>
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:18px 32px;background:#0d0f14;border-top:1px solid rgba(255,255,255,0.08);font-size:12px;color:#9aa3b2;">
        BM Clinic · ul. Targowa 44, Warszawa · Rejestracja i opiekun pacjenta: +48 510 432 361<br />
        Z wyrazami troski, dr Jan Bujok, Pani Milenka i Zespół BM Clinic
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, previewText, htmlBody };
}

export function buildVisitReminderEmail(input: {
  patientName: string;
  serviceName: string;
  visitId: string;
  visitStart: string;
}) {
  const safeName = input.patientName?.trim() || 'Pacjencie';
  const dateFormatted = formatVisitDatePl(input.visitStart);
  const subject = `BM Clinic — Przypomnienie o zbliżającej się wizycie (${dateFormatted})`;
  const previewText = `Przypominamy o Twojej wizycie (${input.serviceName}) w BM Clinic przy ul. Targowa 44 w Warszawie.`;

  const htmlBody = `<!DOCTYPE html>
<html lang="pl">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:24px;background:#0e1116;font-family:Inter,Arial,sans-serif;color:#f3f4f6;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#14171f;border:1px solid rgba(154,230,180,0.42);border-radius:18px;overflow:hidden;">
    <tr>
      <td style="padding:28px 32px;background:linear-gradient(135deg,#0d1b18 0%,#16262e 100%);border-bottom:1px solid rgba(154,230,180,0.3);">
        <div style="font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#9ae6b4;font-weight:700;">BM CLINIC · AUTOMATYCZNE PRZYPOMNIENIE O WIZYCIE</div>
        <h1 style="margin:10px 0 0;font-size:22px;line-height:1.35;color:#f0fdf4;font-family:Georgia,serif;">
          Do zobaczenia wkrótce, ${safeName}
        </h1>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 32px;font-size:14px;line-height:1.68;color:#d4d8e2;">
        <p style="margin:0 0 16px;">
          Ciepło przypominamy o Twojej nadchodzącej wizycie w <strong>BM Clinic</strong>:
        </p>
        <div style="margin:0 0 18px;padding:16px 20px;background:#192428;border:1px solid rgba(154,230,180,0.35);border-radius:14px;">
          <div style="margin-bottom:6px;"><strong>Wizyta:</strong> ${input.serviceName}</div>
          <div style="margin-bottom:6px;"><strong>Termin:</strong> ${dateFormatted}</div>
          <div><strong>Lokalizacja:</strong> BM Clinic, ul. Targowa 44, Warszawa</div>
        </div>
        <p style="margin:0 0 10px;font-weight:700;color:#f3f4f6;">Krótka lista spokojnego przygotowania:</p>
        <ul style="margin:0 0 20px;padding-left:20px;color:#cbd5e1;">
          <li>Zabierz dokument tożsamości oraz dotychczasowe wyniki badań lub listę przyjmowanych leków.</li>
          <li>Zapraszamy ok. 10 minut przed godziną wizyty, aby spokojnie odpocząć w poczekalni.</li>
          <li>W razie pytań lub potrzeby zmiany godziny zadzwoń bezpośrednio do naszej rejestracji: <strong>+48 510 432 361</strong>.</li>
        </ul>
        <a href="https://bmclinic.net/strefa-pacjenta" style="display:inline-block;padding:12px 20px;background:linear-gradient(180deg,#9ae6b4 0%,#48bb78 100%);color:#0a2618;text-decoration:none;font-weight:700;border-radius:10px;font-size:13px;">
          Sprawdź wskazówki przed wizytą →
        </a>
      </td>
    </tr>
    <tr>
      <td style="padding:18px 32px;background:#0d0f14;border-top:1px solid rgba(255,255,255,0.08);font-size:12px;color:#9aa3b2;">
        BM Clinic · ul. Targowa 44, Warszawa · Tel. +48 510 432 361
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
  const status = await trySendSmtp({
    to: input.to,
    subject: rendered.subject,
    text: rendered.previewText,
    html: rendered.htmlBody,
  });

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

export async function dispatchVisitBookingWelcomeEmail(
  input: VisitBookingEmailInput
): Promise<PatientEmailOutboxItem | null> {
  if (!input.to || !input.to.includes('@')) return null;

  const rendered = buildVisitBookingWelcomeEmail(input);
  const status = await trySendSmtp({
    to: input.to,
    subject: rendered.subject,
    text: rendered.previewText,
    html: rendered.htmlBody,
  });

  recordFunnelEvent({
    step: 'booking_welcome_sent',
    mode: 'auto_email',
    accountScope: 'booking',
    meta: `${input.visitId}:${input.serviceName}`,
  });

  return logOutboxEmail({
    to: input.to,
    recipientName: input.patientName || 'Pacjent',
    accountScope: 'booking',
    subject: rendered.subject,
    previewText: rendered.previewText,
    htmlBody: rendered.htmlBody,
    status,
  });
}

export async function dispatchSingleVisitReminder(
  rem: ScheduledVisitReminder
): Promise<PatientEmailOutboxItem | null> {
  if (!rem.patientEmail || !rem.patientEmail.includes('@')) return null;

  const rendered = buildVisitReminderEmail({
    patientName: rem.patientName,
    serviceName: rem.serviceName,
    visitId: rem.visitId,
    visitStart: rem.visitStart,
  });

  const status = await trySendSmtp({
    to: rem.patientEmail,
    subject: rendered.subject,
    text: rendered.previewText,
    html: rendered.htmlBody,
  });

  markReminderDispatched(rem.id, status);

  return logOutboxEmail({
    to: rem.patientEmail,
    recipientName: rem.patientName || 'Pacjent',
    accountScope: 'reminder',
    subject: rendered.subject,
    previewText: rendered.previewText,
    htmlBody: rendered.htmlBody,
    status,
  });
}

export async function processDueVisitReminders(): Promise<{
  processedCount: number;
  dispatchedIds: string[];
}> {
  const due = listDueScheduledReminders();
  const dispatchedIds: string[] = [];
  for (const rem of due) {
    await dispatchSingleVisitReminder(rem);
    dispatchedIds.push(rem.id);
  }
  return {
    processedCount: dispatchedIds.length,
    dispatchedIds,
  };
}
