import Link from "next/link";

const modules = [
  { href: "/academy/rules", title: "Rules", subtitle: "Offside, fouls, cards, set pieces", icon: "📋" },
  { href: "/academy/positions", title: "Positions", subtitle: "Role, skills, and pros to study for every position", icon: "🧩" },
  { href: "/academy/dictionary", title: "Spanish Dictionary", subtitle: "Football vocabulary for Mexico", icon: "🗣️" },
  { href: "/academy/quizzes", title: "Soccer IQ Quizzes", subtitle: "Beginner to advanced game-reading tests", icon: "🧠" },
  { href: "/academy/match-sim", title: "Match Simulation", subtitle: "Real in-game decisions, explained", icon: "🎮" },
];

export default function AcademyHubPage() {
  return (
    <main className="px-4 pt-6 space-y-4">
      <div>
        <p className="font-mono text-[10px] tracking-[0.3em] text-xolos-red uppercase">Soccer School</p>
        <h1 className="font-display text-lg font-bold text-paper -mt-0.5">The Academy</h1>
      </div>

      <div className="space-y-2.5">
        {modules.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            className="flex items-center gap-3 rounded-xl border border-line bg-surface p-4 active:scale-[0.99] transition-transform"
          >
            <span className="text-2xl">{m.icon}</span>
            <div>
              <p className="font-display text-sm font-bold text-paper">{m.title}</p>
              <p className="text-xs text-muted">{m.subtitle}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
