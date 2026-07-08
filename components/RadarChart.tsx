type Point = { label: string; icon: string; value: number };

export default function RadarChart({ points }: { points: Point[] }) {
  const size = 260;
  const center = size / 2;
  const maxR = size / 2 - 50;
  const n = points.length;

  const angleFor = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2;

  const toXY = (value: number, i: number) => {
    const r = (Math.max(0, Math.min(99, value)) / 99) * maxR;
    const angle = angleFor(i);
    return [center + r * Math.cos(angle), center + r * Math.sin(angle)];
  };

  const ringPath = (fraction: number) =>
    points
      .map((_, i) => {
        const angle = angleFor(i);
        const r = maxR * fraction;
        const x = center + r * Math.cos(angle);
        const y = center + r * Math.sin(angle);
        return `${x},${y}`;
      })
      .join(" ");

  const dataPath = points.map((p, i) => toXY(p.value, i).join(",")).join(" ");

  return (
    <div className="relative flex items-center justify-center py-6">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <polygon key={f} points={ringPath(f)} fill="none" stroke="#26302B" strokeWidth={1} />
        ))}
        {points.map((_, i) => {
          const [x, y] = toXY(99, i);
          return <line key={i} x1={center} y1={center} x2={x} y2={y} stroke="#26302B" strokeWidth={1} />;
        })}
        <polygon points={dataPath} fill="#C81E3A" fillOpacity={0.35} stroke="#D4AF37" strokeWidth={2} />
        {points.map((p, i) => {
          const [x, y] = toXY(p.value, i);
          return <circle key={i} cx={x} cy={y} r={3} fill="#D4AF37" />;
        })}
      </svg>
      {points.map((p, i) => {
        const angle = angleFor(i);
        const labelR = maxR + 30;
        const x = center + labelR * Math.cos(angle);
        const y = center + labelR * Math.sin(angle);
        return (
          <div
            key={p.label}
            className="absolute flex flex-col items-center text-center -translate-x-1/2 -translate-y-1/2"
            style={{ left: x, top: y }}
          >
            <span className="text-sm leading-none">{p.icon}</span>
            <span className="font-mono text-[11px] text-muted">{p.label}</span>
            <span className="font-mono text-sm text-paper font-bold">{p.value}</span>
          </div>
        );
      })}
    </div>
  );
}
