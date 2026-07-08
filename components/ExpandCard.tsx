"use client";

import { useState } from "react";
import { ReactNode } from "react";

export default function ExpandCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-line bg-surface overflow-hidden">
      <button onClick={() => setOpen((o) => !o)} className="w-full text-left px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <span className="font-display text-sm font-bold text-paper">{title}</span>
          {subtitle && <p className="text-xs text-muted italic">{subtitle}</p>}
        </div>
        <span className={`text-muted text-xs transition-transform shrink-0 ${open ? "rotate-180" : ""}`}>▾</span>
      </button>
      {open && <div className="px-4 pb-4 border-t border-line pt-3 space-y-3 text-sm">{children}</div>}
    </div>
  );
}
