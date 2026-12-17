import PostOpCareLandingAndApp, {
  type CareSpecialtyId,
} from '@/components/healing/PostOpCareLandingAndApp';

const VALID_SPECS = new Set<CareSpecialtyId>([
  'proktologia',
  'flebologia',
  'chirurgia',
  'medycyna-estetyczna',
  'rany-i-oparzenia',
]);

export default async function ProwadzenieGojeniaSpecialtyPage({
  params,
}: {
  params: Promise<{ specialty: string }>;
}) {
  const { specialty } = await params;
  const resolved: CareSpecialtyId = VALID_SPECS.has(specialty as CareSpecialtyId)
    ? (specialty as CareSpecialtyId)
    : 'proktologia';
  return <PostOpCareLandingAndApp initialSpecialty={resolved} />;
}
