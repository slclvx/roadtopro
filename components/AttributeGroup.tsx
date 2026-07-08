"use client";

import { useState } from "react";
import { PlayerAttributes } from "@/lib/types";
import { attributeLabels } from "@/lib/data/drills";

export default function AttributeGroup({
  label,
  icon,
  attrs,
  attributes,
}: {
  label: string;
  icon: string;
  attrs: string[];
  attributes: PlayerAttributes;
}) {
  const [open, setOpen] = useState(false);
  const values = attrs.map((a) => (attributes as any)[a] as number);
  const avg = Math.round(values.reduce((a, b) => a + b, 0) / values.length);

  return (
    <div className="rounded-xl border border-line bg-surface overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3"
      >
        <span className="flex items-center gap-2 font-display text-sm font-bold text-paper">
          <span>{icon}</span>
          {label}
        </span>
        <span className="flex items-center gap-2">
          <span className="font-mono text-sm font-bold text-gold">{avg}</span>
          <span className={`text-muted text-xs transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
        </span>
      </button>
      {open && (
        <div className="px-4 pb-4 space-y-2.5 border-t border-line pt-3">
          {attrs.map((a) => (
            <div key={a}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted">{attributeLabels[a]}</span>
                <span className="font-mono text-paper">{(attributes as any)[a]}</span>
              </div>
              <div className="h-1.5 rounded-full bg-ink overflow-hidden">
                <div
                  className="h-full rounded-full bg-turf"
                  style={{ width: `${(attributes as any)[a]}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
