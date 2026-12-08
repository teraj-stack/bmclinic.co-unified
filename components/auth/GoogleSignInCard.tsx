'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { signIn as nextAuthSignIn, signOut as nextAuthSignOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, LogOut } from 'lucide-react';
import { useFirebaseAuth } from './FirebaseAuthProvider';
import type { User } from '@/lib/firebase';

export function GoogleSignInCard() {
  const { user, loading, configured, error, signInWithGoogle, signOut, clearError } =
    useFirebaseAuth();
  const { status: sessionStatus } = useSession();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [bridgeError, setBridgeError] = useState<string | null>(null);
  const autoSyncedUidRef = useRef<string | null>(null);

  const syncNextAuthSession = useCallback(
    async (firebaseUser: User) => {
      setBridgeError(null);
      try {
        const idToken = await firebaseUser.getIdToken(true);
        const result = await nextAuthSignIn('firebase-google', {
          idToken,
          redirect: false,
        });
        if (result?.ok) {
          router.refresh();
          return true;
        }
        setBridgeError(
          'Zalogowano w Google, ale nie udało się uruchomić sesji panelu BM Clinic.'
        );
        return false;
      } catch {
        setBridgeError('Błąd synchronizacji sesji Google z panelem BM Clinic.');
        return false;
      }
    },
    [router]
  );

  // If user is already authenticated in Firebase Google but NextAuth session is missing, sync automatically once
  useEffect(() => {
    if (
      user &&
      sessionStatus === 'unauthenticated' &&
      autoSyncedUidRef.current !== user.uid
    ) {
      autoSyncedUidRef.current = user.uid;
      void syncNextAuthSession(user);
    }
    if (!user) {
      autoSyncedUidRef.current = null;
    }
  }, [user, sessionStatus, syncNextAuthSession]);

  async function handleGoogleLogin() {
    clearError();
    setBridgeError(null);
    setSubmitting(true);
    try {
      const signedInUser = await signInWithGoogle();
      if (signedInUser) {
        autoSyncedUidRef.current = signedInUser.uid;
        await syncNextAuthSession(signedInUser);
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogleLogout() {
    setSubmitting(true);
    setBridgeError(null);
    try {
      await signOut();
      await nextAuthSignOut({ redirect: false });
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  const displayError = error || bridgeError;

  return (
    <section className="space-y-4 rounded-2xl border border-[#d4af37]/35 bg-[#14161d] p-6 text-white shadow-xl">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#e7c667]">
            Firebase Authentication
          </p>
          <h2 className="mt-1 text-base font-semibold text-white">
            Logowanie przez konto Google
          </h2>
        </div>
        {user && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Połączono
          </span>
        )}
      </div>

      {!configured ? (
        <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
          Brak konfiguracji Firebase (`NEXT_PUBLIC_FIREBASE_*`). Uzupełnij zmienne środowiskowe.
        </p>
      ) : loading ? (
        <div className="h-11 w-full animate-pulse rounded-xl bg-white/10" />
      ) : user ? (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0c0e14] p-4">
          <div className="flex items-center gap-3">
            {user.photoURL ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.photoURL}
                alt={user.displayName || user.email || 'Konto Google'}
                referrerPolicy="no-referrer"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full border border-[#d4af37]/40 object-cover"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#d4af37]/20 text-sm font-semibold text-[#f4e7c3]">
                {(user.displayName || user.email || 'G').charAt(0).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              {user.displayName && (
                <p className="truncate text-sm font-semibold text-white">{user.displayName}</p>
              )}
              <p className="truncate text-xs text-slate-300">{user.email}</p>
            </div>
          </div>

          <button
            type="button"
            disabled={submitting}
            onClick={handleGoogleLogout}
            className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-white/10 disabled:opacity-60"
          >
            <LogOut className="h-3.5 w-3.5" />
            {submitting ? 'Wylogowywanie...' : 'Wyloguj z Google'}
          </button>
        </div>
      ) : (
        <button
          type="button"
          disabled={submitting}
          onClick={handleGoogleLogin}
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-white px-4 py-3.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100 disabled:opacity-60"
        >
          <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.28a12 12 0 0 0 0 10.78l4-3.1Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.76c1.76 0 3.34.61 4.59 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4 3.1C6.23 6.87 8.88 4.76 12 4.76Z"
            />
          </svg>
          {submitting ? 'Otwieranie okna Google...' : 'Zaloguj się przez Google'}
        </button>
      )}

      {displayError && (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200">
          {displayError}
        </p>
      )}
    </section>
  );
}
