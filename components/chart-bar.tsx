'use client';

interface DataPoint {
  label: string;
  value: number;
}

interface BarChartProps {
  data: DataPoint[];
}

export function BarChart({ data }: BarChartProps) {
  const max = Math.max(...data.map((d) => d.value));

  const width = 500;
  const height = 200;
  const padding = { top: 20, right: 20, bottom: 40, left: 40 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const barWidth = chartW / data.length * 0.6;
  const gap = chartW / data.length * 0.4;

  const yTicks = 4;
  const yTickValues = Array.from({ length: yTicks + 1 }, (_, i) => (max * i) / yTicks);

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
      <h3 className="mb-4 text-sm font-semibold text-zinc-100">Sales by Category</h3>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
        {yTickValues.map((v, i) => {
          const y = padding.top + chartH - (v / max) * chartH;
          return (
            <g key={i}>
              <line x1={padding.left} y1={y} x2={width - padding.right} y2={y} stroke="#27272a" strokeWidth="1" />
              <text x={padding.left - 8} y={y + 4} textAnchor="end" className="fill-zinc-500 text-[10px]">
                {Math.round(v).toLocaleString()}
              </text>
            </g>
          );
        })}

        {data.map((d, i) => {
          const barH = (d.value / max) * chartH;
          const x = padding.left + (i / data.length) * chartW + gap / 2;
          const y = padding.top + chartH - barH;
          return (
            <g key={i}>
              <rect x={x} y={y} width={barWidth} height={barH} rx="4" fill="#8b5cf6" />
              <text x={x + barWidth / 2} y={padding.top + chartH + 18} textAnchor="middle" className="fill-zinc-500 text-[10px]">
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
