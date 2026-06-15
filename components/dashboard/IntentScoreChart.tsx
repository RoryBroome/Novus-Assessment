"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const data = [
  { bucket: "0–20", count: 0, fill: "#94a3b8" },
  { bucket: "21–40", count: 2, fill: "#94a3b8" },
  { bucket: "41–60", count: 4, fill: "#f59e0b" },
  { bucket: "61–80", count: 5, fill: "#f59e0b" },
  { bucket: "81–100", count: 4, fill: "#6366f1" },
];

export function IntentScoreChart() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="mb-4">
        <div className="font-semibold text-slate-900 text-sm">Intent Score Distribution</div>
        <div className="text-xs text-slate-500 mt-0.5">Prospects by score bucket</div>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} barSize={32}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis
            dataKey="bucket"
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />
          <Tooltip
            contentStyle={{
              background: "#0f172a",
              border: "none",
              borderRadius: "8px",
              color: "#f8fafc",
              fontSize: "12px",
              padding: "8px 12px",
            }}
            cursor={{ fill: "#f1f5f9" }}
            formatter={(value) => [`${value} prospects`, "Count"]}
          />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="flex items-center gap-4 mt-3">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-indigo-500" />
          <span className="text-xs text-slate-500">High intent (81–100)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-amber-400" />
          <span className="text-xs text-slate-500">Medium (41–80)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-slate-400" />
          <span className="text-xs text-slate-500">Low (0–40)</span>
        </div>
      </div>
    </div>
  );
}
