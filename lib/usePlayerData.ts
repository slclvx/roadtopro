"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { PlayerProfile, PlayerAttributes, Drill } from "@/lib/types";
import { defaultProfile, defaultAttributes } from "@/lib/defaults";
import { computeOverall } from "@/lib/ovr";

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
      if (!pErr && p) {
        // Self-heal: always trust the computed overall over whatever is stored
        const healedOverall = a ? computeOverall(a as PlayerAttributes) : (p as PlayerProfile).overall;
        setProfile({ ...(p as PlayerProfile), overall: healedOverall });
      }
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

  const recordHistorySnapshot = useCallback(async (attrs: PlayerAttributes, overall: number) => {
    if (!isSupabaseConfigured) return;
    try {
      const { player_id, ...rest } = attrs;
      await supabase.from("attribute_history").insert({ ...rest, overall });
    } catch (e) {
      console.error("Failed to record attribute history snapshot", e);
    }
  }, []);

  const logTrainingSession = useCallback(
    async (drill: Drill, difficulty?: string, notes?: string) => {
      // Compute new attributes, clamped 0-99
      const nextAttributes: PlayerAttributes = { ...attributes };
      for (const [key, gain] of Object.entries(drill.statGains)) {
        const k = key as keyof PlayerAttributes;
        const current = (nextAttributes[k] as number) ?? 0;
        (nextAttributes[k] as number) = Math.min(99, current + (gain ?? 0));
      }

      // Compute new XP / level
      let xp = profile.xp + drill.xp;
      let level = profile.level;
      let xpToNext = profile.xp_to_next;
      while (xp >= xpToNext) {
        xp -= xpToNext;
        level += 1;
        xpToNext = Math.round(xpToNext * 1.15);
      }

      const overall = computeOverall(nextAttributes);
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
            difficulty: difficulty ?? null,
          });
          await supabase.from("player_attributes").update(nextAttributes).eq("player_id", 1);
          await supabase
            .from("player_profile")
            .update({ xp, level, xp_to_next: xpToNext, overall })
            .eq("id", 1);
          await recordHistorySnapshot(nextAttributes, overall);
        } catch (e) {
          console.error("Failed to save training session", e);
        }
      }

      return { leveledUp: level > profile.level, nextProfile };
    },
    [attributes, profile, recordHistorySnapshot]
  );

  const updateProfile = useCallback(async (partial: Partial<PlayerProfile>) => {
    setProfile((prev) => ({ ...prev, ...partial }));
    if (isSupabaseConfigured) {
      try {
        await supabase.from("player_profile").update(partial).eq("id", 1);
      } catch (e) {
        console.error("Failed to update profile", e);
      }
    }
  }, []);

  const completeOnboarding = useCallback(
    async (newAttributes: PlayerAttributes) => {
      const overall = computeOverall(newAttributes);
      setAttributes(newAttributes);
      setProfile((prev) => ({ ...prev, overall, onboarding_completed: true }));
      if (isSupabaseConfigured) {
        try {
          await supabase.from("player_attributes").update(newAttributes).eq("player_id", 1);
          await supabase.from("player_profile").update({ overall, onboarding_completed: true }).eq("id", 1);
          await recordHistorySnapshot(newAttributes, overall);
        } catch (e) {
          console.error("Failed to save onboarding results", e);
        }
      }
    },
    [recordHistorySnapshot]
  );

  return { profile, attributes, loading, connected, logTrainingSession, updateProfile, completeOnboarding, reload: load };
}
