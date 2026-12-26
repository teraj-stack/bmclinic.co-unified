import SocialIconsGalleryV3Client from '@/components/social/SocialIconsGalleryV3Client';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Ikony Aplikacji i Kanałów (10 Wariantów · 120 Ikon)',
  description:
    '10 luksusowych wariantów ikon (w tym Rubin Jubilerski & Pavé Brylantów, Kremowa Perła & Brylanty oraz Antigravity, Google AI Studio i Google Cloud).',
  alternates: { canonical: '/ikony' },
  robots: { index: false, follow: false },
};

export default function IkonySpolecznosciowePage() {
  return (
    <main className="min-h-screen bg-[#0c0d10] px-4 py-12 sm:px-6">
      <script
        dangerouslySetInnerHTML={{
          __html: `try{if('serviceWorker'in navigator){navigator.serviceWorker.getRegistrations().then(function(r){r.forEach(function(x){x.unregister();});});}if('caches'in window){caches.keys().then(function(k){k.forEach(function(n){caches.delete(n);});});}}catch(e){}`,
        }}
      />
      <div className="mx-auto max-w-6xl">
        <SocialIconsGalleryV3Client />
      </div>
    </main>
  );
}
