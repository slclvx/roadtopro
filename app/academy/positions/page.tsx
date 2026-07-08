import Link from "next/link";
import ExpandCard from "@/components/ExpandCard";
import { positions } from "@/lib/data/positions";

export default function PositionsPage() {
  return (
    <main className="px-4 pt-6 space-y-4">
      <Link href="/academy" className="text-xs text-muted">← Academy</Link>
      <div>
        <p className="font-mono text-[10px] tracking-[0.3em] text-xolos-red uppercase">Soccer School</p>
        <h1 className="font-display text-lg font-bold text-paper -mt-0.5">Positions</h1>
      </div>

      <div className="space-y-2.5">
        {positions.map((p) => (
          <ExpandCard key={p.id} title={p.name} subtitle={p.nameEs}>
            <p className="text-paper/90">{p.role}</p>
            <div>
              <p className="text-xs font-display font-bold text-muted uppercase tracking-wide mb-1">Responsibilities</p>
              <ul className="list-disc list-inside space-y-1 text-xs text-paper/80">
                {p.responsibilities.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-display font-bold text-muted uppercase tracking-wide mb-1">Key Skills</p>
              <div className="flex flex-wrap gap-1.5">
                {p.keySkills.map((s) => (
                  <span key={s} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-ink border border-line text-turf">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-display font-bold text-muted uppercase tracking-wide mb-1">Common Mistakes</p>
              <ul className="list-disc list-inside space-y-1 text-xs text-paper/80">
                {p.commonMistakes.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-display font-bold text-gold uppercase tracking-wide mb-1">Players to Study</p>
              <p className="text-xs text-paper/80">{p.playersToStudy.join(" · ")}</p>
            </div>
          </ExpandCard>
        ))}
      </div>
    </main>
  );
}
