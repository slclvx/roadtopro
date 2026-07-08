"use client";

import { useEffect, useState } from "react";
import { usePlayerData } from "@/lib/usePlayerData";
import { useProfileData } from "@/lib/useProfileData";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { AttributeHistoryPoint } from "@/lib/types";
import ScoutReportView from "@/components/ScoutReportView";
import AchievementBadge from "@/components/AchievementBadge";
import AttributeHistoryChart from "@/components/AttributeHistoryChart";

export default function ReportPage() {
  const { profile, attributes, connected } = usePlayerData();
  const { achievements, reports, markManual, generateScoutReport } = useProfileData(profile, attributes);
  const [generating, setGenerating] = useState(false);
  const [history, setHistory] = useState<AttributeHistoryPoint[]>([]);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    (async () => {
      const { data } = await supabase
        .from("attribute_history")
        .select("*")
        .order("recorded_at", { ascending: true })
        .limit(200);
      if (data) setHistory(data as AttributeHistoryPoint[]);
    })();
  }, []);

  const handleGenerate = async () => {
    setGenerating(true);
    await generateScoutReport();
    setGenerating(false);
  };

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <main className="px-4 pt-6 space-y-5">
      <div>
        <p className="font-mono text-[10px] tracking-[0.3em] text-xolos-red uppercase">Player Report</p>
        <h1 className="font-display text-lg font-bold text-paper -mt-0.5">Progress &amp; Achievements</h1>
      </div>

      {!connected && (
        <div className="rounded-lg border border-gold/30 bg-gold/5 px-3 py-2 text-xs text-gold">
          Not connected to Supabase — reports, progress history, and achievement unlocks won&rsquo;t be saved between visits.
        </div>
      )}

      <section className="space-y-3">
        <p className="font-display text-xs font-bold text-muted uppercase tracking-widest">Progress Over Time</p>
        <AttributeHistoryChart history={history} />
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="font-display text-xs font-bold text-muted uppercase tracking-widest">Scout Report</p>
          <button
            onClick={handleGenerate}
            disabled={generating}
            className="text-xs font-display font-bold text-ink bg-gold rounded-full px-3 py-1.5 disabled:opacity-60"
          >
            {generating ? "Generating..." : "Generate New Report"}
          </button>
        </div>

        {reports.length === 0 ? (
          <div className="rounded-xl border border-line bg-surface p-6 text-center text-xs text-muted">
            No reports yet. Generate your first evaluation based on current training progress.
          </div>
        ) : (
          <div className="space-y-3">
            {reports.map((r) => (
              <ScoutReportView key={r.id} report={r} />
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between px-0">
          <p className="font-display text-xs font-bold text-muted uppercase tracking-widest">Achievements</p>
          <span className="font-mono text-xs text-gold">{unlockedCount}/{achievements.length}</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {achievements.map((a) => (
            <AchievementBadge key={a.key} achievement={a} onMark={markManual} />
          ))}
        </div>
      </section>
    </main>
  );
}
