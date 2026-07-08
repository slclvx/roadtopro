"use client";

import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { computeStreaks, StreakStats } from "@/lib/streaks";

export default function StreakCard() {
  const [stats, setStats] = useState<StreakStats | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    (async () => {
      const { data } = await supabase.from("training_sessions").select("completed_at");
      if (data) setStats(computeStreaks(data.map((d: any) => d.completed_at)));
    })();
  }, []);

  if (!stats) return null;

  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🔥</span>
          <div>
            <p className="font-display text-lg font-bold text-paper leading-none">{stats.current}-day streak</p>
            <p className="text-[10px] text-muted mt-0.5">Professional players are built by consistency.</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 mt-3">
        <div className="rounded-lg bg-ink/40 border border-line px-3 py-2 text-center">
          <p className="font-mono text-sm font-bold text-gold">{stats.consistency}%</p>
          <p className="text-[9px] text-muted uppercase tracking-wide">Consistency (30d)</p>
        </div>
        <div className="rounded-lg bg-ink/40 border border-line px-3 py-2 text-center">
          <p className="font-mono text-sm font-bold text-turf">{stats.longest} days</p>
          <p className="text-[9px] text-muted uppercase tracking-wide">Longest Streak</p>
        </div>
      </div>
    </div>
  );
}
