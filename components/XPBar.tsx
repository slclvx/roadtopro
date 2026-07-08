export default function XPBar({ level, xp, xpToNext }: { level: number; xp: number; xpToNext: number }) {
  const pct = Math.min(100, Math.round((xp / xpToNext) * 100));
  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="font-display text-sm font-bold text-paper">Level {level}</span>
        <span className="font-mono text-xs text-muted">
          {xp} / {xpToNext} XP
        </span>
      </div>
      <div className="h-2.5 w-full rounded-full bg-ink overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-xolos-red to-gold transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
