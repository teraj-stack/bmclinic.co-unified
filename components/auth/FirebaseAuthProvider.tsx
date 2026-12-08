'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  completeGoogleRedirect,
  getFirebaseAuth,
  isFirebaseConfigured,
  onAuthStateChanged,
  signInWithGooglePopup,
  signOutFromFirebase,
  type User,
} from '@/lib/firebase';

interface FirebaseAuthContextValue {
  user: User | null;
  loading: boolean;
  configured: boolean;
  error: string | null;
  signInWithGoogle: () => Promise<User | null>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

const FirebaseAuthContext = createContext<FirebaseAuthContextValue | null>(null);

function formatFirebaseAuthError(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';

  switch (code) {
    case 'auth/popup-closed-by-user':
      return 'Zamknięto okno logowania Google przed zakończeniem.';
    case 'auth/cancelled-popup-request':
      return 'Anulowano poprzednią próbę otwarcia okna logowania Google.';
    case 'auth/unauthorized-domain':
      return 'Ta domena nie jest dodana do Authorized domains w Firebase Console (Authentication → Settings).';
    case 'auth/operation-not-allowed':
      return 'Dostawca Google Sign-In nie jest włączony w projekcie Firebase.';
    case 'auth/network-request-failed':
      return 'Błąd sieci podczas łączenia z Firebase Authentication.';
    default:
      return err instanceof Error
        ? err.message
        : 'Nie udało się zalogować przez Google.';
  }
}

export function FirebaseAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(isFirebaseConfigured);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) {
      setLoading(false);
      return;
    }

    completeGoogleRedirect().catch((err) => {
      setError(formatFirebaseAuthError(err));
    });

    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setError(null);
    try {
      return await signInWithGooglePopup();
    } catch (err) {
      setError(formatFirebaseAuthError(err));
      return null;
    }
  }, []);

  const signOut = useCallback(async () => {
    setError(null);
    try {
      await signOutFromFirebase();
    } catch (err) {
      setError(formatFirebaseAuthError(err));
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const value = useMemo<FirebaseAuthContextValue>(
    () => ({
      user,
      loading,
      configured: isFirebaseConfigured,
      error,
      signInWithGoogle,
      signOut,
      clearError,
    }),
    [user, loading, error, signInWithGoogle, signOut, clearError]
  );

  return (
    <FirebaseAuthContext.Provider value={value}>
      {children}
    </FirebaseAuthContext.Provider>
  );
}

export function useFirebaseAuth(): FirebaseAuthContextValue {
  const ctx = useContext(FirebaseAuthContext);
  if (!ctx) {
    throw new Error('useFirebaseAuth must be used inside FirebaseAuthProvider');
  }
  return ctx;
}
