import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth-context";
import { classifyAdminGuardError } from "@/lib/admin-guard.functions";
import {
  getMscMatrixDocFn,
  type MscBlock,
  type MscMatrixDocPayload,
  type MscTextSpan,
} from "@/lib/msc-matrix.functions";

export const Route = createFileRoute("/msc-matrix")({
  // Sesja Supabase żyje w localStorage, więc SSR nie zna użytkownika.
  // Wyłączamy SSR dla tej trasy — loader uruchomi się po hydracji
  // z dołączonym bearer tokenem (attachSupabaseAuth) i zawoła serwerowy
  // strażnik, który zwraca 401/403 niezależnie od stanu klienta.
  ssr: false,
  loader: async (): Promise<{
    guard: "ok" | "unauthenticated" | "forbidden" | "unknown";
    doc: MscMatrixDocPayload | null;
  }> => {
    try {
      const res = await getMscMatrixDocFn();
      if (res.ok) return { guard: "ok", doc: res.doc };
      return { guard: res.reason, doc: null };
    } catch (err) {
      return { guard: classifyAdminGuardError(err), doc: null };
    }
  },
  head: () => ({
    meta: [
      { title: "MSC-MATRIX — Strefa administratora" },
      {
        name: "description",
        content: "Dokumentacja wewnętrzna dostępna wyłącznie dla administratora.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "MSC-MATRIX — Strefa administratora" },
      {
        property: "og:description",
        content: "Dokumentacja wewnętrzna dostępna wyłącznie dla administratora.",
      },
    ],
  }),
  component: MscMatrixGuarded,
  pendingComponent: () => (
    <div className="mx-auto flex min-h-[50vh] max-w-3xl items-center justify-center px-4 py-16">
      <p className="text-sm text-muted-foreground">Sprawdzanie uprawnień…</p>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Błąd</p>
      <h1 className="mt-3 font-display text-3xl gold-gradient">Nie udało się załadować strefy admina</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Spróbuj odświeżyć stronę. Jeśli problem się powtarza, wyloguj się i zaloguj ponownie.
      </p>
    </div>
  ),
});

export function UnauthenticatedView() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">401 — Wymagane logowanie</p>
      <h1 className="mt-3 font-display text-3xl gold-gradient">Wymagane logowanie</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        MSC-MATRIX to materiał wewnętrzny dostępny wyłącznie dla zalogowanego administratora.
      </p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <Link to="/login" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
          Zaloguj się
        </Link>
        <Link to="/" className="rounded-md border border-border px-4 py-2 text-sm text-muted-foreground hover:text-primary">
          Wróć do strony głównej
        </Link>
      </div>
    </div>
  );
}

export function ForbiddenView() {
  const subject = encodeURIComponent("Prośba o dostęp do MSC-MATRIX");
  const body = encodeURIComponent(
    "Cześć,\n\nProszę o przyznanie roli admin dla mojego konta MySkinCode, aby uzyskać dostęp do dokumentacji MSC-MATRIX.\n\nDziękuję.",
  );
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-border bg-muted/40">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="h-7 w-7 text-muted-foreground"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V7.5a4.5 4.5 0 1 0-9 0v3M5.25 10.5h13.5a1.5 1.5 0 0 1 1.5 1.5v7.5a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V12a1.5 1.5 0 0 1 1.5-1.5Z" />
        </svg>
      </div>
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">403 — Brak uprawnień</p>
      <h1 className="mt-3 font-display text-3xl gold-gradient">Sekcja tylko dla administratora</h1>
      <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
        Twoje konto jest zalogowane, ale nie ma roli <strong className="text-foreground">admin</strong> wymaganej do
        otwarcia dokumentacji MSC-MATRIX. Jeśli uważasz, że to pomyłka, poproś osobę zarządzającą zespołem o nadanie
        uprawnień.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            if (typeof window !== "undefined" && window.history.length > 1) window.history.back();
            else window.location.assign("/");
          }}
          className="w-full sm:w-auto rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          ← Wróć
        </button>
        <Link
          to="/"
          className="w-full sm:w-auto rounded-md border border-border px-5 py-2.5 text-sm text-muted-foreground hover:text-primary"
        >
          Strona główna
        </Link>
        <a
          href={`mailto:kontakt@myskincode.pl?subject=${subject}&body=${body}`}
          className="w-full sm:w-auto rounded-md border border-border px-5 py-2.5 text-sm text-muted-foreground hover:text-primary"
        >
          Skontaktuj się z administratorem
        </a>
      </div>
    </div>
  );
}

// Druga linia obrony w komponencie — gdyby ktoś ominął loader.
// Główne źródło prawdy: serwerowe `getMscMatrixDocFn` (401/403 HTTP).
function MscMatrixGuarded() {
  const { guard, doc } = Route.useLoaderData();
  const { loading, isAuthenticated, isAdmin } = useAuth();
  if (guard === "unauthenticated" || (!loading && !isAuthenticated)) return <UnauthenticatedView />;
  if (guard === "forbidden" || (!loading && !isAdmin) || !doc) return <ForbiddenView />;
  if (loading) {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-3xl items-center justify-center px-4 py-16">
        <p className="text-sm text-muted-foreground">Sprawdzanie uprawnień…</p>
      </div>
    );
  }
  return <MscMatrixPage doc={doc} />;
}



function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 space-y-4">
      <h2 className="font-display text-xl sm:text-2xl">{title}</h2>
      <div className="space-y-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
        {children}
      </div>
    </section>
  );
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6 space-y-2">
      <h3 className="font-display text-base sm:text-lg text-foreground">{title}</h3>
      <div className="space-y-2 text-sm sm:text-base text-muted-foreground leading-relaxed">
        {children}
      </div>
    </div>
  );
}

function Table({ headers, rows }: { headers: string[]; rows: (string | React.ReactNode)[][] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border/60">
      <table className="w-full text-xs sm:text-sm">
        <thead className="bg-muted/40 text-foreground">
          <tr>
            {headers.map((h) => (
              <th key={h} className="px-3 py-2 text-left font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-border/40 align-top">
              {row.map((cell, j) => (
                <td key={j} className="px-3 py-2 text-muted-foreground">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-muted/60 px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
      {children}
    </code>
  );
}

function renderSpans(spans: MscTextSpan[]) {
  return spans.map((span, idx) => {
    if (typeof span === "string") return <span key={idx}>{span}</span>;
    if ("code" in span) return <Code key={idx}>{span.code}</Code>;
    return <strong key={idx}>{span.strong}</strong>;
  });
}

function renderBlock(block: MscBlock, idx: number): React.ReactNode {
  if (block.type === "p") {
    return (
      <p key={idx} className={block.mono ? "font-mono text-foreground" : undefined}>
        {renderSpans(block.spans)}
      </p>
    );
  }
  if (block.type === "ul") {
    return (
      <ul key={idx} className="list-disc space-y-1 pl-5">
        {block.items.map((item, i) => (
          <li key={i}>{renderSpans(item)}</li>
        ))}
      </ul>
    );
  }
  if (block.type === "table") {
    return (
      <Table
        key={idx}
        headers={block.headers}
        rows={block.rows.map((row) => row.map((cell) => renderSpans(cell)))}
      />
    );
  }
  return (
    <SubSection key={idx} title={block.title}>
      {block.blocks.map((child, i) => renderBlock(child, i))}
    </SubSection>
  );
}

function MscMatrixPage({ doc }: { doc: MscMatrixDocPayload }) {
  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 pb-20">
      <section className="pt-10 sm:pt-14">
        <p className="text-[10px] uppercase tracking-[0.3em] text-primary">
          {doc.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-light">
          {doc.title}
        </h1>
        <p className="mt-3 max-w-3xl text-sm sm:text-base text-muted-foreground">
          {doc.subtitle}
        </p>
      </section>
      {doc.sections.map((section) => (
        <Section key={section.title} title={section.title}>
          {section.blocks.map((block, i) => renderBlock(block, i))}
        </Section>
      ))}
    </main>
  );
}
