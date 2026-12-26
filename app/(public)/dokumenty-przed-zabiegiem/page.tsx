import PreOpDocumentPortalClient from '@/components/pacjent/PreOpDocumentPortalClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Dokumenty i Ankieta Przed Zabiegiem',
  description:
    'Szybkie uzupełnienie ankiety zdrowotnej online oraz pobranie dedykowanej świadomej zgody przed zabiegiem w BM Clinic.',
  alternates: { canonical: '/dokumenty-przed-zabiegiem' },
};

export default async function DokumentyPrzedZabiegiemPage({
  searchParams,
}: {
  searchParams: Promise<{ kod?: string; sekcja?: string }>;
}) {
  const sp = await searchParams;
  return (
    <PreOpDocumentPortalClient
      initialCode={sp.kod || 'P03'}
      initialSection={sp.sekcja || 'ankieta'}
    />
  );
}
