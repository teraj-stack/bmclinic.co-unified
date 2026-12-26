import InteractiveSitemapClient from '@/components/sitemap/InteractiveSitemapClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Mapa Strony — Poradnie i Zabiegi',
  description:
    'Kompletna mapa działów BM Clinic Warszawa: proktologia, flebologia, chirurgia ogólna, medycyna estetyczna, cennik oraz strefa pacjenta.',
  alternates: { canonical: '/mapa-strony' },
};

export default function MapaStronyPage() {
  return <InteractiveSitemapClient />;
}
