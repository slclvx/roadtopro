"use client";

export type Difficulty = "Easy" | "Moderate" | "Hard" | "Exhausting";

const options: { value: Difficulty; emoji: string }[] = [
  { value: "Easy", emoji: "😄" },
  { value: "Moderate", emoji: "🙂" },
  { value: "Hard", emoji: "😓" },
  { value: "Exhausting", emoji: "🥵" },
];

export default function DifficultyPicker({ onSelect }: { onSelect: (d: Difficulty) => void }) {
  return (
    <div className="space-y-1.5">
      <p className="text-xs text-paper/90">How difficult was today&rsquo;s session?</p>
      <div className="grid grid-cols-4 gap-1.5">
        {options.map((o) => (
          <button
            key={o.value}
            onClick={() => onSelect(o.value)}
            className="flex flex-col items-center gap-0.5 rounded-lg border border-line bg-ink py-2 active:border-gold"
          >
            <span className="text-lg">{o.emoji}</span>
            <span className="text-[9px] text-muted">{o.value}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
