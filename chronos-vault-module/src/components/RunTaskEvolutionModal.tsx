import React, { useMemo, useState } from 'react';
import { X, Play, CheckCircle2, Sparkles, Clock, Target, ArrowRight } from 'lucide-react';

export interface RunTaskItemLike {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in_progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate?: string;
  estimatedMinutes?: number;
  tags?: string[];
}

interface Props {
  task: RunTaskItemLike;
  allTasks?: RunTaskItemLike[];
  onSelectTask?: (task: RunTaskItemLike) => void;
  onClose: () => void;
  onAdvanceStatus?: (taskId: string, nextStatus: RunTaskItemLike['status']) => void;
}

function detectDomainNodes(task: RunTaskItemLike): [string, string, string] {
  const hay = `${task.title} ${task.description || ''} ${(task.tags || []).join(' ')}`.toLowerCase();
  if (/proktolog|flebolog|wizyt|teleporad|pacjent|gojeni/.test(hay)) return ['LP / Blog', 'Strefa', 'Wizyta'];
  if (/seo|aeo|gsc|google|cennik|konwersj|przepływ/.test(hay)) return ['Google', 'Cennik', 'Rezerw.'];
  if (/sentinel|shield|dron|bezpiecz|e2ee|radar/.test(hay)) return ['Skan RF', 'Tarcza', 'Raport'];
  if (/kanban|chmurk|mapa|taskkill|kalendarz/.test(hay)) return ['Mapa', 'Kanban', 'Sync'];
  return ['Analiza', 'Moduł', 'Publikacja'];
}

function TaskFocusedInfographicSvg({
  step,
  task,
  progressPct,
  isActive,
}: {
  step: number;
  task: RunTaskItemLike;
  progressPct: number;
  isActive: boolean;
}) {
  const mins = task.estimatedMinutes || 20;
  const prioColor =
    task.priority === 'urgent'
      ? '#fb7185'
      : task.priority === 'high'
        ? '#fbbf24'
        : '#34d399';
  const [n1, n2, n3] = detectDomainNodes(task);

  if (step === 1) {
    // 01: Target Scope Radar & Task Anatomy focused on current task
    return (
      <svg viewBox="0 0 180 126" className="w-full h-32">
        <defs>
          <radialGradient id="rtPed1" cx="50%" cy="88%" r="55%">
            <stop offset="0%" stopColor="#34d399" stopOpacity={isActive ? '0.75' : '0.42'} />
            <stop offset="100%" stopColor="#020806" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="90" cy="112" rx="72" ry="12" fill="url(#rtPed1)" />
        <ellipse cx="90" cy="112" rx="48" ry="6" fill="none" stroke="#34d399" strokeOpacity="0.45" strokeWidth="1" />
        {/* Concentric holographic scope rings */}
        <circle cx="90" cy="54" r="38" fill="rgba(16,185,129,0.06)" stroke="#34d399" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="4 3" />
        <circle cx="90" cy="54" r="25" fill="rgba(16,185,129,0.12)" stroke="#6ee7b7" strokeWidth="1.4" />
        <circle cx="90" cy="54" r="10" fill="rgba(52,211,153,0.22)" stroke={prioColor} strokeWidth="2" />
        <line x1="90" y1="10" x2="90" y2="98" stroke="#6ee7b7" strokeOpacity="0.35" strokeWidth="1" />
        <line x1="42" y1="54" x2="138" y2="54" stroke="#6ee7b7" strokeOpacity="0.35" strokeWidth="1" />
        {/* Live callout badges */}
        <rect x="6" y="12" width="52" height="17" rx="8.5" fill="rgba(4,24,18,0.92)" stroke={prioColor} strokeWidth="1" />
        <text x="32" y="23.5" textAnchor="middle" fill="#ecfdf5" fontSize="8" fontWeight="800">
          {task.priority.toUpperCase()}
        </text>
        <rect x="122" y="12" width="52" height="17" rx="8.5" fill="rgba(4,24,18,0.92)" stroke="#34d399" strokeWidth="1" />
        <text x="148" y="23.5" textAnchor="middle" fill="#a7f3d0" fontSize="8" fontWeight="800">
          ⏱ {mins}m
        </text>
        <text x="90" y="106" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontWeight="700" letterSpacing="1.2">
          FOKUS: ZAKRES CELU
        </text>
      </svg>
    );
  }

  if (step === 2) {
    // 02: Patient & Section Flow Architecture Blueprint
    return (
      <svg viewBox="0 0 180 126" className="w-full h-32">
        <defs>
          <radialGradient id="rtPed2" cx="50%" cy="88%" r="55%">
            <stop offset="0%" stopColor="#10b981" stopOpacity={isActive ? '0.78' : '0.45'} />
            <stop offset="100%" stopColor="#020806" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="90" cy="112" rx="72" ry="12" fill="url(#rtPed2)" />
        {/* Flow connecting curves */}
        <path d="M 34 52 C 58 24, 68 24, 90 52 C 112 80, 122 80, 146 52" fill="none" stroke="#34d399" strokeWidth="2.2" />
        <path d="M 34 52 L 146 52" fill="none" stroke="#a7f3d0" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.6" />
        {/* 3 Dynamic Domain Nodes */}
        {[
          { cx: 34, cy: 52, label: n1 },
          { cx: 90, cy: 52, label: n2 },
          { cx: 146, cy: 52, label: n3 },
        ].map((nd, idx) => (
          <g key={idx}>
            <circle cx={nd.cx} cy={nd.cy} r="18" fill="rgba(5,32,24,0.92)" stroke="#6ee7b7" strokeWidth="1.5" />
            <circle cx={nd.cx} cy={nd.cy} r="4.5" fill="#a7f3d0" />
            <text x={nd.cx} y="84" textAnchor="middle" fill="#d1fae5" fontSize="8.5" fontWeight="700">
              {nd.label}
            </text>
          </g>
        ))}
        <rect x="34" y="10" width="112" height="16" rx="8" fill="rgba(4,24,18,0.88)" stroke="rgba(110,231,183,0.45)" strokeWidth="1" />
        <text x="90" y="21" textAnchor="middle" fill="#a7f3d0" fontSize="7.8" fontWeight="800" letterSpacing="0.8">
          SZLAK PRZEPŁYWU SEKCJI
        </text>
        <text x="90" y="106" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontWeight="700" letterSpacing="1.2">
          ARCHITEKTURA 3-ETAPOWA
        </text>
      </svg>
    );
  }

  if (step === 3) {
    // 03: Cloud Execution & Live Uplift Beam
    return (
      <svg viewBox="0 0 180 126" className="w-full h-32">
        <defs>
          <radialGradient id="rtPed3" cx="50%" cy="85%" r="55%">
            <stop offset="0%" stopColor="#10b981" stopOpacity={isActive ? '0.88' : '0.52'} />
            <stop offset="100%" stopColor="#020806" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="rtCloudFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#047857" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <ellipse cx="90" cy="110" rx="74" ry="13" fill="url(#rtPed3)" />
        {/* Cloud hologram */}
        <path
          d="M 52 74 C 34 74 28 56 42 46 C 44 26 68 18 88 26 C 100 14 128 20 132 39 C 150 42 150 72 130 74 Z"
          fill="url(#rtCloudFill)"
          stroke="#6ee7b7"
          strokeWidth="2"
        />
        {/* Luminous uplink arrow */}
        <line x1="90" y1="106" x2="90" y2="42" stroke="#a7f3d0" strokeWidth="3.6" strokeLinecap="round" />
        <polyline points="77,55 90,41 103,55" fill="none" stroke="#ecfdf5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {/* Live execution progress bar */}
        <rect x="34" y="85" width="112" height="7" rx="3.5" fill="rgba(255,255,255,0.12)" />
        <rect x="34" y="85" width={Math.max(14, Math.round((progressPct / 100) * 112))} height="7" rx="3.5" fill="#34d399" />
        <text x="90" y="106" textAnchor="middle" fill="#a7f3d0" fontSize="8.5" fontWeight="800" letterSpacing="1.1">
          POSTĘP REALIZACJI: {progressPct}%
        </text>
      </svg>
    );
  }

  if (step === 4) {
    // 04: AI Verification, Telemetry & Drop-off Shield
    const r = 28;
    const circ = 2 * Math.PI * r;
    const dashOffset = circ * (1 - Math.max(0.25, progressPct / 100));
    return (
      <svg viewBox="0 0 180 126" className="w-full h-32">
        <defs>
          <radialGradient id="rtPed4" cx="50%" cy="88%" r="55%">
            <stop offset="0%" stopColor="#34d399" stopOpacity={isActive ? '0.85' : '0.48'} />
            <stop offset="100%" stopColor="#020806" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="90" cy="112" rx="72" ry="12" fill="url(#rtPed4)" />
        {/* Vertical energy column */}
        <line x1="90" y1="78" x2="90" y2="110" stroke="#6ee7b7" strokeWidth="3.2" />
        <ellipse cx="90" cy="110" rx="36" ry="6" fill="none" stroke="#34d399" strokeWidth="1.4" />
        {/* Circular AI gauge */}
        <circle cx="90" cy="48" r={r} fill="rgba(6,44,34,0.85)" stroke="rgba(110,231,183,0.22)" strokeWidth="5" />
        <circle
          cx="90"
          cy="48"
          r={r}
          fill="none"
          stroke="#34d399"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 90 48)"
        />
        <text x="90" y="45" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="900">
          {progressPct}%
        </text>
        <text x="90" y="57" textAnchor="middle" fill="#a7f3d0" fontSize="7.2" fontWeight="700">
          AUDYT AI
        </text>
        {/* Telemetry side bars */}
        {[22, 34, 48, 28].map((h, i) => (
          <rect key={i} x={14 + i * 7} y={76 - h} width="4" height={h} rx="2" fill="#34d399" fillOpacity={0.45 + i * 0.15} />
        ))}
        {[30, 44, 36, 50].map((h, i) => (
          <rect key={i} x={138 + i * 7} y={76 - h} width="4" height={h} rx="2" fill="#6ee7b7" fillOpacity={0.45 + i * 0.15} />
        ))}
        <text x="90" y="106" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontWeight="700" letterSpacing="1.1">
          KONTROLA &amp; TELEMETRIA
        </text>
      </svg>
    );
  }

  // 05: Intelligent Connected BM Clinic Ecosystem Orbit
  const satellites = [
    { cx: 30, cy: 32, lbl: 'SEO' },
    { cx: 150, cy: 32, lbl: 'GSC' },
    { cx: 24, cy: 76, lbl: 'MAPA' },
    { cx: 156, cy: 76, lbl: 'LIVE' },
    { cx: 90, cy: 14, lbl: 'AI' },
  ];
  return (
    <svg viewBox="0 0 180 126" className="w-full h-32">
      <defs>
        <radialGradient id="rtPed5" cx="50%" cy="86%" r="55%">
          <stop offset="0%" stopColor="#6ee7b7" stopOpacity={isActive ? '0.92' : '0.58'} />
          <stop offset="100%" stopColor="#020806" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="90" cy="112" rx="76" ry="12" fill="url(#rtPed5)" />
      <ellipse cx="90" cy="112" rx="52" ry="6.5" fill="none" stroke="#a7f3d0" strokeWidth="1.4" />
      <path d="M 62 110 L 76 74 L 104 74 L 118 110 Z" fill="rgba(52,211,153,0.18)" />
      {/* Central Holographic Globe */}
      <circle cx="90" cy="56" r="24" fill="rgba(16,185,129,0.24)" stroke="#a7f3d0" strokeWidth="1.8" />
      <ellipse cx="90" cy="56" rx="11" ry="24" fill="none" stroke="#6ee7b7" strokeWidth="1.1" />
      <line x1="66" y1="56" x2="114" y2="56" stroke="#6ee7b7" strokeWidth="1.1" />
      <text x="90" y="59" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="900">
        BM LIVE
      </text>
      {satellites.map((s, idx) => (
        <g key={idx}>
          <line x1="90" y1="56" x2={s.cx} y2={s.cy} stroke="rgba(110,231,183,0.48)" strokeWidth="1.2" />
          <circle cx={s.cx} cy={s.cy} r="11" fill="#041c15" stroke="#6ee7b7" strokeWidth="1.3" />
          <text x={s.cx} y={s.cy + 3} textAnchor="middle" fill="#ecfdf5" fontSize="6.5" fontWeight="800">
            {s.lbl}
          </text>
        </g>
      ))}
      <text x="90" y="106" textAnchor="middle" fill="#ecfdf5" fontSize="8.5" fontWeight="800" letterSpacing="1.1">
        EKOSYSTEM BM CLINIC
      </text>
    </svg>
  );
}

export const RunTaskEvolutionModal: React.FC<Props> = ({
  task,
  allTasks,
  onSelectTask,
  onClose,
  onAdvanceStatus,
}) => {
  const initialStage =
    task.status === 'done' ? 5 : task.status === 'review' ? 4 : task.status === 'in_progress' ? 3 : 1;
  const [activeStage, setActiveStage] = useState<number>(initialStage);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const bulletLines = useMemo(() => {
    const raw = (task.description || '')
      .split(/\n+/)
      .map((l) => l.replace(/^\s*(?:[-*•–—]|\d+[.)]|\[[ xX]\])\s*/g, '').trim())
      .filter((l) => l.length > 2);
    return raw;
  }, [task.description]);

  const stages = useMemo(
    () => [
      {
        num: '01',
        title: 'CEL & ZAKRES',
        sub: 'Fokus operacyjny',
        metric: `${task.estimatedMinutes || 20} min`,
        bullets: [
          bulletLines[0] || task.title,
          `Priorytet: ${task.priority.toUpperCase()}`,
          task.tags && task.tags.length ? `Obszar: ${task.tags.slice(0, 2).join(', ')}` : 'Szybka ścieżka BM Clinic',
        ],
      },
      {
        num: '02',
        title: 'SZLAK & PLAN',
        sub: 'Przepływ pacjenta',
        metric: '3 sekcje',
        bullets: [
          bulletLines[1] || 'Weryfikacja przepływu między sekcjami',
          bulletLines[2] || 'Identyfikacja punktów rezygnacji',
          'Zgodność wizualna i UX',
        ],
      },
      {
        num: '03',
        title: 'WDROŻENIE',
        sub: 'Realizacja w chmurze',
        metric: 'Live Sync',
        bullets: [
          bulletLines[3] || 'Wprowadzenie zmian w module',
          'Synchronizacja GitHub ↔ Vercel',
          'Weryfikacja na żywo w przeglądarce',
        ],
      },
      {
        num: '04',
        title: 'AUDYT AI',
        sub: 'Kontrola jakości',
        metric: 'Zero błędów',
        bullets: [
          bulletLines[4] || 'Kontrola kontrastu, linków i telemetrii',
          'Sprawdzenie logów i czasu reakcji',
          'Potwierdzenie gotowości produkcyjnej',
        ],
      },
      {
        num: '05',
        title: 'EFEKT LIVE',
        sub: 'Zatwierdzone',
        metric: '100% Aktywne',
        bullets: [
          'Zintegrowane z ekosystemem BM Clinic',
          'Dostępne dla pacjentów i zespołu',
          'Monitorowane w Google Search / SEO',
        ],
      },
    ],
    [bulletLines, task.estimatedMinutes, task.priority, task.tags, task.title]
  );

  const totalChecklist = stages.length * 3;
  const completedChecklist = useMemo(() => {
    let done = 0;
    stages.forEach((st, sIdx) => {
      st.bullets.forEach((_, bIdx) => {
        const key = `${task.id}_${sIdx}_${bIdx}`;
        if (checkedSteps[key] || sIdx + 1 < activeStage || task.status === 'done') done += 1;
      });
    });
    return done;
  }, [activeStage, checkedSteps, stages, task.id, task.status]);

  const progressPct = Math.min(100, Math.round((completedChecklist / totalChecklist) * 100));

  const toggleBullet = (key: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAdvance = () => {
    const next = Math.min(5, activeStage + 1);
    setActiveStage(next);
    if (onAdvanceStatus) {
      if (next >= 5) onAdvanceStatus(task.id, 'done');
      else if (next === 4) onAdvanceStatus(task.id, 'review');
      else if (next >= 2) onAdvanceStatus(task.id, 'in_progress');
    }
  };

  return (
    <div
      data-gsc-dark-zone="true"
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/88 backdrop-blur-md p-2.5 sm:p-5 overflow-y-auto"
    >
      <div
        className="relative w-full max-w-7xl rounded-3xl overflow-hidden border border-emerald-400/45 p-4 sm:p-7 text-white shadow-[0_32px_100px_rgba(0,0,0,0.96),0_0_55px_rgba(16,185,129,0.22)]"
        style={{
          background:
            'radial-gradient(ellipse 58% 45% at 86% 12%, rgba(52,211,153,0.28), transparent 62%), radial-gradient(ellipse 46% 42% at 14% 88%, rgba(16,185,129,0.20), transparent 65%), linear-gradient(145deg, #020807 0%, #010404 52%, #041410 100%)',
        }}
      >
        {/* Ascending Luminous Diagonal Neon-Emerald Energy Beam */}
        <svg
          viewBox="0 0 1280 620"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="rtBeamCore" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.18" />
              <stop offset="45%" stopColor="#34d399" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#d1fae5" stopOpacity="1" />
            </linearGradient>
          </defs>
          <line x1="40" y1="560" x2="1220" y2="48" stroke="#10b981" strokeWidth="22" strokeOpacity="0.14" />
          <line x1="40" y1="560" x2="1220" y2="48" stroke="url(#rtBeamCore)" strokeWidth="4.5" />
          <path d="M 20 595 Q 640 500 1260 310" fill="none" stroke="rgba(52,211,153,0.34)" strokeWidth="2" />
          <path d="M 60 612 Q 700 530 1270 365" fill="none" stroke="rgba(16,185,129,0.22)" strokeWidth="1.4" />
        </svg>

        {/* Top Header + Live Task Switcher */}
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-4 mb-5">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-500/15 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-300">
                <Sparkles className="w-3.5 h-3.5" /> RUNTASK · PIONOWE KAFLE 01 → 05
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-black/50 px-2.5 py-0.5 font-mono text-[11px] text-emerald-200">
                <Clock className="w-3 h-3 text-emerald-400" /> {task.estimatedMinutes || 20} min
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-black/50 px-2.5 py-0.5 font-mono text-[11px] text-emerald-200">
                <Target className="w-3 h-3 text-emerald-400" /> Realizacja: {progressPct}%
              </span>
            </div>
            <h2 className="mt-2 text-xl sm:text-3xl font-extrabold tracking-tight text-white">
              {task.title}
            </h2>
            {allTasks && allTasks.length > 1 && onSelectTask && (
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300/80 mr-1">
                  Przełącz zadanie:
                </span>
                {allTasks.slice(0, 6).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      onSelectTask(t);
                      setActiveStage(
                        t.status === 'done' ? 5 : t.status === 'review' ? 4 : t.status === 'in_progress' ? 3 : 1
                      );
                    }}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer max-w-[200px] truncate ${
                      t.id === task.id
                        ? 'bg-emerald-400 text-slate-950 font-extrabold shadow-[0_0_14px_rgba(52,211,153,0.65)]'
                        : 'border border-emerald-400/30 bg-black/55 text-emerald-100 hover:border-emerald-300'
                    }`}
                  >
                    {t.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAdvance}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 px-4 py-2 text-xs font-extrabold text-slate-950 shadow-[0_0_28px_rgba(52,211,153,0.65)] hover:brightness-110 transition cursor-pointer"
            >
              {activeStage >= 5 ? <CheckCircle2 className="w-4 h-4" /> : <Play className="w-3.5 h-3.5" />}
              {activeStage >= 5 ? 'Zatwierdzone (Etap 05)' : `Uruchom Etap 0${activeStage + 1}`}
              {activeStage < 5 && <ArrowRight className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-emerald-400/45 bg-black/60 p-2 text-emerald-200 hover:bg-emerald-950/70 transition cursor-pointer"
              title="Zamknij RunTask"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 5 Tall Ascending Vertical Tiles with Luminous Perimeter Glow ("Obwodowe podświetlenie") & Task-Focused Infographics */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4 items-end pt-3 pb-2">
          {stages.map((st, idx) => {
            const stepNum = idx + 1;
            const isActive = stepNum === activeStage;
            const isDone = stepNum < activeStage || task.status === 'done';
            const liftPx = idx * 24;

            return (
              <div
                key={st.num}
                role="button"
                tabIndex={0}
                onClick={() => setActiveStage(stepNum)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActiveStage(stepNum);
                }}
                style={{
                  marginBottom: `${liftPx}px`,
                  boxShadow: isActive
                    ? '0 0 0 2px rgba(110,231,183,0.95), 0 0 32px rgba(52,211,153,0.58), inset 0 0 28px rgba(52,211,153,0.22), 0 28px 50px rgba(0,0,0,0.92)'
                    : isDone
                      ? '0 0 0 1.5px rgba(52,211,153,0.68), 0 0 20px rgba(16,185,129,0.32), inset 0 0 18px rgba(16,185,129,0.14), 0 22px 42px rgba(0,0,0,0.88)'
                      : '0 0 0 1.25px rgba(52,211,153,0.38), 0 0 14px rgba(16,185,129,0.18), inset 0 0 12px rgba(16,185,129,0.08), 0 18px 36px rgba(0,0,0,0.85)',
                }}
                className={`group relative text-left rounded-[22px] p-4 backdrop-blur-xl transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[372px] overflow-hidden ${
                  isActive
                    ? 'bg-gradient-to-b from-[#072b21]/92 via-[#041712]/95 to-[#020807]/98 -translate-y-1.5 scale-[1.025]'
                    : 'bg-gradient-to-b from-[#061c16]/85 via-[#030e0b]/94 to-[#010504]/98 hover:-translate-y-1 hover:brightness-110'
                }`}
              >
                {/* Top-right specular perimeter flare (like reference image) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 -right-6 h-20 w-20 rounded-full blur-xl transition-opacity"
                  style={{
                    background: isActive
                      ? 'radial-gradient(circle, rgba(167,243,208,0.85) 0%, rgba(16,185,129,0) 72%)'
                      : 'radial-gradient(circle, rgba(52,211,153,0.45) 0%, rgba(16,185,129,0) 72%)',
                  }}
                />
                {/* Crisp top luminous rim line */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-4 right-4 h-[2px] rounded-full"
                  style={{
                    background: isActive
                      ? 'linear-gradient(90deg, transparent, #a7f3d0, #34d399, transparent)'
                      : 'linear-gradient(90deg, transparent, rgba(110,231,183,0.65), transparent)',
                  }}
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-2xl font-black tracking-tight text-emerald-300 drop-shadow-[0_0_10px_rgba(52,211,153,0.6)]">
                      {st.num}
                    </span>
                    <span className="rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-200">
                      {stepNum === 5 ? '👑 ' : ''}
                      {st.metric}
                    </span>
                  </div>

                  <h3 className="mt-2 text-base font-black tracking-wide text-white leading-tight">
                    {st.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-semibold text-emerald-300">{st.sub}</p>

                  {/* Interactive Task-Focused Checklist */}
                  <ul className="mt-3 space-y-2 text-[11.5px] text-emerald-50/90">
                    {st.bullets.map((b, bIdx) => {
                      const cKey = `${task.id}_${idx}_${bIdx}`;
                      const isChecked = Boolean(checkedSteps[cKey]) || isDone;
                      return (
                        <li
                          key={bIdx}
                          onClick={(e) => toggleBullet(cKey, e)}
                          className="flex items-start gap-2 rounded-lg px-1.5 py-0.5 -mx-1.5 hover:bg-emerald-500/12 transition"
                        >
                          <span
                            className={`mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border text-[9px] font-black transition ${
                              isChecked
                                ? 'border-emerald-300 bg-emerald-400 text-slate-950'
                                : 'border-emerald-400/60 bg-black/40 text-transparent'
                            }`}
                          >
                            ✓
                          </span>
                          <span className={`line-clamp-2 leading-snug ${isChecked ? 'text-emerald-200/80 line-through' : ''}`}>
                            {b}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Task-Focused Holographic Infographic Graphic */}
                <div className="mt-3 pt-2 border-t border-emerald-400/20">
                  <TaskFocusedInfographicSvg
                    step={stepNum}
                    task={task}
                    progressPct={progressPct}
                    isActive={isActive}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
