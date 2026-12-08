import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import nodemailer from 'nodemailer';
import { createCalendarEvent } from '@/lib/googleCalendar';
import { getDoctorCalendarCreds } from '@/lib/doctors';
import { savePendingVisit } from '@/lib/visits';
import { getServiceById } from '@/lib/servicesCatalog';
import { getTeleporadaById } from '@/lib/teleporadyCatalog';
import { assertSuperagentSafePayload } from '@/lib/superagentEngine';
import {
  dispatchVisitBookingWelcomeEmail,
  processDueVisitReminders,
} from '@/lib/patientEmailTemplates';
import { recordFunnelEvent, scheduleVisitReminder } from '@/lib/patientAutomationStore';

const BOOKING_DEPOSIT_GROSZE = 5000; // Przedpłata rezerwacyjna 50 zł

async function persistBookingLocally(record: Record<string, unknown>) {
  try {
    const dir = path.join(process.cwd(), 'data');
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(
      path.join(dir, 'patient-bookings.jsonl'),
      JSON.stringify(record) + '\n',
      'utf-8'
    );
  } catch (err) {
    console.error('[booking] local ledger write failed:', err);
  }
}

async function sendClinicReceptionNotification(params: {
  visitId: string;
  serviceName: string;
  channel: 'in_clinic' | 'phone_teleporada';
  amountGrosze: number;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  patientNote?: string;
  start: string;
  end: string;
}) {
  const emailServer = process.env.EMAIL_SERVER?.trim();
  if (!emailServer || emailServer.includes('smtp.dostawca.pl')) return false;

  const from = process.env.EMAIL_FROM || 'BM Clinic <kontakt@bmclinic.co>';
  const clinicTo = process.env.CONTACT_EMAIL || 'kontakt@bmclinic.co';
  const startFormatted = new Date(params.start).toLocaleString('pl-PL', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  const isTeleporada = params.channel === 'phone_teleporada';

  try {
    const transporter = nodemailer.createTransport(emailServer);
    await transporter.sendMail({
      from,
      to: clinicTo,
      replyTo: params.patientEmail,
      subject: isTeleporada
        ? `[BM Clinic · E-Wizyta TELEFON] ${params.serviceName} (${startFormatted})`
        : `[BM Clinic] Nowa rezerwacja wizyty: ${params.serviceName} (${startFormatted})`,
      text: [
        `ID rezerwacji: ${params.visitId}`,
        `Tryb: ${isTeleporada ? 'TELEPORADA TELEFONICZNA (lekarz dzwoni do pacjenta)' : 'Wizyta stacjonarna (ul. Targowa 44, Warszawa)'}`,
        `Usługa: ${params.serviceName}`,
        `Termin: ${startFormatted}`,
        isTeleporada
          ? `Kwota e-wizyty: ${(params.amountGrosze / 100).toFixed(2)} zł`
          : `Przedpłata rezerwacyjna: 50,00 zł`,
        `Pacjent: ${params.patientName || '(nie podano)'}`,
        `Telefon: ${params.patientPhone || '(nie podano)'}`,
        `E-mail: ${params.patientEmail}`,
        params.patientNote ? `Notatka pacjenta: ${params.patientNote}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
    });
    return true;
  } catch (err) {
    console.error('[booking] SMTP notification failed:', err);
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      doctorId,
      serviceId,
      channel: rawChannel,
      patientEmail,
      patientPhone = '',
      patientName = '',
      patientNote = '',
      start,
      end,
    } = body;

    if (!doctorId || !serviceId || !patientEmail || !start || !end) {
      return NextResponse.json({ error: 'Brak wymaganych danych rezerwacji' }, { status: 400 });
    }

    const safety = assertSuperagentSafePayload({
      doctorId,
      serviceId,
      patientEmail,
      patientPhone,
      patientName,
      patientNote,
    });
    if (!safety.allowed) {
      return NextResponse.json(
        { error: safety.verdict.reasoning, cwe_codes: safety.verdict.cwe_codes },
        { status: 403 }
      );
    }

    const teleporada = getTeleporadaById(String(serviceId));
    const service = teleporada ? null : await getServiceById(serviceId);
    if (!service && !teleporada) {
      return NextResponse.json({ error: 'Nie znaleziono wybranej usługi' }, { status: 404 });
    }

    const channel: 'in_clinic' | 'phone_teleporada' =
      rawChannel === 'phone_teleporada' || Boolean(teleporada) ? 'phone_teleporada' : 'in_clinic';

    const cleanPhone = String(patientPhone).trim();
    if (channel === 'phone_teleporada' && cleanPhone.replace(/[^\d+]/g, '').length < 9) {
      return NextResponse.json(
        { error: 'Dla teleporady telefonicznej wymagany jest poprawny numer telefonu.' },
        { status: 400 }
      );
    }

    const resolvedServiceName = teleporada
      ? `Teleporada telefoniczna: ${teleporada.name}`
      : service!.name;
    const amountGrosze = teleporada ? teleporada.priceGrosze : BOOKING_DEPOSIT_GROSZE;

    let visitId = `bm-${randomUUID()}`;
    let storedInDb = false;

    if (process.env.DATABASE_URL && process.env.GOOGLE_CLIENT_ID) {
      try {
        const { refreshToken, calendarId } = await getDoctorCalendarCreds(doctorId);

        const event = await createCalendarEvent(refreshToken, calendarId, {
          summary: `${resolvedServiceName}${patientName ? ` — ${patientName}` : ''}${channel === 'phone_teleporada' ? ` (${cleanPhone})` : ''} [BM Clinic]`,
          start,
          end,
          attendeeEmail: patientEmail,
        });

        if (service) {
          const visit = await savePendingVisit({
            doctorId,
            serviceId,
            patientEmail,
            start,
            end,
            googleEventId: event.id ?? undefined,
          });
          visitId = visit.id;
          storedInDb = true;
        }
      } catch {
        // Fallback to local durable ledger + outbox so no patient request is ever lost
      }
    }

    const cleanEmail = String(patientEmail).trim();
    const cleanName = String(patientName).trim();
    const cleanNote = String(patientNote).trim().slice(0, 300);

    const bookingRecord = {
      visitId,
      createdAt: new Date().toISOString(),
      channel,
      doctorId,
      serviceId,
      serviceName: resolvedServiceName,
      patientName: cleanName,
      patientPhone: cleanPhone,
      patientEmail: cleanEmail,
      patientNote: cleanNote,
      start,
      end,
      depositRequiredGrosze: amountGrosze,
      depositStatus: 'PENDING_DEPOSIT',
      storedInDb,
    };

    await persistBookingLocally(bookingRecord);

    // 1. Powiadomienie dla rejestracji BM Clinic
    const emailSent = await sendClinicReceptionNotification({
      visitId,
      serviceName: resolvedServiceName,
      channel,
      amountGrosze,
      patientName: cleanName,
      patientEmail: cleanEmail,
      patientPhone: cleanPhone,
      patientNote: cleanNote,
      start,
      end,
    });

    // 2. Automatyczny mail powitalny z potwierdzeniem wizyty dla pacjenta
    const welcomeMail = await dispatchVisitBookingWelcomeEmail({
      to: cleanEmail,
      patientName: cleanName,
      serviceName:
        channel === 'phone_teleporada'
          ? `${resolvedServiceName} (lekarz zadzwoni pod numer ${cleanPhone})`
          : resolvedServiceName,
      visitId,
      start,
      end,
    });

    // 3. Automatyczne zaplanowanie maila przypominającego na 24h przed wizytą
    const reminder = scheduleVisitReminder({
      visitId,
      patientEmail: cleanEmail,
      patientName: cleanName,
      serviceName: resolvedServiceName,
      visitStart: start,
    });
    recordFunnelEvent({
      step: 'booking_reminder_scheduled',
      mode: channel === 'phone_teleporada' ? 'teleporada_phone_24h' : 'auto_24h',
      accountScope: 'reminder',
      meta: `${visitId}:${reminder.remindAt}`,
    });

    // Przy okazji obsłuż ewentualne zaległe przypomnienia w kolejce
    processDueVisitReminders().catch(() => {});

    return NextResponse.json({
      status: 'ok',
      visitId,
      channel,
      depositRequiredGrosze: amountGrosze,
      depositStatus: 'PENDING_DEPOSIT',
      storedInDb,
      savedLocally: true,
      emailSent,
      patientWelcomeEmail: welcomeMail
        ? { id: welcomeMail.id, status: welcomeMail.status, subject: welcomeMail.subject }
        : null,
      visitReminder: {
        id: reminder.id,
        remindAt: reminder.remindAt,
        status: reminder.status,
      },
    });
  } catch {
    return NextResponse.json({ error: 'Nie udało się utworzyć rezerwacji' }, { status: 502 });
  }
}
