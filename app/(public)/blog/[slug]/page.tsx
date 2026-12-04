import Link from 'next/link';
import { notFound } from 'next/navigation';
import { compileMDX } from 'next-mdx-remote/rsc';
import { getBlogPost, getAllBlogSlugs } from '@/lib/content';
import { ArrowLeft, ArrowRight, BookOpen, Calendar } from 'lucide-react';

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return { title: `${post.title} | Strefa Pacjenta BM Clinic`, description: post.description };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const { content } = await compileMDX({ source: post.content });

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

          <div className="strefa-pearl-subcard rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3 mt-6">
            <div className="text-xs sm:text-sm text-[#334155]">
              Potrzebujesz indywidualnej konsultacji przed zabiegiem?
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/strefa-pacjenta" className="strefa-pearl-pill rounded-[15px] px-4 py-2 text-xs font-semibold">
                Checklisty &amp; Materiały PDF
              </Link>
              <Link
                href="/rezerwacja"
                className="strefa-cobalt-cta inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-bold"
              >
                Umów wizytę
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
