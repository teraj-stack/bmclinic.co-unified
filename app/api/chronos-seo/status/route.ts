import {
  runOnlineAdaptivePredictiveModel,
  computePersonalizedAnomalySplits
} from "../../../../lib/chronos-seo/predictive";

export const dynamic = "force-dynamic";

export async function GET() {
  const model = runOnlineAdaptivePredictiveModel([], 0.95, 30);

  const anomalies = computePersonalizedAnomalySplits(
    [], model.evaluations, {
      minAeoScoreThreshold: 70,
      minPredictiveStrengthThreshold: 60,
      viralSocialRatioMultiplier: 2
    }
  );

  return Response.json({
    status: "ok",
    engine: "Chronos SEO/AEO",
    mode: "test",
    realDataConnected: false,
    categories: anomalies.map(a => a.id)
  });
}
