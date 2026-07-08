"use client";

import { useState } from "react";
import { Drill } from "@/lib/types";
import { attributeLabels } from "@/lib/data/drills";
import DifficultyPicker, { Difficulty } from "@/components/DifficultyPicker";

const difficultyColor: Record<string, string> = {
  Beginner: "text-turf border-turf/40",
  Intermediate: "text-gold border-gold/40",
  Advanced: "text-xolos-red border-xolos-red/40",
};

export default function DrillCard({
  drill,
  onLog,
}: {
  drill: Drill;
  onLog: (drill: Drill, difficulty: Difficulty) => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [logging, setLogging] = useState(false);
  const [logged, setLogged] = useState(false);
  const [asking, setAsking] = useState(false);

  const handleSelectDifficulty = async (difficulty: Difficulty) => {
    setLogging(true);
    setAsking(false);
    await onLog(drill, difficulty);
    setLogging(false);
    setLogged(true);
    setTimeout(() => setLogged(false), 2200);
  };

  return (
    <div className="rounded-xl border border-line bg-surface overflow-hidden">
      <button onClick={() => setOpen((o) => !o)} className="w-full text-left px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-bold text-paper">{drill.name}</span>
          </div>
          {drill.nameEs && <p className="text-xs text-muted italic">{drill.nameEs}</p>}
          <div className="flex items-center gap-2 mt-1.5">
            <span className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded border ${difficultyColor[drill.difficulty]}`}>
              {drill.difficulty}
            </span>
            <span className="text-[10px] font-mono text-muted">{drill.durationMinutes} min</span>
            <span className="text-[10px] font-mono text-gold">+{drill.xp} XP</span>
          </div>
        </div>
        <span className={`text-muted text-xs transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
      </button>

      {open && (
        <div className="px-4 pb-4 border-t border-line pt-3 space-y-3 text-sm">
          <p className="text-paper/90">{drill.purpose}</p>

          <div>
            <p className="text-xs font-display font-bold text-muted uppercase tracking-wide mb-1">Equipment</p>
            <p className="text-paper/80 text-xs">{drill.equipment}</p>
          </div>

          <div>
            <p className="text-xs font-display font-bold text-muted uppercase tracking-wide mb-1">Instructions</p>
            <ol className="list-decimal list-inside space-y-1 text-xs text-paper/80">
              {drill.instructions.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>

          <div>
            <p className="text-xs font-display font-bold text-muted uppercase tracking-wide mb-1">Common Mistakes</p>
            <ul className="list-disc list-inside space-y-1 text-xs text-paper/80">
              {drill.commonMistakes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-display font-bold text-muted uppercase tracking-wide mb-1">Pro Application</p>
            <p className="text-xs text-paper/80">{drill.proApplication}</p>
          </div>

          <div>
            <p className="text-xs font-display font-bold text-muted uppercase tracking-wide mb-1">Stat Gains</p>
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(drill.statGains).map(([k, v]) => (
                <span key={k} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-ink border border-line text-turf">
                  {attributeLabels[k]} +{v}
                </span>
              ))}
            </div>
          </div>

          {asking ? (
            <DifficultyPicker onSelect={handleSelectDifficulty} />
          ) : (
            <button
              onClick={() => setAsking(true)}
              disabled={logging || logged}
              className="w-full rounded-lg bg-xolos-red text-paper font-display font-bold text-sm py-2.5 mt-2 disabled:opacity-60 active:scale-[0.99] transition-transform"
            >
              {logged ? "Logged ✓" : logging ? "Logging..." : "Log This Session"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
