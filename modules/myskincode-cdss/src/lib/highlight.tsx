import { Fragment, type ReactNode } from "react";

function escapeRegex(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Split the search query into distinct, non-empty tokens.
 * Tokens are deduplicated case-insensitively and sorted by length (desc) so
 * longer matches win when building the alternation regex.
 */
export function getHighlightTerms(query: string): string[] {
  if (!query) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of query.split(/\s+/)) {
    const t = raw.trim();
    if (!t) continue;
    const key = t.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(t);
  }
  out.sort((a, b) => b.length - a.length);
  return out;
}

interface HighlightProps {
  text: string | null | undefined;
  terms: string[];
  className?: string;
}

/**
 * Wraps occurrences of any term in `text` with a <mark> element.
 * Matching is case-insensitive and Unicode-aware. Safe with React: text is
 * never rendered via dangerouslySetInnerHTML.
 */
export function Highlight({ text, terms, className }: HighlightProps): ReactNode {
  if (!text) return text ?? null;
  if (terms.length === 0) return text;

  let pattern: RegExp;
  try {
    pattern = new RegExp(`(${terms.map(escapeRegex).join("|")})`, "giu");
  } catch {
    return text;
  }

  const parts = text.split(pattern);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark
            key={i}
            className={
              className ??
              "rounded-sm bg-primary/30 px-0.5 font-medium text-foreground"
            }
          >
            {part}
          </mark>

        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
