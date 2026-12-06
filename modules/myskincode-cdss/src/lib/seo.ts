export const SITE_URL = "https://myskincode.dev";

export type OgType = "website" | "article" | "product";

export function canonicalUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

export function seoMeta(path: string, ogType: OgType = "website") {
  const url = canonicalUrl(path);
  return {
    meta: [
      { property: "og:url", content: url },
      { property: "og:type", content: ogType },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function articleJsonLd(opts: {
  path: string;
  headline: string;
  description: string;
  image?: string;
}) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: opts.headline,
      description: opts.description,
      ...(opts.image ? { image: opts.image } : {}),
      author: { "@type": "Organization", name: "Bujok Medical" },
      publisher: {
        "@type": "Organization",
        name: "Bujok Medical",
        logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.ico` },
      },
      mainEntityOfPage: canonicalUrl(opts.path),
    }),
  };
}
