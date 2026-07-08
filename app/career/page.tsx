"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { CareerChapter } from "@/lib/types";
import { defaultCareer } from "@/lib/defaults";

const statusStyles: Record<string, string> = {
  current: "border-gold bg-gold/10 text-gold",
  complete: "border-turf bg-turf/10 text-turf",
  locked: "border-line bg-ink/40 text-muted",
};

const statusLabel: Record<string, string> = {
  current: "In Progress",
  complete: "Complete",
  locked: "Locked",
};

export default function CareerPage() {
  const [chapters, setChapters] = useState<CareerChapter[]>(defaultCareer);

  useEffect(() => {
    (async () => {
      try {
        const { data, error } = await supabase
          .from("career_chapters")
          .select("*")
          .order("sort_order", { ascending: true });
        if (!error && data && data.length) setChapters(data as CareerChapter[]);
      } catch (e) {
        console.error("Failed to load career chapters", e);
      }
    })();
  }, []);

  return (
    <main className="px-4 pt-6 space-y-4">
      <div>
        <p className="font-mono text-[10px] tracking-[0.3em] text-xolos-red uppercase">Career Mode</p>
        <h1 className="font-display text-lg font-bold text-paper -mt-0.5">The Journey Timeline</h1>
      </div>

      <div className="rounded-lg border border-line bg-surface/60 px-3 py-2 text-xs text-muted leading-relaxed">
        This is a guide, not a guarantee. Ages and ratings are an example path — the real journey will move faster,
        slower, or in a different order depending on how development actually goes.
      </div>

      <div className="relative pl-6">
        <div className="absolute left-[9px] top-2 bottom-2 w-px bg-line" />
        <div className="space-y-5">
          {chapters.map((c) => (
            <div key={c.id} className="relative">
              <div
                className={`absolute -left-6 top-1.5 h-3.5 w-3.5 rounded-full border-2 ${
                  c.status === "current"
                    ? "border-gold bg-gold"
                    : c.status === "complete"
                    ? "border-turf bg-turf"
                    : "border-line bg-ink"
                }`}
              />
              <div className="rounded-xl border border-line bg-surface p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[10px] text-muted uppercase tracking-wide">{c.age_range}</span>
                  <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${statusStyles[c.status]}`}>
                    {statusLabel[c.status]}
                  </span>
                </div>
                <h2 className="font-display text-base font-bold text-paper">{c.chapter_title}</h2>
                <p className="text-sm text-gold mt-0.5">{c.team}</p>
                {c.league && <p className="text-xs text-muted">{c.league}</p>}
                <p className="text-sm text-paper/90 mt-2">{c.goal}</p>
                {c.rating_range && (
                  <p className="font-mono text-xs text-muted mt-2">OVR {c.rating_range}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
