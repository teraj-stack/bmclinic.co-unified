import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useMemo, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ARCH_DOCS, getArchDoc } from "@/lib/architektura-docs";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

function extractToc(md: string): TocItem[] {
  const items: TocItem[] = [];
  const seen = new Map<string, number>();
  const lines = md.split("\n");
  let inFence = false;
  for (const line of lines) {
    if (/^```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const level = m[1].length as 2 | 3;
    const text = m[2].replace(/`/g, "").trim();
    let id = slugify(text);
    if (!id) continue;
    const count = seen.get(id) ?? 0;
    seen.set(id, count + 1);
    if (count > 0) id = `${id}-${count}`;
    items.push({ id, text, level });
  }
  return items;
}

function headingRenderer(level: 2 | 3) {
  return function Heading({ children }: { children?: ReactNode }) {
    const text = Array.isArray(children)
      ? children.map((c) => (typeof c === "string" ? c : "")).join("")
      : typeof children === "string"
        ? children
        : "";
    const id = slugify(text);
    return level === 2 ? <h2 id={id}>{children}</h2> : <h3 id={id}>{children}</h3>;
  };
}



export const Route = createFileRoute("/_authenticated/architektura/$slug")({
  loader: ({ params }) => {
    const doc = getArchDoc(params.slug);
    if (!doc) throw notFound();
    return { doc };
  },
  head: ({ loaderData, params }) => {
    const doc = loaderData?.doc;
    const slug = params?.slug ?? doc?.slug ?? "";
    const title = doc?.title ?? "Dokument";
    const description = doc?.summary ?? "";
    const url = `https://myskincode.dev/architektura/${slug}`;
    const jsonLd = doc
      ? {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          name: title,
          identifier: slug,
          url,
          mainEntityOfPage: url,
          datePublished: doc.updatedAt,
          dateModified: doc.updatedAt,
          keywords: [doc.tag, ...doc.keywords].join(", "),
          articleSection: doc.tag,
          inLanguage: "pl-PL",
          isAccessibleForFree: false,
          author: { "@type": "Organization", name: "Bujok Medical" },
          publisher: {
            "@type": "Organization",
            name: "Bujok Medical",
            logo: {
              "@type": "ImageObject",
              url: "https://myskincode.dev/favicon.ico",
            },
          },
        }
      : null;
    return {
      meta: [
        { title: `${title} — Architektura MySkinCode` },
        { name: "description", content: description },
        { name: "robots", content: "noindex, nofollow" },
      ],
      scripts: jsonLd
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify(jsonLd),
            },
          ]
        : [],
    };
  },
  component: ArchitekturaDocPage,
  notFoundComponent: () => (
    <main className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="font-display text-2xl">Nie znaleziono dokumentu</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Sprawdź adres lub wróć do{" "}
        <Link to="/architektura" className="text-primary underline">
          listy
        </Link>
        .
      </p>
    </main>
  ),
});

function ArchitekturaDocPage() {
  const { doc } = Route.useLoaderData();
  const idx = ARCH_DOCS.findIndex((d) => d.slug === doc.slug);
  const prev = idx > 0 ? ARCH_DOCS[idx - 1] : null;
  const next = idx < ARCH_DOCS.length - 1 ? ARCH_DOCS[idx + 1] : null;

  const toc = useMemo(() => extractToc(doc.content), [doc.content]);
  const mdComponents = useMemo(
    () => ({ h2: headingRenderer(2), h3: headingRenderer(3) }),
    [],
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="mb-6 text-xs text-muted-foreground">
        <Link to="/architektura" className="hover:text-primary">
          ← Architektura
        </Link>
        <span className="mx-2">/</span>
        <span>{doc.tag}</span>
      </nav>

      <div className="gap-10 lg:grid lg:grid-cols-[1fr_220px]">
        <article className="prose prose-invert max-w-none prose-headings:font-display prose-headings:font-light prose-h1:text-3xl prose-h2:mt-10 prose-h2:scroll-mt-24 prose-h2:text-2xl prose-h3:scroll-mt-24 prose-h3:text-lg prose-a:text-primary prose-code:rounded prose-code:bg-muted/60 prose-code:px-1 prose-code:py-0.5 prose-code:text-[0.85em] prose-code:before:hidden prose-code:after:hidden prose-pre:bg-card prose-pre:border prose-pre:border-border/60 prose-table:text-sm prose-th:border-b prose-th:border-border/60 prose-td:border-b prose-td:border-border/30">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
            {doc.content}
          </ReactMarkdown>
        </article>

        {toc.length > 0 && (
          <aside className="hidden lg:block">
            <nav
              aria-label="Spis treści"
              className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto border-l border-border/60 pl-4 text-sm"
            >
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Spis treści
              </p>
              <ul className="space-y-1.5">
                {toc.map((it) => (
                  <li
                    key={it.id}
                    className={it.level === 3 ? "pl-3" : ""}
                  >
                    <a
                      href={`#${it.id}`}
                      className="block text-muted-foreground transition hover:text-primary"
                    >
                      {it.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        )}
      </div>

      {toc.length > 0 && (
        <details className="mt-6 rounded-lg border border-border/60 bg-card/50 p-4 lg:hidden">
          <summary className="cursor-pointer text-sm font-medium">
            Spis treści ({toc.length})
          </summary>
          <ul className="mt-3 space-y-1.5 text-sm">
            {toc.map((it) => (
              <li key={it.id} className={it.level === 3 ? "pl-3" : ""}>
                <a
                  href={`#${it.id}`}
                  className="block text-muted-foreground hover:text-primary"
                >
                  {it.text}
                </a>
              </li>
            ))}
          </ul>
        </details>
      )}


      <nav className="mt-12 flex items-center justify-between gap-3 border-t border-border/60 pt-6 text-sm">
        {prev ? (
          <Link
            to="/architektura/$slug"
            params={{ slug: prev.slug }}
            className="flex flex-col text-muted-foreground hover:text-primary"
          >
            <span className="text-xs">← Poprzedni</span>
            <span>{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            to="/architektura/$slug"
            params={{ slug: next.slug }}
            className="flex flex-col text-right text-muted-foreground hover:text-primary"
          >
            <span className="text-xs">Następny →</span>
            <span>{next.title}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
}
