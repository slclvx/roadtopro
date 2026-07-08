"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { AttributeHistoryPoint } from "@/lib/types";
import { formatMonthLabel } from "@/lib/utils";

const lines = [
  { key: "overall", label: "OVR", color: "#D4AF37" },
  { key: "ball_control", label: "Ball Control", color: "#2F6B4F" },
  { key: "vision", label: "Vision", color: "#C81E3A" },
];

export default function AttributeHistoryChart({ history }: { history: AttributeHistoryPoint[] }) {
  if (history.length < 2) {
    return (
      <div className="rounded-xl border border-line bg-surface p-6 text-center text-xs text-muted">
        Log a few more training sessions to start seeing your progress graphed over time.
      </div>
    );
  }

  const data = [...history]
    .sort((a, b) => new Date(a.recorded_at).getTime() - new Date(b.recorded_at).getTime())
    .map((h) => ({
      label: formatMonthLabel(h.recorded_at),
      overall: h.overall,
      ball_control: h.ball_control,
      vision: h.vision,
    }));

  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid stroke="#26302B" strokeDasharray="3 3" />
            <XAxis dataKey="label" tick={{ fill: "#8A9691", fontSize: 10 }} />
            <YAxis tick={{ fill: "#8A9691", fontSize: 10 }} domain={[0, 99]} />
            <Tooltip
              contentStyle={{ background: "#171F1B", border: "1px solid #26302B", fontSize: 11 }}
              labelStyle={{ color: "#ECE7DC" }}
            />
            {lines.map((l) => (
              <Line key={l.key} type="monotone" dataKey={l.key} stroke={l.color} strokeWidth={2} dot={false} name={l.label} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-3 justify-center mt-2">
        {lines.map((l) => (
          <span key={l.key} className="flex items-center gap-1 text-[10px] text-muted">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: l.color }} />
            {l.label}
          </span>
        ))}
      </div>
    </div>
  );
}
