import MedycynaEstetycznaOfflineLanding from '@/components/lp/MedycynaEstetycznaOfflineLanding';

export const metadata = {
  title: 'Medycyna Estetyczna — Od czego chcesz zacząć?',
  description:
    'Medycyna Estetyczna w BM Clinic: wybierz obszar skóry, poznaj bezpieczne zabiegi laserowe i umów konsultację w BM Clinic (dr Jan Bujok).',
  alternates: { canonical: '/lp/medycyna-estetyczna' },
};

export default function LpMedycynaEstetycznaPage() {
  return <MedycynaEstetycznaOfflineLanding />;
}
