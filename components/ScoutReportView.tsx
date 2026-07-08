import { ScoutReport } from "@/lib/types";

const rows: { key: keyof Pick<ScoutReport, "technical" | "physical" | "mental" | "creativity">; label: string }[] = [
  { key: "technical", label: "Technical" },
  { key: "physical", label: "Physical" },
  { key: "mental", label: "Mental" },
  { key: "creativity", label: "Creativity" },
];

export default function ScoutReportView({ report }: { report: ScoutReport }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-4 space-y-3">
      <div className="flex items-center justify-between">
        <p className="font-display text-sm font-bold text-paper">Scout Report</p>
        <p className="font-mono text-[10px] text-muted">{new Date(report.created_at).toLocaleDateString()}</p>
      </div>

      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.key}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-muted">{r.label}</span>
              <span className="font-mono text-paper">{report[r.key]}/10</span>
            </div>
            <div className="h-1.5 rounded-full bg-ink overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-xolos-red to-gold" style={{ width: `${report[r.key] * 10}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg bg-ink/40 border border-line px-3 py-2">
        <p className="text-[10px] font-display font-bold text-xolos-red uppercase tracking-wide mb-0.5">Weakness</p>
        <p className="text-xs text-paper/80">{report.weakness}</p>
      </div>
      <div className="rounded-lg bg-ink/40 border border-line px-3 py-2">
        <p className="text-[10px] font-display font-bold text-turf uppercase tracking-wide mb-0.5">Recommended Training</p>
        <p className="text-xs text-paper/80">{report.recommendation}</p>
      </div>

      <p className="text-[10px] text-muted text-center pt-1">
        Generated from in-app training data — not a professional scouting evaluation.
      </p>
    </div>
  );
}
