'use client';
import { useState } from 'react';
export default function ChronosSandbox() {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function open() {
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/chronos/sandbox', { method: 'POST' });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      window.location.assign('/vault/');
    } catch (e) { setError(e instanceof Error ? e.message : 'Nie można otworzyć piaskownicy.'); setBusy(false); }
  }
  return <main className="mx-auto max-w-2xl space-y-6 p-10">
    <h1 className="text-3xl font-bold">Chronos Vault — piaskownica</h1>
    <p>Nowa, odseparowana przestrzeń testowa na 24 godziny. Zapis w bazie preview, bez odczytu istniejących danych TaskKill i bez zależności od Maca.</p>
    <p>Nie wprowadzaj danych pacjentów ani sekretów. To nie jest środowisko produkcyjne. AI, poczta, zaproszenia zespołowe i Google Drive nie są aktywowane w sesji testowej.</p>
    <button className="rounded-lg bg-amber-700 px-6 py-3 text-white disabled:opacity-50" disabled={busy} onClick={open}>{busy ? 'Uruchamianie…' : 'Uruchom nową piaskownicę'}</button>
    {error && <p role="alert">{error}</p>}
  </main>;
}
