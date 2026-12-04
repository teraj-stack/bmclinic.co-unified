import Link from 'next/link';
import { getAllBlogSlugs, getBlogPost } from '@/lib/content';
import { BookOpen, Calendar, ArrowLeft, ArrowRight, UserCheck } from 'lucide-react';

export const metadata = {
  title: 'Artykuły i Blog Medyczny · Strefa Pacjenta | BM Clinic',
  description:
    'Praktyczne artykuły o chirurgii ambulatoryjnej, proktologii, flebologii i przygotowaniu do zabiegów pisane przez specjalistów BM Clinic.',
};

export default function BlogListPage() {
  const posts = getAllBlogSlugs()
    .map((slug) => getBlogPost(slug))
    .filter((p): p is NonNullable<typeof p> => p !== null);

  return (
    <main className="strefa-pearl-canvas min-h-screen py-10 px-4 sm:px-6 overflow-hidden">
      <div className="mx-auto max-w-5xl space-y-8 relative z-10">
        {/* Banner Header matching Strefa Pacjenta Pearl-Ice + Cobalt */}
        <section className="strefa-pearl-card rounded-[28px] p-7 sm:p-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="strefa-pearl-emblem flex h-12 w-12 items-center justify-center rounded-2xl">
                <BookOpen className="h-5 w-5 text-[#2563eb]" />
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50/90 border border-blue-200/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">
                Strefa Pacjenta · Baza Wiedzy &amp; Artykuły Medyczne
              </span>
            </div>
            <Link
              href="/strefa-pacjenta"
              className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-semibold"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#2563eb]" />
              Wróć do 4 stref Strefy Pacjenta
            </Link>
          </div>

          <div className="max-w-3xl space-y-2.5">
            <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-semibold text-[#0c1324] leading-tight">
              Artykuły i Porady Lekarskie BM Clinic
            </h1>
            <p className="text-sm sm:text-base text-[#46536e] leading-relaxed">
              Spójne kompendia dla pacjentów przygotowane w jednolitym standardzie Strefy Pacjenta: przygotowanie do zabiegów, znieczulenie oraz rekonwalescencja.
            </p>
          </div>
        </section>

        {/* Blog Post List */}
        {posts.length === 0 ? (
          <div className="strefa-pearl-card rounded-[24px] p-8 text-center text-sm text-[#46536e]">
            Artykuły pojawią się wkrótce.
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
