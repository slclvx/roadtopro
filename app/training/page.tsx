"use client";

import { useMemo, useState } from "react";
import { drills } from "@/lib/data/drills";
import { Drill } from "@/lib/types";
import DrillCard from "@/components/DrillCard";
import { usePlayerData } from "@/lib/usePlayerData";

const categories: { key: Drill["category"] | "All"; label: string }[] = [
  { key: "All", label: "All" },
  { key: "Technical", label: "Technical" },
  { key: "CAM Academy", label: "CAM Academy" },
  { key: "Fitness", label: "Fitness" },
];

export default function TrainingPage() {
  const [filter, setFilter] = useState<(typeof categories)[number]["key"]>("All");
  const { logTrainingSession } = usePlayerData();
  const [banner, setBanner] = useState<string | null>(null);

  const visible = useMemo(
    () => (filter === "All" ? drills : drills.filter((d) => d.category === filter)),
    [filter]
  );

  const handleLog = async (drill: Drill, difficulty: string) => {
    const { leveledUp, nextProfile } = await logTrainingSession(drill, difficulty);
    setBanner(
      leveledUp
        ? `Level up! Sebastian is now Level ${nextProfile.level} — OVR ${nextProfile.overall}`
        : `+${drill.xp} XP earned — OVR ${nextProfile.overall}`
    );
    setTimeout(() => setBanner(null), 3200);
  };

  return (
    <main className="px-4 pt-6 space-y-4">
      <div>
        <p className="font-mono text-[10px] tracking-[0.3em] text-xolos-red uppercase">Training Academy</p>
        <h1 className="font-display text-lg font-bold text-paper -mt-0.5">Daily Sessions</h1>
      </div>

      {banner && (
        <div className="rounded-lg border border-gold/40 bg-gold/10 px-3 py-2 text-xs text-gold font-mono">
          {banner}
        </div>
      )}

      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((c) => (
          <button
            key={c.key}
            onClick={() => setFilter(c.key)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-display font-bold border ${
              filter === c.key ? "border-gold bg-gold/10 text-gold" : "border-line text-muted"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="space-y-2.5">
        {visible.map((drill) => (
          <DrillCard key={drill.id} drill={drill} onLog={handleLog} />
        ))}
      </div>
    </main>
  );
}
