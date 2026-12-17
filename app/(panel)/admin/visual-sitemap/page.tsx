import type { Metadata } from 'next';
import VisualSitemapCanvas from '@/components/admin/VisualSitemapCanvas';

export const metadata: Metadata = {
  title: 'Mapa ekranów UI / Visual Sitemap — Panel Admina | BM Clinic',
  description:
    'Interaktywne płótno projektowe w stylu Figmy prezentujące pełnostronicowe makiety High-Fidelity wszystkich 12 ekranów serwisu bmclinic.co.',
};

export default function AdminVisualSitemapPage() {
  return <VisualSitemapCanvas />;
}
