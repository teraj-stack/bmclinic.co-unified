'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  History,
  Minus,
  PackageCheck,
  Plus,
  Zap,
} from 'lucide-react';
import type { ClinicalBomState } from '@/lib/clinicalBomStore';

const FinancialBomForecastWebGL3D = dynamic(
  () => import('@/components/admin/FinancialBomForecastWebGL3D'),
  {
    ssr: false,
    loading: () => (
      <div className="gsc-neon-card flex h-[430px] items-center justify-center rounded-3xl text-xs font-mono text-cyan-200/80">
        Inicjalizacja Krajobrazu Finansowego i Magazynu BOM 3D WebGL2...
      </div>
    ),
  }
);

interface Props {
  initialState: ClinicalBomState;
}

export default function ClinicalBomPanel({ initialState }: Props) {
  const [state, setState] = useState<ClinicalBomState>(initialState);
  const [tab, setTab] = useState<'kits' | 'consumables' | 'devices' | 'logs'>('kits');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [patientRef, setPatientRef] = useState('');

  const consumableMap = useMemo(
    () => new Map(state.consumables.map((c) => [c.id, c])),
    [state.consumables],
  );

  const lowStockCount = useMemo(
    () => state.consumables.filter((c) => c.stock <= c.minStock).length,
    [state.consumables],
  );

  async function handleDeductKit(kitId: string, kitName: string) {
    setBusyId(kitId);
    setToast(null);
    try {
      const res = await fetch('/api/admin/clinical-bom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'deduct_bom',
          kitId,
          performedBy: 'BM Clinic · Gabinet',
          patientRef: patientRef.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (data.ok && data.state) {
        setState(data.state);
        setPatientRef('');
        setToast(
          `Zaksięgowano zużycie: ${kitName} (${data.entry?.deducted?.length ?? 0} pozycji · ${data.entry?.totalCostPln ?? 0} zł)`,
        );
      } else {
        setToast(data.error || 'Błąd księgowania zestawu BOM.');
      }
    } catch {
      setToast('Błąd połączenia z API magazynu BOM.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleAdjustConsumable(consumableId: string, delta: number) {
    setBusyId(consumableId);
    try {
      const res = await fetch('/api/admin/clinical-bom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'adjust_consumable', consumableId, delta }),
      });
      const data = await res.json();
      if (data.ok && data.state) {
        setState(data.state);
      }
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="mx-auto mb-8 max-w-7xl px-4 pt-6 sm:px-6 space-y-6">
      {/* Etap 3: Interaktywny Krajobraz Finansowy & Magazyn BOM 3D (WebGL2 + GLSL) */}
      <FinancialBomForecastWebGL3D bomState={state} />

      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
              <Zap className="h-3.5 w-3.5" />
              #922 · Spis Urządzeń, Światłowody & Zestawy BOM (1 klik = zejście)
            </span>
            <h2 className="mt-2 text-xl font-bold text-slate-900">
              Magazyn Zabiegowy BM Clinic (Urządzenia + Materiały + Zestawy BOM)
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              {state.devices.length} urządzeń klinicznych · {state.consumables.length} materiałów zużywalnych ·{' '}
              {state.kits.length} ustandaryzowanych zestawów zabiegowych ·{' '}
              <span className={lowStockCount > 0 ? 'font-bold text-amber-700' : 'text-emerald-700'}>
                {lowStockCount} niskich stanów
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ['kits', `Zestawy BOM (${state.kits.length})`, PackageCheck],
                ['consumables', `Światłowody i materiały (${state.consumables.length})`, Activity],
                ['devices', `Urządzenia (${state.devices.length})`, Cpu],
                ['logs', `Historia zejść (${state.logs.length})`, History],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  tab === id
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {toast && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>{toast}</span>
          </div>
        )}

        {tab === 'kits' && (
          <div className="mt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-xs text-slate-700">
              <span>
                Opcjonalny symbol pacjenta / numer wizyty do rejestru zużycia:
              </span>
              <input
                type="text"
                value={patientRef}
                onChange={(e) => setPatientRef(e.target.value)}
                placeholder="np. Wizyta #2026-12-09 / LHP"
                className="w-full max-w-xs rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {state.kits.map((kit) => {
                const kitCost = kit.items.reduce((sum, item) => {
                  const con = consumableMap.get(item.consumableId);
                  return sum + (con ? con.unitCostPln * item.qty : 0);
                }, 0);
                const missingItems = kit.items.filter((item) => {
                  const con = consumableMap.get(item.consumableId);
                  return !con || con.stock < item.qty;
                });

                return (
                  <div
                    key={kit.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                          {kit.specialtyLabel}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-slate-500">
                          ~{Math.round(kitCost)} zł mat.
                        </span>
                      </div>
                      <h3 className="mt-2 text-sm font-bold text-slate-900">{kit.name}</h3>
                      <p className="mt-1 text-[11px] text-slate-600">{kit.notes}</p>

                      <ul className="mt-3 space-y-1 border-t border-slate-200/80 pt-2.5 text-xs">
                        {kit.items.map((item) => {
                          const con = consumableMap.get(item.consumableId);
                          const low = con ? con.stock < item.qty : true;
                          return (
                            <li
                              key={item.consumableId}
                              className="flex items-center justify-between gap-2 text-[11px]"
                            >
                              <span className="truncate text-slate-700">
                                {con?.name || item.consumableId}
                              </span>
                              <span
                                className={`shrink-0 font-mono font-semibold ${
                                  low ? 'text-rose-600' : 'text-slate-900'
                                }`}
                              >
                                {item.qty} {con?.unit || 'szt.'} (stan: {con?.stock ?? 0})
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200/80">
                      {missingItems.length > 0 && (
                        <p className="mb-2 flex items-center gap-1 text-[11px] font-semibold text-rose-700">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          Brakuje {missingItems.length} pozycji na stanie!
                        </p>
                      )}
                      <button
                        type="button"
                        disabled={busyId === kit.id}
                        onClick={() => handleDeductKit(kit.id, kit.name)}
                        className="w-full rounded-xl bg-emerald-700 px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-800 disabled:opacity-50"
                      >
                        {busyId === kit.id
                          ? 'Księgowanie zużycia…'
                          : '⚡ Zaksięguj zużycie (1 klik = zejście)'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'consumables' && (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                  <th className="py-2 pr-3">SKU</th>
                  <th className="py-2 pr-3">Materiał zużywalny</th>
                  <th className="py-2 pr-3">Koszt jedn.</th>
                  <th className="py-2 pr-3">Stan / Min</th>
                  <th className="py-2 text-right">Korekta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {state.consumables.map((c) => {
                  const isLow = c.stock <= c.minStock;
                  return (
                    <tr key={c.id} className={isLow ? 'bg-amber-50/70' : ''}>
                      <td className="py-2 pr-3 font-mono text-[11px] text-slate-500">{c.sku}</td>
                      <td className="py-2 pr-3 font-medium text-slate-900">{c.name}</td>
                      <td className="py-2 pr-3 font-mono text-slate-700">{c.unitCostPln} zł</td>
                      <td className="py-2 pr-3 font-mono font-bold">
                        <span className={isLow ? 'text-rose-700' : 'text-emerald-700'}>
                          {c.stock} {c.unit}
                        </span>{' '}
                        <span className="font-normal text-slate-400">/ min {c.minStock}</span>
                      </td>
                      <td className="py-2 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            disabled={busyId === c.id}
                            onClick={() => handleAdjustConsumable(c.id, -1)}
                            className="rounded-lg border border-slate-300 bg-white p-1 hover:bg-slate-100"
                            aria-label="Odejmij 1"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={busyId === c.id}
                            onClick={() => handleAdjustConsumable(c.id, 1)}
                            className="rounded-lg border border-slate-300 bg-white p-1 hover:bg-slate-100"
                            aria-label="Dodaj 1"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={busyId === c.id}
                            onClick={() => handleAdjustConsumable(c.id, 10)}
                            className="rounded-lg border border-emerald-300 bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100"
                          >
                            +10
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'devices' && (
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {state.devices.map((dev) => (
              <div
                key={dev.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-slate-500">{dev.code}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      dev.status === 'sprawne'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {dev.status === 'sprawne' ? 'Sprawne' : 'Do potwierdzenia (#921)'}
                  </span>
                </div>
                <h3 className="mt-1.5 text-sm font-bold text-slate-900">{dev.name}</h3>
                <p className="mt-1 text-[11px] text-slate-600">
                  {dev.specialtyLabel} · {dev.room}
                </p>
                <p className="mt-2 rounded-lg bg-white p-2 text-[11px] text-slate-700 border border-slate-200/70">
                  {dev.consumablesNote}
                </p>
              </div>
            ))}
          </div>
        )}

        {tab === 'logs' && (
          <div className="mt-5 space-y-2 text-xs">
            {state.logs.length === 0 ? (
              <p className="rounded-xl bg-slate-50 p-4 text-slate-500">
                Brak jeszcze zaksięgowanych zabiegów. Kliknij „Zaksięguj zużycie (1 klik = zejście)” na dowolnym zestawie BOM, aby przetestować automatyczne zdjęcie ze stanu.
              </p>
            ) : (
              state.logs.map((log) => (
                <div
                  key={log.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <strong className="text-slate-900">{log.kitName}</strong>
                    {log.patientRef && (
                      <span className="ml-2 rounded bg-slate-200 px-1.5 py-0.5 text-[10px] text-slate-700">
                        {log.patientRef}
                      </span>
                    )}
                    <div className="text-[11px] text-slate-500">
                      {new Date(log.timestamp).toLocaleString('pl-PL')} · {log.deducted.length} pozycji zdjętych
                    </div>
                  </div>
                  <span className="font-mono font-bold text-emerald-800">
                    {log.totalCostPln} zł
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}
