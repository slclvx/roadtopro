"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { quizQuestions } from "@/lib/data/quizzes";
import QuizCard from "@/components/QuizCard";

const categories = ["All", "Beginner", "Intermediate", "Advanced"] as const;

export default function QuizzesPage() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [correct, setCorrect] = useState(0);
  const [answered, setAnswered] = useState(0);

  const visible = useMemo(
    () => (filter === "All" ? quizQuestions : quizQuestions.filter((q) => q.category === filter)),
    [filter]
  );

  return (
    <main className="px-4 pt-6 space-y-4">
      <Link href="/academy" className="text-xs text-muted">← Academy</Link>
      <div>
        <p className="font-mono text-[10px] tracking-[0.3em] text-xolos-red uppercase">Soccer School</p>
        <h1 className="font-display text-lg font-bold text-paper -mt-0.5">Soccer IQ Quizzes</h1>
      </div>

      {answered > 0 && (
        <div className="rounded-lg border border-gold/40 bg-gold/10 px-3 py-2 text-xs text-gold font-mono">
          Score this session: {correct}/{answered}
        </div>
      )}

      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-display font-bold border ${
              filter === c ? "border-gold bg-gold/10 text-gold" : "border-line text-muted"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {visible.map((q) => (
          <QuizCard
            key={q.id}
            prompt={q.question}
            category={q.category}
            options={q.options.map((o) => ({ label: o }))}
            correctIndex={q.correctIndex}
            explanation={q.explanation}
            onAnswer={(isCorrect) => {
              setAnswered((a) => a + 1);
              if (isCorrect) setCorrect((c) => c + 1);
            }}
          />
        ))}
      </div>
    </main>
  );
}
