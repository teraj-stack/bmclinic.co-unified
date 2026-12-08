import Link from 'next/link';
import { requireRole } from '@/lib/authGuard';

export default async function LekarzLayout({ children }: { children: React.ReactNode }) {
  await requireRole(['DOCTOR', 'ADMIN']);

  return (
    <div className="flex min-h-screen flex-col sm:flex-row bg-[#f4f6f9] text-[#0f172a]">
      <aside className="w-full shrink-0 border-b border-slate-800 bg-[#101824] text-slate-100 p-4 sm:w-64 sm:border-r sm:border-b-0">
        <div className="mb-4 pb-3 border-b border-white/10">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300">
            BM Clinic · Gabinet
          </div>
          <div className="text-base font-bold text-white mt-0.5">Panel Lekarza</div>
        </div>
        <nav className="flex flex-row flex-wrap gap-2 sm:flex-col">
          <Link
            href="/lekarz"
            className="rounded-xl px-3.5 py-2.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 transition no-underline"
          >
            🩺 Wizyty dzisiaj
          </Link>
          <Link
            href="/lekarz/kalendarz"
            className="rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition no-underline"
          >
            📅 Kalendarz i godziny
          </Link>
          <Link
            href="/lekarz/protokoly"
            className="rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition no-underline"
          >
            ⚡ Protokoły laserowe
          </Link>
          <a
            href="/vault/index.html"
            className="rounded-xl px-3.5 py-2.5 text-xs font-bold text-white bg-violet-700 hover:bg-violet-600 shadow transition no-underline"
          >
            🟣 Chronos Vault (pełny)
          </a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/taskkill/index.html?map=scalenie-3016"
            className="rounded-xl px-3.5 py-2.5 text-xs font-semibold text-teal-100 bg-[#0B3037] hover:bg-[#134E5E] border border-teal-400/35 transition no-underline"
          >
            🌿 Duża Mapa Myśli
          </a>
          <Link
            href="/admin"
            className="mt-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-amber-200 border border-amber-400/35 hover:bg-amber-400/10 transition no-underline"
          >
            ← 5 Rozet (Admin)
          </Link>
        </nav>
      </aside>
      <main className="flex-1 p-5 sm:p-8 bg-[#f4f6f9] text-[#0f172a]">{children}</main>
    </div>
  );
}
