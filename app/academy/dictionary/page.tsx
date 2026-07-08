"use client";

import Link from "next/link";
import { useState } from "react";
import { dictionary } from "@/lib/data/dictionary";

export default function DictionaryPage() {
  const [query, setQuery] = useState("");
  const filtered = dictionary.filter(
    (d) =>
      d.english.toLowerCase().includes(query.toLowerCase()) ||
      d.spanish.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="px-4 pt-6 space-y-4">
      <Link href="/academy" className="text-xs text-muted">← Academy</Link>
      <div>
        <p className="font-mono text-[10px] tracking-[0.3em] text-xolos-red uppercase">Soccer School</p>
        <h1 className="font-display text-lg font-bold text-paper -mt-0.5">Spanish Dictionary</h1>
      </div>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search a term..."
        className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-paper placeholder:text-muted outline-none focus:border-gold"
      />

      <div className="space-y-2">
        {filtered.map((d) => (
          <div key={d.english} className="rounded-xl border border-line bg-surface p-3.5">
            <div className="flex items-baseline justify-between">
              <span className="font-display text-sm font-bold text-gold">{d.spanish}</span>
              <span className="text-xs text-muted">{d.english}</span>
            </div>
            <p className="font-mono text-[11px] text-muted mt-0.5">{d.pronunciation}</p>
            <p className="text-xs text-paper/80 mt-1.5">{d.meaning}</p>
            <p className="text-xs text-paper/60 italic mt-1">&ldquo;{d.example}&rdquo;</p>
          </div>
        ))}
        {filtered.length === 0 && <p className="text-xs text-muted text-center py-4">No terms match your search.</p>}
      </div>
    </main>
  );
}
