"use client";

import { usePlayerData } from "@/lib/usePlayerData";
import PlayerCard from "@/components/PlayerCard";
import XPBar from "@/components/XPBar";
import RadarChart from "@/components/RadarChart";
import AttributeGroup from "@/components/AttributeGroup";
import { categoryGroups } from "@/lib/data/drills";

export default function DashboardPage() {
  const { profile, attributes, loading, connected } = usePlayerData();

  const radarGroups = categoryGroups.filter((g) => g.key !== "mental");
  const radarPoints = radarGroups.map((g) => {
    const avg = Math.round(
      g.attrs.reduce((sum, a) => sum + (attributes as any)[a], 0) / g.attrs.length
    );
    return { label: g.label.slice(0, 3).toUpperCase(), icon: g.icon, value: avg };
  });

  return (
    <main className="px-4 pt-6 space-y-4">
      <div>
        <p className="font-mono text-[10px] tracking-[0.3em] text-xolos-red uppercase">Road to Pro</p>
        <h1 className="font-display text-lg font-bold text-paper -mt-0.5">Sebastian&rsquo;s Football Journey</h1>
      </div>

      {!loading && !connected && (
        <div className="rounded-lg border border-gold/30 bg-gold/5 px-3 py-2 text-xs text-gold">
          Not connected to Supabase yet — running on local defaults. Add your project URL and anon key as env vars to save progress.
        </div>
      )}

      <PlayerCard player={profile} />
      <XPBar level={profile.level} xp={profile.xp} xpToNext={profile.xp_to_next} />

      <div className="rounded-xl border border-line bg-surface py-4">
        <p className="text-center font-display text-xs font-bold text-muted uppercase tracking-widest mb-1">
          Attribute Map
        </p>
        <RadarChart points={radarPoints} />
      </div>

      <div className="space-y-2">
        <p className="font-display text-xs font-bold text-muted uppercase tracking-widest px-1">
          Full Breakdown
        </p>
        {categoryGroups.map((g) => (
          <AttributeGroup key={g.key} label={g.label} icon={g.icon} attrs={g.attrs} attributes={attributes} />
        ))}
      </div>
    </main>
  );
}
