'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

interface SyncedVisit {
  id: string;
  externalBookingId: string;
  eventType: string;
  patientName: string;
  patientEmail: string;
  serviceName: string;
  startAt: string;
  status: string;
  welcomeEmailSent: boolean;
  reminderScheduled: boolean;
  receivedAt: string;
}

export default function AdminZnanyLekarzPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [enabled, setEnabled] = useState(true);
  const [zlProfileUrl, setZlProfileUrl] = useState('');
  const [doctorSlug, setDoctorSlug] = useState('jan-bujok-2');
  const [zlFacilityId, setZlFacilityId] = useState('');
  const [zlDoctorId, setZlDoctorId] = useState('');
  const [autoSendBmWelcomeEmail, setAutoSendBmWelcomeEmail] = useState(true);
  const [autoSchedule24hReminder, setAutoSchedule24hReminder] = useState(true);
  const [googleCalendarTwoWaySync, setGoogleCalendarTwoWaySync] = useState(true);
  const [syncedVisits, setSyncedVisits] = useState<SyncedVisit[]>([]);
  const [storageBackend, setStorageBackend] = useState<string>("checking");
  const [secretConfigured, setSecretConfigured] = useState<boolean>(false);

  useEffect(() => {
    fetch('/api/integrations/znanylekarz/config')
      .then((r) => r.json())
      .then((d) => {
        if (d?.config) {
          setEnabled(Boolean(d.config.enabled));
          setZlProfileUrl(d.config.zlProfileUrl || '');
          setDoctorSlug(d.config.doctorSlug || 'jan-bujok-2');
          setZlFacilityId(d.config.zlFacilityId || '');
          setZlDoctorId(d.config.zlDoctorId || '');
          setAutoSendBmWelcomeEmail(Boolean(d.config.autoSendBmWelcomeEmail));
          setAutoSchedule24hReminder(Boolean(d.config.autoSchedule24hReminder));
          setGoogleCalendarTwoWaySync(Boolean(d.config.googleCalendarTwoWaySync));
        }
        if (Array.isArray(d?.syncedVisits)) setSyncedVisits(d.syncedVisits);
        if (d?.storageBackend) setStorageBackend(String(d.storageBackend));
        setSecretConfigured(Boolean(d?.secretConfigured));
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/integrations/znanylekarz/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enabled,
          zlProfileUrl,
          doctorSlug,
          zlFacilityId,
          zlDoctorId,
          autoSendBmWelcomeEmail,
          autoSchedule24hReminder,
          googleCalendarTwoWaySync,
        }),
      });
      const data = await res.json();
      if (data?.status === 'ok') {
        setToast('✓ Zapisano konfigurację integracji ZnanyLekarz.pl');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSimulate = async () => {
    setSimulating(true);
    try {
      const res = await fetch('/api/integrations/znanylekarz/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'simulate-booking' }),
      });
      const data = await res.json();
      if (data?.snapshot?.syncedVisits) {
        setSyncedVisits(data.snapshot.syncedVisits);
        setToast('✓ Przetestowano rezerwację ze ZnanegoLekarza — wysłano mail powitalny BM Clinic i zaplanowano przypomnienie 24h!');
      }
    } finally {
      setSimulating(false);
    }
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
            Integracja Zewnętrzna · Docplanner / ZnanyLekarz.pl
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-white">
            🩺 Połączenie Serwisu ZnanyLekarz z BM Clinic
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Obsługuje 3 tryby jednocześnie: oficjalny Widget w <code>/rezerwacja</code>, dwukierunkowy most Google Calendar oraz Webhook API automatycznie wysyłający maile powitalne BM Clinic.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/rezerwacja"
            className="metal-chrome-edge rounded-xl px-4 py-2 text-xs font-semibold text-teal-200"
          >
            Podgląd na stronie /rezerwacja ↗
          </Link>
          <button
            type="button"
            disabled={simulating}
            onClick={handleSimulate}
            className="rounded-xl bg-[#00c3a5] px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-[#14d8b9] cursor-pointer"
          >
            {simulating ? 'Testuję…' : '⚡ Symuluj wizytę ze ZnanyLekarz'}
          </button>
        </div>
      </div>

      {toast && (
        <div className="rounded-xl border border-emerald-400/50 bg-emerald-500/15 px-4 py-3 text-xs font-semibold text-emerald-200">
          {toast}
        </div>
      )}

      <form onSubmit={handleSave} className="glass-card p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <h2 className="text-base font-semibold text-white">Parametry połączenia profilu i API</h2>
            <p className="text-xs text-slate-300">
              Adres Webhooka dla panelu ZnanyLekarz Pro / Docplanner API: <code className="text-teal-300">https://www.bmclinic.co/api/integrations/znanylekarz/webhook</code>
              <span className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] font-mono">
                Baza: {storageBackend === 'postgres' ? 'PostgreSQL (trwały zapis ✓)' : 'Tryb lokalny (fallback JSON)'} · Sekret webhooka: {secretConfigured ? 'ustawiony ✓' : 'brak (tryb otwarty)'}
              </span>
            </p>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-bold text-teal-200 cursor-pointer">
            <input
              type="checkbox"
              checked={enabled}
              onChange={(e) => setEnabled(e.target.checked)}
              className="h-4 w-4 accent-[#00c3a5]"
            />
            Zakładka ZnanyLekarz aktywna w /rezerwacja
          </label>
        </div>

        {loading ? (
          <p className="text-xs text-slate-400">Wczytywanie konfiguracji…</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <label className="space-y-1.5">
              <span className="font-semibold text-slate-200">Pełny URL profilu lekarza / placówki na ZnanyLekarz.pl</span>
              <input
                type="url"
                value={zlProfileUrl}
                onChange={(e) => setZlProfileUrl(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0a0f16] px-3.5 py-2.5 text-white"
              />
            </label>
            <label className="space-y-1.5">
              <span className="font-semibold text-slate-200">Identyfikator widgetu (data-zlw-doctor)</span>
              <input
                type="text"
                value={doctorSlug}
                onChange={(e) => setDoctorSlug(e.target.value)}
                placeholder="jan-bujok"
                className="w-full rounded-xl border border-white/15 bg-[#0a0f16] px-3.5 py-2.5 text-white"
              />
            </label>
            <label className="space-y-1.5">
              <span className="font-semibold text-slate-200">ZnanyLekarz Facility ID (opcjonalnie dla API v3)</span>
              <input
                type="text"
                value={zlFacilityId}
                onChange={(e) => setZlFacilityId(e.target.value)}
                placeholder="np. fac_bmclinic_waw"
                className="w-full rounded-xl border border-white/15 bg-[#0a0f16] px-3.5 py-2.5 text-white"
              />
            </label>
            <label className="space-y-1.5">
              <span className="font-semibold text-slate-200">ZnanyLekarz Doctor ID (opcjonalnie dla API v3)</span>
              <input
                type="text"
                value={zlDoctorId}
                onChange={(e) => setZlDoctorId(e.target.value)}
                placeholder="np. doc_jan_bujok"
                className="w-full rounded-xl border border-white/15 bg-[#0a0f16] px-3.5 py-2.5 text-white"
              />
            </label>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
          <label className="flex items-start gap-2.5 rounded-xl border border-white/12 bg-[#172233] p-3 cursor-pointer">
            <input
              type="checkbox"
              checked={autoSendBmWelcomeEmail}
              onChange={(e) => setAutoSendBmWelcomeEmail(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#00c3a5]"
            />
            <span>
              <strong className="block text-white">Automatyczny Mail Powitalny BM Clinic</strong>
              <span className="text-slate-300">Wysyłaj pakiet powitalny ze Strefą Pacjenta po zapisie przez ZnanyLekarz</span>
            </span>
          </label>
          <label className="flex items-start gap-2.5 rounded-xl border border-white/12 bg-[#172233] p-3 cursor-pointer">
            <input
              type="checkbox"
              checked={autoSchedule24hReminder}
              onChange={(e) => setAutoSchedule24hReminder(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#00c3a5]"
            />
            <span>
              <strong className="block text-white">Przypomnienie 24h przed Wizytą</strong>
              <span className="text-slate-300">Planuj spójne przypomnienie mailowe BM Clinic na dobę przed wizytą</span>
            </span>
          </label>
          <label className="flex items-start gap-2.5 rounded-xl border border-white/12 bg-[#172233] p-3 cursor-pointer">
            <input
              type="checkbox"
              checked={googleCalendarTwoWaySync}
              onChange={(e) => setGoogleCalendarTwoWaySync(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#00c3a5]"
            />
            <span>
              <strong className="block text-white">Most 2-Kierunkowy Google Calendar</strong>
              <span className="text-slate-300">Blokuj terminy ze ZnanegoLekarza w kalendarzu bezpośrednim BM Clinic</span>
            </span>
          </label>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="btn-gold rounded-xl px-5 py-2.5 text-xs font-bold text-black cursor-pointer"
          >
            {saving ? 'Zapisywanie…' : 'Zapisz ustawienia integracji'}
          </button>
        </div>
      </form>

      <section className="glass-card p-5 space-y-3">
        <h2 className="text-base font-semibold text-white">
          Ostatnie wizyty odebrane z serwisu ZnanyLekarz.pl ({syncedVisits.length})
        </h2>
        {syncedVisits.length === 0 ? (
          <p className="text-xs text-slate-300">
            Brak odebranych wizyt — kliknij powyżej „⚡ Symuluj wizytę ze ZnanyLekarz”, aby przetestować cały przepływ.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-200">
              <thead className="border-b border-white/15 text-slate-400">
                <tr>
                  <th className="py-2 pr-3">ID ZnanyLekarz</th>
                  <th className="py-2 pr-3">Pacjent</th>
                  <th className="py-2 pr-3">Usługa</th>
                  <th className="py-2 pr-3">Termin</th>
                  <th className="py-2 pr-3">Automatyzacja BM Clinic</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {syncedVisits.map((v) => (
                  <tr key={v.id}>
                    <td className="py-2 pr-3 font-mono text-teal-300">{v.externalBookingId}</td>
                    <td className="py-2 pr-3 font-semibold text-white">{v.patientName}</td>
                    <td className="py-2 pr-3">{v.serviceName}</td>
                    <td className="py-2 pr-3">
                      {new Date(v.startAt).toLocaleString('pl-PL', { dateStyle: 'short', timeStyle: 'short' })}
                    </td>
                    <td className="py-2 pr-3">
                      {v.welcomeEmailSent ? '✓ Mail powitalny ' : ''}
                      {v.reminderScheduled ? '· ✓ Przypomnienie 24h' : ''}
                    </td>
                    <td className="py-2 font-bold text-emerald-300">{v.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
