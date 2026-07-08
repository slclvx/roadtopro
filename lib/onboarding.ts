import { PlayerAttributes } from "@/lib/types";
import { defaultAttributes } from "@/lib/defaults";
import { assessments } from "@/lib/data/assessments";

export function computeAttributesFromAssessment(rawResults: Record<string, number>): PlayerAttributes {
  const next: PlayerAttributes = { ...defaultAttributes };
  // Accumulate weighted contributions per attribute in case multiple tests target it
  const contributions: Record<string, { sum: number; weight: number }> = {};

  for (const test of assessments) {
    const raw = rawResults[test.id];
    if (raw === undefined || isNaN(raw)) continue;
    const score = test.score(raw);
    for (const target of test.targets) {
      const c = contributions[target.attribute] ?? { sum: 0, weight: 0 };
      c.sum += score * target.weight;
      c.weight += target.weight;
      contributions[target.attribute] = c;
    }
  }

  for (const [attr, c] of Object.entries(contributions)) {
    if (c.weight > 0) {
      (next as any)[attr] = Math.round(c.sum / c.weight);
    }
  }

  return next;
}
