'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const ICON_OPTIONS = [
  { id: 'gojenie', badge: '😊', title: 'Bezpieczne gojenie — Główna', desc: 'Pełna aplikacja opieki pozabiegowej Milenki', png: '/phone-icons/gojenie.png' },
  { id: 'proktologia', badge: '🍑', title: 'Gojenie · Proktologia', desc: 'Bezpośrednie wejście z ikoną Brzoskwinki', png: '/phone-icons/proktologia.png' },
  { id: 'flebologia', badge: '🦩', title: 'Gojenie · Flebologia', desc: 'Różowy Flaming + kontrola pończochy', png: '/phone-icons/flebologia.png' },
  { id: 'chirurgia', badge: '👩‍⚕️', title: 'Pani Jadzia · Chirurgia', desc: 'Wirtualna pielęgniarka i kolorowe plasterki', png: '/phone-icons/chirurgia.png' },
  { id: 'estetyka', badge: '💐', title: 'Gojenie · Estetyka', desc: 'Bukiet kwiatów + przypomnienie kremu i SPF 50+', png: '/phone-icons/estetyka.png' },
  { id: 'myskincode', badge: '📱', title: 'MySkinCode CDSS', desc: 'Diagnostyka 3-parametrowa skóry i kamera', png: '/phone-icons/myskincode.png' },
  { id: 'vault', badge: '🏛️', title: 'Chronos Vault', desc: 'Kalendarz tygodniowy, notatki głosowe i zadania', png: '/phone-icons/vault.png' },
  { id: 'admin', badge: '🔐', title: 'Panel Admina BM Clinic', desc: 'Szybki skrót dla dr. Jana Bujoka i Milenki', png: '/phone-icons/admin.png' },
];

export default function PhoneIconPackInstallerPage() {
  const [selected, setSelected] = useState<string[]>([
    'gojenie',
    'proktologia',
    'flebologia',
    'chirurgia',
    'estetyka',
    'myskincode',
  ]);

  const toggleId = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const downloadUrl = `/api/mobile-icons-pack?ids=${encodeURIComponent(selected.join(','))}`;

  return (
    <div className="min-h-screen bg-[#0b111a] text-slate-100 py-10 px-4 sm:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
              BM Clinic · Personalizacja Telefonu (USB / AirDrop / QR)
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-semibold text-white">
              Kreator i Instalator Zestawu Ikon na Telefon
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              Wybierz ikony poniżej i wgraj cały pakiet jednym plikiem <code>.mobileconfig</code> (przez kabel z Maca lub bezpośrednio w Safari na iPhonie) albo pobierz grafiki PNG na Androida.
            </p>
          </div>
          <Link
            href="/admin"
            className="rounded-xl border border-white/20 bg-[#172233] px-4 py-2 text-xs font-semibold text-white hover:bg-[#213148]"
          >
            ← Wróć do Panelu Admina
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ICON_OPTIONS.map((item) => {
            const active = selected.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleId(item.id)}
                className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition cursor-pointer ${
                  active
                    ? 'border-emerald-400/70 bg-emerald-500/15 shadow-[0_0_20px_rgba(16,185,129,0.18)]'
                    : 'border-white/12 bg-[#111823] hover:border-white/25'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-white/25 shadow-md">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.png} alt="" className="h-full w-full object-cover" />
                    <span className="absolute inset-0 flex items-center justify-center text-2xl drop-shadow">
                      {item.badge}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-white">{item.title}</div>
                    <div className="text-xs text-slate-300">{item.desc}</div>
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-bold shrink-0 ${
                    active ? 'bg-emerald-400 text-slate-950' : 'bg-white/10 text-slate-300'
                  }`}
                >
                  {active ? '✓ Wybrana' : 'Dodaj'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-emerald-400/45 bg-[#111823] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-white">
                Gotowy pakiet ({selected.length} wybranych ikon)
              </h2>
              <p className="text-xs text-slate-300">
                Profil Apple <code>.mobileconfig</code> wgrywa wszystkie zaznaczone ikony jednocześnie jako pełnoekranowe aplikacje na ekranie początkowym.
              </p>
            </div>
            <a
              href={downloadUrl}
              className="rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-300 transition no-underline"
            >
              📲 Pobierz pakiet ikon (.mobileconfig)
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 border-t border-white/10 pt-4">
            <div className="rounded-xl bg-[#172233] p-3.5 space-y-1.5">
              <div className="font-bold text-emerald-300">1. Przez kabel USB z komputera Mac (iPhone)</div>
              <p>
                Podłącz iPhone kablem USB-C / Lightning → pobierz powyższy plik <code>BM-Clinic-Zestaw-Ikon.mobileconfig</code> → wyślij go przez <strong>Apple Configurator</strong> (przycisk <em>Dodaj → Profile</em>) lub <strong>AirDrop</strong> → na telefonie stuknij <em>Ustawienia → Pobrano profil → Zainstaluj</em>.
              </p>
            </div>
            <div className="rounded-xl bg-[#172233] p-3.5 space-y-1.5">
              <div className="font-bold text-sky-300">2. Na Androidzie (USB / Skróty ekranowe)</div>
              <p>
                Podłącz telefon kablem USB (tryb <em>Przesyłanie plików / MTP</em>) lub otwórz tę stronę bezpośrednio w Chrome na telefonie → kliknij <em>Dodaj do ekranu głównego</em> albo użyj pobranych grafik PNG w aplikacji <strong>Shortcut Maker</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
