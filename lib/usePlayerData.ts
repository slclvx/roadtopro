"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { PlayerProfile, PlayerAttributes, Drill } from "@/lib/types";
import { defaultProfile, defaultAttributes } from "@/lib/defaults";

export function usePlayerData() {
  const [profile, setProfile] = useState<PlayerProfile>(defaultProfile);
  const [attributes, setAttributes] = useState<PlayerAttributes>(defaultAttributes);
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(false);

  const load = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }
    try {
      const [{ data: p, error: pErr }, { data: a, error: aErr }] = await Promise.all([
        supabase.from("player_profile").select("*").eq("id", 1).single(),
        supabase.from("player_attributes").select("*").eq("player_id", 1).single(),
      ]);
      if (!pErr && p) setProfile(p as PlayerProfile);
      if (!aErr && a) setAttributes(a as PlayerAttributes);
      if (!pErr && !aErr) setConnected(true);
    } catch (e) {
      console.error("Failed to load player data", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const logTrainingSession = useCallback(
    async (drill: Drill, notes?: string) => {
      // Compute new attributes, clamped 0-99
      const nextAttributes: PlayerAttributes = { ...attributes };
      for (const [key, gain] of Object.entries(drill.statGains)) {
        const k = key as keyof PlayerAttributes;
        const current = (nextAttributes[k] as number) ?? 0;
        (nextAttributes[k] as number) = Math.min(99, current + (gain ?? 0));
      }

      // Compute new XP / level / overall
      let xp = profile.xp + drill.xp;
      let level = profile.level;
      let xpToNext = profile.xp_to_next;
      while (xp >= xpToNext) {
        xp -= xpToNext;
        level += 1;
        xpToNext = Math.round(xpToNext * 1.15);
      }

      const attrValues = Object.entries(nextAttributes).filter(([k]) => k !== "player_id");
      const overall = Math.round(
        attrValues.reduce((sum, [, v]) => sum + (v as number), 0) / attrValues.length
      );

      const nextProfile: PlayerProfile = { ...profile, xp, level, xp_to_next: xpToNext, overall };

      setAttributes(nextAttributes);
      setProfile(nextProfile);

      if (isSupabaseConfigured) {
        try {
          await supabase.from("training_sessions").insert({
            drill_id: drill.id,
            drill_name: drill.name,
            category: drill.category,
            duration_minutes: drill.durationMinutes,
            xp_earned: drill.xp,
            stat_gains: drill.statGains,
            notes: notes ?? null,
          });
          await supabase.from("player_attributes").update(nextAttributes).eq("player_id", 1);
          await supabase
            .from("player_profile")
            .update({ xp, level, xp_to_next: xpToNext, overall })
            .eq("id", 1);
        } catch (e) {
          console.error("Failed to save training session", e);
        }
      }

      return { leveledUp: level > profile.level, nextProfile };
    },
    [attributes, profile]
  );

  return { profile, attributes, loading, connected, logTrainingSession, reload: load };
}
