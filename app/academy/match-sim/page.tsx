"use client";

import Link from "next/link";
import { matchScenarios } from "@/lib/data/matchScenarios";
import QuizCard from "@/components/QuizCard";

export default function MatchSimPage() {
  return (
    <main className="px-4 pt-6 space-y-4">
      <Link href="/academy" className="text-xs text-muted">← Academy</Link>
      <div>
        <p className="font-mono text-[10px] tracking-[0.3em] text-xolos-red uppercase">Soccer School</p>
        <h1 className="font-display text-lg font-bold text-paper -mt-0.5">Match Simulation</h1>
        <p className="text-xs text-muted mt-1">Real in-match decisions. Pick an option to see the outcome.</p>
      </div>

      <div className="space-y-3">
        {matchScenarios.map((s) => (
          <QuizCard
            key={s.id}
            prompt={s.situation}
            options={s.options}
            correctIndex={s.correctIndex}
            explanation={s.explanation}
          />
        ))}
      </div>
    </main>
  );
}
