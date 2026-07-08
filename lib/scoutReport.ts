import { PlayerAttributes } from "@/lib/types";
import { attributeLabels, drills } from "@/lib/data/drills";

const TECHNICAL = ["ball_control", "dribbling", "short_passing", "finishing", "crossing", "long_shots", "shot_power"] as const;
const PHYSICAL = ["strength", "stamina", "balance", "acceleration", "sprint_speed"] as const;
const MENTAL = ["soccer_iq", "composure", "confidence"] as const;
const CREATIVITY = ["vision", "dribbling", "crossing", "agility"] as const;

function avgOutOf10(attrs: PlayerAttributes, keys: readonly string[]) {
  const values = keys.map((k) => (attrs as any)[k] as number);
  const avg = values.reduce((a, b) => a + b, 0) / values.length;
  return Math.max(1, Math.min(10, Math.round(avg / 10)));
}

export function computeScoutReport(attrs: PlayerAttributes) {
  const technical = avgOutOf10(attrs, TECHNICAL);
  const physical = avgOutOf10(attrs, PHYSICAL);
  const mental = avgOutOf10(attrs, MENTAL);
  const creativity = avgOutOf10(attrs, CREATIVITY);

  // Find the lowest attribute overall (excluding player_id)
  const entries = Object.entries(attrs).filter(([k]) => k !== "player_id") as [string, number][];
  entries.sort((a, b) => a[1] - b[1]);
  const [weakestKey] = entries[0];
  const weakness = attributeLabels[weakestKey] ?? weakestKey;

  const suggestedDrill = drills.find((d) => Object.keys(d.statGains).includes(weakestKey));
  const recommendation = suggestedDrill
    ? `Focus on "${suggestedDrill.name}" — it directly targets ${weakness.toLowerCase()}.`
    : `Add extra reps of drills that build ${weakness.toLowerCase()}.`;

  return { technical, physical, mental, creativity, weakness, recommendation };
}
