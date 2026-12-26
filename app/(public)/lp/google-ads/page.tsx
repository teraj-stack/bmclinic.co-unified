import AdminGoogleAdsPage from '@/app/(panel)/admin/google-ads/page';

export const metadata = {
  title: 'Konfiguracja i Audyt Google Ads — 4 Specjalizacje',
  description: 'Wewnętrzny podgląd konfiguracji i struktury kampanii Google Ads dla 4 specjalizacji BM Clinic.',
  alternates: { canonical: '/lp/google-ads' },
  robots: { index: false, follow: false },
};

export default function PublicLpGoogleAdsPreviewPage() {
  return <AdminGoogleAdsPage />;
}
