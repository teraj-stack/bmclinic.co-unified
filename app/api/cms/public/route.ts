import { DEFAULT_SITE_CONFIG, getCmsState } from '@/lib/cmsStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { siteConfig, inlineOverrides } = getCmsState();
  const publicConfig = Object.fromEntries(
    Object.keys(DEFAULT_SITE_CONFIG).map(key => [key, siteConfig[key as keyof typeof siteConfig]])
  );
  const publicOverrides = Object.fromEntries(
    Object.entries(inlineOverrides).filter(([key]) => !/^\/(?:admin|lekarz|pacjent)(?:\/|::|$)/.test(key))
  );
  return Response.json({ siteConfig: publicConfig, inlineOverrides: publicOverrides }, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
