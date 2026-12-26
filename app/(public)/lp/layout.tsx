import Link from 'next/link';
import type { ReactNode } from 'react';

const JOURNEY_LINKS = [
  { href: '/blog', label: 'Blog & Wiedza', desc: 'Artykuły i poradniki' },
  { href: '/strefa-pacjenta', label: 'Strefa Pacjenta', desc: 'Gojenie i przygotowanie' },
  { href: '/lekarze', label: 'Zespół lekarski', desc: 'Dr Jan Bujok i specjaliści' },
  { href: '/e-wizyty', label: 'Teleporada telefoniczna', desc: 'Konsultacja na telefon' },
  { href: '/cennik', label: 'Cennik usług', desc: 'Pełna lista zabiegów' },
  { href: '/rezerwacja', label: 'Umów wizytę', desc: 'BM Clinic · Targowa 44' },
];

export default function LandingPagesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <nav
        aria-label="Dalsze kroki pacjenta w BM Clinic"
        className="border-t border-white/10 bg-[#071113] text-[#f3efe8]"
      >
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d4b46a]">
                Szlaki Pacjenta · BM Clinic
              </p>
              <h2 className="mt-1 text-lg font-semibold text-white">
                Chcesz dowiedzieć się więcej przed wizytą?
              </h2>
            </div>
            <Link
              href="/rezerwacja"
              className="inline-flex items-center rounded-full bg-[#d4b46a] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#071113] transition hover:bg-[#e5c985]"
            >
              Zarezerwuj termin →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {JOURNEY_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 transition hover:border-[#d4b46a]/60 hover:bg-white/[0.08]"
              >
                <span className="block text-sm font-medium text-white group-hover:text-[#e5c985]">
                  {item.label}
                </span>
                <span className="mt-0.5 block text-xs text-white/60">
                  {item.desc}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
