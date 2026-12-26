import type { Metadata } from 'next';
import DepthSenderStudioClient from '@/components/depth/DepthSenderStudioClient';

export const metadata: Metadata = {
  title: 'Diagnostyka 3D TrueDepth',
  description:
    'Bezpośrednia integracja aplikacji iOS DepthSender TrueDepth z modułem Diagnostyki Skóry 3D i MySkinCode CDSS w BM Clinic.',
  alternates: { canonical: '/diagnostyka-3d' },
};

export default function Diagnostyka3DPage() {
  return <DepthSenderStudioClient />;
}
