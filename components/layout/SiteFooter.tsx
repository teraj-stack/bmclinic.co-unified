import Link from 'next/link';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import SocialAppIconsBar from '@/components/social/SocialAppIconsBar';
import ConsultationButton from '@/components/shared/ConsultationButton';
import { Phone, Mail } from 'lucide-react';

export default function SiteFooter() {
  return (
    <footer className="site-footer border-t border-[var(--metal-gold)]/20 bg-[#0b0d11] text-[var(--metal-steel)]">
      {/* Unified architectural obsidian/champagne-gold navigation band */}
      <div className="site-footer-metal-wrap mx-auto max-w-6xl px-4 py-6 sm:py-8">
        <div className="site-footer-metal">
          <div className="site-footer-metal__content px-4 py-5 sm:px-6 sm:py-6">
            <div className="site-footer-grid">
              <div className="site-footer-cell space-y-4">
                <BujokMonogramLogo variant="dark" size="lg" showWordmark={true} />
                <p className="site-footer-desc text-sm font-light leading-relaxed">
                  Specjalistyczna klinika chirurgii precyzyjnej w Warszawie (ul. Targowa 44). Proktologia, flebologia,
                  chirurgia 1-dnia oraz medycyna estetyczna — lek. Jan Bujok &amp; Zespół.
                </p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <ConsultationButton>
                    Umów wizytę
                  </ConsultationButton>
                  <Link
                    href="/cennik"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-xs font-medium text-[var(--metal-chrome)] transition hover:border-[var(--metal-gold)]/50 hover:text-white"
                  >
                    Cennik &amp; Płatność online
                  </Link>
                </div>
              </div>

              <div className="site-footer-cell space-y-4">
                <h3 className="text-brushed-gold text-[11px] font-medium uppercase tracking-[0.18em]">
                  Gabinety i Kampanie
                </h3>
                <ul className="space-y-2.5 text-sm font-light">
                  <li>
                    <Link href="/uslugi/proktologia" className="site-footer-link flex items-center gap-2 transition">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--metal-gold)]" />
                      Proktologia
                    </Link>
                  </li>
                  <li>
                    <Link href="/uslugi/zylaki-naczynka" className="site-footer-link flex items-center gap-2 transition">
                      <span className="led-dot-navy h-1.5 w-1.5 rounded-full" />
                      Żylaki i naczynka (Flebologia)
                    </Link>
                  </li>
                  <li>
                    <Link href="/uslugi/chirurgia-ogolna" className="site-footer-link flex items-center gap-2 transition">
                      <span className="led-dot-lavender h-1.5 w-1.5 rounded-full" />
                      Chirurgia Ogólna 1-Dnia
                    </Link>
                  </li>
                  <li>
                    <Link href="/medycyna-estetyczna" className="site-footer-link flex items-center gap-2 transition">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--metal-champagne)]" />
                      Medycyna Estetyczna &amp; 3D
                    </Link>
                  </li>
                  <li>
                    <Link href="/lp" className="site-footer-link transition">
                      Strony Kampanii (/lp · 4 bazy)
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="site-footer-cell space-y-4">
                <h3 className="text-brushed-gold text-[11px] font-medium uppercase tracking-[0.18em]">
                  Dla Pacjenta
                </h3>
                <ul className="space-y-2.5 text-sm font-light">
                  <li>
                    <Link href="/strefa-pacjenta" className="site-footer-link transition">
                      Strefa Pacjenta &amp; 22 Zgody
                    </Link>
                  </li>
                  <li>
                    <Link href="/faq" className="site-footer-link transition">
                      FAQ — Pytania pacjentów
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog" className="site-footer-link transition">
                      Blog i wiedza medyczna
                    </Link>
                  </li>
                  <li>
                    <Link href="/technologie" className="site-footer-link transition">
                      Technologie i lasery
                    </Link>
                  </li>
                  <li>
                    <Link href="/kontakt" className="site-footer-link transition">
                      Kontakt i dojazd
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="site-footer-cell space-y-4">
                <h3 className="text-brushed-gold text-[11px] font-medium uppercase tracking-[0.18em]">
                  Kontakt &amp; Godziny
                </h3>
                <div className="space-y-2.5 text-sm font-light">
                  <Link href="/kontakt#mapa-dojazdu" className="site-footer-link group flex items-start gap-2.5 transition">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/brand/maps/gold-pin-3d.svg?v=7"
                      alt=""
                      width={20}
                      height={20}
                      className="mt-0.5 h-5 w-5 shrink-0 object-contain transition-transform group-hover:scale-110"
                    />
                    <span>
                      ul. Targowa 44, Warszawa
                      <span className="mt-0.5 block text-[11px] font-medium text-[var(--metal-gold)]">
                        Otwórz czarno-złotą mapę dojazdu ↗
                      </span>
                    </span>
                  </Link>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[var(--metal-gold)]" />
                    <a
                      href="tel:+48510432361"
                      className="site-footer-link font-medium transition hover:text-[var(--metal-gold)]"
                    >
                      +48 510 432 361
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[var(--metal-gold)]" />
                    <a href="mailto:kontakt@bujokmedical.pl" className="site-footer-link transition">
                      kontakt@bujokmedical.pl
                    </a>
                  </div>
                  <div className="site-footer-hours pt-1 text-xs">
                    <p className="font-medium text-[#f0f2f5]">Godziny przyjęć</p>
                    <p>Poniedziałek–piątek: 08:00–20:00</p>
                    <p>Sobota – Niedziela: Zamknięte</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-brushed-gold mb-3 text-[11px] font-medium uppercase tracking-[0.18em]">
                Kanały i aplikacje BM Clinic
              </p>
              <SocialAppIconsBar />
            </div>

            <hr className="metal-divider mt-5 border-0" />
            <div className="site-footer-legal mt-4 flex flex-col items-center justify-between gap-3 text-xs font-light sm:flex-row">
              <p>© {new Date().getFullYear()} BM Clinic · Bujok Medical. Wszelkie prawa zastrzeżone.</p>
              <div className="flex flex-wrap justify-center gap-5">
                <Link href="/polityka-prywatnosci" className="site-footer-legal__link transition">
                  Prywatność &amp; RODO
                </Link>
                <Link href="/regulamin" className="site-footer-legal__link transition">
                  Regulamin
                </Link>
                <Link href="/szablony" className="site-footer-legal__link transition">
                  Szablony E-mail
                </Link>
                <Link href="/ikony" className="site-footer-legal__link transition">
                  Ikony &amp; Kanały
                </Link>
                <Link href="/mapa-strony" className="site-footer-legal__link transition">
                  Mapa strony
                </Link>
                <Link href="/logowanie" className="site-footer-legal__link transition opacity-80">
                  Logowanie personelu
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
