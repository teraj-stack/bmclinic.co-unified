import SpecialtyLandingShell from '@/components/lp/SpecialtyLandingShell';
import ProktologiaSymptomExperience from '@/components/proktologia/ProktologiaSymptomExperience';

export const metadata = {
  title: 'Landing Page: Proktologia | BM Clinic Warszawa',
  description:
    'Wejściowy Landing Page Proktologii BM Clinic — dyskretna ścieżka objawowa (krwawienie, ból, świąd, pieczenie, guzek, wyciek) i techniki laserowe LHP / FiLaC.',
};

export default function LpProktologiaPage() {
  return (
    <SpecialtyLandingShell
      indexLabel="Landing Page 04 / Proktologia"
      specialtyName="Proktologia"
      headline="Co Cię niepokoi? Dyskretna proktologia krok po kroku."
      lead="Zacznij od jednego z 6 najczęstszych objawów, poznaj spokojny przebieg wizyty bez pośpiechu oraz nowoczesne techniki laserowe (LHP, FiLaC, SiLaC)."
      accentGradient="from-[#052328] via-[#04171d] to-[#030f14]"
      accentBorder="border-teal-400/45"
      accentBadge="border-cyan-300/45 bg-cyan-400/15 text-cyan-200"
      fullSubpageHref="/uslugi/proktologia"
      fullSubpageLabel="Pełna podstrona: Proktologia"
      extraPortalHref="/mcml/leczenie/proktologia"
      extraPortalLabel="Baza MCML: LHP, FiLaC, Hemoroidy"
      serviceQuery="Konsultacja proktologiczna"
      highlights={[
        {
          badge: '01 · 6 objawów',
          title: 'Krwawienie, Ból, Świąd, Pieczenie, Guzek, Wyciek',
          desc: 'Interaktywne przyciski pozwalają nazwać problem przed wejściem do gabinetu — bez wstydu i zgadywania.',
        },
        {
          badge: '02 · Komfort wizyty',
          title: 'Przebieg wizyty krok po kroku',
          desc: 'Najpierw spokojna rozmowa, dopiero później delikatne badanie w znieczuleniu miejscowym i omówienie dalszego planu.',
        },
        {
          badge: '03 · Laser & małoinwazyjnie',
          title: 'Techniki LHP, FiLaC oraz SiLaC',
          desc: 'Dobór metod ambulatoryjnych nastawionych na ochronę funkcji zwieraczy i szybki powrót do codzienności.',
        },
      ]}
    >
      <ProktologiaSymptomExperience />
    </SpecialtyLandingShell>
  );
}
