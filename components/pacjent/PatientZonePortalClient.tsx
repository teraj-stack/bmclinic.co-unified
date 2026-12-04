'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  Lock,
  LogIn,
  Mail,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  User,
  UserPlus,
} from 'lucide-react';
import type { PatientSessionUser } from '@/lib/patientSession';
import type { PatientZoneAccount } from '@/lib/patientZoneStore';
import { MATERIAL_CATEGORIES, PATIENT_MATERIALS } from '@/lib/patientMaterials';
import PatientMaterialsWorkspace from './PatientMaterialsWorkspace';

interface Props {
  initialPatient: PatientSessionUser | null;
  initialAccount: PatientZoneAccount | null;
}

export default function PatientZonePortalClient({ initialPatient, initialAccount }: Props) {
  const router = useRouter();
  const [patient, setPatient] = useState<PatientSessionUser | null>(initialPatient);
  const [account, setAccount] = useState<PatientZoneAccount | null>(initialAccount);

  const [mode, setMode] = useState<'register' | 'login'>('register');
  const [login, setLogin] = useState('');
  const [contact, setContact] = useState('');
  const [showBothContacts, setShowBothContacts] = useState(false);
  const [extraEmail, setExtraEmail] = useState('');
  const [extraPhone, setExtraPhone] = useState('');
  const [interest, setInterest] = useState('ogolne');
  const [identifier, setIdentifier] = useState('');
  const [acceptedContact, setAcceptedContact] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (mode === 'register' && !acceptedContact) {
      setError('Zaznacz zgodę na pozostawienie kontaktu przy dostępie do materiałów.');
      return;
    }

    setLoading(true);
    try {
      const payload =
        mode === 'register'
          ? {
              mode: 'register',
              login,
              contact: showBothContacts ? undefined : contact,
              email: showBothContacts ? extraEmail : undefined,
              phone: showBothContacts ? extraPhone : undefined,
              interest,
            }
          : {
              mode: 'login',
              identifier,
            };

      const res = await fetch('/api/pacjent/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data?.error || 'Sprawdź wpisane dane.');
        return;
      }

      setPatient(data.patient);
      setAccount(data.account);
      router.refresh();
    } catch {
      setError('Błąd połączenia z serwerem podczas logowania.');
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    setLoading(true);
    try {
      await fetch('/api/pacjent/logout', { method: 'POST' });
      setPatient(null);
      setAccount(null);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f4f3ef] text-[#17232a] px-4 py-8 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Intro */}
        <section className="rounded-3xl bg-[#1c2930] p-7 sm:p-10 text-[#f4f3ef] shadow-2xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e9d2b5]/35 bg-[#e9d2b5]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e9d2b5]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Strefa Pacjenta · BM Clinic
            </span>
            <Link href="/" className="text-xs font-semibold text-[#e9d2b5] hover:underline">
              ← Wróć do strony głównej
            </Link>
          </div>

          <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-normal text-white leading-tight">
            {patient
              ? 'Twoje materiały przedzabiegowe, checklisty i dziennik.'
              : 'Materiały dla pacjentów — wejście jak na forum, bez hasła.'}
          </h1>
          <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-[#c6d1d1]">
            {patient
              ? 'Przeglądaj instrukcje krok po kroku, pobieraj materiały PDF, odhaczaj przygotowanie przed zabiegiem i zapisuj pytania do lekarza pod swoim loginem.'
              : 'Nie tworzymy ciężkiego konta medycznego ani haseł. Podaj dowolny pseudonim lub login oraz telefon lub e-mail do kontaktu, aby od razu odblokować całą bibliotekę materiałów i własny notatnik pacjenta.'}
          </p>
        </section>

        {patient && account ? (
          <PatientMaterialsWorkspace
            patient={patient}
            initialAccount={account}
            onLogout={handleLogout}
          />
        ) : (
          <>
            {/* Simple Forum-Style Login / Signup */}
            <section className="rounded-3xl border border-[#1c2930]/15 bg-white p-7 sm:p-9 shadow-lg space-y-6">
              <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setError('');
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                    mode === 'register'
                      ? 'bg-[#1c2930] text-white'
                      : 'border border-slate-300 bg-transparent text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  Szybki start (login + kontakt)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError('');
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                    mode === 'login'
                      ? 'bg-[#1c2930] text-white'
                      : 'border border-slate-300 bg-transparent text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <LogIn className="h-3.5 w-3.5" />
                  Mam już login — wejdź od razu
                </button>
              </div>

              <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] items-start">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {mode === 'register' ? (
                    <>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                          Pseudonim lub dowolny login *
                        </label>
                        <div className="relative">
                          <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                          <input
                            type="text"
                            required
                            minLength={2}
                            value={login}
                            onChange={(e) => setLogin(e.target.value)}
                            placeholder="np. kasia_88, Marek_Waw lub Twoje imię"
                            className="w-full rounded-xl border border-slate-300 bg-[#faf9f6] py-3 pl-10 pr-4 text-sm text-[#17232a] focus:border-[#96794e] focus:outline-none"
                          />
                        </div>
                      </div>

                      {!showBothContacts ? (
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                              Telefon lub e-mail do kontaktu *
                            </label>
                            <button
                              type="button"
                              onClick={() => setShowBothContacts(true)}
                              className="text-[11px] font-semibold text-[#96794e] hover:underline cursor-pointer"
                            >
                              + Podaj osobno telefon i e-mail
                            </button>
                          </div>
                          <div className="relative">
                            <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <input
                              type="text"
                              required
                              value={contact}
                              onChange={(e) => setContact(e.target.value)}
                              placeholder="np. 500 123 456 lub twoj@email.pl"
                              className="w-full rounded-xl border border-slate-300 bg-[#faf9f6] py-3 pl-10 pr-4 text-sm text-[#17232a] focus:border-[#96794e] focus:outline-none"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                              Telefon kontaktowy
                            </label>
                            <div className="relative">
                              <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                              <input
                                type="tel"
                                value={extraPhone}
                                onChange={(e) => setExtraPhone(e.target.value)}
                                placeholder="+48 500 000 000"
                                className="w-full rounded-xl border border-slate-300 bg-[#faf9f6] py-3 pl-10 pr-4 text-sm text-[#17232a] focus:border-[#96794e] focus:outline-none"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                              Adres e-mail
                            </label>
                            <div className="relative">
                              <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                              <input
                                type="email"
                                value={extraEmail}
                                onChange={(e) => setExtraEmail(e.target.value)}
                                placeholder="twoj@email.pl"
                                className="w-full rounded-xl border border-slate-300 bg-[#faf9f6] py-3 pl-10 pr-4 text-sm text-[#17232a] focus:border-[#96794e] focus:outline-none"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                          Jakie materiały Cię interesują? (opcjonalnie)
                        </label>
                        <select
                          value={interest}
                          onChange={(e) => setInterest(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-[#faf9f6] px-3.5 py-3 text-sm text-[#17232a] focus:border-[#96794e] focus:outline-none"
                        >
                          <option value="ogolne">Wszystkie materiały BM Clinic</option>
                          {MATERIAL_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-1">
                        <input
                          type="checkbox"
                          checked={acceptedContact}
                          onChange={(e) => setAcceptedContact(e.target.checked)}
                          className="mt-0.5 rounded border-slate-300"
                        />
                        <span>
                          Zostawiam swój kontakt w zamian za pełny dostęp do materiałów pacjenta i
                          zgadzam się na ewentualny kontakt kliniki w sprawie przygotowania do wizyty.
                        </span>
                      </label>
                    </>
                  ) : (
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Twój login / pseudonim, telefon lub e-mail *
                      </label>
                      <div className="relative">
                        <LogIn className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                          type="text"
                          required
                          value={identifier}
                          onChange={(e) => setIdentifier(e.target.value)}
                          placeholder="np. kasia_88 lub 500 123 456"
                          className="w-full rounded-xl border border-slate-300 bg-[#faf9f6] py-3 pl-10 pr-4 text-sm text-[#17232a] focus:border-[#96794e] focus:outline-none"
                        />
                      </div>
                      <p className="mt-2 text-xs text-slate-500">
                        Bez hasła i kodów — wpisz login albo kontakt podany przy pierwszym wejściu.
                      </p>
                    </div>
                  )}

                  {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1c2930] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#f4f3ef] hover:bg-[#273842] transition cursor-pointer disabled:opacity-60"
                  >
                    <span>
                      {loading
                        ? 'Otwieranie strefy...'
                        : mode === 'register'
                          ? 'Odblokuj materiały jako pacjent'
                          : 'Wejdź do Strefy Pacjenta'}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#e9d2b5]" />
                  </button>
                </form>

                {/* Why this works this way */}
                <div className="rounded-2xl border border-[#1c2930]/10 bg-[#f9f8f5] p-5 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#96794e]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Co zyskujesz po wejściu
                  </div>
                  <ul className="space-y-2.5 text-xs leading-relaxed text-slate-700">
                    <li>
                      • <strong>Zero haseł i wrażliwych formularzy</strong> — logujesz się prosto
                      pseudonimem lub dowolnym loginem.
                    </li>
                    <li>
                      • <strong>Pełne poradniki i instrukcje</strong> — przygotowanie i zalecenia po
                      zabiegach LHP, FiLaC, EVLT, CLaCS oraz chirurgii ogólnej.
                    </li>
                    <li>
                      • <strong>Pliki PDF i interaktywne checklisty</strong> — odhaczasz gotowość
                      krok po kroku przed przyjściem do kliniki.
                    </li>
                    <li>
                      • <strong>Własny dziennik pacjenta</strong> — zapisujesz pytania do lekarza i
                      obserwacje powiązane z Twoim loginem.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Guest shopping / booking note */}
              <div className="rounded-2xl border border-[#e9d2b5]/60 bg-[#f9f7f2] p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="h-4 w-4 text-[#96794e] shrink-0" />
                  <span>
                    <strong>Zakupy w sklepie i rezerwacja wizyty działają także bez logowania</strong>{' '}
                    (jako gość).
                  </span>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href="/cennik" className="font-semibold text-[#1c2930] hover:underline">
                    Zapłać online →
                  </Link>
                  <Link href="/rezerwacja" className="font-semibold text-[#1c2930] hover:underline">
                    Rezerwacja wizyty →
                  </Link>
                </div>
              </div>
            </section>

            {/* Locked Preview of Available Materials */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-[#96794e]" />
                  <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-normal text-[#17232a]">
                    Podgląd materiałów dostępnych po zalogowaniu ({PATIENT_MATERIALS.length})
                  </h2>
                </div>
                <span className="text-xs text-slate-500">
                  Odblokuj powyżej podając pseudonim i telefon lub e-mail
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {PATIENT_MATERIALS.map((mat) => (
                  <div
                    key={mat.id}
                    className="rounded-2xl border border-[#1c2930]/12 bg-white p-5 shadow-sm flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-[#96794e]">
                        <span className="truncate">{mat.badge}</span>
                        <Lock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      </div>
                      <h3 className="text-sm font-semibold text-[#17232a] leading-snug">
                        {mat.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-600 line-clamp-3">
                        {mat.summary}
                      </p>
                    </div>
                    <div className="border-t border-slate-100 pt-2.5 text-[11px] text-slate-500 flex items-center justify-between">
                      <span>{mat.readingTime}</span>
                      <span>{mat.checklist.length} pkt checklisty</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
