'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ChevronDown, HelpCircle, Calendar } from 'lucide-react';
import type { FaqSpecialtyGroup, FaqSpecialtyKey } from '@/lib/content';

interface Props {
  groups: Record<FaqSpecialtyKey, FaqSpecialtyGroup>;
  initialKey: FaqSpecialtyKey;
}

const ORDER: FaqSpecialtyKey[] = ['proktologia', 'flebologia', 'chirurgia', 'medycyna-estetyczna'];

function normalizeKey(raw: string | null | undefined): FaqSpecialtyKey | null {
  const v = (raw || '').trim().toLowerCase();
  if (v === 'proktologia') return 'proktologia';
  if (v === 'flebologia' || v === 'zylaki' || v === 'zylaki-naczynka') return 'flebologia';
  if (v === 'chirurgia' || v === 'chirurgia-ogolna') return 'chirurgia';
  if (v === 'medycyna-estetyczna' || v === 'estetyka') return 'medycyna-estetyczna';
  return null;
}

export default function SpecialtyFaqClient({ groups, initialKey }: Props) {
  const [activeKey, setActiveKey] = useState<FaqSpecialtyKey>(initialKey);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = normalizeKey(params.get('dziedzina') || params.get('kategoria'));
      if (fromUrl && groups[fromUrl]) {
        setActiveKey(fromUrl);
      }
    } catch {
      // ignore URL read errors
    }
  }, [groups]);

  function selectSpecialty(key: FaqSpecialtyKey) {
    setActiveKey(key);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('dziedzina', key);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore URL update errors
    }
  }

  const active = groups[activeKey] || groups[ORDER[0]];

  return (
    <div className="mx-auto max-w-4xl space-y-8 relative z-10" data-cms-ignore="true">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/strefa-pacjenta"
          className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-semibold"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#2563eb]" />
          Wróć do Strefy Pacjenta
        </Link>
        <Link
          href={active.cabinetHref}
          className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-semibold"
        >
          Przejdź do gabinetu: {active.label} →
        </Link>
      </div>

      {/* Pearl-Ice Header */}
      <section className="strefa-pearl-card rounded-[28px] p-7 sm:p-10 text-center space-y-5">
        <div className="strefa-pearl-emblem mx-auto flex h-14 w-14 items-center justify-center rounded-2xl">
          <HelpCircle className="h-7 w-7 text-[#2563eb]" />
        </div>
        <span className="inline-flex items-center gap-2 rounded-[12px] bg-blue-50/90 border border-blue-200/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">
          Najczęstsze pytania pacjentów · Podział na gabinety
        </span>
        <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-semibold text-[#0c1324] leading-tight">
          Najczęściej Zadawane Pytania (FAQ)
        </h1>
        <p className="text-sm sm:text-base text-[#46536e] max-w-2xl mx-auto leading-relaxed">
          Wybierz właściwy gabinet poniżej, aby zobaczyć wyłącznie pytania i odpowiedzi dopasowane do Twojego problemu — bez mieszania tematów z innych specjalizacji.
        </p>

        {/* 4 Independent Cabinet Tabs */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 pt-2 text-left" role="tablist" aria-label="Wybór specjalizacji FAQ">
          {ORDER.map((key) => {
            const g = groups[key];
            if (!g) return null;
            const isSelected = key === activeKey;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectSpecialty(key)}
                className={`rounded-[15px] px-4 py-3.5 text-left transition cursor-pointer flex flex-col justify-between gap-1 border ${
                  isSelected
                    ? 'strefa-cobalt-cta text-white border-transparent shadow-md'
                    : 'strefa-pearl-pill text-[#0c1324]'
                }`}
              >
                <span className={`text-[10px] font-bold uppercase tracking-[0.15em] ${isSelected ? 'text-blue-100' : 'text-[#2563eb]'}`}>
                  {g.cabinetLabel.split(' · ')[0]}
                </span>
                <span className="text-xs sm:text-sm font-semibold leading-snug">{g.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Isolated Active Cabinet Header + Q&As */}
      <section className="space-y-4">
        <div className="strefa-pearl-subcard rounded-[24px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563eb]">
              {active.cabinetLabel} · Pytania wyłącznie z tej dziedziny
            </div>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#0c1324]">
              {active.label}
            </h2>
            <p className="text-xs sm:text-sm text-[#46536e] max-w-xl">{active.description}</p>
          </div>
          <Link
            href={active.bookingHref}
            className="strefa-cobalt-cta inline-flex items-center gap-2 rounded-[15px] px-5 py-3 text-xs font-bold shrink-0 self-start sm:self-center"
          >
            <Calendar className="h-3.5 w-3.5" />
            Umów konsultację
          </Link>
        </div>

        <div className="space-y-3.5">
          {active.items.map((item, idx) => (
            <details
              key={`${activeKey}-${idx}`}
              className="group bm-faq-item strefa-pearl-card rounded-[20px] p-5 sm:p-6 transition open:!border-[#9cd896] open:ring-2 open:ring-[#cdeec7]/80 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-bold text-base text-[#0c1324] select-none">
                <span>{item.question}</span>
                <span className="strefa-pearl-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-[14px] transition group-open:rotate-180">
                  <ChevronDown className="h-4 w-4 text-[#2563eb]" />
                </span>
              </summary>
              <p className="mt-4 rounded-xl border border-[#b8e5b2] bg-[#f0faed] px-4 py-3.5 text-sm leading-relaxed text-[#2c4230]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Bottom Contact / Cabinet Action */}
      <div className="strefa-pearl-subcard rounded-[26px] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-bold text-lg text-[#0c1324]">
            Nie znalazłeś odpowiedzi dotyczącej działu: {active.label}?
          </h3>
          <p className="text-xs sm:text-sm text-[#46536e]">
            Skontaktuj się bezpośrednio z naszym zespołem lub otwórz pełną podstronę gabinetu.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href={active.cabinetHref}
            className="strefa-pearl-pill rounded-[15px] px-5 py-2.5 text-xs font-semibold"
          >
            Gabinet: {active.label}
          </Link>
          <Link
            href="/kontakt"
            className="strefa-pearl-pill rounded-[15px] px-5 py-2.5 text-xs font-semibold"
          >
            Napisz do nas
          </Link>
          <Link
            href={active.bookingHref}
            className="strefa-cobalt-cta inline-flex items-center gap-1.5 rounded-[15px] px-5 py-2.5 text-xs font-bold"
          >
            Umów wizytę
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
