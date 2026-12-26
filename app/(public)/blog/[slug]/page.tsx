import Link from 'next/link';
import { notFound } from 'next/navigation';
import { compileMDX } from 'next-mdx-remote/rsc';
import { getBlogPost, getAllBlogSlugs } from '@/lib/content';
import { ArrowLeft, ArrowRight, BookOpen, Calendar, UserCheck } from 'lucide-react';
import { BlogArticleTracker } from '@/components/blog/BlogArticleTracker';
import CompressionStockingDiagram from '@/components/flebologia/CompressionStockingDiagram';
import {
  SPECIALTY_CONFIGS,
  SPECIALTY_SLUGS,
  classifyBlogPostSpecialty,
  getBlogPostsBySpecialty,
  isSpecialtySlug,
} from '@/lib/blogSpecialties';

export function generateStaticParams() {
  return [
    ...SPECIALTY_SLUGS.map((slug) => ({ slug })),
    ...getAllBlogSlugs().map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (isSpecialtySlug(slug)) {
    const cfg = SPECIALTY_CONFIGS[slug];
    return {
      title: `Artykuły i Porady — ${cfg.shortLabel}`,
      description: `Artykuły medyczne, przewodniki przygotowania do zabiegów i porady lekarskie z zakresu: ${cfg.label} w BM Clinic Warszawa.`,
      alternates: { canonical: `/blog/${slug}` },
    };
  }
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // Dedykowane podstrony artykułów dla każdej z 4 specjalizacji (/blog/proktologia, /blog/flebologia, /blog/chirurgia-ogolna, /blog/medycyna-estetyczna)
  if (isSpecialtySlug(slug)) {
    const cfg = SPECIALTY_CONFIGS[slug];
    const posts = getBlogPostsBySpecialty(slug);

    return (
      <main className="strefa-pearl-canvas min-h-screen py-10 px-4 sm:px-6 overflow-hidden">
        <div className="mx-auto max-w-5xl space-y-8 relative z-10">
          <section className="strefa-pearl-card rounded-[28px] p-7 sm:p-10 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="strefa-pearl-emblem flex h-12 w-12 items-center justify-center rounded-2xl">
                  <BookOpen className="h-5 w-5 text-[#2563eb]" />
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50/90 border border-blue-200/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">
                  {cfg.label} · Artykuły i Porady Lekarskie
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/strefa-pacjenta?strefa=${slug === 'chirurgia-ogolna' ? 'chirurgia' : slug === 'medycyna-estetyczna' ? 'estetyka' : slug}`}
                  className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-semibold"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-[#2563eb]" />
                  Wróć do Strefy Pacjenta ({cfg.shortLabel})
                </Link>
                <Link
                  href={`/rezerwacja/${cfg.slug}`}
                  className="bm-consultation-btn"
                >
                  <span>Umów wizytę</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            <div className="max-w-3xl space-y-2.5">
              <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-semibold text-[#0c1324] leading-tight">
                Artykuły i Porady — {cfg.shortLabel}
              </h1>
              <p className="text-sm sm:text-base text-[#46536e] leading-relaxed">
                Kompendia dla pacjentów wyłącznie z zakresu: {cfg.label.toLowerCase()} — objawy, diagnostyka, przygotowanie oraz gojenie.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#c5d4ee]/60">
              {SPECIALTY_SLUGS.map((spec) => {
                const sCfg = SPECIALTY_CONFIGS[spec];
                const isActive = spec === slug;
                return (
                  <Link
                    key={spec}
                    href={`/blog/${spec}`}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      isActive ? 'strefa-cobalt-cta' : 'strefa-pearl-pill'
                    }`}
                  >
                    {sCfg.shortLabel}
                  </Link>
                );
              })}
            </div>
          </section>

          {posts.length === 0 ? (
            <div className="strefa-pearl-card rounded-[24px] p-8 text-center text-sm text-[#46536e]">
              Artykuły z zakresu {cfg.shortLabel} pojawią się wkrótce.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="strefa-pearl-card rounded-[24px] p-6 flex flex-col justify-between gap-4 transition hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#2563eb] font-semibold mb-3">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{post.date}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-[#46536e]">
                        <UserCheck className="h-3.5 w-3.5 text-[#2563eb]" /> Zespół Medyczny BM Clinic
                      </span>
                    </div>

                    <Link href={`/blog/${post.slug}`} className="block hover:text-[#1d4ed8] transition">
                      <h2 className="font-[family-name:var(--font-fraunces)] text-xl sm:text-2xl font-semibold text-[#0c1324] leading-snug">
                        {post.title}
                      </h2>
                    </Link>

                    <p className="mt-3 text-xs sm:text-sm text-[#46536e] line-clamp-3 leading-relaxed">
                      {post.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#c5d4ee]/60 flex items-center justify-between">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="strefa-cobalt-cta inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-bold"
                    >
                      <span>Przeczytaj artykuł</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
    );
  }

  const post = getBlogPost(slug);
  if (!post) notFound();

  const postSpecialty = classifyBlogPostSpecialty(post);
  const specCfg = SPECIALTY_CONFIGS[postSpecialty];
  const strefaZoneParam =
    postSpecialty === 'chirurgia-ogolna'
      ? 'chirurgia'
      : postSpecialty === 'medycyna-estetyczna'
        ? 'estetyka'
        : postSpecialty;
  const { content } = await compileMDX({
    source: post.content,
    components: { CompressionStockingDiagram },
  });

  return (
    <main className="strefa-pearl-canvas min-h-screen py-10 px-4 sm:px-6 overflow-hidden">
      <div className="mx-auto max-w-4xl space-y-6 relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <Link
            href={`/strefa-pacjenta?strefa=${strefaZoneParam}`}
            className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-semibold"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#2563eb]" />
            Wróć do Strefy Pacjenta ({specCfg.shortLabel})
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href={`/blog/${specCfg.slug}`}
              className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-semibold"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#2563eb]" />
              Artykuły: {specCfg.shortLabel}
            </Link>
            <Link
              href={`/rezerwacja/${specCfg.slug}`}
              className="bm-consultation-btn"
            >
              <span>Umów wizytę</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <article className="strefa-pearl-card rounded-[28px] space-y-6 p-6 sm:p-10">
          <div className="space-y-3 border-b border-[#c5d4ee]/65 pb-6">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#2563eb]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">
                {specCfg.label} · Strefa Pacjenta BM Clinic
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#46536e]">
                <Calendar className="h-3.5 w-3.5 text-[#2563eb]" />
                {post.date}
              </span>
            </div>
            <h1 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-[#0c1324] leading-tight">
              {post.title}
            </h1>
            {post.description && (
              <p className="text-sm sm:text-base text-[#46536e] leading-relaxed">
                {post.description}
              </p>
            )}
          </div>

          <div className="strefa-pearl-prose prose max-w-none leading-relaxed text-[#1e293b] prose-headings:text-[#0c1324] prose-strong:text-[#0c1324] prose-a:text-[#1d4ed8]">
            {content}
          </div>

          <BlogArticleTracker slug={post.slug} targetRoute={post.targetRoute} />
        </article>
      </div>
    </main>
  );
}
