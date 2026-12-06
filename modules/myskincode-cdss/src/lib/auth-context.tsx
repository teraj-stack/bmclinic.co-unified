import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export type Role = "admin" | "operator" | null;

interface AuthState {
  loading: boolean;
  user: User | null;
  session: Session | null;
  role: Role;
  isAuthenticated: boolean;
  isAdmin: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  refreshRole: () => Promise<void>;
}

const AuthCtx = createContext<AuthState | null>(null);

async function fetchRole(userId: string): Promise<Role> {
  const { data } = await supabase.from("user_roles").select("role").eq("user_id", userId);
  const roles = (data ?? []).map((r) => r.role);
  if (roles.includes("admin")) return "admin";
  if (roles.includes("operator")) return "operator";
  return null;
}

const isLocalDevOpenAccess =
  import.meta.env.DEV && import.meta.env.VITE_DEV_OPEN_ACCESS === "true";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<Role>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Track which user's role we've already fetched, so token refreshes and
    // re-mounts (StrictMode dev double-invoke, tab refocus) don't refetch the
    // same role multiple times. Previously a fresh page hit user_roles 3x:
    // once from getSession(), once from the INITIAL_SESSION event, once on
    // the first TOKEN_REFRESHED. Deduping by user id collapses that to 1.
    let lastFetchedUserId: string | null = null;

    const handleSession = (s: Session | null) => {
      setSession(s);
      setUser(s?.user ?? null);
      const uid = s?.user?.id ?? null;
      if (!uid) {
        lastFetchedUserId = null;
        setRole(null);
        return;
      }
      if (uid === lastFetchedUserId) return;
      lastFetchedUserId = uid;
      // Defer to next tick so we don't block the auth callback (Supabase
      // recommendation — avoids deadlock when fetchRole itself triggers
      // a token refresh).
      setTimeout(() => {
        fetchRole(uid).then((r) => {
          // Guard against a logout/login race: only apply if still the same user.
          if (lastFetchedUserId === uid) setRole(r);
        });
      }, 0);
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => {
      handleSession(s);
    });

    // Bootstrap: prime session/loading. The role fetch is handled by the
    // INITIAL_SESSION event above (and deduped by lastFetchedUserId), so we
    // intentionally do NOT call fetchRole here.
    supabase.auth.getSession().then(({ data }) => {
      handleSession(data.session);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const localDevUser = isLocalDevOpenAccess
    ? ({ id: "local-dev-operator", email: "local@myskincode.dev" } as User)
    : null;

  const value: AuthState = {
    loading: isLocalDevOpenAccess ? false : loading,
    user: user ?? localDevUser,
    session,
    role: isLocalDevOpenAccess ? (role ?? "admin") : role,
    isAuthenticated: isLocalDevOpenAccess ? true : !!user,
    isAdmin: isLocalDevOpenAccess ? true : role === "admin",
    signIn: async (email, password) => {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      return { error: error?.message ?? null };
    },
    signOut: async () => {
      await supabase.auth.signOut();
    },
    refreshRole: async () => {
      if (user) setRole(await fetchRole(user.id));
    },
  };

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
