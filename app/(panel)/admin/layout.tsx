import Link from 'next/link';
import { requireRole } from '@/lib/authGuard';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole('ADMIN');

  return (
    <div className="flex min-h-screen flex-col sm:flex-row">
      <aside
        className="w-full shrink-0 border-b p-4 sm:w-56 sm:border-r sm:border-b-0"
        style={{ borderColor: 'var(--border-color)' }}
      >
        <nav className="flex flex-row gap-4 sm:flex-col sm:gap-2">
          <Link href="/admin">Pulpit</Link>
          <Link href="/admin/artykuly-ai" className="font-semibold text-amber-300">Analityka &amp; Artykuły AI</Link>
          <Link href="/admin/uslugi">Usługi</Link>
          <Link href="/admin/magazyn">Magazyn &amp; Sklep CML</Link>
          <Link href="/admin/lekarze">Lekarze</Link>
          <Link href="/admin/zamowienia">Zamówienia</Link>
          <Link href="/admin/bezpieczenstwo">2FA &amp; Raporty</Link>
          <Link href="http://localhost:3030/myskincode-tool">MySkinCode (QR &amp; Aparat)</Link>
          <Link href="http://localhost:3022/vault/">Chronos (Kalendarz / PDF / AI)</Link>
        </nav>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
