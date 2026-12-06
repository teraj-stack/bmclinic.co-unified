import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import logoAsset from "../assets/bujok-logo.webp.asset.json";
import logoAsset__avif from "../assets/bujok-logo.webp.avif.asset.json";
import logoAsset__webp from "../assets/bujok-logo.webp.webp.asset.json";
import { PictureCdn } from "../components/PictureCdn";
import mscLogo from "../assets/msc-logo.png.asset.json";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "../components/ui/sonner";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import { SsrErrorBoundary } from "../components/SsrErrorBoundary";
import { redactSensitive } from "@/lib/error-redact";
import { isSafeLoggingEnabled } from "@/lib/safe-logging";
import { installDiagnostics } from "@/lib/diagnostics";
import { installErrorReporter } from "@/lib/error-reporter";
import { registerServiceWorker } from "@/lib/register-sw";
import { installAnalytics } from "@/lib/analytics";
import { AnalyticsConsentBanner } from "@/components/AnalyticsConsentBanner";
import { DiagnosticsPanel } from "@/components/DiagnosticsPanel";
import { GscAlertBanner } from "@/components/admin/GscAlertBanner";
import { CLINIC_ADDRESS_LINE, CLINIC_MEDICAL_JSONLD, CLINIC_ADDRESS_JSONLD, CLINIC_NAP } from "@/lib/nap";
import { lazy, Suspense } from "react";
const ContrastAuditor = lazy(() =>
  import("@/components/ContrastAuditor").then((m) => ({ default: m.ContrastAuditor })),
);
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-semibold gold-gradient">Błąd 404 — Strona nie odnaleziona</h1>
        <p className="mt-4 text-muted-foreground">Strona nie istnieje.</p>
        <Link to="/" className="mt-6 inline-block text-primary underline-offset-4 hover:underline">
          Wróć do strony głównej
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const err = error instanceof Error ? error : new Error(String(error));
  const safeMode = isSafeLoggingEnabled();
  const isServer = typeof window === "undefined";
  const env = isServer ? "SSR" : "CLIENT";
  const url = isServer
    ? "(server)"
    : redactSensitive(`${window.location.pathname}${window.location.search}`);
  const safeMessage = redactSensitive(err.message);
  const safeStack = redactSensitive(err.stack);
  // eslint-disable-next-line no-console
  if (safeMode) {
    // eslint-disable-next-line no-console
    console.error(`[${env} ROOT ERROR] (safe-mode: details suppressed)`);
  } else {
    // eslint-disable-next-line no-console
    console.error(`[${env} ROOT ERROR]`, {
      env,
      boundary: "tanstack_root_error_component",
      url,
      name: err.name,
      message: safeMessage,
      stack: safeStack,
      timestamp: new Date().toISOString(),
    });
  }
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-xl text-left">
        <h1 className="text-xl font-semibold">Coś poszło nie tak</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {safeMode
            ? "Tryb bezpiecznego logowania jest włączony — szczegóły nie są wyświetlane w przeglądarce. Skontaktuj się z obsługą i podaj czas wystąpienia błędu."
            : "Szczegóły zostały zapisane w konsoli i logach serwera (zmaskowane)."}
        </p>
        {!safeMode && (
          <pre className="mt-4 overflow-auto rounded-md border border-border/60 bg-card/40 p-3 text-xs text-muted-foreground">
{err.name}: {safeMessage}
          </pre>
        )}
        {!safeMode && safeStack && (
          <details className="mt-2 text-xs text-muted-foreground">
            <summary className="cursor-pointer hover:text-foreground">Stos wywołań</summary>
            <pre className="mt-2 max-h-64 overflow-auto whitespace-pre-wrap">{safeStack}</pre>
          </details>
        )}
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-6 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          Spróbuj ponownie
        </button>
        {!safeMode && <DiagnosticsPanel variant="embedded" title="Diagnostyka — ostatnie zdarzenia" />}
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Bujok Medical — Podpowiedzi do urządzeń" },
      { name: "description", content: "Aplikacja do szybkiego doboru parametrów zabiegowych urządzeń medycyny estetycznej Bujok Medical." },
      { property: "og:title", content: "Bujok Medical — Podpowiedzi do urządzeń" },
      { name: "twitter:title", content: "Bujok Medical — Podpowiedzi do urządzeń" },
      { property: "og:description", content: "Aplikacja do szybkiego doboru parametrów zabiegowych urządzeń medycyny estetycznej Bujok Medical." },
      { name: "twitter:description", content: "Aplikacja do szybkiego doboru parametrów zabiegowych urządzeń medycyny estetycznej Bujok Medical." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0b83b3cd-99cb-4abf-8499-5831fb4650d6/id-preview-39ce4824--8ed7924c-27c5-4ae0-9416-bcd4ec39faf9.lovable.app-1780426450207.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0b83b3cd-99cb-4abf-8499-5831fb4650d6/id-preview-39ce4824--8ed7924c-27c5-4ae0-9416-bcd4ec39faf9.lovable.app-1780426450207.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
      { name: "google-site-verification", content: "6NpECPpdgY30C0PcNTW5umiT3vSRyKFULcOLL6uBG18" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/icons/icon-16.png" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/icons/icon-32.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/icons/icon-192.png" },
      { rel: "icon", type: "image/png", sizes: "512x512", href: "/icons/icon-512.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/icons/apple-touch-icon.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" } as unknown as { rel: string; href: string },
      // CDN hints — przyspieszają pierwsze pobranie obrazów hero (Lovable assets + R2 public bucket używane w og:image).
      { rel: "dns-prefetch", href: "https://bujok-device-buddy.lovable.app" },
      { rel: "preconnect", href: "https://bujok-device-buddy.lovable.app", crossOrigin: "anonymous" } as unknown as { rel: string; href: string },
      { rel: "dns-prefetch", href: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev" },
      { rel: "preconnect", href: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev", crossOrigin: "anonymous" } as unknown as { rel: string; href: string },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://myskincode.dev/#organization",
              name: "Bujok Medical",
              url: "https://myskincode.dev",
              logo: "https://myskincode.dev/favicon.ico",
              description:
                "Bujok Medical — medycyna estetyczna i specjalistyczne urządzenia zabiegowe (CL300, Pico EL950, Plasma Fusion, Tulowy Er:YAG-glass, Renaissance). Świadczenia w Klinice Promedian, Warszawa Bielany.",
              address: CLINIC_ADDRESS_JSONLD,
              location: { "@id": "https://myskincode.dev/#clinic" },
            },
            CLINIC_MEDICAL_JSONLD,
            {
              "@type": "WebSite",
              "@id": "https://myskincode.dev/#website",
              url: "https://myskincode.dev",
              name: "Bujok Medical — Podpowiedzi do urządzeń",
              publisher: { "@id": "https://myskincode.dev/#organization" },
              inLanguage: "pl-PL",
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pl" className="dark">
      <head>
        <HeadContent />
        <meta name="google-site-verification" content="xArmsq9fIM9T-xIQr4omMGTT61QhHwC5Ie_IMIOSJCQ" />
      </head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function Header() {
  const { isAuthenticated, isAdmin, signOut } = useAuth();
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <PictureCdn fallback={logoAsset} avif={logoAsset__avif} webp={logoAsset__webp} alt="Bujok Medical" className="h-9 w-9 shrink-0 object-contain sm:h-11 sm:w-11" width={64} height={64} />
          <img src={mscLogo.url} alt="Logo MySkinCode" className="h-12 w-auto shrink-0 object-contain brightness-0 invert sm:h-16" width={1920} height={1920} fetchPriority="high" decoding="async" />

        </Link>
        <nav className="-mr-1 flex flex-wrap items-center gap-1 text-sm sm:gap-2">
          <a
            href="http://localhost:3000/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-400/15 px-3 py-1.5 text-xs font-semibold text-amber-200 transition hover:bg-amber-400/25"
            title="Wróć do Panelu Admina BM Clinic (localhost:3000/admin)"
          >
            ← Panel Admina
          </a>
          <Link to="/" className="rounded-md px-2.5 py-2 text-xs text-muted-foreground hover:text-primary sm:px-3 sm:text-sm" activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }}>Urządzenia</Link>
          <Link to="/compares" className="rounded-md px-2.5 py-2 text-xs text-muted-foreground hover:text-primary sm:px-3 sm:text-sm" activeProps={{ className: "text-primary" }}>Compares</Link>
          <Link to="/wiedza" className="rounded-md px-2.5 py-2 text-xs text-muted-foreground hover:text-primary sm:px-3 sm:text-sm" activeProps={{ className: "text-primary" }}>Wiedza</Link>
          <Link to="/symulator" className="rounded-md px-2.5 py-2 text-xs text-muted-foreground hover:text-primary sm:px-3 sm:text-sm" activeProps={{ className: "text-primary" }}>Symulator</Link>
          <Link to="/myskincode" className="rounded-md px-2.5 py-2 text-xs text-muted-foreground hover:text-primary sm:px-3 sm:text-sm" activeProps={{ className: "text-primary" }}>MySkinCode</Link>
          <Link to="/tworca" className="rounded-md px-2.5 py-2 text-xs text-muted-foreground hover:text-primary sm:px-3 sm:text-sm" activeProps={{ className: "text-primary" }}>Twórca Projektu</Link>
          {isAuthenticated && (
            <Link to="/visits" className="rounded-md px-2.5 py-2 text-xs font-medium text-primary hover:text-primary sm:px-3 sm:text-sm" activeProps={{ className: "text-primary underline underline-offset-4" }}>Wizyty</Link>
          )}
          {isAdmin && (
            <Link to="/msc-matrix" className="rounded-md px-2.5 py-2 text-xs text-muted-foreground hover:text-primary sm:px-3 sm:text-sm" activeProps={{ className: "text-primary" }}>MSC-MATRIX</Link>
          )}
          {isAdmin && (
            <Link to="/admin/seo" className="rounded-md px-2.5 py-2 text-xs text-muted-foreground hover:text-primary sm:px-3 sm:text-sm" activeProps={{ className: "text-primary" }}>SEO</Link>
          )}

          {isAuthenticated && (
            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-xs text-muted-foreground hover:text-primary sm:px-3 sm:text-sm">
                Pracownik
                <ChevronDown className="h-3.5 w-3.5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel className="text-xs uppercase tracking-wider text-muted-foreground">Panel pracownika</DropdownMenuLabel>
                <DropdownMenuItem asChild><Link to="/visits">Wizyty</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/plasma-visits">Plasma</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/protocols">Protokoły</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/compare">Porównanie (zaawans.)</Link></DropdownMenuItem>
                {isAdmin && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuLabel className="text-xs uppercase tracking-wider text-muted-foreground">Admin</DropdownMenuLabel>
                    <DropdownMenuItem asChild><Link to="/team">Zespół</Link></DropdownMenuItem>
                  </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link to="/settings">Ustawienia</Link></DropdownMenuItem>
                <DropdownMenuItem onSelect={() => void signOut()}>Wyloguj</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          {!isAuthenticated && (
            <Link to="/login" className="rounded-md px-2.5 py-2 text-xs text-muted-foreground hover:text-primary sm:px-3 sm:text-sm" activeProps={{ className: "text-primary" }}>Zaloguj</Link>
          )}
        </nav>
      </div>
    </header>
  );
}

function OfflineSync() {
  const { isAuthenticated } = useAuth();
  useEffect(() => {
    if (!isAuthenticated) return;
    let cancelled = false;
    let stop: (() => void) | undefined;
    void import("@/lib/offline-photo-queue").then((m) => {
      if (cancelled) return;
      stop = m.startAutoSync();
    });
    return () => { cancelled = true; stop?.(); };
  }, [isAuthenticated]);
  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  useEffect(() => { installDiagnostics(); installErrorReporter(); registerServiceWorker(); installAnalytics(); }, []);
  return (
    <SsrErrorBoundary name="RootComponent">
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <OfflineSync />
          <div className="min-h-screen">
            <Header />
            <GscAlertBanner />
            <SsrErrorBoundary name="Outlet">
              <Outlet />
            </SsrErrorBoundary>
            <footer className="mt-24 border-t border-border/60 py-8 text-center text-xs text-muted-foreground">
              <div>© {new Date().getFullYear()} {CLINIC_NAP.legalName} · Wyłącznie dla wykwalifikowanego personelu</div>
              <address className="mt-2 not-italic">{CLINIC_ADDRESS_LINE}</address>
            </footer>
          </div>
          <Toaster position="top-center" theme="light" richColors />
          <AnalyticsConsentBanner />
          {import.meta.env.DEV && (
            <Suspense fallback={null}>
              <ContrastAuditor />
            </Suspense>
          )}
        </AuthProvider>
      </QueryClientProvider>
    </SsrErrorBoundary>
  );
}

