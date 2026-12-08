import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { prisma } from '@/lib/prisma';
import { getDoctorByUserId } from '@/lib/doctors';
import { getCmsState } from '@/lib/cmsStore';
import { updateVisitStatus } from './actions';

export const dynamic = 'force-dynamic';

function todayRange() {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return { start, end };
}

export default async function LekarzDzisPage() {
  const session = await getServerSession(authOptions);
  const cms = getCmsState();

  let visits: {
    id: string;
    startTime: Date;
    status: string;
    patient: { user: { name?: string | null; email: string } };
    service: { name: string };
  }[] = cms.visits.map((v) => ({
    id: v.id,
    startTime: new Date(v.startTime),
    status: v.status,
    patient: { user: { name: v.patientName, email: v.patientEmail } },
    service: { name: v.serviceName },
  }));

  if (session?.user?.id && process.env.DATABASE_URL) {
    try {
      const doctor = await getDoctorByUserId(session.user.id);
      const { start, end } = todayRange();
      const dbVisits = await prisma.visit.findMany({
        where: { doctorId: doctor.id, startTime: { gte: start, lt: end } },
        include: { patient: { include: { user: true } }, service: true },
        orderBy: { startTime: 'asc' },
      });
      if (dbVisits.length > 0) {
        visits = dbVisits;
      }
    } catch {
      // Fallback to CMS visits
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5 text-[#0f172a]">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-[#0f172a]">Wizyty dzisiaj</h1>
          <p className="text-xs text-slate-600 mt-0.5">
            Harmonogram gabinetu BM Clinic · ul. Targowa 44, Warszawa
          </p>
        </div>
        <a
          href="/vault/index.html"
          className="inline-flex items-center gap-1.5 rounded-xl bg-violet-700 hover:bg-violet-600 px-4 py-2 text-xs font-bold text-white shadow transition no-underline"
        >
          🟣 Otwórz Chronos Vault
        </a>
      </div>

      {visits.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm font-medium text-slate-700 shadow-sm">
          Brak zaplanowanych wizyt na dziś.
        </div>
      ) : (
        <ul className="space-y-3">
          {visits.map((v) => (
            <li
              key={v.id}
              className="rounded-2xl border border-slate-200 bg-white flex flex-col gap-3 p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-bold text-base text-[#0f172a]">
                  {v.startTime.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })} —{' '}
                  {v.patient.user.name ?? v.patient.user.email}
                </p>
                <p className="text-sm font-medium text-slate-600 mt-0.5">{v.service.name}</p>
              </div>

              <form action={updateVisitStatus.bind(null, v.id)} className="flex items-center gap-2">
                <select
                  name="status"
                  defaultValue={v.status}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-[#0f172a] focus:border-slate-900 focus:outline-none"
                >
                  <option value="CONFIRMED">Potwierdzona</option>
                  <option value="COMPLETED">Odbyta</option>
                  <option value="CANCELLED">Anulowana</option>
                </select>
                <button
                  type="submit"
                  className="rounded-xl bg-[#1c2930] hover:bg-[#273842] px-4 py-2 text-sm font-bold text-white shadow-sm transition cursor-pointer"
                >
                  Zapisz
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
