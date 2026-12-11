import Link from 'next/link';
import { notFound } from 'next/navigation';
import { compileMDX } from 'next-mdx-remote/rsc';
import { getBlogPost, getAllBlogSlugs } from '@/lib/content';
import { ArrowLeft, BookOpen, Calendar } from 'lucide-react';
import { BlogArticleTracker } from '@/components/blog/BlogArticleTracker';

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return { title: `${post.title} · BM Clinic`, description: post.description };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const { content } = await compileMDX({ source: post.content });
  const isProktologia =
    slug.toLowerCase().startsWith('proktologia') ||
    /proktologi|hemoroid|szczelin|przetok|zaparc|jelit/i.test(`${post.slug} ${post.title}`);

  if (isProktologia) {
    return (
      <main className="relative z-[2] min-h-screen bg-transparent py-10 px-4 sm:px-6 text-[#e6f3f4]">
        <style>{`
          .prok-silk-prose {
            color: #d8eef0;
            font-size: 1.03rem;
            line-height: 1.8;
          }
          .prok-silk-prose h1,
          .prok-silk-prose h2,
          .prok-silk-prose h3,
          .prok-silk-prose h4 {
            color: #ffffff;
            font-weight: 600;
            margin-top: 2rem;
            margin-bottom: 0.75rem;
            line-height: 1.28;
          }
          .prok-silk-prose h2 { font-size: 1.55rem; border-bottom: 1px solid rgba(188,226,229,0.16); padding-bottom: 0.45rem; }
          .prok-silk-prose h3 { font-size: 1.25rem; color: #cdecef; }
          .prok-silk-prose p { color: #d8eef0; margin-top: 0.9rem; margin-bottom: 0.9rem; }
          .prok-silk-prose strong, .prok-silk-prose b { color: #ffffff; font-weight: 700; }
          .prok-silk-prose a { color: #9de2e6; text-decoration: underline; text-underline-offset: 3px; }
          .prok-silk-prose a:hover { color: #ffffff; }
          .prok-silk-prose ul, .prok-silk-prose ol { color: #d8eef0; padding-left: 1.4rem; margin: 1rem 0; }
          .prok-silk-prose li { margin: 0.45rem 0; }
          .prok-silk-prose li::marker { color: #9fd8dc; }
          .prok-silk-prose blockquote {
            border-left: 3px solid rgba(188, 226, 229, 0.45);
            background: rgba(9, 36, 44, 0.55);
            padding: 0.9rem 1.2rem;
            border-radius: 0 14px 14px 0;
            color: #e2f4f5;
            margin: 1.25rem 0;
          }
          .prok-silk-prose hr { border-color: rgba(188, 226, 229, 0.18); margin: 1.75rem 0; }
          .prok-silk-prose table { width: 100%; border-collapse: collapse; margin: 1.25rem 0; }
          .prok-silk-prose th, .prok-silk-prose td {
            border: 1px solid rgba(188, 226, 229, 0.2);
            padding: 0.65rem 0.85rem;
            color: #d8eef0;
            text-align: left;
          }
          .prok-silk-prose th { background: rgba(23, 75, 87, 0.6); color: #ffffff; }
        `}</style>

        <div className="mx-auto max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/proktologia"
              className="inline-flex items-center gap-2 rounded-full border border-[#cdecef]/35 bg-gradient-to-b from-[#2b6b78]/85 to-[#164450]/95 px-5 py-2.5 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_10px_22px_-6px_rgba(3,14,18,0.7)] transition hover:brightness-110"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#bfe4e7]" />
              Wróć do Poradni Proktologicznej
            </Link>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/rezerwacja?serviceId=srv-konsultacja-proktologiczna"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#cdecef]/45 bg-gradient-to-b from-[#337a89]/90 to-[#1a505e]/95 px-5 py-2.5 text-xs font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_10px_22px_-6px_rgba(3,14,18,0.7)] transition hover:brightness-110"
              >
                <Calendar className="h-3.5 w-3.5" />
                Umów konsultację
              </Link>
              <Link
                href="/proktologia#artykuly"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#bce2e5]/30 bg-white/8 px-4 py-2.5 text-xs font-semibold text-[#e2f3f4] backdrop-blur-md transition hover:bg-white/14"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#bfe4e7]" />
                Artykuły proktologiczne
              </Link>
            </div>
          </div>

          <article className="rounded-[28px] border border-[#bce2e5]/25 bg-gradient-to-br from-[#194c58]/70 via-[#113943]/85 to-[#0b2830]/95 p-6 sm:p-10 space-y-6 backdrop-blur-xl shadow-[0_22px_50px_-16px_rgba(3,14,18,0.72),inset_0_1px_0_rgba(255,255,255,0.16)]">
            <div className="space-y-3 border-b border-[#bce2e5]/20 pb-6">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#bce2e5]/35 bg-white/10 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#d5eef0]">
                  Poradnia Proktologiczna · BM Clinic
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#a9d5d9]">
                  <Calendar className="h-3.5 w-3.5 text-[#bfe4e7]" />
                  {post.date}
                </span>
              </div>
              <h1 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-white leading-tight">
                {post.title}
              </h1>
              {post.description && (
                <p className="text-sm sm:text-base text-[#c4e2e5] leading-relaxed">
                  {post.description}
                </p>
              )}
            </div>

            <div className="prok-silk-prose max-w-none">
              {content}
            </div>

            <BlogArticleTracker slug={post.slug} targetRoute={post.targetRoute} />
          </article>
        </div>
      </main>
    );
  }

  const isFlebologia =
    !isProktologia &&
    /flebo|zylak|naczyn|nog|doppler|pajacz|opuchn/i.test(`${post.slug} ${post.title}`);

  if (isFlebologia) {
    return (
      <main className="relative z-[2] min-h-screen bg-transparent py-10 px-4 sm:px-6 text-[#f0efff]">
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/flebologia"
              className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-[#1f225a]/70 px-5 py-2.5 text-xs font-semibold text-white shadow-sm backdrop-blur-md transition hover:bg-[#2a2e72]/85"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#c4b5fd]" />
              Wróć do Poradni Flebologicznej
            </Link>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/rezerwacja?serviceId=srv-konsultacja-flebologiczna"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#ebe4ff]/85 bg-gradient-to-b from-[#8f68ee] via-[#4a1ca6] to-[#260a5c] px-5 py-2.5 text-xs font-bold text-white shadow-[inset_0_2px_2px_rgba(255,255,255,0.65),0_10px_22px_-6px_rgba(52,20,128,0.55)] transition hover:brightness-108"
              >
                <Calendar className="h-3.5 w-3.5" />
                Umów konsultację
              </Link>
              <Link
                href="/flebologia#artykuly"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-[#1f225a]/65 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-[#2a2e72]/85"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#c4b5fd]" />
                Artykuły flebologiczne
              </Link>
            </div>
          </div>

          <article className="rounded-[28px] border border-white/30 bg-gradient-to-br from-[#2a2f72]/72 via-[#1d2054]/85 to-[#141740]/92 p-6 sm:p-10 space-y-6 backdrop-blur-xl shadow-[inset_0_1.5px_0_rgba(255,255,255,0.22),0_22px_50px_-16px_rgba(6,8,28,0.7)]">
            <div className="space-y-3 border-b border-white/15 pb-6">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c4b5fd]/35 bg-[#8b5cf6]/20 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#e4dcff]">
                  Poradnia Flebologiczna · BM Clinic
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#c8c4f4]">
                  <Calendar className="h-3.5 w-3.5 text-[#c4b5fd]" />
                  {post.date}
                </span>
              </div>
              <h1 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-semibold text-white leading-tight">
                {post.title}
              </h1>
              {post.description && (
                <p className="text-sm sm:text-base text-[#dcd9ff] leading-relaxed">
                  {post.description}
                </p>
              )}
            </div>

            <div className="prose prose-invert max-w-none leading-relaxed text-[#e6e4ff] prose-headings:text-white prose-strong:text-white prose-a:text-[#c4b5fd]">
              {content}
            </div>

            <BlogArticleTracker slug={post.slug} targetRoute={post.targetRoute} />
          </article>
        </div>
      </main>
    );
  }

  return (
    <main className="strefa-pearl-canvas min-h-screen py-10 px-4 sm:px-6 overflow-hidden">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/strefa-pacjenta"
            className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-semibold"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#2563eb]" />
            Wróć do Strefy Pacjenta
          </Link>
          <Link
            href="/blog"
            className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-semibold"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#2563eb]" />
            Wszystkie artykuły
          </Link>
        </div>

        <article className="strefa-pearl-card rounded-[28px] space-y-6 p-6 sm:p-10">
          <div className="space-y-3 border-b border-[#c5d4ee]/65 pb-6">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#2563eb]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">
                Artykuł · Strefa Pacjenta BM Clinic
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

          <div className="strefa-pearl-prose prose max-w-none leading-relaxed">
            {content}
          </div>

          <BlogArticleTracker slug={post.slug} targetRoute={post.targetRoute} />
        </article>
      </div>
    </main>
  );
}
