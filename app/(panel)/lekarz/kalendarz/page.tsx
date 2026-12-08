import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { getDoctorByUserId } from '@/lib/doctors';
import { updateWorkHours } from '../actions';

export const dynamic = 'force-dynamic';

export default async function LekarzKalendarzPage() {
  const session = await getServerSession(authOptions);
  let doctor: {
    id: string;
    googleRefreshTokenEnc?: string | null;
    googleCalendarId?: string | null;
    workStartHour: number;
    workEndHour: number;
  } = {
    id: 'dr-jan-bujok',
    googleRefreshTokenEnc: null,
    googleCalendarId: 'primary',
    workStartHour: 9,
    workEndHour: 19,
  };

  if (session?.user?.id && process.env.DATABASE_URL) {
    try {
      doctor = await getDoctorByUserId(session.user.id);
    } catch {
      // Fallback to default doctor profile
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 text-[#0f172a]">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
        <h1 className="text-xl font-bold text-[#0f172a]">Kalendarz Google</h1>
        {doctor.googleRefreshTokenEnc ? (
          <p className="text-sm font-semibold text-emerald-700">
            Twój kalendarz Google jest połączony ({doctor.googleCalendarId}).
          </p>
        ) : (
          <>
            <p className="text-sm text-slate-600">
              Połącz swoje konto Google Calendar, aby system automatycznie sprawdzał Twoją dostępność.
            </p>
            <a
              href={`/api/auth/google?doctorId=${doctor.id}`}
              className="mt-2 inline-block rounded-xl bg-[#1c2930] hover:bg-[#273842] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition no-underline"
            >
              Połącz konto Google
            </a>
          </>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
        <h2 className="text-lg font-bold text-[#0f172a]">Godziny przyjęć</h2>
        <form action={updateWorkHours} className="mt-2 flex flex-wrap items-end gap-4">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Od (godz.)
            <input
              type="number"
              name="workStartHour"
              min={0}
              max={23}
              defaultValue={doctor.workStartHour}
              className="mt-1.5 block w-24 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-[#0f172a]"
            />
          </label>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Do (godz.)
            <input
              type="number"
              name="workEndHour"
              min={1}
              max={24}
              defaultValue={doctor.workEndHour}
              className="mt-1.5 block w-24 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-[#0f172a]"
            />
          </label>
          <button
            type="submit"
            className="rounded-xl bg-[#1c2930] hover:bg-[#273842] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition cursor-pointer"
          >
            Zapisz godziny
          </button>
        </form>
      </div>
    </div>
  );
}
