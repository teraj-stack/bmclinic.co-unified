import SpecialtyLandingShell from '@/components/lp/SpecialtyLandingShell';

export const metadata = {
  title: 'Landing Page: Medycyna Estetyczna | BM Clinic Warszawa',
  description:
    'Wejściowy Landing Page Medycyny Estetycznej BM Clinic — diagnostyka skóry, RF mikroigłowa, laser tulowy i zimna plazma → Sky Lobby → pełna oferta estetyczna.',
};

export default function LpMedycynaEstetycznaPage() {
  return (
    <SpecialtyLandingShell
      indexLabel="Landing Page 01 / Medycyna Estetyczna"
      specialtyName="Medycyna Estetyczna"
      headline="Precyzyjna diagnostyka skóry i nowoczesne technologie laserowe."
      lead="Lekka strona wejściowa dla pacjentów szukających medycyny estetycznej w Warszawie. Stąd przejdziesz bezpośrednio do głównego Sky Lobby kliniki lub pełnego katalogu 12 technologii na BMClinics.ai."
      accentGradient="from-[#1e1710] via-[#13100d] to-[#0a0f12]"
      accentBorder="border-amber-400/35"
      accentBadge="border-amber-300/40 bg-amber-400/15 text-amber-200"
      fullSubpageHref="/medycyna-estetyczna"
      fullSubpageLabel="Pełna podstrona: Medycyna Estetyczna"
      extraPortalHref="/bmclinics-ai"
      extraPortalLabel="BMClinics.ai (56 widoków)"
      serviceQuery="Medycyna estetyczna — konsultacja i diagnostyka skóry"
      highlights={[
        {
          badge: '01 · Diagnostyka',
          title: 'Obrazowanie wielospektralne skóry',
          desc: 'Ocena przebarwień, naczynek, porów, elastyczności i struktury skóry przed wyborem jakichkolwiek procedur.',
        },
        {
          badge: '02 · Technologie',
          title: '12 platform laserowych i RF',
          desc: 'Virtue RF, PicoKing, HIFU, laser tulowy 1927 nm, CO₂, IPL BM14, AlexPulse oraz zimna plazma.',
        },
        {
          badge: '03 · Ścieżka LP',
          title: 'Gotowe miejsce na docelowy Landing HTML',
          desc: 'Sekcja przygotowana na podpięcie i optymalizację finalnego pliku Landing Page Medycyny Estetycznej bez nadmiarowych danych.',
        },
      ]}
    />
  );
}
