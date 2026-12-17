import { getAllBlogSlugs, getBlogPost, type BlogPost } from '@/lib/content';
import {
  SPECIALTY_CONFIGS,
  SPECIALTY_SLUGS,
  isSpecialtySlug,
  type SpecialtySlug,
} from '@/lib/specialtyBookingConfig';

export { SPECIALTY_CONFIGS, SPECIALTY_SLUGS, isSpecialtySlug, type SpecialtySlug };

export function classifyBlogPostSpecialty(post: Pick<BlogPost, 'slug' | 'title' | 'description'>): SpecialtySlug {
  const hay = `${post.slug} ${post.title} ${post.description}`.toLowerCase();

  if (
    post.slug.toLowerCase().startsWith('proktologia') ||
    /proktolog|hemoroid|szczelin|przetok|zaparc|jelit|bakteri.*jelit|anoskop/.test(hay)
  ) {
    return 'proktologia';
  }
  if (
    post.slug.toLowerCase().startsWith('flebologia') ||
    /flebolog|żylak|zylak|pajączk|pajaczk|doppler|naczyn|evlt|clacs|układ.*żyln|uklad.*zyln/.test(hay)
  ) {
    return 'flebologia';
  }
  if (
    post.slug.toLowerCase().startsWith('chirurgia') ||
    /chirurgi|znamion|tłuszczak|tluszczak|paznok|szwy|mycie rany|wycinka/.test(hay)
  ) {
    return 'chirurgia-ogolna';
  }
  return 'medycyna-estetyczna';
}

const APPROVED_PROKTOLOGIA_SLUGS = [
  'proktologia-hemoroidy-i-proktologia-laserowa-prosty-przewodnik',
  'proktologia-wizyta-bez-stresu-czy-boli-i-lewatywa',
  'proktologia-przetoka-okoloodbytnicza-objawy-laser-gojenie-koszt',
  'proktologia-plastyka-okolicy-odbytu-faldy-laserowo',
  'proktologia-kogo-karmisz-przy-obiedzie-bakterie-jelitowe',
  'proktologia-zaparcia-woda-ruch-wyproznienia',
];

const APPROVED_FLEBOLOGIA_SLUGS = [
  'flebologia-clacs-usuwanie-pajaczkow',
  'flebologia-usg-doppler-evlt-clacs-poradnik-pacjenta',
  'flebologia-evlt-laserowe-leczenie-zylakow',
  'flebologia-jak-dobrac-ponczoche-uciskowa-pomiary-nogi',
];

const APPROVED_CHIRURGIA_SLUGS = [
  'chirurgia-wrastajacy-paznokiec-laserowa-ablacja-macierzy',
  'chirurgia-znamiona-i-zmiany-skorne-dermatoskopia-i-usuniecie',
  'chirurgia-kaszak-i-tluszczak-guzek-pod-skora-usuwanie',
  'chirurgia-ropien-zastrzal-zakazony-kaszak-pilna-pomoc',
  'chirurgia-leczenie-ran-ostrych-i-trudno-gojacych-sie',
  'chirurgia-leczenie-rany-oparzeniowej-prewencja-blizn-i-przykurczow',
];

export function getBlogPostsBySpecialty(specialty: SpecialtySlug): BlogPost[] {
  if (specialty === 'proktologia') {
    return APPROVED_PROKTOLOGIA_SLUGS.map((slug) => getBlogPost(slug)).filter(
      (p): p is BlogPost => p !== null,
    );
  }
  if (specialty === 'flebologia') {
    return APPROVED_FLEBOLOGIA_SLUGS.map((slug) => getBlogPost(slug)).filter(
      (p): p is BlogPost => p !== null,
    );
  }
  if (specialty === 'chirurgia-ogolna') {
    return APPROVED_CHIRURGIA_SLUGS.map((slug) => getBlogPost(slug)).filter(
      (p): p is BlogPost => p !== null,
    );
  }
  return getAllBlogSlugs()
    .map((slug) => getBlogPost(slug))
    .filter((p): p is BlogPost => p !== null)
    .filter((p) => classifyBlogPostSpecialty(p) === specialty);
}
