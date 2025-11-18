"use client";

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
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28EFF", "#FF6B6B"];

export default function PlayerCharts({ report }: { report: PlayerReport }) {
  if (!report) return null;

  const typeData =
    Object.entries(report.by_type || {}).map(([k, v]: any) => ({
      type: k,
      sr: v.sr,
      wicket_rate: v.wicket_rate,
    })) || [];

  const dismissalData =
    Object.entries(report.summary.dismissal_counts || {}).map(([k, v]: any) => ({
      name: k,
      value: v,
    })) || [];

  return (
    <div className="space-y-10">
      <h2 className="text-2xl font-semibold">
        {report.batter} — Analytics Overview
      </h2>

      <p className="text-gray-700">
        Balls: {report.summary.balls} | Runs: {report.summary.runs} | Strike
        Rate: {report.summary.sr}
      </p>

      {/* SR by Bowler Type */}
      <div className="w-full h-80 border p-4 rounded-xl shadow-sm">
        <h3 className="mb-4 text-lg font-medium">
          Strike Rate by Bowler Type
        </h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={typeData}>
            <XAxis dataKey="type" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="sr" name="SR" fill="#0088FE" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Dismissal Types Pie Chart */}
      <div className="w-full h-80 border p-4 rounded-xl shadow-sm">
        <h3 className="mb-4 text-lg font-medium">Dismissal Types</h3>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={dismissalData}
              dataKey="value"
              nameKey="name"
              outerRadius={110}
              label
            >
              {dismissalData.map((_: any, idx: number) => (
                <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Danger Overs */}
      <div className="w-full h-80 border p-4 rounded-xl shadow-sm">
        <h3 className="mb-4 text-lg font-medium">Danger Overs (Wicket Rate)</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={report.danger_overs || []}>
            <XAxis dataKey="over" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="wicket_rate" name="Wicket Rate" fill="#FF8042" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
