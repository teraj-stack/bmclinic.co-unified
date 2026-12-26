import InteractiveSitemapClient from '@/components/sitemap/InteractiveSitemapClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Mapa Całej Strony w Segmentach — Poradnie, Zabiegi i Strefa Pacjenta',
  description:
    'Kompletna mapa działów i podstron BM Clinic Warszawa (www.bmclinic.co): proktologia, flebologia, chirurgia ogólna, medycyna estetyczna, cennik i strefa pacjenta.',
  alternates: { canonical: '/mapa-strony' },
};

export default function MapaStronyPage() {
  return <InteractiveSitemapClient />;
}
