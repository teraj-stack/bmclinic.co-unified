'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/components/cart/CartProvider';

function PatientZoneHeartIcon() {
  return (
    <svg
      viewBox="0 0 36 34"
      width="16"
      height="16"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
      style={{ verticalAlign: '-2px' }}
    >
      <path
        d="M18 30.8C16.8 29.7 4.2 20.6 3.2 12.1C2.5 6.4 6.9 2.4 11.7 2.4C14.7 2.4 16.9 4 18 6.1C19.1 4 21.3 2.4 24.3 2.4C29.1 2.4 33.5 6.4 32.8 12.1C31.8 20.6 19.2 29.7 18 30.8Z"
        fill="#EF233C"
        stroke="#7F1D1D"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M9.6 8.2C8.1 9.5 7.5 11.4 7.9 13.4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const PRIMARY_NAV = [
  { href: '/', label: 'Strona główna', match: (p: string) => p === '/' },
  {
    href: '/proktologia',
    label: 'Proktologia',
    match: (p: string) => p.startsWith('/proktologia') || p.startsWith('/uslugi/proktologia'),
  },
  {
    href: '/flebologia',
    label: 'Flebologia',
    match: (p: string) => p.startsWith('/flebologia') || p.startsWith('/uslugi/zylaki-naczynka'),
  },
  {
    href: '/uslugi/chirurgia-ogolna',
    label: 'Chirurgia',
    match: (p: string) => p.startsWith('/uslugi/chirurgia-ogolna') || p.startsWith('/chirurgia'),
  },
  {
    href: '/medycyna-estetyczna',
    label: 'Medycyna Estetyczna',
    match: (p: string) =>
      p.startsWith('/medycyna-estetyczna') ||
      p.startsWith('/bmclinics-ai') ||
      p.startsWith('/technologie') ||
      p.startsWith('/wskazania') ||
      p.startsWith('/rozwiazania') ||
      p.startsWith('/diagnostyka-skory-warszawa') ||
      p.startsWith('/renasculpt') ||
      p.startsWith('/bezpieczenstwo-zabiegow-laserowych'),
  },
];

const LP_DROPDOWN_ITEMS = [
  {
    href: '/lp/proktologia',
    title: '01 · Proktologia',
    desc: 'W czym mogę pomóc? · Wizyta, metody LHP/FiLaC, opinie i cennik',
  },
  {
    href: '/lp/flebologia',
    title: '02 · Flebologia',
    desc: 'USG Doppler żył, EVLT, CLaCS, opinie i cennik leczenia',
  },
  {
    href: '/lp/chirurgia-ogolna',
    title: '03 · Chirurgia Jednego Dnia',
    desc: 'Znamiona, tłuszczaki, torbiele i wrastające paznokcie',
  },
  {
    href: '/lp/medycyna-estetyczna',
    title: '04 · Medycyna Estetyczna',
    desc: 'Diagnostyka skóry, lasery i plan zabiegowy',
  },
];

export default function SiteHeader() {
  const pathname = usePathname() || '/';
  const { items } = useCart();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const [lpOpen, setLpOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lpWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLpOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!lpOpen && !mobileMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (lpOpen && lpWrapRef.current && !lpWrapRef.current.contains(e.target as Node)) {
        setLpOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLpOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lpOpen, mobileMenuOpen]);

  const isLpActive = pathname.startsWith('/lp') || pathname.startsWith('/cml');
  const isCennikActive =
    pathname.startsWith('/cennik') || (pathname.startsWith('/sklep') && !pathname.startsWith('/sklep/koszyk'));
  const isKontaktActive = pathname.startsWith('/kontakt');
  const isGojenieActive = pathname.startsWith('/prowadzenie-gojenia');
  const isStrefaActive = pathname.startsWith('/strefa-pacjenta');
  const isKoszykActive = pathname.startsWith('/sklep/koszyk');
  const isAdminActive = pathname.startsWith('/admin');

  // Pełnoekranowy interfejs skanera (cały ekran iPhone do dyspozycji dla kamery + wykresu/3D)
  if (pathname.startsWith('/skaner')) {
    return null;
  }

  return (
    <>
      <header className="bm-site-topbar" id="topbar">
        <Link href="/" className="bm-site-brand" aria-label="BM Clinic — strona główna">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo-bm-monogram-clean.webp"
            alt="BM Clinic"
            width={40}
            height={40}
          />
          <span className="bm-site-brand-name">BM CLINIC</span>
        </Link>

        <nav aria-label="Nawigacja główna" className="bm-site-desktop-nav">
          {PRIMARY_NAV.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`bm-site-nav-item${active ? ' is-active' : ''}`}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="bm-site-lp-wrap" ref={lpWrapRef}>
            <button
              type="button"
              className={`bm-site-nav-item bm-site-lp-trigger${lpOpen || isLpActive ? ' is-open is-active' : ''}`}
              aria-expanded={lpOpen}
              aria-haspopup="true"
              onClick={() => setLpOpen((v) => !v)}
            >
              Landing Page ▾
            </button>
            {lpOpen && (
              <div className="bm-site-lp-menu" role="menu">
                {LP_DROPDOWN_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setLpOpen(false)}
                    className={pathname === item.href ? 'is-active' : undefined}
                  >
                    <strong>{item.title}</strong>
                    <small>{item.desc}</small>
                  </Link>
                ))}
                <div className="bm-site-lp-archive">
                  <Link href="/cml" role="menuitem" onClick={() => setLpOpen(false)}>
                    <strong>↳ Zachowane osobno · Proktologia „Spokojna wizyta”</strong>
                    <small>Archiwalny wariant roboczy — do dalszych prac w przyszłości</small>
                  </Link>
                </div>
                <div className="bm-site-lp-foot">
                  <Link href="/lp" role="menuitem" onClick={() => setLpOpen(false)}>
                    Wszystkie strony docelowe (/lp) →
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/cennik"
            aria-current={isCennikActive ? 'page' : undefined}
            className={`bm-site-nav-item${isCennikActive ? ' is-active' : ''}`}
          >
            Zapłać online
          </Link>
          <Link
            href="/kontakt"
            aria-current={isKontaktActive ? 'page' : undefined}
            className={`bm-site-nav-item${isKontaktActive ? ' is-active' : ''}`}
          >
            Kontakt
          </Link>
        </nav>

        <div className="bm-site-right-nav">
          <Link
            href="/prowadzenie-gojenia"
            aria-current={isGojenieActive ? 'page' : undefined}
            className={`bm-site-action-btn is-healing${isGojenieActive ? ' is-active' : ''}`}
            title="Bezpieczne gojenie — aplikacja opieki pozabiegowej"
          >
            <span>Bezpieczne gojenie</span>
          </Link>

          <Link
            href="/strefa-pacjenta"
            aria-current={isStrefaActive ? 'page' : undefined}
            className={`bm-site-action-btn is-patient-zone${isStrefaActive ? ' is-active' : ''}`}
            title="Strefa Pacjenta — pełna baza Wiedza i materiały dla pacjentów"
          >
            <PatientZoneHeartIcon />
            <span>Strefa Pacjenta</span>
          </Link>

          <Link
            href="/sklep/koszyk"
            aria-current={isKoszykActive ? 'page' : undefined}
            className={`bm-site-action-btn${isKoszykActive ? ' is-active' : ''}`}
            title="Koszyk płatności online"
          >
            <span>Koszyk</span>
            {totalItems > 0 && <span className="bm-site-cart-badge">{totalItems}</span>}
          </Link>

          <Link
            href="/admin"
            aria-current={isAdminActive ? 'page' : undefined}
            className={`bm-site-action-btn is-admin${isAdminActive ? ' is-active' : ''}`}
            title="Logowanie i Panel Administratora BM Clinic"
          >
            <span aria-hidden="true">🔐</span>
            <span>Admin</span>
          </Link>

          <Link href="/rezerwacja" className="bm-consultation-btn">
            <span>Umów wizytę</span>
            <span aria-hidden="true">↗</span>
          </Link>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Zamknij menu' : 'Otwórz menu'}
            aria-expanded={mobileMenuOpen}
            className="bm-site-menu-toggle"
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="bm-site-mobile-menu" role="dialog" aria-label="Menu mobilne">
          <Link href="/" onClick={() => setMobileMenuOpen(false)}>
            Strona główna
          </Link>
          <Link href="/proktologia" onClick={() => setMobileMenuOpen(false)}>
            Proktologia
          </Link>
          <Link href="/flebologia" onClick={() => setMobileMenuOpen(false)}>
            Flebologia
          </Link>
          <Link href="/uslugi/chirurgia-ogolna" onClick={() => setMobileMenuOpen(false)}>
            Chirurgia
          </Link>
          <Link href="/medycyna-estetyczna" onClick={() => setMobileMenuOpen(false)}>
            Medycyna Estetyczna
          </Link>
          <Link href="/lp/proktologia" onClick={() => setMobileMenuOpen(false)}>
            Landing Page · 01 Proktologia
          </Link>
          <Link href="/lp/flebologia" onClick={() => setMobileMenuOpen(false)}>
            Landing Page · 02 Flebologia
          </Link>
          <Link href="/lp/chirurgia-ogolna" onClick={() => setMobileMenuOpen(false)}>
            Landing Page · 03 Chirurgia Jednego Dnia
          </Link>
          <Link href="/lp/medycyna-estetyczna" onClick={() => setMobileMenuOpen(false)}>
            Landing Page · 04 Medycyna Estetyczna
          </Link>
          <Link
            href="/cml"
            onClick={() => setMobileMenuOpen(false)}
            className="bm-site-mobile-sub"
          >
            ↳ Zachowane · Proktologia „Spokojna wizyta”
          </Link>
          <Link href="/cennik" onClick={() => setMobileMenuOpen(false)}>
            Zapłać online
          </Link>
          <Link
            href="/strefa-pacjenta"
            onClick={() => setMobileMenuOpen(false)}
            className="bm-site-mobile-row"
          >
            <PatientZoneHeartIcon />
            <span>Strefa Pacjenta</span>
          </Link>
          <Link href="/prowadzenie-gojenia" onClick={() => setMobileMenuOpen(false)}>
            Bezpieczne gojenie
          </Link>
          <Link href="/sklep/koszyk" onClick={() => setMobileMenuOpen(false)}>
            Koszyk{totalItems > 0 ? ` (${totalItems})` : ''}
          </Link>
          <Link href="/rezerwacja" onClick={() => setMobileMenuOpen(false)}>
            Umów wizytę ↗
          </Link>
          <Link href="/admin" onClick={() => setMobileMenuOpen(false)}>
            🔐 Logowanie Admina (/admin)
          </Link>
          <Link href="/kontakt" onClick={() => setMobileMenuOpen(false)}>
            Kontakt
          </Link>
        </div>
      )}
    </>
  );
}
