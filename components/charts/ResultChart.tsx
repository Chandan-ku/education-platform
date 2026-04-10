import React from "react";

interface DataPoint {
  label: string;
  value: number;
}

interface ResultChartProps {
  data: DataPoint[];
}

export default function ResultChart({ data }: ResultChartProps) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div style={{ display: "grid", gap: 8 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 160 }}>
        {data.map((item) => (
          <div key={item.label} style={{ flex: 1, display: "grid", gap: 6 }}>
            <div
              className="card"
              style={{
                padding: 0,
                height: `${(item.value / max) * 140}px`,
                background: "linear-gradient(180deg, var(--accent), var(--accent-2))",
                border: "none",
                alignSelf: "end",
              }}
            />
            <div style={{ textAlign: "center", fontWeight: 700 }}>{item.value.toFixed(1)}</div>
            <div style={{ textAlign: "center", color: "var(--muted)", fontSize: 12 }}>{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
