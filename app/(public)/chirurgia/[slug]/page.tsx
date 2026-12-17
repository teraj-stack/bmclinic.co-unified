import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { compileMDX } from 'next-mdx-remote/rsc';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { getBlogPost } from '@/lib/content';
import {
  CHIRURGIA_PROCEDURES,
  getChirurgiaProcedureBySlug,
} from '@/lib/chirurgiaProceduresData';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CHIRURGIA_PROCEDURES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getChirurgiaProcedureBySlug(slug);
  if (!item) {
    return { title: 'Chirurgia ogólna | BM Clinic' };
  }
  return {
    title: `${item.title} — Chirurgia ogólna | BM Clinic Warszawa`,
    description: item.clinicalDetail,
    alternates: { canonical: `/chirurgia/${item.slug}` },
  };
}

export default async function ChirurgiaProcedureSubpage({ params }: PageProps) {
  const { slug } = await params;
  const item = getChirurgiaProcedureBySlug(slug);
  if (!item) notFound();

  const otherProcedures = CHIRURGIA_PROCEDURES.filter((p) => p.slug !== item.slug);

  const compiledArticles = (
    await Promise.all(
      item.articleSlugs.map(async (articleSlug) => {
        const post = getBlogPost(articleSlug);
        if (!post) return null;
        const { content } = await compileMDX({ source: post.content });
        return { post, content };
      })
    )
  ).filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  return (
    <div className="min-h-screen bg-transparent text-[#161538]">
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 space-y-8">
        {/* Nawigacja powrotna do głównej podstrony Chirurgii Ogólnej */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/uslugi/chirurgia-ogolna#zabiegi-chirurgiczne"
            className="inline-flex items-center gap-2 rounded-full border border-[#dce0ee] bg-white/95 px-4 py-2 text-xs sm:text-sm font-semibold text-[#161538] shadow-sm hover:border-[#aeb5cd] transition"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Powrót do Chirurgii Ogólnej</span>
          </Link>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#52567a]">
            CHIRURGIA OGÓLNA · BM CLINIC WARSZAWA
          </span>
        </div>

        {/* WYSTANDARYZOWANY ELEMENT ZABIEGOWY (1:1 DLA WSZYSTKICH 6 PODSTRON) */}
        <section
          aria-label={item.title}
          className="rounded-[28px] border border-white bg-white/95 backdrop-blur-md p-6 sm:p-10 shadow-[0_18px_44px_-12px_rgba(24,22,58,0.10)]"
        >
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block rounded-full border border-[#e0e4f0] bg-[#f6f7fc] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#4e5275]">
                Wybrany zabieg · {item.code}
              </span>
              <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-tight text-[#161538]">
                {item.title}
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-[#343654]">
                {item.clinicalDetail}
              </p>
              <div className="grid gap-3 pt-1 sm:grid-cols-2 text-xs sm:text-sm text-[#464866]">
                <div className="rounded-2xl border border-[#e8eaf3] bg-[#fafbfe] p-4">
                  <strong className="block text-[#52567a] mb-1">Znieczulenie i czas:</strong>
                  {item.anesthesiaAndTime}
                </div>
                <div className="rounded-2xl border border-[#e8eaf3] bg-[#fafbfe] p-4">
                  <strong className="block text-[#52567a] mb-1">Po zabiegu:</strong>
                  {item.aftercareNote}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                href="/rezerwacja/chirurgia-ogolna"
                className="bm-consultation-btn"
              >
                <span>Umów wizytę</span>
                <span aria-hidden="true">↗</span>
              </Link>
              {compiledArticles.length > 0 && (
                <a
                  href="#pelny-opis"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#c5cade] bg-[#f4f6fc] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#161538] hover:border-[#9fa7c5] hover:bg-[#eaedf7] transition"
                >
                  <BookOpen className="h-4 w-4 text-[#4e5275]" />
                  <span>Czytaj pełny opis poniżej</span>
                </a>
              )}
              <Link
                href={item.serviceHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#dce0ee] bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#161538] hover:border-[#aeb5cd] hover:bg-[#f7f8fc] transition"
              >
                <span>Szczegóły zabiegu i cena →</span>
              </Link>
              <Link
                href={item.calmHealHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#dce0ee] bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#161538] hover:border-[#7c6b60] transition"
              >
                <span>Aplikacja Bezpieczne gojenie →</span>
              </Link>
            </div>
          </div>
        </section>

        {/* PEŁNY, ZREDAGOWANY OPIS ZABIEGU (ZE STREFY PACJENTA / BLOG) */}
        {compiledArticles.length > 0 && (
          <section id="pelny-opis" className="space-y-6">
            {compiledArticles.map(({ post, content }) => (
              <article
                key={post.slug}
                className="rounded-[28px] border border-white bg-white/95 backdrop-blur-md p-6 sm:p-10 shadow-[0_18px_44px_-12px_rgba(24,22,58,0.08)] space-y-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#e5e8f3] pb-5">
                  <div className="space-y-2 max-w-3xl">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef1f8] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#4e5275]">
                      <BookOpen className="h-3.5 w-3.5" />
                      Aktualny opis · Strefa Pacjenta BM Clinic
                    </span>
                    <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold leading-tight text-[#161538]">
                      {post.title}
                    </h2>
                    {post.description && (
                      <p className="text-sm sm:text-base leading-relaxed text-[#464866]">
                        {post.description}
                      </p>
                    )}
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#d4d9e8] bg-white px-4 py-2 text-xs font-semibold text-[#161538] shadow-sm transition hover:border-[#9fa7c5] hover:bg-[#f7f8fc]"
                  >
                    <span>Otwórz w Strefie Pacjenta</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="prose max-w-none leading-relaxed text-[#242642] prose-headings:font-[family-name:var(--font-fraunces)] prose-headings:text-[#161538] prose-strong:text-[#161538] prose-a:text-[#3730a3] prose-li:marker:text-[#4e5275]">
                  {content}
                </div>
              </article>
            ))}
          </section>
        )}

        {/* POZOSTAŁE PODSTRONY CHIRURGII OGÓLNEJ */}
        <section className="space-y-4 pt-2">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#52567a]">
            Pozostałe obszary Chirurgii Ogólnej
          </p>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {otherProcedures.map((proc) => (
              <Link
                key={proc.slug}
                href={`/chirurgia/${proc.slug}`}
                className="group rounded-2xl border border-white bg-white/90 backdrop-blur-md p-4 sm:p-5 flex items-center justify-between gap-3 shadow-[0_10px_28px_-10px_rgba(24,22,58,0.08)] hover:-translate-y-0.5 hover:border-[#c5cade] transition"
              >
                <div className="space-y-1">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#6d7192]">
                    {proc.code}
                  </span>
                  <span className="block text-sm sm:text-base font-bold text-[#161538] leading-snug">
                    {proc.title}
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#52567a] transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
