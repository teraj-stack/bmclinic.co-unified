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

export function getBlogPostsBySpecialty(specialty: SpecialtySlug): BlogPost[] {
  return getAllBlogSlugs()
    .map((slug) => getBlogPost(slug))
    .filter((p): p is BlogPost => p !== null)
    .filter((p) => classifyBlogPostSpecialty(p) === specialty);
}
