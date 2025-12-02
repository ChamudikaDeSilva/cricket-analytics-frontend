"use client";
import Image from "next/image";

import { PlayerReport } from "@/types/report";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
} from "recharts";

const COLORS = [
  "#6366F1", // Indigo
  "#10B981", // Green
  "#F59E0B", // Amber
  "#EF4444", // Red
  "#8B5CF6", // Violet
  "#EC4899", // Pink
];

interface Props {
  report: PlayerReport;
}

function formatNumber(n: number) {
  if (n == null) return "-";
  return Number.isInteger(n) ? n.toString() : n.toFixed(2);
}

export default function PlayerCharts({ report }: Props) {
  if (!report) return null;

  const typeData = Object.entries(report.by_type || {}).map(([k, v]: any) => ({
    type: k,
    SR: v.sr,
    WR: v.wicket_rate,
  }));

  const dismissalData = Object.entries(report.summary.dismissal_counts || {}).map(([k, v]: any) => ({
    name: k,
    value: v,
  }));

  const dangerOversData = (report.danger_overs || []).map((d) => ({
    over: `Over ${d.over}`,
    WR: d.wicket_rate,
  }));

  const colorForWR = (wr: number) => {
    if (wr >= 0.25) return "#EF4444"; // red for very dangerous (25%+)
    if (wr >= 0.12) return "#F59E0B"; // amber
    return "#10B981"; // green
  };

  const playerImages: Record<string, string> = {
  "S Mandhana": "/images/smriti.png",
  "A Gardner": "/images/ashleigh.png",
  "NR Sciver-Brunt": "/images/nat.png",
};
const playerImage =
  playerImages[report.batter] || "/images/default.png";


  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4 mb-4">
        <div className="relative w-20 h-20">
          <Image
            src={playerImage}
            alt={report.batter}
            fill
            sizes="80px"
            className="object-cover rounded-full shadow"
            priority  // improves LCP
          />
        </div>

        <h2 className="text-2xl font-semibold text-gray-200">
          {report.batter}
        </h2>
      </div>

      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* SR vs WR per bowler type */}
        <div className="bg-white p-4 rounded-xl shadow">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-800">SR & Wicket Rate by Bowler Type</h3>
            <div className="text-sm text-gray-500">Compare SR vs WR</div>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={typeData} margin={{ top: 10, right: 20, left: -10, bottom: 60 }}>
              <XAxis dataKey="type" tick={{ fontSize: 12 }} interval={0} angle={-35} textAnchor="end" height={70}/>
              <YAxis yAxisId="left" orientation="left" tick={{ fontSize: 12 }} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} domain={[0, 'dataMax + dataMax*0.2']} />
              <Tooltip
                formatter={(value: any, name: any) => {
                  if (name === "SR") return [`${formatNumber(value)}`, "Strike Rate"];
                  if (name === "WR") return [`${(value * 100).toFixed(1)}%`, "Wicket Rate"];
                  return [value, name];
                }}
              />
              <Legend verticalAlign="top" height={36} />
              <Bar yAxisId="left" dataKey="SR" name="Strike Rate" fill={COLORS[0]} barSize={18} radius={[6, 6, 0, 0]} />
              <Bar yAxisId="right" dataKey="WR" name="Wicket Rate" fill={COLORS[2]} barSize={18} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Small trend sparkline + key metrics */}
        <div className="bg-white p-4 rounded-xl shadow flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">Key Metrics</h3>
            <div className="text-sm text-gray-500">Snapshot</div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-1">
              <div className="text-xs text-gray-700">Balls</div>
              <div className="text-xl font-semibold text-gray-700">{report.summary.balls}</div>
            </div>
            <div>
              <div className="text-xs text-gray-700">Runs</div>
              <div className="text-xl font-semibold text-gray-700">{report.summary.runs}</div>
            </div>
            <div>
              <div className="text-xs text-gray-700">Strike Rate</div>
              <div className="text-xl font-semibold text-gray-700">{formatNumber(report.summary.sr)}</div>
            </div>
            <div>
              <div className="text-xs text-gray-700">Top Wicket Rate</div>
              <div className="text-xl font-semibold text-gray-700">
                {Object.values(report.by_type || {}).length > 0
                  ? `${Math.max(...Object.values(report.by_type).map((t:any) => t.wicket_rate)) * 100}%`
                  : "—"}
              </div>
            </div>
          </div>

          <div className="mt-2">
            {/* sparkline using AreaChart */}
            <ResponsiveContainer width="100%" height={100}>
              <AreaChart data={(report.danger_overs || []).map((d, i) => ({ i, val: d.wicket_rate }))}>
                <Area type="monotone" dataKey="val" stroke={COLORS[0]} fill={COLORS[0]} isAnimationActive={true} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Dismissal and Danger Overs in a two-column section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dismissal pie */}
        <div className="bg-white p-4 rounded-xl shadow">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-800">Dismissal Types</h3>
            <div className="text-sm text-gray-500">Count breakdown</div>
          </div>

          <div className="flex gap-4 items-center">
            <div style={{ width: 280, height: 280 }}>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={dismissalData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={80}
                    innerRadius={32}
                    label={(entry) => `${entry.name} (${entry.value})`}
                  >
                    {dismissalData.map((_, idx) => (
                      <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="flex-1">
              <ul className="space-y-2">
                {dismissalData.map((d, i) => (
                  <li key={d.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span style={{ width: 12, height: 12, background: COLORS[i % COLORS.length] }} className="rounded-full inline-block" />
                      <span className="text-sm text-gray-700">{d.name}</span>
                    </div>
                    <div className="text-sm font-medium text-gray-800">{d.value}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Danger Overs */}
        <div className="bg-white p-4 rounded-xl shadow">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-800">Danger Overs (Wicket Rate)</h3>
            <div className="text-sm text-gray-500">High-risk overs</div>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dangerOversData} margin={{ top: 10, right: 10, left: 0, bottom: 60 }}>
              <XAxis dataKey="over" tick={{ fontSize: 12 }} interval={0} angle={-35} textAnchor="end" height={70} />
              <YAxis tickFormatter={(v) => `${(v * 100).toFixed(0)}%`} />
              <Tooltip formatter={(val: any) => `${(val * 100).toFixed(1)}%`} />
              <Bar dataKey="WR" radius={[6, 6, 0, 0]} barSize={20}>
                {dangerOversData.map((d, i) => (
                  <Cell key={i} fill={colorForWR(d.WR)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
