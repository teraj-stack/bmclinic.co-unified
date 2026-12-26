import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CategoryBackground from '@/components/theme/CategoryBackground';
import CategorySubthemeShell from '@/components/theme/CategorySubthemeShell';
import { CATEGORY_THEMES } from '@/lib/categoryThemes';

interface Props {
  children: React.ReactNode;
  params: Promise<{ kategoria: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategoria } = await params;
  const theme = CATEGORY_THEMES[kategoria];
  if (!theme) return {};

  return {
    title: `${theme.label}`,
    description: theme.seoSummary,
    alternates: {
      canonical: `/uslugi/${kategoria}`,
    },
    openGraph: {
      title: `${theme.label}`,
      description: theme.seoSummary,
    },
  };
}

export default async function KategoriaLayout({ children, params }: Props) {
  const { kategoria } = await params;
  const theme = CATEGORY_THEMES[kategoria];
  if (!theme) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalSpecialty',
    name: theme.label,
    description: theme.seoSummary,
  };

  return (
    <CategorySubthemeShell slug={theme.slug} subthemes={theme.subthemes}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CategoryBackground motionStyle={theme.motionStyle} />
      <main className="relative z-10 px-4 py-8">{children}</main>
    </CategorySubthemeShell>
  );
}
