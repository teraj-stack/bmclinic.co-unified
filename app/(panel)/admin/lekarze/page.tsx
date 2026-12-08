import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { getDoctorsCatalog } from '@/lib/servicesCatalog';

export const dynamic = 'force-dynamic';

export default async function AdminDoctorsPage() {
  let doctors: {
    id: string;
    name: string;
    specialization: string;
    googleRefreshTokenEnc?: string | null;
  }[] = [];

  if (process.env.DATABASE_URL) {
    try {
      const dbDoctors = await prisma.doctor.findMany({ include: { user: true } });
      doctors = dbDoctors.map((d) => ({
        id: d.id,
        name: d.user.name ?? d.user.email ?? 'Jan Bujok',
        specialization: d.specialization,
        googleRefreshTokenEnc: d.googleRefreshTokenEnc,
      }));
    } catch {
      doctors = [];
    }
  }

  if (doctors.length === 0) {
    const fallback = await getDoctorsCatalog();
    doctors = fallback.map((d) => ({
      id: d.id,
      name: d.name,
      specialization: d.specialization,
      googleRefreshTokenEnc: null,
    }));
  }

  return (
    <div className="space-y-5 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#111823] p-5 shadow-lg">
        <div>
          <h1 className="text-2xl font-bold text-white">Lekarze i grafiki przyjęć</h1>
          <p className="text-xs text-slate-300 mt-1">
            Zarządzanie zespołem medycznym BM Clinic oraz integracją z Kalendarzem Google.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/lekarz"
            className="rounded-xl border border-sky-400/50 bg-sky-500/20 px-4 py-2 text-xs font-bold text-sky-100 hover:bg-sky-500/30 transition no-underline"
          >
            🩺 Otwórz Wizyty Lekarza
          </Link>
          <a
            href="/vault/index.html"
            className="rounded-xl border border-violet-400/60 bg-violet-700 px-4 py-2 text-xs font-bold text-white hover:bg-violet-600 transition no-underline"
          >
            🟣 Otwórz Chronos Vault
          </a>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-white/15 bg-[#111823] shadow-lg">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/15 bg-white/5 text-xs uppercase tracking-wider text-amber-200">
              <th className="px-5 py-3.5 font-bold">Imię i nazwisko</th>
              <th className="px-5 py-3.5 font-bold">Specjalizacja</th>
              <th className="px-5 py-3.5 font-bold">Kalendarz Google</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {doctors.map((d) => (
              <tr key={d.id} className="hover:bg-white/[0.04] transition-colors">
                <td className="px-5 py-4 font-semibold text-white">{d.name}</td>
                <td className="px-5 py-4 text-slate-200">{d.specialization}</td>
                <td className="px-5 py-4">
                  {d.googleRefreshTokenEnc ? (
                    <span className="inline-flex items-center rounded-full border border-emerald-400/40 bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-200">
                      ✓ Połączony
                    </span>
                  ) : (
                    <a
                      className="inline-flex items-center rounded-xl border border-sky-400/50 bg-sky-500/20 px-3 py-1.5 text-xs font-bold text-sky-200 hover:bg-sky-500/30 transition no-underline"
                      href={`/api/auth/google?doctorId=${d.id}`}
                    >
                      Połącz konto Google
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
