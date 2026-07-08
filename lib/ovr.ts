import { PlayerAttributes } from "@/lib/types";

// Weights per the academy's rating philosophy: pace, passing, and dribbling
// matter most for a creative CAM, shooting next, then physical, mental, defense.
const WEIGHTS: Record<string, number> = {
  pace: 0.2,
  passing: 0.2,
  dribbling: 0.2,
  shooting: 0.15,
  physical: 0.1,
  defending: 0.05,
  mental: 0.1,
};

const GROUPS: Record<string, (keyof Omit<PlayerAttributes, "player_id">)[]> = {
  pace: ["acceleration", "sprint_speed"],
  shooting: ["finishing", "shot_power", "long_shots"],
  passing: ["short_passing", "vision", "crossing"],
  dribbling: ["ball_control", "dribbling", "agility"],
  defending: ["interceptions", "defensive_awareness"],
  physical: ["strength", "stamina", "balance"],
  mental: ["soccer_iq", "composure", "confidence"],
};

export function computeOverall(attrs: PlayerAttributes): number {
  let total = 0;
  for (const [group, weight] of Object.entries(WEIGHTS)) {
    const keys = GROUPS[group];
    const avg = keys.reduce((sum, k) => sum + (attrs[k] as number), 0) / keys.length;
    total += avg * weight;
  }
  return Math.round(total);
}
