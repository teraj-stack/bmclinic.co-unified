import type { MetadataRoute } from 'next';
import { getServicesCatalog } from '@/lib/servicesCatalog';
import { getAllBlogSlugs } from '@/lib/content';
import { getAllCategorySlugs } from '@/lib/categoryThemes';
import { FLEBOLOGIA_SEO_SUBPAGES } from '@/content/flebologia/flebologiaContent';
import { CHIRURGIA_PROCEDURES } from '@/lib/chirurgiaProceduresData';
import { INTERACTIVE_GUIDES } from '@/lib/interactiveGuidesData';
import { SPECIALTY_SLUGS } from '@/lib/specialtyBookingConfig';
import aestheticTechnologiesData from '@/lib/lovable/aestheticTechnologies.json';

const BASE_URL = (process.env.NEXT_PUBLIC_BASE_URL ?? 'https://www.bmclinic.co').replace(/\/+$/, '');

const CANONICAL_HUB_EXCLUDED_CATEGORIES = new Set([
  'medycyna-estetyczna',
  'proktologia',
  'zylaki-naczynka',
]);

const WSKAZANIA_SLUGS = [
  'przebarwienia-warszawa',
  'naczynka-rumien-warszawa',
  'wiotkosc-owalu-twarzy-warszawa',
  'blizny-potradzikowe-warszawa',
  'rozstepy-warszawa',
  'tradzik-warszawa',
  'wypadanie-wlosow-warszawa',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let services: { slug: string; categorySlug: string }[] = [];
  try {
    const catalog = await getServicesCatalog();
    services = catalog.map((s) => ({ slug: s.slug, categorySlug: s.categorySlug }));
  } catch {
    services = [];
  }

  const blogSlugs = getAllBlogSlugs();
  const categories = getAllCategorySlugs().filter(
    (slug) => !CANONICAL_HUB_EXCLUDED_CATEGORIES.has(slug)
  );
  const technologySlugs = (aestheticTechnologiesData as Array<{ slug: string }>)
    .map((item) => item.slug)
    .filter(Boolean);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/proktologia`, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${BASE_URL}/proktologia/objawy`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/proktologia/dla-kierowcow`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/proktologia/dziennik-objawow`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE_URL}/proktologia/pilne-objawy`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/flebologia`, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${BASE_URL}/flebologia/objawy`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/flebologia/wynik-usg-doppler`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/uslugi/chirurgia-ogolna`, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${BASE_URL}/medycyna-estetyczna`, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${BASE_URL}/rozwiazania`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/bmclinics-ai`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/renasculpt`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/wskazania`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/technologie`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/diagnostyka-skory-warszawa`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/diagnostyka-3d`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE_URL}/bezpieczenstwo-zabiegow-laserowych`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE_URL}/rezerwacja`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/e-wizyty`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/cennik`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/lekarze`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/lekarze/jan-bujok`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/strefa-pacjenta`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/dokumenty-przed-zabiegiem`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/konsultacja`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/prowadzenie-gojenia`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE_URL}/lp/proktologia`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/lp/flebologia`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/lp/chirurgia-ogolna`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/lp/medycyna-estetyczna`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/blog`, changeFrequency: 'weekly', priority: 0.75 },
    { url: `${BASE_URL}/faq`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/kontakt`, changeFrequency: 'monthly', priority: 0.65 },
    { url: `${BASE_URL}/polityka-prywatnosci`, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${BASE_URL}/regulamin`, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const wskazaniaRoutes: MetadataRoute.Sitemap = WSKAZANIA_SLUGS.map((slug) => ({
    url: `${BASE_URL}/wskazania/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const technologieRoutes: MetadataRoute.Sitemap = technologySlugs.map((slug) => ({
    url: `${BASE_URL}/technologie/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const specialtySubRoutes: MetadataRoute.Sitemap = SPECIALTY_SLUGS.flatMap((slug) => [
    { url: `${BASE_URL}/blog/${slug}`, changeFrequency: 'weekly' as const, priority: 0.75 },
    { url: `${BASE_URL}/rezerwacja/${slug}`, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${BASE_URL}/prowadzenie-gojenia/${slug}`, changeFrequency: 'monthly' as const, priority: 0.7 },
  ]);

  const chirurgiaRoutes: MetadataRoute.Sitemap = CHIRURGIA_PROCEDURES.map((proc) => ({
    url: `${BASE_URL}/chirurgia/${proc.slug}`,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const guideRoutes: MetadataRoute.Sitemap = INTERACTIVE_GUIDES.map((guide) => ({
    url: `${BASE_URL}/przewodniki/${guide.slug}`,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((slug) => ({
    url: `${BASE_URL}/uslugi/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${BASE_URL}/uslugi/${s.categorySlug}/${s.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogSlugs.map((slug) => ({
    url: `${BASE_URL}/blog/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.65,
  }));

  const flebologiaRoutes: MetadataRoute.Sitemap = Object.keys(FLEBOLOGIA_SEO_SUBPAGES).map((slug) => ({
    url: `${BASE_URL}/flebologia/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const deduped = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const entry of [
    ...staticRoutes,
    ...wskazaniaRoutes,
    ...technologieRoutes,
    ...specialtySubRoutes,
    ...flebologiaRoutes,
    ...chirurgiaRoutes,
    ...guideRoutes,
    ...categoryRoutes,
    ...serviceRoutes,
    ...blogRoutes,
  ]) {
    if (!deduped.has(entry.url)) {
      deduped.set(entry.url, entry);
    }
  }

  return Array.from(deduped.values());
}
