import { denyUnauthorized } from '@/lib/authGuard';
import { fetchGoogleSearchConsole } from '@/lib/gscAnalytics';
import {
  runOnlineAdaptivePredictiveModel,
  computePersonalizedAnomalySplits,
} from '../../../../lib/chronos-seo/predictive';

export const dynamic = 'force-dynamic';

export async function GET() {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;

  const gsc = await fetchGoogleSearchConsole({ days: 7 });
  const model = runOnlineAdaptivePredictiveModel([], 0.95, 30);

  const anomalies = computePersonalizedAnomalySplits([], model.evaluations, {
    minAeoScoreThreshold: 70,
    minPredictiveStrengthThreshold: 60,
    viralSocialRatioMultiplier: 2,
  });

  return Response.json({
    status: 'ok',
    engine: 'Chronos SEO/AEO',
    mode: gsc.connected ? 'live' : 'unconfigured',
    realDataConnected: gsc.connected,
    siteUrl: 'siteUrl' in gsc ? gsc.siteUrl : null,
    emailServerConfigured: Boolean(process.env.EMAIL_SERVER?.trim()),
    last7d: 'last7d' in gsc ? gsc.last7d : null,
    categories: anomalies.map((a) => a.id),
  });
}
