import type { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';
import { getAllBlogSlugs } from '@/lib/content';
import { getAllCategorySlugs } from '@/lib/categoryThemes';
import { FLEBOLOGIA_SEO_SUBPAGES } from '@/content/flebologia/flebologiaContent';

const BASE_URL = (process.env.NEXT_PUBLIC_BASE_URL ?? 'https://www.bmclinic.co').replace(/\/+$/, '');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let services: { slug: string; categorySlug: string }[] = [];
  try {
    services = await prisma.service.findMany({ select: { slug: true, categorySlug: true } });
  } catch {
    services = [];
  }

  const blogSlugs = getAllBlogSlugs();
  const categories = getAllCategorySlugs();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/proktologia`, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${BASE_URL}/proktologia/dla-kierowcow`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/chirurgia`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/medycyna-estetyczna`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/rezerwacja`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/e-wizyty`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/cennik`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/lekarze`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/strefa-pacjenta`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/sklep`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/konsultacja`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/wskazania`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE_URL}/technologie`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE_URL}/diagnostyka-skory-warszawa`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE_URL}/bezpieczenstwo-zabiegow-laserowych`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/akceleracja-gojenia`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/prowadzenie-gojenia`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/lp/proktologia`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/lp/flebologia`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/lp/chirurgia-ogolna`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/lp/medycyna-estetyczna`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/blog`, changeFrequency: 'weekly', priority: 0.75 },
    { url: `${BASE_URL}/wiedza`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE_URL}/faq`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/kontakt`, changeFrequency: 'monthly', priority: 0.65 },
    { url: `${BASE_URL}/relaks`, changeFrequency: 'monthly', priority: 0.55 },
    { url: `${BASE_URL}/polityka-prywatnosci`, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${BASE_URL}/polityka`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/regulamin`, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((slug) => ({
    url: `${BASE_URL}/uslugi/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${BASE_URL}/uslugi/${s.categorySlug}/${s.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogSlugs.map((slug) => ({
    url: `${BASE_URL}/blog/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.5,
  }));

  const flebologiaRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/flebologia`, changeFrequency: 'weekly', priority: 0.9 },
    ...Object.keys(FLEBOLOGIA_SEO_SUBPAGES).map((slug) => ({
      url: `${BASE_URL}/flebologia/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];

  return [...staticRoutes, ...flebologiaRoutes, ...categoryRoutes, ...serviceRoutes, ...blogRoutes];
}
