'use client';

import React, { useEffect, useState } from 'react';

interface LanguageTogglePillProps {
  lightSurface?: boolean;
  className?: string;
}

export default function LanguageTogglePill({
  lightSurface = false,
  className = '',
}: LanguageTogglePillProps) {
  const [lang, setLangState] = useState<'pl' | 'en'>('pl');

  useEffect(() => {
    const sync = () => {
      try {
        const saved = localStorage.getItem('bmclinic:lang');
        setLangState(saved === 'en' ? 'en' : 'pl');
      } catch {}
    };
    sync();
    window.addEventListener('bm-lang-change', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('bm-lang-change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  function switchTo(next: 'pl' | 'en') {
    setLangState(next);
    const w = window as unknown as { __bmSetLang?: (l: 'pl' | 'en') => void };
    if (typeof w.__bmSetLang === 'function') {
      w.__bmSetLang(next);
    } else {
      try {
        localStorage.setItem('bmclinic:lang', next);
        window.dispatchEvent(new CustomEvent('bm-lang-change', { detail: { lang: next } }));
      } catch {}
    }
  }

  return (
    <div
      data-no-i18n="true"
      role="group"
      aria-label="Language / Język"
      className={`inline-flex items-center rounded-full p-0.5 text-[11px] font-bold tracking-wider select-none ${
        lightSurface
          ? 'border border-slate-300/80 bg-white/90 text-slate-700 shadow-sm'
          : 'border border-[#d4af37]/40 bg-black/45 text-slate-200'
      } ${className}`}
    >
      <button
        type="button"
        onClick={() => switchTo('pl')}
        aria-pressed={lang === 'pl'}
        className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
          lang === 'pl'
            ? 'bg-[#e7c667] text-[#141008] font-extrabold shadow-sm'
            : 'hover:opacity-90'
        }`}
      >
        PL
      </button>
      <button
        type="button"
        onClick={() => switchTo('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
          lang === 'en'
            ? 'bg-[#e7c667] text-[#141008] font-extrabold shadow-sm'
            : 'hover:opacity-90'
        }`}
      >
        EN
      </button>
    </div>
  );
}
