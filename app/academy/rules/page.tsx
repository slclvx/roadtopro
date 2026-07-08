import Link from "next/link";
import ExpandCard from "@/components/ExpandCard";
import { rules } from "@/lib/data/rules";

export default function RulesPage() {
  return (
    <main className="px-4 pt-6 space-y-4">
      <Link href="/academy" className="text-xs text-muted">← Academy</Link>
      <div>
        <p className="font-mono text-[10px] tracking-[0.3em] text-xolos-red uppercase">Soccer School</p>
        <h1 className="font-display text-lg font-bold text-paper -mt-0.5">Rules</h1>
      </div>

      <div className="space-y-2.5">
        {rules.map((r) => (
          <ExpandCard key={r.id} title={r.name} subtitle={r.nameEs}>
            <p className="text-paper/90">{r.summary}</p>
            <ul className="list-disc list-inside space-y-1 text-xs text-paper/80">
              {r.details.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
            <div>
              <p className="text-xs font-display font-bold text-gold uppercase tracking-wide mb-1">For a CAM</p>
              <p className="text-xs text-paper/80">{r.camRelevance}</p>
            </div>
          </ExpandCard>
        ))}
      </div>
    </main>
  );
}
