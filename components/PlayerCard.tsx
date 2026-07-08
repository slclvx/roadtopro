import { PlayerProfile } from "@/lib/types";

export default function PlayerCard({ player }: { player: PlayerProfile }) {
  return (
    <div className="relative rounded-2xl border border-line bg-surface overflow-hidden">
      {/* stamp watermark */}
      <div className="stamp pointer-events-none select-none absolute -right-6 top-6 border-2 border-gold/40 text-gold/40 text-[10px] font-display font-bold px-3 py-1 rounded">
        SCOUT FILE
      </div>

      <div className="p-5 pb-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-[10px] tracking-[0.25em] text-muted uppercase">Confidential · Player Dossier</p>
            <h1 className="font-display text-2xl font-bold text-paper mt-1">{player.name}</h1>
            <p className="text-sm text-gold font-medium mt-0.5">
              {player.position} <span className="text-muted">/ {player.position_es}</span>
            </p>
          </div>
          <div className="flex flex-col items-center justify-center h-16 w-16 rounded-full border-2 border-gold bg-ink shrink-0">
            <span className="font-mono text-2xl font-bold text-gold leading-none">{player.overall}</span>
            <span className="font-mono text-[9px] text-muted tracking-widest">OVR</span>
          </div>
        </div>

        <p className="text-xs text-muted italic mt-3">&ldquo;{player.play_style}&rdquo;</p>
      </div>

      <div className="perforated h-3 bg-ink border-y border-line" />

      <div className="grid grid-cols-3 divide-x divide-line bg-ink/40">
        <Fact label="Age" value={`${player.age}`} />
        <Fact label="Foot" value={player.preferred_foot} />
        <Fact label="Height" value={player.height} />
      </div>

      <p className="px-5 py-2 text-[10px] text-muted text-center border-t border-line bg-ink/20">
        OVR tracks training progress in this app — it is not a professional scouting evaluation.
      </p>
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-3">
      <span className="font-mono text-sm font-bold text-paper">{value}</span>
      <span className="text-[10px] text-muted uppercase tracking-wide">{label}</span>
    </div>
  );
}
