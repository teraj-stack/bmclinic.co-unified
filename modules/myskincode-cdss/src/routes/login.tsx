import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { lovable } from "@/integrations/lovable";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Logowanie | Bujok Medical" },
      { name: "description", content: "Panel logowania dla operatorów Bujok Medical." },
      { name: "robots", content: "noindex" },
      { property: "og:url", content: "https://myskincode.dev/login" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://myskincode.dev/login" }],
  }),

  component: LoginPage,
});

function LoginPage() {
  const { signIn, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [appleLoading, setAppleLoading] = useState(false);

  const handleOAuth = async (provider: "google" | "apple") => {
    const setLoading = provider === "google" ? setGoogleLoading : setAppleLoading;
    setLoading(true);
    try {
      const result = await lovable.auth.signInWithOAuth(provider, {
        redirect_uri: window.location.origin,
      });
      if (result.redirected) return;
      if (result.error) {
        toast.error(`Nie udało się zalogować przez ${provider === "google" ? "Google" : "Apple"}`, {
          description: result.error instanceof Error ? result.error.message : String(result.error),
        });
        return;
      }
      toast.success("Zalogowano");
      navigate({ to: "/visits" });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = () => handleOAuth("google");
  const handleApple = () => handleOAuth("apple");

  useEffect(() => {
    if (!loading && isAuthenticated) navigate({ to: "/visits" });
  }, [loading, isAuthenticated, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const { error } = await signIn(email.trim(), password);
    setSubmitting(false);
    if (error) {
      toast.error("Nie udało się zalogować", { description: error });
    } else {
      toast.success("Zalogowano");
      navigate({ to: "/visits" });
    }
  };

  return (
    <main className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4 py-10">
      <h1 className="font-display text-2xl gold-gradient">Logowanie</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Dostęp dla operatorów. Konta zakłada administrator.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <button
          type="button"
          onClick={handleGoogle}
          disabled={googleLoading || appleLoading || submitting}
          className="flex w-full items-center justify-center gap-3 rounded-md border border-border bg-background px-4 py-3 text-sm font-medium hover:bg-muted/40 disabled:opacity-50"
        >
          <svg aria-hidden width="18" height="18" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.4-.4-3.5z"/>
            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3 0 5.8 1.1 7.9 3l5.7-5.7C34.6 6.1 29.6 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
            <path fill="#4CAF50" d="M24 44c5.4 0 10.3-2.1 14-5.4l-6.5-5.5C29.4 34.7 26.8 36 24 36c-5.2 0-9.6-3.3-11.2-7.9l-6.5 5C9.6 39.6 16.2 44 24 44z"/>
            <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.2 5.7l6.5 5.5C41.9 36.1 44 30.4 44 24c0-1.2-.1-2.4-.4-3.5z"/>
          </svg>
          {googleLoading ? "Logowanie…" : "Zaloguj się przez Google"}
        </button>

        <button
          type="button"
          onClick={handleApple}
          disabled={appleLoading || googleLoading || submitting}
          className="flex w-full items-center justify-center gap-3 rounded-md border border-border bg-black px-4 py-3 text-sm font-medium text-white hover:bg-black/90 disabled:opacity-50"
        >
          <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16.365 1.43c0 1.14-.42 2.23-1.18 3.04-.82.88-2.13 1.56-3.22 1.47-.13-1.12.43-2.29 1.16-3.04.83-.86 2.23-1.5 3.24-1.47zM20.5 17.2c-.55 1.27-.82 1.84-1.53 2.96-.99 1.56-2.39 3.51-4.12 3.53-1.54.02-1.93-1-4.02-.99-2.09.01-2.52 1.01-4.06.99-1.73-.02-3.06-1.78-4.05-3.34C0.07 16.65-.21 11.6 2.37 8.94c1.26-1.3 2.94-2.06 4.61-2.06 1.7 0 2.77 1 4.18 1 1.36 0 2.18-1 4.15-1 1.48 0 3.06.81 4.18 2.2-3.67 2.01-3.08 7.27.01 8.12z"/>
          </svg>
          {appleLoading ? "Logowanie…" : "Zaloguj się przez Apple"}
        </button>

        <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-muted-foreground">
          <span className="h-px flex-1 bg-border" />lub e-mail<span className="h-px flex-1 bg-border" />
        </div>

        <label className="block">
          <span className="text-xs uppercase tracking-wide text-muted-foreground">E-mail</span>
          <input
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-3 text-base"
          />
        </label>
        <label className="block">
          <span className="text-xs uppercase tracking-wide text-muted-foreground">Hasło</span>
          <input
            type="password"
            required
            minLength={8}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-3 text-base"
          />
        </label>
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          {submitting ? "Logowanie…" : "Zaloguj się"}
        </button>
      </form>

      <Link to="/" className="mt-8 text-center text-xs text-muted-foreground hover:text-primary">
        ← Strona główna
      </Link>
    </main>
  );
}
