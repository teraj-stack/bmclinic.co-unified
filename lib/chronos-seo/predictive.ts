export type SeoChannel = 'web_page' | 'blog_post' | 'linkedin' | 'instagram' | 'x_social';
export type AnomalyKind = 'none' | 'reach_drop' | 'keyword_decay' | 'aeo_gap' | 'viral_spike';

export interface SeoContentAssetRecord {
  id: string;
  title: string;
  channel: SeoChannel;
  urlOrSlug: string;
  contentExcerpt: string;
  primaryKeyword: string;
  previousKeyword: string;
  keywordHistory: string[];
  seoScore: number;
  aeoScore: number;
  predictiveStrength: number;
  organicReach: number;
  socialReach: number;
  engagementRate: number;
  anomalyType: AnomalyKind;
  aiRecommendation: string;
  ownerId: string;
  collaboratorEmails: string[];
  daysSinceLastRefresh?: number;
}

export interface OnlineModelFeatureWeight {
  key: string;
  label: string;
  weight: number;
  normalizedImpactPct: number;
}

export interface AssetPredictionEvaluation {
  assetId: string;
  predictedStrength: number;
  /** Heuristic margin in score points. Requires calibration for probabilistic use. */
  confidenceMargin: number;
  freshnessWeight: number;
  isStaleObservation: boolean;
  projected30dReach: number;
}

export interface OnlineAdaptiveModelOutput {
  forgettingFactorLambda: number;
  staleHalfLifeDays: number;
  effectiveSampleSize: number;
  attenuatedStaleCount: number;
  predictionRmse: number | null;
  weights: OnlineModelFeatureWeight[];
  evaluations: Record<string, AssetPredictionEvaluation>;
}

export function runOnlineAdaptivePredictiveModel(
  assets: SeoContentAssetRecord[],
  forgettingFactorLambda: number,
  staleHalfLifeDays: number,
  onlineLearningBoostSteps = 0
): OnlineAdaptiveModelOutput {
  const lambda = Number.isFinite(forgettingFactorLambda)
    ? Math.min(0.99, Math.max(0.75, forgettingFactorLambda)) : 0.95;
  const halfLife = Number.isFinite(staleHalfLifeDays)
    ? Math.min(90, Math.max(3, staleHalfLifeDays)) : 30;

  // Base domain-calibrated feature priors updated online via exponentially weighted observations
  const rawWeights = [
    0.28, // SEO Technical & Keyword Intent Prominence
    0.31, // AEO Direct-Answer Citation Readiness
    0.19, // Freshness / Temporal Decay Resistance
    0.13, // Social Amplification Velocity
    0.09, // Engagement Conversion Signal
  ];

  let effectiveSampleSize = 0;
  let attenuatedStaleCount = 0;

  // Online update pass over current dataset ordered from oldest to newest
  const ordered = [...assets].sort(
    (a, b) => (b.daysSinceLastRefresh ?? 7) - (a.daysSinceLastRefresh ?? 7)
  );

  ordered.forEach((asset, idx) => {
    const ageDays = Math.max(0, asset.daysSinceLastRefresh ?? 5);
    const temporalDecay = Math.pow(0.5, ageDays / halfLife);
    const sequenceForget = Math.pow(lambda, ordered.length - 1 - idx);
    const observationWeight = temporalDecay * sequenceForget;

    if (ageDays > halfLife) {
      attenuatedStaleCount += 1;
    }
    effectiveSampleSize += observationWeight;

    const totalReachLog = Math.min(1, Math.log10(1 + asset.organicReach + asset.socialReach) / 5.2);
    const x = [
      asset.seoScore / 100,
      asset.aeoScore / 100,
      temporalDecay,
      Math.min(1, Math.log10(1 + asset.socialReach) / 5),
      Math.min(1, asset.engagementRate / 12),
    ];

    const dot = x.reduce((sum, xi, k) => sum + xi * rawWeights[k], 0);
    const target = 0.55 * totalReachLog + 0.45 * ((asset.seoScore + asset.aeoScore) / 200);
    const error = target - dot;
    const learningRate = 0.08 * observationWeight * (1 + Math.min(5, onlineLearningBoostSteps) * 0.12);

    for (let k = 0; k < rawWeights.length; k++) {
      rawWeights[k] = Math.max(0.03, rawWeights[k] + learningRate * error * x[k]);
    }
  });

  const weightSum = rawWeights.reduce((a, b) => a + b, 0) || 1;
  const normalizedWeights = rawWeights.map((w) => w / weightSum);

  const labels = [
    { key: 'seo_intent', label: 'Dopasowanie Frazy Kluczowej i SEO' },
    { key: 'aeo_citation', label: 'Gotowość Cytowań AEO (Silniki AI)' },
    { key: 'freshness_decay', label: 'Świeżość Treści (Wygaszanie Nieaktualnych)' },
    { key: 'social_velocity', label: 'Dynamika Zasięgu Społecznościowego' },
    { key: 'engagement_ctr', label: 'Współczynnik Zaangażowania / CTR' },
  ];

  const weights: OnlineModelFeatureWeight[] = labels.map((item, idx) => ({
    key: item.key,
    label: item.label,
    weight: Math.round(normalizedWeights[idx] * 1000) / 1000,
    normalizedImpactPct: Math.round(normalizedWeights[idx] * 1000) / 10,
  }));

  const evaluations: Record<string, AssetPredictionEvaluation> = Object.create(null);
  const currentYear = new Date().getUTCFullYear();
  let residualSum = 0;

  for (const asset of assets) {
    const ageDays = Math.max(0, asset.daysSinceLastRefresh ?? 5);
    const freshnessWeight = Math.pow(0.5, ageDays / halfLife);
    const years = asset.primaryKeyword.match(/\b20\d{2}\b/g) ?? [];
    const hasYearDecay = years.some(year => Number(year) < currentYear);
    const effectiveFreshness = hasYearDecay ? freshnessWeight * 0.65 : freshnessWeight;

    const features = [
      asset.seoScore / 100,
      asset.aeoScore / 100,
      effectiveFreshness,
      Math.min(1, Math.log10(1 + asset.socialReach) / 5),
      Math.min(1, asset.engagementRate / 12),
    ];

    const score01 = features.reduce((sum, f, k) => sum + f * normalizedWeights[k], 0);
    const predictedStrength = Math.min(99, Math.max(12, Math.round(score01 * 108)));
    const confidenceMargin = Math.max(
      2.1,
      Math.round((8.5 / Math.sqrt(Math.max(1, effectiveSampleSize)) + (1 - effectiveFreshness) * 4.2) * 10) / 10
    );
    const currentTotalReach = asset.organicReach + asset.socialReach;
    const growthFactor = 0.72 + (predictedStrength / 100) * 0.68;
    const projected30dReach = Math.round(currentTotalReach * growthFactor);

    residualSum += (predictedStrength - asset.predictiveStrength) ** 2;

    evaluations[asset.id] = {
      assetId: asset.id,
      predictedStrength,
      confidenceMargin,
      freshnessWeight: Math.round(effectiveFreshness * 100) / 100,
      isStaleObservation: ageDays > halfLife || hasYearDecay,
      projected30dReach,
    };
  }

  const predictionRmse = assets.length ? Math.round(Math.sqrt(residualSum / assets.length) * 10) / 10 : null;

  return {
    forgettingFactorLambda: lambda,
    staleHalfLifeDays: halfLife,
    effectiveSampleSize: Math.round(effectiveSampleSize * 100) / 100,
    attenuatedStaleCount,
    predictionRmse,
    weights,
    evaluations,
  };
}

/**
 * Personalized Anomaly Splits Engine
 */
export interface AnomalyThresholds {
  minAeoScoreThreshold: number;
  minPredictiveStrengthThreshold: number;
  viralSocialRatioMultiplier: number;
}

export interface PersonalizedAnomalySplit {
  id: AnomalyKind;
  title: string;
  description: string;
  severity: 'critical' | 'warning' | 'positive' | 'nominal';
  items: SeoContentAssetRecord[];
}

export function computePersonalizedAnomalySplits(
  assets: SeoContentAssetRecord[],
  evaluations: Record<string, AssetPredictionEvaluation>,
  thresholds: AnomalyThresholds
): PersonalizedAnomalySplit[] {
  const avgSocial =
    assets.length > 0
      ? assets.reduce((sum, a) => sum + a.socialReach, 0) / assets.length
      : 0;

  const buckets: Record<AnomalyKind, SeoContentAssetRecord[]> = {
    keyword_decay: [],
    aeo_gap: [],
    reach_drop: [],
    viral_spike: [],
    none: [],
  };

  for (const asset of assets) {
    const evalItem = evaluations[asset.id];
    const pred = evalItem ? evalItem.predictedStrength : asset.predictiveStrength;

    if (asset.anomalyType === 'keyword_decay' || evalItem?.isStaleObservation) {
      buckets.keyword_decay.push(asset);
    } else if (asset.aeoScore < thresholds.minAeoScoreThreshold || asset.anomalyType === 'aeo_gap') {
      buckets.aeo_gap.push(asset);
    } else if (
      pred < thresholds.minPredictiveStrengthThreshold ||
      asset.anomalyType === 'reach_drop'
    ) {
      buckets.reach_drop.push(asset);
    } else if (
      (avgSocial > 0 && asset.socialReach >= avgSocial * thresholds.viralSocialRatioMultiplier) ||
      asset.anomalyType === 'viral_spike'
    ) {
      buckets.viral_spike.push(asset);
    } else {
      buckets.none.push(asset);
    }
  }

  return [
    {
      id: 'keyword_decay',
      title: 'Dezaktualizacja Frazy i Dryf Czasowy',
      description: 'Treści z wygaszonymi wagami historycznymi wymagające rotacji frazy kluczowej.',
      severity: 'critical',
      items: buckets.keyword_decay,
    },
    {
      id: 'aeo_gap',
      title: `Luka Cytowań AEO (< ${thresholds.minAeoScoreThreshold} pkt)`,
      description: 'Publikacje o niskiej gotowości do cytowania w odpowiedziach AI.',
      severity: 'warning',
      items: buckets.aeo_gap,
    },
    {
      id: 'reach_drop',
      title: `Anomalia Spadku Siły Wskazującej (< ${thresholds.minPredictiveStrengthThreshold} pkt)`,
      description: 'Treści z obniżoną dynamiką zasięgu organicznego lub społecznościowego.',
      severity: 'warning',
      items: buckets.reach_drop,
    },
    {
      id: 'viral_spike',
      title: `Skok Wiralowy Social (≥ ${thresholds.viralSocialRatioMultiplier.toFixed(1)}× średniej)`,
      description: 'Ponadprzeciętny zasięg społecznościowy gotowy do konwersji na ruch organiczny.',
      severity: 'positive',
      items: buckets.viral_spike,
    },
    {
      id: 'none',
      title: 'Stabilne Pasmo Optymalne',
      description: 'Zasoby utrzymujące wysoką spójność SEO, AEO i predykcji zasięgu.',
      severity: 'nominal',
      items: buckets.none,
    },
  ];
}
