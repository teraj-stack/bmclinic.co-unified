'use client';

import React from 'react';
import { Phone, MapPin, Clock, ShieldCheck, ArrowUpRight } from 'lucide-react';

export const MOCKUP_NAV_LINKS = [
  { id: 'o-klinice', label: 'O klinice', path: '/o-klinice' },
  { id: 'oferta', label: 'Oferta', path: '/oferta' },
  { id: 'zespol', label: 'Zespół', path: '/zespol' },
  { id: 'cennik', label: 'Cennik', path: '/cennik' },
  { id: 'efekty', label: 'Efekty', path: '/efekty' },
  { id: 'baza-wiedzy', label: 'Baza wiedzy', path: '/baza-wiedzy' },
  { id: 'faq', label: 'FAQ', path: '/faq' },
  { id: 'kontakt', label: 'Kontakt', path: '/kontakt' },
] as const;

export function MockupNavbar({ activeId }: { activeId: string }) {
  return (
    <header className="w-full border-b border-[#E5DFD5] bg-[#111A22] text-white">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-8 py-4">
        <div className="flex items-center gap-3 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo-bm-monogram-clean.webp"
            alt="BM Clinic"
            width={38}
            height={38}
            className="h-9 w-9 rounded-[9px] border border-[#DFC6A7]/45 bg-[#050505] object-contain p-0.5"
          />
          <div className="leading-tight">
            <div className="text-[15px] font-semibold tracking-[0.2em] text-white">BM CLINIC</div>
            <div className="text-[9px] font-medium tracking-[0.22em] text-[#C8AE89] uppercase">
              Warszawa · Medycyna Premium
            </div>
          </div>
        </div>

        <nav className="flex items-center gap-1" aria-label="Nawigacja makiety">
          {MOCKUP_NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <span
                key={link.id}
                className={`relative rounded-lg px-3 py-2 text-[12.5px] font-medium whitespace-nowrap transition ${
                  isActive
                    ? 'bg-white/10 text-[#F4E3C9]'
                    : 'text-[#CBD5E1] hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute inset-x-3 bottom-1 h-[1.5px] rounded-full bg-[#DFC6A7]" />
                )}
              </span>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#DFC6A7]">
            <Phone className="h-3.5 w-3.5" />
            +48 510 432 361
          </span>
          <span
            data-bm-no-3d="true"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F1D9A8] bg-gradient-to-r from-[#E4C9A8] via-[#F2DEC6] to-[#D6B180] px-4 py-2 text-[12px] font-bold text-[#14100B] shadow-sm whitespace-nowrap"
          >
            Umów wizytę
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </header>
  );
}

export function MockupFooter() {
  return (
    <footer className="w-full border-t border-[#22303C] bg-[#0E161D] text-[#CBD5E1]">
      <div className="mx-auto max-w-[1200px] px-8 py-14">
        <div className="grid grid-cols-4 gap-10 pb-10 border-b border-white/10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/logo-bm-monogram-clean.webp"
                alt="BM Clinic"
                width={36}
                height={36}
                className="h-9 w-9 rounded-[9px] border border-[#DFC6A7]/45 bg-[#050505] object-contain p-0.5"
              />
              <div>
                <div className="text-[14px] font-semibold tracking-[0.18em] text-white">BM CLINIC</div>
                <div className="text-[9px] tracking-[0.2em] text-[#C8AE89] uppercase">Bujok Medical</div>
              </div>
            </div>
            <p className="text-[12.5px] leading-relaxed text-[#94A3B8]">
              Nowoczesna klinika medycyny estetycznej, laseroterapii oraz chirurgii małoinwazyjnej w sercu Warszawy.
              Kwalifikacja lekarska, certyfikowane technologie i opieka pozabiegowa Bezpieczne gojenie.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-200">
              <ShieldCheck className="h-3.5 w-3.5" />
              Podmiot leczniczy · Rejestr RPWDL
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFC6A7]">Specjalizacje</div>
            <ul className="space-y-2 text-[12.5px] text-[#CBD5E1]">
              <li>Medycyna estetyczna i biostymulacja</li>
              <li>Laseroterapia (PicoKing, Tulowy, RF)</li>
              <li>Dermatologia i diagnostyka skóry</li>
              <li>Flebologia i USG Doppler żył</li>
              <li>Proktologia i Chirurgia 1-Dnia</li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFC6A7]">Dla pacjenta</div>
            <ul className="space-y-2 text-[12.5px] text-[#CBD5E1]">
              <li>O klinice i standardy medyczne</li>
              <li>Cennik zabiegów i pakiety</li>
              <li>Efekty terapii i metamorfozy</li>
              <li>Baza wiedzy lekarskiej i FAQ</li>
              <li>Aplikacja Bezpieczne gojenie</li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFC6A7]">Kontakt i godziny</div>
            <div className="space-y-2.5 text-[12.5px] text-[#CBD5E1]">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC6A7]" />
                <span>ul. Targowa 44, 03-733 Warszawa (2 min od Metra Dw. Wileński)</span>
              </div>
              <div className="flex items-center gap-2 font-semibold text-white">
                <Phone className="h-4 w-4 shrink-0 text-[#DFC6A7]" />
                <span>+48 510 432 361</span>
              </div>
              <div className="flex items-center gap-2 text-[#94A3B8]">
                <Clock className="h-4 w-4 shrink-0 text-[#DFC6A7]" />
                <span>Pn–Pt: 08:00 – 20:00 · Sob: wg grafiku</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-6 text-[11.5px] text-[#64748B]">
          <span>© 2026 BM Clinic · Bujok Medical Warszawa. Wszelkie prawa zastrzeżone.</span>
          <div className="flex items-center gap-5">
            <span>Polityka prywatności &amp; RODO</span>
            <span>Regulamin kliniki</span>
            <span>Standardy praw pacjenta</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function MockupSectionHeader({
  eyebrow,
  title,
  subtitle,
  dark = false,
  align = 'left',
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  align?: 'left' | 'center';
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center space-y-2.5' : 'max-w-2xl space-y-2.5'}>
      <div
        className={`inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.22em] ${
          dark ? 'text-[#DFC6A7]' : 'text-[#8F724D]'
        }`}
      >
        <span className={`h-[1px] w-5 ${dark ? 'bg-[#DFC6A7]' : 'bg-[#B7986C]'}`} />
        {eyebrow}
      </div>
      <h2
        className={`font-[family-name:var(--font-fraunces)] text-[34px] font-medium leading-[1.15] tracking-tight ${
          dark ? 'text-white' : 'text-[#0F172A]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-[14.5px] leading-relaxed ${dark ? 'text-[#CBD5E1]' : 'text-[#475569]'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function MockupPageFrame({
  activeNav,
  children,
}: {
  activeNav: string;
  children: React.ReactNode;
}) {
  return (
    <div className="w-[1280px] overflow-hidden rounded-2xl bg-[#F8F7F4] text-[#0F172A] shadow-[0_32px_90px_rgba(0,0,0,0.65)] ring-1 ring-white/15 font-sans">
      <MockupNavbar activeId={activeNav} />
      <div>{children}</div>
      <MockupFooter />
    </div>
  );
}
