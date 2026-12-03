import SpecialtyLandingShell from '@/components/lp/SpecialtyLandingShell';

export const metadata = {
  title: 'Landing Page: Chirurgia Ogólna | BM Clinic Warszawa',
  description:
    'Wejściowy Landing Page Chirurgii Ogólnej BM Clinic — zabiegi ambulatoryjne, znamiona skórne, wrastające paznokcie, rany i ginekomastia.',
};

export default function LpChirurgiaOgolnaPage() {
  return (
    <SpecialtyLandingShell
      indexLabel="Landing Page 02 / Chirurgia Ogólna"
      specialtyName="Chirurgia Ogólna"
      headline="Małe zabiegi chirurgiczne, diagnostyka zmian i leczenie ran."
      lead="Spokojna konsultacja chirurgiczna w warunkach ambulatoryjnych jednego dnia — od usunięcia zmian skórnych i znamion po leczenie trudnych ran i korekcję ginekomastii."
      accentGradient="from-[#0c1a26] via-[#0a141d] to-[#070d12]"
      accentBorder="border-sky-400/35"
      accentBadge="border-sky-300/40 bg-sky-400/15 text-sky-200"
      fullSubpageHref="/uslugi/chirurgia-ogolna"
      fullSubpageLabel="Pełna podstrona: Chirurgia Ogólna"
      extraPortalHref="/mcml/leczenie/ginekomastia"
      extraPortalLabel="Baza MCML: Chirurgia & Ginekomastia"
      serviceQuery="Chirurgia ogólna — konsultacja chirurgiczna"
      highlights={[
        {
          badge: '01 · Znamiona i zmiany',
          title: 'Wycięcie chirurgiczne z histopatologią',
          desc: 'Precyzyjne usunięcie zmian skórnych i podskórnych w znieczuleniu miejscowym z pełną oceną histopatologiczną.',
        },
        {
          badge: '02 · Paznokcie i rany',
          title: 'Plastyka wałów i akceleracja gojenia',
          desc: 'Leczenie wrastających paznokci, zmian zapalnych oraz nowoczesne wspomaganie gojenia trudno gojących się ran.',
        },
        {
          badge: '03 · Ginekomastia',
          title: 'Kwalifikacja do leczenia ginekomastii',
          desc: 'Kompleksowa ocena gruczołowa, tłuszczowa i mieszana z pełnym protokołem przygotowania w Bazie MCML.',
        },
      ]}
    />
  );
}
