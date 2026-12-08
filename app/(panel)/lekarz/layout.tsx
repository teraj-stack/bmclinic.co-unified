import Link from 'next/link';
import { requireRole } from '@/lib/authGuard';
import GeminiPanelAssistant from '@/components/ai/GeminiPanelAssistant';

export default async function LekarzLayout({ children }: { children: React.ReactNode }) {
  await requireRole(['DOCTOR', 'ADMIN']);

  return (
    <div className="flex min-h-screen flex-col sm:flex-row">
      <aside
        className="w-full shrink-0 border-b p-4 sm:w-56 sm:border-r sm:border-b-0"
        style={{ borderColor: 'var(--border-color)' }}
      >
        <nav className="flex flex-row gap-4 sm:flex-col sm:gap-2">
          <Link href="/lekarz">Dziś</Link>
          <Link href="/lekarz/kalendarz">Kalendarz</Link>
          <Link href="/lekarz/protokoly">Protokoły laserowe</Link>
          <Link href="/vault">Chronos Lite</Link>
        </nav>
      </aside>
      <main className="flex-1 p-6">{children}</main>
      <GeminiPanelAssistant />
    </div>
  );
}
