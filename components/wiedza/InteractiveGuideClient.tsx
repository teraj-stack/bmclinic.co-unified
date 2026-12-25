'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  BookmarkPlus,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  HeartPulse,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import type { InteractiveGuide } from '@/lib/interactiveGuidesData';
import ProtectedClinicalContent from '@/components/pacjent/ProtectedClinicalContent';

function AnimatedGuideDiagram({
  type,
  activeStep,
}: {
  type: InteractiveGuide['diagramType'];
  activeStep: number;
}) {
  return (
    <div className="relative overflow-hidden rounded-[24px] border border-[#c5d4ee]/80 bg-gradient-to-br from-[#0e1b33] via-[#132544] to-[#0a1428] p-5 sm:p-7 text-white shadow-[0_18px_40px_-14px_rgba(12,26,58,0.45)]">
      <style>{`
        @keyframes bmGuidePulse {
          0%, 100% { opacity: 0.45; transform: scale(0.96); }
          50% { opacity: 1; transform: scale(1.06); }
        }
        @keyframes bmGuideFlow {
          from { stroke-dashoffset: 48; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes bmGuideFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        .bm-guide-pulse {
          transform-origin: center;
          transform-box: fill-box;
          animation: bmGuidePulse 2.4s ease-in-out infinite;
        }
        .bm-guide-flow {
          stroke-dasharray: 8 8;
          animation: bmGuideFlow 2.2s linear infinite;
        }
        .bm-guide-float {
          animation: bmGuideFloat 3.4s ease-in-out infinite;
        }
      `}</style>

      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/35 bg-sky-400/15 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-sky-200">
          <Sparkles className="h-3 w-3" />
          Interaktywny Schemat · Etap 0{activeStep + 1}
        </span>
        <span className="text-[11px] font-medium text-sky-200/75">
          Klikaj etapy poniżej, aby podświetlić fazę
        </span>
      </div>

      <svg viewBox="0 0 640 220" className="w-full h-auto max-h-[230px]" aria-hidden="true">
        <defs>
          <radialGradient id="guideOrb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#2563eb" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0a1428" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="guideBeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#93c5fd" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#facc15" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        <rect width="640" height="220" rx="18" fill="transparent" />

        {/* Tło siatki */}
        {[55, 110, 165].map((y) => (
          <line key={y} x1="24" y1={y} x2="616" y2={y} stroke="#93c5fd" strokeOpacity="0.08" strokeWidth="1" />
        ))}

        {/* Ścieżka przepływu łącząca 4 węzły */}
        <path
          d="M 96 112 C 175 62, 230 62, 260 112 C 295 162, 355 162, 390 112 C 425 62, 485 62, 544 112"
          fill="none"
          stroke="url(#guideBeam)"
          strokeWidth="3"
          className="bm-guide-flow"
        />

        {/* Specjalistyczny detal centralny zależny od typu schematu */}
        {(type === 'lhp-laser' || type === 'filac-laser' || type === 'evlt-vein') && (
          <g opacity="0.9">
            <circle cx={96 + activeStep * 149} cy={112} r="48" fill="url(#guideOrb)" className="bm-guide-pulse" />
            <circle
              cx={96 + activeStep * 149}
              cy={112}
              r="34"
              fill="none"
              stroke="#facc15"
              strokeWidth="1.5"
              strokeDasharray="4 5"
              className="bm-guide-pulse"
            />
          </g>
        )}

        {(type === 'clacs-cryo' || type === 'vein-exercises' || type === 'hemoroidy-stages' || type === 'checklist-habits' || type === 'chirurgia-wound' || type === 'estetyka-skin') && (
          <g>
            <circle cx={96 + activeStep * 149} cy={112} r="52" fill="url(#guideOrb)" className="bm-guide-pulse" />
            <circle
              cx={96 + activeStep * 149}
              cy={112}
              r="36"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.8"
              strokeOpacity="0.7"
              className="bm-guide-pulse"
            />
          </g>
        )}

        {/* 4 interaktywne węzły etapów */}
        {[0, 1, 2, 3].map((idx) => {
          const cx = 96 + idx * 149;
          const cy = 112;
          const isCurrent = idx === activeStep;
          const isDone = idx < activeStep;
          return (
            <g key={idx} className={isCurrent ? 'bm-guide-float' : ''}>
              <circle
                cx={cx}
                cy={cy}
                r={isCurrent ? 26 : 20}
                fill={isCurrent ? '#2563eb' : isDone ? '#0f766e' : '#162747'}
                stroke={isCurrent ? '#facc15' : isDone ? '#5eead4' : '#60a5fa'}
                strokeWidth={isCurrent ? 3 : 1.6}
              />
              <text
                x={cx}
                y={cy + 5}
                textAnchor="middle"
                fill="#ffffff"
                fontSize={isCurrent ? '14' : '12'}
                fontWeight="700"
              >
                0{idx + 1}
              </text>
              <text
                x={cx}
                y={cy + 46}
                textAnchor="middle"
                fill={isCurrent ? '#fef08a' : '#bfdbfe'}
                fontSize="11"
                fontWeight={isCurrent ? '700' : '500'}
              >
                {type === 'hemoroidy-stages' ? `Stopień ${idx + 1}` : `Etap ${idx + 1}`}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function InteractiveGuideClient({
  guide,
  relatedGuides,
}: {
  guide: InteractiveGuide;
  relatedGuides: InteractiveGuide[];
}) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [note, setNote] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [savedOnProfile, setSavedOnProfile] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [pendingSyncAfterLogin, setPendingSyncAfterLogin] = useState(false);

  const storageKey = `bm-interactive-guide:${guide.slug}`;

  const activeStep = guide.steps[activeStepIdx] ?? guide.steps[0];
  const progressPct =
    guide.checklist.length > 0
      ? Math.round((checkedIds.length / guide.checklist.length) * 100)
      : 0;

  const saveToProfileApi = useCallback(
    async (stepIdx: number, checked: string[], noteText: string) => {
      setSaving(true);
      setSaveMessage('');
      try {
        const res = await fetch('/api/pacjent/workspace', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'save_guide',
            slug: guide.slug,
            title: guide.title,
            zone: guide.zone,
            activeStep: stepIdx,
            checkedIds: checked,
            totalChecklist: guide.checklist.length,
            note: noteText,
          }),
        });
        const data = await res.json();
        if (res.status === 401) {
          setIsLoggedIn(false);
          setPendingSyncAfterLogin(true);
          setSaveMessage('Zaloguj się w Strefie Pacjenta (/strefa-pacjenta), aby zapisać ten przewodnik na swoim profilu.');
          return false;
        }
        if (!res.ok || !data.ok) {
          setSaveMessage(data?.error || 'Nie udało się zapisać na profilu.');
          return false;
        }
        setIsLoggedIn(true);
        setSavedOnProfile(true);
        setPendingSyncAfterLogin(false);
        setSaveMessage('Zapisano na Twoim profilu w Strefie Pacjenta.');
        return true;
      } catch {
        setSaveMessage('Błąd połączenia podczas zapisu na profilu.');
        return false;
      } finally {
        setSaving(false);
      }
    },
    [guide.checklist.length, guide.slug, guide.title, guide.zone],
  );

  // Restore draft from localStorage & sync from logged-in patient profile
  useEffect(() => {
    try {
      const cached = localStorage.getItem(storageKey);
      if (cached) {
        const parsed = JSON.parse(cached) as {
          activeStepIdx?: number;
          checkedIds?: string[];
          note?: string;
        };
        if (typeof parsed.activeStepIdx === 'number') setActiveStepIdx(parsed.activeStepIdx);
        if (Array.isArray(parsed.checkedIds)) setCheckedIds(parsed.checkedIds);
        if (typeof parsed.note === 'string') setNote(parsed.note);
      }
    } catch {
      // ignore
    }

    const loadProfileState = async () => {
      try {
        const res = await fetch('/api/pacjent/workspace', { cache: 'no-store' });
        if (!res.ok) {
          setIsLoggedIn(false);
          return;
        }
        const data = await res.json();
        if (data?.ok && data.account) {
          setIsLoggedIn(true);
          const savedList = Array.isArray(data.account.savedGuides) ? data.account.savedGuides : [];
          const found = savedList.find((g: { slug?: string }) => g.slug === guide.slug);
          if (found) {
            setSavedOnProfile(true);
            if (typeof found.activeStep === 'number') setActiveStepIdx(found.activeStep);
            if (Array.isArray(found.checkedIds)) setCheckedIds(found.checkedIds);
            if (typeof found.note === 'string') setNote(found.note);
          }
        }
      } catch {
        // ignore
      }
    };

    loadProfileState();
  }, [guide.slug, storageKey]);

  // Persist local working copy automatically
  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ activeStepIdx, checkedIds, note }),
      );
    } catch {
      // ignore
    }
  }, [activeStepIdx, checkedIds, note, storageKey]);

  // Auto-save to profile immediately after patient completes 1-click SMS login
  useEffect(() => {
    const onSessionChange = async () => {
      try {
        const res = await fetch('/api/pacjent/session', { cache: 'no-store' });
        const data = await res.json();
        const logged = Boolean(data?.ok && data.patient);
        setIsLoggedIn(logged);
        if (logged && pendingSyncAfterLogin) {
          await saveToProfileApi(activeStepIdx, checkedIds, note);
        }
      } catch {
        // ignore
      }
    };
    window.addEventListener('bm-patient-session-changed', onSessionChange);
    return () => window.removeEventListener('bm-patient-session-changed', onSessionChange);
  }, [activeStepIdx, checkedIds, note, pendingSyncAfterLogin, saveToProfileApi]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSaveToProfile = () => {
    saveToProfileApi(activeStepIdx, checkedIds, note);
  };

  const guideContent = (
    <div className="mx-auto max-w-5xl space-y-8 relative z-10">
      {/* Nagłówek przewodnika */}
      <section className="strefa-pearl-card rounded-[28px] p-6 sm:p-10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/strefa-pacjenta?strefa=${guide.zone}`}
            className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-semibold"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#2563eb]" />
            Wróć do Strefy Pacjenta ({guide.zone === 'proktologia' ? 'Proktologia' : guide.zone === 'flebologia' ? 'Flebologia' : guide.zone === 'chirurgia' ? 'Chirurgia Ogólna' : 'Medycyna Estetyczna'})
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link href="/prowadzenie-gojenia" className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-semibold">
              <HeartPulse className="h-3.5 w-3.5 text-emerald-600" />
              Bezpieczne gojenie
            </Link>
            <Link href={`/rezerwacja/${guide.specialtySlug}`} className="bm-consultation-btn">
              <span>Umów wizytę</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div className="space-y-3 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">
              {guide.tag}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/80 border border-[#c5d4ee] px-3 py-1 text-[11px] font-semibold text-[#46536e]">
              <Clock className="h-3 w-3 text-[#2563eb]" />
              {guide.readTime}
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0c1324] leading-tight">
            {guide.title}
          </h1>
          <p className="text-sm sm:text-base text-[#46536e] leading-relaxed">{guide.subtitle}</p>
        </div>

        {guide.keyAlert && (
          <div className="rounded-2xl border border-blue-300/80 bg-blue-50/90 p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm font-semibold text-[#0c1324] leading-relaxed">
            <ShieldCheck className="h-5 w-5 text-[#1d4ed8] shrink-0 mt-0.5" />
            <span>{guide.keyAlert}</span>
          </div>
        )}

        <div className="grid gap-2.5 sm:grid-cols-3 pt-1">
          {guide.highlights.map((h) => (
            <div
              key={h}
              className="strefa-pearl-subcard rounded-2xl px-4 py-3 flex items-center gap-2.5 text-xs font-semibold text-[#0c1324]"
            >
              <ShieldCheck className="h-4 w-4 text-[#2563eb] shrink-0" />
              <span>{h}</span>
            </div>
          ))}
        </div>
      </section>

        {/* Interaktywny Schemat + Przełącznik Kroków */}
        <section className="strefa-pearl-card rounded-[28px] p-6 sm:p-8 space-y-6">
          <AnimatedGuideDiagram type={guide.diagramType} activeStep={activeStepIdx} />
          <p className="text-xs text-[#46536e] text-center">{guide.diagramCaption}</p>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4" role="tablist">
            {guide.steps.map((step, idx) => {
              const isSelected = idx === activeStepIdx;
              return (
                <button
                  key={step.code}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStepIdx(idx)}
                  className={`rounded-2xl p-4 text-left transition cursor-pointer ${
                    isSelected
                      ? 'strefa-cobalt-cta shadow-lg scale-[1.01]'
                      : 'strefa-pearl-subcard hover:border-[#2563eb]/60'
                  }`}
                >
                  <div
                    className={`text-[10.5px] font-bold uppercase tracking-[0.18em] ${
                      isSelected ? 'text-blue-100' : 'text-[#2563eb]'
                    }`}
                  >
                    Etap {step.code}
                  </div>
                  <div
                    className={`mt-1 text-sm font-bold ${
                      isSelected ? 'text-white' : 'text-[#0c1324]'
                    }`}
                  >
                    {step.label}
                  </div>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="rounded-2xl border border-[#c5d4ee]/80 bg-white/85 p-6 sm:p-7 space-y-4 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-bold text-[#1d4ed8]">
                {activeStep.code} · {activeStep.label}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#46536e]">
                <Clock className="h-3.5 w-3.5 text-[#2563eb]" />
                {activeStep.timing}
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#0c1324]">
              {activeStep.title}
            </h2>
            <p className="text-sm sm:text-base text-[#364159] leading-relaxed">
              {activeStep.summary}
            </p>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/85 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-950 flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{activeStep.keyTakeaway}</span>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                disabled={activeStepIdx === 0}
                onClick={() => setActiveStepIdx((i) => Math.max(0, i - 1))}
                className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold disabled:opacity-40 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Poprzedni etap
              </button>
              <button
                type="button"
                disabled={activeStepIdx === guide.steps.length - 1}
                onClick={() => setActiveStepIdx((i) => Math.min(guide.steps.length - 1, i + 1))}
                className="strefa-cobalt-cta inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold disabled:opacity-40 cursor-pointer"
              >
                Następny etap
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>

          {/* Pełna treść artykułu zaleceń (sekcje medyczne) */}
          {guide.sections && guide.sections.length > 0 && (
            <section className="strefa-pearl-card rounded-[28px] p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-2.5 border-b border-[#c5d4ee]/65 pb-4">
                <div className="strefa-pearl-emblem flex h-9 w-9 items-center justify-center rounded-xl shrink-0">
                  <BookOpen className="h-4 w-4 text-[#2563eb]" />
                </div>
                <div>
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#2563eb]">
                    Szczegółowe zalecenia lekarskie BM Clinic
                  </span>
                  <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#0c1324]">
                    Zasady postępowania krok po kroku
                  </h2>
                </div>
              </div>

              <div className="space-y-6">
                {guide.sections.map((section) => (
                  <article
                    key={section.heading}
                    className="rounded-2xl border border-[#c5d4ee]/75 bg-white/80 p-5 sm:p-6 space-y-3"
                  >
                    <h3 className="text-base sm:text-lg font-bold text-[#0c1324]">{section.heading}</h3>
                    <p className="text-sm leading-relaxed text-[#364159]">{section.body}</p>
                    {section.bullets.length > 0 && (
                      <ul className="space-y-2 pt-1">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#364159]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563eb]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Interaktywna Checklista z paskiem postępu */}
        <section className="strefa-pearl-card rounded-[28px] p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#2563eb]">
                Interaktywna Checklista Pacjenta
              </span>
              <h2 className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#0c1324]">
                {guide.checklistTitle}
              </h2>
            </div>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-bold text-[#1d4ed8]">
              Ukończono: {checkedIds.length} / {guide.checklist.length} ({progressPct}%)
            </span>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-blue-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2563eb] to-emerald-500 transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {guide.checklist.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleCheck(item.id)}
                  className={`rounded-2xl border p-4 text-left transition cursor-pointer flex items-start gap-3 ${
                    checked
                      ? 'border-emerald-400 bg-emerald-50/90 shadow-sm'
                      : 'border-[#c5d4ee]/80 bg-white/80 hover:border-[#2563eb]/60'
                  }`}
                >
                  {checked ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="h-5 w-5 text-[#94a3b8] shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <div
                      className={`text-sm font-bold ${
                        checked ? 'text-emerald-950 line-through decoration-emerald-500/60' : 'text-[#0c1324]'
                      }`}
                    >
                      {item.label}
                    </div>
                    <div className="text-xs text-[#46536e] leading-relaxed">{item.detail}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Własne notatki pacjenta + zapis bezpośrednio na profilu w Strefie Pacjenta */}
          <div className="rounded-2xl border border-[#c5d4ee]/90 bg-white/85 p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#1d4ed8]">
                  Twoja praca z materiałem · Zapis w Strefie Pacjenta
                </div>
                <p className="text-xs text-[#46536e]">
                  Zapisz zaznaczone punkty oraz własne pytania do lekarza bezpośrednio na swoim profilu pacjenta, aby wrócić do nich w dowolnej chwili.
                </p>
              </div>
              {savedOnProfile && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                  <BookmarkCheck className="h-3.5 w-3.5" />
                  Zapisano na profilu
                </span>
              )}
            </div>

            <textarea
              data-allow-copy-input="true"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              placeholder="Twoje notatki lub pytania do lekarza dotyczące tego materiału (np. przyjmowane leki, objawy, termin wizyty)…"
              className="strefa-pearl-input w-full rounded-xl p-3.5 text-sm text-[#0c1324] placeholder:text-[#64748b] focus:outline-none"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSaveToProfile}
                  className="strefa-cobalt-cta inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm font-bold cursor-pointer disabled:opacity-60"
                >
                  {savedOnProfile ? (
                    <BookmarkCheck className="h-4 w-4" />
                  ) : (
                    <BookmarkPlus className="h-4 w-4" />
                  )}
                  <span>
                    {saving
                      ? 'Zapisywanie…'
                      : savedOnProfile
                        ? 'Zaktualizuj zapis na moim profilu'
                        : isLoggedIn
                          ? 'Zapisz na moim profilu w Strefie Pacjenta'
                          : 'Zaloguj SMS (1 klik) i zapisz na moim profilu'}
                  </span>
                </button>
                {savedOnProfile && (
                  <Link
                    href="/strefa-pacjenta"
                    className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-xs font-semibold"
                  >
                    Otwórz mój profil →
                  </Link>
                )}
              </div>
              {saveMessage && (
                <span className="text-xs font-semibold text-emerald-800">{saveMessage}</span>
              )}
            </div>
          </div>
        </section>

        {/* Objawy alarmowe — pilny kontakt z BM Clinic */}
        {guide.redFlags && guide.redFlags.length > 0 && (
          <section className="strefa-pearl-card rounded-[28px] border-2 border-rose-200/90 bg-rose-50/45 p-6 sm:p-8 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-rose-800">
                <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0" />
                <span>Kiedy pilnie skontaktować się z BM Clinic (+48 510 432 361)</span>
              </div>
              <a
                href="tel:+48510432361"
                className="rounded-full bg-rose-600 px-3.5 py-1.5 text-xs font-bold text-white no-underline hover:bg-rose-700 transition"
              >
                Zadzwoń: +48 510 432 361
              </a>
            </div>
            <ul className="space-y-1.5 text-sm text-rose-950 leading-relaxed">
              {guide.redFlags.map((flag) => (
                <li key={flag} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-600" />
                  <span>{flag}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Najczęstsze pytania (FAQ) */}
        {guide.faqs.length > 0 && (
          <section className="strefa-pearl-card rounded-[28px] p-6 sm:p-8 space-y-4">
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#0c1324]">
              Najczęstsze pytania pacjentów
            </h2>
            <div className="space-y-3">
              {guide.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-[#c5d4ee]/80 bg-white/85 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="font-semibold text-sm sm:text-base text-[#0c1324]">{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 text-[#2563eb] shrink-0" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-[#2563eb] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#c5d4ee]/60 px-5 py-4 text-sm text-[#46536e] leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Pozostałe przewodniki i zalecenia w tej samej specjalizacji */}
        {relatedGuides.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-fraunces)] text-xl sm:text-2xl font-semibold text-[#0c1324]">
              {guide.isPostOpRecommendation
                ? 'Zalecenia po innych zabiegach w tej specjalizacji'
                : 'Inne interaktywne przewodniki w tej specjalizacji'}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {relatedGuides.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/przewodniki/${rel.slug}`}
                  className="strefa-pearl-subcard group rounded-2xl p-4 flex items-center justify-between gap-3 transition hover:-translate-y-0.5"
                >
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#2563eb]">
                      {rel.tag}
                    </div>
                    <div className="text-sm font-semibold text-[#0c1324] group-hover:text-[#1d4ed8] transition">
                      {rel.title}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#2563eb] shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}
    </div>
  );

  return (
    <main className="strefa-pearl-canvas min-h-screen py-10 px-4 sm:px-6 overflow-hidden">
      {guide.protectedReadOnly ? (
        <ProtectedClinicalContent
          enableGlobalShortcutGuard
          badgeLabel={`Autorskie zalecenia BM Clinic (${guide.procedureCode || 'ONLINE'}) · Tylko do odczytu na stronie`}
          className="mx-auto max-w-5xl"
        >
          {guideContent}
        </ProtectedClinicalContent>
      ) : (
        guideContent
      )}
    </main>
  );
}
