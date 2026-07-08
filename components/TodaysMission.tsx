"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { PlayerAttributes, Drill } from "@/lib/types";
import { drills, attributeLabels } from "@/lib/data/drills";
import DifficultyPicker, { Difficulty } from "@/components/DifficultyPicker";

type Mode = "recover" | "increase" | "normal";

function difficultyRank(d: Drill["difficulty"]) {
  return d === "Beginner" ? 0 : d === "Intermediate" ? 1 : 2;
}

function pickDrillForAttribute(attr: string, mode: Mode, usedIds: Set<string>): Drill | undefined {
  const candidates = drills.filter((d) => Object.keys(d.statGains).includes(attr) && !usedIds.has(d.id));
  if (candidates.length === 0) return undefined;

  const sorted = [...candidates].sort((a, b) => {
    if (mode === "recover") {
      const aScore = difficultyRank(a.difficulty) + (a.category === "Fitness" ? 5 : 0);
      const bScore = difficultyRank(b.difficulty) + (b.category === "Fitness" ? 5 : 0);
      return aScore - bScore; // easiest, non-fitness first
    }
    if (mode === "increase") {
      const aScore = -difficultyRank(a.difficulty) - (a.category === "Fitness" ? 1 : 0);
      const bScore = -difficultyRank(b.difficulty) - (b.category === "Fitness" ? 1 : 0);
      return aScore - bScore; // hardest first
    }
    return 0;
  });

  return sorted[0];
}

export default function TodaysMission({
  attributes,
  onLog,
}: {
  attributes: PlayerAttributes;
  onLog: (drill: Drill, difficulty: Difficulty) => Promise<void>;
}) {
  const [doneToday, setDoneToday] = useState<Set<string>>(new Set());
  const [pending, setPending] = useState<string | null>(null);
  const [asking, setAsking] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>("normal");

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    (async () => {
      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);
      const { data: todayData } = await supabase
        .from("training_sessions")
        .select("drill_id")
        .gte("completed_at", startOfDay.toISOString());
      if (todayData) setDoneToday(new Set(todayData.map((d: any) => d.drill_id)));

      const { data: recent } = await supabase
        .from("training_sessions")
        .select("difficulty")
        .order("completed_at", { ascending: false })
        .limit(3);
      if (recent && recent.length >= 2) {
        const hardCount = recent.filter((r: any) => r.difficulty === "Hard" || r.difficulty === "Exhausting").length;
        const easyCount = recent.filter((r: any) => r.difficulty === "Easy").length;
        if (hardCount >= 2) setMode("recover");
        else if (easyCount >= 2) setMode("increase");
      }
    })();
  }, []);

  const mission = useMemo(() => {
    const entries = Object.entries(attributes).filter(([k]) => k !== "player_id") as [string, number][];
    entries.sort((a, b) => a[1] - b[1]);

    const picked: { drill: Drill; attribute: string }[] = [];
    const usedDrillIds = new Set<string>();
    for (const [attr] of entries) {
      if (picked.length >= 4) break;
      const drill = pickDrillForAttribute(attr, mode, usedDrillIds);
      if (drill) {
        picked.push({ drill, attribute: attr });
        usedDrillIds.add(drill.id);
      }
    }
    return picked;
  }, [attributes, mode]);

  const handleSelectDifficulty = async (drill: Drill, difficulty: Difficulty) => {
    setAsking(null);
    setPending(drill.id);
    await onLog(drill, difficulty);
    setDoneToday((prev) => new Set(prev).add(drill.id));
    setPending(null);
  };

  const modeNote =
    mode === "recover"
      ? "A few hard sessions in a row — today leans lighter and technical. 😮‍💨"
      : mode === "increase"
      ? "Recent sessions have felt easy — time to turn up the intensity. 💪"
      : null;

  return (
    <div className="rounded-xl border border-line bg-surface p-4 space-y-3">
      <p className="font-display text-xs font-bold text-muted uppercase tracking-widest">Today&rsquo;s Mission</p>
      {modeNote && <p className="text-[11px] text-gold">{modeNote}</p>}
      <div className="space-y-2.5">
        {mission.map(({ drill, attribute }) => {
          const done = doneToday.has(drill.id);
          const isAsking = asking === drill.id;
          return (
            <div key={drill.id}>
              <button
                onClick={() => !done && setAsking(drill.id)}
                disabled={done || pending === drill.id}
                className="w-full flex items-center gap-3 text-left"
              >
                <span
                  className={`h-5 w-5 rounded shrink-0 border flex items-center justify-center text-xs ${
                    done ? "border-turf bg-turf text-ink" : "border-line text-transparent"
                  }`}
                >
                  ✓
                </span>
                <span className="flex-1">
                  <span className={`text-sm block ${done ? "text-muted line-through" : "text-paper"}`}>{drill.name}</span>
                  <span className="text-[10px] text-muted">Targets {attributeLabels[attribute]}</span>
                </span>
                {pending === drill.id && <span className="text-xs text-gold">...</span>}
              </button>
              {isAsking && (
                <div className="mt-2 pl-8">
                  <DifficultyPicker onSelect={(d) => handleSelectDifficulty(drill, d)} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
