import type { ScoreWeights } from "./types";

export const DEFAULT_SCORE_WEIGHTS: ScoreWeights = {
  positive_replies: 3,
  meetings: 10,
  referrals: 2,
  bounces: -2,
  unsubscribes: -5,
  enrichment_cost: -0.1,
};

export interface ExperimentMetrics {
  positive_replies: number;
  meetings: number;
  referrals: number;
  bounces: number;
  unsubscribes: number;
  enrichment_cost_usd: number;
}

export function computeExperimentScore(
  metrics: ExperimentMetrics,
  weights: ScoreWeights = DEFAULT_SCORE_WEIGHTS
): number {
  return (
    metrics.positive_replies * weights.positive_replies +
    metrics.meetings * weights.meetings +
    metrics.referrals * weights.referrals +
    metrics.bounces * weights.bounces +
    metrics.unsubscribes * weights.unsubscribes +
    metrics.enrichment_cost_usd * weights.enrichment_cost
  );
}

export type RecommendationAction = "scale" | "narrow" | "rewrite" | "kill" | "continue";

export function recommendNextAction(
  score: number,
  baseline: number | null,
  positiveReplyRate: number
): { action: RecommendationAction; reason: string } {
  if (positiveReplyRate < 0.005 && score < 0) {
    return {
      action: "kill",
      reason: "Very low positive reply rate and negative weighted score.",
    };
  }
  if (baseline !== null && score > baseline * 1.15) {
    return {
      action: "scale",
      reason: "Variant outperformed baseline by more than 15%.",
    };
  }
  if (positiveReplyRate < 0.02) {
    return {
      action: "rewrite",
      reason: "Positive reply rate below 2% — test new message angle.",
    };
  }
  if (baseline !== null && score < baseline * 0.9) {
    return {
      action: "narrow",
      reason: "Segment may be too broad — tighten qualification rules.",
    };
  }
  return {
    action: "continue",
    reason: "Collect more data before a structural change.",
  };
}
