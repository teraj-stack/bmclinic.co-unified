import Link from 'next/link';
import { requireRole } from '@/lib/authGuard';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole('ADMIN');

  return (
    <div className="admin-crisp-shell relative z-10 flex min-h-screen flex-col bg-[#0a0f16] text-[#f8fafc] sm:flex-row">
      <style>{`
        #bm-unified-backdrop { display: none !important; }
        html body .admin-crisp-shell,
        html[data-bm-skin] body .admin-crisp-shell {
          background: #0a0f16 !important;
          color: #f8fafc !important;
        }
        html body .admin-crisp-shell .glass-card,
        html[data-bm-skin] body .admin-crisp-shell .glass-card {
          background: #111823 !important;
          color: #f8fafc !important;
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
          border: 1px solid rgba(255, 255, 255, 0.16) !important;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45) !important;
        }
        html body .admin-crisp-shell .metal-chrome-edge,
        html[data-bm-skin] body .admin-crisp-shell .metal-chrome-edge {
          background: #172233 !important;
          color: #f8fafc !important;
          border: 1px solid rgba(255, 255, 255, 0.2) !important;
        }
        html body .admin-crisp-shell .metal-chrome-edge:hover,
        html[data-bm-skin] body .admin-crisp-shell .metal-chrome-edge:hover {
          background: #213148 !important;
          border-color: rgba(56, 189, 248, 0.55) !important;
        }
      `}</style>
      <aside className="w-full shrink-0 border-b border-white/15 bg-[#0d141d] p-4 sm:w-64 sm:border-r sm:border-b-0">
        <nav className="flex flex-row flex-wrap gap-2.5 text-sm sm:flex-col sm:gap-2">
          <Link href="/admin" className="rounded-lg bg-white/8 px-2.5 py-1.5 font-semibold text-white hover:bg-white/14">
            🏠 Pulpit Główny Admina
          </Link>
          <a
            href="/vault/"
            className="rounded-lg border border-indigo-400/45 bg-indigo-500/20 px-2.5 py-2 font-bold text-indigo-100 hover:bg-indigo-500/30"
          >
            🏛️ Chronos Vault (Kalendarz &amp; Głos) ↗
          </a>
          <div className="my-1 border-t border-white/12 pt-2 text-[10px] font-bold tracking-[0.18em] text-cyan-300 uppercase">
            Widoki Pełnoekranowe Holo
          </div>
          <Link href="/admin/holo/1" className="rounded-lg bg-cyan-500/15 px-2.5 py-1.5 font-semibold text-cyan-100 hover:bg-cyan-500/25">
            🌐 Holo 1 · Panorama 3 Baz
          </Link>
          <Link href="/admin/holo/2" className="rounded-lg bg-cyan-500/15 px-2.5 py-1.5 font-semibold text-cyan-100 hover:bg-cyan-500/25">
            🌐 Holo 2 · Stół Lewy (AI)
          </Link>
          <Link href="/admin/holo/3" className="rounded-lg bg-cyan-500/15 px-2.5 py-1.5 font-semibold text-cyan-100 hover:bg-cyan-500/25">
            🌐 Holo 3 · Stół Prawy (LP)
          </Link>
          <div className="my-1 border-t border-white/12 pt-2 text-[10px] font-bold tracking-[0.18em] text-amber-300 uppercase">
            3 Bazy Danych &amp; Moduły
          </div>
          <Link href="/admin/artykuly-ai" className="rounded-lg px-2.5 py-1.5 font-semibold text-amber-200 hover:bg-white/10">
            ✨ Baza 1 · 44 Frazy &amp; Blog AI
          </Link>
          <Link href="/admin/opieka-gojenie" className="rounded-lg px-2.5 py-1.5 font-semibold text-emerald-200 hover:bg-white/10">
            😊 Baza 2 · Opieka Milenki
          </Link>
          <a href="/myskincode-tool" className="rounded-lg px-2.5 py-1.5 font-semibold text-sky-200 hover:bg-white/10">
            📱 Baza 3 · MySkinCode (QR) ↗
          </a>
          <div className="my-1 border-t border-white/12 pt-2 text-[10px] font-bold tracking-[0.18em] text-slate-300 uppercase">
            Administracja Kliniki
          </div>
          <Link href="/admin/uslugi" className="rounded-lg px-2.5 py-1.5 text-slate-100 hover:bg-white/10">Usługi &amp; Cennik</Link>
          <Link href="/admin/magazyn" className="rounded-lg px-2.5 py-1.5 text-slate-100 hover:bg-white/10">Magazyn &amp; Sklep CML</Link>
          <Link href="/admin/lekarze" className="rounded-lg px-2.5 py-1.5 text-slate-100 hover:bg-white/10">Lekarze</Link>
          <Link href="/admin/zamowienia" className="rounded-lg px-2.5 py-1.5 text-slate-100 hover:bg-white/10">Zamówienia</Link>
          <Link href="/admin/znanylekarz" className="rounded-lg bg-teal-500/15 px-2.5 py-1.5 font-semibold text-teal-200 hover:bg-teal-500/25">🩺 Integracja ZnanyLekarz</Link>
          <Link href="/admin/bezpieczenstwo" className="rounded-lg px-2.5 py-1.5 text-slate-100 hover:bg-white/10">2FA &amp; Raporty</Link>
          <Link href="/diagnostyka-3d" className="rounded-lg bg-cyan-500/15 px-2.5 py-1.5 font-semibold text-cyan-200 hover:bg-cyan-500/25">📷 Skaner 3D DepthSender</Link>
          <a href="/lumadepth/" className="rounded-lg px-2.5 py-1.5 text-amber-200 hover:bg-white/10">Nakładka LumaDepth 3D ↗</a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/taskkill/index.html?map=scalenie-3016" className="rounded-lg px-2.5 py-1.5 text-slate-100 hover:bg-white/10">Drzewo Myśli ↗</a>
          <Link href="/prowadzenie-gojenia" className="rounded-lg px-2.5 py-1.5 text-emerald-200 hover:bg-white/10">Podgląd Aplikacji Gojenia ↗</Link>
          <Link href="/ikony-telefon" className="rounded-lg px-2.5 py-1.5 text-emerald-300 hover:bg-white/10">📲 Pakiet Ikon na Telefon ↗</Link>
        </nav>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
