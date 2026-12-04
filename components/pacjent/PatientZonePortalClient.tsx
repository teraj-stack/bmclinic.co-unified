'use client';

import { useState } from 'react';
import Link from 'next/link';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  Lock,
  LogIn,
  Mail,
  Phone,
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
  embedded?: boolean;
}

export default function PatientZonePortalClient({ initialPatient, initialAccount, embedded = false }: Props) {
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
    <main className={embedded ? 'text-[#0c1324]' : 'strefa-pearl-canvas min-h-screen px-4 py-8 sm:px-6 lg:py-12'}>
      <div className={embedded ? 'space-y-8' : 'mx-auto max-w-6xl space-y-8'}>
        {/* Intro Card with Tactile Pearl Emblem */}
        <section className="strefa-pearl-card rounded-[28px] p-7 sm:p-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <BujokMonogramLogo variant="light" size="lg" showWordmark={false} />
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50/90 border border-blue-200/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#1d4ed8]">
                  Strefa Pacjenta · BM Clinic
                </span>
                <p className="mt-1 text-[11px] font-medium tracking-[0.14em] uppercase text-[#5b6987]">
                  Dostęp · Wiedza · Dziennik
                </p>
              </div>
            </div>
            <Link href="/" className="strefa-pearl-pill rounded-[15px] px-4 py-2 text-xs font-semibold transition">
              ← Wróć do strony głównej
            </Link>
          </div>

          <h2 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-semibold text-[#0c1324] leading-tight">
            {patient
              ? 'Twoje materiały przedzabiegowe, checklisty i dziennik.'
              : 'Materiały dla pacjentów — szybkie wejście bez hasła.'}
          </h2>
          <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-[#46536e]">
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
            {/* Neumorphic Frosted Login / Signup */}
            <section className="strefa-pearl-card rounded-[28px] p-7 sm:p-9 space-y-6">
              <div className="flex flex-wrap gap-2.5 border-b border-[#c5d4ee]/60 pb-5">
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setError('');
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                    mode === 'register'
                      ? 'strefa-cobalt-cta'
                      : 'strefa-pearl-pill'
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
                      ? 'strefa-cobalt-cta'
                      : 'strefa-pearl-pill'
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
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#46536e] mb-1.5">
                          Pseudonim lub dowolny login *
                        </label>
                        <div className="relative">
                          <User className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
                          <input
                            type="text"
                            required
                            minLength={2}
                            value={login}
                            onChange={(e) => setLogin(e.target.value)}
                            placeholder="np. kasia_88, Marek_Waw lub Twoje imię"
                            className="strefa-pearl-input w-full rounded-2xl py-3.5 pl-11 pr-4 text-sm placeholder:text-[#64748b] focus:outline-none"
                          />
                        </div>
                      </div>

                      {!showBothContacts ? (
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <label className="block text-xs font-semibold uppercase tracking-wider text-[#46536e]">
                              Telefon lub e-mail do kontaktu *
                            </label>
                            <button
                              type="button"
                              onClick={() => setShowBothContacts(true)}
                              className="text-[11px] font-semibold text-[#2563eb] hover:underline cursor-pointer"
                            >
                              + Podaj osobno telefon i e-mail
                            </button>
                          </div>
                          <div className="relative">
                            <Phone className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
                            <input
                              type="text"
                              required
                              value={contact}
                              onChange={(e) => setContact(e.target.value)}
                              placeholder="np. 500 123 456 lub twoj@email.pl"
                              className="strefa-pearl-input w-full rounded-2xl py-3.5 pl-11 pr-4 text-sm placeholder:text-[#64748b] focus:outline-none"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-[#46536e] mb-1.5">
                              Telefon kontaktowy
                            </label>
                            <div className="relative">
                              <Phone className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
                              <input
                                type="tel"
                                value={extraPhone}
                                onChange={(e) => setExtraPhone(e.target.value)}
                                placeholder="+48 500 000 000"
                                className="strefa-pearl-input w-full rounded-2xl py-3.5 pl-11 pr-4 text-sm placeholder:text-[#64748b] focus:outline-none"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-[#46536e] mb-1.5">
                              Adres e-mail
                            </label>
                            <div className="relative">
                              <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
                              <input
                                type="email"
                                value={extraEmail}
                                onChange={(e) => setExtraEmail(e.target.value)}
                                placeholder="twoj@email.pl"
                                className="strefa-pearl-input w-full rounded-2xl py-3.5 pl-11 pr-4 text-sm placeholder:text-[#64748b] focus:outline-none"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#46536e] mb-1.5">
                          Jakie materiały Cię interesują? (opcjonalnie)
                        </label>
                        <select
                          value={interest}
                          onChange={(e) => setInterest(e.target.value)}
                          className="strefa-pearl-input w-full rounded-2xl px-4 py-3.5 text-sm focus:outline-none"
                        >
                          <option value="ogolne">Wszystkie materiały BM Clinic</option>
                          {MATERIAL_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <label className="flex items-start gap-2.5 text-xs text-[#46536e] cursor-pointer pt-1">
                        <input
                          type="checkbox"
                          checked={acceptedContact}
                          onChange={(e) => setAcceptedContact(e.target.checked)}
                          className="mt-0.5 rounded border-blue-300 text-[#2563eb] accent-[#2563eb]"
                        />
                        <span>
                          Zostawiam swój kontakt w zamian za pełny dostęp do materiałów pacjenta i
                          zgadzam się na ewentualny kontakt kliniki w sprawie przygotowania do wizyty.
                        </span>
                      </label>
                    </>
                  ) : (
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#46536e] mb-1.5">
                        Twój login / pseudonim, telefon lub e-mail *
                      </label>
                      <div className="relative">
                        <LogIn className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
                        <input
                          type="text"
                          required
                          value={identifier}
                          onChange={(e) => setIdentifier(e.target.value)}
                          placeholder="np. kasia_88 lub 500 123 456"
                          className="strefa-pearl-input w-full rounded-2xl py-3.5 pl-11 pr-4 text-sm placeholder:text-[#64748b] focus:outline-none"
                        />
                      </div>
                      <p className="mt-2 text-xs text-[#5b6987]">
                        Bez hasła i kodów — wpisz login albo kontakt podany przy pierwszym wejściu.
                      </p>
                    </div>
                  )}

                  {error && (
                    <div className="rounded-2xl border border-red-200 bg-red-50/90 px-4 py-2.5 text-xs text-red-700">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="strefa-cobalt-cta w-full sm:w-auto inline-flex items-center justify-between gap-4 rounded-[15px] pl-6 pr-2.5 py-2.5 text-xs sm:text-sm font-bold tracking-wide transition cursor-pointer disabled:opacity-60"
                  >
                    <span>
                      {loading
                        ? 'Otwieranie strefy...'
                        : mode === 'register'
                          ? 'Odblokuj materiały jako pacjent'
                          : 'Wejdź do Strefy Pacjenta'}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                      <ArrowRight className="h-4 w-4 text-white" />
                    </span>
                  </button>
                </form>

                {/* Why this works this way */}
                <div className="strefa-pearl-subcard rounded-2xl p-6 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563eb]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Co zyskujesz po wejściu
                  </div>
                  <ul className="space-y-2.5 text-xs leading-relaxed text-[#334155]">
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
              <div className="strefa-pearl-subcard rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#334155]">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="h-4 w-4 text-[#2563eb] shrink-0" />
                  <span>
                    <strong>Zakupy w sklepie i rezerwacja wizyty działają także bez logowania</strong>{' '}
                    (jako gość).
                  </span>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href="/cennik" className="font-semibold text-[#2563eb] hover:underline">
                    Zapłać online →
                  </Link>
                  <Link href="/rezerwacja" className="font-semibold text-[#2563eb] hover:underline">
                    Rezerwacja wizyty →
                  </Link>
                </div>
              </div>
            </section>

            {/* Locked Preview of Available Materials */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="strefa-pearl-emblem flex h-9 w-9 items-center justify-center rounded-xl">
                    <BookOpen className="h-4 w-4 text-[#2563eb]" />
                  </div>
                  <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#0c1324]">
                    Podgląd materiałów dostępnych po zalogowaniu ({PATIENT_MATERIALS.length})
                  </h2>
                </div>
                <span className="text-xs text-[#46536e]">
                  Odblokuj powyżej podając pseudonim i telefon lub e-mail
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {PATIENT_MATERIALS.map((mat) => (
                  <div
                    key={mat.id}
                    className="strefa-pearl-card rounded-[22px] p-5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-[#2563eb]">
                        <span className="truncate">{mat.badge}</span>
                        <Lock className="h-3.5 w-3.5 shrink-0 text-[#64748b]" />
                      </div>
                      <h3 className="text-sm font-semibold text-[#0c1324] leading-snug">
                        {mat.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#46536e] line-clamp-3">
                        {mat.summary}
                      </p>
                    </div>
                    <div className="border-t border-[#c5d4ee]/60 pt-2.5 text-[11px] text-[#5b6987] flex items-center justify-between">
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
