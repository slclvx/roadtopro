"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { PlayerAttributes, PlayerProfile, ScoutReport, Achievement } from "@/lib/types";
import { achievementDefs } from "@/lib/data/achievements";
import { drills } from "@/lib/data/drills";
import { computeScoutReport } from "@/lib/scoutReport";

export function useProfileData(profile: PlayerProfile, attributes: PlayerAttributes) {
  const [achievements, setAchievements] = useState<Achievement[]>(
    achievementDefs.map((a) => ({ key: a.key, name: a.name, description: a.description, unlocked: false, unlocked_at: null }))
  );
  const [reports, setReports] = useState<ScoutReport[]>([]);
  const [loading, setLoading] = useState(true);

  const evaluateAutoAchievements = useCallback(
    async (existing: Achievement[]) => {
      if (!isSupabaseConfigured) return existing;

      const { count: sessionCount } = await supabase
        .from("training_sessions")
        .select("*", { count: "exact", head: true });

      const { data: camSessions } = await supabase
        .from("training_sessions")
        .select("drill_id")
        .eq("category", "CAM Academy");

      const camDrillIds = new Set((camSessions ?? []).map((s: any) => s.drill_id));
      const totalCamDrills = drills.filter((d) => d.category === "CAM Academy").length;

      const shouldUnlock: Record<string, boolean> = {
        "first-touches": (sessionCount ?? 0) >= 10,
        "hundred-sessions": (sessionCount ?? 0) >= 100,
        "cam-master": totalCamDrills > 0 && camDrillIds.size >= totalCamDrills,
        "xolos-dreamer": profile.overall >= 70,
      };

      const updated = [...existing];
      for (let i = 0; i < updated.length; i++) {
        const key = updated[i].key;
        if (key in shouldUnlock && shouldUnlock[key] && !updated[i].unlocked) {
          updated[i] = { ...updated[i], unlocked: true, unlocked_at: new Date().toISOString() };
          try {
            await supabase
              .from("achievements")
              .update({ unlocked: true, unlocked_at: updated[i].unlocked_at })
              .eq("key", key);
          } catch (e) {
            console.error("Failed to persist achievement", e);
          }
        }
      }
      return updated;
    },
    [profile.overall]
  );

  const load = useCallback(async () => {
    setLoading(true);
    if (isSupabaseConfigured) {
      try {
        const { data: achData } = await supabase.from("achievements").select("*");
        let merged = achievementDefs.map((def) => {
          const row = (achData ?? []).find((r: any) => r.key === def.key);
          return {
            key: def.key,
            name: def.name,
            description: def.description,
            unlocked: row?.unlocked ?? false,
            unlocked_at: row?.unlocked_at ?? null,
          };
        });
        merged = await evaluateAutoAchievements(merged);
        setAchievements(merged);

        const { data: reportData } = await supabase
          .from("scout_reports")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(12);
        setReports((reportData as ScoutReport[]) ?? []);
      } catch (e) {
        console.error("Failed to load profile data", e);
      }
    }
    setLoading(false);
  }, [evaluateAutoAchievements]);

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const markManual = useCallback(async (key: string) => {
    setAchievements((prev) =>
      prev.map((a) => (a.key === key ? { ...a, unlocked: true, unlocked_at: new Date().toISOString() } : a))
    );
    if (isSupabaseConfigured) {
      try {
        await supabase.from("achievements").update({ unlocked: true, unlocked_at: new Date().toISOString() }).eq("key", key);
      } catch (e) {
        console.error("Failed to mark achievement", e);
      }
    }
  }, []);

  const generateScoutReport = useCallback(async () => {
    const computed = computeScoutReport(attributes);
    const newReport: ScoutReport = {
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      ...computed,
    };
    setReports((prev) => [newReport, ...prev].slice(0, 12));
    if (isSupabaseConfigured) {
      try {
        await supabase.from("scout_reports").insert(computed);
      } catch (e) {
        console.error("Failed to save scout report", e);
      }
    }
    return newReport;
  }, [attributes]);

  return { achievements, reports, loading, markManual, generateScoutReport, reload: load };
}
