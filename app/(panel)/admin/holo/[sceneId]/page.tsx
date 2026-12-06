import HoloCommandDeckClient from '@/components/admin/HoloCommandDeckClient';

export const dynamic = 'force-dynamic';

export default async function AdminHoloScenePage({
  params,
}: {
  params: Promise<{ sceneId: string }>;
}) {
  const { sceneId } = await params;
  const validId = sceneId === '2' || sceneId === '3' ? sceneId : '1';
  return <HoloCommandDeckClient sceneId={validId} />;
}
