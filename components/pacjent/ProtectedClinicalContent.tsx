'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Lock, ShieldCheck } from 'lucide-react';

interface ProtectedClinicalContentProps {
  children: React.ReactNode;
  badgeLabel?: string;
  watermarkText?: string;
  enableGlobalShortcutGuard?: boolean;
  className?: string;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return true;
  if (target.isContentEditable) return true;
  return Boolean(target.closest('[data-allow-copy-input="true"]'));
}

export default function ProtectedClinicalContent({
  children,
  badgeLabel = 'Autorskie zalecenia BM Clinic · Tylko do odczytu na stronie',
  watermarkText = 'BM CLINIC · AUTORSKIE ZALECENIA · BMCLINIC.CO',
  enableGlobalShortcutGuard = false,
  className = '',
}: ProtectedClinicalContentProps) {
  const [notice, setNotice] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerNotice = useCallback((msg?: string) => {
    setNotice(
      msg ||
        'Treść zaleceń BM Clinic jest chroniona przed kopiowaniem i pobieraniem — korzystaj wygodnie online na bmclinic.co.'
    );
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setNotice(null);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!enableGlobalShortcutGuard) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) return;
      const key = e.key.toLowerCase();
      const inEditable = isEditableElement(e.target);

      if (key === 'p') {
        e.preventDefault();
        triggerNotice('Drukowanie i zapis PDF są wyłączone — zalecenia są zawsze dostępne online na bmclinic.co.');
        return;
      }
      if (key === 's' || key === 'u') {
        e.preventDefault();
        triggerNotice();
        return;
      }
      if (!inEditable && (key === 'c' || key === 'x' || key === 'a')) {
        e.preventDefault();
        triggerNotice();
      }
    };

    const handleBeforePrint = () => {
      triggerNotice('Materiał edukacyjny BM Clinic dostępny jest wyłącznie online w Strefie Pacjenta.');
    };

    window.addEventListener('keydown', handleKeyDown, { capture: true });
    window.addEventListener('beforeprint', handleBeforePrint);
    return () => {
      window.removeEventListener('keydown', handleKeyDown, { capture: true });
      window.removeEventListener('beforeprint', handleBeforePrint);
    };
  }, [enableGlobalShortcutGuard, triggerNotice]);

  const blockEvent = (e: React.SyntheticEvent) => {
    if (isEditableElement(e.target)) return;
    e.preventDefault();
    triggerNotice();
  };

  return (
    <>
      <style>{`
        .bm-protected-clinical {
          -webkit-user-select: none;
          -moz-user-select: none;
          -ms-user-select: none;
          user-select: none;
          -webkit-touch-callout: none;
        }
        .bm-protected-clinical input,
        .bm-protected-clinical textarea,
        .bm-protected-clinical select,
        .bm-protected-clinical [data-allow-copy-input="true"] {
          -webkit-user-select: text;
          -moz-user-select: text;
          -ms-user-select: text;
          user-select: text;
          -webkit-touch-callout: default;
        }
        @media print {
          .bm-protected-clinical {
            display: none !important;
          }
          .bm-protected-print-notice {
            display: block !important;
          }
        }
      `}</style>

      {/* Widok zastępczy przy próbie druku / Zapisz jako PDF */}
      <div className="bm-protected-print-notice hidden rounded-2xl border border-slate-300 bg-white p-8 text-center text-slate-800">
        <p className="text-lg font-bold">BM Clinic — Autorskie zalecenia pozabiegowe</p>
        <p className="mt-2 text-sm">
          Ten materiał stanowi autorskie opracowanie medyczne BM Clinic i jest udostępniany wyłącznie
          w trybie interaktywnego odczytu online na stronie https://www.bmclinic.co/strefa-pacjenta.
        </p>
      </div>

      <div
        onCopy={blockEvent}
        onCut={blockEvent}
        onContextMenu={blockEvent}
        onDragStart={blockEvent}
        className={`bm-protected-clinical relative ${className}`}
      >
        {/* Subtelny znak wodny w tle (nie blokuje klikania w checklisty i przyciski) */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit] z-0 opacity-[0.032]"
        >
          <div className="grid grid-cols-2 gap-y-24 gap-x-10 -rotate-12 scale-125 py-8 px-4 text-center text-[11px] font-black tracking-[0.28em] text-[#0c1324]">
            {Array.from({ length: 12 }).map((_, idx) => (
              <span key={idx}>{watermarkText}</span>
            ))}
          </div>
        </div>

        {/* Pasek statusu ochrony treści */}
        <div className="relative z-10 mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-blue-200/80 bg-blue-50/75 px-4 py-2.5 text-[11px] font-semibold text-[#1e3a8a]">
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-[#2563eb] shrink-0" />
            <span>{badgeLabel}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#3b5582]">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            Interaktywna checklista i zapis w Strefie Pacjenta bez pobierania pliku
          </span>
        </div>

        {/* Właściwa treść zaleceń */}
        <div className="relative z-10">{children}</div>

        {/* Dyskretne powiadomienie po próbie kopiowania / menu kontekstowego / druku */}
        {notice && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 max-w-sm rounded-2xl border border-blue-300/80 bg-[#0e1b33]/95 px-4 py-3 text-xs font-medium text-white shadow-2xl backdrop-blur"
          >
            <div className="flex items-start gap-2.5">
              <Lock className="h-4 w-4 text-sky-300 shrink-0 mt-0.5" />
              <span>{notice}</span>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
