import React from 'react';
import { Car, ExternalLink, Navigation, TrainFront } from 'lucide-react';

interface ClinicGoldMapCardProps {
  compact?: boolean;
  className?: string;
}

export default function ClinicGoldMapCard({
  compact = false,
  className = '',
}: ClinicGoldMapCardProps) {
  const googleMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=ul.+Targowa+44+Warszawa';
  const appleMapsUrl =
    'https://maps.apple.com/?q=BM+Clinic+ul.+Targowa+44,+Warszawa';

  return (
    <div
      id="mapa-dojazdu"
      className={`group relative overflow-hidden rounded-3xl border border-[#d4af37]/35 bg-[#080706] shadow-[0_24px_60px_rgba(0,0,0,0.45)] ${className}`}
    >
      <a
        href={googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Otwórz nawigację Google Maps do BM Clinic przy ul. Targowej 44 w Warszawie"
        className="relative block overflow-hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/maps/targowa-44-obsidian-gold.webp?v=7"
          alt="Mapa dojazdu ze złotą pinezką 3D — BM Clinic, ul. Targowa 44, Warszawa"
          width={1200}
          height={680}
          className={`w-full object-cover will-change-transform [backface-visibility:hidden] transition-transform duration-[1350ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${
            compact ? 'h-60 sm:h-68' : 'h-72 sm:h-96'
          }`}
        />
        <div className="pointer-events-none absolute top-4 right-4 inline-flex items-center gap-2 rounded-full border border-[#e9c46a]/45 bg-black/80 px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-[#f8dfa1] uppercase backdrop-blur-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/maps/gold-pin-3d.svg?v=7"
            alt=""
            width={16}
            height={16}
            className="h-4 w-4 object-contain"
          />
          <span>Nawiguj do kliniki ↗</span>
        </div>
      </a>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#d4af37]/25 bg-[#0d0b08] px-5 py-4 text-xs text-[#dfd5c0]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <TrainFront className="h-4 w-4 text-[#e7c667]" />
            <span>Metro Dworzec Wileński — 4 min pieszo</span>
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Car className="h-4 w-4 text-[#e7c667]" />
            <span>Bezpłatny parking dla pacjentów</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-b from-[#f3d47c] to-[#c79932] px-3.5 py-2 text-xs font-bold text-[#141008] transition hover:brightness-105"
          >
            <Navigation className="h-3.5 w-3.5" />
            <span>Google Maps</span>
            <ExternalLink className="h-3 w-3 opacity-75" />
          </a>
          <a
            href={appleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#d4af37]/40 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-[#f5e7c6] transition hover:border-[#e7c667] hover:text-white"
          >
            <span>Apple Maps ↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}
