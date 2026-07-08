"use client";

import { useState } from "react";

type Option = { label: string; outcome?: string };

export default function QuizCard({
  prompt,
  category,
  options,
  correctIndex,
  explanation,
  onAnswer,
}: {
  prompt: string;
  category?: string;
  options: Option[];
  correctIndex: number;
  explanation: string;
  onAnswer?: (correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    onAnswer?.(i === correctIndex);
  };

  return (
    <div className="rounded-xl border border-line bg-surface p-4 space-y-3">
      {category && (
        <span className="text-[10px] font-mono uppercase tracking-wide text-gold border border-gold/40 px-1.5 py-0.5 rounded">
          {category}
        </span>
      )}
      <p className="text-sm text-paper font-medium">{prompt}</p>

      <div className="space-y-2">
        {options.map((opt, i) => {
          const isSelected = selected === i;
          const isCorrect = i === correctIndex;
          const showState = selected !== null;
          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={selected !== null}
              className={`w-full text-left rounded-lg border px-3 py-2 text-xs transition-colors ${
                showState && isCorrect
                  ? "border-turf bg-turf/10 text-turf"
                  : showState && isSelected && !isCorrect
                  ? "border-xolos-red bg-xolos-red/10 text-xolos-red"
                  : "border-line text-paper/80"
              }`}
            >
              <span className="font-mono mr-1.5 text-muted">{String.fromCharCode(65 + i)}.</span>
              {opt.label}
              {showState && isSelected && opt.outcome && (
                <p className="mt-1 text-[11px] text-paper/60">{opt.outcome}</p>
              )}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="rounded-lg bg-ink/50 border border-line px-3 py-2">
          <p className="text-[10px] font-display font-bold text-gold uppercase tracking-wide mb-1">
            {selected === correctIndex ? "Correct" : "Explanation"}
          </p>
          <p className="text-xs text-paper/80">{explanation}</p>
        </div>
      )}
    </div>
  );
}
