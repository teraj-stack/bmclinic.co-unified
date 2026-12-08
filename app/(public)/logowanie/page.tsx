'use client';

import { signIn, signOut, useSession } from 'next-auth/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  Edit3,
  LayoutDashboard,
  Stethoscope,
  UserCheck,
  LogOut,
  ArrowRight,
  Lock,
  Eye,
  EyeOff,
} from 'lucide-react';
import { GoogleSignInCard } from '@/components/auth/GoogleSignInCard';

export default function LogowaniePage() {
  const { data: session, status: sessionStatus } = useSession();
  const router = useRouter();
  const [email, setEmail] = useState('mlasers0110@icloud.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [destination, setDestination] = useState<'/admin' | '/?edit=1' | '/lekarz'>('/admin');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const result = await signIn('credentials', {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (result?.ok) {
        setStatus('success');
        setPassword('');
        router.refresh();
        router.push(destination);
      } else {
        setStatus('error');
        setErrorMessage(
          'Nieprawidłowy adres e-mail lub hasło administratora. Upewnij się też, że zmienna ADMIN_PASSWORD jest ustawiona w środowisku.'
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage('Wystąpił błąd połączenia podczas logowania.');
    }
  }

  return (
    <main className="mx-auto max-w-xl space-y-8 px-4 py-14">
      <div className="metal-gold-edge rounded-2xl border border-[#d4af37]/40 bg-[#14161d] p-6 sm:p-7 text-white shadow-2xl space-y-2">
        <p className="text-[#e7c667] text-[11px] font-bold tracking-[0.2em] uppercase">
          Strefa Autoryzacji &amp; CMS Online
        </p>
        <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-medium tracking-[-0.02em] text-white">
          Logowanie do systemu BM Clinic
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          Zaloguj się hasłem właściciela, aby uzyskać dostęp do panelu administratora,
          panelu lekarza, zarządzania cennikiem oraz edycji strony na żywo.
        </p>
      </div>

      <GoogleSignInCard />

      {sessionStatus === 'authenticated' && session?.user ? (
        <div className="metal-gold-edge space-y-5 rounded-2xl bg-[#181612] p-6 text-white shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d4af37]/20 px-3 py-1 text-xs font-medium text-[#f4e7c3]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#d4af37]" />
                Zalogowano ({session.user.role})
              </span>
              <p className="mt-2 text-lg font-medium">{session.user.email}</p>
            </div>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: '/logowanie' })}
              className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-zinc-300 transition hover:bg-white/10"
            >
              <LogOut className="h-3.5 w-3.5" />
              Wyloguj
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Link
              href="/?edit=1"
              className="btn-gold flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold text-black"
            >
              <span className="flex items-center gap-2">
                <Edit3 className="h-4 w-4" />
                Edytuj stronę na żywo
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/admin"
              className="metal-chrome-edge flex items-center justify-between rounded-xl bg-white/5 px-4 py-3.5 text-sm font-medium text-white transition hover:bg-white/10"
            >
              <span className="flex items-center gap-2">
                <LayoutDashboard className="h-4 w-4 text-[#d4af37]" />
                Panel Admina i Usług
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/lekarz"
              className="metal-chrome-edge flex items-center justify-between rounded-xl bg-white/5 px-4 py-3.5 text-sm font-medium text-zinc-200 transition hover:bg-white/10"
            >
              <span className="flex items-center gap-2">
                <Stethoscope className="h-4 w-4 text-[#d4af37]" />
                Panel Lekarza
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/pacjent"
              className="metal-chrome-edge flex items-center justify-between rounded-xl bg-white/5 px-4 py-3.5 text-sm font-medium text-zinc-200 transition hover:bg-white/10"
            >
              <span className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-[#d4af37]" />
                Strefa Pacjenta
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          className="space-y-4 rounded-2xl border border-[#d4af37]/35 bg-[#14161d] p-6 text-white shadow-xl"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-[#e7c667]">
            <Lock className="h-4 w-4" />
            Logowanie chronione hasłem (lokalnie i na produkcji)
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-email" className="block text-xs font-semibold text-slate-200">
              Adres e-mail administratora
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="mlasers0110@icloud.com"
              className="w-full rounded-xl border border-white/20 bg-[#0c0e14] p-3 text-sm text-white placeholder:text-slate-400 focus:border-[#e7c667] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-password" className="block text-xs font-semibold text-slate-200">
              Hasło administratora
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Wpisz hasło administratora"
                className="w-full rounded-xl border border-white/20 bg-[#0c0e14] p-3 pr-11 text-sm text-white placeholder:text-slate-400 focus:border-[#e7c667] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ukryj hasło' : 'Pokaż hasło'}
                className="absolute inset-y-0 right-2.5 flex items-center text-slate-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-destination" className="block text-xs font-semibold text-slate-200">
              Po zalogowaniu otwórz
            </label>
            <select
              id="admin-destination"
              value={destination}
              onChange={(e) =>
                setDestination(e.target.value as '/admin' | '/?edit=1' | '/lekarz')
              }
              className="w-full rounded-xl border border-white/20 bg-[#0c0e14] p-3 text-sm text-white focus:border-[#e7c667] focus:outline-none"
            >
              <option value="/admin" className="bg-[#14161d] text-white">
                Panel Admina i Usług (/admin)
              </option>
              <option value="/?edit=1" className="bg-[#14161d] text-white">
                Edytor strony na żywo (/?edit=1)
              </option>
              <option value="/lekarz" className="bg-[#14161d] text-white">
                Panel Lekarza (/lekarz)
              </option>
            </select>
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="btn-gold w-full rounded-xl px-4 py-3.5 text-sm font-semibold text-black disabled:opacity-60"
          >
            {status === 'loading' ? 'Logowanie...' : 'Zaloguj się'}
          </button>

          {status === 'error' && (
            <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200">
              {errorMessage}
            </p>
          )}
        </form>
      )}
    </main>
  );
}
