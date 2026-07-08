"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePlayerData } from "@/lib/usePlayerData";
import { calculateAge } from "@/lib/utils";
import { PlayerProfile } from "@/lib/types";

const positionOptions = ["GK", "CB", "FB", "CDM", "CM", "CAM", "Winger", "ST"];
const footOptions = ["Right", "Left", "Both"];

export default function ProfilePage() {
  const { profile, connected, updateProfile } = usePlayerData();
  const [form, setForm] = useState<PlayerProfile>(profile);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => setForm(profile), [profile]);

  const age = calculateAge(form.date_of_birth) ?? form.age;

  const set = <K extends keyof PlayerProfile>(key: K, value: PlayerProfile[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSave = async () => {
    setSaving(true);
    await updateProfile({ ...form, age });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <main className="px-4 pt-6 space-y-4">
      <div>
        <p className="font-mono text-[10px] tracking-[0.3em] text-xolos-red uppercase">Settings</p>
        <h1 className="font-display text-lg font-bold text-paper -mt-0.5">Player Profile</h1>
      </div>

      {!connected && (
        <div className="rounded-lg border border-gold/30 bg-gold/5 px-3 py-2 text-xs text-gold">
          Not connected to Supabase — edits here won&rsquo;t be saved between visits.
        </div>
      )}

      <div className="rounded-xl border border-line bg-surface p-4 space-y-3">
        <Field label="Name">
          <input value={form.name} onChange={(e) => set("name", e.target.value)} className={inputClass} />
        </Field>

        <Field label="Date of Birth">
          <input
            type="date"
            value={form.date_of_birth ?? ""}
            onChange={(e) => set("date_of_birth", e.target.value || null)}
            className={inputClass}
          />
          <p className="text-[10px] text-muted mt-1">Calculated age: {age ?? "—"}</p>
        </Field>

        <Field label="Height">
          <input value={form.height} onChange={(e) => set("height", e.target.value)} className={inputClass} placeholder="5'7&quot;-5'8&quot;" />
        </Field>

        <Field label="Weight (lbs)">
          <input
            type="number"
            value={form.weight_lbs ?? ""}
            onChange={(e) => set("weight_lbs", e.target.value ? Number(e.target.value) : null)}
            className={inputClass}
          />
        </Field>

        <Field label="Preferred Foot">
          <select value={form.preferred_foot} onChange={(e) => set("preferred_foot", e.target.value)} className={inputClass}>
            {footOptions.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </Field>

        <Field label="Primary Position">
          <select value={form.position} onChange={(e) => set("position", e.target.value)} className={inputClass}>
            {positionOptions.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </Field>

        <Field label="Secondary Position">
          <select
            value={form.secondary_position ?? ""}
            onChange={(e) => set("secondary_position", e.target.value || null)}
            className={inputClass}
          >
            <option value="">None</option>
            {positionOptions.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </Field>

        <Field label="Current Club / Team">
          <input value={form.club ?? ""} onChange={(e) => set("club", e.target.value)} className={inputClass} />
        </Field>

        <Field label="Jersey Number">
          <input
            type="number"
            value={form.jersey_number ?? ""}
            onChange={(e) => set("jersey_number", e.target.value ? Number(e.target.value) : null)}
            className={inputClass}
          />
        </Field>

        <Field label="Nationality">
          <input value={form.nationality ?? ""} onChange={(e) => set("nationality", e.target.value)} className={inputClass} />
        </Field>

        <Field label="City">
          <input value={form.city ?? ""} onChange={(e) => set("city", e.target.value)} className={inputClass} />
        </Field>
      </div>

      <button
        onClick={handleSave}
        disabled={saving}
        className="w-full rounded-lg bg-xolos-red text-paper font-display font-bold text-sm py-3 disabled:opacity-60"
      >
        {saved ? "Saved ✓" : saving ? "Saving..." : "Save Profile"}
      </button>

      <Link href="/onboarding" className="block text-center text-xs text-muted underline underline-offset-2">
        Retake the Academy Evaluation
      </Link>
    </main>
  );
}

const inputClass =
  "w-full rounded-lg border border-line bg-ink px-3 py-2 text-sm text-paper outline-none focus:border-gold";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-[10px] text-muted uppercase tracking-wide">{label}</label>
      <div className="mt-1">{children}</div>
    </div>
  );
}
