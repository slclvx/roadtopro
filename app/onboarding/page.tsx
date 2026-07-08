"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { assessments, onboardingQuizQuestions } from "@/lib/data/assessments";
import { computeAttributesFromAssessment } from "@/lib/onboarding";
import { computeOverall } from "@/lib/ovr";
import { usePlayerData } from "@/lib/usePlayerData";
import { attributeLabels } from "@/lib/data/drills";

export default function OnboardingPage() {
  const router = useRouter();
  const { completeOnboarding } = usePlayerData();
  const [step, setStep] = useState(0); // 0..7 tests, 8 = summary
  const [results, setResults] = useState<Record<string, number>>({});
  const [inputValue, setInputValue] = useState("");
  const [quizAnswers, setQuizAnswers] = useState<(number | null)[]>(Array(onboardingQuizQuestions.length).fill(null));
  const [saving, setSaving] = useState(false);

  const total = assessments.length;
  const current = assessments[step];
  const isSummary = step >= total;

  const computedAttributes = useMemo(() => computeAttributesFromAssessment(results), [results]);
  const computedOverall = useMemo(() => computeOverall(computedAttributes), [computedAttributes]);

  const handleNext = () => {
    if (current.inputType === "quiz") {
      const correct = quizAnswers.filter((a, i) => a === onboardingQuizQuestions[i].correctIndex).length;
      setResults((r) => ({ ...r, [current.id]: correct }));
    } else {
      const val = parseFloat(inputValue);
      setResults((r) => ({ ...r, [current.id]: isNaN(val) ? 0 : val }));
    }
    setInputValue("");
    setStep((s) => s + 1);
  };

  const handleSkip = () => {
    setInputValue("");
    setStep((s) => s + 1);
  };

  const handleFinish = async () => {
    setSaving(true);
    await completeOnboarding(computedAttributes);
    setSaving(false);
    router.push("/");
  };

  if (isSummary) {
    return (
      <main className="px-4 pt-6 space-y-4">
        <div>
          <p className="font-mono text-[10px] tracking-[0.3em] text-xolos-red uppercase">Academy Evaluation</p>
          <h1 className="font-display text-lg font-bold text-paper -mt-0.5">Your Estimated Ratings</h1>
          <p className="text-xs text-muted mt-1">
            These are estimates based on your self-reported test results — a starting point for in-app progression,
            not a professional scouting evaluation.
          </p>
        </div>

        <div className="rounded-xl border border-gold bg-gold/10 p-4 text-center">
          <p className="font-mono text-3xl font-bold text-gold">{computedOverall}</p>
          <p className="text-[10px] text-muted uppercase tracking-widest">Starting OVR</p>
        </div>

        <div className="rounded-xl border border-line bg-surface p-4 space-y-2">
          {Object.entries(computedAttributes)
            .filter(([k]) => k !== "player_id")
            .map(([k, v]) => (
              <div key={k} className="flex justify-between text-xs">
                <span className="text-muted">{attributeLabels[k]}</span>
                <span className="font-mono text-paper">{v}</span>
              </div>
            ))}
        </div>

        <button
          onClick={handleFinish}
          disabled={saving}
          className="w-full rounded-lg bg-xolos-red text-paper font-display font-bold text-sm py-3 disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save & Enter the Academy"}
        </button>
      </main>
    );
  }

  return (
    <main className="px-4 pt-6 space-y-4">
      <div>
        <p className="font-mono text-[10px] tracking-[0.3em] text-xolos-red uppercase">
          Academy Evaluation — Test {step + 1} of {total}
        </p>
        <h1 className="font-display text-lg font-bold text-paper -mt-0.5 flex items-center gap-2">
          <span>{current.icon}</span> {current.title}
        </h1>
      </div>

      <div className="h-1.5 w-full rounded-full bg-ink overflow-hidden">
        <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${(step / total) * 100}%` }} />
      </div>

      <div className="rounded-xl border border-line bg-surface p-4 space-y-4">
        <p className="text-sm text-paper/90">{current.instructions}</p>

        {current.inputType === "quiz" ? (
          <div className="space-y-3">
            {onboardingQuizQuestions.map((q, qi) => (
              <div key={qi}>
                <p className="text-xs text-paper/90 mb-1.5">{q.question}</p>
                <div className="space-y-1.5">
                  {q.options.map((opt, oi) => (
                    <button
                      key={oi}
                      onClick={() =>
                        setQuizAnswers((prev) => prev.map((v, i) => (i === qi ? oi : v)))
                      }
                      className={`w-full text-left rounded-lg border px-2.5 py-1.5 text-xs ${
                        quizAnswers[qi] === oi ? "border-gold bg-gold/10 text-gold" : "border-line text-paper/80"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <label className="text-xs text-muted uppercase tracking-wide">{current.inputLabel}</label>
            <div className="flex items-center gap-2 mt-1">
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                min={current.min}
                max={current.max}
                placeholder="0"
                className="w-24 rounded-lg border border-line bg-ink px-3 py-2 text-sm text-paper outline-none focus:border-gold"
              />
              <span className="text-xs text-muted">{current.inputUnit}</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <button onClick={handleSkip} className="flex-1 rounded-lg border border-line text-muted font-display text-sm py-2.5">
          Skip
        </button>
        <button
          onClick={handleNext}
          className="flex-[2] rounded-lg bg-xolos-red text-paper font-display font-bold text-sm py-2.5"
        >
          {step === total - 1 ? "See Results" : "Next Test"}
        </button>
      </div>
    </main>
  );
}
