'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import { useRouter } from 'next/navigation';
import {
  Activity,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  KeyRound,
  Lock,
  LogIn,
  Mail,
  MessageSquare,
  Phone,
  Send,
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

interface FunnelSummary {
  portalViews: number;
  smsSent: number;
  smsVerified: number;
  registered: number;
  abandonedCount: number;
  completionRatePct: number;
  outboxCount: number;
  recentEmails: Array<{
    id: string;
    to: string;
    recipientName: string;
    accountScope: string;
    subject: string;
    status: string;
    createdAt: string;
  }>;
}

const EMAIL_SPECIALIZATIONS = [
  { id: 'proktologia', label: 'Proktologia' },
  { id: 'flebologia', label: 'Flebologia · Żylaki' },
  { id: 'chirurgia', label: 'Chirurgia ogólna' },
  { id: 'estetyka', label: 'Medycyna Estetyczna' },
];

export default function PatientZonePortalClient({ initialPatient, initialAccount, embedded = false }: Props) {
  const router = useRouter();
  const [patient, setPatient] = useState<PatientSessionUser | null>(initialPatient);
  const [account, setAccount] = useState<PatientZoneAccount | null>(initialAccount);

  const [mode, setMode] = useState<'sms_otp' | 'register' | 'login'>('sms_otp');
  const [accountScope, setAccountScope] = useState<'patient' | 'shop'>('patient');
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

  // SMS WebOTP state
  const [smsPhone, setSmsPhone] = useState('');
  const [smsEmail, setSmsEmail] = useState('');
  const [otpRequested, setOtpRequested] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [demoOtpHint, setDemoOtpHint] = useState<string | null>(null);
  const [webOtpStatus, setWebOtpStatus] = useState<string>('');

  // Automation summary & test email preview state
  const [summary, setSummary] = useState<FunnelSummary | null>(null);
  const [testEmailAddr, setTestEmailAddr] = useState('');
  const [testEmailSpec, setTestEmailSpec] = useState('proktologia');
  const [testEmailLoading, setTestEmailLoading] = useState(false);
  const [testEmailResult, setTestEmailResult] = useState<{
    status: string;
    smtpConfigured: boolean;
    subject: string;
    htmlBody: string;
  } | null>(null);

  const formTouchedRef = useRef(false);
  const formCompletedRef = useRef(Boolean(initialPatient));

  const refreshSummary = useCallback(async () => {
    try {
      const r = await fetch('/api/pacjent/funnel');
      const d = await r.json();
      if (d?.ok && d.summary) setSummary(d.summary);
    } catch {
      // ignore
    }
  }, []);

  // Track initial view + abandonment on pagehide (#36 pomiar porzuceń)
  useEffect(() => {
    refreshSummary();
    if (!initialPatient) {
      fetch('/api/pacjent/funnel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ step: 'view_portal', mode, accountScope }),
      }).catch(() => {});
    }

    const onPageHide = () => {
      if (formTouchedRef.current && !formCompletedRef.current && typeof navigator.sendBeacon === 'function') {
        navigator.sendBeacon(
          '/api/pacjent/funnel',
          JSON.stringify({
            step: 'abandoned',
            mode,
            accountScope,
            meta: 'Opuszczenie formularza przed potwierdzeniem',
          }),
        );
      }
    };

    window.addEventListener('pagehide', onPageHide);
    return () => window.removeEventListener('pagehide', onPageHide);
  }, [accountScope, initialPatient, mode, refreshSummary]);

  const verifySmsCode = useCallback(
    async (codeToVerify: string) => {
      const clean = codeToVerify.replace(/\D/g, '');
      if (clean.length !== 6) return;
      setLoading(true);
      setError('');
      try {
        const res = await fetch('/api/pacjent/otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'verify',
            phone: smsPhone,
            email: smsEmail || undefined,
            code: clean,
            interest,
            accountScope,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          setError(data?.error || 'Nieprawidłowy kod SMS.');
          return;
        }
        formCompletedRef.current = true;
        setPatient(data.patient);
        setAccount(data.account);
        refreshSummary();
        router.refresh();
      } catch {
        setError('Błąd połączenia podczas weryfikacji kodu SMS.');
      } finally {
        setLoading(false);
      }
    },
    [accountScope, interest, refreshSummary, router, smsEmail, smsPhone],
  );

  // Listen for browser WebOTP API when waiting for SMS code
  useEffect(() => {
    if (!otpRequested || typeof window === 'undefined') return;
    if (!('OTPCredential' in window) || !navigator.credentials) return;

    const ac = new AbortController();
    const credsApi = navigator.credentials as unknown as {
      get: (opts: unknown) => Promise<{ code?: string } | null>;
    };

    setWebOtpStatus('Nasłuchiwanie kodu SMS (WebOTP)…');
    credsApi
      .get({ otp: { transport: ['sms'] }, signal: ac.signal })
      .then((otp) => {
        if (otp?.code) {
          setOtpCode(otp.code);
          setWebOtpStatus('Kod wykryty automatycznie — logowanie…');
          verifySmsCode(otp.code);
        }
      })
      .catch(() => {
        setWebOtpStatus('');
      });

    return () => ac.abort();
  }, [otpRequested, verifySmsCode]);

  async function handleSendSmsOtp() {
    setError('');
    if (!smsPhone.trim()) {
      setError('Wpisz numer telefonu komórkowego, aby otrzymać 1-klikowy kod SMS.');
      return;
    }
    formTouchedRef.current = true;
    setLoading(true);
    try {
      const res = await fetch('/api/pacjent/otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'send',
          phone: smsPhone,
          email: smsEmail || undefined,
          interest,
          accountScope,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data?.error || 'Nie udało się wygenerować kodu SMS.');
        return;
      }
      setOtpRequested(true);
      setDemoOtpHint(data.demoCode ?? null);
      refreshSummary();
    } catch {
      setError('Błąd połączenia przy wysyłce kodu SMS.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (mode === 'sms_otp') {
      if (!otpRequested) {
        await handleSendSmsOtp();
      } else {
        await verifySmsCode(otpCode);
      }
      return;
    }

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
              accountScope,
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

      formCompletedRef.current = true;
      setPatient(data.patient);
      setAccount(data.account);
      refreshSummary();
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
      formCompletedRef.current = false;
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  async function handleSendTestEmail(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setTestEmailLoading(true);
    try {
      const res = await fetch('/api/pacjent/test-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: testEmailAddr,
          name: patient?.login || login || 'Pacjencie',
          interest: testEmailSpec,
          accountScope,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data?.error || 'Nie udało się przygotować wiadomości testowej.');
        return;
      }
      setTestEmailResult({
        status: data.status,
        smtpConfigured: Boolean(data.smtpConfigured),
        subject: data.subject,
        htmlBody: data.htmlBody,
      });
      refreshSummary();
    } catch {
      setError('Błąd połączenia przy teście wysyłki maila.');
    } finally {
      setTestEmailLoading(false);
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
                  WebOTP 1-Klik · Automatyzacja Maili · Dziennik Gojenia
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
              : 'Szybkie wejście pacjenta — SMS 1 klik lub login.'}
          </h2>
          <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-[#46536e]">
            {patient
              ? 'Przeglądaj instrukcje krok po kroku, pobieraj materiały PDF, odhaczaj przygotowanie przed zabiegiem i zapisuj pytania do lekarza pod swoim loginem.'
              : 'Rejestracja do Strefy Pacjenta i Sklepu została rozdzielona dla wygody: podaj numer telefonu, aby automatycznie potwierdzić wejście kodem SMS (WebOTP), lub wejdź bezpośrednio pod pseudonimem.'}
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
            {/* Neumorphic Frosted Auth Section: SMS 1-Klik WebOTP + Quick Register + Login */}
            <section className="strefa-pearl-card rounded-[28px] p-7 sm:p-9 space-y-6">
              {/* Separate Account Scope Toggle (#39 Rozdzielona rejestracja Strona vs Sklep) */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#c5d4ee]/80 bg-white/60 px-4 py-3">
                <span className="text-xs font-semibold text-[#334155]">
                  Wybierz cel rejestracji:
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setAccountScope('patient')}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      accountScope === 'patient' ? 'strefa-cobalt-cta' : 'strefa-pearl-pill'
                    }`}
                  >
                    Panel Pacjenta (Materiały &amp; Dziennik)
                  </button>
                  <button
                    type="button"
                    onClick={() => setAccountScope('shop')}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      accountScope === 'shop' ? 'strefa-cobalt-cta' : 'strefa-pearl-pill'
                    }`}
                  >
                    Konto Sklepu (Zamówienia &amp; E-Vouchery)
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 border-b border-[#c5d4ee]/60 pb-5">
                <button
                  type="button"
                  onClick={() => {
                    setMode('sms_otp');
                    setError('');
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                    mode === 'sms_otp' ? 'strefa-cobalt-cta' : 'strefa-pearl-pill'
                  }`}
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  SMS 1-Klik (WebOTP Auto-fill)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setError('');
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                    mode === 'register' ? 'strefa-cobalt-cta' : 'strefa-pearl-pill'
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
                    mode === 'login' ? 'strefa-cobalt-cta' : 'strefa-pearl-pill'
                  }`}
                >
                  <LogIn className="h-3.5 w-3.5" />
                  Mam już login — wejdź od razu
                </button>
              </div>

              <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] items-start">
                <form
                  onSubmit={handleSubmit}
                  onFocus={() => {
                    if (!formTouchedRef.current) {
                      formTouchedRef.current = true;
                      fetch('/api/pacjent/funnel', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ step: 'start_phone', mode, accountScope }),
                      }).catch(() => {});
                    }
                  }}
                  className="space-y-4"
                >
                  {mode === 'sms_otp' ? (
                    <>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#46536e] mb-1.5">
                          Numer telefonu komórkowego *
                        </label>
                        <div className="relative">
                          <Phone className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
                          <input
                            type="tel"
                            required
                            autoComplete="tel"
                            value={smsPhone}
                            onChange={(e) => setSmsPhone(e.target.value)}
                            placeholder="+48 500 123 456"
                            className="strefa-pearl-input w-full rounded-2xl py-3.5 pl-11 pr-4 text-sm placeholder:text-[#64748b] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#46536e] mb-1.5">
                          E-mail do wiadomości powitalnej (opcjonalnie)
                        </label>
                        <div className="relative">
                          <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
                          <input
                            type="email"
                            value={smsEmail}
                            onChange={(e) => setSmsEmail(e.target.value)}
                            placeholder="twoj@email.pl"
                            className="strefa-pearl-input w-full rounded-2xl py-3.5 pl-11 pr-4 text-sm placeholder:text-[#64748b] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#46536e] mb-1.5">
                          Dziedzina / cel wizyty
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

                      {otpRequested && (
                        <div className="space-y-2 rounded-2xl border border-blue-200 bg-blue-50/80 p-4">
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#1d4ed8]">
                            6-cyfrowy kod SMS (Auto-fill WebOTP)
                          </label>
                          <div className="relative">
                            <KeyRound className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#2563eb]" />
                            <input
                              type="text"
                              inputMode="numeric"
                              autoComplete="one-time-code"
                              maxLength={6}
                              value={otpCode}
                              onChange={(e) => {
                                const val = e.target.value.replace(/\D/g, '').slice(0, 6);
                                setOtpCode(val);
                                if (val.length === 6) {
                                  verifySmsCode(val);
                                }
                              }}
                              placeholder="Wpisz lub potwierdź SMS 6 cyfr"
                              className="strefa-pearl-input w-full rounded-xl py-3 pl-11 pr-4 font-mono text-base tracking-[0.28em] text-[#0c1324] focus:outline-none"
                            />
                          </div>
                          {webOtpStatus && (
                            <p className="text-[11px] font-medium text-[#1d4ed8]">{webOtpStatus}</p>
                          )}
                          {demoOtpHint && (
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#334155]">
                              <span>
                                Tryb lokalny (brak bramki SMS): kod <strong className="font-mono text-[#1d4ed8]">{demoOtpHint}</strong>
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setOtpCode(demoOtpHint);
                                  verifySmsCode(demoOtpHint);
                                }}
                                className="rounded-lg bg-[#2563eb] px-3 py-1 text-[11px] font-bold text-white transition hover:bg-[#1d4ed8] cursor-pointer"
                              >
                                Wpisz automatycznie 1 klikiem ✓
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  ) : mode === 'register' ? (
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
                        ? 'Przetwarzanie…'
                        : mode === 'sms_otp'
                          ? otpRequested
                            ? 'Potwierdź kod SMS i wejdź'
                            : 'Wyślij kod SMS (1 klik)'
                          : mode === 'register'
                            ? accountScope === 'shop'
                              ? 'Utwórz Konto Sklepu'
                              : 'Odblokuj Strefę Pacjenta'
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
                    Automatyzacja dla pacjenta
                  </div>
                  <ul className="space-y-2.5 text-xs leading-relaxed text-[#334155]">
                    <li>
                      • <strong>WebOTP Auto-fill (1 klik)</strong> — kod z SMS-a wypełnia się i
                      zatwierdza automatycznie bez przepisywania.
                    </li>
                    <li>
                      • <strong>Pomiar porzuceń w lejku</strong> — rejestrowanie otwarć, startów i
                      porzuceń formularza w czasie rzeczywistym.
                    </li>
                    <li>
                      • <strong>Spersonalizowane maile wizerunkowe</strong> — automatyczna wysyłka
                      powitania dopasowanego do każdej z 4 specjalizacji.
                    </li>
                    <li>
                      • <strong>Rozdzielone konto Strony vs Sklepu</strong> — wygoda pacjenta bez
                      mieszania koszyka z dziennikiem medycznym.
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          </>
        )}

        {/* Live Automation Preview: Funnel Telemetry & Welcome Email Tester across All 4 Specializations */}
        <section
          aria-label="Automatyzacja panelu pacjenta i test wiadomości wizerunkowych"
          className="strefa-pearl-card rounded-[28px] p-7 sm:p-9 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#c5d4ee]/60 pb-4">
            <div className="flex items-center gap-3">
              <div className="strefa-pearl-emblem flex h-9 w-9 items-center justify-center rounded-xl">
                <Activity className="h-4 w-4 text-[#2563eb]" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[#0c1324]">
                  Automatyzacja Panelu Pacjenta — WebOTP, Porzucenia &amp; Test E-maila
                </h3>
                <p className="text-xs text-[#5b6987]">
                  Podgląd na żywo dla wszystkich 4 specjalizacji (Proktologia, Flebologia, Chirurgia, Medycyna Estetyczna)
                </p>
              </div>
            </div>
            {summary && (
              <div className="flex flex-wrap items-center gap-2"><Link href="/szablony" className="strefa-pearl-pill rounded-full px-3.5 py-1 text-xs font-bold text-[#1d4ed8]">Pełny podgląd wszystkich 5 szablonów (/szablony) →</Link><span className="rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-semibold text-[#1d4ed8]">
                Skuteczność wejść: {summary.completionRatePct}% · Wysłane/kolejkowane maile: {summary.outboxCount}
              </span></div>
            )}
          </div>

          {summary && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {[
                { label: 'Otwarcia panelu', val: summary.portalViews },
                { label: 'Wysłane kody SMS', val: summary.smsSent },
                { label: 'Potwierdzone WebOTP', val: summary.smsVerified },
                { label: 'Rejestracje', val: summary.registered },
                { label: 'Porzucenia formularza', val: summary.abandonedCount },
              ].map((m) => (
                <div key={m.label} className="strefa-pearl-subcard rounded-2xl p-3.5 text-center">
                  <div className="font-[family-name:var(--font-fraunces)] text-2xl font-bold text-[#0c1324]">
                    {m.val}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-[#5b6987]">{m.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Send Test Branded Email across all 4 specializations */}
          <form onSubmit={handleSendTestEmail} className="strefa-pearl-subcard rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1d4ed8]">
                Testowa wiadomość powitalna (na wybraną specjalizację)
              </span>
              <span className="text-[11px] text-[#5b6987]">
                Po skonfigurowaniu SMTP w .env wysyłka trafia bezpośrednio na skrzynkę pacjenta
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-[1fr_220px_auto]">
              <input
                type="email"
                required
                value={testEmailAddr}
                onChange={(e) => setTestEmailAddr(e.target.value)}
                placeholder="Wpisz swój e-mail do próby (np. twoj@email.pl)"
                className="strefa-pearl-input rounded-xl px-4 py-2.5 text-sm focus:outline-none"
              />
              <select
                value={testEmailSpec}
                onChange={(e) => setTestEmailSpec(e.target.value)}
                className="strefa-pearl-input rounded-xl px-3.5 py-2.5 text-sm focus:outline-none"
              >
                {EMAIL_SPECIALIZATIONS.map((sp) => (
                  <option key={sp.id} value={sp.id}>
                    {sp.label}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                disabled={testEmailLoading}
                className="strefa-cobalt-cta inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition cursor-pointer disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{testEmailLoading ? 'Generowanie…' : 'Wyślij / Podgląd próbny'}</span>
              </button>
            </div>

            {testEmailResult && (
              <div className="space-y-3 rounded-xl border border-[#c5d4ee] bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#0c1324]">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Temat: {testEmailResult.subject}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      testEmailResult.smtpConfigured
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {testEmailResult.smtpConfigured
                      ? 'Wysłano przez SMTP ✓'
                      : 'Zapisano w kolejce lokalnej (brak aktywnego SMTP w .env)'}
                  </span>
                </div>
                <iframe
                  title="Podgląd wiadomości wizerunkowej BM Clinic"
                  srcDoc={testEmailResult.htmlBody}
                  className="h-[360px] w-full rounded-lg border border-slate-200 bg-[#0e1116]"
                />
              </div>
            )}
          </form>
        </section>

        {!patient && (
          <>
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
                <Link data-bm-plain="true" href="/rezerwacja" className="font-semibold text-[#2563eb] hover:underline">
                  Rezerwacja wizyty →
                </Link>
              </div>
            </div>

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
                  Odblokuj powyżej przez SMS 1-Klik lub login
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
