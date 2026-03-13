"use client";

import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import type { ActivityDataPoint } from "@/types";

interface ActivityChartProps {
  data: ActivityDataPoint[];
}

type ChartView = "volume" | "trades" | "listings";

export default function ActivityChart({ data }: ActivityChartProps) {
  const [view, setView] = useState<ChartView>("volume");

  const tabs: { key: ChartView; label: string }[] = [
    { key: "volume", label: "Volume (ETH)" },
    { key: "trades", label: "Trades" },
    { key: "listings", label: "Listings" },
  ];

  return (
    <div className="glass-card">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-bold">
          Activity <span className="gradient-text">Breakdown</span>
        </h2>
        <div className="flex gap-1 rounded-lg bg-white/[0.03] p-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setView(tab.key)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                view === tab.key
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {data.length === 0 ? (
        <div className="flex h-64 items-center justify-center text-gray-500">
          No activity data available
        </div>
      ) : (
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            {view === "volume" ? (
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="volumeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#6b7280", fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fill: "#6b7280", fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "rgba(17,24,39,0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                    color: "#fff",
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="volumeETH"
                  stroke="#3b82f6"
                  fill="url(#volumeGrad)"
                  strokeWidth={2}
                  name="Volume (ETH)"
                />
              </AreaChart>
            ) : (
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#6b7280", fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fill: "#6b7280", fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "rgba(17,24,39,0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                    color: "#fff",
                    fontSize: 12,
                  }}
                />
                <Bar
                  dataKey={view}
                  fill={view === "trades" ? "#8b5cf6" : "#10b981"}
                  radius={[4, 4, 0, 0]}
                  name={view === "trades" ? "Trades" : "Listings"}
                />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      )}

      {/* Activity Table */}
      {data.length > 0 && (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="pb-3 font-medium text-gray-400">Date</th>
                <th className="pb-3 font-medium text-gray-400">Trades</th>
                <th className="pb-3 font-medium text-gray-400">Volume (ETH)</th>
                <th className="pb-3 font-medium text-gray-400">Listings</th>
              </tr>
            </thead>
            <tbody>
              {data.slice(-10).reverse().map((row) => (
                <tr
                  key={row.date}
                  className="border-b border-white/[0.03] transition-colors hover:bg-white/[0.02]"
                >
                  <td className="py-3 text-gray-300">{row.date}</td>
                  <td className="py-3">{row.trades}</td>
                  <td className="py-3">{row.volumeETH}</td>
                  <td className="py-3">{row.listings}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
