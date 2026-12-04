import SocialIconsShowcaseClient from '@/components/social/SocialIconsShowcaseClient';

export const metadata = {
  title: 'Ikony Aplikacji i Kanałów (8 Wariantów)',
  description:
    '8 luksusowych wariantów ikon dla TikToka, Instagrama, Facebooka, Pinteresta, YouTube, WhatsAppa, telefonu, poczty i Asystenta AI BM Clinic.',
};

export default function IkonySpolecznosciowePage() {
  return (
    <main className="min-h-screen bg-[#0c0d10] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SocialIconsShowcaseClient />
      </div>
    </main>
  );
}
