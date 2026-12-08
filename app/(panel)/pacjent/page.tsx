import BioelectricWaitingRoomBadge from '@/components/pacjent/BioelectricWaitingRoomBadge';
import Link from 'next/link';
import { Calendar, Clock } from 'lucide-react';
import { getPatientSession } from '@/lib/patientSession';
import { prisma } from '@/lib/prisma';
import { getPatientByUserId } from '@/lib/patients';
import { getCmsState } from '@/lib/cmsStore';
import { cancelVisit } from './actions';

export const dynamic = 'force-dynamic';

export default async function PacjentDashboard() {
  const patientSession = await getPatientSession();
  const cms = getCmsState();

  let visits: {
    id: string;
    startTime: Date;
    status: string;
    doctor: { user: { name?: string | null; email: string } };
    service: { name: string };
  }[] = cms.visits.map((v) => ({
    id: v.id,
    startTime: new Date(v.startTime),
    status: v.status,
    doctor: { user: { name: v.doctorName, email: 'kontakt@bujokmedical.pl' } },
    service: { name: v.serviceName },
  }));

  if (patientSession?.id && process.env.DATABASE_URL) {
    try {
      const patient = await getPatientByUserId(patientSession.id);
      const dbVisits = await prisma.visit.findMany({
        where: { patientId: patient.id },
        include: { doctor: { include: { user: true } }, service: true },
        orderBy: { startTime: 'asc' },
      });
      if (dbVisits.length > 0) {
        visits = dbVisits;
      }
    } catch {
      // Fallback to CMS visits
    }
  }

  const now = new Date();
  const upcoming = visits.filter((v) => v.startTime >= now && v.status !== 'CANCELLED');
  const past = visits.filter((v) => v.startTime < now || v.status === 'CANCELLED');

  return (
    <div className="space-y-6">
      <section className="strefa-pearl-card rounded-[26px] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#c5d4ee]/60 pb-4">
          <div className="flex items-center gap-3">
            <div className="strefa-pearl-emblem flex h-10 w-10 items-center justify-center rounded-xl">
              <Calendar className="h-5 w-5 text-[#2563eb]" />
            </div>
            <div>
              <h1 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#0c1324]">
                Nadchodzące wizyty
              </h1>
              <p className="text-xs text-[#5b6987]">Harmonogram Twoich konsultacji w BM Clinic</p>
            </div>
          </div>
          <Link href="/rezerwacja" className="strefa-cobalt-cta rounded-full px-4 py-2 text-xs font-bold">
            + Umów nową wizytę
          </Link>
        </div>

        {upcoming.length === 0 ? (
          <div className="strefa-pearl-subcard rounded-2xl p-6 text-center text-sm text-[#46536e]">
            Brak zaplanowanych wizyt.
          </div>
        ) : (
          <ul className="space-y-3">
            {upcoming.map((v) => (
              <li
                key={v.id}
                className="strefa-pearl-subcard flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <p className="font-semibold text-sm text-[#0c1324]">
                    {v.startTime.toLocaleString('pl-PL', { dateStyle: 'medium', timeStyle: 'short' })}
                  </p>
                  <p className="text-xs text-[#46536e]">
                    {v.service.name} — dr {v.doctor.user.name ?? v.doctor.user.email}
                  </p>
                </div>
                {v.status !== 'CANCELLED' && (
                  <form action={cancelVisit.bind(null, v.id)}>
                    <button
                      type="submit"
                      className="strefa-pearl-pill rounded-full px-5 py-3 text-xs font-semibold text-rose-700"
                    >
                      Odwołaj wizytę
                    </button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <BioelectricWaitingRoomBadge variant="card" />

      <section className="strefa-pearl-card rounded-[26px] p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5">
          <Clock className="h-4 w-4 text-[#2563eb]" />
          <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[#0c1324]">
            Historia wizyt
          </h2>
        </div>
        {past.length === 0 ? (
          <p className="text-xs text-[#5b6987]">Brak wcześniejszych wizyt.</p>
        ) : (
          <ul className="space-y-2.5 text-xs text-[#46536e]">
            {past.map((v) => (
              <li key={v.id} className="strefa-pearl-subcard rounded-xl px-4 py-3 flex flex-wrap justify-between gap-2">
                <span className="font-semibold text-[#0c1324]">
                  {v.startTime.toLocaleDateString('pl-PL')} — {v.service.name}
                </span>
                <span className="rounded-full bg-blue-50 border border-blue-200/80 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#1d4ed8]">
                  {v.status === 'COMPLETED' ? 'Odbyta' : 'Anulowana'}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
