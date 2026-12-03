'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  FileText,
  LogIn,
  LogOut,
  Mail,
  Phone,
  ShoppingBag,
  ShieldCheck,
  User,
  UserPlus,
} from 'lucide-react';
import type { PatientSessionUser } from '@/lib/patientSession';

interface Props {
  initialPatient: PatientSessionUser | null;
}

export default function PatientZonePortalClient({ initialPatient }: Props) {
  const router = useRouter();
  const [patient, setPatient] = useState<PatientSessionUser | null>(initialPatient);
  const [mode, setMode] = useState<'register' | 'login'>('register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [acceptedContact, setAcceptedContact] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (mode === 'register' && !acceptedContact) {
      setError('Zaznacz zgodę na kontakt w sprawie wizyt.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/pacjent/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          name: mode === 'register' ? name : undefined,
          email,
          phone: mode === 'register' ? phone : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data?.error || 'Sprawdź wpisane dane kontaktowe.');
        return;
      }
      setPatient(data.patient);
      router.refresh();
      router.push('/pacjent');
    } catch {
      setError('Błąd połączenia z serwerem podczas rejestracji.');
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    setLoading(true);
    try {
      await fetch('/api/pacjent/logout', { method: 'POST' });
      setPatient(null);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f4f3ef] text-[#17232a] px-4 py-10 sm:px-6 lg:py-14">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Intro */}
        <section className="rounded-3xl bg-[#1c2930] p-7 sm:p-10 text-[#f4f3ef] shadow-2xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e9d2b5]/35 bg-[#e9d2b5]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e9d2b5]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Strefa Pacjenta · BM Clinic
            </span>
            <Link
              href="/"
              className="text-xs font-semibold text-[#e9d2b5] hover:underline"
            >
              ← Wróć do Sky Lobby
            </Link>
          </div>

          <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-normal text-white leading-tight">
            Twoje wizyty, przygotowanie i dokumenty w jednym miejscu.
          </h1>
          <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#c6d1d1]">
            Strefa przeznaczona wyłącznie dla pacjentów. Załóż konto w oparciu o proste dane kontaktowe albo zaloguj się swoim adresem e-mail, aby zobaczyć zaplanowane wizyty i historię konsultacji.
          </p>
        </section>

        {/* Auth Card */}
        {patient ? (
          <section className="rounded-3xl border border-[#1c2930]/15 bg-white p-7 sm:p-9 shadow-lg space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Konto Pacjenta aktywne
                </span>
                <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-medium text-[#17232a]">
                  Witaj, {patient.name || patient.email}
                </h2>
                <p className="text-xs text-slate-600">
                  {patient.email}
                  {patient.phone ? ` · tel. ${patient.phone}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loading}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Wyloguj się
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <Link
                href="/pacjent"
                className="rounded-2xl bg-[#1c2930] p-5 text-white flex flex-col justify-between gap-4 hover:opacity-95 transition"
              >
                <Calendar className="h-5 w-5 text-[#e9d2b5]" />
                <div>
                  <div className="text-sm font-semibold">Moje wizyty</div>
                  <div className="text-xs text-[#c6d1d1] mt-0.5">Nadchodzące terminy i historia</div>
                </div>
              </Link>
              <Link
                href="/pacjent/profil"
                className="rounded-2xl border border-[#1c2930]/15 bg-[#f9f8f5] p-5 text-[#17232a] flex flex-col justify-between gap-4 hover:border-[#96794e] transition"
              >
                <User className="h-5 w-5 text-[#96794e]" />
                <div>
                  <div className="text-sm font-semibold">Dane kontaktowe</div>
                  <div className="text-xs text-slate-600 mt-0.5">Edytuj imię i numer telefonu</div>
                </div>
              </Link>
              <Link
                href="/wiedza"
                className="rounded-2xl border border-[#1c2930]/15 bg-[#f9f8f5] p-5 text-[#17232a] flex flex-col justify-between gap-4 hover:border-[#96794e] transition"
              >
                <FileText className="h-5 w-5 text-[#96794e]" />
                <div>
                  <div className="text-sm font-semibold">Przygotowanie i Wiedza</div>
                  <div className="text-xs text-slate-600 mt-0.5">Checklisty przed i po zabiegu</div>
                </div>
              </Link>
            </div>
          </section>
        ) : (
          <section className="rounded-3xl border border-[#1c2930]/15 bg-white p-7 sm:p-9 shadow-lg space-y-6">
            {/* Switch Tabs: Quick Account Creation vs Login */}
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
                Załóż konto pacjenta (dane kontaktowe)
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
                Mam już konto — Zaloguj się
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Imię i nazwisko *
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="np. Anna Kowalska"
                      className="w-full rounded-xl border border-slate-300 bg-[#faf9f6] py-3 pl-10 pr-4 text-sm text-[#17232a] focus:border-[#96794e] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Adres e-mail *
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="twoj@email.pl"
                    className="w-full rounded-xl border border-slate-300 bg-[#faf9f6] py-3 pl-10 pr-4 text-sm text-[#17232a] focus:border-[#96794e] focus:outline-none"
                  />
                </div>
              </div>

              {mode === 'register' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Telefon kontaktowy
                    </label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+48 500 000 000"
                        className="w-full rounded-xl border border-slate-300 bg-[#faf9f6] py-3 pl-10 pr-4 text-sm text-[#17232a] focus:border-[#96794e] focus:outline-none"
                      />
                    </div>
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={acceptedContact}
                      onChange={(e) => setAcceptedContact(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300"
                    />
                    <span>
                      Wyrażam zgodę na utworzenie konta pacjenta i kontakt w sprawie wizyt oraz materiałów przedzabiegowych.
                    </span>
                  </label>
                </>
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
                    ? 'Przetwarzanie...'
                    : mode === 'register'
                      ? 'Załóż konto pacjenta i przejdź do panelu'
                      : 'Zaloguj się jako pacjent'}
                </span>
                <ArrowRight className="h-4 w-4 text-[#e9d2b5]" />
              </button>
            </form>

            {/* Clear Note: Shopping & booking work as guest without login */}
            <div className="rounded-2xl border border-[#e9d2b5]/60 bg-[#f9f7f2] p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#96794e] shrink-0" />
                <span>
                  <strong>Zakupy w sklepie i rezerwacja wizyty działają także bez logowania</strong> (jako gość).
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href="/sklep" className="font-semibold text-[#1c2930] hover:underline">
                  Sklep →
                </Link>
                <Link href="/#zgody-pacjenta" className="font-semibold text-[#1c2930] hover:underline">
                  Zgody przed zabiegiem →
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
