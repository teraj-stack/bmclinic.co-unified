import SpecialtyLandingShell from '@/components/lp/SpecialtyLandingShell';

export const metadata = {
  title: 'Landing Page: Żylaki i Naczynka (Flebologia) | BM Clinic Warszawa',
  description:
    'Wejściowy Landing Page Flebologii BM Clinic — USG Doppler żył, laserowe zamykanie żylaków EVLT, CLaCS i skleroterapia pajączków.',
};

export default function LpZylakiNaczynkaPage() {
  return (
    <SpecialtyLandingShell
      indexLabel="Landing Page 03 / Żylaki i Naczynka"
      specialtyName="Żylaki i Naczynka · Flebologia"
      headline="Lżejsze nogi. Od precyzyjnego USG Doppler do małoinwazyjnych metod."
      lead="Ciężkość nóg, pajączki naczyniowe, obrzęki kostek czy żylaki wymagają najpierw dokładnej mapy wydolności żylnej, a potem doboru terapii bez zbędnej hospitalizacji."
      accentGradient="from-[#0e1526] via-[#0c1220] to-[#070d12]"
      accentBorder="border-indigo-400/35"
      accentBadge="border-indigo-300/40 bg-indigo-400/15 text-indigo-200"
      fullSubpageHref="/uslugi/zylaki-naczynka"
      fullSubpageLabel="Pełna podstrona: Żylaki i Naczynka"
      extraPortalHref="/mcml/leczenie/flebologia"
      extraPortalLabel="Baza MCML: Flebologia (EVLT, CLaCS)"
      serviceQuery="Flebologia — konsultacja z USG Doppler"
      highlights={[
        {
          badge: '01 · Diagnostyka',
          title: 'USG Doppler naczyń kończyn dolnych',
          desc: 'Podstawa bezpiecznej kwalifikacji: ocena zastawek, żył głębokich i pni powierzchownych w trakcie jednej wizyty.',
        },
        {
          badge: '02 · Pajączki i drobne żyły',
          title: 'CLaCS oraz skleroterapia piankowa',
          desc: 'Łączone techniki przezskórnego lasera, krioanestezji i skleroterapii dla wysokiego komfortu estetycznego.',
        },
        {
          badge: '03 · Żylaki pniowe',
          title: 'Wewnątrznaczyniowy laser EVLT i miniflebektomia',
          desc: 'Małoinwazyjne zamknięcie niewydolnej żyły w znieczuleniu miejscowym i szybki powrót do chodzenia.',
        },
      ]}
    />
  );
}
