'use client';

import { useEffect, useState } from 'react';

export interface ScheduleTask {
  id: string;
  label: string;
  tone?: 'critical' | 'default';
}

export interface ScheduleDay {
  day: number;
  phase: string;
  focus: string;
  tasks: ScheduleTask[];
}

const STORAGE_KEY = 'bmclinic_healing_checklist_v1';

export default function HealingChecklistClient({
  schedule,
}: {
  schedule: ScheduleDay[];
}) {
  const [selectedDay, setSelectedDay] = useState<number>(0);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setChecked(JSON.parse(raw));
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const current = schedule.find((d) => d.day === selectedDay) ?? schedule[0];
  const totalTasks = schedule.reduce((acc, d) => acc + d.tasks.length, 0);
  const completedTasks = Object.values(checked).filter(Boolean).length;
  const pct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Progress bar */}
      <div className="strefa-pearl-card rounded-[24px] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-semibold text-[#0c1324]">
            Postęp protokołu pozabiegowego ({completedTasks} / {totalTasks} kroków)
          </span>
          <span className="font-bold text-[#2563eb]">{pct}%</span>
        </div>
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/80 border border-white">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#4f46e5] transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Day selector */}
      <div className="flex flex-wrap gap-2">
        {schedule.map((d) => {
          const dayDone = d.tasks.every((t) => checked[t.id]);
          const isActive = d.day === current.day;
          return (
            <button
              key={d.day}
              type="button"
              onClick={() => setSelectedDay(d.day)}
              className={`rounded-full px-5 py-3 text-xs font-semibold ${
                isActive
                  ? 'strefa-cobalt-cta'
                  : dayDone
                  ? 'strefa-pearl-pill border-emerald-300 text-emerald-700'
                  : 'strefa-pearl-pill'
              }`}
            >
              {d.phase}
            </button>
          );
        })}
      </div>

      {/* Active day checklist */}
      <section className="strefa-pearl-card rounded-[26px] p-6 sm:p-7">
        <div className="border-b border-[#c5d4ee]/65 pb-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#2563eb]">
            {current.phase}
          </p>
          <h2 className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#0c1324]">
            {current.focus}
          </h2>
        </div>

        <ul className="mt-5 space-y-3">
          {current.tasks.map((task) => {
            const isDone = !!checked[task.id];
            const isCritical = task.tone === 'critical';
            return (
              <li key={task.id}>
                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                    isDone
                      ? 'bg-emerald-50/75 border-emerald-200 text-[#64748b] line-through'
                      : isCritical
                      ? 'strefa-pearl-subcard border-blue-300 text-[#0c1324]'
                      : 'strefa-pearl-subcard text-[#0c1324]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isDone}
                    onChange={() => toggle(task.id)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#2563eb]"
                  />
                  <div className="flex-1 text-sm leading-relaxed">
                    <span>{task.label}</span>
                    {isCritical && !isDone && (
                      <span className="ml-2 inline-block rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold uppercase text-[#1d4ed8]">
                        Krytyczne okno
                      </span>
                    )}
                  </div>
                </label>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
