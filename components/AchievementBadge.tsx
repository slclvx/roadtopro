import { Achievement } from "@/lib/types";
import { achievementDefs } from "@/lib/data/achievements";

export default function AchievementBadge({
  achievement,
  onMark,
}: {
  achievement: Achievement;
  onMark: (key: string) => void;
}) {
  const def = achievementDefs.find((d) => d.key === achievement.key);
  const isManual = def?.type === "manual";

  return (
    <div
      className={`rounded-xl border p-3 flex flex-col items-center text-center gap-1 ${
        achievement.unlocked ? "border-gold bg-gold/10" : "border-line bg-surface"
      }`}
    >
      <span className={`text-2xl ${achievement.unlocked ? "" : "grayscale opacity-40"}`}>{def?.icon ?? "🏅"}</span>
      <p className={`font-display text-xs font-bold ${achievement.unlocked ? "text-gold" : "text-paper/70"}`}>
        {achievement.name}
      </p>
      <p className="text-[10px] text-muted leading-tight">{achievement.description}</p>
      {isManual && !achievement.unlocked && (
        <button
          onClick={() => onMark(achievement.key)}
          className="mt-1 text-[10px] font-mono text-turf border border-turf/40 rounded-full px-2 py-0.5"
        >
          Mark as done
        </button>
      )}
    </div>
  );
}
