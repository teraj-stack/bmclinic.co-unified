import type { Metadata } from 'next';
import FlebologiaPlatformClient from '@/components/patient-flow/FlebologiaPlatformClient';
import { FLEBO_MEDICAL_METADATA } from '@/content/flebologia/flebologiaContent';

export const metadata: Metadata = {
  title: 'Flebologia — W czym możemy pomóc? Przewodnik objawów i diagnostyki żył | BM Clinic',
  description:
    'Mobilny przewodnik pacjenta flebologicznego BM Clinic: 6 obszarów wejścia (pajączki, żylaki, ciężkość, obrzęki, ból, obawa przed zakrzepicą), mapa kończyn, priorytet bezpieczeństwa i przygotowanie do konsultacji.',
  alternates: {
    canonical: '/flebologia',
  },
};

export default function FlebologiaMainPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: 'BM Clinic — Flebologia: Przewodnik objawów, diagnostyki USG Doppler i procedur',
    url: 'https://bmclinic.net/flebologia',
    inLanguage: 'pl-PL',
    dateModified: FLEBO_MEDICAL_METADATA.reviewDate,
    specialty: 'Phlebology',
    author: {
      '@type': 'Person',
      name: FLEBO_MEDICAL_METADATA.authorName,
      jobTitle: FLEBO_MEDICAL_METADATA.authorQualifications,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FlebologiaPlatformClient />
    </>
  );
}
