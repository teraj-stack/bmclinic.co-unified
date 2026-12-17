'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Activity,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  KeyRound,
  LogOut,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';

interface GlobalPatient {
  id: string;
  login: string;
  name: string;
  phone: string;
  email: string;
}

function detectSpecialtyContext(pathname: string): {
  interest: string;
  label: string;
  guideHref: string;
  guideLabel: string;
  blogHref: string;
} {
  if (pathname.startsWith('/proktologia') || pathname.startsWith('/uslugi/proktologia') || pathname.startsWith('/lp/proktologia')) {
    return {
      interest: 'proktologia',
      label: 'Proktologia',
      guideHref: '/przewodniki/powrot-do-komfortu',
      guideLabel: 'Interaktywne przewodniki Proktologii',
      blogHref: '/blog/proktologia',
    };
  }
  if (pathname.startsWith('/flebologia') || pathname.startsWith('/uslugi/zylaki-naczynka') || pathname.startsWith('/lp/flebologia')) {
    return {
      interest: 'flebologia',
      label: 'Flebologia · Żylaki',
      guideHref: '/przewodniki/evlt-laserowe-leczenie-zylakow',
      guideLabel: 'Interaktywne schematy Flebologii',
      blogHref: '/blog/flebologia',
    };
  }
  if (pathname.startsWith('/uslugi/chirurgia-ogolna') || pathname.startsWith('/chirurgia') || pathname.startsWith('/lp/chirurgia-ogolna')) {
    return {
      interest: 'chirurgia',
      label: 'Chirurgia ogólna',
      guideHref: '/przewodniki/chirurgia-jednego-dnia-gojenie',
      guideLabel: 'Interaktywny przewodnik Chirurgii',
      blogHref: '/blog/chirurgia-ogolna',
    };
  }
  if (
    pathname.startsWith('/medycyna-estetyczna') ||
    pathname.startsWith('/bmclinics-ai') ||
    pathname.startsWith('/technologie') ||
    pathname.startsWith('/wskazania') ||
    pathname.startsWith('/lp/medycyna-estetyczna')
  ) {
    return {
      interest: 'estetyka',
      label: 'Medycyna Estetyczna',
      guideHref: '/przewodniki/medycyna-estetyczna-laser-przewodnik',
      guideLabel: 'Przewodnik Laseroterapii i Skóry',
      blogHref: '/blog/medycyna-estetyczna',
    };
  }
  return {
    interest: 'ogolne',
    label: 'Strefa Pacjenta BM Clinic',
    guideHref: '/strefa-pacjenta',
    guideLabel: 'Interaktywne Przewodniki & Materiały',
    blogHref: '/blog',
  };
}

export default function GlobalPatientSmsLogin() {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const [patient, setPatient] = useState<GlobalPatient | null>(null);
  const [open, setOpen] = useState(false);

  const [phone, setPhone] = useState('');
  const [otpRequested, setOtpRequested] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [demoOtpHint, setDemoOtpHint] = useState<string | null>(null);
  const [webOtpStatus, setWebOtpStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const specialty = detectSpecialtyContext(pathname);

  const hiddenOnRoute =
    pathname.startsWith('/admin') ||
    pathname.startsWith('/relaks') ||
    pathname.startsWith('/bioelektryczna');

  const fetchSession = useCallback(async () => {
    try {
      const res = await fetch('/api/pacjent/session', { cache: 'no-store' });
      const data = await res.json();
      if (data?.ok) {
        setPatient(data.patient ?? null);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    fetchSession();
    const onSessionChange = () => {
      fetchSession();
    };
    const onOpenModal = () => {
      setOpen(true);
    };
    window.addEventListener('bm-patient-session-changed', onSessionChange);
    window.addEventListener('bm-open-patient-sms-login', onOpenModal);
    return () => {
      window.removeEventListener('bm-patient-session-changed', onSessionChange);
      window.removeEventListener('bm-open-patient-sms-login', onOpenModal);
    };
  }, [fetchSession]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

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
            phone,
            code: clean,
            interest: specialty.interest,
            accountScope: 'patient',
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          setError(data?.error || 'Nieprawidłowy kod SMS.');
          return;
        }
        setPatient(data.patient);
        setOtpRequested(false);
        setOtpCode('');
        setDemoOtpHint(null);
        window.dispatchEvent(new CustomEvent('bm-patient-session-changed'));
        router.refresh();
      } catch {
        setError('Błąd połączenia podczas weryfikacji kodu SMS.');
      } finally {
        setLoading(false);
      }
    },
    [phone, router, specialty.interest],
  );

  // Automatic WebOTP SMS autofill on mobile browsers
  useEffect(() => {
    if (!open || !otpRequested || typeof window === 'undefined') return;
    if (!('OTPCredential' in window) || !navigator.credentials) return;

    const ac = new AbortController();
    const credsApi = navigator.credentials as unknown as {
      get: (opts: unknown) => Promise<{ code?: string } | null>;
    };

    setWebOtpStatus('Oczekiwanie na automatyczny odczyt SMS (WebOTP)…');
    credsApi
      .get({ otp: { transport: ['sms'] }, signal: ac.signal })
      .then((otp) => {
        if (otp?.code) {
          setOtpCode(otp.code);
          setWebOtpStatus('Kod SMS wykryty automatycznie — logowanie…');
          verifySmsCode(otp.code);
        }
      })
      .catch(() => {
        setWebOtpStatus('');
      });

    return () => ac.abort();
  }, [open, otpRequested, verifySmsCode]);

  async function handleSendSms(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!otpRequested) {
      if (!phone.trim()) {
        setError('Wpisz numer telefonu komórkowego, aby otrzymać kod SMS.');
        return;
      }
      setLoading(true);
      try {
        const res = await fetch('/api/pacjent/otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'send',
            phone,
            interest: specialty.interest,
            accountScope: 'patient',
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          setError(data?.error || 'Nie udało się wysłać kodu SMS.');
          return;
        }
        setOtpRequested(true);
        setDemoOtpHint(data.demoCode ?? null);
      } catch {
        setError('Błąd połączenia przy wysyłaniu kodu SMS.');
      } finally {
        setLoading(false);
      }
    } else {
      await verifySmsCode(otpCode);
    }
  }

  async function handleLogout() {
    setLoading(true);
    try {
      await fetch('/api/pacjent/logout', { method: 'POST' });
      setPatient(null);
      window.dispatchEvent(new CustomEvent('bm-patient-session-changed'));
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  if (hiddenOnRoute) return null;

  return (
    <>
      {/* Global 1-Click SMS Patient Access Trigger — available on every subpage and subspecialty */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={patient ? 'Konto Pacjenta — Twoje materiały' : 'Szybkie logowanie pacjenta — 1 klik SMS'}
        className="fixed bottom-16 left-4 z-[9980] inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-[#0d1626]/92 px-3.5 py-2.5 text-xs font-semibold text-white shadow-[0_10px_28px_rgba(12,24,52,0.42)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-blue-300 cursor-pointer"
      >
        {patient ? (
          <>
            <UserCheck className="h-4 w-4 text-emerald-300 shrink-0" />
            <span className="max-w-[150px] truncate">{patient.login}</span>
            <span className="hidden sm:inline rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-bold text-emerald-200">
              Materiały
            </span>
          </>
        ) : (
          <>
            <MessageSquare className="h-4 w-4 text-sky-300 shrink-0" />
            <span>Logowanie SMS · 1 klik</span>
          </>
        )}
      </button>

      {/* Global 1-Click SMS Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[10020] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Szybkie logowanie pacjenta SMS 1-klik"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="relative w-full max-w-md rounded-3xl border border-white/85 bg-gradient-to-b from-[#f8fbff] to-[#edf4ff] p-6 sm:p-7 text-[#0c1324] shadow-[0_28px_80px_rgba(8,20,48,0.45)] space-y-5">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Zamknij okno logowania"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-1.5 pr-8">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{specialty.label} · Dostęp Pacjenta</span>
              </div>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-bold text-[#0c1324]">
                {patient ? `Witaj, ${patient.login}` : 'Wejście pacjenta — 1 klik SMS'}
              </h2>
              <p className="text-xs text-[#46536e] leading-relaxed">
                {patient
                  ? 'Jesteś zalogowany na całej stronie BM Clinic. Masz bezpośredni dostęp do materiałów, checklist i dziennika gojenia dla wszystkich specjalizacji.'
                  : 'Podaj numer telefonu komórkowego — wyślemy jednorazowy kod SMS (WebOTP), który automatycznie odblokuje Twoje materiały przed- i pozabiegowe.'}
              </p>
            </div>

            {patient ? (
              <div className="space-y-3">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-xs text-emerald-900 flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>
                    Aktywna sesja pacjenta{patient.phone ? ` · ${patient.phone}` : ''}
                  </span>
                </div>

                <div className="grid gap-2">
                  <Link
                    href={specialty.guideHref}
                    onClick={() => setOpen(false)}
                    className="strefa-cobalt-cta flex items-center justify-between rounded-2xl px-4 py-3 text-xs font-bold no-underline"
                  >
                    <span className="inline-flex items-center gap-2">
                      <BookOpen className="h-4 w-4" />
                      <span>{specialty.guideLabel}</span>
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/strefa-pacjenta"
                    onClick={() => setOpen(false)}
                    className="strefa-pearl-pill flex items-center justify-between rounded-2xl px-4 py-3 text-xs font-semibold no-underline"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[#2563eb]" />
                      <span>Pełna Strefa Pacjenta &amp; Zgody</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#2563eb]" />
                  </Link>
                  <Link
                    href="/prowadzenie-gojenia"
                    onClick={() => setOpen(false)}
                    className="strefa-pearl-pill flex items-center justify-between rounded-2xl px-4 py-3 text-xs font-semibold no-underline"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Activity className="h-4 w-4 text-[#2563eb]" />
                      <span>Bezpieczne gojenie (Dziennik 15 dni)</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#2563eb]" />
                  </Link>
                </div>

                <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                  <Link
                    href={specialty.blogHref}
                    onClick={() => setOpen(false)}
                    className="text-xs font-semibold text-[#1d4ed8] hover:underline"
                  >
                    Artykuły tej specjalizacji →
                  </Link>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Wyloguj</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSendSms} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="global-sms-phone" className="block text-xs font-semibold text-[#1e293b]">
                    Numer telefonu komórkowego
                  </label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]" />
                    <input
                      id="global-sms-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+48 500 000 000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      disabled={otpRequested || loading}
                      className="strefa-pearl-input w-full rounded-2xl py-3 pl-10 pr-4 text-sm text-[#0c1324] placeholder:text-[#64748b] focus:outline-none"
                    />
                  </div>
                </div>

                {otpRequested && (
                  <div className="space-y-2.5 rounded-2xl border border-blue-200 bg-blue-50/70 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <label htmlFor="global-sms-code" className="text-xs font-bold text-[#1d4ed8]">
                        6-cyfrowy kod z SMS
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setOtpRequested(false);
                          setOtpCode('');
                          setDemoOtpHint(null);
                          setError('');
                        }}
                        className="text-[11px] font-semibold text-slate-600 hover:text-slate-900 underline cursor-pointer"
                      >
                        Zmień numer
                      </button>
                    </div>
                    <div className="relative">
                      <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#2563eb]" />
                      <input
                        id="global-sms-code"
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={6}
                        placeholder="000000"
                        value={otpCode}
                        onChange={(e) => {
                          const v = e.target.value.replace(/\D/g, '').slice(0, 6);
                          setOtpCode(v);
                          if (v.length === 6) {
                            verifySmsCode(v);
                          }
                        }}
                        className="w-full rounded-xl border border-blue-300 bg-white py-2.5 pl-10 pr-4 text-center text-base font-bold tracking-[0.35em] text-[#0c1324] focus:outline-none"
                      />
                    </div>
                    {webOtpStatus && (
                      <p className="text-[11px] font-medium text-[#1d4ed8]">{webOtpStatus}</p>
                    )}
                    {demoOtpHint && (
                      <div className="flex items-center justify-between gap-2 rounded-xl bg-white/90 border border-blue-200 px-3 py-2 text-[11px]">
                        <span className="text-slate-600">
                          Kod testowy (lokalny): <strong className="text-[#0c1324]">{demoOtpHint}</strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setOtpCode(demoOtpHint);
                            verifySmsCode(demoOtpHint);
                          }}
                          className="rounded-lg bg-[#2563eb] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#1d4ed8] cursor-pointer"
                        >
                          Wpisz 1-klikiem
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {error && (
                  <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="strefa-cobalt-cta w-full inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold cursor-pointer disabled:opacity-60"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>
                    {loading
                      ? 'Przetwarzanie…'
                      : otpRequested
                        ? 'Potwierdź kod i odblokuj materiały'
                        : 'Wyślij kod SMS (1 klik)'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
