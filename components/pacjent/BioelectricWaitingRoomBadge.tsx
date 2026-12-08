'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface BioelectricWaitingRoomBadgeProps {
  variant?: 'icon' | 'card' | 'hud';
  className?: string;
}

function BioNeuronIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="14" fill="url(#bioHalo)" fillOpacity="0.22" stroke="url(#bioStroke)" strokeWidth="1.6" />
      <path
        d="M5 16H10L12.6 10.5L15.6 21.5L18.5 13L20.8 16H27"
        stroke="url(#bioStroke)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12.6" cy="10.5" r="1.7" fill="#67e8f9" />
      <circle cx="18.5" cy="13" r="1.7" fill="#a78bfa" />
      <defs>
        <radialGradient id="bioHalo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(16 16) rotate(90) scale(14)">
          <stop stopColor="#38bdf8" />
          <stop offset="1" stopColor="#6366f1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bioStroke" x1="4" y1="8" x2="28" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38bdf8" />
          <stop offset="0.5" stopColor="#34d399" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function BioelectricWaitingRoomBadge({
  variant = 'icon',
  className = '',
}: BioelectricWaitingRoomBadgeProps) {
  if (variant === 'hud') {
    return (
      <a
        href="/bioelektryczna"
        className={`inline-flex items-center gap-2 rounded-full border border-cyan-300/45 bg-cyan-950/65 px-3.5 py-2 text-xs font-semibold text-cyan-100 backdrop-blur-md shadow-[0_6px_20px_rgba(6,182,212,0.28)] transition hover:border-cyan-200 hover:bg-cyan-900/75 no-underline ${className}`}
        title="Otwórz interaktywną Aplikację Bioelektryczną dla pacjentów w poczekalni"
      >
        <BioNeuronIcon className="h-4 w-4 shrink-0" />
        <span>Aplikacja Bioelektryczna</span>
        <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
      </a>
    );
  }

  if (variant === 'card') {
    return (
      <a
        href="/bioelektryczna"
        className={`group flex items-center justify-between gap-4 rounded-2xl border border-cyan-400/35 bg-gradient-to-r from-[#071829] via-[#0c223b] to-[#111c3a] p-4 sm:p-5 text-white shadow-[0_14px_34px_rgba(8,24,48,0.28)] transition hover:-translate-y-0.5 hover:border-cyan-300/65 no-underline ${className}`}
        title="Otwórz Aplikację Bioelektryczną dla pacjentów w poczekalni"
      >
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/40 bg-cyan-400/15 shadow-inner">
            <BioNeuronIcon className="h-7 w-7" />
          </div>
          <div className="space-y-0.5">
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300">
              Strefa Poczekalni · Interaktywna Edukacja Pacjenta
            </div>
            <div className="text-sm sm:text-base font-bold text-white">
              Aplikacja Bioelektryczna — jak działają neurony w stresie
            </div>
            <p className="text-xs text-slate-300/90">
              Sprawdź interaktywny model impulsów nerwowych, napięcia i wyciszenia przed wizytą w gabinecie.
            </p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-cyan-300/45 bg-cyan-400/20 px-3.5 py-2 text-xs font-bold text-cyan-100 transition group-hover:bg-cyan-300 group-hover:text-slate-950">
          <span>Otwórz</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </a>
    );
  }

  return (
    <a
      href="/bioelektryczna"
      className={`group inline-flex items-center gap-2.5 rounded-2xl border border-cyan-300/45 bg-slate-950/75 px-3.5 py-2 text-xs font-semibold text-cyan-100 backdrop-blur-md shadow-[0_10px_28px_rgba(6,182,212,0.24)] transition hover:-translate-y-0.5 hover:border-cyan-200 hover:bg-slate-900/90 no-underline ${className}`}
      title="Aplikacja Bioelektryczna dla pacjentów w poczekalni"
    >
      <BioNeuronIcon className="h-5 w-5 shrink-0 transition-transform group-hover:scale-110" />
      <span className="flex flex-col leading-tight text-left">
        <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-cyan-300">Poczekalnia</span>
        <span className="text-xs font-bold text-white">Aplikacja Bioelektryczna</span>
      </span>
      <ArrowUpRight className="h-3.5 w-3.5 text-cyan-300" />
    </a>
  );
}
