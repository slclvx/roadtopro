"use client";

import Link from "next/link";
import { usePlayerData } from "@/lib/usePlayerData";
import PlayerCard from "@/components/PlayerCard";
import XPBar from "@/components/XPBar";
import RadarChart from "@/components/RadarChart";
import AttributeGroup from "@/components/AttributeGroup";
import TodaysMission from "@/components/TodaysMission";
import StreakCard from "@/components/StreakCard";
import { categoryGroups, attributeLabels } from "@/lib/data/drills";

export default function DashboardPage() {
  const { profile, attributes, loading, connected, logTrainingSession } = usePlayerData();

  const radarGroups = categoryGroups.filter((g) => g.key !== "mental");
  const radarPoints = radarGroups.map((g) => {
    const avg = Math.round(
      g.attrs.reduce((sum, a) => sum + (attributes as any)[a], 0) / g.attrs.length
    );
    return { label: g.label.slice(0, 3).toUpperCase(), icon: g.icon, value: avg };
  });

  const weakestEntry = Object.entries(attributes)
    .filter(([k]) => k !== "player_id")
    .sort((a, b) => (a[1] as number) - (b[1] as number))[0];
  const weakestLabel = weakestEntry ? attributeLabels[weakestEntry[0]] : null;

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

      {!loading && !profile.onboarding_completed && (
        <Link
          href="/onboarding"
          className="block rounded-lg border border-gold bg-gold/10 px-3 py-2.5 text-xs text-gold font-display font-bold"
        >
          Complete your Academy Evaluation to set real starting ratings →
        </Link>
      )}

      {!loading && profile.onboarding_completed && weakestLabel && (
        <div className="rounded-lg border border-line bg-surface/60 px-3 py-2.5 text-xs text-paper/80 leading-relaxed">
          <span className="text-gold font-display font-bold">Daily Briefing — </span>
          Welcome back, {profile.name}. You&rsquo;re Level {profile.level} at OVR {profile.overall}. Scouts like your
          creativity, but {weakestLabel.toLowerCase()} is still your biggest opportunity to close the gap.
        </div>
      )}

      <PlayerCard player={profile} />
      <XPBar level={profile.level} xp={profile.xp} xpToNext={profile.xp_to_next} />

      <StreakCard />

      <TodaysMission attributes={attributes} onLog={async (drill, difficulty) => { await logTrainingSession(drill, difficulty); }} />

      <div className="rounded-xl border border-line bg-surface pt-8 pb-6">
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

      <Link
        href="/career"
        className="flex items-center justify-between rounded-xl border border-line bg-surface p-4"
      >
        <div>
          <p className="font-display text-sm font-bold text-paper">Career Roadmap</p>
          <p className="text-xs text-muted">See the full journey from Las Vegas to Club Tijuana</p>
        </div>
        <span className="text-muted">→</span>
      </Link>
    </main>
  );
}
