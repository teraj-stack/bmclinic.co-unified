'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import CartIndicator from '@/components/cart/CartIndicator';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import LanguageTogglePill from '@/components/i18n/LanguageTogglePill';
import { Phone, Calendar, Menu, X } from 'lucide-react';

function PatientZoneHeartIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 34"
      className={className}
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M18 30.8C16.8 29.7 4.2 20.6 3.2 12.1C2.5 6.4 6.9 2.4 11.7 2.4C14.7 2.4 16.9 4 18 6.1C19.1 4 21.3 2.4 24.3 2.4C29.1 2.4 33.5 6.4 32.8 12.1C31.8 20.6 19.2 29.7 18 30.8Z"
        fill="#EF233C"
        stroke="#7F1D1D"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.6 8.2C8.1 9.5 7.5 11.4 7.9 13.4"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.92"
      />
      <circle cx="11.8" cy="6.6" r="1.2" fill="#FFFFFF" opacity="0.92" />
    </svg>
  );
}

const links = [
  { href: '/uslugi/proktologia', label: 'Proktologia', shortLabel: 'Proktologia', metal: 'bg-[var(--metal-gold)]' },
  { href: '/uslugi/zylaki-naczynka', label: 'Żylaki i naczynka', shortLabel: 'Flebologia', metal: 'led-dot-navy' },
  { href: '/uslugi/chirurgia-ogolna', label: 'Chirurgia Ogólna', shortLabel: 'Chirurgia', metal: 'led-dot-lavender' },
  { href: '/medycyna-estetyczna', label: 'Medycyna Estetyczna', shortLabel: 'Estetyka', metal: 'bg-[var(--metal-champagne)]' },
  { href: '/e-wizyty', label: 'E-Wizyty', shortLabel: 'E-Wizyty', metal: 'bg-emerald-400' },
  { href: '/cennik', label: 'Zapłać online', shortLabel: 'Cennik' },
  { href: '/kontakt', label: 'Kontakt', shortLabel: 'Kontakt' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (
    pathname?.startsWith('/admin/holo') ||
    pathname?.startsWith('/design-studio') ||
    pathname?.startsWith('/desingstudio') ||
    pathname?.startsWith('/chronos-sandbox') ||
    pathname?.startsWith('/cml') ||
    pathname?.startsWith('/lp/medycyna-estetyczna') ||
    pathname?.startsWith('/lp/proktologia') ||
    pathname?.startsWith('/lp/flebologia') ||
    pathname?.startsWith('/lp/chirurgia-ogolna')
  ) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Black glass — clean single-row bar with generous button hit targets */}
      <div className="site-header-glass">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-1.5 px-3 py-2.5 sm:px-4 xl:gap-2.5 xl:px-5">
          <div className="flex shrink-0 items-center gap-1.5">
            {pathname !== '/' && (
              <Link
                id="bm-back-to-menu"
                href="/"
                className="bm-unified-pill inline-flex min-h-[36px] shrink-0 items-center gap-1 whitespace-nowrap px-2 sm:px-2.5 py-1 text-[11px] font-semibold"
                title="Wróć do strony głównej BM Clinic"
              >
                ← Menu
              </Link>
            )}
            <Link href="/" className="shrink-0" aria-label="BM Clinic — strona główna">
              <BujokMonogramLogo variant="dark" size="sm" showWordmark={true} className="[&_.bm-wordmark]:hidden 2xl:[&_.bm-wordmark]:flex" />
            </Link>
          </div>

          <nav className="hidden items-center gap-0.5 text-[11.5px] font-medium tracking-[-0.01em] lg:flex xl:text-[12px] 2xl:gap-1 2xl:text-[13px]">
            {links.map((link) => {
              const isActive = pathname === link.href || pathname?.startsWith(link.href + '/') || (link.href === '/uslugi/zylaki-naczynka' && pathname?.startsWith('/flebologia')) || (link.href === '/medycyna-estetyczna' && (pathname?.startsWith('/bmclinics-ai') || pathname?.startsWith('/technologie') || pathname?.startsWith('/wskazania')));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative inline-flex min-h-[42px] shrink-0 items-center whitespace-nowrap rounded-xl px-2 py-1.5 2xl:px-3 min-h-[36px] transition-all ${
                    isActive
                      ? 'bg-white/12 text-[var(--metal-chrome)]'
                      : 'text-[var(--metal-steel)] hover:bg-white/8 hover:text-[var(--metal-chrome)]'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {link.metal && (
                      <span className={`h-1.5 w-1.5 rounded-full ${link.metal} opacity-80`} />
                    )}
                    <span className="hidden 2xl:inline">{link.label}</span><span className="2xl:hidden">{link.shortLabel}</span>
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Link
              href="/prowadzenie-gojenia"
              className="hidden sm:inline-flex min-h-[36px] xl:min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1.5 text-[12px] font-semibold text-emerald-100 transition hover:border-emerald-300/60 hover:bg-emerald-500/25"
              title="SafeHeal — Aplikacja opieki pozabiegowej BM Clinic"
            >
              <span aria-hidden="true">😊</span>
              <span className="hidden 2xl:inline">SafeHeal · Gojenie</span><span className="hidden sm:inline 2xl:hidden">SafeHeal</span>
            </Link>
            <Link
              href="/strefa-pacjenta"
              className="hidden sm:inline-flex min-h-[36px] xl:min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.05] px-2 sm:px-2.5 py-1.5 text-[12px] font-medium text-[var(--metal-steel)] transition hover:border-white/30 hover:bg-white/10 hover:text-[var(--metal-chrome)]"
              aria-label="Strefa Pacjenta"
            >
              <span className="h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px]" aria-hidden>
                <PatientZoneHeartIcon className="block h-full w-full" />
              </span>
              <span className="hidden 2xl:inline">Strefa Pacjenta</span><span className="hidden xl:inline 2xl:hidden">Strefa</span>
            </Link>

            <LanguageTogglePill />

            <CartIndicator />

            <Link
              href="/admin"
              className="hidden sm:inline-flex min-h-[36px] xl:min-h-[38px] shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border border-sky-400/35 bg-sky-500/12 px-2.5 py-1.5 text-[11.5px] font-semibold text-sky-100 transition hover:border-sky-300/60 hover:bg-sky-500/22"
              title="Logowanie i Panel Administratora BM Clinic"
            >
              <span aria-hidden="true">🔐</span>
              <span>Admin</span>
            </Link>

            <Link
              href="/rezerwacja"
              className="btn-gold inline-flex min-h-[38px] xl:min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 sm:px-3.5 py-2 text-[12px] 2xl:px-4 2xl:text-[13px] font-semibold"
            >
              <Calendar className="h-4 w-4 shrink-0" />
              <span className="sm:hidden">Wizyta</span>
              <span className="hidden sm:inline">Umów wizytę</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="metal-chrome-edge inline-flex min-h-[42px] min-w-[42px] shrink-0 items-center justify-center rounded-xl p-2 text-[var(--metal-chrome)] transition hover:bg-white/5 lg:hidden"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="space-y-3 border-t border-white/20 px-4 py-4 lg:hidden">
            <nav className="flex flex-col gap-1.5 text-[15px] font-medium">
              {links.map((link) => {
                const isActive = pathname === link.href || (link.href === '/medycyna-estetyczna' && (pathname?.startsWith('/bmclinics-ai') || pathname?.startsWith('/technologie') || pathname?.startsWith('/wskazania')));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 transition ${
                      isActive
                        ? 'bg-white/10 font-medium text-[var(--metal-gold)]'
                        : 'text-[var(--metal-steel)] hover:bg-white/5 hover:text-[var(--metal-chrome)]'
                    }`}
                  >
                    {link.metal && <span className={`h-2 w-2 rounded-full ${link.metal}`} />}
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <div className="flex flex-col gap-2 border-t border-white/10 pt-2">
              <Link
                href="/rezerwacja"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-gold flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl py-2.5 text-center text-[14px] font-semibold"
              >
                <Calendar className="h-4 w-4" />
                Umów wizytę
              </Link>
              <a
                href="tel:+48510432361"
                className="metal-gold-edge flex min-h-[44px] items-center justify-center gap-2 rounded-xl py-2.5 text-center text-sm font-medium text-[var(--metal-chrome)]"
              >
                <Phone className="h-4 w-4 text-[var(--metal-gold)]" />
                Zadzwoń: +48 510 432 361
              </a>
              <Link
                href="/strefa-pacjenta"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl py-2.5 text-center text-[14px] font-medium text-[var(--metal-steel)] transition hover:bg-white/5"
              >
                <span className="h-5 w-5 shrink-0" aria-hidden>
                  <PatientZoneHeartIcon className="block h-full w-full" />
                </span>
                Strefa Pacjenta
              </Link>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-sky-400/30 bg-sky-500/10 py-2.5 text-center text-[14px] font-semibold text-sky-100 transition hover:bg-sky-500/20"
              >
                <span aria-hidden="true">🔐</span>
                Panel Admina / Logowanie
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
