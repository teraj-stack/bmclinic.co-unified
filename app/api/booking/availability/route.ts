import { NextRequest, NextResponse } from 'next/server';
import { checkAvailability } from '@/lib/googleCalendar';
import { getDoctorCalendarCreds } from '@/lib/doctors';
import { getServiceById } from '@/lib/servicesCatalog';
import { getTeleporadaById } from '@/lib/teleporadyCatalog';

export async function GET(req: NextRequest) {
  const doctorId = req.nextUrl.searchParams.get('doctorId');
  const serviceId = req.nextUrl.searchParams.get('serviceId');
  const date = req.nextUrl.searchParams.get('date');

  if (!doctorId || !serviceId || !date) {
    return NextResponse.json({ error: 'Brak wymaganych parametrów' }, { status: 400 });
  }

  const service = await getServiceById(serviceId);
  const teleporada = getTeleporadaById(serviceId);
  const isTeleporada =
    Boolean(teleporada) ||
    serviceId.toLowerCase().includes('e-wizyta') ||
    serviceId.toLowerCase().includes('teleporad');
  const durationMin = isTeleporada
    ? (teleporada?.durationMin ?? service?.durationMin ?? 20)
    : (service?.durationMin ?? 30);

  let workStartHour = 9;
  let workEndHour = 19;
  let busy: { start?: string | null; end?: string | null }[] = [];

  if (process.env.DATABASE_URL && process.env.GOOGLE_CLIENT_ID) {
    try {
      const creds = await getDoctorCalendarCreds(doctorId);
      workStartHour = creds.workStartHour;
      workEndHour = creds.workEndHour;

      const dayStart = new Date(`${date}T00:00:00`);
      const checkStart = new Date(dayStart);
      checkStart.setHours(Math.min(workStartHour, 8), 0, 0, 0);
      const checkEnd = new Date(dayStart);
      checkEnd.setHours(isTeleporada ? Math.max(workEndHour, 21) : workEndHour, 0, 0, 0);

      busy = await checkAvailability(
        creds.refreshToken,
        creds.calendarId,
        checkStart.toISOString(),
        checkEnd.toISOString()
      );
    } catch {
      busy = [];
    }
  }

  const dayStart = new Date(`${date}T00:00:00`);
  const slotMs = durationMin * 60 * 1000;
  const now = new Date();

  // Teleporady: wyłącznie okna 08:00–12:00 oraz po 19:00 (19:00–21:00)
  const windows: Array<{ startHour: number; endHour: number }> = isTeleporada
    ? [
        { startHour: 8, endHour: 12 },
        { startHour: 19, endHour: 21 },
      ]
    : [{ startHour: workStartHour, endHour: workEndHour }];

  const slots: { start: string; end: string }[] = [];

  for (const win of windows) {
    const winStart = new Date(dayStart);
    winStart.setHours(win.startHour, 0, 0, 0);
    const winEnd = new Date(dayStart);
    winEnd.setHours(win.endHour, 0, 0, 0);

    for (let t = winStart.getTime(); t + slotMs <= winEnd.getTime(); t += slotMs) {
      const slotStart = new Date(t);
      const slotEnd = new Date(t + slotMs);

      const overlaps = busy.some((b) => {
        if (!b.start || !b.end) return false;
        const busyStart = new Date(b.start).getTime();
        const busyEnd = new Date(b.end).getTime();
        return slotStart.getTime() < busyEnd && slotEnd.getTime() > busyStart;
      });

      if (!overlaps && slotStart > now) {
        slots.push({ start: slotStart.toISOString(), end: slotEnd.toISOString() });
      }
    }
  }

  return NextResponse.json({ slots, isTeleporada });
}
