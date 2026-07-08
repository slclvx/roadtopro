export type AchievementDef = {
  key: string;
  name: string;
  description: string;
  icon: string;
  type: "auto" | "manual";
};

export const achievementDefs: AchievementDef[] = [
  { key: "first-touches", name: "First 1,000 Touches", description: "Log 10 Technical or CAM Academy training sessions", icon: "⚽", type: "auto" },
  { key: "weak-foot-goal", name: "First Weak-Foot Goal", description: "Score your first real goal with your weak foot", icon: "🥅", type: "manual" },
  { key: "first-assist", name: "First Assist", description: "Record your first real assist", icon: "🎯", type: "manual" },
  { key: "hundred-sessions", name: "100 Training Sessions", description: "Complete 100 logged training sessions", icon: "💯", type: "auto" },
  { key: "first-match", name: "First Competitive Match", description: "Play your first real competitive match", icon: "🏟️", type: "manual" },
  { key: "cam-master", name: "CAM Master", description: "Log every drill in the CAM Academy at least once", icon: "🧠", type: "auto" },
  { key: "xolos-dreamer", name: "Xolos Dreamer", description: "Reach OVR 70 and unlock the Mexico Dream chapter", icon: "🔴⚫", type: "auto" },
];
